// Merge section outputs s1..s6 into scenarios-patient-portal.json + test-scenarios-patient-portal.md
// Renumbers temporary IDs (TS-MOD-<offset>) to sequential TS-MOD-001.. per module, in section order,
// and rewrites the same IDs inside the Markdown fragments.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'sections');
const order = ['s1', 's2', 's3', 's4', 's5', 's6'];

const sections = order.map((s) => ({
  key: s,
  json: JSON.parse(fs.readFileSync(path.join(dir, s + '.json'), 'utf8')),
  md: fs.readFileSync(path.join(dir, s + '.md'), 'utf8'),
}));

const map = {};
const next = {};
const rows = [];
for (const sec of sections) {
  for (const r of sec.json.rows) {
    if (!r.scenarioId) {
      rows.push({ section: r.section });
      continue;
    }
    const m = r.scenarioId.match(/^TS-([A-Z]+)-(\d+)$/);
    if (!m) throw new Error(`${sec.key}: bad ID ${r.scenarioId}`);
    const key = sec.key + ':' + r.scenarioId;
    if (map[key]) throw new Error(`${sec.key}: duplicate ID ${r.scenarioId}`);
    next[m[1]] = (next[m[1]] || 0) + 1;
    map[key] = `TS-${m[1]}-${String(next[m[1]]).padStart(3, '0')}`;
    const keep = ['subModule', 'userStory', 'category', 'scenario', 'preconditions', 'testSteps', 'testData',
      'expectedResult', 'testLayer', 'apiEndpoint', 'priority', 'automation', 'technique'];
    const clean = Object.fromEntries(keep.map((k) => [k, r[k] ?? '']));
    rows.push({ scenarioId: map[key], ...clean, status: '', jiraLink: '', comments: '' });
  }
}

// ---- Cross-section optimization (IDs are the first-pass sequential IDs) ----
const MERGES = {
  'TS-PORTAL-034': 'TS-NOTIF-014',
  'TS-PORTAL-035': 'TS-NOTIF-015',
  'TS-PORTAL-036': 'TS-NOTIF-016',
  'TS-MED-033': 'TS-INTAKE-011',
  'TS-FUL-017': 'TS-PORTAL-076',
  'TS-REF-045': 'TS-REF-017',
  'TS-INTAKE-128': 'TS-INTAKE-113',
  'TS-NOTIF-029': 'TS-PORTAL-081',
};
const byId = Object.fromEntries(rows.filter((r) => r.scenarioId).map((r) => [r.scenarioId, r]));
const mergeLog = [];
for (const [gone, keep] of Object.entries(MERGES)) {
  const g = byId[gone], k = byId[keep];
  if (!g || !k) throw new Error('merge target missing ' + gone + ' / ' + keep);
  // union parents: split "STORY · AC, AC" groups on ", EPIC-" boundaries
  const groups = (s) => s.split(/,\s*(?=EPIC-)/).map((x) => x.trim()).filter(Boolean);
  const all = [...groups(k.userStory)];
  for (const grp of groups(g.userStory)) if (!all.includes(grp)) all.push(grp);
  k.userStory = all.join(', ');
  mergeLog.push({ gone, keep, parents: g.userStory, scenario: g.scenario });
}
for (let i = rows.length - 1; i >= 0; i--) if (MERGES[rows[i].scenarioId]) rows.splice(i, 1);
// renumber again so IDs stay contiguous
const map2 = {};
const next2 = {};
for (const r of rows) {
  if (!r.scenarioId) continue;
  const mod = r.scenarioId.split('-')[1];
  next2[mod] = (next2[mod] || 0) + 1;
  const nid = `TS-${mod}-${String(next2[mod]).padStart(3, '0')}`;
  map2[r.scenarioId] = nid;
  r.scenarioId = nid;
}
for (const [gone, keep] of Object.entries(MERGES)) map2[gone] = map2[keep];
for (const k of Object.keys(map)) map[k] = map2[map[k]];
for (const m of mergeLog) { m.keepFinal = map2[m.keep]; }
fs.writeFileSync(path.join(__dirname, 'sections', '_merge-log.json'), JSON.stringify(mergeLog, null, 1));
Object.assign(next, next2);
for (const k of Object.keys(next)) if (!next2[k]) delete next[k];

const out = {
  title: 'Test Scenarios - Patient Portal',
  folderId: process.env.SHEET_FOLDER_ID || undefined,
  tabs: [{ name: 'Patient Portal', rows }],
};
fs.writeFileSync(path.join(__dirname, 'scenarios-patient-portal.json'), JSON.stringify(out, null, 1));

// Rewrite IDs in Markdown fragments (longest first so TS-X-1001 is not hit by TS-X-100)
const mdParts = sections.map((sec) => {
  const ids = Object.keys(map)
    .filter((k) => k.startsWith(sec.key + ':'))
    .map((k) => k.slice(sec.key.length + 1))
    .sort((a, b) => b.length - a.length);
  let md = sec.md;
  if (ids.length) {
    const re = new RegExp('\\b(' + ids.map((i) => i.replace(/-/g, '\\-')).join('|') + ')\\b', 'g');
    md = md.replace(re, (id) => map[sec.key + ':' + id]);
  }
  // Prefix section-local OQ ids are already unique (OQ-sN-NN)
  return md;
});
fs.writeFileSync(path.join(__dirname, 'sections', '_merged-body.md'), mdParts.join('\n\n---\n\n'));
fs.writeFileSync(path.join(__dirname, 'sections', '_id-map.json'), JSON.stringify(map, null, 1));

const sc = rows.filter((r) => r.scenarioId);
const count = (k) => sc.reduce((a, r) => ((a[r[k]] = (a[r[k]] || 0) + 1), a), {});
console.log('scenarios', sc.length, 'modules', JSON.stringify(next));
for (const k of ['priority', 'category', 'testLayer', 'automation']) console.log(k, JSON.stringify(count(k)));
const tech = {};
sc.forEach((r) => String(r.technique || '').split(/[,+ /]+/).filter(Boolean).forEach((t) => (tech[t] = (tech[t] || 0) + 1)));
console.log('technique', JSON.stringify(tech));
