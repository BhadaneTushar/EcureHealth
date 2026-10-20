// Google Sheet writer for the Test Scenario agent (Strategist).
//
//   node gsheet.js create <scenarios.json>                 create a new Google Sheet, print its URL
//   node gsheet.js update <sheet URL|ID> <scenarios.json>  replace the same-named tabs in an existing sheet
//   node gsheet.js summary <sheet URL|ID>                  add/refresh the Summary tab on ANY existing scenario
//                                                          sheet (adds missing Status / JIRA Link / Comments columns)
//
// scenarios.json = {
//   title: "Test Scenarios - Milestone 1",
//   folderId: "<optional Drive folder ID>",
//   tabs: [{ name: "Super Admin Portal", rows: [
//     { section: "User Management" },                      // module divider row
//     { scenarioId, subModule, category, technique, scenario, preconditions, testData,
//       expectedResult, testLayer, apiEndpoint, priority, automation, reviewStatus, reviewerComments,
//       status, jiraLink, comments }                       // execution columns, normally left blank
//   ]}]
// }
// A "Summary" tab is always generated as the FIRST tab: one row per scenario tab with live
// COUNTIF formulas for Test Layer, Execution Status, Priority, Review Status and Progress
// (Not Run, Execution %, Pass %), so it updates as testers / the Scenario Runner fill in Status.
const fs = require('fs');
const path = require('path');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');

const COLUMNS = [
  { key: 'scenarioId', header: 'Scenario ID', width: 120 },
  { key: 'subModule', header: 'Sub-Module', width: 160 },
  { key: 'category', header: 'Scenario Category', width: 120 },
  { key: 'technique', header: 'Test Design Technique', width: 120 },
  { key: 'scenario', header: 'Test Scenario', width: 380 },
  { key: 'preconditions', header: 'Preconditions', width: 240 },
  { key: 'testData', header: 'Test Data', width: 240 },
  { key: 'expectedResult', header: 'Expected Result', width: 380 },
  { key: 'testLayer', header: 'Test Layer', width: 90 },
  { key: 'apiEndpoint', header: 'API Endpoint', width: 220 },
  { key: 'priority', header: 'Priority', width: 75 },
  { key: 'automation', header: 'Automation', width: 95 },
  { key: 'reviewStatus', header: 'Review Status', width: 120 },
  { key: 'reviewerComments', header: 'Reviewer Comments', width: 280 },
  { key: 'status', header: 'Status', width: 120 },
  { key: 'jiraLink', header: 'JIRA Link', width: 160 },
  { key: 'comments', header: 'Comments', width: 260 },
];
const WRAP = [
  'scenario',
  'preconditions',
  'testData',
  'expectedResult',
  'apiEndpoint',
  'reviewerComments',
  'comments',
];

const DROPDOWNS = {
  category: ['Positive', 'Negative', 'Edge Case', 'Security', 'Permission', 'Integration'],
  technique: ['EP', 'BVA', 'DT', 'ST', 'UC', 'PW', 'EG', 'EX', 'CE', 'SY'],
  testLayer: ['UI', 'API', 'UI + API', 'DB'],
  priority: ['P1', 'P2', 'P3', 'P4'],
  automation: ['Yes', 'No', 'Partial'],
  reviewStatus: ['Pending Review', 'Approved', 'Needs Update', 'Not Applicable'],
  status: ['Pass', 'Fail', 'Unable to Execute', 'Invalid'],
};

const rgb = (hex) => ({
  red: parseInt(hex.slice(1, 3), 16) / 255,
  green: parseInt(hex.slice(3, 5), 16) / 255,
  blue: parseInt(hex.slice(5, 7), 16) / 255,
});
const HEADER_BG = rgb('#1F3864');
const SECTION_BG = rgb('#D9E1F2');
// Colored dropdown chips: [background, text] per value (applied via conditional formatting,
// since the Sheets API cannot set per-option dropdown colors).
const CHIP_COLORS = {
  category: {
    Positive: ['#D4EDBC', '#11734B'],
    Negative: ['#FFCFC9', '#B10202'],
    'Edge Case': ['#FFE5A0', '#473821'],
    Security: ['#E6CFF2', '#5A3286'],
    Permission: ['#C6DBE1', '#215A6C'],
    Integration: ['#BFE1F6', '#0A53A8'],
  },
  testLayer: {
    UI: ['#BFE1F6', '#0A53A8'],
    API: ['#E6CFF2', '#5A3286'],
    'UI + API': ['#C6DBE1', '#215A6C'],
    DB: ['#FFE5A0', '#473821'],
  },
  priority: {
    P1: ['#FFCFC9', '#B10202'],
    P2: ['#FFC8AA', '#753800'],
    P3: ['#FFE5A0', '#473821'],
    P4: ['#D4EDBC', '#11734B'],
  },
  technique: Object.fromEntries(
    ['EP', 'BVA', 'DT', 'ST', 'UC', 'PW', 'EG', 'EX', 'CE', 'SY'].map((v) => [
      v,
      ['#E8EAED', '#3C4043'],
    ])
  ),
  automation: {
    Yes: ['#D4EDBC', '#11734B'],
    Partial: ['#FFE5A0', '#473821'],
    No: ['#E8EAED', '#3C4043'],
  },
  reviewStatus: {
    'Pending Review': ['#FFE5A0', '#473821'],
    Approved: ['#D4EDBC', '#11734B'],
    'Needs Update': ['#FFC8AA', '#753800'],
    'Not Applicable': ['#E8EAED', '#3C4043'],
  },
  status: {
    Pass: ['#D4EDBC', '#11734B'],
    Fail: ['#FFCFC9', '#B10202'],
    'Unable to Execute': ['#FFE5A0', '#473821'],
    Invalid: ['#E8EAED', '#3C4043'],
  },
};

// Summary tab layout (mirrors the team's reference summary): grouped count columns separated by
// thin spacer columns, a TOTAL row, a sub-header row, then one row per scenario tab.
const SUMMARY_GROUPS = [
  { title: 'Test Layer', key: 'testLayer', total: 'scenarios' },
  { title: 'Execution Status', key: 'status', total: 'executed' },
  { title: 'Priority', key: 'priority' },
  { title: 'Review Status', key: 'reviewStatus' },
  { title: 'Progress', progress: ['Not Run', 'Execution %', 'Pass %'] },
];
const SUMMARY_HEAD_BG = '#1F4E79';
const SUMMARY_TOTAL_ROW_BG = '#D9E1F2';
const SUMMARY_TOTAL_COL_BG = '#BDD7EE';
const SUMMARY_SUBHEAD_BG = '#F2F2F2';
const PROGRESS_BG = { 'Not Run': '#E7E6E6', 'Execution %': '#DDEBF7', 'Pass %': '#D4EDBC' };

function google() {
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8'))
  );
  g.options({ auth });
  return { sheets: g.sheets('v4'), drive: g.drive('v3') };
}

const colLetter = (i) =>
  (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') +
  String.fromCharCode(65 + (i % 26));

const gridRange = (sheetId, r0, r1, c0, c1) => ({
  sheetId,
  startRowIndex: r0,
  endRowIndex: r1,
  startColumnIndex: c0,
  endColumnIndex: c1,
});

function tabValues(tab) {
  const rows = [COLUMNS.map((c) => c.header)];
  for (const r of tab.rows) {
    if (r.section) rows.push([r.section, ...COLUMNS.slice(1).map(() => '')]);
    else rows.push(COLUMNS.map((c) => (r[c.key] == null ? '' : String(r[c.key]))));
  }
  return rows;
}

function formatRequests(sheetId, tab) {
  const nRows = tab.rows.length + 1;
  const nCols = COLUMNS.length;
  const range = (r0, r1, c0, c1) => gridRange(sheetId, r0, r1, c0, c1);
  const reqs = [
    {
      updateSheetProperties: {
        properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
        fields: 'gridProperties.frozenRowCount',
      },
    },
    {
      repeatCell: {
        range: range(0, 1, 0, nCols),
        cell: {
          userEnteredFormat: {
            backgroundColor: HEADER_BG,
            horizontalAlignment: 'CENTER',
            verticalAlignment: 'MIDDLE',
            wrapStrategy: 'WRAP',
            textFormat: { bold: true, foregroundColor: rgb('#FFFFFF') },
          },
        },
        fields:
          'userEnteredFormat(backgroundColor,horizontalAlignment,verticalAlignment,wrapStrategy,textFormat)',
      },
    },
    {
      repeatCell: {
        range: range(1, nRows, 0, nCols),
        cell: { userEnteredFormat: { verticalAlignment: 'TOP' } },
        fields: 'userEnteredFormat.verticalAlignment',
      },
    },
    { setBasicFilter: { filter: { range: range(0, nRows, 0, nCols) } } },
  ];
  COLUMNS.forEach((c, i) => {
    reqs.push({
      updateDimensionProperties: {
        range: { sheetId, dimension: 'COLUMNS', startIndex: i, endIndex: i + 1 },
        properties: { pixelSize: c.width },
        fields: 'pixelSize',
      },
    });
    if (WRAP.includes(c.key))
      reqs.push({
        repeatCell: {
          range: range(1, nRows, i, i + 1),
          cell: { userEnteredFormat: { wrapStrategy: 'WRAP' } },
          fields: 'userEnteredFormat.wrapStrategy',
        },
      });
    if (DROPDOWNS[c.key])
      reqs.push({
        setDataValidation: {
          range: range(1, Math.max(nRows, 1000), i, i + 1),
          rule: {
            condition: {
              type: 'ONE_OF_LIST',
              values: DROPDOWNS[c.key].map((v) => ({ userEnteredValue: v })),
            },
            showCustomUi: true,
            strict: false,
          },
        },
      });
  });
  for (const [key, colors] of Object.entries(CHIP_COLORS)) {
    const col = COLUMNS.findIndex((c) => c.key === key);
    reqs.push({
      repeatCell: {
        range: range(1, Math.max(nRows, 1000), col, col + 1),
        cell: { userEnteredFormat: { horizontalAlignment: 'CENTER' } },
        fields: 'userEnteredFormat.horizontalAlignment',
      },
    });
    for (const [value, [bg, fg]] of Object.entries(colors))
      reqs.push({
        addConditionalFormatRule: {
          rule: {
            ranges: [range(1, Math.max(nRows, 1000), col, col + 1)],
            booleanRule: {
              condition: { type: 'TEXT_EQ', values: [{ userEnteredValue: value }] },
              format: {
                backgroundColor: rgb(bg),
                textFormat: { bold: true, foregroundColor: rgb(fg) },
              },
            },
          },
          index: 0,
        },
      });
  }
  tab.rows.forEach((r, i) => {
    if (!r.section) return;
    // Section rows: clear the dropdowns, shade, bold
    reqs.push({ setDataValidation: { range: range(i + 1, i + 2, 0, nCols) } });
    reqs.push({
      repeatCell: {
        range: range(i + 1, i + 2, 0, nCols),
        cell: { userEnteredFormat: { backgroundColor: SECTION_BG, textFormat: { bold: true } } },
        fields: 'userEnteredFormat(backgroundColor,textFormat)',
      },
    });
  });
  return reqs;
}

// Summary columns: col 0 = Sheet Name, then each group, with 2 thin spacer columns between groups.
// `values` = the values to count per group ({ testLayer: [...], status: [...], priority: [...], reviewStatus: [...] }).
function summaryLayout(values) {
  const cols = [{ kind: "name" }];
  const groups = [];
  SUMMARY_GROUPS.forEach((g, gi) => {
    const start = cols.length;
    if (g.progress)
      g.progress.forEach((label) => cols.push({ kind: "progress", label }));
    else {
      values[g.key].forEach((value) =>
        cols.push({ kind: "count", key: g.key, value }),
      );
      if (g.total) cols.push({ kind: "total", key: g.key, total: g.total });
    }
    groups.push({ ...g, start, end: cols.length });
    if (gi < SUMMARY_GROUPS.length - 1)
      cols.push({ kind: "spacer" }, { kind: "spacer" });
  });
  return { cols, groups };
}

const DEFAULT_SUMMARY_VALUES = {
  testLayer: DROPDOWNS.testLayer,
  status: DROPDOWNS.status,
  priority: DROPDOWNS.priority,
  reviewStatus: DROPDOWNS.reviewStatus,
};

// tabSpecs = [{ name, first, cols: { testLayer, status, priority, reviewStatus } }] — column letters
// per tab and the first data row, so tabs with different layouts can share one Summary.
// Total scenarios = rows with a Test Layer value (module divider rows have none).
function summaryValues(tabSpecs, values) {
  const { cols, groups } = summaryLayout(values);
  const L = colLetter;
  const scenTotal = cols.findIndex((c) => c.total === "scenarios");
  const execTotal = cols.findIndex((c) => c.total === "executed");
  const passCol = cols.findIndex(
    (c) => c.key === "status" && c.value === "Pass",
  );
  const first = 4;
  const last = Math.max(3 + tabSpecs.length, first);

  const row1 = cols.map(() => "");
  for (const g of groups) row1[g.start] = g.title;
  const row3 = cols.map((c) => {
    if (c.kind === "name") return "Sheet Name";
    if (c.kind === "count") return c.value;
    if (c.kind === "total") return "Total";
    if (c.kind === "progress") return c.label;
    return "";
  });
  const row2 = cols.map((c, i) => {
    if (c.kind === "name") return "TOTAL";
    if (c.kind === "count" || c.kind === "total" || c.label === "Not Run")
      return `=SUM(${L(i)}${first}:${L(i)}${last})`;
    if (c.label === "Execution %")
      return `=IFERROR(${L(execTotal)}2/${L(scenTotal)}2,0)`;
    if (c.label === "Pass %")
      return `=IFERROR(${L(passCol)}2/${L(execTotal)}2,0)`;
    return "";
  });
  const tabRows = tabSpecs.map((t, n) => {
    const r = first + n;
    const ref = (key) =>
      `'${t.name.replace(/'/g, "''")}'!${t.cols[key]}${t.first}:${t.cols[key]}`;
    return cols.map((c, i) => {
      if (c.kind === "name") return t.name;
      if (c.kind === "count")
        return `=COUNTIF(${ref(c.key)},"${c.value.replace(/"/g, '""')}")`;
      if (c.total === "scenarios") return `=COUNTIF(${ref("testLayer")},"?*")`;
      if (c.total === "executed") {
        const g = groups.find((x) => x.key === c.key);
        return `=SUM(${L(g.start)}${r}:${L(i - 1)}${r})`;
      }
      if (c.label === "Not Run")
        return `=${L(scenTotal)}${r}-${L(execTotal)}${r}`;
      if (c.label === "Execution %")
        return `=IFERROR(${L(execTotal)}${r}/${L(scenTotal)}${r},0)`;
      if (c.label === "Pass %")
        return `=IFERROR(${L(passCol)}${r}/${L(execTotal)}${r},0)`;
      return "";
    });
  });
  return [row1, row2, row3, ...tabRows];
}

// Sub-header color for a counted value; values without a chip color get a soft fallback.
const FALLBACK_BG = [
  "#DDEBF7",
  "#E2EFDA",
  "#FCE4D6",
  "#EDE7F6",
  "#FFF2CC",
  "#E0F2F1",
  "#F3E5F5",
];
function headColor(key, value, n) {
  return (
    (CHIP_COLORS[key] && CHIP_COLORS[key][value]
      ? CHIP_COLORS[key][value][0]
      : null) || FALLBACK_BG[n % FALLBACK_BG.length]
  );
}

function summaryFormat(sheetId, tabCount, values) {
  const { cols, groups } = summaryLayout(values);
  const nRows = 3 + tabCount;
  const range = (r0, r1, c0, c1) => gridRange(sheetId, r0, r1, c0, c1);
  const fill = (rg, bg, bold, fg = "#000000", align = "CENTER") => ({
    repeatCell: {
      range: rg,
      cell: {
        userEnteredFormat: {
          backgroundColor: rgb(bg),
          horizontalAlignment: align,
          verticalAlignment: "MIDDLE",
          wrapStrategy: "WRAP",
          textFormat: { bold, fontSize: 10, foregroundColor: rgb(fg) },
        },
      },
      fields:
        "userEnteredFormat(backgroundColor,horizontalAlignment,verticalAlignment,wrapStrategy,textFormat)",
    },
  });
  const line = { style: "SOLID", color: rgb("#A6A6A6") };
  const box = (rg) => ({
    updateBorders: {
      range: rg,
      top: line,
      bottom: line,
      left: line,
      right: line,
      innerHorizontal: line,
      innerVertical: line,
    },
  });
  const reqs = [
    {
      updateSheetProperties: {
        properties: {
          sheetId,
          gridProperties: { frozenRowCount: 3, frozenColumnCount: 1 },
        },
        fields: "gridProperties(frozenRowCount,frozenColumnCount)",
      },
    },
    fill(range(1, 2, 0, 1), SUMMARY_TOTAL_ROW_BG, true, "#000000", "LEFT"),
    fill(range(2, 3, 0, 1), SUMMARY_SUBHEAD_BG, true, "#000000", "LEFT"),
    fill(range(3, nRows, 0, 1), "#FFFFFF", false, "#000000", "LEFT"),
    box(range(1, nRows, 0, 1)),
    {
      updateDimensionProperties: {
        range: { sheetId, dimension: "ROWS", startIndex: 0, endIndex: 3 },
        properties: { pixelSize: 34 },
        fields: "pixelSize",
      },
    },
  ];
  cols.forEach((c, i) => {
    let width = 95;
    if (c.kind === "name") width = 280;
    else if (c.kind === "spacer") width = 4;
    else if ((c.value || c.label || "").length > 9) width = 125;
    reqs.push({
      updateDimensionProperties: {
        range: {
          sheetId,
          dimension: "COLUMNS",
          startIndex: i,
          endIndex: i + 1,
        },
        properties: { pixelSize: width },
        fields: "pixelSize",
      },
    });
    if (c.kind === "name" || c.kind === "spacer") return;
    let head = SUMMARY_SUBHEAD_BG;
    if (c.kind === "progress") head = PROGRESS_BG[c.label];
    else if (c.kind === "count") head = headColor(c.key, c.value, i);
    const isTotal = c.kind === "total";
    reqs.push(
      fill(
        range(1, 2, i, i + 1),
        isTotal ? SUMMARY_TOTAL_COL_BG : SUMMARY_TOTAL_ROW_BG,
        true,
      ),
    );
    reqs.push(fill(range(2, 3, i, i + 1), head, true));
    reqs.push(
      fill(
        range(3, nRows, i, i + 1),
        isTotal ? SUMMARY_TOTAL_COL_BG : "#FFFFFF",
        isTotal,
      ),
    );
    if (c.label === "Execution %" || c.label === "Pass %")
      reqs.push({
        repeatCell: {
          range: range(1, nRows, i, i + 1),
          cell: {
            userEnteredFormat: {
              numberFormat: { type: "PERCENT", pattern: "0%" },
            },
          },
          fields: "userEnteredFormat.numberFormat",
        },
      });
  });
  for (const g of groups) {
    reqs.push({
      mergeCells: {
        range: range(0, 1, g.start, g.end),
        mergeType: "MERGE_ALL",
      },
    });
    reqs.push(
      fill(range(0, 1, g.start, g.end), SUMMARY_HEAD_BG, true, "#FFFFFF"),
    );
    reqs.push(box(range(0, nRows, g.start, g.end)));
  }
  return reqs;
}

// Status dropdown + chip colors for a Status column (rows r0..r1, 0-based).
function statusRequests(sheetId, col, r0, r1) {
  const rg = gridRange(sheetId, r0, r1, col, col + 1);
  return [
    {
      setDataValidation: {
        range: rg,
        rule: {
          condition: {
            type: "ONE_OF_LIST",
            values: DROPDOWNS.status.map((v) => ({ userEnteredValue: v })),
          },
          showCustomUi: true,
          strict: false,
        },
      },
    },
    {
      repeatCell: {
        range: rg,
        cell: { userEnteredFormat: { horizontalAlignment: "CENTER" } },
        fields: "userEnteredFormat.horizontalAlignment",
      },
    },
    ...Object.entries(CHIP_COLORS.status).map(([value, [bg, fg]]) => ({
      addConditionalFormatRule: {
        rule: {
          ranges: [rg],
          booleanRule: {
            condition: {
              type: "TEXT_EQ",
              values: [{ userEnteredValue: value }],
            },
            format: {
              backgroundColor: rgb(bg),
              textFormat: { bold: true, foregroundColor: rgb(fg) },
            },
          },
        },
        index: 0,
      },
    })),
  ];
}

// Replace (or create) the Summary tab at `index` for the given tab specs.
async function writeSummary(sheets, spreadsheetId, tabSpecs, values, index) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const old = meta.data.sheets.find((s) => s.properties.title === "Summary");
  const res = await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        ...(old ? [{ deleteSheet: { sheetId: old.properties.sheetId } }] : []),
        {
          addSheet: {
            properties: {
              title: "Summary",
              index,
              gridProperties: {
                rowCount: Math.max(50, tabSpecs.length + 10),
                columnCount: summaryLayout(values).cols.length,
              },
            },
          },
        },
      ],
    },
  });
  const sheetId = res.data.replies.find((r) => r.addSheet).addSheet.properties
    .sheetId;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: "'Summary'!A1",
    valueInputOption: "USER_ENTERED",
    requestBody: { values: summaryValues(tabSpecs, values) },
  });
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: { requests: summaryFormat(sheetId, tabSpecs.length, values) },
  });
}

// Add a Summary (and missing Status / JIRA Link / Comments columns) to ANY existing scenario sheet.
// A scenario tab = a tab with a "Scenario ID" header cell in column A within its first 10 rows.
async function addSummary(sheets, spreadsheetId) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const all = meta.data.sheets.filter((s) => s.properties.title !== "Summary");
  const got = await sheets.spreadsheets.values.batchGet({
    spreadsheetId,
    ranges: all.map((s) => `'${s.properties.title.replace(/'/g, "''")}'!A1:AZ`),
  });
  const norm = (v) =>
    String(v || "")
      .trim()
      .toLowerCase();
  const tabs = [];
  got.data.valueRanges.forEach((vr, i) => {
    const rows = vr.values || [];
    const h = rows.slice(0, 10).findIndex((r) => norm(r[0]) === "scenario id");
    if (h < 0) return;
    const header = rows[h];
    const find = (...names) => header.findIndex((x) => names.includes(norm(x)));
    tabs.push({ sheet: all[i], rows, h, header, find });
  });
  if (!tabs.length)
    throw new Error(
      'No scenario tabs found (no "Scenario ID" header in column A)',
    );

  // 1) Add missing execution columns right after the last header column.
  const reqs = [];
  const valueUpdates = [];
  for (const t of tabs) {
    const p = t.sheet.properties;
    const missing = [
      ["status", "Status", 120],
      ["jira link", "JIRA Link", 160],
      ["comments", "Comments", 260],
    ].filter(([n]) => t.find(n) < 0);
    if (!missing.length) continue;
    const start = t.header.length;
    const need = start + missing.length;
    if (p.gridProperties.columnCount < need)
      reqs.push({
        appendDimension: {
          sheetId: p.sheetId,
          dimension: "COLUMNS",
          length: need - p.gridProperties.columnCount,
        },
      });
    const lastData = Math.max(t.rows.length, t.h + 2);
    // Copy the header look and the data-row look of the last existing column.
    reqs.push({
      copyPaste: {
        source: gridRange(p.sheetId, t.h, lastData, start - 1, start),
        destination: gridRange(p.sheetId, t.h, lastData, start, need),
        pasteType: "PASTE_FORMAT",
      },
    });
    missing.forEach(([, , width], k) =>
      reqs.push({
        updateDimensionProperties: {
          range: {
            sheetId: p.sheetId,
            dimension: "COLUMNS",
            startIndex: start + k,
            endIndex: start + k + 1,
          },
          properties: { pixelSize: width },
          fields: "pixelSize",
        },
      }),
    );
    const statusAt = missing.findIndex(([n]) => n === "status");
    if (statusAt >= 0)
      reqs.push(...statusRequests(p.sheetId, start + statusAt, t.h + 1, p.gridProperties.rowCount));
    if (t.sheet.basicFilter)
      reqs.push({
        setBasicFilter: {
          filter: {
            range: gridRange(
              p.sheetId,
              t.h,
              p.gridProperties.rowCount,
              0,
              need,
            ),
          },
        },
      });
    valueUpdates.push({
      range: `'${p.title.replace(/'/g, "''")}'!${colLetter(start)}${t.h + 1}`,
      values: [missing.map(([, label]) => label)],
    });
    t.header = [...t.header, ...missing.map(([, label]) => label)];
  }
  if (reqs.length)
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: reqs },
    });
  if (valueUpdates.length)
    await sheets.spreadsheets.values.batchUpdate({
      spreadsheetId,
      requestBody: { valueInputOption: "RAW", data: valueUpdates },
    });

  // 2) Count values actually used so the Summary columns match the sheet.
  const seen = {
    testLayer: new Map(),
    priority: new Map(),
    reviewStatus: new Map(),
  };
  const specs = tabs.map((t) => {
    const idx = {
      testLayer: t.find("test layer"),
      priority: t.find("priority"),
      reviewStatus: t.find("review status"),
      status: t.find("status"),
    };
    for (const row of t.rows.slice(t.h + 1))
      for (const k of Object.keys(seen)) {
        const v = String(row[idx[k]] || "").trim();
        if (v && idx[k] >= 0) seen[k].set(v, (seen[k].get(v) || 0) + 1);
      }
    return {
      name: t.sheet.properties.title,
      first: t.h + 2,
      cols: Object.fromEntries(
        Object.entries(idx).map(([k, v]) => [k, colLetter(v)]),
      ),
    };
  });
  const byCount = (m) =>
    [...m.entries()].sort((a, b) => b[1] - a[1]).map(([v]) => v);
  const merge = (std, m) => [
    ...std.filter((v) => m.has(v) || std === DROPDOWNS.reviewStatus),
    ...byCount(m).filter((v) => !std.includes(v)),
  ];
  const values = {
    testLayer: byCount(seen.testLayer),
    status: DROPDOWNS.status,
    priority: [
      ...new Set([
        ...DROPDOWNS.priority.filter((v) => seen.priority.has(v)),
        ...byCount(seen.priority),
      ]),
    ],
    reviewStatus: merge(DROPDOWNS.reviewStatus, seen.reviewStatus),
  };
  if (!values.testLayer.length) values.testLayer = DROPDOWNS.testLayer;

  // 3) Summary goes first, or right after a leading "Cover" tab.
  const firstTitle = norm(meta.data.sheets[0].properties.title);
  const index = firstTitle === "cover" ? 1 : 0;
  await writeSummary(sheets, spreadsheetId, specs, values, index);
  const added = valueUpdates.length;
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit — Summary over ${specs.length} scenario tabs; execution columns added to ${added} tabs`;
}

const TAB_COLS = Object.fromEntries(
  ['testLayer', 'status', 'priority', 'reviewStatus'].map((k) => [
    k,
    colLetter(COLUMNS.findIndex((c) => c.key === k)),
  ])
);

async function writeTabs(sheets, spreadsheetId, data) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const existing = meta.data.sheets.map((s) => s.properties);
  const names = ['Summary', ...data.tabs.map((t) => t.name)];

  // Add a temporary tab so replaced tabs can be deleted even if they are the only ones.
  const tmp = `tmp-${Date.now()}`;
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: { requests: [{ addSheet: { properties: { title: tmp } } }] },
  });
  const added = await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        ...existing
          .filter((p) => names.includes(p.title))
          .map((p) => ({ deleteSheet: { sheetId: p.sheetId } })),
        ...names.map((title, index) => ({
          addSheet: {
            properties: {
              title,
              index,
              gridProperties: {
                rowCount: 1000,
                columnCount:
                  title === 'Summary'
                    ? summaryLayout(DEFAULT_SUMMARY_VALUES).cols.length
                    : COLUMNS.length,
              },
            },
          },
        })),
      ],
    },
  });
  const ids = {};
  for (const r of added.data.replies)
    if (r.addSheet) ids[r.addSheet.properties.title] = r.addSheet.properties.sheetId;

  // The Summary covers every scenario tab in the sheet: this run's tabs plus tabs kept from earlier runs.
  const leftovers = existing.filter((p) => !names.includes(p.title) && /^Sheet\d*$/.test(p.title));
  const kept = existing
    .filter((p) => !names.includes(p.title) && !leftovers.includes(p))
    .map((p) => p.title);
  const summaryTabs = [...data.tabs.map((t) => t.name), ...kept];

  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    requestBody: {
      valueInputOption: 'RAW',
      data: data.tabs.map((t) => ({ range: `'${t.name}'!A1`, values: tabValues(t) })),
    },
  });
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: "'Summary'!A1",
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: summaryValues(
        summaryTabs.map((name) => ({ name, first: 2, cols: TAB_COLS })),
        DEFAULT_SUMMARY_VALUES
      ),
    },
  });

  const tmpId = (await sheets.spreadsheets.get({ spreadsheetId })).data.sheets.find(
    (s) => s.properties.title === tmp
  ).properties.sheetId;
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        ...summaryFormat(ids.Summary, summaryTabs.length, DEFAULT_SUMMARY_VALUES),
        ...data.tabs.flatMap((t) => formatRequests(ids[t.name], t)),
        { deleteSheet: { sheetId: tmpId } },
        ...leftovers.map((p) => ({ deleteSheet: { sheetId: p.sheetId } })),
      ],
    },
  });
  const total = data.tabs.reduce((n, t) => n + t.rows.filter((r) => !r.section).length, 0);
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit (${total} scenarios, Summary + ${data.tabs.length} tabs)`;
}

async function main() {
  const [cmd, a, b] = process.argv.slice(2);
  const { sheets, drive } = google();
  if (cmd === 'create') {
    const data = JSON.parse(fs.readFileSync(a, 'utf8'));
    const res = await sheets.spreadsheets.create({
      requestBody: { properties: { title: data.title || 'Test Scenarios' } },
    });
    const id = res.data.spreadsheetId;
    if (data.folderId) {
      const f = await drive.files.get({ fileId: id, fields: 'parents' });
      await drive.files.update({
        fileId: id,
        addParents: data.folderId,
        removeParents: (f.data.parents || []).join(','),
        fields: 'id',
      });
    }
    return console.log('Created:', await writeTabs(sheets, id, data));
  }
  if (cmd === 'update') {
    const id = (a.match(/\/d\/([\w-]+)/) || [])[1] || a;
    const data = JSON.parse(fs.readFileSync(b, 'utf8'));
    return console.log('Updated:', await writeTabs(sheets, id, data));
  }
  if (cmd === 'summary') {
    const id = (a.match(/\/d\/([\w-]+)/) || [])[1] || a;
    return console.log('Summary:', await addSummary(sheets, id));
  }
  throw new Error(
    'Usage: node gsheet.js create <scenarios.json> | update <sheet> <scenarios.json> | summary <sheet>'
  );
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
module.exports = { COLUMNS, DROPDOWNS };
