// File-backed fake Google Drive/Docs client for tests/release-note/test-release-note.js (loaded via
// RELEASE_NOTE_GOOGLE_CLIENT). State lives in RELEASE_NOTE_FAKE_STATE so it survives between CLI runs.
// Mimics Drive's HTML import/export: links come back wrapped in google.com/url?q=…, cell text in
// <p><span>. RELEASE_NOTE_FAKE_CORRUPT=1 drops the last table on export; RELEASE_NOTE_FAKE_DOWN=1
// simulates a missing integration.
const fs = require('fs');

const FILE = process.env.RELEASE_NOTE_FAKE_STATE;
const load = () =>
  fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { docs: {}, next: 1, log: [] };
const save = (s) => fs.writeFileSync(FILE, JSON.stringify(s));
const DOC = 'application/vnd.google-apps.document';

function exported(html) {
  let h = html
    .replace(
      /<a href="([^"]+)">/g,
      (_, u) =>
        `<a href="https://www.google.com/url?q=${encodeURIComponent(u.replace(/&amp;/g, '&'))}&amp;sa=D&amp;source=editors">`
    )
    .replace(/(<td[^>]*>)([\s\S]*?)(<\/td>)/g, '$1<p class="c1"><span class="c2">$2</span></p>$3');
  if (process.env.RELEASE_NOTE_FAKE_CORRUPT) {
    const i = h.lastIndexOf('<table');
    h = h.slice(0, i) + h.slice(h.indexOf('</table>', i) + 8);
  }
  return `<html><head><style>.c1{margin:0}</style></head>${h.replace(/^[\s\S]*<body>|<\/body>[\s\S]*$/g, '')}</html>`;
}

module.exports = () => {
  if (process.env.RELEASE_NOTE_FAKE_DOWN) return { error: 'local gdrive MCP not set up (fake)' };
  const drive = {
    files: {
      async list({ q }) {
        const name = (q.match(/name='((?:[^'\\]|\\.)*)'/) || [])[1];
        const s = load();
        const files = Object.entries(s.docs)
          .filter(([, d]) => d.name === name.replace(/\\'/g, "'"))
          .map(([id, d]) => ({ id, name: d.name }));
        return { data: { files } };
      },
      async create({ requestBody, media }) {
        const s = load();
        const id = `doc${s.next++}`;
        s.docs[id] = { name: requestBody.name, html: media.body, footer: null };
        s.log.push(`create ${id}`);
        save(s);
        return { data: { id, name: requestBody.name, mimeType: DOC } };
      },
      async get({ fileId }) {
        const d = load().docs[fileId];
        if (!d) throw Object.assign(new Error('File not found'), { code: 404 });
        return { data: { name: d.name, mimeType: DOC } };
      },
      async update({ fileId, media }) {
        const s = load();
        s.docs[fileId].html = media.body;
        s.log.push(`update ${fileId}`);
        save(s);
        return { data: { id: fileId } };
      },
      async export({ fileId }) {
        return { data: exported(load().docs[fileId].html) };
      },
    },
  };
  const docs = {
    documents: {
      async get({ documentId }) {
        const d = load().docs[documentId];
        return { data: { footers: d.footer ? { f1: {} } : undefined } };
      },
      async batchUpdate({ documentId, requestBody }) {
        const s = load();
        const r = requestBody.requests[0];
        if (r.insertText) s.docs[documentId].footer = r.insertText.text;
        save(s);
        return { data: { replies: [{ createFooter: { footerId: 'f1' } }] } };
      },
    },
  };
  return { drive, docs };
};
