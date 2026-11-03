// Approved 2026-10-30: merge into survivors (Status Modified), physically delete combined rows. No ID changes.
const fs = require('fs'), path = require('path');
const { merges, E } = require('./build-merge.js');
const b = JSON.parse(fs.readFileSync(path.join(__dirname, 'baseline.json')));
const tabs = b.tabs.filter((t) => /Portal/.test(t.name));
const find = (id) => { for (const t of tabs) { const r = t.rows.find((x) => x.values.storyId === E(id)); if (r) return { t, r, v: r.values }; } throw new Error(id); };
const sum = (a) => { const n = a.filter((x) => x !== '' && x != null).map(Number); return n.length ? String(n.reduce((p, c) => p + c, 0)) : ''; };
const uniq = (a) => [...new Set(a.flatMap((s) => String(s || '').split('; ')).map((s) => s.trim()).filter(Boolean))].join('; ');
const mods = [], dels = [];
for (const [sid, abs, cap, story, why] of merges) {
  const s = find(sid), parts = abs.map(find);
  const set = { status: 'Modified', sourceRef: uniq([s.v.sourceRef, ...parts.map((p) => p.v.sourceRef)]) };
  if (cap) set.capability = cap;
  if (story) set.userStory = story;
  const fe = sum([s.v.frontend, ...parts.map((p) => p.v.frontend)]), be = sum([s.v.backend, ...parts.map((p) => p.v.backend)]);
  if (fe !== String(s.v.frontend || '')) set.frontend = fe;
  if (be !== String(s.v.backend || '')) set.backend = be;
  const extra = fe !== String(s.v.frontend || '') || be !== String(s.v.backend || '') ? ' Estimates added together; re-estimate' : '';
  set.notes = [s.v.notes, `Combined ${abs.map(E).join(', ')} (${why}).${extra}`].filter(Boolean).join('; ');
  mods.push({ op: 'modify', tab: s.t.name, match: { storyId: s.v.storyId }, expect: { capability: s.v.capability, userStory: s.v.userStory }, set });
  for (const p of parts) dels.push({ op: 'delete', tab: p.t.name, match: { storyId: p.v.storyId }, expect: { capability: p.v.capability, userStory: p.v.userStory }, confirmDelete: true });
}
const c = [...mods, ...dels];
fs.writeFileSync(path.join(__dirname, 'changes.json'), JSON.stringify({ changes: c }, null, 1));
let n = 0; for (let i = 0; i < c.length; i += 10) fs.writeFileSync(path.join(__dirname, 'batch-' + String(++n).padStart(2, '0') + '.json'), JSON.stringify({ changes: c.slice(i, i + 10) }, null, 1));
console.log(JSON.stringify({ mods: mods.length, dels: dels.length, batches: n }));
