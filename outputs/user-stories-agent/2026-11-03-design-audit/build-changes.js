// Builds changes.json for the design-audit updates (3-Nov). Text + vendor fixes and new stories only:
// the Provider and Patient tabs no longer have Source Reference / Notes columns, so AC-level notes stay in the report.
const fs = require('fs');
const b = JSON.parse(fs.readFileSync(__dirname + '/baseline-before-apply.json', 'utf8'));
const find = (id) => { for (const t of b.tabs) for (const r of t.rows || []) if (r.values && r.values.storyId === id) return { v: r.values, tab: t.name }; throw Error('missing ' + id); };
const changes = [];
const mod = (id, from, to, extra = {}) => { const { v, tab } = find(id); if (!v.userStory.includes(from)) throw Error(id + ' drifted: ' + v.userStory); changes.push({ op: 'modify', tab, match: { storyId: id }, expect: { userStory: v.userStory }, set: { userStory: v.userStory.replace(from, to), ...extra } }); };
mod('EPIC-FUL-US-002', 'near my home address', 'near my current location');
mod('EPIC-ELIG-US-002', 'be stopped when I am physically', 'be stopped on the website when I am physically');
mod('EPIC-ELIG-US-003', 'without repeating my sex or age', 'without repeating my sex or date of birth');
mod('EPIC-AUTH-US-015', 'with my date of birth and home address', 'with my date of birth');
mod('EPIC-FUL-US-007', 'after my questionnaire passes screening', 'as the last step of my questionnaire');
mod('EPIC-QUEUE-US-006', 'referred, declined and completed visits', 'referred, declined and completed visits and refund requests');
mod('EPIC-ERX-US-005', 'when I approve, so that', 'when I approve and the visit fee is charged successfully, so that');
// Third-party vendors (tab has notes/source columns)
for (const [id, vendors, note] of [['EPIC-INT-US-002', 'ScriptSure (Surescripts-certified)', 'Vendor per MOM 2026-10-29 decision 2 (ScriptSure); design payment step shows Stripe for EPIC-INT-US-001 (pending client, 2-Nov)'], ['EPIC-INT-US-003', 'AWS SES', 'Vendor per MOM 2026-10-29 decision 1 (Twilio SMS, AWS SES email)']]) {
  const { v, tab } = find(id); changes.push({ op: 'modify', tab, match: { storyId: id }, expect: { vendors: v.vendors }, set: { vendors, notes: v.notes ? v.notes + '; ' + note : note } });
}
const add = (anchor, id, category, capability, userStory, status) => { if (b.tabs.some((t) => (t.rows || []).some((r) => r.values && r.values.storyId === id))) throw Error(id + ' exists'); const { v, tab } = find(anchor); changes.push({ op: 'add', tab, after: { storyId: anchor }, values: { storyId: id, category, capability, userStory, status, required: v.required, priority: v.priority } }); };
add('EPIC-WEB-US-013', 'EPIC-WEB-US-014', 'Coming Soon', 'Ask to be told when a condition opens', 'As a Visitor, I should be able to leave my email on a coming-soon condition page and agree to one notification email, so that I am told when visits for that condition open.', 'New');
add('EPIC-RET-US-001', 'EPIC-RET-US-002', 'Return Visit', 'Shorter return questionnaire', 'As a Patient, I should be able to complete a shorter return questionnaire when I come back for a condition I was treated for, so that I do not repeat the full intake.', 'New');
add('EPIC-AUTH-US-007', 'EPIC-AUTH-US-008', 'Account Security', 'Two-factor sign-in', 'As a Patient, I should be able to turn on two-factor sign-in by SMS code, so that my health records are better protected.', 'TBD');
add('EPIC-RPT-US-003', 'EPIC-RPT-US-005', 'QA Review', 'Monthly auto-reply audit', 'As a Provider, I should be able to review a monthly sample of auto-sent replies and mark each as appropriate or needing change, so that I know automatic answers are safe.', 'New');
add('EPIC-PAY-US-012', 'EPIC-PAY-US-013', 'Refunds', 'Issue a refund without a request', 'As a Provider, I should be able to refund a charged visit myself with a reason and internal note, so that a known error is corrected without waiting for the patient.', 'New');
add('EPIC-DEC-US-020', 'EPIC-DEC-US-021', 'Red-flag Override', 'Override a red flag after review', "As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, confirming the override and having it recorded in the audit log, so that patients are not wrongly turned away.", 'TBD');
add('EPIC-CFG-US-019', 'EPIC-CFG-US-024', 'Content Libraries', 'Edit patient-facing documents', 'As a Provider, I should be able to edit the FAQ, legal pages, consent texts and after-visit summary templates with preview and version history, so that patient-facing documents stay current without a release.', 'TBD');
fs.writeFileSync(__dirname + '/changes.json', JSON.stringify({ changes }, null, 1));
console.log(changes.length, 'ops');
