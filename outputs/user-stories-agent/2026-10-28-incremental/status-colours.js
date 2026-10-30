// Status colours for the user-story sheet: one conditional-format rule per Status value on each story tab.
//   node status-colours.js            read-only: list the existing rules on the Status column and the plan
//   node status-colours.js --apply    add the rules (skips a value that already has a rule), then re-read and verify
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const TABS = ['Provider Portal', 'Patient Portal', 'Third party Integrations'];
const COLOURS = {
  Retained: { bg: '#D9D9D9', fg: '#000000' },
  New: { bg: '#B7E1CD', fg: '#0B5130' },
  Modified: { bg: '#FCE8B2', fg: '#7F6000' },
  TBD: { bg: '#C9DAF8', fg: '#1C4587' },
  Removed: { bg: '#F4C7C3', fg: '#990000' },
  Covered: { bg: '#D9D2E9', fg: '#351C75' },
};
const rgb = (h) => ({ red: parseInt(h.slice(1, 3), 16) / 255, green: parseInt(h.slice(3, 5), 16) / 255, blue: parseInt(h.slice(5, 7), 16) / 255 });

function api() {
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
  return g.sheets({ version: 'v4', auth });
}

async function snapshot(sheets) {
  const r = await sheets.spreadsheets.get({ spreadsheetId: SHEET, fields: 'sheets(properties(sheetId,title,gridProperties.rowCount),conditionalFormats)' });
  const out = [];
  for (const name of TABS) {
    const s = r.data.sheets.find((x) => x.properties.title === name);
    const hdr = await sheets.spreadsheets.values.get({ spreadsheetId: SHEET, range: `'${name}'!A1:Z3` });
    let col = -1, hRow = -1;
    (hdr.data.values || []).forEach((row, i) => row.forEach((v, j) => { if (col < 0 && String(v).trim().toLowerCase() === 'status') { col = j; hRow = i; } }));
    const rules = (s.conditionalFormats || []).filter((cf) => cf.ranges.some((g) => g.startColumnIndex <= col && g.endColumnIndex > col));
    const valued = new Set(rules.flatMap((cf) => (cf.booleanRule?.condition?.values || []).map((v) => v.userEnteredValue)));
    out.push({ name, sheetId: s.properties.sheetId, rows: s.properties.gridProperties.rowCount, col, hRow, rules, valued });
  }
  return out;
}

(async () => {
  const sheets = api();
  const apply = process.argv.includes('--apply');
  const snap = await snapshot(sheets);
  const requests = [];
  for (const t of snap) {
    if (t.col < 0) { console.log(`${t.name}: no Status header found — skipped`); continue; }
    console.log(`${t.name}: Status = column ${String.fromCharCode(65 + t.col)}, header row ${t.hRow + 1}; existing rules on it: ${t.rules.length}${t.valued.size ? ' (' + [...t.valued].join(', ') + ')' : ''}`);
    for (const [val, c] of Object.entries(COLOURS)) {
      if (t.valued.has(val)) { console.log(`  skip ${val} (rule exists)`); continue; }
      requests.push({ addConditionalFormatRule: { index: 0, rule: {
        ranges: [{ sheetId: t.sheetId, startRowIndex: t.hRow + 1, endRowIndex: t.rows, startColumnIndex: t.col, endColumnIndex: t.col + 1 }],
        booleanRule: { condition: { type: 'TEXT_EQ', values: [{ userEnteredValue: val }] }, format: { backgroundColor: rgb(c.bg), textFormat: { foregroundColor: rgb(c.fg), bold: true } } },
      } } });
      console.log(`  ${apply ? 'add' : 'would add'} ${val}: fill ${c.bg}, text ${c.fg} bold`);
    }
  }
  if (!apply || !requests.length) return;
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests } });
  const after = await snapshot(sheets);
  let ok = true;
  for (const t of after) for (const v of Object.keys(COLOURS)) if (t.col >= 0 && !t.valued.has(v)) { ok = false; console.log(`VERIFY FAIL ${t.name} ${v}`); }
  console.log(ok ? `VERIFY OK — ${requests.length} rules added` : 'VERIFY FAILED');
  process.exit(ok ? 0 : 1);
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
