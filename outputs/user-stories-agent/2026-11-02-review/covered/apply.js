// Sets 13 merged Patient Portal stories from Removed to Covered. Status is column E; rows are re-verified by ID first.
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
const tab = "'Patient Portal'";
const ids = ['EPIC-WEB-US-002', 'EPIC-WEB-US-005', 'EPIC-FUL-US-002', 'EPIC-INTAKE-US-002', 'EPIC-INTAKE-US-004', 'EPIC-INTAKE-US-005', 'EPIC-MED-US-001', 'EPIC-MSG-US-008', 'EPIC-MSG-US-014', 'EPIC-PAY-US-006', 'EPIC-PORTAL-US-002', 'EPIC-PORTAL-US-005', 'EPIC-NOTIF-US-004'];

(async () => {
  const sheets = g.sheets('v4');
  const read = async () => (await sheets.spreadsheets.values.get({ spreadsheetId: id, range: `${tab}!A1:K200` })).data.values;
  const before = await read();
  const rows = ids.map((sid) => {
    const i = before.findIndex((r) => r[0] === sid);
    if (i < 0 || before[i][4] !== 'Removed') throw Error(`${sid} not Removed (row ${i + 1})`);
    return i;
  });
  fs.writeFileSync(path.join(__dirname, 'before.json'), JSON.stringify(rows.map((i) => ({ row: i + 1, id: before[i][0], status: before[i][4] })), null, 1));
  await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: id, requestBody: { valueInputOption: 'RAW', data: rows.map((i) => ({ range: `${tab}!E${i + 1}`, values: [['Covered']] })) } });
  const after = await read();
  const changed = after.flatMap((r, i) => r.map((v, j) => (v !== before[i][j] ? `${i + 1}:${j}` : null)).filter(Boolean));
  console.log(JSON.stringify({ covered: rows.every((i) => after[i][4] === 'Covered'), cellsChanged: changed.length, expected: ids.length }));
})().catch((e) => { console.error(e.message); process.exit(1); });
