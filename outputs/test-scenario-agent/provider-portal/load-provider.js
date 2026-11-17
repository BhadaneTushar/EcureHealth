// Merge sections/w1..w6.json and load them into the "Provider Portal Test Scenario" workbook (update in place).
//   node load-provider.js <repoRoot> [--dry-run]
// Final tab layout (same as the Patient Portal workbook): A Scenario ID · B Sub-Module · C Test Type · D Test Scenario ·
// E Pre-Conditions · F Test Steps · G Test Data · H Expected Result · I Priority · J Automation Feasibility ·
// K Status · L JIRA Link · M Comments · N User Story   (Automation Notes column removed)
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const DRY = process.argv.includes('--dry-run');
const ID = '1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw';
const dir = __dirname;

const TABS = ['01 Dashboard', '02 Patient Queue Management', '03 Patient Chart Review', '04 Rejection and Referral',
  '05 Visit Actions', '06 Clinical Decision Support', '07 Prescription Management', '08 Messaging', '09 Settings',
  '10 Intake Form Builder', '11 Condition Catalogue', '12 Payments', '13 Rules Configurations',
  '14 Provider Onboarding', '15 Audit Logs', '16 Platform & Non-Functional'];
const HEAD = ['Scenario ID', 'Sub-Module', 'Test Type', 'Test Scenario', 'Pre-Conditions', 'Test Steps', 'Test Data',
  'Expected Result', 'Priority', 'Automation Feasibility', 'Status', 'JIRA Link', 'Comments', 'User Story'];
const TT = ['Functional', 'UI', 'Security', 'Integration'];

// ---------- merge ----------
const byTab = {};
const retired = [];
for (const f of fs.readdirSync(path.join(dir, 'sections')).filter((x) => /^w\d\.json$/.test(x)).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, 'sections', f), 'utf8'));
  for (const t of j.tabs) {
    if (!TABS.includes(t.tab)) throw new Error(`${f}: unknown tab "${t.tab}"`);
    if (byTab[t.tab]) throw new Error(`tab ${t.tab} produced twice`);
    byTab[t.tab] = t.rows;
    (t.retired || []).forEach((r) => retired.push({ tab: t.tab, ...r }));
  }
}
const missing = TABS.filter((t) => !byTab[t]);
if (missing.length) throw new Error('missing tabs: ' + missing.join(', '));

const errors = [];
const ids = new Set();
const flat = [];
for (const t of TABS) {
  for (const r of byTab[t]) {
    if (!r.scenarioId) continue;
    if (ids.has(r.scenarioId)) errors.push('duplicate ' + r.scenarioId);
    ids.add(r.scenarioId);
    if (!String(r.userStory || '').trim()) errors.push(r.scenarioId + ' no userStory');
    if (!TT.includes(r.testType)) errors.push(r.scenarioId + ' bad testType ' + r.testType);
    if (!/^P[1-4]$/.test(r.priority)) errors.push(r.scenarioId + ' bad priority ' + r.priority);
    if (!['Automatable', 'Partially Automatable', 'Manual'].includes(r.automation)) errors.push(r.scenarioId + ' bad automation');
    for (const k of ['scenario', 'testSteps', 'expectedResult']) if (!String(r[k] || '').trim()) errors.push(r.scenarioId + ' empty ' + k);
    // AC must be cited with its parent story
    for (const ac of String(r.userStory).match(/AC-(EPIC-[A-Z]+-US-\d+)\.\d+/g) || []) {
      const story = ac.slice(3).replace(/\.\d+$/, '');
      if (!new RegExp(story + '(?!\\.)\\b').test(String(r.userStory).replace(/AC-EPIC-[A-Z]+-US-\d+\.\d+/g, ''))) errors.push(r.scenarioId + ' cites ' + ac + ' without its story');
    }
    flat.push({ tab: t, ...r });
  }
}
const retiredIds = new Set(retired.map((r) => r.id));
for (const id of ids) if (retiredIds.has(id)) errors.push('retired ID reused ' + id);
if (errors.length) { console.error('CHECK FAILED\n' + errors.slice(0, 40).join('\n')); process.exit(1); }

// story / AC coverage
const stories = require('./input/prov-ac-merged.json');
const acs = new Set();
stories.forEach((s) => (s.ac.match(/AC-EPIC-[A-Z]+-US-\d+\.\d+/g) || []).forEach((a) => acs.add(a)));
const citedAc = new Set();
const citedStory = new Set();
flat.forEach((r) => {
  (r.userStory.match(/AC-EPIC-[A-Z]+-US-\d+\.\d+/g) || []).forEach((a) => citedAc.add(a));
  (r.userStory.match(/(?<!AC-)EPIC-[A-Z]+-US-\d+/g) || []).forEach((s) => citedStory.add(s));
});
const active = stories.filter((s) => s.status !== 'Removed');
const count = (k) => flat.reduce((a, r) => ((a[r[k]] = (a[r[k]] || 0) + 1), a), {});
const summary = {
  scenarios: flat.length, retired: retired.length,
  change: count('change'), priority: count('priority'), testType: count('testType'), category: count('category'), automation: count('automation'),
  acTotal: acs.size, acCited: [...acs].filter((a) => citedAc.has(a)).length,
  acUncited: [...acs].filter((a) => !citedAc.has(a)),
  storiesActive: active.length, storiesWithout: active.filter((s) => !citedStory.has(s.storyId)).map((s) => s.storyId),
  citedRemovedStories: stories.filter((s) => s.status === 'Removed' && citedStory.has(s.storyId)).map((s) => s.storyId),
  draftRows: flat.filter((r) => /draft/i.test(r.note || '')).length,
  perTab: Object.fromEntries(TABS.map((t) => [t, byTab[t].filter((r) => r.scenarioId).length])),
};
fs.writeFileSync(path.join(dir, 'scenarios-provider-portal.json'), JSON.stringify({ title: 'Provider Portal Test Scenario', tabs: TABS.map((t) => ({ name: t, rows: byTab[t] })), retired, summary }, null, 1));
console.log(JSON.stringify(summary, null, 1));
if (DRY) process.exit(0);

// ---------- load ----------
const G = path.resolve(root, '.gdrive-mcp');
const { google: g } = require(G + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(G + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const S = g.sheets('v4').spreadsheets;
const rgb = (h) => ({ red: parseInt(h.slice(1, 3), 16) / 255, green: parseInt(h.slice(3, 5), 16) / 255, blue: parseInt(h.slice(5, 7), 16) / 255 });
const B = { style: 'SOLID', color: rgb('#000000') };
const borders = { top: B, bottom: B, left: B, right: B };
const W = [105, 140, 133, 405, 200, 467, 250, 534, 70, 162, 120, 120, 260, 260];
const CENTER = [0, 2, 8, 9, 10];

(async () => {
  const meta = await S.get({ spreadsheetId: ID, fields: 'sheets.properties(title,sheetId,gridProperties)' });
  const P = Object.fromEntries(meta.data.sheets.map((s) => [s.properties.title, s.properties]));
  const hdr = await S.values.batchGet({ spreadsheetId: ID, ranges: TABS.map((t) => `'${t}'!A1:N1`) });

  // 1. delete Automation Notes (K) where still present; grow grids that are too small
  const r1 = [];
  TABS.forEach((t, i) => {
    const h = hdr.data.valueRanges[i].values[0];
    if (h[10] === 'Automation Notes') r1.push({ deleteDimension: { range: { sheetId: P[t].sheetId, dimension: 'COLUMNS', startIndex: 10, endIndex: 11 } } });
    const need = byTab[t].length + 1;
    if (P[t].gridProperties.rowCount < need) r1.push({ appendDimension: { sheetId: P[t].sheetId, dimension: 'ROWS', length: need - P[t].gridProperties.rowCount } });
  });
  if (r1.length) await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: r1 } });

  // 2. values: clear and write
  await S.values.batchClear({ spreadsheetId: ID, requestBody: { ranges: TABS.map((t) => `'${t}'!A1:Z`) } });
  await S.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'RAW', data: TABS.map((t) => ({
    range: `'${t}'!A1`,
    values: [HEAD, ...byTab[t].map((r) => (r.scenarioId
      ? [r.scenarioId, r.subModule, r.testType, r.scenario, r.preconditions, r.testSteps, r.testData, r.expectedResult, r.priority, r.automation, '', '', '', r.userStory]
      : ['', r.section]))],
  })) } });

  // 3. formatting, dropdowns (copied from each tab's own row-2 chips), trim rows/cols
  const meta2 = await S.get({ spreadsheetId: ID, fields: 'sheets(properties(title,sheetId,gridProperties),conditionalFormats)' });
  const P2 = Object.fromEntries(meta2.data.sheets.map((s) => [s.properties.title, s]));
  const req = [];
  for (const t of TABS) {
    const sid = P2[t].properties.sheetId;
    const n = byTab[t].length + 1;
    const R = (r0, r1_, c0, c1) => ({ sheetId: sid, startRowIndex: r0, endRowIndex: r1_, startColumnIndex: c0, endColumnIndex: c1 });
    for (let i = (P2[t].conditionalFormats || []).length - 1; i >= 0; i--) req.push({ deleteConditionalFormatRule: { sheetId: sid, index: i } });
    req.push({ repeatCell: { range: R(0, n, 0, 14), cell: { userEnteredFormat: { textFormat: { fontFamily: 'Verdana', fontSize: 10, bold: false, foregroundColor: rgb('#000000') }, verticalAlignment: 'MIDDLE', wrapStrategy: 'WRAP', horizontalAlignment: 'LEFT', borders, backgroundColor: rgb('#ffffff') } }, fields: 'userEnteredFormat(textFormat,verticalAlignment,wrapStrategy,horizontalAlignment,borders,backgroundColor)' } });
    CENTER.forEach((ci) => req.push({ repeatCell: { range: R(0, n, ci, ci + 1), cell: { userEnteredFormat: { horizontalAlignment: 'CENTER' } }, fields: 'userEnteredFormat.horizontalAlignment' } }));
    req.push({ repeatCell: { range: R(0, 1, 0, 14), cell: { userEnteredFormat: { backgroundColor: rgb('#a4c2f4'), horizontalAlignment: 'CENTER', textFormat: { fontFamily: 'Verdana', fontSize: 10, bold: true } } }, fields: 'userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)' } });
    req.push({ updateDimensionProperties: { range: { sheetId: sid, dimension: 'ROWS', startIndex: 0, endIndex: 1 }, properties: { pixelSize: 80 }, fields: 'pixelSize' } });
    W.forEach((w, i) => req.push({ updateDimensionProperties: { range: { sheetId: sid, dimension: 'COLUMNS', startIndex: i, endIndex: i + 1 }, properties: { pixelSize: w }, fields: 'pixelSize' } }));
    // dropdowns: copy row-2 validation of C, I, J, K down all rows, then clear on divider rows
    for (const col of [2, 8, 9, 10]) req.push({ copyPaste: { source: R(1, 2, col, col + 1), destination: R(2, n, col, col + 1), pasteType: 'PASTE_DATA_VALIDATION' } });
    byTab[t].forEach((r, i) => {
      if (r.scenarioId) return;
      req.push({ setDataValidation: { range: R(i + 1, i + 2, 0, 14) } });
      req.push({ repeatCell: { range: R(i + 1, i + 2, 0, 14), cell: { userEnteredFormat: { backgroundColor: rgb('#d9e1f2'), horizontalAlignment: 'LEFT', textFormat: { fontFamily: 'Verdana', fontSize: 10, bold: true, foregroundColor: rgb('#1f4e79') } } }, fields: 'userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)' } });
    });
    req.push({ updateSheetProperties: { properties: { sheetId: sid, gridProperties: { frozenRowCount: 1 } }, fields: 'gridProperties.frozenRowCount' } });
    const gp = P2[t].properties.gridProperties;
    if (gp.rowCount > n) req.push({ deleteDimension: { range: { sheetId: sid, dimension: 'ROWS', startIndex: n, endIndex: gp.rowCount } } });
    if (gp.columnCount > 14) req.push({ deleteDimension: { range: { sheetId: sid, dimension: 'COLUMNS', startIndex: 14, endIndex: gp.columnCount } } });
  }
  await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: req } });

  // 4. Summary + _dash_calc + dashboard text
  const cur = await S.values.batchGet({ spreadsheetId: ID, ranges: ["'Summary'!A2:AG2", "'Summary'!A4:AG19", "'_dash_calc'!A2", "'QA Dashboard'!B3"], valueRenderOption: 'FORMULA' });
  const [row2, rows, dc, sub] = cur.data.valueRanges;
  const names = rows.values.map((r) => r[1]);
  if (JSON.stringify(names) !== JSON.stringify(TABS)) throw new Error('Summary sheet names differ: ' + JSON.stringify(names));
  const fixRows = rows.values.map((r) => r.map((f) => (typeof f === 'string' ? f.split("'!L:L\"").join("'!K:K\"") : f)));
  const fixRow2 = row2.values[0].map((f) => (typeof f === 'string' ? f.replace(/([A-Z]{1,2})4:([A-Z]{1,2})5\b/g, '$14:$219') : f));
  const block = (t, st, jira) => `IFERROR(FILTER(HSTACK(IF(LEN('${t}'!A2:A),"${t}"),'${t}'!A2:A,'${t}'!B2:B,'${t}'!C2:C,'${t}'!I2:I,'${t}'!J2:J,IF(LEN(TRIM('${t}'!${st}2:${st})),TRIM('${t}'!${st}2:${st}),"Not Run"),'${t}'!D2:D,'${t}'!${jira}2:${jira}),LEN(TRIM('${t}'!A2:A))),"")`;
  const PRE = '=ARRAYFORMULA(IFERROR(LET(d,IFNA(VSTACK(';
  const POST = '),""),FILTER(d,INDEX(d,,1)<>"")),""))';
  const old = dc.values[0][0];
  const oldTabs = [...new Set([...old.matchAll(/IF\(LEN\('([^']+)'!A2:A\)/g)].map((m) => m[1]))];
  if (PRE + oldTabs.map((t) => block(t, 'L', 'M')).join(',') + POST !== old) throw new Error('dash formula pattern mismatch — not rewriting');
  const dash = PRE + TABS.map((t) => block(t, 'K', 'L')).join(',') + POST;
  const s3 = (sub.values || [['']])[0][0].replace(/Live view of \d+ module tabs/, `Live view of ${TABS.length} module tabs`).replace('Status read from column L', 'Status read from column K');
  await S.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'USER_ENTERED', data: [
    { range: "'Summary'!A2", values: [fixRow2] },
    { range: "'Summary'!A4", values: fixRows },
    { range: "'_dash_calc'!A2", values: [[dash]] },
    { range: "'QA Dashboard'!B3", values: [[s3]] },
  ] } });
  const after = await S.values.batchGet({ spreadsheetId: ID, ranges: ["'Summary'!B2:AG2", "'QA Dashboard'!B9:P10"] });
  console.log('Summary TOTAL:', JSON.stringify(after.data.valueRanges[0].values[0]));
  console.log('Dashboard    :', JSON.stringify(after.data.valueRanges[1].values));
  console.log('Loaded https://docs.google.com/spreadsheets/d/' + ID + '/edit');
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
