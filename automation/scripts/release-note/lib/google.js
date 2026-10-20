'use strict';
/**
 * google.js — Google Docs I/O for the release note through the local `.gdrive-mcp` OAuth token
 * (the same setup automation/scripts/mom/gdoc.js and traceability/lib/gsheet.js use). The Doc is
 * created by Drive importing the rendered HTML as a native Google Doc; the Docs API is used only for
 * the optional footer. No other upload path, no credential prompts.
 */
const fs = require('fs');
const path = require('path');

const DOC_MIME = 'application/vnd.google-apps.document';
const docUrl = (id) => `https://docs.google.com/document/d/${id}/edit`;
const fileId = (s) => (String(s).match(/\/(?:d|folders)\/([\w-]+)/) || [])[1] || String(s);
const quote = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

/** Real client from the local gdrive MCP install; { error } when it is not set up. */
function googleClient(root) {
  if (process.env.RELEASE_NOTE_GOOGLE_CLIENT)
    return require(path.resolve(process.env.RELEASE_NOTE_GOOGLE_CLIENT))(); // test seam
  const dir = path.join(root, '.gdrive-mcp');
  const need = [
    'node_modules/googleapis',
    'gcp-oauth.keys.json',
    '.gdrive-server-credentials.json',
  ];
  const missing = need.filter((f) => !fs.existsSync(path.join(dir, f)));
  if (missing.length)
    return {
      error: `local gdrive MCP not set up (missing .gdrive-mcp/${missing.join(', .gdrive-mcp/')})`,
    };
  const { google } = require(path.join(dir, 'node_modules', 'googleapis'));
  const keys = JSON.parse(fs.readFileSync(path.join(dir, 'gcp-oauth.keys.json'), 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new google.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(path.join(dir, '.gdrive-server-credentials.json'), 'utf8'))
  );
  return {
    drive: google.drive({ version: 'v3', auth }),
    docs: google.docs({ version: 'v1', auth }),
  };
}

async function findDocs(client, { name, folder }) {
  const q = [`mimeType='${DOC_MIME}'`, 'trashed=false', `name='${quote(name)}'`];
  if (folder) q.push(`'${folder}' in parents`);
  const res = await client.drive.files.list({
    q: q.join(' and '),
    fields: 'files(id,name,modifiedTime)',
    pageSize: 50,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  });
  return res.data.files || [];
}

async function createDoc(client, { title, html, folder }) {
  const res = await client.drive.files.create({
    requestBody: { name: title, mimeType: DOC_MIME, parents: folder ? [folder] : undefined },
    media: { mimeType: 'text/html', body: html },
    fields: 'id,name,mimeType',
    supportsAllDrives: true,
  });
  if (!res.data || !res.data.id || res.data.mimeType !== DOC_MIME)
    throw new Error('Drive did not return a Google Doc id — the Doc was not created');
  return res.data.id;
}

async function docName(client, id) {
  const res = await client.drive.files.get({
    fileId: id,
    fields: 'name,mimeType',
    supportsAllDrives: true,
  });
  return res.data;
}

async function replaceDoc(client, id, html) {
  await client.drive.files.update({
    fileId: id,
    media: { mimeType: 'text/html', body: html },
    fields: 'id',
    supportsAllDrives: true,
  });
}

async function exportHtml(client, id) {
  const res = await client.drive.files.export(
    { fileId: id, mimeType: 'text/html' },
    { responseType: 'text' }
  );
  return String(res.data);
}

/** Best-effort footer "<Document Identifier> · Version <v>". Never fails the run. */
async function addFooter(client, id, footer) {
  if (!client.docs) return { ok: false, reason: 'Docs API client unavailable' };
  try {
    const doc = await client.docs.documents.get({ documentId: id, fields: 'footers' });
    if (doc.data.footers && Object.keys(doc.data.footers).length)
      return { ok: true, reason: 'footer already present' };
    const r = await client.docs.documents.batchUpdate({
      documentId: id,
      requestBody: { requests: [{ createFooter: { type: 'DEFAULT' } }] },
    });
    const footerId = r.data.replies[0].createFooter.footerId;
    await client.docs.documents.batchUpdate({
      documentId: id,
      requestBody: {
        requests: [{ insertText: { location: { segmentId: footerId, index: 0 }, text: footer } }],
      },
    });
    return { ok: true, reason: 'footer added' };
  } catch (e) {
    return { ok: false, reason: `footer not added (${e.message})` };
  }
}

module.exports = {
  DOC_MIME,
  docUrl,
  fileId,
  googleClient,
  findDocs,
  createDoc,
  docName,
  replaceDoc,
  exportHtml,
  addFooter,
};
