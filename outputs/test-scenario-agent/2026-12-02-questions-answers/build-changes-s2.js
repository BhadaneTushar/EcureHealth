// Sprint 2 (2026-12-02): scenario changes for the 73 backlog stories in user-stories-agent/2026-12-01-questions-triage/sprint2/answers-by-key.json.
//   node build-changes-s2.js   -> scenario-changes.json (this batch only) + scenario-preview-s2.md
// Stories in stories-batch4.js. "old" is taken verbatim from live-snapshot.json (run snapshot.cjs first); new IDs = workbook-wide max per prefix + 1.
// scenario-changes.full.json, .batch3.json and .batch4.json (earlier batches, applied) are not touched.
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

const MAYA = 'Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com';
const PRIYA = 'Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI';
const HANNAH = 'Hannah Albright (returning patient, Patient role per project-context Test Credentials), stored DOB 1988-03-17, stored sex female, home address 2148 Linden Ave, Columbus, OH 43215';
const NOT_AVAILABLE = '"This condition is not available." with a link to Browse all conditions';

const stories = require('./stories-s2.js')({ M, A, C, P, T });

// ---------------------------------------------------------------- build
const answers = require('../../user-stories-agent/2026-12-01-questions-triage/sprint2/answers-by-key.json');
const questions = Object.fromEntries(require('../../user-stories-agent/2026-12-01-questions-triage/sprint2/questions.json'));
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
// chain adds that share an anchor so they land in ID order (apply-live accepts a new ID as anchor)
{ const last = {}; for (const a of out.add) { const k = a.sheet + a.afterId; if (last[k]) { const prev = last[k]; last[k] = a.values.A; a.afterId = prev; } else last[k] = a.values.A; } }
fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify(out, null, 1));

// ---------------------------------------------------------------- preview
const L = [];
const parse = (t) => Object.fromEntries((t || '').split('\n').map((l) => { const m = l.match(/^(\d+)\.\s*(.*)$/); return m ? [m[1], m[2]] : null; }).filter(Boolean));
L.push('# Scenario changes from agreed answers — Sprint 2 preview (2026-12-02)', '');
L.push('Scope: the 73 Sprint 2 backlog stories in `outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/answers-by-key.json` (109 approved answers, none starting "Open:"). Answers already reflected in the live text are listed as covered. Old text is the live text from `live-snapshot.json` (fresh snapshot). Applier: `apply-live.js` (dry run only; nothing written).', '');
L.push('Placeholders left in place because no Sprint 2 answer settles them: OQ-w1-21 filter set, OQ-w2-07 reason mapping, OQ-w3-12 refund automation, OQ-w3-28 partial refunds, OQ-w3-29 48 h boundary, OQ-w3-32 Staff ledger access, OQ-w4-01 inbox order, OQ-w6-32 PCI scope, OQ-s3-34, OQ-s5-28, OQ-s6-05 note price.', '');
for (const s of stories) {
  L.push(`## ${s.key}`, '');
  const ans = parse(answers[s.key]), qtext = parse(questions[s.key]);
  for (const q of s.qs) {
    L.push(`### ${q.q === 'extra' ? 'Extra' : 'Q' + q.q}. ${q.qtext || qtext[q.q] || ''}`, '', `**Answer:** ${q.atext || ans[q.q] || ''}`, '');
    for (const it of q.items) {
      if (it.t === 'covered') L.push(`- covered already: ${it.ids.join(', ')} — ${it.note}`);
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
L.splice(2, 0, `**Totals:** ${cells} cell modifies across ${scen} scenarios, ${out.add.length} adds. Provider book: ${out.modify.filter((m) => m.sheet === pv).length} modifies / ${out.add.filter((m) => m.sheet === pv).length} adds; patient book: ${out.modify.filter((m) => m.sheet !== pv).length} modifies / ${out.add.filter((m) => m.sheet !== pv).length} adds.`, '');
fs.writeFileSync(path.join(__dirname, 'scenario-preview-s2.md'), L.join('\n'));
console.log(`modifies ${cells} (${scen} scenarios), adds ${out.add.length}`);
console.log(out.add.map((a) => `${a.values.A} after ${a.afterId} [${a.tab}] N=${a.values.N}`).join('\n'));
