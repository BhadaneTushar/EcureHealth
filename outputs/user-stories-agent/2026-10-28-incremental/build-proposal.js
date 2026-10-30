// Builds changes-proposed.json + proposal-tables.md from proposal-data.js against baseline.json.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const base = require(path.join(dir, 'baseline.json'));
const { rows, adds } = require(path.join(dir, 'proposal-data.js'));
const TAB = { PP: 'Provider Portal', PtP: 'Patient Portal', TPI: 'Third party Integrations' };
const join = (a, b) => (a ? (b ? `${a}; ${b}` : a) : b || '');

const errors = [];
const byTab = {};
for (const t of base.tabs) byTab[t.name] = t;

// every baseline story row must be in the proposal exactly once
const seen = new Set();
for (const p of rows) {
  const key = `${p.t}:${p.r}`;
  if (seen.has(key)) errors.push(`duplicate entry ${key}`);
  seen.add(key);
}
for (const [abbr, name] of Object.entries(TAB)) {
  for (const r of byTab[name].rows) if (r.type === 'story' && !seen.has(`${abbr}:${r.row}`)) errors.push(`baseline row not in proposal: ${abbr} r${r.row} ${r.values.storyId}`);
}

const changes = [];
const out = []; // rendered rows
for (const p of rows) {
  const tab = byTab[TAB[p.t]];
  const b = tab.rows.find((x) => x.row === p.r && x.type === 'story');
  if (!b) { errors.push(`no story at ${p.t} r${p.r}`); continue; }
  const v = b.values;
  const fin = { ...v };
  const set = {};
  const put = (k, val) => { if (val !== undefined && val !== (v[k] || '')) { set[k] = val; fin[k] = val; } };
  put('status', p.s);
  put('capability', p.c);
  put('userStory', p.u);
  put('sourceRef', p.src !== undefined ? p.src : p.srcAdd ? join(v.sourceRef, p.srcAdd) : undefined);
  put('notes', p.n !== undefined ? p.n : p.nAdd ? join(v.notes, p.nAdd) : undefined);
  if (p.u && !/^As an? .+, I should be able to .+, so that .+\.$/.test(p.u)) errors.push(`format: ${p.t} r${p.r}`);
  if (/\bprovider\b/.test(p.u || '')) errors.push(`umbrella role: ${p.t} r${p.r}`);
  if (Object.keys(set).length) changes.push({ op: 'modify', tab: TAB[p.t], match: { row: p.r }, expect: { capability: v.capability || '', userStory: v.userStory || '' }, set });
  out.push({ ...p, id: v.storyId, before: v, fin, changed: Object.keys(set) });
}
const ids = new Set(base.tabs.flatMap((t) => t.rows.map((r) => r.values && r.values.storyId).filter(Boolean)));
for (const a of adds) {
  if (ids.has(a.v.storyId)) errors.push(`ID exists: ${a.v.storyId}`);
  const tab = byTab[TAB[a.t]];
  if (!tab.rows.some((r) => r.type !== 'story' && (r.name || '').trim() === a.section)) errors.push(`no section "${a.section}" on ${a.t}`);
  if (!/^As an? .+, I should be able to .+, so that .+\.$/.test(a.v.userStory)) errors.push(`format: ${a.v.storyId}`);
  changes.push({ op: 'add', tab: TAB[a.t], section: a.section, values: a.v });
}
fs.writeFileSync(path.join(dir, 'changes-proposed.json'), JSON.stringify({ changes }, null, 1));

// ── tables ──
const esc = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const md = [];
const kinds = { W: 'Wording', M: 'Material', C: 'Citation', N: 'Notes', X: 'Removal' };
const count = {};
for (const o of out) { const k = `${o.t}|${o.s}`; count[k] = (count[k] || 0) + 1; }
for (const a of adds) { const k = `${a.t}|${a.v.status}+`; count[k] = (count[k] || 0) + 1; }
md.push('### Counts (proposed Status per tab; "+" = new rows)\n');
md.push('| Tab | Retained | Modified | New | TBD | Removed | New rows (New) | New rows (TBD) | Rows changed |');
md.push('|---|---|---|---|---|---|---|---|---|');
for (const [abbr, name] of Object.entries(TAB)) {
  const c = (s) => count[`${abbr}|${s}`] || 0;
  const changed = out.filter((o) => o.t === abbr && o.changed.length).length;
  md.push(`| ${name} | ${c('Retained')} | ${c('Modified')} | ${c('New')} | ${c('TBD')} | ${c('Removed')} | ${c('New+')} | ${c('TBD+')} | ${changed} |`);
}
for (const [abbr, name] of Object.entries(TAB)) {
  md.push(`\n### ${name} — every row (proposed)\n`);
  md.push('| Row | User Story ID | Change | Status (now → proposed) | Capability | User Story (proposed) | Source Reference | Notes or Change Rationale |');
  md.push('|---|---|---|---|---|---|---|---|');
  for (const o of out.filter((x) => x.t === abbr)) {
    const st = o.before.status === o.s ? o.s : `${o.before.status} → **${o.s}**`;
    md.push(`| r${o.r} | ${o.id} | ${o.changed.length ? kinds[o.k] : '—'} | ${st} | ${esc(o.fin.capability)} | ${esc(o.fin.userStory)} | ${esc(o.fin.sourceRef)} | ${esc(o.fin.notes)} |`);
  }
  const na = adds.filter((a) => a.t === abbr);
  if (na.length) {
    md.push(`\n**New rows — ${name}** (sheet format)\n`);
    md.push('| User Story ID | Section | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |');
    md.push('|---|---|---|---|---|---|---|---|');
    for (const a of na) md.push(`| ${a.v.storyId} | ${a.section} | ${esc(a.v.category)} | ${esc(a.v.capability)} | ${esc(a.v.userStory)} | ${a.v.status} | ${esc(a.v.sourceRef)} | ${esc(a.v.notes)} |`);
  }
}
md.push('\n### Status change table\n');
md.push('| User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |');
md.push('|---|---|---|---|---|---|');
for (const o of out.filter((x) => x.before.status !== x.s)) md.push(`| ${o.id} / ${o.t} r${o.r} | ${o.before.status} | ${o.s} | ${esc(o.fin.notes)} | ${esc(o.fin.sourceRef)} | ${o.s === 'Removed' ? 'Separate approval' : 'Apply'} |`);
fs.writeFileSync(path.join(dir, 'proposal-tables.md'), md.join('\n') + '\n');

const ops = changes.reduce((m, c) => ((m[c.op] = (m[c.op] || 0) + 1), m), {});
console.log('ops', JSON.stringify(ops), '| rows', out.length, '| changed', out.filter((o) => o.changed.length).length, '| status changes', out.filter((o) => o.before.status !== o.s).length);
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors');
