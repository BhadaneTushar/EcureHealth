// Move whole story rows into the section that matches their feature, and fix section-name typos
// (user-approved 2026-10-29). Rows are moved with moveDimension, so values, formats and dropdowns travel.
// Each move re-reads the tab first; story IDs are matched by value, never by stale row numbers.
//   node move-stories.js [--apply]
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const APPLY = process.argv.includes('--apply');
const RENAMES = [
  { tab: 'Provider Portal', from: 'Dashbaord', to: 'Dashboard' },
  { tab: 'Provider Portal', from: 'Intake Form / Questionnare Builder', to: 'Intake Form / Questionnaire Builder' },
];
// to: section name (after renames) · after: place directly below this story ID instead of at the section end
const MOVES = [
  { tab: 'Provider Portal', id: 'EPIC-AUTH-US-001', to: 'Provider Onboarding' },
  { tab: 'Provider Portal', id: 'EPIC-AUTH-US-009', to: 'Provider Onboarding' },
  { tab: 'Provider Portal', id: 'EPIC-NOTIF-US-001', to: 'Patient Queue Management' },
  { tab: 'Provider Portal', id: 'EPIC-MSG-US-001', to: 'Messaging' },
  { tab: 'Provider Portal', id: 'EPIC-RPT-US-001', to: 'Reporting & Audit' },
  { tab: 'Provider Portal', id: 'EPIC-CFG-US-004', to: 'Condition Catalogue' },
  { tab: 'Provider Portal', id: 'EPIC-CFG-US-005', to: 'Condition Catalogue' },
  { tab: 'Provider Portal', id: 'EPIC-CFG-US-006', to: 'Condition Catalogue' },
  { tab: 'Provider Portal', id: 'EPIC-CFG-US-007', to: 'Condition Catalogue' },
  { tab: 'Provider Portal', id: 'EPIC-CFG-US-014', to: 'Condition Catalogue' },
  { tab: 'Patient Portal', id: 'EPIC-WEB-US-004', to: 'Account Management' },
  { tab: 'Patient Portal', id: 'EPIC-ELIG-US-002', to: 'Website Flow', after: 'EPIC-ELIG-US-001' },
  { tab: 'Patient Portal', id: 'EPIC-WEB-US-005', to: 'Website Flow' },
  { tab: 'Patient Portal', id: 'EPIC-WEB-US-006', to: 'Website Flow' },
  { tab: 'Patient Portal', id: 'EPIC-REF-US-003', to: 'Condition Selection & Assessment' },
];
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ID = /^EPIC-[A-Z]+-US-\d{3}$/;

let meta;
async function layout(tab) {
  if (!meta) meta = (await sheets.spreadsheets.get({ spreadsheetId: SHEET, fields: 'sheets.properties(sheetId,title)' })).data.sheets;
  const sheetId = meta.find((s) => s.properties.title === tab).properties.sheetId;
  const v = (await sheets.spreadsheets.values.get({ spreadsheetId: SHEET, range: `'${tab}'!A1:L400` })).data.values || [];
  const rows = v.map((r, i) => {
    const a = (r[0] || '').trim();
    if (i < 2) return { i, kind: 'head' };
    if (ID.test(a)) return { i, kind: 'story', id: a, cells: r };
    if (a && !r.slice(1).some((x) => String(x).trim())) return { i, kind: 'section', name: a };
    return { i, kind: 'other' };
  });
  let sec = '';
  for (const r of rows) { if (r.kind === 'section') sec = r.name; else if (r.kind === 'story') r.section = sec; }
  return { sheetId, rows };
}
// index (0-based) just below the last story of a section; empty section → just below its header row
function sectionEnd(L, name) {
  const s = L.rows.find((r) => r.kind === 'section' && r.name === name);
  if (!s) throw new Error(`section not found: ${name}`);
  let end = s.i + 1;
  for (let k = s.i + 1; k < L.rows.length && L.rows[k].kind !== 'section'; k++) if (L.rows[k].kind === 'story') end = k + 1;
  return end;
}

(async () => {
  // snapshot of every story for the integrity check
  const before = {};
  for (const tab of ['Provider Portal', 'Patient Portal']) for (const r of (await layout(tab)).rows) if (r.kind === 'story') before[r.id] = JSON.stringify(r.cells);

  for (const rn of RENAMES) {
    const L = await layout(rn.tab);
    const s = L.rows.find((r) => r.kind === 'section' && r.name === rn.from);
    if (!s) { console.log(`rename skip: "${rn.from}" not found`); continue; }
    console.log(`${APPLY ? 'rename' : 'would rename'} ${rn.tab} r${s.i + 1}: "${rn.from}" → "${rn.to}"`);
    if (APPLY) await sheets.spreadsheets.values.update({ spreadsheetId: SHEET, range: `'${rn.tab}'!A${s.i + 1}`, valueInputOption: 'RAW', requestBody: { values: [[rn.to]] } });
  }
  for (const m of MOVES) {
    const L = await layout(m.tab);
    const src = L.rows.find((r) => r.kind === 'story' && r.id === m.id);
    if (!src) throw new Error(`story not found: ${m.id}`);
    if (src.section === m.to && !m.after) { console.log(`skip ${m.id} (already in ${m.to})`); continue; }
    let dest;
    if (m.after) dest = L.rows.find((r) => r.kind === 'story' && r.id === m.after).i + 1;
    else {
      try { dest = sectionEnd(L, m.to); } catch (e) { if (!APPLY && m.to === 'Condition Catalogue') { console.log(`would move ${m.id} → ${m.to} (section added first)`); continue; } throw e; }
    }
    console.log(`${APPLY ? 'move' : 'would move'} ${m.id}: ${m.tab} r${src.i + 1} (${src.section}) → ${m.to} (before r${dest + 1})`);
    if (!APPLY) continue;
    await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests: [{ moveDimension: {
      source: { sheetId: L.sheetId, dimension: 'ROWS', startIndex: src.i, endIndex: src.i + 1 }, destinationIndex: dest } }] } });
    await sleep(1500);
  }
  if (!APPLY) return console.log('DRY RUN — nothing written');

  // verify
  await sleep(3000);
  const fails = [];
  const after = {};
  const where = {};
  for (const tab of ['Provider Portal', 'Patient Portal']) for (const r of (await layout(tab)).rows) if (r.kind === 'story') { after[r.id] = JSON.stringify(r.cells); where[r.id] = r.section; }
  for (const m of MOVES) if (where[m.id] !== m.to) fails.push(`${m.id} in "${where[m.id]}"`);
  const ids = Object.keys(before);
  for (const id of ids) if (before[id] !== after[id]) fails.push(`${id} content changed or missing`);
  if (Object.keys(after).length !== ids.length) fails.push(`story count ${ids.length} → ${Object.keys(after).length}`);
  console.log(fails.length ? 'VERIFY FAIL: ' + fails.join('; ') : `VERIFY OK — ${MOVES.length} stories in their target sections; ${ids.length} portal stories present, content unchanged`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
