// Usage: node apply-ac.cjs <ISSUE-KEY> <ops.json> [--dry]
// ops: [{op:'replace', match:'<paragraph text prefix>', with:['para', ...]},
//       {op:'insertAfter', match:'<paragraph text prefix>', with:['para', ...]}]
// Each paragraph is matched by the start of its text; it must match exactly one paragraph. Writes before/after snapshots next to this script.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../../..');
for (const l of fs.readFileSync(root + '/.env', 'utf8').split(/\r?\n/)) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ''); }
const [key, opsFile, dry] = process.argv.slice(2);
let ops = JSON.parse(fs.readFileSync(opsFile, 'utf8')); if (!Array.isArray(ops)) ops = ops.jira[key];
const base = process.env.JIRA_BASE_URL.replace(/\/$/, '');
const H = { Authorization: 'Basic ' + Buffer.from(process.env.JIRA_EMAIL + ':' + process.env.JIRA_API_TOKEN).toString('base64'), Accept: 'application/json', 'Content-Type': 'application/json' };
const txt = n => n.text || (n.content || []).map(txt).join('');
const para = t => ({ type: 'paragraph', content: [{ type: 'text', text: t }] });
function findPara(doc, prefix) {
  const hits = [];
  (function walk(n, parent, grand) {
    if (n.type === 'paragraph' && txt(n).trim().startsWith(prefix)) hits.push({ n, parent, grand });
    for (const c of n.content || []) walk(c, n, parent);
  })(doc, null, null);
  if (hits.length !== 1) throw new Error(`"${prefix.slice(0, 60)}" matched ${hits.length} paragraphs`);
  return hits[0];
}
const plain = d => { const o = []; (function w(n) { if (n.type === 'paragraph' || n.type === 'heading') o.push(txt(n)); else (n.content || []).forEach(w); })(d); return o; };
(async () => {
  const r = await fetch(`${base}/rest/api/3/issue/${key}?fields=description,summary,status`, { headers: H });
  if (!r.ok) throw new Error('GET ' + r.status);
  const before = (await r.json()).fields;
  const doc = JSON.parse(JSON.stringify(before.description)); let newSummary = before.summary;
  for (const o of ops) {
    if (o.op === 'summary') { newSummary = o.with; continue; }
    if (o.op === 'insertAfterLast') { let last = null; (function w(n, p, g) { if (n.type === 'paragraph') last = { n, parent: p, grand: g }; for (const c of n.content || []) w(c, n, p); })(doc, null, null); o.match = txt(last.n).trim(); o.op = 'insertAfter'; }
    const { n, parent, grand } = findPara(doc, o.match);
    if ((n.content || []).some(c => c.marks && c.marks.length) && o.op === 'replace') throw new Error('formatted text in: ' + o.match.slice(0, 60));
    let container = parent, target = n, mk = para;
    if (parent.type === 'listItem') { container = grand; target = parent; mk = t => ({ type: 'listItem', content: [para(t)] }); }
    const i = container.content.indexOf(target);
    const add = o.with.map(mk);
    if (o.op === 'replace') container.content.splice(i, 1, ...add); else container.content.splice(i + 1, 0, ...add);
  }
  const b = plain(before.description), a = plain(doc);
  if (newSummary !== before.summary) console.log('--- summary: ' + before.summary.slice(0,90) + ' => ' + newSummary);
  console.log('--- removed:'); b.filter(x => !a.includes(x)).forEach(x => console.log('  - ' + x.slice(0, 160)));
  console.log('--- added:'); a.filter(x => !b.includes(x)).forEach(x => console.log('  + ' + x.slice(0, 160)));
  if (dry) { fs.writeFileSync(path.join(__dirname, `${key}.preview.json`), JSON.stringify({ description: doc })); return console.log('DRY RUN — nothing written'); }
  fs.writeFileSync(path.join(__dirname, `${key}.before.json`), JSON.stringify(before, null, 1));
  const p = await fetch(`${base}/rest/api/3/issue/${key}?notifyUsers=false`, { method: 'PUT', headers: H, body: JSON.stringify({ fields: newSummary !== before.summary ? { description: doc, summary: newSummary } : { description: doc } }) });
  if (!p.ok) { console.log('PUT failed', p.status, await p.text()); process.exit(1); }
  const after = (await (await fetch(`${base}/rest/api/3/issue/${key}?fields=description,summary,status`, { headers: H })).json()).fields;
  fs.writeFileSync(path.join(__dirname, `${key}.after.json`), JSON.stringify(after, null, 1));
  const ok = JSON.stringify(plain(after.description)) === JSON.stringify(a) && after.summary === newSummary && after.status.name === before.status.name;
  console.log(ok ? `WRITTEN + VERIFIED ${key} (status unchanged; summary as planned)` : 'VERIFY MISMATCH');
})().catch(e => { console.log('ERR', e.message); process.exit(1); });
