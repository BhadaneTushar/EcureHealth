// Builds changes-mom.json for the approved MOM 2026-11-02 updates from a fresh baseline (expect = current cells).
const fs = require('fs');
const b = JSON.parse(fs.readFileSync(__dirname + '/baseline-2.json', 'utf8'));
const find = (id) => {
  for (const t of b.tabs) for (const r of t.rows || []) if (r.values && r.values.storyId === id) return { v: r.values, tab: t.name };
  throw Error(id);
};
const SRC = 'MOM 2026-11-02 (Design updates and discovery closure)';
const mod = [
  ['EPIC-PAY-US-011', { story: 'As a Patient, I should be able to request a full refund from my visit in the portal within 48 hours of approval, choosing a reason such as a duplicate visit or a prescription not received at the pharmacy, so that I am not charged for care I did not receive.', src: '§3 [00:05:00 – 00:10:00]', note: 'Replaces "through customer support" (closes DP 54). Unhappy with the medication = message, not refund. Partial refunds and more reasons pending Dr. Perez (A11)' }],
  ['EPIC-PAY-US-002', { story: "As a Physician, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive.", src: '§3 [00:05:00 – 00:10:00]', note: 'Was administrator-issued; now patient request + provider review (closes DP 52; DP 53 full amount for now). Billing permissions per role pending (A9)' }],
  ['EPIC-PAY-US-010', { story: 'As a Patient, I should be able to be told when my payment fails that my prescription was not sent, and update my card or pay from my portal, so that my care is not blocked by a card problem.', src: '§4 [00:10:00 – 00:15:00]', note: 'No prescription on failed payment; provider is notified when the patient pays. Provider charging is EPIC-PAY-US-012' }],
  ['EPIC-INTAKE-US-011', { story: 'As a Patient, I should be able to add a work or school note when my intake asks whether I need one, choosing the note type and dates, with its charge added to my visit total, so that I do not have to complete a separate visit.', src: '§6 [00:15:00 – 00:25:00]', note: 'Was "at the end of my visit". Add-on price still open (O6; $54.99 total is a design example)' }],
  ['EPIC-ELIG-US-001', { from: 'current state, age and sex', to: 'current state, date of birth and sex', src: '§9 [00:25:00 – 00:30:00]', note: 'DOB replaces the age question; stored and not re-asked. Conflict: "nothing is stored if I am stopped" vs DOB stored (MOM O4)' }],
  ['EPIC-ELIG-US-002', { from: 'am under 18,', to: 'my date of birth shows I am under 18,', src: '§9 [00:30:00]', note: 'System works out 18+ from the date of birth (2-Nov)' }],
  ['EPIC-FUL-US-001', { story: 'As a Patient, I should be able to see a list and map of pharmacies near my current location, or my home address when location is not available, and search by name, ZIP or another address, so that I can use the pharmacy I want.', src: '§11 [00:30:00 – 00:40:00]', note: 'ScriptSure-registered pharmacies only, about 5–10 miles, Google Maps; no partner pharmacies. Closes the "To confirm" on home vs current location' }],
  ['EPIC-RPT-US-002', { story: 'As a Super Admin, I should be able to view an analytics dashboard of visits submitted, revenue, approval and outcome rates, revenue by visit type, top conditions, visits by state, message statistics and screening statistics for a chosen date range, so that I can track the practice and tune my questionnaires.', src: '§7 [00:15:00 – 00:20:00]; §13', note: 'Analytics dashboard accepted as shown (2-Nov). Super Admin: other Physicians cannot see analytics' }],
  ['EPIC-USR-US-003', { story: 'As a Super Admin, I should be able to invite, edit and disable Physician and Staff users and set their role, so that access matches the practice team.', src: '§13 [00:45:00 – 01:00:00]', note: 'Back in Phase 1 (2-Nov, reverses 29-Oct). Roles Super Admin, Physician, Staff; permissions per Dr. Perez write-up (A9)' }],
  ['EPIC-CFG-US-020', { from: 'including form, directions and the default prescription', to: 'including form, directions, the NDC ID that links it to the e-prescribing catalogue and the default prescription', src: '§12 [00:35:00 – 00:45:00]', note: "List is Dr. Perez's CIF list, not the ScriptSure catalogue; NDC IDs from Dr. Perez (A6). Missing or discontinued NDC handling open (O12)" }],
  ['EPIC-FUL-US-004', { src: '§5 [00:15:00]', note: 'After the prescription is submitted the patient asks the pharmacy to transfer it (2-Nov)' }],
  ['EPIC-PORTAL-US-007', { src: '§5 [00:15:00]', note: 'Patients cannot print or download the prescription itself; e-prescription only (2-Nov)' }],
  ['EPIC-AUDIT-US-004', { src: '§7 [00:20:00]', note: 'Categories: all, case actions, billing & refund, configuration, record access (2-Nov)' }],
  ['EPIC-QUEUE-US-007', { src: '§7 [00:15:00]', note: 'Badges such as "clarification received" (2-Nov)' }],
  ['EPIC-MSG-US-011', { src: '§14 [00:45:00 – 00:55:00]', note: 'Variable-filled auto-replies per Dr. Perez templates: prescription not at pharmacy <4 h auto, >4 h to Dr. Perez; not better <24 h auto; side effects to Dr. Perez. Whether every auto-replied message also reaches her is open (O7)' }],
  ['EPIC-MSG-US-005', { src: '§2 [00:05:00]', note: 'Preset or custom questions; patient answers in a new stepper step (accepted 2-Nov)' }],
];
const changes = mod.map(([id, m]) => {
  const { v, tab } = find(id);
  const set = { sourceRef: `${v.sourceRef}; ${SRC} ${m.src}`, notes: v.notes ? `${v.notes}; ${m.note}` : m.note };
  if (m.story) set.userStory = m.story;
  if (m.from) {
    if (!v.userStory.includes(m.from)) throw Error(`${id} drifted`);
    set.userStory = v.userStory.replace(m.from, m.to);
  }
  return { op: 'modify', tab, match: { storyId: id }, expect: { userStory: v.userStory, sourceRef: v.sourceRef, notes: v.notes }, set };
});
const exists = (id) => b.tabs.some((t) => (t.rows || []).some((r) => r.values && r.values.storyId === id));
const add = (anchor, id, capability, story, src) => {
  if (exists(id)) throw Error(`${id} already exists`);
  const { v, tab } = find(anchor);
  changes.push({ op: 'add', tab, after: { storyId: anchor }, values: { storyId: id, category: v.category, capability, userStory: story, status: 'New', sourceRef: `${SRC} ${src}`, notes: 'New capability from the 2-Nov call' } });
};
add('EPIC-INTAKE-US-013', 'EPIC-INTAKE-US-019', 'See after-hours notice', 'As a Patient, I should be able to see a notice when I start a visit outside review hours that tells me when the physician will review it, so that I know when to expect a decision.', '§8 [00:20:00 – 00:25:00]');
add('EPIC-PAY-US-008', 'EPIC-PAY-US-012', 'Charge an updated card', "As a Physician, I should be able to charge a patient's updated card after a failed payment and then send the prescription, so that the visit completes without the patient starting again.", '§4 [00:15:00]');
fs.writeFileSync(__dirname + '/changes-mom.json', JSON.stringify({ changes }, null, 1));
console.log(changes.length, 'ops');
