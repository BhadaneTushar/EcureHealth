// Google Docs publisher for the MOM agent (Recorder). Reuses the local .gdrive-mcp OAuth token
// (drive scope) — Markdown is imported by Drive as a native Google Doc, no DOCX step.
//
//   node gdoc.js list    [--folder <folder URL|ID>]                    list Google Docs whose name contains "MOM"
//   node gdoc.js export  <doc URL|ID>                                  print a MOM Doc as Markdown (history lookup)
//   node gdoc.js publish <mom.md> [--folder <folder URL|ID>] [--dry-run]
//                                                                      create a NEW Doc titled after the .md file
//   node gdoc.js update  <doc URL|ID> <mom.md>                         replace the SAME meeting's Doc (iteration)
//
// --folder accepts a folder URL, an ID, or "My Drive" (= root). --dry-run only runs the read-only
// duplicate-title check.
//
// History is never overwritten: `publish` refuses (exit 2) when a Doc with the same title already
// exists, and `update` refuses when the Doc title differs from the .md file name — one Doc per
// meeting date, earlier MOMs stay untouched.
const fs = require('fs');
const path = require('path');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const DOC_MIME = 'application/vnd.google-apps.document';

function google() {
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8'))
  );
  g.options({ auth });
  return { drive: g.drive('v3') };
}

const fileId = (s) => (s.match(/\/(?:d|folders)\/([\w-]+)/) || [])[1] || s;
const docUrl = (id) => `https://docs.google.com/document/d/${id}/edit`;
const quote = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
const titleOf = (md) => path.basename(md, path.extname(md));

function opts(args) {
  const o = { _: [] };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--folder')
      o.folder = /^my ?drive$/i.test(args[++i]) ? 'root' : fileId(args[i]);
    else if (args[i] === '--dry-run') o.dryRun = true;
    else o._.push(args[i]);
  }
  return o;
}

async function findDocs(drive, { name, prefix, folder }) {
  const q = [`mimeType='${DOC_MIME}'`, 'trashed=false'];
  if (name) q.push(`name='${quote(name)}'`);
  if (prefix) q.push(`name contains '${quote(prefix)}'`);
  if (folder) q.push(`'${folder}' in parents`);
  const res = await drive.files.list({
    q: q.join(' and '),
    fields: 'files(id,name,modifiedTime)',
    orderBy: 'name',
    pageSize: 200,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  });
  return res.data.files || [];
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const o = opts(rest);
  const { drive } = google();

  if (cmd === 'list') {
    const docs = await findDocs(drive, { prefix: 'MOM', folder: o.folder });
    if (!docs.length) return console.log('No MOM Google Docs found.');
    return docs.forEach((d) => console.log(`${d.name}\t${d.modifiedTime}\t${docUrl(d.id)}`));
  }

  if (cmd === 'export') {
    const res = await drive.files.export(
      { fileId: fileId(o._[0]), mimeType: 'text/markdown' },
      { responseType: 'text' }
    );
    return process.stdout.write(res.data);
  }

  if (cmd === 'publish') {
    const md = o._[0];
    const name = titleOf(md);
    const body = fs.readFileSync(md, 'utf8');
    const existing = await findDocs(drive, { name, folder: o.folder });
    if (existing.length) {
      console.error(`EXISTS: "${name}" is already a Google Doc — not overwritten.`);
      existing.forEach((d) => console.error(`  ${docUrl(d.id)}`));
      console.error(
        'Use `update <doc> <md>` only to revise this same meeting after user approval.'
      );
      process.exit(2);
    }
    if (o.dryRun) return console.log(`DRY RUN: would create Google Doc "${name}"`);
    const res = await drive.files.create({
      requestBody: { name, mimeType: DOC_MIME, parents: o.folder ? [o.folder] : undefined },
      media: { mimeType: 'text/markdown', body },
      fields: 'id',
      supportsAllDrives: true,
    });
    return console.log('Created:', docUrl(res.data.id));
  }

  if (cmd === 'update') {
    const [doc, md] = o._;
    const id = fileId(doc);
    const meta = await drive.files.get({ fileId: id, fields: 'name', supportsAllDrives: true });
    if (meta.data.name !== titleOf(md)) {
      console.error(
        `REFUSED: Doc is "${meta.data.name}" but the MOM file is "${titleOf(md)}". ` +
          'Updating would overwrite a different meeting — publish a new Doc instead.'
      );
      process.exit(2);
    }
    await drive.files.update({
      fileId: id,
      media: { mimeType: 'text/markdown', body: fs.readFileSync(md, 'utf8') },
      fields: 'id',
      supportsAllDrives: true,
    });
    return console.log('Updated:', docUrl(id));
  }

  throw new Error(
    'Usage: node gdoc.js list [--folder F] | export <doc> | publish <mom.md> [--folder F] [--dry-run] | update <doc> <mom.md>'
  );
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
