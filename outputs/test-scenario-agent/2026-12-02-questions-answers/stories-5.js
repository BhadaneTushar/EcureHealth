// Batch 5 (2026-12-03): story items for the 21 keys in
// outputs/user-stories-agent/2026-12-01-questions-triage/scenario-pending-unique.txt. Used by build-changes-5.js.
// Only answers not already reflected in the live text get items; covered ones are listed with C() for the preview.
// Answers starting "Open:" are skipped (ECURA-302 Q3, ECURA-305 Q1).
const snap = require('./live-snapshot.json');
const SKIP = ['QA Dashboard', 'Summary', '_dash_calc', '_dropdowns'];
const COL = 'ABCDEFGHIJKLMN';
// current live text of a cell, used where a change only replaces part of the text
function cur(book, id, col) {
  for (const [tab, rows] of Object.entries(snap[book].tabs)) {
    if (SKIP.includes(tab)) continue;
    for (const r of rows) if (r[0] === id) return r[COL.indexOf(col)] || '';
  }
  throw new Error(`${book} ${id} not found`);
}
function swap(book, id, col, from, to) {
  const t = cur(book, id, col);
  if (!t.includes(from)) throw new Error(`${book} ${id} ${col}: text to replace not found: ${from}`);
  return t.replace(from, to);
}

module.exports = ({ M, A, C, P, T }) => {
const SA = 'Role: Super Admin (project-context Test Credentials)';
const PHYS = 'Role: Physician (project-context Test Credentials)';
const MAYA = 'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142';
const DANIEL_HTN = 'Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily';
const ORDER = 'photos (where required) > ID > home address > pharmacy > consents > card';

return [
  // ================================================================== provider: catalogue and medication library
  { key: 'ECURA-59', qs: [ { q: 3, items: [
    A(P, 'TS-CAT-056', 'TS-CAT', {
      B: 'Search Terms', C: 'Functional',
      D: 'Verify that a search term must be 2–50 characters and a condition can hold at most 30 search terms',
      E: 'Signed in as Super Admin; Cold sores has 29 search terms',
      F: '1. In Configuration › Conditions › "Edit Cold sores" › "Search synonyms" add a 1-character term\n2. Add a 2-character term\n3. Add a 50-character term\n4. Add a 51-character term\n5. With 30 terms saved, add one more and select "Publish"',
      G: 'Terms: "x" (1), "HS" (2), "tingling blister on the edge of my lip each winter" (50), "tingling blisters on the edge of my lip each winter" (51), "lip sore" (31st term)',
      H: '1. The 1- and 51-character terms show "Search terms can be 2–50 characters." and are not saved\n2. The 2- and 50-character terms are saved\n3. The 31st term shows "A condition can have up to 30 search terms." and is not saved; the 30 saved terms stay',
      I: 'P2', J: 'Automatable' }),
  ] } ] },

  { key: 'ECURA-62', qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-060', 'D', 'Verify that NDC look-up fills the drug details from ScriptSure and an NDC not found in ScriptSure blocks the add'),
      M(P, 'TS-CAT-060', 'F', '1. Open Configuration › Medication library › "Add medication"\n2. Enter a valid NDC in the NDC row and look it up\n3. Try to change the DEA schedule that was filled in\n4. Enter an NDC that ScriptSure does not know and try to add the medication'),
      M(P, 'TS-CAT-060', 'G', 'Valid: NDC 00000-0002-30, nitrofurantoin monohydrate/macrocrystals 100 mg capsule (synthetic ScriptSure test record, from the NDC v7 list); unknown: NDC 99999-9999-99'),
      M(P, 'TS-CAT-060', 'H', '1. Drug name, strength, dosage form, route, package/quantity unit and DEA schedule are filled in from ScriptSure\n2. The DEA schedule cannot be edited\n3. The unknown NDC shows "NDC not found in ScriptSure." and the medication cannot be added'),
    ] },
    { q: 2, items: [
      C(['provider TS-CAT-060'], 'NDC not found on add (modified under Q1)'),
      A(P, 'TS-CAT-060', 'TS-CAT', {
        B: 'Medication Library', C: 'Integration',
        D: 'Verify that a medication whose NDC is discontinued in ScriptSure is marked "Discontinued", is no longer offered in new visits and the admin is alerted, while prescriptions already sent are unaffected',
        E: 'Cephalexin 500 mg capsule is active for UTI and was prescribed on a sent prescription; its NDC is then marked discontinued in the ScriptSure test environment',
        F: '1. Let the ScriptSure check run\n2. Open Configuration › Medication library and find cephalexin 500 mg\n3. Check for the admin alert\n4. As a patient, start a new UTI visit and open the treatment step\n5. As the Physician, open the visit with the sent prescription',
        G: `Cephalexin 500 mg capsule, NDC 00000-0003-20 (synthetic); ${SA}; new visit: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com; sent prescription: Owen Price, DOB 1987-02-14, owen.price@example.com`,
        H: '1. Cephalexin 500 mg shows "Discontinued" in the library\n2. The admin is alerted to pick a replacement\n3. The new visit does not offer cephalexin 500 mg\n4. The sent prescription is unchanged',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 4, items: [
      M(P, 'TS-CAT-063', 'D', 'Verify that a reactivated medication comes back with its earlier strengths, restrictions and condition links and is offered again only in new visits after publishing'),
      M(P, 'TS-CAT-063', 'E', 'Cephalexin (250 mg and 500 mg) is linked to UTI with a restriction set on a UTI answer option; a submitted visit uses it'),
      M(P, 'TS-CAT-063', 'F', '1. Deactivate cephalexin and publish\n2. Open the submitted visit as the physician\n3. Reactivate cephalexin and read its strengths, restriction and condition links\n4. Before publishing, start a new UTI visit as a patient\n5. Publish and start another new UTI visit'),
      M(P, 'TS-CAT-063', 'G', 'Cephalexin 250 mg / 500 mg on visit V-104620; new visits: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com'),
      M(P, 'TS-CAT-063', 'H', '1. The submitted visit still shows cephalexin as chosen\n2. After reactivation the strengths, the restriction and the UTI link are the same as before deactivation\n3. The visit started before publishing does not offer cephalexin\n4. After publishing, a new visit offers it again'),
    ] },
  ] },

  { key: 'ECURA-98', qs: [ { q: 1, items: [
    M(P, 'TS-RUL-022', 'F', '1. Open Configuration › Medication library and select Add medication\n2. Look up each Schedule II–V medication by NDC, read the DEA schedule filled in, and select Add medication\n3. Open Configuration › Conditions, select Edit on a condition, and under Medications shown on the website select Add medication and search each\n4. Look up nitrofurantoin by NDC and add it through Add medication'),
    M(P, 'TS-RUL-022', 'G', 'Schedule II oxycodone; III testosterone; IV lorazepam; V pregabalin (synthetic ScriptSure test NDCs carrying their DEA schedule); control: nitrofurantoin'),
    M(P, 'TS-RUL-022', 'H', '1. The DEA schedule comes from the ScriptSure record and cannot be edited\n2. Each controlled medication shows "Controlled substances (DEA Schedules II–V) can\'t be added." and is not saved\n3. Nitrofurantoin is added'),
    A(P, 'TS-RUL-022', 'TS-RUL', {
      B: 'Non-Controlled Only', C: 'Security',
      D: 'Verify that there is no manual controlled-substance flag and a medication without a linked ScriptSure NDC cannot be added',
      E: 'Super Admin editing the medication library',
      F: '1. Open Add medication and look for a controlled or schedule switch\n2. Fill Name, Strength and Form without an NDC and select Add medication\n3. Send an add request with a schedule value but no NDC directly',
      G: `${SA}; medication: amoxicillin 500 mg capsule, no NDC entered`,
      H: '1. No manual controlled or schedule flag is offered\n2. The medication cannot be added without a linked NDC\n3. The direct request is refused and nothing is saved',
      I: 'P1', J: 'Automatable' }),
  ] } ] },

  // ================================================================== provider: questionnaire builder
  { key: 'ECURA-68', qs: [ { q: 4, items: [
    M(P, 'TS-FRM-015', 'D', 'Verify that the built-in shared steps (eligibility, allergies, current medications, pregnancy/breastfeeding, photos, ID, address, pharmacy, consents, payment) are shown in the step list and are locked'),
    M(P, 'TS-FRM-015', 'H', '1. The built-in steps are listed: eligibility (state, age, sex), allergies, current medications, pregnancy/breastfeeding (where applicable), photos, ID, address, pharmacy, consents and payment\n2. None of them can be edited, moved or deleted here'),
    M(P, 'TS-FRM-002', 'F', `${cur(P, 'TS-FRM-002', 'F')}\n5. Open the "Answer type" list and read the types offered`),
    M(P, 'TS-FRM-002', 'H', `${cur(P, 'TS-FRM-002', 'H')}\n5. There is no "Allergy checklist" or "Conditional" answer type: allergies are the shared step and any question can carry a show-if rule`),
  ] } ] },

  { key: 'ECURA-71', qs: [ { q: 1, items: [
    M(P, 'TS-FRM-009', 'F', `${cur(P, 'TS-FRM-009', 'F')}\n3. In the preview choose an answer that a show-if question depends on and an answer that carries a red-flag outcome`),
    M(P, 'TS-FRM-009', 'H', '1. The preview shows the draft questions in order as patients see them\n2. Show-if rules and outcomes are not run: the red-flag answer does not end the preview (rules are tested on a real test visit)'),
    C(['provider TS-FRM-010'], 'preview creates no visit and stores nothing'),
  ] } ] },

  // ================================================================== provider: content libraries
  { key: 'ECURA-92', qs: [ { q: 6, items: [
    M(P, 'TS-ERX-021', 'D', 'Verify that a pharmacy note that names a drug, dose or quantity is saved (writing guideline, not a block) and the 210-character limit still applies'),
    M(P, 'TS-ERX-021', 'F', '1. Enter a note naming a drug, a dose and a quantity\n2. Save it\n3. Approve a visit for that condition and read the note on the prescription\n4. Enter a 211-character note naming a drug and try to save'),
    M(P, 'TS-ERX-021', 'G', 'Note: "If out of stock, nitrofurantoin macrocrystals 100 mg may be substituted. Dispense 14 capsules."; 211-character note (synthetic)'),
    M(P, 'TS-ERX-021', 'H', '1. The note naming a drug, dose and quantity is saved and is not blocked\n2. The prescription carries the note as saved\n3. The 211-character note is not accepted (210-character limit)'),
  ] } ] },

  // ================================================================== provider: settings
  { key: 'ECURA-101', qs: [
    { q: 4, items: [
      M(P, 'TS-SET-031', 'D', 'Verify that the signature upload accepts PNG or JPG up to 2 MB with a preview before saving and refuses other types and larger files'),
      M(P, 'TS-SET-031', 'F', '1. Upload a PNG signature with a transparent background and read the preview before saving\n2. Upload a JPG of exactly 2 MB\n3. Upload a PDF\n4. Upload a JPG just over 2 MB\n5. Upload a zero-byte file'),
      M(P, 'TS-SET-031', 'G', 'Files: signature.png (transparent, 180 KB), signature-2mb.jpg (2.0 MB), signature.pdf, signature-2.1mb.jpg, empty.png'),
      M(P, 'TS-SET-031', 'H', '1. The PNG and the 2 MB JPG are accepted and previewed before saving\n2. The PDF, the 2.1 MB JPG and the zero-byte file are refused with the rule shown (PNG or JPG, up to 2 MB)\n3. A refused file does not replace the stored signature'),
    ] },
    { q: 5, items: [
      C(['provider TS-SET-002'], 'documents issued after the change use the new details'),
      A(P, 'TS-SET-002', 'TS-SET', {
        B: 'My Profile', C: 'Security',
        D: 'Verify that each profile change is recorded in the audit log under Configuration with who, when and the old and new values, and documents issued before the change keep their details',
        E: 'Physician signed in; a work/school note was issued before the change',
        F: '1. Change credentials and upload a new signature image; save\n2. As Super Admin, open the audit log filtered to Configuration and open the entries\n3. Download the note issued before the change',
        G: `${PHYS}; credentials MD → MD, FAAFP; signature-a.png → signature-b.png; earlier note for Leo Martins`,
        H: '1. The changes are recorded under Configuration with the physician and the time\n2. The entries show the old and new values (MD → MD, FAAFP; signature replaced)\n3. The earlier note still shows MD and the earlier signature',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-107', qs: [
    { q: 4, items: [
      A(P, 'TS-SET-009', 'TS-SET', {
        B: 'Team & Access', C: 'Functional',
        D: 'Verify that a re-enabled user returns with the same role, licences and settings and signs in again with two-factor authentication',
        E: 'Physician Dr. Samuel Brandt is disabled; before that he had role Physician and licences in Ohio and Michigan',
        F: '1. As Super Admin, open Team & access and re-enable Dr. Brandt\n2. Read his role, licences and settings\n3. Sign in as Dr. Brandt with his password\n4. Look for a delete action on the user',
        G: `${SA}; Physician: Dr. Samuel Brandt, samuel.brandt@example.com; licences OH, MI`,
        H: '1. Status returns to Active with role Physician, licences Ohio and Michigan and his settings unchanged\n2. He is signed in only after the second-factor code\n3. The re-enable is recorded in the audit log\n4. Users cannot be deleted; no delete action is offered',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 5, items: [
      A(P, 'TS-SET-042', 'TS-SET', {
        B: 'Team & Access', C: 'Security',
        D: 'Verify that invites, resent invites, role changes, disables and re-enables are recorded in the audit log under Configuration with who, when and the old and new values',
        E: 'Super Admin signed in; audit log available',
        F: '1. Invite a Staff user\n2. Resend her invite\n3. Change Marcus Bell\'s role from Staff to Physician\n4. Disable and then re-enable Rosa Delgado\n5. Open the audit log filtered to Configuration',
        G: `${SA}; Staff invite: Tessa Morgan, tessa.morgan@example.com; Marcus Bell (Staff → Physician); Rosa Delgado`,
        H: '1. There is one entry for each action under Configuration\n2. Each entry names the Super Admin and the time\n3. The role change shows Staff → Physician and the disable and re-enable show Active → Disabled → Active',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-110', qs: [
    { q: 4, items: [
      C(['provider TS-QUE-064'], 'no Refunds tab for a Physician who is not Super Admin (unchanged: the view-only access is on the visit)'),
      A(P, 'TS-PAY-044', 'TS-PAY', {
        B: 'Refund Review', C: 'Security',
        D: 'Verify that a Physician who is not Super Admin sees refund requests and their status on assigned patients\' visits, view only',
        E: 'Physician (not Super Admin) assigned to both visits; one refund requested and one refunded',
        F: '1. As the Physician, open Owen Castillo\'s visit and read the refund section\n2. Look for Approve, Decline or Refund\n3. Open Grace Huang\'s visit',
        G: `${PHYS}\nRequested: Owen Castillo, $39.99, "Duplicate charge"; refunded: Grace Huang, $39.99`,
        H: '1. The refund request and its status are shown on the visit\n2. No approve, decline or refund action is offered (Super Admin only)\n3. The refunded status is shown on Grace Huang\'s visit',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 5, items: [
      M(P, 'TS-SET-080', 'D', 'Verify that the Add user dialog has no per-user permission switches and the invited member\'s access follows the fixed role'),
      M(P, 'TS-SET-080', 'F', '1. Choose User type "Staff" and fill Contact details\n2. Look for a Permissions section\n3. Select "Send invite"\n4. After activation, sign in as the member and compare access with another Staff user'),
      M(P, 'TS-SET-080', 'H', '1. No per-user permission switches are offered (no Review & decide visits, Message patients, View patient records, Edit catalogue & questionnaires or Manage team & billing checkboxes)\n2. The member gets the fixed Staff access\n3. Both Staff users have the same access'),
      M(P, 'TS-SET-068', 'D', 'Verify that permissions are fixed per role (Super Admin, Physician, Staff) and cannot be changed on screen or by a direct request'),
      M(P, 'TS-SET-068', 'E', 'Super Admin signed in'),
      M(P, 'TS-SET-068', 'F', '1. Look in Configuration for a role permissions page or per-role permission switches\n2. Send a request to change the Staff role\'s permissions directly\n3. Sign in as Staff and compare access with the agreed Staff permissions'),
      M(P, 'TS-SET-068', 'G', 'Roles: Super Admin, Physician, Staff (project-context Test Credentials)'),
      M(P, 'TS-SET-068', 'H', '1. No role permissions page or switches exist\n2. The direct change request is refused\n3. Staff access matches the fixed Staff permissions'),
    ] },
  ] },

  { key: 'ECURA-119', qs: [ { q: 4, items: [
    C(['patient TS-WEB-030', 'TS-WEB-071'], 'valid licensed states shown automatically; expired states removed automatically'),
    A(P, 'TS-SET-023', 'TS-SET', {
      B: 'Licences', C: 'Functional',
      D: 'Verify that a licence has no Public switch and every valid licensed state shows on the public credentials page automatically',
      E: 'Super Admin signed in; Dr. Nadia Okafor has a valid Ohio licence and a Texas licence that expired yesterday',
      F: '1. Open Dr. Okafor\'s licences in Configuration › Eligibility and in Profile & licensure and look for a Public or show-on-credentials switch\n2. Add a valid Michigan licence and select "Publish"\n3. Open the public Physician Credentials page',
      G: `${SA}; Dr. Nadia Okafor, nadia.okafor@example.com; Ohio (valid), Texas (expired), Michigan 4301098765 expires 2028-06-30`,
      H: '1. No Public switch is offered on any licence\n2. Ohio and Michigan show under Dr. Okafor with no extra step\n3. Texas is not shown',
      I: 'P2', J: 'Automatable' }),
  ] } ] },

  { key: 'ECURA-122', qs: [
    { q: 4, items: [
      M(P, 'TS-SET-027', 'H', '1. 0, -1, abc and 99999 cannot be saved; the allowed range is 24–168 hours\n2. The field shows its range and a refused value leaves the stored value unchanged'),
      M(P, 'TS-SET-063', 'D', 'Verify that the clarification reply window accepts 24 and 168 hours and refuses 23 and 169 hours'),
      M(P, 'TS-SET-063', 'G', 'Window values 23, 24, 168 and 169 hours'),
      M(P, 'TS-SET-063', 'H', '1. 24 and 168 hours save and are applied to new clarification requests\n2. 23 and 169 hours cannot be saved and the field shows its range (24–168 hours)\n3. The window applied to a visit matches the saved setting'),
      A(P, 'TS-SET-063', 'TS-SET', {
        B: 'Limits & Timers', C: 'Functional',
        D: 'Verify the message window (1–30 days) and unreviewed-visit expiry (24 hours–7 days) boundaries',
        E: 'Super Admin signed in with limits and timers open',
        F: '1. Set the message window to 0, 1, 30 and 31 days, saving each\n2. Set the unreviewed-visit expiry to 23 hours, 24 hours, 7 days and 7 days + 1 hour, saving each\n3. Read the range shown with each field',
        G: `${SA}; message window 0 / 1 / 30 / 31 days; expiry 23 h / 24 h / 168 h / 169 h`,
        H: '1. 1 and 30 days save; 0 and 31 days cannot be saved\n2. 24 hours and 7 days save; 23 hours and 7 days + 1 hour cannot be saved\n3. Each field shows its range and a refused value leaves the stored value unchanged',
        I: 'P2', J: 'Automatable' }),
      A(P, 'TS-SET-063', 'TS-SET', {
        B: 'Limits & Timers', C: 'Functional',
        D: 'Verify that the first reminder is at least 1 hour and before the final reminder, and the final reminder is after the first and before the reply window ends',
        E: 'Super Admin signed in; clarification reply window 72 hours with reminders at 24 and 48 hours',
        F: '1. Set the first reminder to 0 hours and save, then 1 hour and save\n2. Set the first reminder to 48 hours (same as the final) and save\n3. Set the final reminder to 72 hours (the end of the window) and save\n4. Set the first reminder to 12 hours and the final to 60 hours and save',
        G: `${SA}; window 72 h; reminder values 0, 1, 12, 48, 60 and 72 h`,
        H: '1. 0 hours cannot be saved; 1 hour saves\n2. A first reminder that is not before the final reminder cannot be saved\n3. A final reminder that is not before the end of the window cannot be saved\n4. 12 and 60 hours save and apply to new clarification requests',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 5, items: [ C(['provider TS-SET-061'], 'audit entry shows the user, time and old and new value') ] },
  ] },

  // ================================================================== patient: website
  { key: 'ECURA-128', qs: [ { q: 4, items: [
    M(T, 'TS-WEB-001', 'H', 'Entry shows the question "What brings you in today?", a prominent search bar and six suggestion chips plus "Browse all conditions"; the entry is not a list of condition names.'),
    M(T, 'TS-WEB-004', 'G', 'Launch chips: UTI, Yeast infection, Cold sores, Erectile dysfunction, Acne, Seasonal allergies, plus "Browse all conditions"'),
    M(T, 'TS-WEB-004', 'H', 'Each of the six chips shows its matching condition and "Browse all conditions" opens the full list; no chip leads to an empty or unrelated result.'),
    A(T, 'TS-WEB-004', 'TS-WEB', {
      B: 'Search Entry', C: 'Functional',
      D: 'Suggestion chips show the 6 most-visited Live conditions, update automatically, and never show a condition that is not Live',
      E: 'Test environment with visit counts that can be seeded; administrator access to take a condition off Live',
      F: '1. Open the home page and read the chips\n2. Seed visits so Pink eye has more visits than Cold sores and wait for the chips to update\n3. Take UTI off Live\n4. Reload the home page\n5. Restore UTI',
      G: 'Visitor (no account); conditions UTI, Cold sores, Pink eye',
      H: 'The launch chips are UTI, Yeast infection, Cold sores, Erectile dysfunction, Acne and Seasonal allergies plus "Browse all conditions"; Pink eye replaces Cold sores without a release; while UTI is not Live it is not a chip and the next most-visited Live condition takes its place.',
      I: 'P2', J: 'Partially Automatable' }),
  ] } ] },

  // ================================================================== patient: account and identity
  { key: 'ECURA-227', qs: [ { q: 4, items: [
    M(T, 'TS-AUTH-064', 'H', swap(T, 'TS-AUTH-064', 'H', 'A patient who typed a wrong email repeats the request with the right one.', 'A patient who typed a wrong email at sign-up and already left signs up again with the correct email; the unactivated account expires after 7 days.')),
    A(T, 'TS-AUTH-050', 'TS-AUTH', {
      B: 'Activation', C: 'Functional',
      D: '"Wrong email? Change it" on the code screen sends a new code to the corrected email and the old code stops working',
      E: 'Account just created with a mistyped email; activation code screen open',
      F: '1. Select "Wrong email? Change it"\n2. Enter the correct email and submit\n3. Enter the code sent to the mistyped address\n4. Enter the new code from the correct inbox',
      G: 'Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187; typed daniel.okafor@exmaple.net, corrected to daniel.okafor@example.net',
      H: 'A new code is sent to the corrected email; the code sent to the mistyped address is refused; the new code opens the password step and the account uses the corrected email.',
      I: 'P2', J: 'Automatable' }),
    A(T, 'TS-AUTH-064', 'TS-AUTH', {
      B: 'Activation', C: 'Functional',
      D: 'An account not activated within 7 days expires',
      E: 'Two accounts created and left Pending activation; test clock can be advanced',
      F: '1. For the first account, advance the clock to 6 days 23 hours after sign-up, use "Resend activation code" and activate\n2. For the second account, advance past 7 days and try "Resend activation code" and the last code\n3. Sign up again with the second account\'s email',
      G: 'Jonah Whitaker, DOB 1993-02-11, currently in Ohio, mobile (614) 555-0175, jonah.whitaker@example.com; Leah Brennan, DOB 1990-06-25, currently in Ohio, mobile (614) 555-0168, leah.brennan@example.com (both Pending activation)',
      H: 'Before 7 days the account can still be activated; after 7 days it has expired: no code activates it and signing up again with the same email starts a new account.',
      I: 'P2', J: 'Partially Automatable' }),
  ] } ] },

  { key: 'ECURA-228', qs: [ { q: 5, items: [
    M(T, 'TS-IDV-007', 'D', 'ID upload accepts a driver\'s licence, state ID or passport as JPG, PNG, PDF or HEIC and enforces the 10 MB size boundary'),
    M(T, 'TS-IDV-007', 'F', '1. Upload a driver\'s licence JPG, a state ID PNG, a passport PDF and a HEIC phone photo\n2. Upload images of 9.9 MB, 10.0 MB and 10.1 MB'),
    M(T, 'TS-IDV-007', 'G', 'Synthetic driver\'s licence (JPG), state ID (PNG), passport photo page (PDF), phone photo (HEIC); images of the listed sizes'),
    M(T, 'TS-IDV-007', 'H', 'JPG, PNG, PDF and HEIC are accepted for each ID type; 9.9 and 10.0 MB accepted; 10.1 MB refused.'),
    M(T, 'TS-IDV-020', 'G', 'Files: notes.docx, setup.exe, photo.gif and id-front.pdf'),
    M(T, 'TS-IDV-020', 'H', 'Each unsupported file is refused and the allowed types (JPG, PNG, PDF, HEIC) are named on screen. Only the supported file is accepted, so nothing unreadable reaches the Physician in place of an ID.'),
  ] } ] },

  // ================================================================== patient: medications
  { key: 'ECURA-250', qs: [ { q: 2, items: [
    M(T, 'TS-MED-010', 'D', 'A medication discontinued in ScriptSure is not offered on the treatment step for new visits'),
    M(T, 'TS-MED-010', 'E', 'A CIF medication for the condition is marked "Discontinued" in the Medication library (its NDC was discontinued in ScriptSure)'),
    M(T, 'TS-MED-010', 'F', '1. Start a new visit for that condition and open the treatment step\n2. Check whether the discontinued medication is shown'),
    M(T, 'TS-MED-010', 'G', 'Elena Vasquez (synthetic), DOB 1986-07-21, female, currently in Florida, elena.vasquez@example.com, (305) 555-0164 — condition Vaginal yeast infection; fluconazole 150 mg tablet marked Discontinued'),
    M(T, 'TS-MED-010', 'H', 'The discontinued medication is not offered and the other options are shown as usual. A medication without an NDC cannot be added to the library, so it never appears. The patient cannot select a medication that cannot be e-prescribed.'),
  ] } ] },

  // ================================================================== patient: questionnaire
  { key: 'ECURA-275', qs: [
    { q: 6, items: [
      M(T, 'TS-INTAKE-161', 'H', `${cur(T, 'TS-INTAKE-161', 'H')} Suggestions come only from Ecura's own condition list and search terms; no third-party lookup is called.`),
    ] },
    { q: 7, items: [
      M(T, 'TS-INTAKE-007', 'H', swap(T, 'TS-INTAKE-007', 'H',
        'Both progress indicators are present and advance with the patient; the step count matches the selected condition (meaning of "changes with condition" TBD — OQ-s3-03). The step count stays consistent when a conditional question is added or removed (the total rises when the calibration question is added and falls when it is removed); whether the total may change mid-form is TBD (OQ-PC-01).',
        'Both progress indicators are present and advance with the patient; questionnaire progress is a bar, not "Question n of N", because show-if rules change the total. The progress stays consistent when a conditional question is added or removed (the total rises when the calibration question is added and falls when it is removed).')),
      M(T, 'TS-INTAKE-129', 'H', 'The none option and symptom options are mutually exclusive in both directions and can never be submitted together.'),
      C(['patient TS-PORTAL-109'], 'answers saved on each Continue and restored (also ECURA-217 Q2)'),
    ] },
    { q: 8, items: [
      M(T, 'TS-RET-016', 'D', 'Returning patient with a prior visit for the same episodic condition within 12 months gets the v7 Returning Visit questionnaire with allergies and medications pre-filled for confirmation'),
      M(T, 'TS-RET-016', 'E', 'Prior UTI visit 2 months ago'),
      M(T, 'TS-RET-016', 'H', 'The v7 Returning Visit questionnaire for UTI is shown instead of the full CIF; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.'),
      M(T, 'TS-RET-017', 'D', 'Returning Visit boundary for an episodic condition: prior visit just inside vs just outside 12 months'),
      M(T, 'TS-RET-017', 'E', 'Two patients with a prior UTI visit 12 months − 1 day and 12 months + 1 day ago'),
      M(T, 'TS-RET-017', 'F', '1. Start a UTI visit for the patient whose prior visit was 12 months − 1 day ago\n2. Start a UTI visit for the patient whose prior visit was 12 months + 1 day ago'),
      M(T, 'TS-RET-017', 'G', `${MAYA}; Clara Whitfield, DOB 1995-08-21, sex at birth Female, currently in Ohio, clara.whitfield@example.com, (614) 555-0193`),
      M(T, 'TS-RET-017', 'H', 'Inside 12 months → v7 Returning Visit questionnaire; outside → full CIF.'),
      A(T, 'TS-RET-017', 'TS-RET', {
        B: 'Recurrence & return visits', C: 'Functional',
        D: 'Refill condition: the v7 Returning Visit questionnaire is used within 3 months after the last prescription ends, and the full CIF after that',
        E: 'Two HTN patients whose last Ecura prescription ended 3 months − 1 day and 3 months + 1 day ago; neither at the refill limit',
        F: '1. Start an HTN refill for the patient whose prescription ended 3 months − 1 day ago\n2. Start an HTN refill for the patient whose prescription ended 3 months + 1 day ago',
        G: `${DANIEL_HTN} (and a clone with the later end date)`,
        H: 'Inside 3 months → v7 Returning Visit questionnaire for hypertension; outside → full CIF.',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-287', qs: [ { q: 4, items: [
    M(T, 'TS-RET-005', 'H', 'Each condition shows its own message stating the two-per-12-months maximum: HTN directs to "your primary care physician"; HLD and hypothyroid direct to "your prescribing physician (or endocrinologist)". The text is editable per condition.'),
    M(T, 'TS-RET-006', 'F', '1. Start the refill\n2. Check for any later step and any payment record\n3. Check the patient\'s visit list and, as Super Admin, the audit log'),
    M(T, 'TS-RET-006', 'H', 'No charge and no ID/pharmacy/payment step; no visit record is created (the visit list is unchanged); only an audit entry with the date, the condition and "refill limit reached" is kept.'),
  ] } ] },

  { key: 'ECURA-302', qs: [ { q: 2, items: [
    M(T, 'TS-FUL-031', 'F', '1. Upload each invalid file\n2. Upload the two control files'),
    M(T, 'TS-FUL-031', 'G', 'Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com; invalid: notes.pdf, empty.jpg (0 bytes), acne-big.jpg (10 MB + 1 KB), setup.exe renamed acne.jpg; control: acne-10mb.png (exactly 10 MB), acne-small.heic (1079 px on the shortest side)'),
    M(T, 'TS-FUL-031', 'H', 'Each invalid file is refused with a message and the slot stays empty; the 10 MB PNG and the 1079 px HEIC are accepted (JPG, PNG or HEIC up to 10 MB; no minimum pixel size).'),
    M(T, 'TS-INTAKE-151', 'G', 'Files: notes.pdf, setup.exe, photo.gif and rash.heic'),
    M(T, 'TS-INTAKE-151', 'H', 'Each unsupported file is refused and the allowed types (JPG, PNG, HEIC) are named on screen. The HEIC image is accepted, so no unopenable attachment reaches the Physician in place of a clinical photo.'),
    C(['patient TS-FUL-092'], 'too-dark / blurry photo asks for a retake'),
  ] } ] },

  { key: 'ECURA-305', qs: [ { q: 4, items: [
    M(T, 'TS-INTAKE-108', 'D', 'When a note is chosen, the absence dates and the General/Clinical format are asked as for a standalone note, and the condition is taken from the visit'),
    M(T, 'TS-INTAKE-108', 'F', '1. Fill the note step\n2. Approve the visit with the note as the Physician and open the note PDF'),
    M(T, 'TS-INTAKE-108', 'H', 'The note step asks the absence dates (same date rule as the standalone note) and the same General/Clinical choice; the condition is not asked; a Clinical note shows the visit\'s condition (UTI) and uses the standalone note template.'),
  ] } ] },

  { key: 'ECURA-311', qs: [ { q: 2, items: [
    M(T, 'TS-REF-014', 'H', swap(T, 'TS-REF-014', 'H', ' (Red flags with no urgency in CIF v7 — open, ECURA-311.)', '')),
    A(T, 'TS-REF-014', 'TS-REF', {
      B: 'In-Person Care Recommendation', C: 'Functional',
      D: 'A red flag with no Referral Urgency in the CIF v7 Google Doc uses the care level from Dr. Perez\'s v7 New Visit document',
      E: 'Red flags whose Referral Urgency is blank in the CIF v7 Google Doc, taken from the mapped list (one mapped to ER, one to Urgent Care, one to PCP)',
      F: '1. Submit a questionnaire triggering the red flag mapped to ER\n2. Repeat for the one mapped to Urgent Care\n3. Repeat for the one mapped to PCP',
      G: MAYA,
      H: 'Each recommendation shows the wording of the level given in the v7 New Visit document (ER, Urgent Care or PCP); no red flag ends without a care level.',
      I: 'P1', J: 'Manual' }),
  ] } ] },

  { key: 'ECURA-312', qs: [ { q: 3, items: [
    M(T, 'TS-FUL-019', 'H', 'Home address is asked once, in the order photos → ID → home address → pharmacy → consents → card (Dr. Perez email 28-Oct; CIF v7).'),
    M(T, 'TS-INTAKE-026', 'H', 'Acne: photos → ID → home address → pharmacy → consents → card. UTI: ID → home address → pharmacy → consents → card (no photo step).'),
    M(T, 'TS-FUL-036', 'H', 'The consent step comes after the pharmacy step and just before the card step; the payment step summary with "Submit visit" ends the flow. SMS consent is not on this step (notification preferences).'),
    M(T, 'TS-PAY-062', 'H', `On both visit types the order is ${ORDER}, after the questionnaire is accepted; "Submit visit" on the payment step is the final submission and no card is asked for before screening passes.`),
  ] } ] },
];
};
