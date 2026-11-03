// Deletes rows with Status = Answered from the Open Questions sheet and renumbers Sr. No. Backs the rows up first.
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const id = '175lME3sAs_5NzNJZDL-q5dxXqNRT-gownv8J3QaWVYA';
const range = "'Open Questions'!A1:E";

(async () => {
  const sheets = g.sheets('v4');
  const meta = await sheets.spreadsheets.get({ spreadsheetId: id });
  const sheetId = meta.data.sheets.find((s) => s.properties.title === 'Open Questions').properties.sheetId;
  const rows = (await sheets.spreadsheets.values.get({ spreadsheetId: id, range, valueRenderOption: 'UNFORMATTED_VALUE' })).data.values;
  const data = rows.slice(1);
  const statuses = new Set(data.map((r) => r[2]));
  const answered = data.map((r, i) => ({ r, row: i + 1 })).filter((x) => x.r[2] === 'Answered');
  if (rows[0][2] !== 'Status' || data.length !== 69 || answered.length !== 20 || statuses.size !== 2) throw Error(`sheet drifted: ${data.length} rows, ${answered.length} answered`);
  fs.writeFileSync(path.join(__dirname, 'answered-removed.json'), JSON.stringify({ header: rows[0], snapshot: rows, removed: answered.map((x) => x.r) }, null, 1));
  // bottom-up so earlier row indexes stay valid
  const requests = [...answered].reverse().map((x) => ({ deleteDimension: { range: { sheetId, dimension: 'ROWS', startIndex: x.row, endIndex: x.row + 1 } } }));
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: id, requestBody: { requests } });
  const num = typeof data[0][0] === 'number' ? (i) => i + 1 : (i) => String(i + 1);
  await sheets.spreadsheets.values.update({ spreadsheetId: id, range: "'Open Questions'!A2", valueInputOption: 'RAW', requestBody: { values: Array.from({ length: 49 }, (_, i) => [num(i)]) } });
  const after = (await sheets.spreadsheets.values.get({ spreadsheetId: id, range })).data.values.slice(1);
  const kept = data.filter((r) => r[2] !== 'Answered');
  console.log(JSON.stringify({ rows: after.length, allOpen: after.every((r) => r[2] === 'Open'), numbered: after.every((r, i) => r[0] === String(i + 1)), textIntact: after.every((r, i) => r[3] === kept[i][3] && r[4] === kept[i][4]) }));
  console.log(answered.map((x) => `${x.r[0]}. ${x.r[1]}: ${x.r[3]}`).join('\n'));
})().catch((e) => { console.error(e.message); process.exit(1); });
