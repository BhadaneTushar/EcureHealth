// Extension of build-changes.js: the 38 stories not covered by the first draft
// (+ ECURA-122 Q1 approved later). Loaded by build-changes.js.
module.exports = ({ M, A, C, P, T }) => [
  // ============================================================ provider book
  { key: 'ECURA-47', book: P, qs: [
    { q: 2, items: [
      M(P, 'TS-CAT-005', 'D', 'Verify that a visit started before a price change is charged the price shown when it was started'),
      M(P, 'TS-CAT-005', 'E', 'A visit was started and submitted at $39.99; the price is then changed before the visit is approved'),
      M(P, 'TS-CAT-005', 'F', '1. Start and submit a visit\n2. Change the condition price to $44.99 and publish\n3. Approve the visit and read the charge\n4. Start a new visit for the same condition and read the price shown'),
      M(P, 'TS-CAT-005', 'H', '1. The visit started before the change is charged $39.99, the price shown when it was started\n2. The visit started after the change shows $44.99 and is charged $44.99'),
    ] },
  ] },
  { key: 'ECURA-53', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-047', 'D', 'Verify that the Super Admin publishes clinical wording edits through draft, preview and publish with no separate approval step'),
      M(P, 'TS-CAT-047', 'E', 'Signed in as Super Admin; a condition description edit is saved as a draft'),
      M(P, 'TS-CAT-047', 'F', '1. Edit clinical wording in the description and save the draft\n2. Preview the condition page\n3. Publish\n4. Open the condition page on the website\n5. As the Physician and as Staff, open the condition editor'),
      M(P, 'TS-CAT-047', 'H', '1. The draft is not shown on the website and the preview shows the edited wording\n2. Publish needs no approval step and the website shows the new wording at once\n3. No "proposed to Dr. Perez" label or approval request appears\n4. The Physician and Staff cannot edit or publish condition content'),
    ] },
    { q: 2, items: [
      M(P, 'TS-CAT-010', 'H', '1. Both attempts show "Controlled substances (DEA Schedules II–V) can\'t be added."\n2. The medication is not saved to the condition list or the medication library'),
      M(P, 'TS-RUL-022', 'H', '1. Each controlled medication shows "Controlled substances (DEA Schedules II–V) can\'t be added." and is not saved\n2. Nitrofurantoin is added'),
    ] },
  ] },
  { key: 'ECURA-56', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-011', 'D', 'Verify that the condition editor\'s Clinical photos section sets photos required on or off, the minimum count, and a label, guidance and optional sample image for each view'),
      M(P, 'TS-CAT-011', 'F', '1. Open the Clinical photos section of a new condition and read the starting text\n2. Turn on photos required\n3. Set a minimum of 2 photos with a label and guidance for each view and attach a sample image to one\n4. Save and publish'),
      M(P, 'TS-CAT-011', 'H', '1. The section starts with the condition\'s CIF v7 photo text\n2. Required, minimum count, labels, guidance and the sample image all save\n3. The patient photo step shows the 2 views with their labels, guidance and the sample image'),
      M(P, 'TS-FRM-006', 'H', '1. The photo request shows its label and instructions\n2. The condition\'s required photos (minimum count, labels, guidance) come from the condition editor\'s Clinical photos section (TS-CAT-011)'),
    ] },
    { q: 2, items: [
      M(P, 'TS-CAT-054', 'D', 'Verify that the CIF v7 recurrence values are loaded as editable flags per condition, not as hard stops'),
      M(P, 'TS-CAT-054', 'E', 'Fresh configuration; Super Admin signed in'),
      M(P, 'TS-CAT-054', 'F', '1. Open the recurrence setting of BV, yeast infection, cold sores, gout, menstrual cramps and UTI\n2. Change one value and publish\n3. Start a visit for a patient above one Yellow threshold'),
      M(P, 'TS-CAT-054', 'G', 'BV 3rd visit/12 mo → Red; yeast ≥2 previous episodes/12 mo → Red (1 → Yellow); cold sores 3rd/12 mo → Yellow; gout 2nd/12 mo → Yellow; menstrual cramps 3rd/6 mo → Yellow; UTI "3 or more UTIs" → Red (CIF v7)'),
      M(P, 'TS-CAT-054', 'H', '1. Each condition shows the CIF v7 value and flag level, and each value is editable per condition\n2. A Yellow recurrence lets the visit continue and reaches the queue with a yellow flag\n3. No recurrence value stops the visit before the questionnaire starts'),
    ] },
    { q: 3, items: [
      A(P, 'TS-CAT-054', 'TS-CAT', {
        B: 'Visit Rules', C: 'Integration',
        D: 'Verify that the recurrence count uses Ecura\'s own prior visits as the minimum and the patient\'s frequency answer on top of it',
        E: 'Yeast infection: ≥2 previous episodes in 12 months → Red; patient has 2 approved Ecura yeast visits in the past 12 months',
        F: '1. Start a yeast infection visit\n2. Answer the previous-episodes question with "None"\n3. Submit\n4. Repeat with another patient with no Ecura visits who answers "2 or more"',
        G: 'Patients: Hannah Brooks, DOB 1992-06-08, hannah.brooks@example.com (2 Ecura yeast visits); Sofia Lindqvist, DOB 1989-11-23, sofia.lindqvist@example.com (no Ecura visits)',
        H: '1. Hannah Brooks is counted at 2 episodes despite answering "None" and gets the Red recurrence outcome\n2. Sofia Lindqvist is counted at 2 from her answer and gets the same outcome\n3. Understating frequency never lowers the count below Ecura\'s own record',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-59', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-056', 'D', 'Verify that a duplicate search term on the same condition is blocked and a term shared by two conditions returns both'),
      M(P, 'TS-CAT-056', 'F', '1. Add "itching" to yeast infection\n2. Add "Itching " (other case, trailing space) to yeast infection again\n3. Add "itching" to eczema and publish\n4. Search "itching" on the website'),
      M(P, 'TS-CAT-056', 'H', '1. The second "Itching " on yeast infection shows "This term is already added." and is not saved\n2. "itching" saves on eczema as well\n3. The website search lists both yeast infection and eczema, each with its category, and the patient picks one'),
    ] },
    { q: 2, items: [
      C(['TS-CAT-056'], 'shared term returns all matching conditions with category (modified under Q1)'),
    ] },
  ] },
  { key: 'ECURA-62', book: P, qs: [
    { q: 3, items: [
      A(P, 'TS-CAT-058', 'TS-CAT', {
        B: 'Medication Library', C: 'Integration',
        D: 'Verify that a medication change applies to new visits only and a visit already started keeps the options shown when it began',
        E: 'Cephalexin 500 mg is active for UTI; a patient has started a UTI visit and reached the medication step',
        F: '1. As the Super Admin, deactivate cephalexin 500 mg and publish\n2. As the first patient, continue the started visit and submit\n3. As a second patient, start a new UTI visit\n4. As the Physician, open the first visit\'s order',
        G: 'Patients: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com (started before); Owen Price, DOB 1987-02-14, owen.price@example.com (started after); cephalexin 500 mg',
        H: '1. Clara Whitfield still sees and can choose cephalexin 500 mg, and her order is pre-filled with it\n2. Owen Price is not offered cephalexin 500 mg\n3. Submitted visits keep their medication options unchanged',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-71', book: P, qs: [
    { q: 2, items: [
      M(P, 'TS-FRM-012', 'H', '1. Each version shows its number, the user and the date and time\n2. Any published version opens read-only in full'),
      A(P, 'TS-FRM-012', 'TS-FRM', {
        B: 'Version History', C: 'Functional',
        D: 'Verify that restoring an older version copies it into a new draft that publishes as the next version without overwriting history',
        E: 'UTI questionnaire published as versions 3 and 4; a visit was submitted on version 4',
        F: '1. Open version 3 from version history and select Restore\n2. Read the draft created\n3. Publish it\n4. Open version history and the submitted visit',
        G: 'Condition: UTI; versions 3 and 4; submitted visit: Priya Nair, DOB 1990-03-14, priya.nair@example.com',
        H: '1. Restore creates a draft holding version 3\'s content; versions 3 and 4 are unchanged\n2. Publishing the draft creates version 5\n3. History lists versions 3, 4 and 5\n4. The submitted visit still shows version 4',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-83', book: P, qs: [
    { q: 1, items: [
      A(P, 'TS-RUL-010', 'TS-RUL', {
        B: 'Medication Exclusions', C: 'Functional',
        D: 'Verify that an option both hidden by one rule and greyed out by another is hidden with no reason shown',
        E: 'Birth Control: pregnancy rule hides an option; the same option is greyed out by a matching allergy',
        F: '1. Start a Birth Control visit as a patient who is pregnant and has the matching allergy on file\n2. Read the medication options',
        G: 'Patient: Leah Montgomery, DOB 1993-05-17, sex at birth Female, currently in Ohio, leah.montgomery@example.com, (614) 555-0163; pregnant: Yes; allergy on file matching the option',
        H: '1. The option is not shown at all\n2. No "Allergy on file" label or other reason is shown for it',
        I: 'P1', J: 'Partially Automatable' }),
      M(P, 'TS-CAT-061', 'D', 'Verify that each restriction type applies its rule\'s action: the medication is greyed out with a reason, or hidden with no reason'),
      M(P, 'TS-CAT-061', 'H', '1. Each medication is greyed out or hidden as its rule\'s action says\n2. A greyed-out medication shows its reason\n3. A hidden medication is not shown and no reason is given'),
    ] },
    { q: 2, items: [
      M(P, 'TS-RUL-038', 'D', 'Verify that a weight or BMI rule applies the action its CIF row sets, with no global weight ranges'),
      M(P, 'TS-RUL-038', 'E', 'Birth Control rule published: weight ≥198 lb or BMI ≥30 → hide patch (CIF v7)'),
      M(P, 'TS-RUL-038', 'F', '1. Start Birth Control visits at 197 lb (BMI 29.9), 198 lb (BMI 29.9) and 180 lb (BMI 30.0)\n2. Read the options each time\n3. Open the restriction editor and look for global weight ranges'),
      M(P, 'TS-RUL-038', 'G', 'Patient: Clara Whitfield, DOB 1995-08-21, sex at birth Female, clara.whitfield@example.com; weights 197, 198 and 180 lb'),
      M(P, 'TS-RUL-038', 'H', '1. At 197 lb with BMI 29.9 the patch is offered\n2. At 198 lb, and at BMI 30.0, the patch is hidden with no reason shown\n3. No "Under 40 kg / Over 120 kg" range is offered in the editor'),
    ] },
    { q: 3, items: [
      M(P, 'TS-RUL-040', 'H', '1. Before publish: medication available\n2. After publish: medication greyed out with reason for a new visit\n3. A visit already started before the publish keeps the options it began with'),
    ] },
  ] },
  { key: 'ECURA-86', book: P, qs: [
    { q: 2, items: [
      C(['TS-RUL-014'], 'launch-state list kept separate and never changes who can be seen'),
    ] },
    { q: 3, items: [
      M(P, 'TS-RUL-065', 'D', 'Verify that a state list leaving no allowed state cannot be published, and one allowing every state stops no one wrongly'),
      M(P, 'TS-RUL-065', 'F', '1. Restrict every state and select Publish\n2. Check the published list and an eligibility check from Ohio\n3. Allow every state and publish\n4. Repeat the eligibility check from several states'),
      M(P, 'TS-RUL-065', 'H', '1. Publishing is blocked with "At least one state must remain available." and nothing is published\n2. The published list is unchanged and the Ohio visitor still passes\n3. With every state allowed no visitor is wrongly stopped'),
    ] },
  ] },
  { key: 'ECURA-89', book: P, qs: [
    { q: 1, items: [
      A(P, 'TS-RUL-016', 'TS-RUL', {
        B: 'Rejection Library', C: 'Functional',
        D: 'Verify that a rejection library edit is used only after the Super Admin publishes it and a physician\'s per-case edit never changes the library',
        E: 'Super Admin and Physician accounts; a UTI rejection message exists',
        F: '1. As the Super Admin, edit the UTI message and save as draft\n2. As the Physician, reject a UTI visit with that reason and read the pre-fill\n3. Publish the draft\n4. Reject another UTI visit, change the pre-filled text and send\n5. Reopen the library entry',
        G: 'Patients: Grace Holloway, DOB 1984-09-02, grace.holloway@example.com; Paul Stein, DOB 1979-12-11, paul.stein@example.com',
        H: '1. The draft is not pre-filled before publish\n2. After publish the new wording is pre-filled\n3. The per-case change reaches the patient but the library entry keeps the published wording\n4. No "proposed to Dr. Perez" read-only state is shown',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 2, items: [
      A(P, 'TS-RUL-045', 'TS-RUL', {
        B: 'Rejection Library', C: 'Functional',
        D: 'Verify that no rejection message invites a free-text reply and each points the patient to portal message topics',
        E: 'Library loaded with the starting messages',
        F: '1. Search the library for "you may reply"\n2. Read the closing sentence of each message\n3. Reject a visit and read the message in the patient portal',
        G: 'Patient: Paul Stein, DOB 1979-12-11, paul.stein@example.com; condition UTI',
        H: '1. No message contains "you may reply to this message"\n2. Each message says "If you have questions, you can send me a message from your patient portal by choosing a message topic."\n3. The patient sees the same sentence and no free-text reply box',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-101', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-SET-004', 'D', 'Verify that the NPI is required, must be 10 digits and must be unique'),
      M(P, 'TS-SET-004', 'E', 'Super Admin is adding a Physician profile; another Physician already holds NPI 1234567893'),
      M(P, 'TS-SET-004', 'F', '1. Leave the NPI empty and save\n2. Enter a 9-digit value and save\n3. Enter letters and save\n4. Enter the NPI another Physician holds and save\n5. Enter a new 10-digit NPI and save'),
      M(P, 'TS-SET-004', 'G', 'NPI values: empty, 123456789, ABCDEFGHIJ, 1234567893 (in use), 1987654320'),
      M(P, 'TS-SET-004', 'H', '1. Empty, 9-digit, letters and the NPI already in use are refused and nothing is saved\n2. 1987654320 saves\n3. No document is produced with a refused value'),
    ] },
    { q: 2, items: [
      C(['TS-SET-003'], 'stored signature image placed on notes; no per-approval signature pad found in the book'),
    ] },
    { q: 3, items: [
      M(P, 'TS-SET-001', 'D', 'Verify that the physician can open their own profile from the header menu, edit name and credentials, and see the NPI read-only'),
      M(P, 'TS-SET-001', 'F', '1. Open the header menu and select Profile & licensure\n2. Read the name, credentials and NPI fields\n3. Change the name and credentials and select Save changes\n4. Try to edit the NPI\n5. Refresh the page and read the values back'),
      M(P, 'TS-SET-001', 'H', '1. Profile & licensure opens from the header menu\n2. Name and credentials are editable; the NPI is shown read-only\n3. Save changes stores the edits\n4. The saved values are still shown after a refresh'),
      M(P, 'TS-SET-002', 'D', 'Verify that prescriptions and notes issued after a profile change use the updated name and credentials with the unchanged NPI'),
      M(P, 'TS-SET-002', 'F', '1. Change credentials in Profile & licensure and save\n2. Approve a pending visit and send the prescription\n3. Open the issued work/school note and the prescription record\n4. Compare the name, credentials and NPI with the profile'),
      M(P, 'TS-SET-002', 'G', 'Credentials MD → MD, FAAFP; NPI 1234567893 (unchanged); patient Leo Martins, UTI visit'),
      M(P, 'TS-SET-002', 'H', '1. The prescription carries the updated name and credentials and NPI 1234567893\n2. The issued note carries the same\n3. No document issued after the change shows the old credentials'),
      A(P, 'TS-SET-002', 'TS-SET', {
        B: 'My Profile', C: 'Security',
        D: 'Verify that no user, including the Super Admin, can change a saved NPI on screen or by a direct request',
        E: 'Physician Dr. Nadia Okafor has NPI 1234567893 saved',
        F: '1. As the Physician, open Profile & licensure and look for an NPI edit\n2. As the Super Admin, open the Physician in Team & access and look for an NPI edit\n3. Send an NPI change request directly as each user',
        G: 'Physician: Dr. Nadia Okafor, nadia.okafor@example.com, NPI 1234567893; attempted NPI 1987654320',
        H: '1. Neither screen offers an NPI edit\n2. Both direct requests are refused by the server\n3. The NPI stays 1234567893',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-104', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-SET-005', 'G', 'Fields: practice legal name, display name, logo, address, phone, fax, support email, website, business/review hours (7am–1am ET)\nChange: practice phone (860) 555-0110 → (860) 555-0175'),
    ] },
    { q: 2, items: [
      M(P, 'TS-SET-005', 'E', 'Super Admin signed in; practice profile exists'),
      M(P, 'TS-SET-036', 'H', '1. Only the Super Admin can edit and save the practice profile\n2. The Physician and Staff cannot edit it, and their direct save requests are refused by the server\n3. The Super Admin\'s change is recorded in the audit log'),
    ] },
    { q: 3, items: [
      C(['TS-SET-035', 'TS-SET-006'], 'fax and contact details come from the practice profile on every document'),
    ] },
  ] },
  { key: 'ECURA-107', book: P, qs: [
    { q: 1, items: [
      C(['TS-SET-007', 'TS-SET-039'], 'Physician role can be invited for later; no multi-physician routing scenario to change'),
    ] },
    { q: 2, items: [
      A(P, 'TS-SET-009', 'TS-SET', {
        B: 'Team & Access', C: 'Functional',
        D: 'Verify that disabling a Physician returns their open visits to the Super Admin\'s queue automatically',
        E: 'A second Physician has 2 open visits assigned; the Super Admin is signed in',
        F: '1. As the Super Admin, disable the Physician\n2. Open the Super Admin\'s visit queue\n3. Open each of the 2 visits',
        G: 'Physician: Dr. Lucas Bennett, lucas.bennett@example.com; patients Maya Thornton, DOB 1991-04-12, maya.thornton@example.com and Jordan Ellis, DOB 1994-03-30, jordan.ellis@example.com',
        H: '1. Both visits are in the Super Admin\'s queue with no manual step\n2. Their answers and history are unchanged\n3. The Super Admin can decide them; no physician-to-physician transfer is offered',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [
      M(P, 'TS-SET-041', 'H', '1. The options are Physician and Staff; there is no Nurse Practitioner or PA role\n2. Super Admin is not offered as an invite role; the practice has one Super Admin'),
    ] },
  ] },
  { key: 'ECURA-113', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-MSG-028', 'H', '1. {reopen_time} shows the next opening (7am ET)\n2. {review_hours} shows "7am to 1am ET"\n3. {review_eta} is the 7:00am ET opening plus 2 hours, shown in the patient\'s local time ("by about 9:00am" for a patient in ET)'),
      A(P, 'TS-MSG-028', 'TS-MSG', {
        B: 'Automatic Messages', C: 'Functional',
        D: 'Verify that inside review hours {review_eta} is the submission time plus 2 hours, shown in the patient\'s local time and not based on queue position',
        E: 'Review hours 7am–1am ET; 5 visits already waiting in the queue',
        F: '1. Submit a visit at 2:15pm ET as a patient in Ohio\n2. Submit a visit at 2:15pm ET as a patient in California\n3. Read {review_eta} in each confirmation',
        G: 'Patients: Ethan Cole, DOB 1990-01-22, currently in Ohio, ethan.cole@example.com; Mia Laurent, DOB 1996-07-09, currently in California, mia.laurent@example.com',
        H: '1. The Ohio patient sees about 4:15pm\n2. The California patient sees about 1:15pm (her local time)\n3. The 5 waiting visits do not change either time',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 2, items: [
      M(P, 'TS-SET-045', 'H', '1. 6:59am gets the after-hours confirmation (A2)\n2. 7:00am and 12:59am get the in-hours confirmation\n3. 1:00am gets the after-hours confirmation (A2)\n4. 7:00am is inside review hours and 1:00am is outside'),
    ] },
  ] },
  { key: 'ECURA-119', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-SET-024', 'H', '1. The prescription is not transmitted into an unlicensed state\n2. The physician is told why\n3. An expired licence is treated the same as a removed one'),
      A(P, 'TS-SET-024', 'TS-SET', {
        B: 'Licences', C: 'Integration',
        D: 'Verify that from the day after a licence expires the state counts as unlicensed for new visits and prescription transmission',
        E: 'Michigan licence expires 2026-12-10; a Michigan visit was submitted on 2026-12-09; test clock can be set',
        F: '1. Set the clock to 2026-12-10 and start a Michigan visit\n2. Set the clock to 2026-12-11 and start a Michigan visit\n3. Open the visit submitted on 2026-12-09 and try to approve and transmit',
        G: 'Patients: Felix Andersen, DOB 1985-10-03, currently in Michigan, felix.andersen@example.com (submitted); Nora Lindgren, DOB 1993-02-27, currently in Michigan, nora.lindgren@example.com (new)',
        H: '1. On 2026-12-10 the new visit passes the state check\n2. On 2026-12-11 the new visit gets the state hard stop\n3. The submitted visit stays in the queue with a licence-expired banner and its prescription is not transmitted',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 2, items: [
      M(P, 'TS-SET-022', 'G', 'Licences: Ohio expires in 60 days; Michigan expires in 61 days; Texas expires in 400 days'),
      M(P, 'TS-SET-022', 'H', '1. The Ohio licence (60 days) shows an expiring badge with its days left\n2. Michigan (61 days) and Texas show no badge\n3. The expiring count is 1'),
      A(P, 'TS-SET-022', 'TS-SET', {
        B: 'Licences', C: 'Functional',
        D: 'Verify that the Super Admin gets licence expiry reminders 60, 30 and 7 days before expiry',
        E: 'Physician licence for Ohio expires 2027-03-01; test clock can be set',
        F: '1. Set the clock to 61, 60, 30, 29, 7 and 6 days before expiry\n2. Check the Super Admin\'s alerts each time',
        G: 'Physician: Dr. Nadia Okafor, nadia.okafor@example.com; Ohio licence 35.123456, expires 2027-03-01',
        H: '1. A reminder arrives at 60, 30 and 7 days before expiry\n2. No reminder at 61, 29 or 6 days\n3. Each reminder names the physician, state and expiry date',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [
      M(P, 'TS-SET-021', 'D', 'Verify that the Super Admin can add a licence with state, licence number, status and expiry date for any physician, and edit, renew or remove it'),
      M(P, 'TS-SET-021', 'E', 'Super Admin signed in; Physician Dr. Nadia Okafor exists'),
      A(P, 'TS-SET-021', 'TS-SET', {
        B: 'Licences', C: 'Security',
        D: 'Verify that a physician can view their own licences and cannot add, edit or remove them',
        E: 'Physician Dr. Nadia Okafor has Ohio and Texas licences',
        F: '1. As the Physician, open Profile & licensure\n2. Look for add, edit, renew and remove actions\n3. Send an edit request directly',
        G: 'Physician: Dr. Nadia Okafor, nadia.okafor@example.com; licences Ohio and Texas',
        H: '1. Both licences are shown with state, number, status and expiry\n2. No add, edit, renew or remove action is offered\n3. The direct request is refused by the server',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-122', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-SET-025', 'H', '1. Clarification reply window 72 hours with reminders at 24 and 48 hours\n2. Message window 7 days\n3. Unreviewed-visit expiry shows its configured value (value from Dr. Perez)\n4. Session timeouts (physician 4 h, patient 2 h) and the lockout (5 tries, 15 min) are not offered as settings'),
      M(P, 'TS-SET-062', 'D', 'Verify that session timeouts and the sign-in lockout are fixed and cannot be changed in limits and timers'),
      M(P, 'TS-SET-062', 'F', '1. Look for session timeout and lockout settings in limits and timers\n2. Send a change request for the physician session timeout directly\n3. Leave a physician session and a patient session idle to their limits'),
      M(P, 'TS-SET-062', 'G', 'Physician: Dr. Nadia Okafor, nadia.okafor@example.com; patient Maya Thornton, maya.thornton@example.com; attempted timeout 8 hours'),
      M(P, 'TS-SET-062', 'H', '1. No session timeout or lockout setting is shown\n2. The direct request is refused by the server\n3. The physician session still ends at 4 hours and the patient session at 2 hours'),
    ] },
    { q: 2, items: [
      M(P, 'TS-SET-026', 'F', '1. Request clarification on a first visit\n2. Change the clarification close period from 72 to 48 hours and save\n3. Request clarification on a new visit\n4. Advance past 48 hours, then past 72 hours\n5. Restore 72 hours'),
      M(P, 'TS-SET-026', 'G', 'Patients: Lena Fischer, DOB 1988-04-19, lena.fischer@example.com (requested before the change); Iris Navarro, DOB 1992-10-05, iris.navarro@example.com (requested after)'),
      M(P, 'TS-SET-026', 'H', '1. Iris Navarro\'s clarification closes at 48 hours\n2. Lena Fischer\'s clarification, sent before the change, still closes at 72 hours\n3. No release was needed'),
    ] },
    { q: 3, items: [
      M(P, 'TS-SET-028', 'H', '1. Only the Super Admin can change limits and timers\n2. The Physician and Staff cannot, and the direct request from Staff is refused by the server'),
      M(P, 'TS-SET-061', 'H', '1. An entry exists under Configuration\n2. It names the user and the time\n3. It shows the old and new value'),
    ] },
  ] },
];
