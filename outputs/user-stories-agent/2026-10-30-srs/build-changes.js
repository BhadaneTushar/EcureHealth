// Builds changes from proposal-data.js against baseline.json. Writes changes-proposed.json + proposal-tables.md.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const { mods, adds, removals, held } = require('./proposal-data.js');
const b = JSON.parse(fs.readFileSync(path.join(dir, 'baseline.json')));
const tabs = b.tabs.filter((t) => /Portal|Integr/.test(t.name));
const find = (id) => {
  for (const t of tabs) { const r = t.rows.find((x) => x.values && x.values.storyId === id); if (r) return { t, r }; }
  throw new Error('no ' + id);
};
const SRS = 'SRS Phase 1 (30-Oct-2026)';
const clean = (n) => n.replace(/[.;]? [Ss]ee D\d+/g, '. To confirm').replace(/ is D\d+/g, ' to confirm');
const join = (a, s) => (a ? `${a}; ${s}` : s);
const ops = [], rows = [];
const done = new Set([...mods.map((m) => m[0]), ...removals.map((m) => m[0]), ...held]);

const push = (id, set, kind) => {
  const { t, r } = find(id);
  const v = r.values;
  ops.push({ op: 'modify', tab: t.name, match: { row: r.row }, expect: { capability: v.capability, userStory: v.userStory }, set });
  rows.push({ id, tab: t.name, row: r.row, kind, from: v.status, to: set.status || v.status, cap: set.capability || v.capability, story: set.userStory || v.userStory, oldStory: v.userStory, src: set.sourceRef, notes: set.notes });
};

for (const [id, ref, f, note, o = {}] of mods) {
  const v = find(id).r.values;
  const set = { ...f };
  if (f.userStory && !f.status && v.status !== 'TBD') set.status = 'Modified';
  set.sourceRef = join(v.sourceRef, `${SRS} ${ref}`);
  set.notes = clean(o.fresh ? note : join(v.notes, note));
  push(id, set, f.userStory ? 'story' : f.status ? 'status' : 'notes');
}

// Role-only pass: the SRS has no Administrator role (§1.4); Physician (Owner) holds configuration, Staff signs in.
for (const t of tabs) for (const r of t.rows) {
  const v = r.values || {};
  if (!v.storyId || done.has(v.storyId) || !/Administrator|Clinic staff/.test(v.userStory || '')) continue;
  const staff = /^EPIC-AUTH/.test(v.storyId);
  const u = v.userStory
    .replace(/Physician or Administrator/g, staff ? 'Physician or Staff' : 'Physician')
    .replace(/^As an Administrator/, staff ? 'As a Physician or Staff' : 'As a Physician');
  if (u === v.userStory) continue;
  const set = { userStory: u, sourceRef: join(v.sourceRef, `${SRS} §1.4`), notes: join(v.notes, 'Role per SRS §1.4: no Administrator role') };
  if (v.status !== 'TBD') set.status = 'Modified';
  push(v.storyId, set, 'role');
}

for (const [id, why, ref] of removals) {
  const v = find(id).r.values;
  push(id, { status: 'Removed', sourceRef: join(v.sourceRef, ref), notes: join(v.notes, `Removed: ${why}`) }, 'removal');
}

const newRows = [];
for (const [tab, section, id, category, capability, story, ref, note] of adds) {
  const values = { storyId: id, capability, userStory: story, status: 'New', sourceRef: `${SRS} ${ref}`, notes: clean(note) };
  if (tab !== 'Third party Integrations') values.category = category;
  ops.push({ op: 'add', tab, section, values });
  newRows.push({ tab, section, id, category, capability, story, ref, note });
}
// Integrations has no sections.
const fsId = 'EPIC-INT-US-007';
const fsStory = 'As a System, I should store patient files in encrypted private storage, so that photos, IDs and documents are protected.';
ops.push({ op: 'add', tab: 'Third party Integrations', after: { storyId: 'EPIC-INT-US-005' }, values: { storyId: fsId, capability: 'File storage', userStory: fsStory, status: 'New', sourceRef: `${SRS} §Surface table, NFR Encryption`, notes: 'Vendor open' } });
newRows.push({ tab: 'Third party Integrations', section: '', id: fsId, category: '', capability: 'File storage', story: fsStory, ref: '§Surface table, NFR Encryption', note: 'Vendor open' });

const nonRemoval = ops.filter((o) => !(o.op === 'modify' && o.set.status === 'Removed'));
fs.writeFileSync(path.join(dir, 'changes-proposed.json'), JSON.stringify({ changes: ops }, null, 1));
fs.writeFileSync(path.join(dir, 'changes-no-removals.json'), JSON.stringify({ changes: nonRemoval }, null, 1));
fs.writeFileSync(path.join(dir, 'proposal-rows.json'), JSON.stringify({ rows, newRows }, null, 1));
const count = {}; rows.forEach((r) => (count[r.kind] = (count[r.kind] || 0) + 1));
console.log(JSON.stringify({ ops: ops.length, ...count, add: newRows.length }));
