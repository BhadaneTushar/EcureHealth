// Read-only: export the sheet as xlsx to a given dir, to see the colours the Drive UI stores on dropdown options.
const fs = require('fs'), path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8')); const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const drive = g.drive({ version: 'v3', auth });
(async () => {
  const r = await drive.files.export({ fileId: '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }, { responseType: 'arraybuffer' });
  fs.writeFileSync(path.join(process.argv[2], 'probe.xlsx'), Buffer.from(r.data));
  console.log('bytes', r.data.byteLength);
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
