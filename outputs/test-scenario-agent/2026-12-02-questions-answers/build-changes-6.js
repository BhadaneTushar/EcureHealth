// Batch 6 (2026-12-03): scenario changes for the 44 stories in user-stories-agent/2026-12-01-questions-triage/sprint2/pending2-work.json.
//   node build-changes-6.js   -> scenario-changes.json (this batch only) + scenario-changes.batch6.json + scenario-preview-6.md
// Stories in stories-6.js. "old" is taken verbatim from live-snapshot.json (refreshed 2026-12-03); new IDs = workbook-wide max per prefix + 1.
// Answers with open:true get no change. Earlier batch files (.full, .batch3, .batch4, .batch-s2, .batch5) are not touched.
const fs = require('fs');
const path = require('path');
const snap = require('./live-snapshot.json');
const COL = 'ABCDEFGHIJKLMN';
const SKIP = ['QA Dashboard', 'Summary', '_dash_calc', '_dropdowns'];

function find(book, id) {
  const hits = [];
  for (const [tab, rows] of Object.entries(snap[book].tabs)) {
    if (SKIP.includes(tab)) continue;
    for (const r of rows) if (r[0] === id) hits.push({ tab, row: r });
  }
  if (hits.length !== 1) throw new Error(`${book} ${id}: ${hits.length} rows`);
  return hits[0];
}
const maxN = {};
for (const book of ['patient', 'provider']) {
  maxN[book] = {};
  for (const [tab, rows] of Object.entries(snap[book].tabs)) {
    if (SKIP.includes(tab)) continue;
    for (const r of rows) {
      const m = (r[0] || '').match(/^(TS-[A-Z]+)-(\d+)$/);
      if (m) maxN[book][m[1]] = Math.max(maxN[book][m[1]] || 0, +m[2]);
    }
  }
}

const P = 'provider', T = 'patient';
const M = (book, id, column, nw) => ({ t: 'modify', book, id, column, new: nw });
const A = (book, afterId, prefix, v) => ({ t: 'add', book, afterId, prefix, v });
const C = (ids, note) => ({ t: 'covered', ids, note });

const stories = require('./stories-6.js')({ M, A, C, P, T });

// ---------------------------------------------------------------- input answers
const work = require('../../user-stories-agent/2026-12-01-questions-triage/sprint2/pending2-work.json');
const byKey = Object.fromEntries((Array.isArray(work) ? work : Object.values(work)).map((s) => [s.key, s]));
const ansOf = (key, q) => (byKey[key]?.newAnswers || []).find((a) => String(a.q) === String(q));

// every non-open answer must have an entry; no open answer may carry a change
const problems = [];
for (const s of Object.values(byKey)) for (const a of s.newAnswers) {
  const st = stories.find((x) => x.key === s.key);
  const q = st && st.qs.find((x) => String(x.q) === String(a.q));
  if (a.open && q && q.items.some((i) => i.t !== 'covered')) problems.push(`${s.key} Q${a.q} is open but has changes`);
  if (!a.open && !q) problems.push(`${s.key} Q${a.q} has no entry`);
}
for (const s of stories) {
  if (!byKey[s.key]) problems.push(`${s.key} not in input`);
  for (const q of s.qs) if (!ansOf(s.key, q.q)) problems.push(`${s.key} Q${q.q} not in input`);
}
if (problems.length) throw new Error('coverage:\n' + problems.join('\n'));

// ---------------------------------------------------------------- build
const out = { modify: [], add: [] };
const counter = JSON.parse(JSON.stringify(maxN));
const seen = new Set();
for (const s of stories) for (const q of s.qs) for (const it of q.items) {
  if (it.t === 'modify') {
    const { tab, row } = find(it.book, it.id);
    const k = it.book + it.id + it.column;
    if (seen.has(k)) throw new Error('duplicate modify ' + k);
    if ('KLM'.includes(it.column)) throw new Error('K/L/M not allowed ' + k);
    seen.add(k);
    it.tab = tab; it.old = row[COL.indexOf(it.column)] || '';
    if (it.old === it.new) throw new Error('no-op modify ' + k);
    out.modify.push({ sheet: snap[it.book].id, tab, id: it.id, column: it.column, old: it.old, new: it.new });
  } else if (it.t === 'add') {
    const { tab, row } = find(it.book, it.afterId);
    const n = ++counter[it.book][it.prefix];
    const id = `${it.prefix}-${String(n).padStart(3, '0')}`;
    for (const c of 'BCDEFGHIJ') if (!it.v[c]) throw new Error(`${id} missing ${c}`);
    it.tab = tab;
    it.values = { A: id, ...it.v, N: row[13] || '' };
    out.add.push({ sheet: snap[it.book].id, tab, afterId: it.afterId, values: it.values });
  }
}
// no new ID may already exist anywhere in its workbook
{
  const ids = {};
  for (const book of ['patient', 'provider']) { ids[snap[book].id] = new Set(); for (const [tab, rows] of Object.entries(snap[book].tabs)) if (!SKIP.includes(tab)) for (const r of rows) if (r[0]) ids[snap[book].id].add(r[0]); }
  const fresh = new Set();
  for (const a of out.add) {
    const k = a.sheet + a.values.A;
    if (ids[a.sheet].has(a.values.A) || fresh.has(k)) throw new Error('duplicate ID ' + a.values.A);
    fresh.add(k);
  }
}
// chain adds that share an anchor so they land in ID order (apply-live accepts a new ID as anchor)
{ const last = {}; for (const a of out.add) { const k = a.sheet + a.afterId; if (last[k]) { const prev = last[k]; last[k] = a.values.A; a.afterId = prev; } else last[k] = a.values.A; } }
fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(__dirname, 'scenario-changes.batch6.json'), JSON.stringify(out, null, 1));

// ---------------------------------------------------------------- preview
const L = [];
L.push('# Scenario changes from agreed answers — batch 6 preview (2026-12-03)', '');
L.push('Scope: the 44 stories in `outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/pending2-work.json` (newly approved answers). Answers marked open get no change and are listed as open. Answers already reflected in the live text are listed as covered. Old text is the live text from `live-snapshot.json` (refreshed 2026-12-03). Applier: `apply-live.js` (dry run only; nothing written).', '');
let covered = 0, open = 0;
for (const sk of Object.values(byKey)) {
  const s = stories.find((x) => x.key === sk.key) || { qs: [] };
  L.push(`## ${sk.key} — ${sk.summary}`, '');
  for (const a of sk.newAnswers) {
    const q = s.qs.find((x) => String(x.q) === String(a.q));
    L.push(`### Q${a.q}. ${a.question.replace(/^\d+\.\s*/, '')}`, '', `**Answer:** ${a.answer.replace(/^\d+\.\s*/, '')}`, '');
    if (a.open) { open++; L.push('- open — no scenario change', ''); continue; }
    for (const it of q.items) {
      if (it.t === 'covered') { covered++; L.push(`- covered already: ${it.ids.join(', ')} — ${it.note}`); }
      else if (it.t === 'modify') L.push(`- **modify** ${it.id} (${it.book} / ${it.tab}) column ${it.column}`, '  - old:', '```', it.old, '```', '  - new:', '```', it.new, '```');
      else {
        L.push(`- **add** ${it.values.A} (${it.book} / ${it.tab}) after ${it.afterId}`);
        for (const c of 'ABCDEFGHIJN') L.push(`  - ${c}: ${String(it.values[c] || '').replace(/\n/g, ' ⏎ ')}`);
      }
    }
    L.push('');
  }
}
const cells = out.modify.length, scen = new Set(out.modify.map((m) => m.sheet + m.id)).size;
const pv = snap.provider.id;
L.splice(2, 0, `**Totals:** ${cells} cell modifies across ${scen} scenarios, ${out.add.length} adds, ${covered} covered notes, ${open} open answers (no change). Provider book: ${out.modify.filter((m) => m.sheet === pv).length} modifies / ${out.add.filter((m) => m.sheet === pv).length} adds; patient book: ${out.modify.filter((m) => m.sheet !== pv).length} modifies / ${out.add.filter((m) => m.sheet !== pv).length} adds.`, '');
fs.writeFileSync(path.join(__dirname, 'scenario-preview-6.md'), L.join('\n'));
console.log(`modifies ${cells} (${scen} scenarios), adds ${out.add.length}, covered ${covered}, open ${open}`);
console.log(out.add.map((a) => `${a.values.A} after ${a.afterId} [${a.tab}] N=${a.values.N}`).join('\n'));
