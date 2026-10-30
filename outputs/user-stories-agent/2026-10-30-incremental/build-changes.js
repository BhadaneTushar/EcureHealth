// Builds the approved Patient Portal story changes (2026-10-30). Discussion Points are out of scope.
const fs = require('fs'), path = require('path');
const dir = __dirname;
const b = JSON.parse(fs.readFileSync(path.join(dir, 'fresh.json')));
const tab = 'Patient Portal';
const t = b.tabs.find((x) => x.name === tab);
const M = 'MOM 2026-10-29 (Integrations and design flow review)';
const T = '2026-10-29 Discovery Call transcript';
const cur = (id) => t.rows.find((r) => r.values.storyId === id);
const addSrc = (id, s) => { const o = cur(id).values.sourceRef; return o ? `${o}; ${s}` : s; };
const addNote = (id, s) => { const o = cur(id).values.notes; return o ? `${o}; ${s}` : s; };

const mods = [
  ['EPIC-WEB-US-009', { capability: 'Choose my visit type', status: 'Modified',
    userStory: 'As a Visitor or Patient, I should be able to choose a new visit, a prescription refill or a work or school note when I start, so that I enter the right flow for my need.',
    sourceRef: addSrc('EPIC-WEB-US-009', `${M} §3; live design "What can we help with?" popup`),
    notes: addNote('EPIC-WEB-US-009', 'Was two options; now three, and the same popup is in the portal') }],
  ['EPIC-WEB-US-004', { capability: 'Activate my account', status: 'Modified',
    userStory: 'As a Visitor, I should be able to activate my patient account from an email invite with a code and a new password after I pass the eligibility check, so that I can complete my visit in the Patient Portal.',
    sourceRef: addSrc('EPIC-WEB-US-004', `${M} §5 [00:10:00]`),
    notes: `Was "create my account". Account follows the eligibility check. Design: emailed 6-digit activation code, then password. Questionnaire runs in the portal (closes O1). Pending Dr. Perez's detailed review (A13)` }],
  ['EPIC-REF-US-002', { status: 'Modified',
    userStory: 'As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, showing primary care and at least two urgent cares near my current location, so that I know where to get in-person care.',
    sourceRef: addSrc('EPIC-REF-US-002', `${M} §12 [00:40:00]`),
    notes: `Was "take it to another provider"; Dr. Perez: "it's more for the patient". Printing is for AC. Uses current location, not the ID address. Answers DP 30. Fallback when location is denied is open` }],
  ['EPIC-REF-US-003', { status: 'Modified',
    userStory: 'As a Patient, I should be able to see an in-person referral with primary care and at least two urgent cares near my current location when I submit a visit that my answers flag red, without being asked for ID or payment, so that I know where to go and am not charged.',
    sourceRef: addSrc('EPIC-REF-US-003', `${M} §12 [00:40:00]`),
    notes: addNote('EPIC-REF-US-003', 'Adds the location list; design shows level of care only') }],
  ['EPIC-FUL-US-001', { capability: 'Search another area', status: 'Modified',
    userStory: 'As a Patient, I should be able to search for pharmacies in a different area, so that I can use a pharmacy away from my current location.',
    sourceRef: addSrc('EPIC-FUL-US-001', `${M} §12 [01:00:00 – 01:05:00]`),
    notes: 'Was search by name or ZIP. Airport example on the call. Name search was not mentioned; keeping it is open. Design shows a nearby list only' }],
  ['EPIC-FUL-US-002', { status: 'Modified',
    userStory: 'As a Patient, I should be able to see an unfiltered list of pharmacies near my current location by default, so that I can choose a convenient one.',
    sourceRef: addSrc('EPIC-FUL-US-002', `${M} §12 [01:05:00]`),
    notes: 'Adds current device location, map lookup and no filtering. Fallback when location is denied and the map data source are open' }],
  ['EPIC-FUL-US-005', { status: 'Modified',
    userStory: 'As a Patient, I should be able to read each consent form from a link and accept the visit confirmations and telemedicine consents before I save my card, so that I understand the terms of asynchronous care.',
    sourceRef: addSrc('EPIC-FUL-US-005', `${M} §8 [00:20:00]`),
    notes: addNote('EPIC-FUL-US-005', 'Was "before I submit". Adds form links; placeholders until the lawyers finish (A6)') }],
  ['EPIC-INTAKE-US-009', { status: 'Modified',
    userStory: 'As a Patient, I should be able to request a work or school note through a separate visit without proof of illness, after verifying my identity and age, so that I can document an absence when I received no treatment from Ecura.',
    sourceRef: addSrc('EPIC-INTAKE-US-009', `${M} §11 [00:35:00 – 00:40:00]`),
    notes: addNote('EPIC-INTAKE-US-009', 'Dr. Perez confirmed the flow follows her HTML. Dates rules for AC') }],
  ['EPIC-RET-US-001', { status: 'Modified',
    userStory: 'As a Patient, I should be able to see how many of my two bridge refills a year remain and be directed to my own doctor when the limit is reached, so that I understand the bridging limit.',
    sourceRef: addSrc('EPIC-RET-US-001', `${M} §9 [00:25:00]`),
    notes: 'Limit applies to HTN, HLD and hypothyroidism bridge refills (closes O2). Acute visits have no refills' }],
  ['EPIC-PORTAL-US-006', { status: 'Modified',
    userStory: 'As a Patient, I should be able to start a new visit from my portal without re-entering information already on file, so that I can get care for another issue quickly.',
    sourceRef: addSrc('EPIC-PORTAL-US-006', `${M} §9 [00:25:00]; live design portal New visit popup`),
    notes: `Was "return to the website's condition discovery" (answers DP 32). Same stepper flow. Which fields are skipped is for AC` }],
  ['EPIC-MSG-US-007', { status: 'Modified',
    userStory: 'As a Patient, I should be able to raise an issue about a specific visit, including while it is under review, only by choosing a topic and sub-option, with an optional short detail, so that routine questions resolve automatically, urgent ones route to emergency care, and only genuine clinical issues reach the Physician.',
    sourceRef: addSrc('EPIC-MSG-US-007', `${M} §7 [00:15:00, 00:30:00]`),
    notes: addNote('EPIC-MSG-US-007', 'Adds messaging during review. Opens once payment and questionnaire are submitted. Lock is EPIC-MSG-US-014') }],
  ['EPIC-AUTH-US-008', { capability: 'Required two-factor login', status: 'Modified',
    userStory: 'As a Patient, I should be able to sign in only with two-factor authentication, which is always on for my account, so that my account is protected.',
    sourceRef: addSrc('EPIC-AUTH-US-008', `${M} §10 [00:30:00]; Tushar Bhadane confirmation 2026-10-30`),
    notes: 'Was optional. 2FA is required and always on (confirmed 30-Oct). Requirements Summary §4 and the design still say optional and need updating. Method for AC' }],
  ['EPIC-WEB-US-011', { status: 'New',
    sourceRef: addSrc('EPIC-WEB-US-011', `${T} [00:05:00]`),
    notes: 'Shown on the 29-Oct call; Dr. Perez: "I saw that. Thank you." Closes Q11' }],
  ['EPIC-WEB-US-003', { sourceRef: addSrc('EPIC-WEB-US-003', 'live design 2026-10-30'),
    notes: addNote('EPIC-WEB-US-003', 'Design now shows refill and work note at $39.99 (was refill $49.99 on 28-Oct). Price conflict open') }],
  ['EPIC-INTAKE-US-006', { sourceRef: addSrc('EPIC-INTAKE-US-006', `${M} §9`),
    notes: addNote('EPIC-INTAKE-US-006', 'Same price conflict as EPIC-WEB-US-003, design now $39.99. New patients with a previous doctor; up to two a year') }],
  ['EPIC-INTAKE-US-007', { sourceRef: addSrc('EPIC-INTAKE-US-007', `${T} [00:45:00]`),
    notes: addNote('EPIC-INTAKE-US-007', 'Bottle label design "image one" accepted on 29-Oct; image not seen by QA. Confirm that it relates to this story') }],
  ['EPIC-ELIG-US-001', { sourceRef: addSrc('EPIC-ELIG-US-001', `${M} §4`),
    notes: addNote('EPIC-ELIG-US-001', 'Home address no longer asked before portal access') }],
  ['EPIC-FUL-US-004', { sourceRef: addSrc('EPIC-FUL-US-004', `${T} [00:15:00]; live design 2026-10-30`),
    notes: addNote('EPIC-FUL-US-004', 'Conflict: Dr. Perez said patients message to change pharmacy; design allows self-service until approval') }],
  ['EPIC-MSG-US-009', { sourceRef: addSrc('EPIC-MSG-US-009', `${M} §7`),
    notes: addNote('EPIC-MSG-US-009', 'Stays TBD. Dr. Perez on 29-Oct: "then lock it", against her 27-Oct reopen note') }],
  ['EPIC-PAY-US-005', { sourceRef: addSrc('EPIC-PAY-US-005', `${M} §14 [01:05:00]`),
    notes: 'Was "pay to complete my visit". Charge confirmed at approval; prescription sent only if payment succeeds. Screen order is DP 3' }],
  ['EPIC-PORTAL-US-004', { sourceRef: addSrc('EPIC-PORTAL-US-004', `${M} §6; live design 2026-10-30`),
    notes: 'Removes "diagnosis" wording (DP 10). Design now has an After-visit summary button; print confirmed on the call. Printing not tested' }],
];

const news = [
  { after: { storyId: 'EPIC-ELIG-US-002' }, storyId: 'EPIC-ELIG-US-003', category: 'Location Selection', capability: 'Confirm state on return',
    userStory: 'As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or age, so that I only re-answer what can change.',
    sourceRef: `${M} §10 [00:30:00]`, notes: 'State is re-asked because patients travel. Age exception on return is unclear' },
  { section: 'Location & Pharmacy Management', storyId: 'EPIC-FUL-US-008', category: 'Home Address', capability: 'Provide my home address',
    userStory: 'As a Patient, I should be able to enter my home address before I save my card, so that my record is complete without slowing the start of my visit.',
    sourceRef: `${M} §4 [00:05:00 – 00:10:00], §10 [00:30:00]`, notes: 'Moved out of account creation. Exact screen order is open (DP 3)' },
  { section: 'Location & Pharmacy Management', storyId: 'EPIC-FUL-US-009', category: 'Mail-Order Pharmacy', capability: 'Use a mail-order pharmacy',
    userStory: 'As a Patient, I should be able to choose a mail-order pharmacy instead of a nearby one, so that I can receive my medication without visiting a store.',
    sourceRef: `${M} §5 [00:10:00]; live design "Or use a mail-order pharmacy" (28-Oct capture)`, notes: 'Not covered by EPIC-FUL-US-001 or -002, which are about nearby pharmacies' },
  { after: { storyId: 'EPIC-INTAKE-US-009' }, storyId: 'EPIC-INTAKE-US-011', category: 'Work Note', capability: 'Add a work note',
    userStory: 'As a Patient, I should be able to add a work or school note at the end of my visit by giving the dates I need, so that I do not have to complete a separate visit.',
    sourceRef: `${M} §11 [00:35:00] (KD 14)`, notes: 'Discounted price to be set by Dr. Perez ("like $15" was an example). Dates rules for AC: backdating up to 3 days, up to 5 days from submission' },
  { section: 'Structured Messaging', storyId: 'EPIC-MSG-US-014', category: 'Locked Thread', capability: 'See messaging window closed',
    userStory: 'As a Patient, I should be able to see that new messages are closed one week after my visit, with advice to see someone in person if I still need help, so that I know where to go for further care.',
    sourceRef: `${M} §7 [00:15:00 – 00:20:00]`, notes: 'Applies when no other visit is in review. Which event starts the week is open. Design does not enforce it yet' },
  { section: 'Payment Processing', storyId: 'EPIC-PAY-US-009', category: 'Saved Cards', capability: 'Manage my saved cards',
    userStory: 'As a Patient, I should be able to add a card, set a default card and delete a card in my account, so that the right card is used for my visits.',
    sourceRef: `${M} §10 [00:30:00]; live design /portal/account (Cards)`, notes: 'No existing story covers cards after the visit. Design shows Add card and Set as default; delete not seen' },
  { section: 'Payment Processing', storyId: 'EPIC-PAY-US-010', category: 'Payment Failure', capability: 'Know my card was declined', status: 'TBD',
    userStory: 'As a Patient, I should be able to see that my card was declined when my visit is approved, so that I know my prescription has not been sent.',
    sourceRef: `${M} §14 [01:05:00]`, notes: 'Dr. Perez confirmed the rule, not the patient experience. What the patient sees and whether they can retry is unknown' },
  { section: 'Visit Management', storyId: 'EPIC-PORTAL-US-011', category: 'Portal Access', capability: 'Keep my portal access',
    userStory: 'As a Patient, I should be able to keep using my portal after my visit and messaging window end, so that I can see my records and start new visits.',
    sourceRef: `${M} §9 [00:25:00]`, notes: `"The portal access is like you know the patient's chart"` },
];

const allIds = new Set(b.tabs.flatMap((x) => x.rows.map((r) => r.values.storyId)).filter(Boolean));
for (const n of news) if (allIds.has(n.storyId)) throw new Error('ID in use: ' + n.storyId);

const modOps = mods.map(([id, set]) => {
  const r = cur(id);
  return { op: 'modify', tab, match: { row: r.row }, expect: { storyId: id, status: r.values.status, capability: r.values.capability }, set };
});
const addOps = news.map(({ after, section, ...v }) => ({
  op: 'add', tab, ...(after ? { after } : { section }), values: { status: 'New', ...v },
}));
const batches = [modOps.slice(0, 10), modOps.slice(10, 20), [modOps[20], ...addOps]];
batches.forEach((c, i) => fs.writeFileSync(path.join(dir, `changes-${i + 1}.json`), JSON.stringify({ changes: c }, null, 2)));
fs.writeFileSync(path.join(dir, 'changes.json'), JSON.stringify({ changes: batches.flat() }, null, 2));
console.log(batches.map((x) => x.length), batches.flat().length);
