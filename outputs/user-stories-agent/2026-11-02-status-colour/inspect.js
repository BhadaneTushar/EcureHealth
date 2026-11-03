// Read-only: how Status colours are stored on Patient Portal (rules, cell formats, dropdown).
const fs = require('fs'), path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8')); const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });
const ID = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const hex = (o) => (o ? '#' + ['red', 'green', 'blue'].map((x) => Math.round((o[x] || 0) * 255).toString(16).padStart(2, '0')).join('') : 'none');
(async () => {
  const r = await sheets.spreadsheets.get({ spreadsheetId: ID, includeGridData: true, ranges: ["'Patient Portal'!E1:E130"],
    fields: 'sheets(properties(sheetId,title,gridProperties),conditionalFormats,data(rowData(values(formattedValue,effectiveFormat(backgroundColor,textFormat(foregroundColor,bold)),userEnteredFormat(backgroundColor,textFormat(foregroundColor,bold)),dataValidation))))' });
  const s = r.data.sheets[0];
  console.log(s.properties.title, JSON.stringify(s.properties.gridProperties));
  const cfs = s.conditionalFormats || [];
  console.log('CF rules:', cfs.length);
  cfs.forEach((cf, i) => console.log(i, JSON.stringify(cf.ranges), cf.booleanRule?.condition?.type, (cf.booleanRule?.condition?.values || []).map((v) => v.userEnteredValue).join('|'), hex(cf.booleanRule?.format?.backgroundColor), hex(cf.booleanRule?.format?.textFormat?.foregroundColor)));
  const dv = {}, combo = {};
  (s.data[0].rowData || []).forEach((row, i) => {
    const v = (row.values || [])[0] || {};
    const key = (v.formattedValue || '') + ' | eff bg ' + hex(v.effectiveFormat?.backgroundColor) + ' fg ' + hex(v.effectiveFormat?.textFormat?.foregroundColor) + ' bold=' + !!v.effectiveFormat?.textFormat?.bold + ' | ue bg ' + hex(v.userEnteredFormat?.backgroundColor) + ' | dv=' + (v.dataValidation ? 'y' : 'n');
    (combo[key] = combo[key] || []).push(i + 1);
    if (v.dataValidation) { const d = JSON.stringify(v.dataValidation); dv[d] = (dv[d] || 0) + 1; }
  });
  Object.entries(combo).sort().forEach(([k2, v]) => console.log(k2, 'x' + v.length, v.slice(0, 12).join(',')));
  console.log('DV variants:'); Object.entries(dv).forEach(([k2, v]) => console.log(v, k2));
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
