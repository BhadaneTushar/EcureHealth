'use strict';
/**
 * gsheet.js — publishes the RTM sheet payload (rtm-milestone-N.sheet.json) to a native Google Sheet
 * and reads it back to verify every cell. Uses the googleapis client + OAuth token of the local
 * gdrive MCP (.gdrive-mcp/, same as automation/scripts/test-scenario/gsheet.js) — no extra dependency.
 *
 * Existing sheet: payload tabs are cleared and rewritten IN PLACE (same tab IDs, links keep working);
 * tabs that are not part of the payload are left untouched and reported. Values are written RAW, so
 * no source text is ever evaluated as a formula.
 */
const fs = require('fs');
const path = require('path');
const { compareTabs } = require('./render');

const WIDE =
  /title|requirement|reason|evidence|impact|action|path|recommendation|note|parent|metric/i;
const HEADER_BG = { red: 0.85, green: 0.88, blue: 0.95 };

const q = (name) => `'${String(name).replace(/'/g, "''")}'`;
const sheetUrl = (id) => `https://docs.google.com/spreadsheets/d/${id}/edit`;
const sheetIdFrom = (v) => (String(v).match(/\/d\/([\w-]+)/) || [])[1] || String(v);

/** Real client from the local gdrive MCP install; null + reason when it is not set up. */
function googleClient(root) {
  if (process.env.RTM_GSHEET_CLIENT) return require(path.resolve(process.env.RTM_GSHEET_CLIENT))(); // test seam
  const dir = path.join(root, '.gdrive-mcp');
  const need = [
    'node_modules/googleapis',
    'gcp-oauth.keys.json',
    '.gdrive-server-credentials.json',
  ];
  const missing = need.filter((f) => !fs.existsSync(path.join(dir, f)));
  if (missing.length)
    return {
      error: `local gdrive MCP not set up (missing .gdrive-mcp/${missing.join(', .gdrive-mcp/')})`,
    };
  const { google } = require(path.join(dir, 'node_modules', 'googleapis'));
  const keys = JSON.parse(fs.readFileSync(path.join(dir, 'gcp-oauth.keys.json'), 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new google.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(path.join(dir, '.gdrive-server-credentials.json'), 'utf8'))
  );
  return {
    sheets: google.sheets({ version: 'v4', auth }),
    drive: google.drive({ version: 'v3', auth }),
  };
}

/** Tabs of the target sheet that the payload would overwrite (for the approval prompt). */
async function existingTabs(client, spreadsheetId) {
  const meta = await client.sheets.spreadsheets.get({ spreadsheetId });
  return { title: meta.data.properties.title, tabs: meta.data.sheets.map((s) => s.properties) };
}

function formatRequests(sheetId, t, index) {
  const rows = t.values.length;
  const cols = t.values[0].length;
  const reqs = [
    {
      updateSheetProperties: {
        properties: { sheetId, index, gridProperties: { frozenRowCount: 1 } },
        fields: 'index,gridProperties.frozenRowCount',
      },
    },
    {
      repeatCell: {
        range: {
          sheetId,
          startRowIndex: 0,
          endRowIndex: 1,
          startColumnIndex: 0,
          endColumnIndex: cols,
        },
        cell: {
          userEnteredFormat: {
            textFormat: { bold: true },
            backgroundColor: HEADER_BG,
            wrapStrategy: 'WRAP',
          },
        },
        fields: 'userEnteredFormat(textFormat,backgroundColor,wrapStrategy)',
      },
    },
    {
      setBasicFilter: {
        filter: {
          range: {
            sheetId,
            startRowIndex: 0,
            endRowIndex: rows,
            startColumnIndex: 0,
            endColumnIndex: cols,
          },
        },
      },
    },
  ];
  t.values[0].forEach((h, c) => {
    const longest = Math.max(...t.values.map((r) => String(r[c] == null ? '' : r[c]).length));
    const wide = WIDE.test(h);
    reqs.push({
      updateDimensionProperties: {
        range: { sheetId, dimension: 'COLUMNS', startIndex: c, endIndex: c + 1 },
        properties: { pixelSize: Math.min(wide ? 380 : 220, Math.max(90, longest * 7)) },
        fields: 'pixelSize',
      },
    });
    if (wide && rows > 1)
      reqs.push({
        repeatCell: {
          range: {
            sheetId,
            startRowIndex: 1,
            endRowIndex: rows,
            startColumnIndex: c,
            endColumnIndex: c + 1,
          },
          cell: { userEnteredFormat: { wrapStrategy: 'WRAP', verticalAlignment: 'TOP' } },
          fields: 'userEnteredFormat(wrapStrategy,verticalAlignment)',
        },
      });
  });
  return reqs;
}

/**
 * Publish payload → Google Sheet. Creates a sheet when no spreadsheetId is given.
 * Returns { spreadsheetId, url, created, untouched: [tab names], problems: [read-back mismatches] }.
 */
async function publishSheet(client, payload, { spreadsheetId, folderId } = {}) {
  const { sheets, drive } = client;
  const size = (t) => ({
    rowCount: Math.max(t.values.length + 20, 50),
    columnCount: Math.max(t.values[0].length, 5),
  });
  let created = false;
  if (!spreadsheetId) {
    const res = await sheets.spreadsheets.create({
      requestBody: {
        properties: { title: payload.title },
        sheets: payload.tabs.map((t, index) => ({
          properties: { title: t.name, index, gridProperties: size(t) },
        })),
      },
    });
    spreadsheetId = res.data.spreadsheetId;
    created = true;
    if (folderId) {
      const f = await drive.files.get({ fileId: spreadsheetId, fields: 'parents' });
      await drive.files.update({
        fileId: spreadsheetId,
        addParents: folderId,
        removeParents: (f.data.parents || []).join(','),
        fields: 'id',
      });
    }
  }

  // Make sure every payload tab exists and is large enough; never delete a tab.
  let { tabs } = await existingTabs(client, spreadsheetId);
  const byName = () => Object.fromEntries(tabs.map((p) => [p.title, p]));
  const grow = [];
  payload.tabs.forEach((t) => {
    const p = byName()[t.name];
    const need = size(t);
    if (!p) grow.push({ addSheet: { properties: { title: t.name, gridProperties: need } } });
    else if (
      p.gridProperties.rowCount < need.rowCount ||
      p.gridProperties.columnCount < need.columnCount
    )
      grow.push({
        updateSheetProperties: {
          properties: {
            sheetId: p.sheetId,
            gridProperties: {
              rowCount: Math.max(p.gridProperties.rowCount, need.rowCount),
              columnCount: Math.max(p.gridProperties.columnCount, need.columnCount),
            },
          },
          fields: 'gridProperties.rowCount,gridProperties.columnCount',
        },
      });
  });
  if (grow.length) {
    await sheets.spreadsheets.batchUpdate({ spreadsheetId, requestBody: { requests: grow } });
    tabs = (await existingTabs(client, spreadsheetId)).tabs;
  }

  // Clear then rewrite only the payload tabs' cells.
  const names = payload.tabs.map((t) => t.name);
  await sheets.spreadsheets.values.batchClear({
    spreadsheetId,
    requestBody: { ranges: names.map(q) },
  });
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    requestBody: {
      valueInputOption: 'RAW',
      data: payload.tabs.map((t) => ({ range: `${q(t.name)}!A1`, values: t.values })),
    },
  });
  const ids = byName();
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: payload.tabs.flatMap((t, i) => formatRequests(ids[t.name].sheetId, t, i)),
    },
  });

  // Read back and compare every cell with the payload.
  const back = await sheets.spreadsheets.values.batchGet({ spreadsheetId, ranges: names.map(q) });
  const got = {};
  (back.data.valueRanges || []).forEach((vr, i) => (got[names[i]] = vr.values || []));
  return {
    spreadsheetId,
    url: sheetUrl(spreadsheetId),
    created,
    untouched: tabs.map((p) => p.title).filter((n) => !names.includes(n)),
    problems: compareTabs(payload.tabs, got),
  };
}

module.exports = { googleClient, existingTabs, publishSheet, sheetIdFrom, sheetUrl };
