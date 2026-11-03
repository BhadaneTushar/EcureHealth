// Read-only: last sheet revisions, to see who edited the sheet during the apply. Prints no credentials.
const fs = require('fs'), path = require('path');
const G = path.resolve(__dirname, '../../../.gdrive-mcp');
const { google } = require(path.join(G, 'node_modules/googleapis'));
const k = JSON.parse(fs.readFileSync(G + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new google.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G + '/.gdrive-server-credentials.json', 'utf8')));
(async () => {
  const drive = google.drive({ version: 'v3', auth });
  const id = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
  const f = await drive.files.get({ fileId: id, fields: 'modifiedTime,lastModifyingUser(displayName),capabilities(canReadRevisions)' });
  console.log('file', f.data.modifiedTime, f.data.lastModifyingUser && f.data.lastModifyingUser.displayName);
  const r = await drive.revisions.list({ fileId: id, pageSize: 1000, fields: 'revisions(modifiedTime,lastModifyingUser(displayName))' });
  for (const x of (r.data.revisions || []).slice(-15)) console.log(x.modifiedTime, x.lastModifyingUser && x.lastModifyingUser.displayName);
})().catch((e) => console.log('ERR', e.message));
