// Merges the two tabs of the Open Questions sheet into one list, then removes the emptied second tab.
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

(async () => {
  const sheets = g.sheets('v4');
  const meta = await sheets.spreadsheets.get({ spreadsheetId: id });
  const [a, b] = meta.data.sheets.map((s) => s.properties);
  const read = async (t) => (await sheets.spreadsheets.values.get({ spreadsheetId: id, range: `'${t}'!A1:G` })).data.values;
  const first = await read(a.title);
  const second = (await read(b.title)).slice(1);
  if (first.length !== 55 || second.length !== 18) throw Error(`unexpected rows ${first.length} ${second.length}`);
  const appended = second.map((r, i) => {
    const row = [...r];
    while (row.length < 7) row.push('');
    row[0] = String(first.length + i);
    return row;
  });
  await sheets.spreadsheets.values.update({ spreadsheetId: id, range: `'${a.title}'!A${first.length + 1}`, valueInputOption: 'RAW', requestBody: { values: appended } });
  const total = first.length + appended.length;
  const range = { sheetId: a.sheetId, startRowIndex: 1, endRowIndex: 55, startColumnIndex: 0, endColumnIndex: 7 };
  const target = { sheetId: a.sheetId, startRowIndex: 55, endRowIndex: total, startColumnIndex: 0, endColumnIndex: 7 };
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: id, requestBody: { requests: [
    { copyPaste: { source: { ...range, startRowIndex: 54, endRowIndex: 55 }, destination: target, pasteType: 'PASTE_FORMAT' } },
    { copyPaste: { source: { ...range, startRowIndex: 54, endRowIndex: 55 }, destination: target, pasteType: 'PASTE_DATA_VALIDATION' } },
    { setBasicFilter: { filter: { range: { sheetId: a.sheetId, startRowIndex: 0, endRowIndex: total, startColumnIndex: 0, endColumnIndex: 7 } } } },
    { updateSheetProperties: { properties: { sheetId: a.sheetId, title: 'Open Questions' }, fields: 'title' } },
    { deleteSheet: { sheetId: b.sheetId } },
  ] } });
  const check = await sheets.spreadsheets.values.get({ spreadsheetId: id, range: "'Open Questions'!A1:G" });
  const after = await sheets.spreadsheets.get({ spreadsheetId: id });
  console.log(JSON.stringify({ tabs: after.data.sheets.map((s) => s.properties.title), rows: check.data.values.length - 1, last: check.data.values.at(-1).slice(0, 3), row56: check.data.values[55].slice(0, 3), numbered: check.data.values.slice(1).every((r, i) => r[0] === String(i + 1)) }));
})().catch((e) => { console.error(e.message); process.exit(1); });
