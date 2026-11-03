// Merge + ID-consistency proposal (2026-10-30). Writes changes-proposed.json and merge-proposal.md. Nothing is sent to the sheet.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const b = JSON.parse(fs.readFileSync(path.join(dir, 'baseline.json')));
const E = (s) => 'EPIC-' + s.replace(/-(\d+)$/, '-US-$1');

// [survivor, [absorbed], capability|null, story|null, why]  null story = keep the survivor's text.
const merges = [
  // Duplicates
  ['ELIG-002', ['ELIG-004', 'ELIG-005'], null, null, 'Duplicate: ELIG-002 now covers age and sex stops'],
  ['CASE-007', ['CASE-008'], 'View uploaded photos and files', 'As a Physician, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart.', 'Duplicate'],
  ['WEB-001', ['WEB-005'], 'Find my condition', 'As a Visitor, I should be able to find my condition by search, category tiles or browsing all conditions with short descriptions, so that I reach the right care path quickly.', 'Duplicate'],
  ['MSG-002', ['MSG-006'], null, null, 'Duplicate: reopened threads already reach this inbox'],
  ['ERX-002', ['DEC-010'], null, null, 'Duplicate: same edit before approval'],
  // Same SRS story, split on the sheet
  ['WEB-006', ['WEB-002'], 'View a condition page', 'As a Visitor, I should be able to view a condition page with who it is for, the price and the medications offered, without an account, intake or payment, so that I know what Ecura can prescribe before I commit.', 'SRS US-1.4'],
  ['FUL-001', ['FUL-002'], 'Find a pharmacy', 'As a Patient, I should be able to see a list and map of pharmacies near my home address and search by name, ZIP or address, so that I can use the pharmacy I want.', 'SRS US-5.3'],
  ['INTAKE-001', ['INTAKE-002', 'INTAKE-004', 'INTAKE-005'], null, 'As a Patient, I should be able to complete a condition-specific questionnaire covering my symptoms, how long I have had them and my relevant medical history, so that the Physician gets the information my condition needs.', 'SRS US-4.1'],
  ['MED-004', ['MED-001'], 'Record allergies and medications', 'As a Patient, I should be able to declare my drug allergies and current medications or, as a returning patient, confirm or update them, so that unsafe options are ruled out.', 'SRS US-4.3'],
  ['MED-002', ['MED-006'], null, "As a Patient, I should be able to choose exactly one medication option, including its form, from my condition's curated list, or let the Physician choose, so that my preference is known.", 'SRS US-4.4'],
  ['MSG-007', ['MSG-013', 'MSG-014'], null, 'As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed, so that I get the right help quickly.', 'SRS US-9.1'],
  ['MSG-010', ['MSG-015'], 'Emergency and crisis alerts', 'As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thoughts of self-harm, when I select a serious symptom in a message, so that I get help right away instead of waiting for a reply.', 'SRS US-9.3'],
  ['PAY-007', ['PAY-006'], 'Payments and receipts', 'As a Patient, I should be able to view my payments and receipts, including $0 visits, so that I can see I was charged only for approved care.', 'SRS US-8.8'],
  ['PORTAL-004', ['PORTAL-005'], null, 'As a Patient, I should be able to view and download a condition-specific after-visit summary and read my care instructions and warning signs for each approved visit, so that I understand my treatment plan.', 'SRS US-8.4'],
  ['PORTAL-001', ['PORTAL-002'], null, 'As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved, expired) and expected review time in real time, so that I know where my visit stands.', 'SRS US-8.1'],
  ['DEC-011', ['DEC-001', 'DEC-002', 'DEC-003'], 'Reject a visit', 'As a Physician, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved.', 'SRS US-11.9'],
  ['DEC-012', ['DEC-005', 'DEC-006', 'DEC-007'], 'Refer to in-person care', 'As a Physician, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, and release it to the portal with an SMS and email that only say to log in, so that the patient gets the right next step securely.', 'SRS US-11.8'],
  ['DEC-014', ['DEC-015'], 'Complete the chart note', 'As a Physician, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked.', 'SRS US-11.5'],
  ['CFG-009', ['CFG-010'], 'Red and yellow flag rules', 'As a Physician, I should be able to define red and yellow flag rules for each condition, with the physician note and linked rejection message, without a release, so that clinical logic evolves with real cases.', 'SRS US-14.3'],
  ['CFG-013', ['CFG-012'], 'Manage state lists', 'As a Physician, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently.', 'SRS US-14.4'],
  ['CFG-003', ['CFG-002'], 'Preview and publish questionnaires', 'As a Physician, I should be able to preview a questionnaire, publish a new version and see its version history, so that in-progress visits finish on the version they started.', 'SRS US-14.3'],
  ['AUTH-002', ['AUTH-013'], 'Sign in and sign out', 'As a Physician or Staff, I should be able to sign in to the Provider Portal with my email and password and log out when I finish, so that I can reach my work securely.', 'Matches patient story EPIC-AUTH-US-005'],
  ['AUDIT-001', ['AUDIT-002', 'AUDIT-003'], 'Record all audit events', 'As a System, I should record an audit entry for every view or change of patient data, clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced.', 'SRS US-15.3'],
  ['AUDIT-004', ['AUDIT-005', 'AUDIT-007'], 'View and export audit log', 'As a Physician, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review.', 'SRS US-15.3'],
];

// One ID prefix per section: minority rows take the section's main prefix. Survivors only.
const reId = [
  ['NOTIF-001', 'QUEUE'], ['IDV-002', 'CASE'], ['INTAKE-012', 'CASE'], ['CFG-016', 'USR'], ['CFG-018', 'USR'],
  ['ELIG-002', 'WEB'], ['ELIG-003', 'WEB'], ['ELIG-006', 'WEB'], ['REF-001', 'WEB'], ['WEB-004', 'AUTH'],
  ['RET-001', 'INTAKE'], ['RET-002', 'INTAKE'], ['RET-003', 'INTAKE'], ['FUL-007', 'INTAKE'], ['REF-003', 'INTAKE'],
  ['CLAR-001', 'PORTAL'], ['REF-002', 'PORTAL'], ['INTAKE-018', 'PORTAL'],
];

const tabs = b.tabs.filter((t) => /Portal|Integr/.test(t.name));
const find = (id) => { for (const t of tabs) { const r = t.rows.find((x) => x.values && x.values.storyId === E(id)); if (r) return { t, r, v: r.values }; } throw new Error('no ' + id); };
const next = {};
for (const t of tabs) for (const r of t.rows) { const m = /^EPIC-([A-Z]+)-US-(\d+)/.exec((r.values && r.values.storyId) || ''); if (m) next[m[1]] = Math.max(next[m[1]] || 0, +m[2]); }
Object.assign(next, { CFG: Math.max(next.CFG, 21), PAY: Math.max(next.PAY, 12), RPT: Math.max(next.RPT, 5) });
const newId = {};
for (const [id, p] of reId) { next[p]++; newId[id] = `EPIC-${p}-US-${String(next[p]).padStart(3, '0')}`; }

const num = (x) => (x === '' || x == null ? null : Number(x));
const sum = (a) => { const n = a.map(num).filter((x) => x != null && !isNaN(x)); return n.length ? String(n.reduce((p, c) => p + c, 0)) : ''; };
const join = (a, s) => (a ? `${a}; ${s}` : s);
const ops = [], mergeRows = [], reRows = [];
const absorbedAll = new Set(merges.flatMap((m) => m[1]));
for (const [id] of reId) if (absorbedAll.has(id)) throw new Error('reId on absorbed ' + id);

for (const [sid, abs, cap, story, why] of merges) {
  const s = find(sid);
  const parts = abs.map(find);
  const set = {};
  if (cap) set.capability = cap;
  if (story) set.userStory = story;
  if (s.v.status !== 'TBD') set.status = 'Modified';
  const fe = sum([s.v.frontend, ...parts.map((p) => p.v.frontend)]), be = sum([s.v.backend, ...parts.map((p) => p.v.backend)]);
  if (fe !== String(s.v.frontend || '')) set.frontend = fe;
  if (be !== String(s.v.backend || '')) set.backend = be;
  const sids = abs.map(E).join(', ');
  set.notes = join(s.v.notes, `Merged ${sids} (${why}). Estimates added together; re-estimate`);
  if (newId[sid]) { set.storyId = newId[sid]; set.notes = join(set.notes, `ID was ${E(sid)}`); }
  ops.push({ op: 'modify', tab: s.t.name, match: { row: s.r.row }, expect: { capability: s.v.capability, userStory: s.v.userStory }, set });
  mergeRows.push({ sid, tab: s.t.name, abs, cap: set.capability || s.v.capability, story: set.userStory || s.v.userStory, why, fe: set.frontend, be: set.backend });
  for (const p of parts) ops.push({ op: 'modify', tab: p.t.name, match: { row: p.r.row }, expect: { capability: p.v.capability, userStory: p.v.userStory }, set: { status: 'Removed', notes: join(p.v.notes, `Merged into ${newId[sid] || E(sid)}`) } });
}
for (const [id] of reId) {
  if (merges.some((m) => m[0] === id)) { reRows.push({ id, to: newId[id], ...find(id) }); continue; }
  const s = find(id);
  ops.push({ op: 'modify', tab: s.t.name, match: { row: s.r.row }, expect: { capability: s.v.capability, userStory: s.v.userStory }, set: { storyId: newId[id], notes: join(s.v.notes, `ID was ${E(id)}`) } });
  reRows.push({ id, to: newId[id], ...s });
}
fs.writeFileSync(path.join(dir, 'changes-proposed.json'), JSON.stringify({ changes: ops }, null, 1));
const esc = (s) => String(s || '').replace(/\|/g, '/');
const L = ['# Merge and ID proposal', '', 'Proposal only. Nothing written.', '', '## Merges', '', '| Keep | Tab | Combines | Why | Capability | Merged story | FE / BE |', '|---|---|---|---|---|---|---|'];
for (const m of mergeRows) L.push(`| ${E(m.sid)} | ${m.tab} | ${m.abs.map(E).join(', ')} | ${esc(m.why)} | ${esc(m.cap)} | ${esc(m.story)} | ${m.fe || '-'} / ${m.be || '-'} |`);
L.push('', 'Combined rows stay on the sheet with Status = Removed and a "Merged into" note.', '', '## ID changes (one prefix per section)', '', '| Section tab | Old ID | New ID | Capability |', '|---|---|---|---|');
for (const r of reRows) L.push(`| ${r.t.name} | ${E(r.id)} | ${r.to} | ${esc(r.v.capability)} |`);
L.push('');
fs.writeFileSync(path.join(dir, 'merge-proposal.md'), L.join('\n'));
const absN = merges.reduce((n, m) => n + m[1].length, 0);
console.log(JSON.stringify({ ops: ops.length, merges: merges.length, absorbed: absN, reId: reRows.length }));
module.exports = { merges, E };
