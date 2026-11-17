// Targeted apply of scenario-changes.json to the LIVE shared workbooks (no tab rewrite).
//   node apply-live.js <repoRoot> [--dry-run]
// Modifies: locate row by Scenario ID in the live tab, require current cell === old, write only that cell.
// Adds: insert one row below the anchor (live position), copy anchor format + validation, write A–J and N only.
// K/L/M (Status, JIRA Link, Comments) are never written. Re-reads and verifies at the end.
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const DRY = process.argv.includes('--dry-run');
const ch = JSON.parse(fs.readFileSync(path.join(__dirname, 'scenario-changes.json'), 'utf8'));
const G = path.resolve(root, '.gdrive-mcp');
const { google: g } = require(G + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(G + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const S = g.sheets('v4').spreadsheets;
const COL = 'ABCDEFGHIJKLMN';
const ci = (L) => COL.indexOf(L);

async function readTab(id, tab) {
  const r = await S.values.get({ spreadsheetId: id, range: `'${tab}'!A1:N` });
  return r.data.values || [];
}
const rowOf = (rows, sid) => {
  const hits = rows.map((r, i) => (r[0] === sid ? i : -1)).filter((i) => i >= 0);
  return hits.length === 1 ? hits[0] : -hits.length - 1; // -1 none, <-1 duplicates
};

(async () => {
  const errors = [];
  const sheets = [...new Set([...ch.modify, ...ch.add].map((x) => x.sheet))];
  const meta = {};
  for (const id of sheets) {
    const m = await S.get({ spreadsheetId: id, fields: 'sheets.properties(title,sheetId)' });
    meta[id] = Object.fromEntries(m.data.sheets.map((s) => [s.properties.title, s.properties.sheetId]));
  }
  // ---- validate everything first
  const cache = {};
  const tabRows = async (id, tab) => (cache[id + tab] ||= await readTab(id, tab));
  for (const m of ch.modify) {
    const rows = await tabRows(m.sheet, m.tab);
    const i = rowOf(rows, m.id);
    if (i < 0) { errors.push(`modify ${m.id}: row not unique (${i})`); continue; }
    const cur = rows[i][ci(m.column)] || '';
    if (cur !== m.old) errors.push(`modify ${m.id} ${m.column}: live text differs from expected old`);
  }
  for (const a of ch.add) {
    const rows = await tabRows(a.sheet, a.tab);
    if (rowOf(rows, a.values.A) !== -1) errors.push(`add ${a.values.A}: ID already in live tab`);
    const anchorIsNew = ch.add.some((x) => x.values.A === a.afterId);
    if (!anchorIsNew && rowOf(rows, a.afterId) < 0) errors.push(`add ${a.values.A}: anchor ${a.afterId} not unique`);
  }
  console.log(`validated: ${ch.modify.length} modifies, ${ch.add.length} adds, errors ${errors.length}`);
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  if (DRY) process.exit(0);

  // ---- modifies (values only, no row shift)
  const byBook = {};
  for (const m of ch.modify) {
    const rows = await tabRows(m.sheet, m.tab);
    (byBook[m.sheet] ||= []).push({ range: `'${m.tab}'!${m.column}${rowOf(rows, m.id) + 1}`, values: [[m.new]] });
  }
  for (const [id, data] of Object.entries(byBook)) await S.values.batchUpdate({ spreadsheetId: id, requestBody: { valueInputOption: 'RAW', data } });
  console.log('modifies written');

  // ---- adds, one at a time against fresh live positions
  for (const a of ch.add) {
    const rows = await readTab(a.sheet, a.tab);
    const ai = rowOf(rows, a.afterId);
    if (ai < 0) throw new Error(`anchor ${a.afterId} lost before inserting ${a.values.A}`);
    const sid = meta[a.sheet][a.tab];
    const at = ai + 1; // 0-based index of new row
    const R = (r0, r1) => ({ sheetId: sid, startRowIndex: r0, endRowIndex: r1, startColumnIndex: 0, endColumnIndex: 14 });
    await S.batchUpdate({ spreadsheetId: a.sheet, requestBody: { requests: [
      { insertDimension: { range: { sheetId: sid, dimension: 'ROWS', startIndex: at, endIndex: at + 1 }, inheritFromBefore: true } },
      { copyPaste: { source: R(ai, ai + 1), destination: R(at, at + 1), pasteType: 'PASTE_FORMAT' } },
      { copyPaste: { source: R(ai, ai + 1), destination: R(at, at + 1), pasteType: 'PASTE_DATA_VALIDATION' } },
      { updateDimensionProperties: { range: { sheetId: sid, dimension: 'ROWS', startIndex: at, endIndex: at + 1 }, properties: { pixelSize: 107 }, fields: 'pixelSize' } },
    ] } });
    const v = a.values;
    await S.values.batchUpdate({ spreadsheetId: a.sheet, requestBody: { valueInputOption: 'RAW', data: [
      { range: `'${a.tab}'!A${at + 1}:J${at + 1}`, values: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map((L) => v[L] || '')] },
      { range: `'${a.tab}'!N${at + 1}`, values: [[v.N || '']] },
    ] } });
    console.log(`added ${v.A} at ${a.tab} row ${at + 1}`);
  }

  // ---- verify
  let bad = 0;
  for (const m of ch.modify) {
    const rows = await readTab(m.sheet, m.tab); const i = rowOf(rows, m.id);
    if (i < 0 || (rows[i][ci(m.column)] || '') !== m.new) { bad++; console.error('VERIFY FAIL modify', m.id, m.column); }
  }
  for (const a of ch.add) {
    const rows = await readTab(a.sheet, a.tab); const i = rowOf(rows, a.values.A);
    if (i < 0 || rows[i][3] !== a.values.D || (rows[i][13] || '') !== (a.values.N || '')) { bad++; console.error('VERIFY FAIL add', a.values.A); }
  }
  console.log(bad ? `VERIFY: ${bad} failures` : 'VERIFY: all OK');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
