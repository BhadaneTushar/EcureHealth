// Batch 7 (2026-12-07): scenario changes for the 46 stories whose AC changed after Dr. Perez's Questions Sheet answers of 2026-12-07 and CIF v7.2
// (outputs/user-stories-agent/2026-12-01-questions-triage/client-answers-2026-12-07/final-preview.md).
//   node build-changes-7.js   -> scenario-changes.json (this batch only) + scenario-changes.batch7.json + scenario-preview-7.md
// Stories in stories-7.js. "old" is taken verbatim from live-snapshot.json (refreshed 2026-12-07); new IDs = workbook-wide max per prefix + 1.
// Items still open for Dr. Perez get no change. Earlier batch files (.full, .batch3, .batch4, .batch-s2, .batch5, .batch6) are not touched.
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
// live text of one cell, and every scenario row of a workbook (for find-and-replace edits built in stories-7.js)
const cell = (book, id, column) => find(book, id).row[COL.indexOf(column)] || '';
const rowsOf = (book) => Object.entries(snap[book].tabs).filter(([tab]) => !SKIP.includes(tab)).flatMap(([, rows]) => rows.filter((r) => /^TS-[A-Z]+-\d+$/.test(r[0] || '')));

const stories = require('./stories-7.js')({ M, A, C, P, T, cell, rowsOf, COL });

// ---------------------------------------------------------------- input: the 46 stories of final-preview.md
const FP = '../../user-stories-agent/2026-12-01-questions-triage/client-answers-2026-12-07/final-preview.md';
const fp = fs.readFileSync(path.join(__dirname, FP), 'utf8');
const inputKeys = [...fp.matchAll(/^### (ECURA-\d+) \[/gm)].map((m) => m[1]);
const problems = [];
for (const k of inputKeys) if (!stories.some((s) => s.key === k)) problems.push(`${k} has no entry`);
for (const s of stories) {
  if (!inputKeys.includes(s.key)) problems.push(`${s.key} not in input`);
  if (stories.filter((x) => x.key === s.key).length !== 1) problems.push(`${s.key} listed twice`);
  for (const q of s.qs) if (!q.items.length) problems.push(`${s.key} "${q.q}" has no items`);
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
// an add is never anchored on a scenario modified in this batch only if the anchor ID stays (it does: column A is never modified)
// chain adds that share an anchor so they land in ID order (apply-live accepts a new ID as anchor)
{ const last = {}; for (const a of out.add) { const k = a.sheet + a.afterId; if (last[k]) { const prev = last[k]; last[k] = a.values.A; a.afterId = prev; } else last[k] = a.values.A; } }
fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(__dirname, 'scenario-changes.batch7.json'), JSON.stringify(out, null, 1));

// ---------------------------------------------------------------- preview
const L = [];
L.push('# Scenario changes from the 2026-12-07 client answers and CIF v7.2 — batch 7 preview (2026-12-07)', '');
L.push('Scope: the 46 stories in `outputs/user-stories-agent/2026-12-01-questions-triage/client-answers-2026-12-07/final-preview.md` (AC updated from Dr. Perez\'s Questions Sheet answers of 2026-12-07 and CIF v7.2). Changes already reflected in the live text are listed as covered. Items still open for Dr. Perez get no change and are listed as left unchanged. Old text is the live text from `live-snapshot.json` (refreshed 2026-12-07). Applier: `apply-live.js` (dry run only; nothing written).', '');
let covered = 0;
const summaryOf = (k) => { const m = fp.match(new RegExp(`^### ${k} \\[([^\\]]+)\\]`, 'm')); return m ? m[1] : ''; };
for (const s of stories) {
  L.push(`## ${s.key} [${summaryOf(s.key)}] — ${s.title}`, '');
  for (const q of s.qs) {
    L.push(`### ${q.q}`, '');
    for (const it of q.items) {
      if (it.t === 'covered') { covered++; L.push(`- ${it.ids.length ? 'covered already: ' + it.ids.join(', ') + ' — ' : ''}${it.note}`); }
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
L.splice(2, 0, `**Totals:** ${cells} cell modifies across ${scen} scenarios, ${out.add.length} adds, ${covered} covered / no-change notes. Provider book: ${out.modify.filter((m) => m.sheet === pv).length} modifies / ${out.add.filter((m) => m.sheet === pv).length} adds; patient book: ${out.modify.filter((m) => m.sheet !== pv).length} modifies / ${out.add.filter((m) => m.sheet !== pv).length} adds.`, '');
fs.writeFileSync(path.join(__dirname, 'scenario-preview-7.md'), L.join('\n'));
console.log(`modifies ${cells} (${scen} scenarios), adds ${out.add.length}, covered ${covered}`);
console.log(out.add.map((a) => `${a.values.A} after ${a.afterId} [${a.tab}] N=${a.values.N}`).join('\n'));
