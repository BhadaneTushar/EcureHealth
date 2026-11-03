// Posts proposed-answers.md to the Open Questions sheet. Default is a dry run; pass --apply to write.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../../..');
const GDRIVE = path.join(ROOT, '.gdrive-mcp');
const ID = '175lME3sAs_5NzNJZDL-q5dxXqNRT-gownv8J3QaWVYA', TAB = 'Open Questions';
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const sheets = g.sheets('v4');

const rows = fs.readFileSync(path.join(__dirname, 'proposed-answers.md'), 'utf8').split('\n')
  .filter(l => /^\| \d+ \|/.test(l))
  .map(l => { const p = l.slice(2, -2).split(' | '); if (p.length !== 5) throw new Error('bad row ' + l); return { n: +p[0], area: p[1], status: p[2], answer: p[3], source: p[4] }; });
if (rows.length !== 72) throw new Error('expected 72 rows');

(async () => {
  const meta = await sheets.spreadsheets.get({ spreadsheetId: ID, includeGridData: true, ranges: [`'${TAB}'!C2:C3`],
    fields: 'sheets(properties(title),data(rowData(values(dataValidation))))' });
  console.log('Status validation:', JSON.stringify(meta.data.sheets[0].data[0].rowData?.[0]?.values?.[0]?.dataValidation || null));
  const cur = (await sheets.spreadsheets.values.get({ spreadsheetId: ID, range: `'${TAB}'!A1:E80` })).data.values;
  if (cur.length !== 73) throw new Error('sheet has ' + cur.length + ' rows, expected 73');
  const data = [];
  for (const r of rows) {
    const row = cur[r.n]; // header is index 0, so Sr. No n is index n
    if (+row[0] !== r.n || row[1] !== r.area) throw new Error('row mismatch at ' + r.n);
    const existing = (row[4] || '').trim();
    if (r.n === 70 || r.n === 72) continue; // user marked these; left untouched
    // shortcut: "changed since draft" check is only that Q3-Q71 answer cells are still empty
    if (existing && r.n > 2) throw new Error('row ' + r.n + ' now has an answer: ' + existing);
    const raw = r.answer.replace(/^Keep the existing answer\. (Add: )?/, '');
    const text = (r.status === 'Partly resolved' ? 'Partly resolved: ' : '') + raw[0].toUpperCase() + raw.slice(1);
    const status = r.status === 'Resolved' ? 'Answered' : 'Open'; // sheet dropdown allows only Open/Answered/Closed
    const body = (existing ? existing + '\n\n' : '') + text + '\nSource: ' + r.source;
    data.push({ range: `'${TAB}'!C${r.n + 1}`, values: [[status]] }, { range: `'${TAB}'!E${r.n + 1}`, values: [[body]] });
  }
  console.log('cells to write:', data.length, '\nsample Q1:\n' + data[1].values[0][0]);
  if (!process.argv.includes('--apply')) return console.log('DRY RUN');
  await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'RAW', data } });
  const after = (await sheets.spreadsheets.values.get({ spreadsheetId: ID, range: `'${TAB}'!A1:E80` })).data.values;
  const n = {}; after.slice(1).forEach(r => n[r[2]] = (n[r[2]] || 0) + 1);
  const bad = data.filter(d => { const m = d.range.match(/!([CE])(\d+)/); return after[+m[2] - 1][m[1] === 'C' ? 2 : 4] !== d.values[0][0]; });
  console.log('read back status counts:', n, 'mismatched cells:', bad.length);
})().catch(e => { console.error(e.message); process.exit(1); });
