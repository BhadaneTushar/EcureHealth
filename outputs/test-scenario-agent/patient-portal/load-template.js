// Load scenarios-patient-portal.json into the "Patient Portal Test Scenario" dashboard workbook.
//   node load-template.js <repoRoot> [--dry-run]
// Creates 10 Ecura module tabs (template columns A-N + "User Story" in O), then retargets
// Summary rows 4-13 and '_dash_calc'!A2 from the template's old tab names to the new ones.
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const DRY = process.argv.includes('--dry-run');
const ID = '1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E';

const TABS = [
  ['01 Website Flow', ['Website Flow']],
  ['02 Account & Identity', ['Account Management', 'Identity Verification']],
  ['03 Location & Pharmacy', ['Location & Pharmacy Management']],
  ['04 Condition & Assessment', ['Condition Selection & Assessment']],
  ['05 Medication Management', ['Medication Management']],
  ['06 Consent & Acknowledgments', ['Consent & Acknowledgments']],
  ['07 Structured Messaging', ['Structured Messaging']],
  ['08 Payment Processing', ['Payment Processing']],
  ['09 Visit Management', ['Visit Management']],
  ['10 Communication & Notifications', ['Communication & Notifications']],
];
const OLD = ['01 Onboarding & Login', '02 Dashboard', '03 Navigation & Global', '04 Profile & Password',
  '05 Appointments', '06 Telehealth & Virtual Visit', '07 Documents', '08 Screening Paperwork',
  '09 Assessments', '10 Billing & Payments'];
const HEAD = ['Scenario ID', 'Sub-Module', 'Test Type', 'Test Scenario', 'Pre-Conditions', 'Test Steps',
  'Test Data', 'Expected Result', 'Priority', 'Automation Feasibility', 'Automation Notes', 'Status',
  'JIRA Link', 'Comments', 'User Story'];
const WIDTH = [120, 160, 100, 360, 230, 360, 240, 360, 70, 150, 230, 120, 150, 220, 260];

const stories = require('./input/pp-stories-ac.json');
const secOf = Object.fromEntries(stories.map((s) => [s.storyId, s.section]));
const tabOfSection = {};
TABS.forEach(([t, secs]) => secs.forEach((s) => (tabOfSection[s] = t)));
const data = require('./scenarios-patient-portal.json').tabs[0].rows;

const testType = (r) =>
  /Security|Permission/.test(r.category) ? 'Security'
    : r.category === 'Integration' ? 'Integration'
      : r.priority === 'P4' ? 'UI' : 'Functional';
const notes = (r) =>
  `Layer: ${r.testLayer}${/API/.test(r.testLayer) && !r.apiEndpoint ? ' (endpoint TBD)' : ''}` +
  `${r.apiEndpoint ? ' · ' + r.apiEndpoint : ''} · Category: ${r.category} · Technique: ${r.technique}`;

const out = Object.fromEntries(TABS.map(([t]) => [t, []]));
let pendingDivider = null;
for (const r of data) {
  if (!r.scenarioId) { pendingDivider = r.section; continue; }
  const first = (r.userStory.match(/EPIC-[A-Z]+-US-\d+/) || [])[0];
  const tab = tabOfSection[secOf[first]];
  if (!tab) throw new Error(`No tab for ${r.scenarioId} (${first} → ${secOf[first]})`);
  const rows = out[tab];
  if (pendingDivider && rows.lastDivider !== pendingDivider) {
    rows.push({ divider: pendingDivider });
    rows.lastDivider = pendingDivider;
  }
  rows.push([r.scenarioId, r.subModule, testType(r), r.scenario, r.preconditions, r.testSteps, r.testData,
    r.expectedResult, r.priority, r.automation, '', '', '', '', r.userStory]); // K (Automation Notes) left blank and hidden, per user 2026-11-06
}
// a divider is only kept if the next row in that tab is a scenario
for (const t of Object.keys(out)) out[t] = out[t].filter((x, i, a) => !x.divider || (a[i + 1] && !a[i + 1].divider));

let total = 0;
for (const [t] of TABS) {
  const n = out[t].filter((x) => Array.isArray(x)).length;
  total += n;
  const tt = {};
  out[t].filter(Array.isArray).forEach((x) => (tt[x[2]] = (tt[x[2]] || 0) + 1));
  console.log(t.padEnd(36), String(n).padStart(4), 'dividers', out[t].filter((x) => x.divider).length, JSON.stringify(tt));
}
console.log('total', total);
if (DRY) process.exit(0);

const G = path.resolve(root, '.gdrive-mcp');
const { google: g } = require(G + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(G + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const S = g.sheets('v4').spreadsheets;
const rgb = (h) => ({ red: parseInt(h.slice(1, 3), 16) / 255, green: parseInt(h.slice(3, 5), 16) / 255, blue: parseInt(h.slice(5, 7), 16) / 255 });
const list = (vals) => ({ condition: { type: 'ONE_OF_LIST', values: vals.map((v) => ({ userEnteredValue: v })) }, showCustomUi: true, strict: false });

(async () => {
  const meta = await S.get({ spreadsheetId: ID, fields: 'sheets.properties' });
  const existing = meta.data.sheets.map((s) => s.properties.title);
  const clash = TABS.map(([t]) => t).filter((t) => existing.includes(t));
  if (clash.length) throw new Error('Tabs already exist, not overwriting: ' + clash.join(', '));

  // 1. add tabs after Summary (index 2..11)
  const add = await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: TABS.map(([t], i) => ({
    addSheet: { properties: { title: t, index: 2 + i, gridProperties: { rowCount: out[t].length + 50, columnCount: 15, frozenRowCount: 1 } } },
  })) } });
  const gid = Object.fromEntries(add.data.replies.map((r) => [r.addSheet.properties.title, r.addSheet.properties.sheetId]));

  // 2. values
  await S.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'RAW', data: TABS.map(([t]) => ({
    range: `'${t}'!A1`,
    values: [HEAD, ...out[t].map((x) => (x.divider ? ['', x.divider] : x))],
  })) } });

  // 3. formatting + validation
  const req = [];
  for (const [t] of TABS) {
    const sid = gid[t], n = out[t].length + 1;
    req.push({ repeatCell: { range: { sheetId: sid, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 15 },
      cell: { userEnteredFormat: { backgroundColor: rgb('#1F3864'), textFormat: { bold: true, foregroundColor: rgb('#FFFFFF') }, wrapStrategy: 'WRAP', verticalAlignment: 'MIDDLE' } },
      fields: 'userEnteredFormat(backgroundColor,textFormat,wrapStrategy,verticalAlignment)' } });
    req.push({ repeatCell: { range: { sheetId: sid, startRowIndex: 1, endRowIndex: n, startColumnIndex: 0, endColumnIndex: 15 },
      cell: { userEnteredFormat: { wrapStrategy: 'WRAP', verticalAlignment: 'TOP' } }, fields: 'userEnteredFormat(wrapStrategy,verticalAlignment)' } });
    WIDTH.forEach((w, i) => req.push({ updateDimensionProperties: { range: { sheetId: sid, dimension: 'COLUMNS', startIndex: i, endIndex: i + 1 }, properties: { pixelSize: w }, fields: 'pixelSize' } }));
    out[t].forEach((x, i) => {
      if (x.divider) req.push({ repeatCell: { range: { sheetId: sid, startRowIndex: i + 1, endRowIndex: i + 2, startColumnIndex: 0, endColumnIndex: 15 },
        cell: { userEnteredFormat: { backgroundColor: rgb('#D9E1F2'), textFormat: { bold: true } } }, fields: 'userEnteredFormat(backgroundColor,textFormat)' } });
    });
    const col = (ci, vals) => req.push({ setDataValidation: { range: { sheetId: sid, startRowIndex: 1, endRowIndex: n, startColumnIndex: ci, endColumnIndex: ci + 1 }, rule: list(vals) } });
    col(2, ['Functional', 'UI', 'Security', 'Integration']);
    col(8, ['P1', 'P2', 'P3', 'P4']);
    col(9, ['Automatable', 'Partially Automatable', 'Manual']);
    col(11, ['Pass', 'Fail', 'Invalid', 'Unable to Execute']);
    [['Pass', '#D9EAD3'], ['Fail', '#F4CCCC'], ['Invalid', '#EFEFEF'], ['Unable to Execute', '#FFF2CC']].forEach(([v, h]) =>
      req.push({ addConditionalFormatRule: { index: 0, rule: { ranges: [{ sheetId: sid, startRowIndex: 1, endRowIndex: n, startColumnIndex: 11, endColumnIndex: 12 }],
        booleanRule: { condition: { type: 'TEXT_EQ', values: [{ userEnteredValue: v }] }, format: { backgroundColor: rgb(h) } } } } }));
  }
  await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: req } });

  // 4. Summary rows 4-13 + TOTAL row, and _dash_calc!A2
  const cur = await S.values.batchGet({ spreadsheetId: ID, ranges: ["'Summary'!A2:AG4", "'_dash_calc'!A2", "'QA Dashboard'!B2"], valueRenderOption: 'FORMULA' });
  const [sumRows, dc, title] = cur.data.valueRanges;
  const row2 = sumRows.values[0], row4 = sumRows.values[2];
  const shift = (f, n) => typeof f !== 'string' || !f.startsWith('=') ? f
    : f.split('"').map((seg, i) => (i % 2 ? seg : seg.replace(/(\$?[A-Z]{1,2})4(?![0-9])/g, `$1${n}`))).join('"');
  const sumData = TABS.map(([t], i) => [t, ...row4.slice(1).map((f) => shift(f, 4 + i))]);
  const newRow2 = row2.map((f) => (typeof f === 'string' ? f.replace(/([A-Z]{1,2})4:([A-Z]{1,2})5\b/g, '$14:$213') : f));
  let dash = dc.values[0][0];
  OLD.forEach((o, i) => { dash = dash.split(o).join(TABS[i][0]); });
  if (OLD.some((o) => dash.includes(o))) throw new Error('old tab name left in _dash_calc');
  const t0 = (title.values || [['']])[0][0];
  await S.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'USER_ENTERED', data: [
    { range: "'Summary'!A2", values: [newRow2] },
    { range: "'Summary'!A4", values: sumData },
    { range: "'_dash_calc'!A2", values: [[dash]] },
    ...(t0.includes('Client Portal') ? [{ range: "'QA Dashboard'!B2", values: [[t0.replace('Client Portal', 'Patient Portal')]] }] : []),
  ] } });
  const sumSid = meta.data.sheets.find((s) => s.properties.title === 'Summary').properties.sheetId;
  await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: [{ copyPaste: {
    source: { sheetId: sumSid, startRowIndex: 4, endRowIndex: 5, startColumnIndex: 0, endColumnIndex: 33 },
    destination: { sheetId: sumSid, startRowIndex: 5, endRowIndex: 13, startColumnIndex: 0, endColumnIndex: 33 },
    pasteType: 'PASTE_FORMAT' } }] } });
  console.log('Loaded. https://docs.google.com/spreadsheets/d/' + ID + '/edit');
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
