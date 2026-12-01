// Writes Jira keys into "User Story ID" as rich-text links (cell value stays the plain key) and the old
// sheet ID into "Legacy ID". Idempotent: a row is found by its legacy ID or by its Jira key.
//   node link-ids.js [--dry-run]
// Mapping comes from changes-1.json (modify ops: set.storyId = Jira key, set.legacyId = old ID) plus any
// extra keys passed in extra-links.json ([{ tab, key }]) that only need the link.
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const BROWSE = 'https://thinkitive-ecura.atlassian.net/browse/';
const dry = process.argv.includes('--dry-run');

function google() {
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
  return g.sheets({ version: 'v4', auth });
}

(async () => {
  const sheets = google();
  const mods = require('./changes-1.json').changes.filter((c) => c.op === 'modify');
  const extra = fs.existsSync(path.join(__dirname, 'extra-links.json')) ? require('./extra-links.json') : [];
  const tabs = [...new Set([...mods.map((m) => m.tab), ...extra.map((e) => e.tab)])];

  const meta = await sheets.spreadsheets.get({ spreadsheetId: SHEET, fields: 'sheets.properties(title,sheetId)' });
  const gid = Object.fromEntries(meta.data.sheets.map((s) => [s.properties.title, s.properties.sheetId]));
  const got = await sheets.spreadsheets.values.batchGet({ spreadsheetId: SHEET, ranges: tabs.map((t) => `'${t}'!A1:Z400`) });

  const requests = [];
  const report = { linked: 0, legacy: 0, missing: [] };
  tabs.forEach((tab, i) => {
    const grid = got.data.valueRanges[i].values || [];
    const hr = grid.findIndex((r) => (r[0] || '').trim().toLowerCase() === 'user story id');
    if (hr < 0) throw new Error(`${tab}: header row not found`);
    let legacyCol = grid[hr].findIndex((v) => (v || '').trim().toLowerCase() === 'legacy id');
    if (legacyCol < 0) {
      // Add the column right after the last header, carrying header formatting.
      legacyCol = grid[hr].reduce((m, v, j) => ((v || '').trim() ? j : m), -1) + 1;
      requests.push(
        { appendDimension: { sheetId: gid[tab], dimension: 'COLUMNS', length: 1 } },
        { copyPaste: { source: rng(gid[tab], hr, hr + 1, legacyCol - 1, legacyCol), destination: rng(gid[tab], hr, hr + 1, legacyCol, legacyCol + 1), pasteType: 'PASTE_FORMAT' } },
        { updateCells: { range: rng(gid[tab], hr, hr + 1, legacyCol, legacyCol + 1), rows: [{ values: [{ userEnteredValue: { stringValue: 'Legacy ID' } }] }], fields: 'userEnteredValue' } },
        { updateDimensionProperties: { range: { sheetId: gid[tab], dimension: 'COLUMNS', startIndex: legacyCol, endIndex: legacyCol + 1 }, properties: { pixelSize: 180 }, fields: 'pixelSize' } }
      );
    }
    const findRow = (...ids) => grid.findIndex((r, j) => j > hr && ids.includes((r[0] || '').trim()));
    for (const m of mods.filter((x) => x.tab === tab)) {
      const key = m.set.storyId, old = m.set.legacyId;
      const r = findRow(old, key);
      if (r < 0) { report.missing.push(`${tab}: ${old} / ${key}`); continue; }
      requests.push(linkCell(gid[tab], r, key));
      report.linked++;
      if ((grid[r][legacyCol] || '').trim() !== old) {
        requests.push({ updateCells: { range: rng(gid[tab], r, r + 1, legacyCol, legacyCol + 1), rows: [{ values: [{ userEnteredValue: { stringValue: old } }] }], fields: 'userEnteredValue' } });
        report.legacy++;
      }
    }
    for (const e of extra.filter((x) => x.tab === tab)) {
      const r = findRow(e.key);
      if (r < 0) { report.missing.push(`${tab}: ${e.key}`); continue; }
      requests.push(linkCell(gid[tab], r, e.key));
      report.linked++;
    }
  });

  console.log(JSON.stringify(report), 'requests', requests.length);
  if (dry || !requests.length) return;
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests } });
  console.log('written');
})().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });

function rng(sheetId, r0, r1, c0, c1) {
  return { sheetId, startRowIndex: r0, endRowIndex: r1, startColumnIndex: c0, endColumnIndex: c1 };
}
function linkCell(sheetId, r, key) {
  return {
    updateCells: {
      range: rng(sheetId, r, r + 1, 0, 1),
      rows: [{ values: [{ userEnteredValue: { stringValue: key }, textFormatRuns: [{ startIndex: 0, format: { link: { uri: BROWSE + key } } }] }] }],
      fields: 'userEnteredValue,textFormatRuns',
    },
  };
}
