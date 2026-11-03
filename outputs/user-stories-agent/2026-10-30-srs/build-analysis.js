// Generates user-stories-analysis.md from proposal-rows.json and proposal-data.js.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const { rows, newRows } = JSON.parse(fs.readFileSync(path.join(dir, 'proposal-rows.json')));
const { mods, removals } = require('./proposal-data.js');
const esc = (s) => String(s || '').replace(/\|/g, '/').replace(/\n/g, ' ');
const short = (id) => id.replace('EPIC-', '');

const covered = {
  '1.1': 'WEB-010, WEB-003', '1.2': 'WEB-001, WEB-005', '1.4': 'WEB-002, WEB-006', '1.6': 'WEB-007', '1.7': 'WEB-010',
  '1.8': 'WEB-011', '2.5': 'REF-001', '2.7': 'ELIG-003', '5.6': 'FUL-004', '3.3': 'AUTH-005', '3.4': 'AUTH-006', '4.1': 'INTAKE-001, -002, -004, -005',
  '4.3': 'MED-001, MED-004', '4.8': 'INTAKE-003', '4.10': 'RET-002, RET-003', '5.4': 'PAY-005', '8.2': 'PORTAL-006, WEB-009',
  '8.3': 'PORTAL-003', '8.4': 'PORTAL-004, PORTAL-005, DEC-016', '8.6': 'CLAR-001', '8.7': 'PORTAL-007', '8.8': 'PAY-006, PAY-007',
  '8.10': 'PAY-009, FUL-003', '8.11': 'NOTIF-006, PORTAL-009, AUTH-014', '9.3': 'MSG-010', '10.1': 'NOTIF-002 to -005',
  '11.1': 'QUEUE-001, -004, -005', '11.2': 'CASE-010', '11.3': 'CASE-003 to -008', '11.5': 'DEC-014, -015, -017',
  '11.6': 'DEC-009, -010, -013, ERX-001, -002', '11.7': 'MSG-005', '11.8': 'DEC-005 to -008, DEC-012', '12.1': 'ERX-004 to -006, ERX-008',
  '14.1': 'CFG-014', '14.2': 'CFG-006, -007, -011, -017', '14.3': 'CFG-002', '14.4': 'CFG-012, -013', '14.6': 'CFG-016',
  '14.7': 'CFG-015, ERX-008', '15.3': 'AUDIT-001 to -007',
};
const expand = (r) => {
  const out = [];
  const m = /US-(\d+)\.(\d+) to US-\d+\.(\d+)/.exec(r);
  if (m) for (let i = +m[2]; i <= +m[3]; i++) out.push(m[1] + '.' + i);
  for (const x of r.matchAll(/US-(\d+\.\d+)/g)) out.push(x[1]);
  return out;
};
const per = { 1: 9, 2: 7, 3: 6, 4: 10, 5: 7, 6: 7, 7: 3, 8: 11, 9: 4, 10: 2, 11: 10, 12: 5, 13: 3, 14: 10, 15: 3 };
const mapM = {}, mapN = {};
for (const [id, ref, f] of mods) {
  if (!f.userStory && !f.status) continue;
  for (const u of expand(ref)) (mapM[u] = mapM[u] || []).push(short(id));
}
for (const n of newRows) for (const u of expand(n.ref)) (mapN[u] = mapN[u] || []).push(short(n.id));
let trace = '| SRS story | Coverage before this update | Sheet story |\n|---|---|---|\n';
const cnt = { Covered: 0, 'Partially covered': 0, Missing: 0 };
const unmapped = [];
for (const e in per) for (let i = 1; i <= per[e]; i++) {
  const u = e + '.' + i;
  const c = [...(covered[u] ? [covered[u]] : []), ...(mapM[u] || []), ...(mapN[u] || [])];
  const lab = mapN[u] && !mapM[u] && !covered[u] ? 'Missing' : mapM[u] || mapN[u] ? 'Partially covered' : 'Covered';
  if (!c.length) unmapped.push(u);
  cnt[lab]++;
  trace += `| US-${u} | ${lab} | ${[...new Set(c)].join(', ')} |\n`;
}
if (unmapped.length) console.log('UNMAPPED', unmapped.join(' '));

const flags = {
  'EPIC-NOTIF-US-001': ['S', 'Bundles alert triggers with a daily summary', 'Accept, or split the summary out'],
  'EPIC-MSG-US-009': ['S', 'Read, resolve and reopen', 'Accept: mirrors SRS US-9.4'],
  'EPIC-INTAKE-US-016': ['S', 'Adherence, supply and terms together', 'Accept: mirrors SRS US-6.7'],
  'EPIC-AUTH-US-007': ['S', 'Contact edits plus name and DOB change', 'Accept, or split the re-verification path'],
  'EPIC-CFG-US-019': ['S', 'Several libraries in one story', 'Accept: one shared library screen in SRS US-14.7'],
  'EPIC-PAY-US-010': ['E', 'Hold or send on failure is open', 'Open Issue 3'],
  'EPIC-ERX-US-007': ['E', 'Charge state on cancel is unclear', 'Doubt D3'],
  'EPIC-INTAKE-US-009': ['E', 'Identity step for notes is unclear', 'Doubt D5'],
  'EPIC-MED-US-002': ['E', 'Conflicts with CIF combination rules', 'Doubt D7'],
  'EPIC-PAY-US-011': ['I', 'Depends on the transmission order', 'Open Issue 2'],
  'EPIC-INTAKE-US-013': ['I', 'Follows EPIC-FUL-US-005 (consents)', 'Sequence only'],
};
const inv = (id) => {
  const f = flags[id];
  return 'INVEST'.split('').map((l) => (f && f[0] === l ? '⚠️' : '✅')).join(' | ') + ' | ' + (f ? esc(f[1]) : '') + ' | ' + (f ? esc(f[2]) : '');
};

const D = [
  ['D1', 'Patient 2FA', 'Optional (US-3.5, NFR)', 'Required, always on: your decision, 30-Oct', 'SRS: optional'],
  ['D2', '29-Oct call is missing from the SRS source list', 'Pharmacies near home address; address at account creation; urgent care near the patient', '29-Oct call: current device location; address moved out of account creation; at least two urgent cares', 'SRS, on all three'],
  ['D3', 'Charge and failed transmission', 'Charge on approval (US-12.3), but cancelling a failed prescription is "no charge" (US-12.2)', '29-Oct: prescription sent only if payment succeeds', 'SRS wording. If charged on approval, a cancelled prescription needs a refund. Order to confirm'],
  ['D4', 'Red flags in the physician queue', 'Red flags are referred at submit and never reach the queue (US-4.6, 11.1)', 'SRS also has "Approve despite the red flag?" (US-11.6) and pre-filled rejection for red-flagged cases (US-11.9)', 'Story text unchanged. When can a physician see a red-flag case in Pending?'],
  ['D5', 'Identity on work notes', 'Approval impossible without verified identity (US-11.6)', 'Same SRS: no ID step for notes unless configured (US-7.2)', 'Story silent; to confirm'],
  ['D6', 'Messaging before approval', 'Opens on approval (US-9.1)', 'Same SRS lists a "cancel visit" topic; 29-Oct call allowed messaging during review', 'SRS: approval onward. Also unclear: can rejected or referred visits message?'],
  ['D7', 'One medication vs combinations', 'Exactly one main option (US-4.4)', 'CIF has combination and two-category rules; CIF wins on clinical matters by project precedence', 'SRS: one option. Which CIF conditions break?'],
  ['D8', 'Pregnancy greying', 'Glossary and grey-out rule include pregnancy and breastfeeding', 'US-4.4 AC: pregnancy does not grey options', 'No change to EPIC-MED-US-005. Which is right?'],
  ['D9', 'Price level', 'Condition price (US-14.1) and Visit prices (US-14.10)', 'Flat $39.99 everywhere', 'Both stories kept. Is there one price or two?'],
  ['D10', 'Staff permissions', '"Messages as permitted"; refund permission to confirm', 'No Staff story in message handling; project-context allowed Administrator refunds', 'Physician only for messages and refunds. Facesheet given to Staff; clinical fields to confirm'],
  ['D11', 'Returning sex check', 'Age and sex from profile; only state asked (US-2.7)', 'Silent on a profile that fails a sex rule', 'Assumed the rule still applies'],
  ['D12', 'In the sheet, not in the SRS', 'No mention', 'EPIC-CDS-US-004 (dosing), CDS-006 (duplicate therapy), AUTH-009 (re-auth before prescribing), AUTH-012 (provider change password), AUDIT-009', 'Left unchanged. Keep or remove?'],
  ['D13', 'Administrator role', 'Not in §1.4: Physician (Owner), Staff, Covering physician', 'project-context lists Administrator with catalogue, users and refunds', 'Re-roled to Physician or Staff. project-context needs updating'],
  ['D14', 'Unread emails', 'Top-ranked source', 'Not available locally', 'Please add them; anything resting on them is SRS-reported only'],
  ['D15', 'Physician session timeout', '30 minutes', 'project-context: 4 hours', 'SRS'],
];

const tabs = ['Provider Portal', 'Patient Portal', 'Third party Integrations'];
const L = [];
L.push('# User Story Analysis — Ecura Health — SRS Phase 1 alignment', '');
L.push('**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit');
L.push('**Scope:** Whole inventory against the SRS, which the user declared the final requirement on 2026-10-30.');
L.push('**State:** Proposal. Nothing written. Dry run: `proposal-dry-run.log`.', '');
L.push('## 1. Source Summary', '');
L.push('- **Read in full:** Ecura Health SRS — Phase 1 (68 pages, 15 epics, 97 stories, 24 open issues).');
L.push('- **Read:** live sheet, unchanged since the 30-Oct 15:24 run (194 stories on 3 tabs), including the notes on conflicting rows.');
L.push("- **Not read:** Dr. Perez's emails of 28 and 29 Oct (not local) and the two auto-response PDFs. The SRS is the only evidence of what they say.");
L.push("- **Not re-read:** earlier calls, MOMs and specs. They were analysed in earlier runs; the sheet's notes and sources carry them.");
L.push('- **Overview and Discussion Points tabs:** not changed.', '');
L.push('## 2. Coverage Summary', '', 'Basis: each of the 97 SRS stories counted once, by its state before this update.', '');
L.push('| Classification | SRS stories |', '|---|---|', `| Covered | ${cnt.Covered} |`, `| Partially covered | ${cnt['Partially covered']} |`, `| Missing | ${cnt.Missing} |`, '');
L.push('Non-functional requirements (hosting, encryption, uptime, accessibility and others) are not capabilities, so they get no stories here.', '');
L.push('## 3. Proposed User Story Changes', '', `### 3.1 New (${newRows.length})`, '');
for (const t of tabs) {
  const r = newRows.filter((n) => n.tab === t);
  if (!r.length) continue;
  L.push(`**${t}**`, '', '| User Story ID | Section | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |', '|---|---|---|---|---|---|---|---|');
  for (const n of r) L.push(`| ${n.id} | ${esc(n.section)} | ${esc(n.category)} | ${esc(n.capability)} | ${esc(n.story)} | New | SRS ${esc(n.ref)} | ${esc(n.note)} |`);
  L.push('');
}
const content = rows.filter((r) => r.kind === 'story' || r.kind === 'status').length;
L.push(`### 3.2 Modified (${content} content, ${rows.filter((r) => r.kind === 'role').length} role only, ${rows.filter((r) => r.kind === 'notes').length} notes only)`, '');
for (const t of tabs) {
  const r = rows.filter((n) => n.tab === t && n.kind !== 'removal');
  if (!r.length) continue;
  L.push(`**${t}**`, '', '| User Story ID | Row | Change | Status | Capability | User Story (proposed) | Notes or Change Rationale |', '|---|---|---|---|---|---|---|');
  for (const n of r) L.push(`| ${n.id} | ${n.row} | ${n.kind} | ${n.from} → ${n.to} | ${esc(n.cap)} | ${esc(n.story)} | ${esc(n.notes)} |`);
  L.push('');
}
L.push('### 3.3 Potential Duplicates', '', 'EPIC-WEB-US-001 and -005 overlap, as do EPIC-CASE-US-007 and -008. Both were flagged earlier. No change proposed.', '');
L.push('### 3.4 Removed (needs separate approval)', '', '| User Story ID | Why | Evidence | Caution |', '|---|---|---|---|');
for (const [id, w, r, c] of removals) L.push(`| ${id} | ${esc(w)} | ${esc(r)} | ${esc(c)} |`);
L.push('', 'Rows stay on the sheet with Status = Removed.', '');
L.push('### 3.5 Doubts & Clarification Questions', '', '| # | Doubt | SRS says | Other evidence | Applied in this proposal |', '|---|---|---|---|---|');
for (const d of D) L.push(`| ${d.map(esc).join(' | ')} |`);
L.push('', 'The SRS Open Issues are carried into the Notes of the stories they affect, using the SRS default. EPIC-DEC-US-018 and EPIC-INTAKE-US-010 stay TBD.', '');
L.push('### 3.6 Retained & Covered', '', 'Stories not listed in §3.2 or §3.4 stay as they are. No row is marked Covered.', '');
L.push('### 3.7 Status Change Table', '', '| User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |', '|---|---|---|---|---|---|');
for (const r of rows.filter((x) => x.from !== x.to)) L.push(`| ${r.id} / ${r.row} | ${r.from} | ${r.to} | ${esc(r.notes).slice(0, 90)} | ${esc(r.src).split('; ').pop()} | ${r.kind === 'removal' ? 'Separate approval' : 'Update'} |`);
L.push('', '### 3.8 INVEST Check', '', '| User Story ID | I | N | V | E | S | T | Flag | Fix |', '|---|---|---|---|---|---|---|---|---|');
for (const r of rows.filter((x) => x.kind === 'story')) L.push(`| ${r.id} | ${inv(r.id)} |`);
for (const n of newRows) L.push(`| ${n.id} | ${inv(n.id)} |`);
L.push('', 'Role-only and notes-only rows are not re-checked. Flags do not block the proposal.', '');
L.push('## 4. Gap Analysis', '', 'Every New row in §3.1 is a gap: the capability is in the SRS and no existing story covers it. Reverse gaps are D12.', '');
L.push('## 5. Traceability Matrix', '', 'IDs omit the EPIC- prefix.', '', trace);
L.push('## 6. Sheet Hygiene Findings', '', '- New rows have blank Required?, Priority and estimates, so the totals rows exclude them.', '- The Overview tab still lists the earlier module set; not changed.', '');
L.push('## 7. Update Summary', '', 'No changes applied yet.', '');
fs.writeFileSync(path.join(dir, 'user-stories-analysis.md'), L.join('\n'));
console.log(JSON.stringify(cnt), L.join('\n').length);
