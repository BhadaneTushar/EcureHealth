// Approved rule 2026-10-30: combined rows are deleted only when Status = New; Retained or Modified rows become Removed.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const now = JSON.parse(fs.readFileSync(path.join(dir, 'now.json')));
const { merges, E } = require('./build-merge.js');
const old = JSON.parse(fs.readFileSync(path.join(dir, 'first-attempt/changes-with-all-deletes.json'))).changes;
const m = {};
for (const t of now.tabs) if (/Portal/.test(t.name)) for (const r of t.rows) if (/^EPIC/.test((r.values && r.values.storyId) || '')) m[r.values.storyId] = { tab: t.name, v: r.values };
const into = {};
for (const [sid, abs] of merges) for (const a of abs) into[E(a)] = E(sid);
const todo = old.filter((o) => o.op === 'modify' && !Object.keys(o.set).every((k) => String(m[o.match.storyId].v[k] || '').trim() === String(o.set[k] || '').trim()));
const rem = [], del = [];
for (const o of old.filter((x) => x.op === 'delete')) {
  const { v } = m[o.match.storyId];
  if (v.status === 'New') del.push(o);
  else rem.push({ op: 'modify', tab: o.tab, match: o.match, expect: o.expect, set: { status: 'Removed', notes: [v.notes, `Merged into ${into[o.match.storyId]}`].filter(Boolean).join('; ') } });
}
const c = [...todo, ...rem, ...del];
fs.writeFileSync(path.join(dir, 'changes.json'), JSON.stringify({ changes: c }, null, 1));
let n = 0; for (let i = 0; i < c.length; i += 10) fs.writeFileSync(path.join(dir, 'batch-' + String(++n).padStart(2, '0') + '.json'), JSON.stringify({ changes: c.slice(i, i + 10) }, null, 1));
console.log(JSON.stringify({ survivors: todo.length, removed: rem.length, deleted: del.length, batches: n }));
