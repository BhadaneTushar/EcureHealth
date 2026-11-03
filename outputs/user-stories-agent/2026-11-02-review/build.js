// Builds the proposed changes for the Updated sheet. Read-only: writes local files only.
const fs = require('fs');
const D = __dirname;
const u = JSON.parse(fs.readFileSync(D + '/updated-baseline.json'));
const map = JSON.parse(fs.readFileSync(D + '/original-to-id-map.json'));
const rows = {};
for (const t of u.tabs) for (const r of t.rows) if (/^EPIC-/.test(r.values?.storyId || '')) rows[r.values.storyId] = { tab: t.name, row: r.row, v: r.values };
const orig = {};
map.forEach((m) => (orig[m.id] = m));
const CQ = (s) => `Questions Sheet (Dr. Perez answers) ${s}`;
const srs = (...x) => `SRS Phase 1 (30-Oct-2026) ${x.join(', ')}`;
const E = {};
const ed = (id, o) => {
  if (!rows[id]) throw Error('no row ' + id);
  const e = (E[id] = E[id] || { src: [], note: [], rep: [] });
  for (const k of ['status', 'userStory', 'capability', 'frontend', 'backend']) if (o[k] !== undefined) e[k] = o[k];
  if (o.src) e.src.push(...[].concat(o.src));
  if (o.note) e.note.push(o.note);
  if (o.rep) e.rep.push(o.rep);
};
const adds = [];
const add = (tab, after, v) => adds.push({ tab, after, v });

// ---- A. Client Q&A decisions
ed('EPIC-PAY-US-002', { userStory: 'As an authorized Ecura administrator, I should be able to approve and issue a refund with a reason on a charged visit, such as a duplicate charge, an unresolved prescription transmission failure or another error that stopped Ecura delivering the approved service, so that the patient does not pay for a service they did not receive.', src: CQ('§1 Refund Q1, Q2'), note: 'Generally the full $39.99. Never automatic. Declined and referred visits are never charged, so have nothing to refund. Role conflicts with SRS §1.4 and US-12.5 (DP 52). Partial refund rules open (DP 53)', rep: ['Was dissatisfied patients. Staff refund permission to confirm', 'Was dissatisfied patients'] });
ed('EPIC-PAY-US-007', { userStory: 'As a Patient, I should be able to view my payments and download a standard Ecura Health receipt for each one, including $0 visits and refunds, so that I can see I was charged only for approved care.', src: CQ('§4 Invoice / receipt Q1, Q2'), note: 'For AC: receipt shows business name, transaction ID, date, patient name, service description, itemized charges, total paid, payment status and refund information when applicable. Service description is always "Telemedicine Consultation", never the condition or diagnosis. No client sample needed. Payments list wording vs this rule: DP 60' });
ed('EPIC-CFG-US-009', { userStory: 'As a Physician, I should be able to define red and yellow flag rules for a condition, with the physician note, linked rejection message and, for each red flag, an urgency of Urgent Care or Emergency, without a release, so that clinical logic evolves with real cases.', src: [CQ('§2 Red-flag logic Q1'), CQ('Note: Referral Flow Clarification')], note: 'Flags are optional: some minor conditions have none. Highest urgency decides when several flags fire. Client urgency table is starter data, not complete (DP 58)' });
ed('EPIC-CFG-US-004', { src: CQ('§2 Red-flag logic Q2'), note: 'A condition with no red or yellow flags can go Live; missing flags never mean Coming soon' });
ed('EPIC-WEB-US-007', { src: CQ('§2 Red-flag logic Q2'), note: 'Not used for conditions just because they have no flag rules' });
ed('EPIC-MSG-US-005', { src: CQ('§6 Clarification wait Q1'), note: '72 h timer starts when the request is sent. Clarification rounds per visit still open (DP 19)', rep: ['Expires after 72 h (DP 19) — for AC. ', ''] });
ed('EPIC-CLAR-US-001', { userStory: "As a Patient, I should be able to answer the Physician's clarification request in my portal and be reminded before it closes, so that my visit can continue to a decision.", src: [CQ('§6 Clarification wait Q1, Q2'), srs('US-8.6')], note: 'Reminders at 24 h and 48 h, the last saying the visit closes at 72 h. No reply: automatic close as "Closed – No Patient Response", no prescription, $0. SRS has one reminder and status Expired (DP 55)', rep: ['Expires after 72 h with no charge (DP 19); ', ''] });
ed('EPIC-PORTAL-US-001', { userStory: 'As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved, closed – no patient response) and expected review time in real time, so that I know where my visit stands.', src: CQ('§6 Clarification wait Q1'), note: '"Expired" replaced by Dr. Perez\'s status name (DP 55)', rep: ['Adds expired: no reply to a clarification within 72 h (EMR Dev Spec §2, §3.3); ', ''] });
ed('EPIC-ERX-US-002', { userStory: 'As a Physician, I should be able to change the medication, strength, directions, quantity or duration before the prescription is transmitted, so that the prescription fits the patient.', src: CQ('§7 Edit Rx Q1'), note: 'Was "before approval". Correction after transmission is EPIC-ERX-US-010' });
ed('EPIC-ERX-US-003', { status: 'Modified', userStory: "As a Physician, I should be able to change the patient's selected medication during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.", src: CQ('§7 Edit Rx Q2'), note: "Was same-class substitution when contraindicated. The patient's selection is a preference, not a guarantee. Closes the consent part of DP 18; off-list substitutes still open", rep: ['Off-list substitutes and patient notice open (DP 18); ', ''] });
ed('EPIC-NOTIF-US-005', { userStory: 'As a Patient, I should be able to be notified once my prescription is sent to the pharmacy and see the final medication, dosage, instructions and precautions, so that I know what was prescribed even if it differs from what I chose.', src: CQ('§7 Edit Rx Q2'), note: 'Details assumed to sit in the portal, with SMS and email carrying no PHI (DP 59)' });
ed('EPIC-ERX-US-007', { src: CQ('§1 Refund Q1'), note: 'Unresolved failure on a charged visit gets a full refund (EPIC-PAY-US-002). "No charge" on cancel applies only if the charge happens after transmission (SRS Open Issue 2)' });
ed('EPIC-REF-US-003', { userStory: 'As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire my answers flag red, with the recommended level of care and without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.', src: CQ('Note: Referral Flow Clarification'), note: 'One document for all conditions; only condition and level vary. Closes SRS Open Issue 1 and DP 6: instant, no Physician release. Urgent-care search and primary care physician are not in the client field list; kept until DP 57 is answered', rep: ['"At least two urgent cares" dropped. To confirm', '"At least two urgent cares" dropped'] });
ed('EPIC-REF-US-002', { src: CQ('Note: Referral Flow Clarification'), note: 'Whether physician-issued referrals use the In-Person Care Recommendation is open; a Physician note could reveal the trigger (DP 57)' });
ed('EPIC-REF-US-001', { src: [CQ('Note: Referral Flow Clarification'), srs('US-2.5')], note: 'Non-urgent eligibility exclusions are separate and must not automatically produce an urgent-care referral; SRS US-2.5 lists urgent care and needs updating' });
ed('EPIC-DEC-US-004', { src: CQ('Note: Referral Flow Clarification'), note: 'Original answers, triggered red flags and disposition retained internally. Closes SRS Open Issue 1', rep: ['Was "review before release to the patient". SRS Open Issue 1: instant referral assumed', 'Was "review before release to the patient"'] });
ed('EPIC-DEC-US-012', { src: CQ('Note: Referral Flow Clarification'), note: 'Applies to Physician decisions only; red flags at submit are EPIC-REF-US-003. Same-document question is DP 57. Level list conflicts with DP 58', rep: ['Client comment (stop at hard stops) is now met by the website hard stops — PtP row 7; ', ''] });
ed('EPIC-INTAKE-US-003', { src: CQ('Note: Referral Flow Clarification'), note: 'Emergency-level red flags at submit use EPIC-REF-US-003; this screen stays for true emergencies (SRS Open Issue 9)' });
ed('EPIC-INT-US-005', { userStory: 'As a Patient, I should be able to download my after-visit summary, work or school note, In-Person Care Recommendation and receipts as print-ready PDFs, so that I can keep or share them.' });

// ---- B. Status corrections: status is measured against the Original sheet
const removedDraft = [];
for (const [id, r] of Object.entries(rows)) {
  if (orig[id]) continue;
  if (r.v.status === 'Removed') { removedDraft.push(id); continue; }
  if (r.v.status !== 'New') ed(id, { status: 'New' });
}
ed('EPIC-DEC-US-018', { rep: ['. Stays TBD', ''] });
ed('EPIC-INTAKE-US-010', { rep: ['. Stays TBD', ''] });
ed('EPIC-CDS-US-004', { status: 'Retained', note: 'Status was TBD. Kept: no source validates removing it; value still open (DP 17)' });
ed('EPIC-MSG-US-001', { status: 'Removed', frontend: '', backend: '', src: srs('US-13.1'), note: 'Status was TBD. Physician-started messages are not in SRS US-13.1 or the design; replies are EPIC-MSG-US-003 and clarification is EPIC-MSG-US-005. Confirm (DP 61)', rep: ['Overlaps rows 58–59; "send secure messages" reads as free text, which is out of scope. Fold into the message center or remove — client decision; ', ''] });

// ---- C. Hygiene
ed('EPIC-AUTH-US-012', { userStory: 'As a Physician or Staff, I should be able to change my password from within the Provider Portal, so that I can keep my account secure.', note: 'Role per SRS §1.4: no Administrator role' });
ed('EPIC-NOTIF-US-004', { note: 'Removal reason was missing: covered by EPIC-MSG-US-009 (read replies in the portal)', rep: ['; scope unchanged', ''] });
ed('EPIC-MSG-US-008', { rep: [' Needs separate approval', ''] });
ed('EPIC-CASE-US-008', { rep: ['Overlaps row 22 (photos) — keep both unless the client merges them; ', ''] });

// ---- D. SRS citations missing from Source Reference
for (const [id, c] of Object.entries({ 'EPIC-WEB-US-001': 'US-1.2', 'EPIC-WEB-US-007': 'US-1.6', 'EPIC-WEB-US-010': 'US-1.7', 'EPIC-WEB-US-011': 'US-1.8', 'EPIC-AUTH-US-005': 'US-3.3', 'EPIC-AUTH-US-006': 'US-3.4', 'EPIC-RET-US-002': 'US-4.10', 'EPIC-PORTAL-US-006': 'US-8.2', 'EPIC-PORTAL-US-003': 'US-8.3', 'EPIC-PORTAL-US-007': 'US-8.7', 'EPIC-PAY-US-009': 'US-8.10', 'EPIC-FUL-US-003': 'US-8.10', 'EPIC-NOTIF-US-006': 'US-8.11', 'EPIC-PORTAL-US-009': 'US-8.11', 'EPIC-NOTIF-US-002': 'US-10.1', 'EPIC-NOTIF-US-003': 'US-10.1', 'EPIC-CASE-US-010': 'US-11.2', 'EPIC-MSG-US-005': 'US-11.7' })) ed(id, { src: srs(c) });

// ---- E. Trace every blank source back to the Original row
for (const [id, r] of Object.entries(rows)) {
  const has = r.v.sourceRef || (E[id] && E[id].src.length);
  const o = orig[id];
  if (o && (!has || r.tab === 'Third party Integrations')) ed(id, { src: `Original sheet ${o.tab} row ${o.row}` });
}
ed('EPIC-INT-US-005', { src: ['Requirements Summary §4 (After-visit summary)', 'Discussion Points DP 43', CQ('Note: Referral Flow Clarification'), srs('US-8.8')], note: 'Extended from after-visit summary only' });
ed('EPIC-INT-US-006', { src: ['Discussion Points DP 42', srs('US-4.7', 'US-5.3')], note: 'Urgent-care search depends on DP 57' });

// ---- F. Stories to add
const base = { required: 'Yes', priority: 'Must Have', status: 'New', frontend: '', backend: '' };
const cat = (id) => rows[id].v.category;
add('Patient Portal', 'EPIC-WEB-US-003', { ...base, status: 'Modified', storyId: 'EPIC-ELIG-US-001', category: cat('EPIC-WEB-US-003'), capability: 'Complete the eligibility check', frontend: '2', backend: '2', userStory: 'As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, age and sex (for sex-specific conditions) before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped.', sourceRef: 'Original sheet Patient Portal row 7; ' + srs('US-2.1'), notes: 'Row restored: deleted by hand after the 30-Oct run. Rule stops are EPIC-ELIG-US-002' });
add('Patient Portal', 'EPIC-PAY-US-010', { ...base, storyId: 'EPIC-PAY-US-011', category: cat('EPIC-PAY-US-010'), capability: 'Request a refund', userStory: 'As a Patient, I should be able to request a refund through customer support, so that an authorized Ecura administrator can review it.', sourceRef: CQ('§1 Refund Q2'), notes: 'No self-service or automatic refund. Support channel not defined anywhere (DP 54)' });
add('Patient Portal', 'EPIC-REF-US-002', { ...base, storyId: 'EPIC-REF-US-004', category: cat('EPIC-REF-US-002'), capability: 'Download my care recommendation', userStory: 'As a Patient, I should be able to download my In-Person Care Recommendation as a PDF from my portal, so that I can take it with me when I seek care.', sourceRef: CQ('Note: Referral Flow Clarification'), notes: 'For AC: Ecura logo and name; title "In-Person Care Recommendation"; patient full name; date of submission; selected condition; standard cannot-treat message; recommended level (Urgent Care: nearest urgent care facility. Emergency: immediate emergency evaluation, calling 911 when appropriate); statement that no consultation fee was charged. Never shows the red flag, answer or exclusion criteria. Reverses "referrals are pages, not files" (EPIC-DEC-US-005)' });
add('Provider Portal', 'EPIC-ERX-US-009', { ...base, storyId: 'EPIC-ERX-US-010', category: cat('EPIC-ERX-US-009'), capability: 'Correct a sent prescription', userStory: 'As a Physician, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction.', sourceRef: CQ('§7 Edit Rx Q1'), notes: 'Original prescription preserved; every change in the audit trail. Vendor cancel support, charge and chart note handling open (DP 56)' });
add('Provider Portal', 'EPIC-CFG-US-007', { ...base, storyId: 'EPIC-CFG-US-020', category: cat('EPIC-CFG-US-007'), capability: 'Manage medication options', userStory: 'As a Physician, I should be able to add, edit, reorder and deactivate the medication options for a condition, including form, directions and the default prescription, so that patients and I work from the current list.', sourceRef: srs('US-14.2'), notes: 'Gap: SRS story had no sheet story. Changes apply to new visits only. Exclusions are EPIC-CFG-US-011; controlled substances are EPIC-CFG-US-017' });
add('Provider Portal', 'EPIC-CFG-US-018', { ...base, storyId: 'EPIC-CFG-US-021', category: cat('EPIC-CFG-US-018'), capability: 'Configure limits and timers', userStory: 'As a Physician, I should be able to set the limits and timers that control visits and accounts, so that policy changes need no release.', sourceRef: srs('US-14.10'), notes: 'Gap: only prices were covered (EPIC-PAY-US-004). Includes the 72 h clarification timer' });
add('Provider Portal', 'EPIC-CFG-US-015', { ...base, storyId: 'EPIC-CFG-US-019', category: cat('EPIC-CFG-US-015'), capability: 'Maintain content libraries', userStory: 'As a Physician, I should be able to add and edit auto-response templates, FAQs, legal pages, consents and after-visit summary templates, with preview and version history, so that patient-facing text stays current without a release.', sourceRef: 'Original sheet Provider Portal row 59; ' + srs('US-14.7'), notes: 'Gap: EPIC-MSG-US-003 moved template maintenance here but the story was never created' });
add('Provider Portal', 'EPIC-RPT-US-003', { ...base, storyId: 'EPIC-RPT-US-005', category: cat('EPIC-RPT-US-003'), capability: 'Review auto-sent messages', userStory: 'As a Physician, I should be able to review a monthly sample of auto-sent replies and mark each as appropriate or needing change, so that I know automatic answers are safe.', sourceRef: srs('US-13.2') + '; Messaging System Reference §5 (Physician audit)', notes: 'Gap: EPIC-RPT-US-003 moved this here but the story was never created. Sample: greater of 10% or 20 threads' });

// ---- G. Discussion Points
const DPA = {
  6: 'Dr. Perez (Questions Sheet, Referral Flow Clarification): referral shown immediately after submission, kept in the portal and downloadable as a PDF.',
  7: 'Dr. Perez (Questions Sheet §1): no charge unless approved. Full $39.99 generally, for duplicate charges, unresolved transmission failures or errors. Patients ask through customer support; only an authorized administrator approves. Partial refunds not addressed (DP 53).',
  16: 'Dr. Perez (Questions Sheet §6): visit closes as "Closed – No Patient Response" after 72 h.',
  18: 'Dr. Perez (Questions Sheet §7): no patient confirmation for routine changes; notify of the final prescription; request clarification if materially different. Off-list substitutes not addressed.',
  19: 'Dr. Perez (Questions Sheet §6): 72 h from when the request is sent, reminders at 24 h and 48 h, then automatic close. Rounds per visit not addressed.',
  30: 'Dr. Perez (Questions Sheet, Referral Flow Clarification) lists the referral fields; urgent-care search is not among them (DP 57).',
};
const NEWDP = [
  [52, 'Payments', '"Authorized Ecura administrator" approves refunds, but SRS §1.4 has no Administrator role and US-12.5 gives refunds to the Physician. Who holds this permission: Dr. Perez, an owner role, or named Staff?'],
  [53, 'Payments', 'Refunds are "generally" the full $39.99. Is a partial refund ever allowed, and when?'],
  [54, 'Payments', 'Refund requests go through customer support, but no support channel is defined. Is it phone, a message topic, or email?'],
  [55, 'Messaging', 'Clarification close: the SRS has one reminder template (B6) and one closure template (B7). Who supplies the second reminder? Does "Closed – No Patient Response" replace "Expired" everywhere, including unreviewed visits, and which queue tab holds these visits?'],
  [56, 'Prescription Management', 'Correcting a sent prescription: does the e-prescribing vendor support cancellation? Is there any second charge? Does the correction need a chart addendum after signing? Is the patient notified again?'],
  [57, 'Referral page', 'Do physician-issued referrals also use the In-Person Care Recommendation? If so, is the Physician note left off so the trigger stays hidden? Do the urgent-care search and "your primary care physician" stay on the page?'],
  [58, 'Rules Config', 'Levels are Urgent Care or Emergency, but the client table also uses "OB/GYN or appropriate in-person provider" and "often emergency/ophthalmology", and the SRS has four levels (Urgent care, Emergency, Primary care, Specialist). Which levels are final? Please also classify the red flags not in the table.'],
  [59, 'Communication & Notifications', 'The patient is to be told the final medication, dosage, instructions and precautions, but SMS and email carry no PHI. Is it right that the message only says to log in and the details are in the portal?'],
  [60, 'Payment Processing', 'Receipts must show "Telemedicine Consultation", not the condition. Should the portal Payments list hide the condition too?'],
  [61, 'Messaging', 'Can the Physician start a message to a patient, or only reply and request clarification? We assumed reply only and marked "Send secure messages" Removed.'],
];

// ---- Output
const ops = [], log = [];
const uniq = (a) => [...new Set(a)];
for (const [id, e] of Object.entries(E)) {
  const r = rows[id], v = r.v, set = {};
  if (e.status && e.status !== v.status) set.status = e.status;
  for (const k of ['userStory', 'capability', 'frontend', 'backend']) if (e[k] !== undefined && e[k] !== (v[k] || '')) set[k] = e[k];
  let notes = v.notes || '';
  for (const [a, b] of e.rep) {
    if (!notes.includes(a)) throw Error('note text not found ' + id + ': ' + a);
    notes = notes.replace(a, b);
  }
  if (e.note.length) notes = [notes.replace(/[;. ]+$/, ''), ...e.note].filter(Boolean).join('; ');
  if (notes !== (v.notes || '')) set.notes = notes;
  if (e.src.length) {
    const src = uniq([...(v.sourceRef ? [v.sourceRef] : []), ...e.src]).join('; ');
    if (src !== (v.sourceRef || '')) set.sourceRef = src;
  }
  if (!Object.keys(set).length) continue;
  ops.push({ op: 'modify', tab: r.tab, match: { storyId: id }, expect: { status: v.status }, set });
  log.push({ id, tab: r.tab, row: r.row, before: v, set });
}
const header = [
  { op: 'addColumn', tab: 'Third party Integrations', key: 'sourceRef' },
  { op: 'addColumn', tab: 'Third party Integrations', key: 'notes' },
];
const addOps = adds.map((a) => ({ op: 'add', tab: a.tab, after: { storyId: a.after }, values: a.v }));
const dpTab = u.tabs.find((t) => t.name === 'Discussion Points');
const dpOps = Object.entries(DPA).map(([n, c]) => {
  const r = dpTab.rows.find((x) => x.values?.srNo === n);
  if (!r) throw Error('dp ' + n);
  return { op: 'modify', tab: 'Discussion Points', match: { row: r.row }, expect: { srNo: n }, set: { comments: c } };
});
const dpAdds = NEWDP.map(([n, m, d]) => ({ op: 'add', tab: 'Discussion Points', section: 'To clarify', values: { srNo: String(n), module: m, description: d } }));
const all = [...header, ...ops, ...addOps, ...dpOps, ...dpAdds];
fs.writeFileSync(D + '/changes.json', JSON.stringify({ changes: all }, null, 1));
let n = 0;
fs.readdirSync(D).filter((f) => /^batch-.*\.json$/.test(f)).forEach((f) => fs.unlinkSync(D + '/' + f));
for (let i = 0; i < all.length; i += 10) fs.writeFileSync(D + `/batch-${String(++n).padStart(2, '0')}.json`, JSON.stringify({ changes: all.slice(i, i + 10) }, null, 1));
fs.writeFileSync(D + '/review-data.json', JSON.stringify({ log, adds, DPA, NEWDP, removedDraft }, null, 1));
const final = {};
for (const [id, r] of Object.entries(rows)) {
  const k = (orig[id] ? 'orig ' : 'other ') + ((E[id] && E[id].status) || r.v.status);
  final[k] = (final[k] || 0) + 1;
}
for (const a of adds) {
  const k = (a.v.storyId === 'EPIC-ELIG-US-001' ? 'orig ' : 'other ') + a.v.status;
  final[k] = (final[k] || 0) + 1;
}
console.log(final, 'ops', all.length, 'batches', n, 'modify', ops.length, 'statusOnly', log.filter((l) => Object.keys(l.set).join() === 'status').length, 'removedDraft', removedDraft);
