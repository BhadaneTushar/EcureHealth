// Adds the three design gaps (patients list; search and filters; activity and pharmacy status) to existing stories.
// Each edit is an exact substring swap, so a row that drifted fails before anything is written.
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const id = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const edits = [
  { tab: 'Provider Portal', sid: 'EPIC-QUEUE-US-003', from: 'search for any patient by name, date of birth, email or phone, so that', to: "view a list of all patients, search for any patient by name, date of birth, email or phone, and open a patient's case, so that", note: 'Adds the Patients list (patient, date of birth, state, latest visit, status); a row opens a case. No facesheet page in the design' },
  { tab: 'Patient Portal', sid: 'EPIC-PORTAL-US-003', from: 'visit type and outcome, so that', to: 'visit type and outcome, and search and filter them, so that', note: 'Adds search (condition, medication or ID) and filters: All, In progress, Treated, Not treated' },
  { tab: 'Patient Portal', sid: 'EPIC-PORTAL-US-007', from: 'view my current and past prescriptions', to: 'view, search and filter my current and past prescriptions', note: 'Adds medication search and filters: All, Current, Past' },
  { tab: 'Patient Portal', sid: 'EPIC-PAY-US-007', from: 'view my payments and download', to: 'view, search and filter my payments and download', note: 'Adds search (visit, ID or medication) and filters: All, Charged, Not charged yet, No charge' },
  { tab: 'Patient Portal', sid: 'EPIC-MSG-US-009', from: 'be able to read replies', to: 'be able to search and filter my messages, read replies', note: 'Adds message search and filters: All, Waiting on reply, Answered', source: 'live design erica-khaki.vercel.app /portal/messages' },
  { tab: 'Patient Portal', sid: 'EPIC-PORTAL-US-001', from: 'expected review time in real time, so that', to: 'expected review time in real time, with an activity timeline of what has happened on the visit and an explanation of its pharmacy status, so that', note: 'Adds the visit details Activity tab and "About pharmacy status"', source: 'live design erica-khaki.vercel.app /portal/visits (visit details)' },
];

(async () => {
  const sheets = g.sheets('v4');
  const read = async (t) => (await sheets.spreadsheets.values.get({ spreadsheetId: id, range: `'${t}'!A1:M300` })).data.values;
  const before = { 'Patient Portal': await read('Patient Portal'), 'Provider Portal': await read('Provider Portal') };
  const data = [];
  const backup = [];
  for (const e of edits) {
    const rows = before[e.tab];
    const i = rows.findIndex((r) => r[0] === e.sid);
    if (i < 0 || !rows[i][3].includes(e.from)) throw Error(`${e.sid} text drifted`);
    const r = rows[i];
    const a1 = (col) => `'${e.tab}'!${col}${i + 1}`;
    backup.push({ tab: e.tab, row: i + 1, id: e.sid, story: r[3], source: r[10], note: r[11] });
    data.push({ range: a1('D'), values: [[r[3].replace(e.from, e.to)]] });
    data.push({ range: a1('L'), values: [[`${r[11]}; ${e.note}`]] });
    if (e.source) data.push({ range: a1('K'), values: [[`${r[10]}; ${e.source}`]] });
  }
  fs.writeFileSync(path.join(__dirname, 'before.json'), JSON.stringify(backup, null, 1));
  await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: id, requestBody: { valueInputOption: 'RAW', data } });
  let changed = 0;
  const check = [];
  for (const t of Object.keys(before)) {
    const after = await read(t);
    after.forEach((r, i) => r.forEach((v, j) => { if (v !== (before[t][i] || [])[j]) changed += 1; }));
    for (const e of edits.filter((x) => x.tab === t)) check.push(after.find((r) => r[0] === e.sid)[3].includes(e.to));
  }
  console.log(JSON.stringify({ allApplied: check.every(Boolean), cellsChanged: changed, expected: data.length }));
})().catch((e) => { console.error(e.message); process.exit(1); });
