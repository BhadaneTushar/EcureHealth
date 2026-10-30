// Set every cell on every tab of the user-story sheet to one font at size 10 (font family + size only; bold, colours,
// fills, wrapping and alignment are kept). Auto-fits row heights on the story tabs, then verifies.
//   node set-font.js [--font Verdana] [--apply]   (default Arial)
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const FONT = process.argv.includes('--font') ? process.argv[process.argv.indexOf('--font') + 1] : 'Arial';
const STORY_TABS = ['Provider Portal', 'Patient Portal', 'Third party Integrations'];
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });

async function fonts() {
  const r = await sheets.spreadsheets.get({ spreadsheetId: SHEET, includeGridData: true,
    fields: 'sheets(properties(sheetId,title,gridProperties(rowCount,columnCount)),data(rowData.values(formattedValue,userEnteredFormat.textFormat(fontFamily,fontSize))))' });
  return r.data.sheets.map((s) => {
    const tally = {};
    let bad = 0;
    for (const rd of s.data[0].rowData || []) for (const v of rd.values || []) {
      if (!v.formattedValue) continue;
      const t = v.userEnteredFormat?.textFormat || {};
      const k = `${t.fontFamily || 'default'} ${t.fontSize || 'default'}`;
      tally[k] = (tally[k] || 0) + 1;
      if (t.fontFamily !== FONT || t.fontSize !== 10) bad++;
    }
    return { id: s.properties.sheetId, title: s.properties.title, gp: s.properties.gridProperties, tally, bad };
  });
}

(async () => {
  const before = await fonts();
  for (const s of before) console.log(`${s.title}: ${JSON.stringify(s.tally)}`);
  if (!process.argv.includes('--apply')) return console.log('DRY RUN — nothing written');
  const req = before.map((s) => ({ repeatCell: {
    range: { sheetId: s.id, startRowIndex: 0, endRowIndex: s.gp.rowCount, startColumnIndex: 0, endColumnIndex: s.gp.columnCount },
    cell: { userEnteredFormat: { textFormat: { fontFamily: FONT, fontSize: 10 } } },
    fields: 'userEnteredFormat.textFormat.fontFamily,userEnteredFormat.textFormat.fontSize' } }));
  for (const s of before.filter((x) => STORY_TABS.includes(x.title)))
    req.push({ autoResizeDimensions: { dimensions: { sheetId: s.id, dimension: 'ROWS', startIndex: 0, endIndex: s.gp.rowCount } } });
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests: req } });
  const after = await fonts();
  for (const s of after) console.log(`after ${s.title}: ${JSON.stringify(s.tally)}`);
  const bad = after.filter((s) => s.bad);
  console.log(bad.length ? 'VERIFY FAIL: ' + bad.map((s) => `${s.title} ${s.bad}`).join(', ') : `VERIFY OK — every non-empty cell on all ${after.length} tabs is ${FONT} 10`);
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
