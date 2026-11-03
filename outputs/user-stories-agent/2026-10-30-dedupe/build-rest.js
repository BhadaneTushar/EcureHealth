// Rebuilds what is still outstanding from the live sheet; batches are numbered rest-NN so no old script can pick them up.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const now = JSON.parse(fs.readFileSync(path.join(dir, 'now2.json')));
const all = JSON.parse(fs.readFileSync(path.join(dir, 'changes.json'))).changes;
const m = {};
for (const t of now.tabs) if (/Portal/.test(t.name)) for (const r of t.rows) if (/^EPIC/.test((r.values && r.values.storyId) || '')) m[r.values.storyId] = r.values;
const eq = (v, set) => Object.keys(set).every((k) => String(v[k] || '').trim() === String(set[k] || '').trim());
const rest = all.filter((o) => (o.op === 'delete' ? !!m[o.match.storyId] : !eq(m[o.match.storyId], o.set)));
fs.writeFileSync(path.join(dir, 'changes-rest.json'), JSON.stringify({ changes: rest }, null, 1));
let n = 0; for (let i = 0; i < rest.length; i += 10) fs.writeFileSync(path.join(dir, 'rest-' + String(++n).padStart(2, '0') + '.json'), JSON.stringify({ changes: rest.slice(i, i + 10) }, null, 1));
console.log(JSON.stringify({ total: all.length, rest: rest.length, mods: rest.filter((o) => o.op === 'modify').length, dels: rest.filter((o) => o.op === 'delete').length, batches: n }));
