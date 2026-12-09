// Batch 6 (2026-12-03): story items for the 44 stories in
// outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/pending2-work.json (newly approved answers).
// Used by build-changes-6.js. Answers marked open:true get no items (listed as open in the preview).
// Answers already reflected in the live text are listed with C(); old text comes from live-snapshot.json.
module.exports = ({ M, A, C, P, T }) => {
const PHYS = 'Role: Physician (project-context Test Credentials)';
const SA = 'Role: Super Admin (project-context Test Credentials)';
const STAFF = 'Role: Staff (project-context Test Credentials)';
const PRIYA_N = 'Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio';
const ELENA = 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187';
const PAY_FAILED = '"Payment failed. The prescription was not sent. The patient has been asked to update their card."';
const CLOSED_MSG = '"This visit has closed. Please start a new visit."';
const CHARGE_BTN = '"Charge updated card & send prescription"';

return [
  // ================================================================== Staff patient details
  { key: 'ECURA-116', qs: [
    { q: 1, items: [
      M(P, 'TS-SET-018', 'D', "Verify that Staff can edit a patient's mobile number and home address, the saved changes show on the patient record and the patient is emailed about the change"),
      M(P, 'TS-SET-018', 'F', '1. Open the patient record as Staff\n2. Change the mobile number and the home address and save\n3. Refresh and read both back\n4. Open the patient mailbox'),
      M(P, 'TS-SET-018', 'G', 'Patient: Theo Hartman, theo.hartman@example.com; mobile (216) 555-0131 → (216) 555-0188; home address 410 Euclid Ave, Cleveland, OH 44114 → 92 Lorain Rd, Cleveland, OH 44102'),
      M(P, 'TS-SET-018', 'H', '1. Both changes are saved\n2. The patient record shows the new values after a refresh\n3. The patient receives the email "Your contact details were updated by Ecura Health. If you did not ask for this, contact support."'),
      A(P, 'TS-SET-018', 'TS-SET', {
        B: 'Patient Details', C: 'Security',
        D: "Verify that Staff cannot change a patient's email, name, date of birth or sex at birth, on screen or by direct request",
        E: 'Staff signed in; patient record exists',
        F: "1. Open the patient record as Staff\n2. Try to edit the email, name, date of birth and sex at birth\n3. Send save requests for the email and the date of birth directly with the Staff session\n4. Read the record and the email the patient signs in with",
        G: `${STAFF}\nPatient: Theo Hartman, theo.hartman@example.com, DOB 1987-06-02, sex at birth Male; attempted email theo.h.new@example.com`,
        H: '1. Email, name, date of birth and sex at birth are shown read-only to Staff\n2. Both direct requests are refused by the server\n3. The record and the sign-in email are unchanged; identity changes go only through Ecura support with ID verification',
        I: 'P1', J: 'Automatable' }),
    ] },
    { q: 2, items: [ C(['provider new TS-SET scenario under Q1'], 'Staff cannot change the email, so the sign-in email never changes through Staff') ] },
    { q: 3, items: [ C(['provider TS-SET-018 (updated under Q1)'], 'contact-details email checked in step 4') ] },
    { q: 4, items: [
      M(P, 'TS-SET-053', 'F', '1. Open the visit as Staff\n2. Select Change pharmacy and read the search results\n3. Type another ZIP and search again\n4. Choose a pharmacy, save and read the visit back'),
      M(P, 'TS-SET-053', 'G', 'Patient: Theo Hartman, home ZIP 44114; Riverside Pharmacy → Lakeview Pharmacy (Cleveland OH); second search ZIP 44102'),
      M(P, 'TS-SET-053', 'H', '1. The search uses the same ScriptSure pharmacy directory as the patient: pharmacies within 10 miles, nearest first, and any typed ZIP can be searched\n2. The new pharmacy is saved on the visit\n3. The prescription, when sent, goes to the new pharmacy'),
    ] },
  ] },

  // ================================================================== queue
  { key: 'ECURA-341', qs: [
    { q: 1, items: [
      M(P, 'TS-QUE-001', 'G', 'Queue: at least four pending visits submitted at different times; the newest one has a yellow flag'),
      M(P, 'TS-QUE-001', 'H', '1. Every pending case is listed\n2. The oldest submission appears first\n3. A newly submitted visit joins the bottom of the list\n4. No case is skipped or hidden\n5. The yellow-flagged visit keeps its submission-time position, highlighted, and is not pinned to the top; it moves only when the queue is sorted by Flags'),
    ] },
    { q: 2, items: [
      M(P, 'TS-QUE-002', 'E', 'One visit of each type pending, plus an acute visit with an added work note'),
      M(P, 'TS-QUE-002', 'G', 'Visits: sinusitis (acute), lisinopril refill, standalone work note, UTI (acute) with an added work note'),
      M(P, 'TS-QUE-002', 'H', '1. Rows show Acute, Refill and Work note\n2. The standalone work-note visit shows Work note\n3. The UTI visit shows Acute with a "+ Note" chip; visits without an added note show no chip'),
    ] },
    { q: 3, items: [
      A(P, 'TS-QUE-030', 'TS-QUE', {
        B: 'Pending Queue', C: 'Functional',
        D: 'Verify that the queue can be filtered by condition category and by flag (Yellow / None), and that there is no status filter',
        E: 'Pending visits in two condition categories, some yellow-flagged',
        F: '1. Open Pending review\n2. Filter by the condition category of UTI\n3. Filter by flag Yellow, then None\n4. Combine both filters, then clear them\n5. Look for a status filter',
        G: 'Pending: Nora Whitfield, UTI (yellow flag); Owen Castillo, UTI (no flag); Grace Huang, acne (yellow flag); Marcus Bell, sinusitis (no flag); UTI and acne in different condition categories',
        H: '1. The category filter shows only visits of that category\n2. Yellow shows only yellow-flagged visits; None shows only unflagged visits\n3. Combined filters narrow together; clearing restores the full list oldest first\n4. No status filter is offered; status is covered by the tabs',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-344', qs: [
    { q: 1, items: [
      M(P, 'TS-QUE-006', 'F', "1. Open the patients list\n2. Search by part of the last name typed in lower case\n3. Search by the full date of birth in MM/DD/YYYY\n4. Search by part of the email\n5. Search by the phone typed with spaces and dashes\n6. Search by a partial date of birth and by the date in another format"),
      M(P, 'TS-QUE-006', 'H', '1. Name, email and phone match on any part, case-insensitive: "ragh", "raghavan01@yop" and "415-555 0101" each find the patient\n2. The full date of birth 03/14/1990 finds the patient\n3. A partial date of birth (03/14) or another format (1990-03-14) does not match; date of birth must be a full MM/DD/YYYY date\n4. The right patient is returned every time'),
    ] },
    { q: 2, items: [
      M(P, 'TS-QUE-008', 'F', '1. Open Patients\n2. Select the patient\n3. Open the Visit History tab and select the 2026-09-02 visit'),
      M(P, 'TS-QUE-008', 'H', "1. The 2026-10-20 case opens\n2. Selecting the 2026-09-02 row in Visit History opens that visit's case read-only, with no decision or edit action"),
    ] },
  ] },
  { key: 'ECURA-348', qs: [
    { q: 1, items: [
      M(P, 'TS-QUE-037', 'H', '1. Pending review → Completed on approval\n2. Pending review → Declined on decline; → Referral issued on referral\n3. Pending review → Awaiting clarification on request; an answered request shows "Clarification received"\n4. Awaiting clarification → closed "Closed – No Patient Response" on expiry, listed in the Completed tab with that outcome label'),
    ] },
    { q: 3, items: [
      M(P, 'TS-QUE-018', 'F', '1. Open the Refunds tab\n2. Read the row\n3. Select each filter in turn'),
      M(P, 'TS-QUE-018', 'G', 'Refund requests: Owen Castillo, $39.99, reason "Duplicate charge" (requested); Nora Whitfield, $39.99 (refunded); Marcus Bell, $39.99 (declined)'),
      M(P, 'TS-QUE-018', 'H', '1. The row shows every listed field\n2. The Super Admin sees the tab and can approve or decline; Staff can view refund requests but not decide them; a Physician who is not Super Admin has no Refunds tab\n3. The filters are Requested, Refunded, Declined and All; each shows only requests in that state and All shows every request'),
    ] },
    { q: 4, items: [
      M(P, 'TS-VIS-099', 'B', 'Follow-up Flag'),
      M(P, 'TS-VIS-099', 'D', 'Verify that there is no Escalate action at launch and that a "Follow up" flag shows as a chip on the visit in whichever tab it sits, without deciding or charging it'),
      M(P, 'TS-VIS-099', 'F', '1. Read the decision actions on the case\n2. Set the Follow up flag on the visit\n3. Read the visit row in Pending review\n4. Reject the visit and read its row in Declined\n5. Check the payment state'),
      M(P, 'TS-VIS-099', 'G', 'Visit: Urinary tract infection (UTI), first visit'),
      M(P, 'TS-VIS-099', 'H', '1. No Escalate action is offered (routing to a covering physician is deferred with multi-physician routing)\n2. The visit shows a "Follow up" chip in Pending review\n3. Setting the flag does not approve, reject, refer or charge the visit\n4. After the rejection the chip still shows on the visit in Declined'),
      M(P, 'TS-VIS-015', 'G', 'Buttons: Approve & Prescribe, Edit Rx, Request Clarification, Refer — In-Person, Reject Visit (no Escalate action at launch)'),
      M(P, 'TS-AUD-002', 'D', 'Verify that every clinical decision type is recorded: approve, reject, refer, request clarification and chart signed'),
      M(P, 'TS-AUD-002', 'F', '1. Approve one visit, reject one, refer one, request clarification on one, sign a chart\n2. Open the audit log filtered to Case actions\n3. Find each entry'),
      M(P, 'TS-AUD-002', 'G', 'Five pending visits (synthetic patients)'),
    ] },
  ] },
  { key: 'ECURA-351', qs: [ { q: 1, items: [
    M(P, 'TS-QUE-019', 'H', '1. All three places show the same status\n2. After the request all three show "Clarification requested" without reload\n3. Statuses used are Pending review, Awaiting clarification, Payment failed, Approved, Declined, Referred, Closed – No Patient Response and Expired; "In review" and "Escalated" never appear'),
  ] } ] },
  { key: 'ECURA-353', qs: [
    { q: 1, items: [
      M(P, 'TS-QUE-024', 'H', `1. The confirmation reads ${PAY_FAILED}\n2. No prescription is transmitted\n3. The patient is alerted to update their payment method`),
      M(P, 'TS-VIS-004', 'H', `1. The result reads ${PAY_FAILED}\n2. The visit stays in Pending review with a "Payment failed" badge`),
      C(['provider TS-ERX-016 (updated under ECURA-409 Q1)'], 'transmission-failure message as re-approved: "…Resend it, change the pharmacy or cancel."'),
    ] },
    { q: 3, items: [
      M(P, 'TS-QUE-022', 'F', '1. Decide the first visit\n2. Choose Next case\n3. Decide it and choose Back to queue\n4. Sort Pending review by Flags, decide a visit and choose Next case'),
      M(P, 'TS-QUE-022', 'G', '3 pending visits submitted at different times, one yellow-flagged'),
      M(P, 'TS-QUE-022', 'H', '1. Next case opens another visit without showing the queue\n2. Back to queue returns to the Visit queue\n3. Next case opens the next row in the current tab and sort: by default the next oldest pending visit; sorted by Flags, the next row in that order'),
    ] },
  ] },

  // ================================================================== chart review
  { key: 'ECURA-357', qs: [ { q: 1, items: [
    M(P, 'TS-CHT-033', 'H', '1. Header shows "Emergency reported" with 09:15\n2. The header shows the submission date and time; time in queue is not shown in the header (it stays on the queue row)'),
  ] } ] },
  { key: 'ECURA-360', qs: [
    { q: 1, items: [
      M(P, 'TS-CHT-004', 'F', '1. Open Patients and select the patient\n2. Open the Visit History tab (the facesheet)\n3. Read the overview'),
    ] },
    { q: 2, items: [
      M(P, 'TS-CHT-005', 'H', '1. Both visits are listed\n2. Amoxicillin is listed as prescribed via Ecura\n3. Each message shows date, type, subject and resolution\n4. Each visit shows its payment status; signed in as the Super Admin, the amounts, receipts and refunds are also shown'),
      A(P, 'TS-CHT-005', 'TS-CHT', {
        B: 'Facesheet', C: 'Security',
        D: 'Verify that on the facesheet a Physician who is not Super Admin sees each visit\'s payment status but no amounts, receipts or refunds, while Staff see them',
        E: 'Patient with a charged visit and a refunded visit; Physician (not Super Admin) and Staff accounts',
        F: "1. As the Physician, open the patient's Visit History tab and read the payments\n2. Request the payment details directly with the Physician session\n3. Repeat step 1 as Staff",
        G: `${PHYS}\n${STAFF}\nOwen Castillo: sinusitis 2026-09-02 charged $39.99; acne 2026-10-20 charged $39.99 and refunded`,
        H: '1. The Physician sees each visit\'s payment status with no amount, receipt or refund detail\n2. The direct request returns no amounts to the Physician\n3. Staff see the status, the $39.99 amounts, the receipts and the refund',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-369', qs: [ { q: 2, items: [
    M(P, 'TS-CHT-012', 'F', '1. Open the Visit History tab\n2. Read the count and each visit\n3. Select an earlier visit'),
    M(P, 'TS-CHT-012', 'H', '1. Total count shows 3\n2. Each visit shows date, condition, prescription issued, outcome and notes\n3. The open visit is marked "Current visit"\n4. Selecting an earlier visit opens that visit read-only, with no decision or edit action'),
  ] } ] },
  { key: 'ECURA-375', qs: [
    { q: 1, items: [
      M(P, 'TS-CHT-018', 'H', '1. All 3 clinical photos show with their labels\n2. The ID document and selfie are shown'),
      A(P, 'TS-CHT-018', 'TS-CHT', {
        B: 'Uploaded Files', C: 'Functional',
        D: 'Verify that refill proof-of-use label photos show in the Photos tab in a "Refill proof" group above the clinical photos',
        E: 'A refill visit with a bottle label photo and a clinical photo',
        F: '1. Open the refill case\n2. Open the Photos tab\n3. Read the groups and their order\n4. Zoom the label photo',
        G: 'Patient: Marcus Bell, lisinopril 10 mg refill; one bottle label photo and one clinical photo',
        H: '1. The label photo is in a group titled "Refill proof"\n2. The group sits above the clinical photos\n3. The label text can be read at full zoom',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 2, items: [
      M(T, 'TS-IDV-007', 'D', "ID upload accepts a driver's licence, state ID or passport as JPG, PNG or HEIC, refuses PDF, and enforces the 10 MB size boundary"),
      M(T, 'TS-IDV-007', 'F', "1. Upload a driver's licence JPG, a state ID PNG and a HEIC phone photo of a passport\n2. Try a passport PDF\n3. Upload images of 9.9 MB, 10.0 MB and 10.1 MB"),
      M(T, 'TS-IDV-007', 'G', "Synthetic driver's licence (JPG), state ID (PNG), passport photo page (HEIC phone photo and PDF); images of the listed sizes"),
      M(T, 'TS-IDV-007', 'H', 'JPG, PNG and HEIC are accepted for each ID type; the PDF is refused (Phase 1 accepts images only); 9.9 and 10.0 MB accepted; 10.1 MB refused.'),
      M(T, 'TS-IDV-020', 'H', 'Each unsupported file, including the PDF, is refused and the allowed types (JPG, PNG, HEIC) are named on screen. Only the supported file is accepted, so nothing unreadable reaches the Physician in place of an ID.'),
    ] },
  ] },
  { key: 'ECURA-378', qs: [
    { q: 1, items: [
      M(P, 'TS-CHT-022', 'E', 'Two pending visits: one with no flags and one with a yellow flag'),
      M(P, 'TS-CHT-022', 'F', '1. Open each pending case\n2. Note what appears at the top\n3. Switch through every tab of the case'),
      M(P, 'TS-CHT-022', 'G', 'Visits: Nora Whitfield, UTI, no flags; Owen Castillo, acne, one yellow flag'),
      M(P, 'TS-CHT-022', 'H', '1. The Physician Brief is shown on both cases, with and without flags\n2. It is pinned above all tabs and stays visible on every tab of the case\n3. It is clearly labelled'),
    ] },
    { q: 2, items: [ C(['provider TS-CHT-022 (updated under Q1)'], 'brief pinned above all tabs') ] },
    { q: 3, items: [
      M(P, 'TS-CHT-044', 'H', '1. A "Rules cannot assess" row is shown with the text published for the condition in the condition editor'),
      A(P, 'TS-CAT-009', 'TS-CAT', {
        B: 'Condition Editor', C: 'Functional',
        D: 'Verify that the Super Admin edits a condition\'s "Rules cannot assess" text in the condition editor, pre-filled with the standard text, and the published text shows on the Physician Brief',
        E: 'Super Admin signed in; Sinusitis condition published',
        F: '1. Open the Sinusitis condition editor and read the "Rules cannot assess" field\n2. Add a line and save as draft\n3. As the Physician, open a new sinusitis case and read the brief\n4. Publish the condition and open another new sinusitis case',
        G: `${SA}\nAdded line: "Duration of nasal congestion beyond 10 days"`,
        H: '1. The field is pre-filled with the standard text: recurrence patterns, clinical gestalt, anything the structured intake cannot capture\n2. The draft line is not shown on the brief\n3. After publishing, the brief shows the published text including the added line',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-379', qs: [ { q: 2, items: [
    A(P, 'TS-CHT-027', 'TS-CHT', {
      B: 'Consents', C: 'Functional',
      D: 'Verify that Approve is disabled with "Required consent missing: [name]" on a visit that lacks a required consent',
      E: 'A pending visit seeded without one required consent (a patient cannot normally submit without all required consents)',
      F: '1. Open the case and tick the acknowledgment\n2. Read the Approve button and the message\n3. Send an approve request directly',
      G: 'Visit: Caleb Ferris, DOB 1985-01-30, sinusitis; Telemedicine consent missing (seeded)',
      H: '1. Approve is disabled with "Required consent missing: Telemedicine consent"\n2. The direct approve request is refused; no charge or prescription results',
      I: 'P1', J: 'Partially Automatable' }),
  ] } ] },

  // ================================================================== visit actions
  { key: 'ECURA-381', qs: [
    { q: 1, items: [
      M(P, 'TS-QUE-044', 'D', 'Verify that Completed rows show decision time, outcome and prescription status, and a visit whose card was declined stays in Pending review with a "Payment failed" badge'),
      M(P, 'TS-QUE-044', 'F', '1. Open Completed and read visit A\n2. Look for visit B in Completed\n3. Open Pending review and read visit B'),
      M(P, 'TS-QUE-044', 'H', '1. Visit A shows decision time, outcome and "$39.99 charged" / "Received by pharmacy"\n2. Visit B is not in Completed\n3. Visit B is in Pending review with a "Payment failed" badge'),
      C(['provider TS-VIS-004 (updated under ECURA-353 Q1)'], 'Pending review with a "Payment failed" badge'),
    ] },
    { q: 2, items: [
      M(P, 'TS-PAY-015', 'H', '1. Nothing is sent to the pharmacy\n2. The patient is alerted again to update the payment method\n3. The visit stays open for 72 hours from the failed charge, then closes as "Closed – Payment not completed" at $0 and the patient is told'),
      M(T, 'TS-PAY-048', 'E', 'Approval charge failed and the patient does not update the card'),
      M(T, 'TS-PAY-048', 'F', '1. Leave the visit unresolved\n2. Check the visit at 71:59 and at 72:00 after the failed charge\n3. Check the patient notifications and Payments'),
      M(T, 'TS-PAY-048', 'H', 'At 71:59 the visit is still open waiting for a card update; at 72:00 it closes as "Closed – Payment not completed" with $0 charged and no prescription sent, and the patient is told.'),
    ] },
    { q: 3, items: [
      M(T, 'TS-PAY-064', 'D', 'A declined charge at approval is not retried automatically; the charge runs again only when the physician re-runs it'),
      M(T, 'TS-PAY-064', 'F', '1. Approve a visit whose saved card will decline\n2. Watch the payment attempts recorded over the next 2 hours\n3. Read the patient alert\n4. Update the card as the patient and check whether a charge runs before the physician acts'),
      M(T, 'TS-PAY-064', 'H', 'Exactly one charge attempt is recorded and no automatic retry runs; the patient is asked to update the card straight away; updating the card takes no charge until the physician re-runs it.'),
      M(T, 'TS-PAY-041', 'H', 'Alert explains the prescription was not sent due to payment failure and asks to update the payment method; it is sent straight after the single failed attempt, with no automatic retry first.'),
      M(T, 'TS-PAY-043', 'H', 'The payment modal opens on the decline, lists the saved cards by brand, last 4 and expiry with the failed card marked as failed, offers Add card, and Proceed payment stays disabled until a card is chosen; choosing a card updates the payment method on the visit but takes no charge — the charge runs again only when the physician re-runs it.'),
      M(T, 'TS-PAY-045', 'D', `Recovery path B: patient updates the card in the portal; no charge is taken until the physician runs ${CHARGE_BTN}`),
      M(T, 'TS-PAY-045', 'F', `1. Patient changes the payment method in the portal\n2. Check the processor for charges\n3. Physician opens the visit, sees "Card details updated" and runs ${CHARGE_BTN}\n4. Check Prescriptions`),
      M(T, 'TS-PAY-045', 'H', 'Updating the card takes no charge; the physician sees the card was updated; the charge runs once when the physician runs it and the prescription is then sent and shown in the portal.'),
      M(T, 'TS-PAY-047', 'D', 'Patient changes the card again while the physician runs the charge — charged once on one card'),
      M(T, 'TS-PAY-047', 'F', `1. Patient starts changing the card in the portal\n2. At the same moment the physician runs ${CHARGE_BTN}\n3. Check Payments and processor charges`),
      M(P, 'TS-VIS-059', 'D', 'Verify that when the patient updates the card in the patient portal no charge runs until the physician runs it, then the prescription is sent'),
      M(P, 'TS-VIS-059', 'F', `1. Have the card decline at approval\n2. Have the patient change the payment method in the Patient Portal\n3. Check the payment processor sandbox for charges\n4. Sign in as the physician, read the case and run ${CHARGE_BTN}`),
      M(P, 'TS-VIS-059', 'H', '1. Updating the card takes no charge and no automatic retry runs\n2. The case shows "Card details updated"\n3. The charge runs once when the physician runs it, the prescription is sent and the visit completes as a normal approval'),
      M(P, 'TS-PAY-029', 'D', 'Verify that a card updated in the patient portal is not charged until the physician runs the charge'),
      M(P, 'TS-PAY-029', 'F', '1. As the patient, update the card in the patient portal\n2. Check the processor sandbox\n3. As the physician, open the visit'),
      M(P, 'TS-PAY-029', 'H', `1. No charge is taken when the patient updates the card\n2. The visit shows "Card details updated" with the card\n3. The prescription is sent only after the physician runs ${CHARGE_BTN}`),
    ] },
    { q: 4, items: [
      M(P, 'TS-VIS-006', 'F', '1. Review the case, save the chart note and set the prescription and pharmacy\n2. Approve and have the card decline\n3. Leave the case and reopen it\n4. Check the intake, chart note, prescription and pharmacy\n5. Read the queue tab and the acknowledgment'),
      M(P, 'TS-VIS-006', 'H', '1. The visit is not closed and stays available to the physician\n2. The intake, chart note, selected prescription and pharmacy are still there\n3. The visit is in Pending review with a "Payment failed" badge\n4. The acknowledgment is unticked on return and must be ticked again before the payment is re-run'),
    ] },
    { q: 5, items: [
      M(P, 'TS-VIS-007', 'F', `1. Have the card decline at approval\n2. Have the patient add a working card in the Patient Portal\n3. Sign in as the physician and open the case\n4. Tick the acknowledgment again and select ${CHARGE_BTN}`),
      M(P, 'TS-VIS-007', 'H', `1. The case shows that card details were updated (badge "Card details updated" with the card and amount)\n2. ${CHARGE_BTN} is shown on the case once the patient has updated the card, and not before\n3. The charge is the price shown when the visit started ($39.99); once it succeeds the prescription is sent and the visit completes as a normal approval`),
      M(P, 'TS-PAY-014', 'F', `1. Open the visit\n2. Tick the acknowledgment and select ${CHARGE_BTN}\n3. Read the payment and transmission status\n4. Open the patient portal`),
      M(P, 'TS-PAY-030', 'F', `1. Click ${CHARGE_BTN} twice quickly\n2. Check the payment processor sandbox`),
      M(T, 'TS-PAY-044', 'H', `Payment succeeds on the new card; prescription is sent and shown in the portal. The physician sees "Card details updated" on the case and runs the charge with ${CHARGE_BTN}.`),
    ] },
  ] },
  { key: 'ECURA-382', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-061', 'D', 'Verify that a rejection cannot be confirmed with no reason selected'),
      M(P, 'TS-VIS-061', 'F', '1. Select Reject Visit\n2. Select no reason\n3. Try to confirm the rejection\n4. Select one reason and confirm'),
      M(P, 'TS-VIS-061', 'H', '1. The rejection cannot be confirmed while no reason is selected and nothing is recorded\n2. With one reason selected the rejection completes'),
    ] },
    { q: 3, items: [
      M(P, 'TS-VIS-008', 'D', "Verify that Reject Visit lists the condition's own Rejection Response Library reasons, not a generic list, and allows one or several to be selected"),
      M(P, 'TS-VIS-008', 'E', 'A pending UTI visit is open with the acknowledgment ticked'),
      M(P, 'TS-VIS-008', 'G', 'Condition: UTI; reasons taken from the UTI entries of the Rejection Response Library'),
      M(P, 'TS-VIS-008', 'H', '1. The dialog lists the UTI reasons from the Rejection Response Library, not the generic ten-reason list\n2. One reason can be selected\n3. More than one reason can be selected'),
      M(P, 'TS-VIS-009', 'F', '1. Open the case and select Reject Visit\n2. Choose two reasons, one after the other\n3. Read the pre-filled message and compare it with the library entry of the first reason\n4. Edit the wording and release'),
      M(P, 'TS-VIS-009', 'G', 'Condition: UTI; two reasons from the UTI Rejection Response Library, selected in order'),
      M(P, 'TS-VIS-009', 'H', '1. The message is pre-filled from the library for that condition and the first reason selected\n2. The physician can edit it before release, in an editable field inside the Reject dialog\n3. The patient receives the edited wording\n4. The second reason is recorded on the visit but adds no text to the message'),
    ] },
  ] },
  { key: 'ECURA-383', qs: [ { q: 4, items: [
    A(P, 'TS-VIS-014', 'TS-VIS', {
      B: 'Refer to In-Person', C: 'Functional',
      D: 'Verify that a physician referral produces the In-Person Care Recommendation PDF showing the level chosen, and the physician can open it read-only from the case',
      E: 'A pending visit about to be referred by the physician',
      F: '1. Refer the visit at Urgent Care\n2. Sign in as the patient and download the In-Person Care Recommendation PDF\n3. As the physician, open the PDF from the case\n4. Look for any edit control',
      G: 'Patient: Lucas Moreno, DOB 1989-10-04, lucas.moreno@example.com; sinusitis; level Urgent Care',
      H: '1. The patient\'s PDF is the standardized In-Person Care Recommendation with level of care Urgent Care\n2. The physician opens the same PDF from the case\n3. The PDF is read-only for the physician',
      I: 'P1', J: 'Partially Automatable' }),
  ] } ] },
  { key: 'ECURA-385', qs: [ { q: 3, items: [
    A(P, 'TS-VIS-074', 'TS-VIS', {
      B: 'Chart Note', C: 'Functional',
      D: 'Verify that sending a clarification request saves the chart note as a draft that stays editable, and the note locks only at the final decision',
      E: 'A pending visit with an edited chart note; acknowledgment ticked',
      F: '1. Edit the chart note\n2. Send a clarification request\n3. Reopen the case and edit the note again\n4. After the patient replies, approve the visit\n5. Try to edit the note',
      G: 'Visit: Nora Whitfield, UTI; note edit "Awaiting symptom duration"; question "How many days have you had symptoms?"',
      H: '1. The note is saved as a draft when the request is sent; it is not signed or locked\n2. The note can still be edited while the visit awaits clarification\n3. At approval the note is signed and locked ("Signed and locked · addenda only") and can no longer be edited',
      I: 'P1', J: 'Automatable' }),
  ] } ] },
  { key: 'ECURA-386', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-021', 'F', '1. Open the signed note\n2. Select the add-addendum option\n3. Type the addendum and save\n4. Reopen the note and look for edit or delete on the addendum\n5. Add a second addendum correcting the first'),
      M(P, 'TS-VIS-021', 'G', 'Addendum 1: "Patient called to confirm pharmacy pickup"; addendum 2: "Correction to addendum 1: pickup confirmed at Riverside Pharmacy"'),
      M(P, 'TS-VIS-021', 'H', "1. An add-addendum option is offered on the signed note\n2. The addendum is added below the original note with the author, date and time, signed with the physician's stored signature image\n3. The original signed note is unchanged\n4. A saved addendum offers no edit or delete; the mistake is fixed by the second addendum and both are kept in order"),
    ] },
    { q: 2, items: [ C(['provider TS-VIS-021 (updated under Q1)'], 'addenda append-only; correction by another addendum') ] },
    { q: 3, items: [
      A(P, 'TS-VIS-079', 'TS-VIS', {
        B: 'Addendum', C: 'Functional',
        D: 'Verify that an addendum accepts up to 2,000 characters',
        E: 'A signed and locked chart note exists',
        F: '1. Enter an addendum of 1,999 characters and save\n2. Enter one of 2,000 characters and save\n3. Try to enter or paste 2,001 characters',
        G: 'Generated addendum text of 1,999, 2,000 and 2,001 characters',
        H: '1. The 1,999- and 2,000-character addenda are saved and shown in full\n2. The 2,001st character is not accepted, with the limit shown rather than silently cut',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 4, items: [
      A(P, 'TS-AUD-002', 'TS-AUD', {
        B: 'Record Events', C: 'Security',
        D: 'Verify that each addendum is recorded in the audit log with its author, time and visit',
        E: 'A physician has added an addendum to a signed chart note',
        F: '1. Add an addendum to a signed note\n2. Open the audit log filtered to Case actions\n3. Find the addendum entry',
        G: 'Visit: Owen Castillo, acne; addendum "Patient reports mild dryness, continue as prescribed"',
        H: '1. One entry is recorded for the addendum\n2. It names the author, the time and the visit\n3. It is in the Case actions category',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-387', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-022', 'H', "1. Approve & Issue Note is shown in place of Approve & Prescribe\n2. The preview shows the note type, employer and ATTN, the absence dates, and the condition, symptoms and symptom status\n3. The physician can shorten the dates within the patient's request and edit the free-text fields; the template layout stays fixed"),
      A(P, 'TS-VIS-022', 'TS-VIS', {
        B: 'Work Note Decision', C: 'Functional',
        D: "Verify that the physician can shorten the absence dates only inside the patient's request and the note rules (max 5 consecutive days, start up to 3 days before submission) and edit free-text fields",
        E: 'A note request for 2026-11-03 to 2026-11-07 submitted on 2026-11-05',
        F: '1. Open the note request\n2. Shorten the end date to 2026-11-06 and preview\n3. Try to extend the end date to 2026-11-08\n4. Try to move the start date to 2026-11-01\n5. Edit the employer name and preview',
        G: 'Patient: Daniel Reyes, DOB 1990-03-14, Ohio; work note; Employer: Brightline Logistics → Brightline Logistics Inc.',
        H: "1. The shortened dates show on the preview\n2. An end date outside the patient's request is refused\n3. A start date more than 3 days before submission is refused\n4. The edited employer name shows while the template layout stays fixed",
        I: 'P1', J: 'Automatable' }),
    ] },
    { q: 4, items: [
      A(P, 'TS-VIS-023', 'TS-VIS', {
        B: 'Work Note Decision', C: 'Functional',
        D: 'Verify that an issued note is corrected only by voiding it and issuing a new version, with the original kept on the record marked "Replaced"',
        E: 'A work note has been issued',
        F: '1. Open the issued note and look for an edit control\n2. Void it and issue a new version with corrected dates\n3. Open the visit as the physician and as the patient',
        G: 'Patient: Daniel Reyes, DOB 1990-03-14, Ohio; note dates 2026-11-04 to 2026-11-06 corrected to 2026-11-04 to 2026-11-05',
        H: '1. The issued note cannot be edited in place\n2. The new version is issued as a locked PDF\n3. The original stays on the record marked "Replaced"',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-388', qs: [ { q: 1, items: [
    M(P, 'TS-VIS-024', 'G', 'Reason: Dates outside the allowed range'),
    M(P, 'TS-VIS-024', 'H', '1. The reasons offered are Not enough information, Dates outside the allowed range, Note limit reached, Not appropriate for a note and Other\n2. The message is pre-filled "Your physician reviewed your request and is unable to issue a work or school note for this visit. You have not been charged for the note." and is editable\n3. The patient receives the edited message'),
  ] } ] },
  { key: 'ECURA-389', qs: [
    { q: 1, items: [ C(['provider TS-QUE-037 (updated under ECURA-348 Q1)'], 'Completed tab with "Closed – No Patient Response"') ] },
    { q: 2, items: [
      M(P, 'TS-VIS-091', 'D', 'Verify that a patient reply after the visit closed for no response is blocked with a prompt to start a new visit'),
      M(P, 'TS-VIS-091', 'H', `1. The closed visit does not return to pending review\n2. The patient sees ${CLOSED_MSG} with a Start a new visit button\n3. No reply is stored`),
      M(T, 'TS-CLAR-014', 'H', `No reply action is offered; ${CLOSED_MSG} is shown with a Start a new visit button that opens the new-visit start; the API rejects the reply; the visit stays closed with $0.`),
      M(T, 'TS-CLAR-015', 'H', `Reply is not accepted; the patient sees ${CLOSED_MSG} with a Start a new visit button; no "clarification received" badge appears for the Physician.`),
    ] },
  ] },

  // ================================================================== dashboard
  { key: 'ECURA-391', qs: [
    { q: 1, items: [
      M(P, 'TS-DSH-001', 'D', 'Verify that the Visit queue shows no KPI tiles above the queue tabs'),
      M(P, 'TS-DSH-001', 'H', '1. No KPI tiles (Pending, Flagged, Approved today, Rejected today, Revenue today) are shown above the queue tabs\n2. The queue opens directly on the tabs\n3. Visit and revenue figures are available only on the Dashboard'),
      M(P, 'TS-DSH-034', 'D', 'Verify that a Physician sees no KPI tiles on the Visit queue and the queue data carries no metrics or revenue'),
      M(P, 'TS-DSH-034', 'H', '1. No KPI tiles are shown on the queue\n2. No revenue amount appears on the queue\n3. The direct data response carries no metric or revenue figure'),
    ] },
    { q: 2, items: [ C(['provider TS-DSH-001 (updated under Q1)', 'TS-QUE-011'], 'the Flagged tile is removed with the queue tiles; yellow-flag highlighting of pending visits stays covered by TS-QUE-011') ] },
    { q: 3, items: [
      M(P, 'TS-DSH-002', 'B', 'Breakdowns'),
      M(P, 'TS-DSH-002', 'D', 'Verify that the Declined outcome counts declines only and referrals are counted separately'),
      M(P, 'TS-DSH-002', 'E', 'Super Admin on the Dashboard; declines and referrals in the period'),
      M(P, 'TS-DSH-002', 'F', '1. Select 7 days\n2. Read the Declined count and the referral counts\n3. Compare with the Declined and Referral issued tabs'),
      M(P, 'TS-DSH-002', 'G', `${SA}\n7 days: 3 declined, 2 referred by the physician, 1 referred at intake`),
      M(P, 'TS-DSH-002', 'H', '1. Declined shows 3\n2. Referrals are counted separately (2 by the physician, 1 at intake) and are not included in Declined'),
    ] },
    { q: 4, items: [
      M(P, 'TS-DSH-016', 'B', 'Period Selector'),
      M(P, 'TS-DSH-016', 'D', 'Verify that "Today" on the Dashboard runs from midnight to midnight Eastern Time'),
      M(P, 'TS-DSH-016', 'E', 'Super Admin on the Dashboard; decisions around midnight ET'),
      M(P, 'TS-DSH-016', 'F', '1. Select Today\n2. Read Approved and Declined\n3. Compare with the decision times in Completed and Declined'),
      M(P, 'TS-DSH-016', 'G', 'Approvals: 1 at 11:58 PM ET yesterday, 1 at 12:01 AM ET today; declines: 1 at 11:59 PM ET yesterday'),
      M(P, 'TS-DSH-016', 'H', "1. Approved counts 1 (12:01 AM ET today only)\n2. Declined counts 0\n3. The day boundary is Eastern Time whatever the reader's time zone"),
    ] },
    { q: 5, items: [
      M(P, 'TS-DSH-003', 'B', 'Headline Numbers'),
      M(P, 'TS-DSH-003', 'D', 'Verify that Revenue for Today is net of refunds issued that day'),
      M(P, 'TS-DSH-003', 'E', 'Super Admin on the Dashboard; a visit charged earlier today'),
      M(P, 'TS-DSH-003', 'F', '1. Select Today and note Revenue\n2. Approve and charge one visit\n3. Issue a $39.99 refund on a visit charged earlier today\n4. Reload the Dashboard and read Revenue'),
      M(P, 'TS-DSH-003', 'G', 'Visit: Nora Whitfield, UTI, card saved; refund: Owen Castillo, $39.99, "Duplicate charge"'),
      M(P, 'TS-DSH-003', 'H', '1. Revenue rises by $39.99 after the charge\n2. Revenue falls by $39.99 after the refund issued the same day\n3. Revenue is net of refunds issued that day'),
    ] },
  ] },
  { key: 'ECURA-392', qs: [
    { q: 2, items: [
      M(P, 'TS-DSH-005', 'H', '1. Today, 7 days, 30 days and 90 days are offered; there is no "Current" option\n2. Each choice refreshes every KPI, the trend chart and every breakdown for that period\n3. Days are counted in Eastern Time'),
      M(P, 'TS-DSH-027', 'G', 'Visits: one at 12:00 AM ET today and one at 11:59 PM ET yesterday; one on the first day of the 7-, 30- and 90-day windows and one on the day before each'),
      M(P, 'TS-DSH-027', 'H', '1. Today counts the visit at 12:00 AM ET today and not the one at 11:59 PM ET yesterday\n2. Each longer period counts the visit on its first day and not the one on the day before\n3. Every figure, chart and breakdown uses the same period edges\n4. Period edges are midnight Eastern Time (whether "7 days" includes today is still to be confirmed — OQ-VA-12)'),
      M(P, 'TS-DSH-030', 'D', "Verify that daily counts are calculated on the Eastern Time day boundary rather than the server's or the reader's"),
      M(P, 'TS-DSH-030', 'F', '1. Submit a visit at 11:58 pm ET and another at 12:02 am ET\n2. Open the dashboard for the first day and read the count\n3. Open it for the second day and read the count\n4. Add the two and compare against the two visits'),
      M(P, 'TS-DSH-030', 'G', 'Visits at 11:58 pm and 12:02 am Eastern Time'),
      M(P, 'TS-DSH-030', 'H', '1. Each visit is counted on the day it happened in Eastern Time\n2. Neither visit is counted on both days or on neither\n3. The two daily counts add up to the real total'),
    ] },
    { q: 3, items: [
      M(P, 'TS-DSH-004', 'G', '7 days: 20 visits submitted (2 of them referred at intake), 12 approved and charged $39.99 each, 2 declined, 2 referred by the physician, 2 still pending'),
      M(P, 'TS-DSH-004', 'H', '1. Visits submitted shows 20, including the 2 visits referred at intake\n2. Revenue shows $479.88\n3. Approval rate shows 66.7%: 12 approved ÷ 18 decided (12 approved + 2 declined + 4 referred); pending visits are left out'),
    ] },
    { q: 4, items: [
      M(P, 'TS-DSH-008', 'H', '1. The money taken on the dashboard equals the charges in the transaction history minus the refunds issued in the period\n2. Revenue is net of refunds\n3. No charge is counted twice'),
    ] },
    { q: 5, items: [ C(['provider TS-DSH-004 (updated under Q3)'], 'intake referrals counted in Visits submitted and as Referred') ] },
    { q: 6, items: [
      M(P, 'TS-DSH-024', 'D', 'Verify that the Dashboard ships one layout, the KPI grid, with no layout switch'),
      M(P, 'TS-DSH-024', 'F', '1. Open the Dashboard\n2. Look for a layout switch or a Report layout'),
      M(P, 'TS-DSH-024', 'H', '1. The KPI grid is shown\n2. No layout switch, Report layout or other design layout is offered'),
    ] },
  ] },
  { key: 'ECURA-393', qs: [
    { q: 1, items: [
      M(P, 'TS-DSH-009', 'D', 'Verify that the Dashboard shows each visit outcome, including Clarification requested and Closed – No Patient Response, with its count and percentage of visits in the period'),
      M(P, 'TS-DSH-009', 'F', '1. Select 30 days\n2. Read Approved, Referred at intake, Referred by physician, Declined, Clarification requested and Closed – No Patient Response\n3. Calculate each percentage'),
      M(P, 'TS-DSH-009', 'G', '30 days: 40 visits — 22 approved, 6 referred at intake, 4 referred by physician, 4 declined, 2 clarification requested, 2 closed – no patient response'),
      M(P, 'TS-DSH-009', 'H', '1. Counts are 22, 6, 4, 4, 2, 2\n2. Percentages are 55%, 15%, 10%, 10%, 5%, 5% of visits in the period\n3. "Clarification requested" and "Closed – No Patient Response" are shown as outcomes'),
    ] },
    { q: 2, items: [
      M(P, 'TS-DSH-010', 'G', '30 days: 10 acute, 3 refill, 2 work note charged $39.99 each; 1 refund of $39.99 on an acute visit'),
      M(P, 'TS-DSH-010', 'H', '1. Acute shows $359.91 (10 × $39.99 less the $39.99 refund), Refill $119.97, Work or school note $79.98\n2. Shares add to 100%\n3. Revenue by visit type is net of refunds'),
    ] },
    { q: 3, items: [
      M(P, 'TS-DSH-011', 'G', 'Visits in 12 conditions in the period: UTI 12, Acne 8, Sinusitis 6 and 9 other conditions with fewer visits each'),
      M(P, 'TS-DSH-011', 'H', '1. Default ranking is by visit count, highest first\n2. The switch re-ranks by revenue\n3. Each condition shows visits and approval rate\n4. The top 10 conditions are listed and the remaining 2 are grouped as "Other"'),
    ] },
    { q: 4, items: [
      M(P, 'TS-DSH-025', 'D', 'Verify that visits by state list every state that has visits, highest first, using the eligibility state given at visit start'),
      M(P, 'TS-DSH-025', 'E', 'Visits from several states in the period, including a patient whose home address is in another state'),
      M(P, 'TS-DSH-025', 'F', '1. Read visits by state\n2. Compare each count with the states given at visit start\n3. Look for a Launch states / Other states switch'),
      M(P, 'TS-DSH-025', 'G', 'Ohio 9, Texas 6, Florida 3 visits; one Ohio visit from a patient whose home address is in Kentucky'),
      M(P, 'TS-DSH-025', 'H', '1. Every state with visits is listed, highest first, with no fixed state list\n2. Each visit counts under the eligibility state given at visit start (the Kentucky-address patient counts under Ohio)\n3. No Launch states / Other states switch is offered'),
    ] },
  ] },

  // ================================================================== audit log
  { key: 'ECURA-434', qs: [ { q: 2, items: [
    M(P, 'TS-AUD-006', 'F', '1. Change the UTI visit price and its patient-facing description as the Super Admin in one save\n2. Open the audit log\n3. Open the change entry details'),
    M(P, 'TS-AUD-006', 'G', 'Price: $39.99 → $44.99\nDescription: "Treatment for uncomplicated bladder infections" → "Treatment for uncomplicated bladder infections in adult women"'),
    M(P, 'TS-AUD-006', 'H', '1. The details list each changed field\n2. Each changed field shows its previous value and its new value (design gap: not in the design yet)'),
  ] } ] },

  // ================================================================== referrals
  { key: 'ECURA-395', qs: [
    { q: 1, items: [
      A(P, 'TS-CHT-012', 'TS-CHT', {
        B: 'Previous Visits', C: 'Functional',
        D: 'Verify that the Visit History tab has a "Referred" filter that lists only the patient\'s referred visits',
        E: 'Patient with an approved, a declined, a referred-at-intake and a physician-referred visit',
        F: '1. Open the Visit History tab\n2. Select the Referred filter\n3. Clear the filter',
        G: 'Owen Castillo: approved 2026-06-12, declined 2026-08-01, referred at intake 2026-09-02, referred by the physician 2026-10-20',
        H: '1. Referred lists only the two referred visits, intake and physician referrals alike\n2. Clearing the filter lists all four visits',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 2, items: [ C(['provider new TS-VIS scenario under ECURA-383 Q4'], 'physician opens the In-Person Care Recommendation PDF read-only from the case') ] },
    { q: 4, items: [
      A(P, 'TS-REF-007', 'TS-REF', {
        B: 'Referral History', C: 'Functional',
        D: 'Verify that a Redirect is recorded as the outcome "Redirected to [condition]" and is not listed as a referral',
        E: 'A visit whose only red-flag outcome is a Redirect to another Ecura visit',
        F: "1. Submit a Period Delay visit that triggers only the Redirect outcome\n2. As the physician, open Referral issued\n3. Open the patient's Visit History and select the Referred filter\n4. Read the visit outcome",
        G: 'Patient: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay, combined pill answer (Redirect)',
        H: '1. The visit is not listed in Referral issued\n2. It is not shown under the Referred filter\n3. Its outcome reads "Redirected to [condition]", naming the condition the patient is redirected to',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },

  // ================================================================== clinical decision support
  { key: 'ECURA-396', qs: [
    { q: 1, items: [
      M(P, 'TS-CDS-001', 'H', '1. An interaction alert is shown before the physician approves\n2. The alert comes from the ScriptSure drug-interaction check plus the CIF interaction rules and shows its severity; major and moderate interactions are shown'),
    ] },
    { q: 2, items: [
      M(P, 'TS-CDS-022', 'D', 'Verify that a major interaction warns but does not block, and the physician must acknowledge it with a reason before sending'),
      M(P, 'TS-CDS-022', 'F', '1. Open the case and set a medication with a major interaction\n2. Note where the alert appears\n3. Try to approve without acknowledging the interaction\n4. Acknowledge it with a reason and approve'),
      M(P, 'TS-CDS-022', 'G', 'Current medication: Warfarin; prescribed Bactrim DS (major interaction); reason "INR check arranged with the patient\'s PCP"'),
      M(P, 'TS-CDS-022', 'H', '1. The alert is shown before approval in the decision area\n2. Sending is held until the major interaction is acknowledged with a reason; it is a warning, not a block\n3. After the acknowledgment the approval goes through and the reason is kept on the visit'),
    ] },
  ] },
  { key: 'ECURA-397', qs: [ { q: 1, items: [
    M(P, 'TS-CDS-041', 'H', '1. The penicillin-class alternative is grayed out with "PCN allergy"\n2. It cannot be selected and there is no override'),
    C(['provider TS-CDS-004', 'TS-CDS-008'], 'grayed medication cannot be selected or forced in by request'),
  ] } ] },
  { key: 'ECURA-401', qs: [ { q: 4, items: [
    M(P, 'TS-CDS-015', 'D', 'Verify that a repeat acute visit for the same condition is handled by the CIF recurrence flags and the physician\'s "Duplicate therapy" reason, with no separate "too soon" interval'),
    M(P, 'TS-CDS-015', 'F', '1. Open the new case\n2. Read the flags shown\n3. Reject the visit with "Duplicate therapy"\n4. Read the pre-filled message'),
    M(P, 'TS-CDS-015', 'G', 'Earlier prescription: Macrobid (UTI) 20 days ago'),
    M(P, 'TS-CDS-015', 'H', '1. Any recurrence flag the CIF sets for this history is shown; no separate "too soon" alert or block applies\n2. "Duplicate therapy" is offered as a rejection reason and pre-fills the library message for that condition\n3. Refills follow only the 2-per-12-months limit (TS-CDS-016)'),
  ] } ] },
  { key: 'ECURA-402', qs: [ { q: 2, items: [
    M(P, 'TS-CDS-019', 'D', 'Verify that the physician can add a note to a lab result and mark it "Reviewed", with results listed newest first and no superseded marking'),
    M(P, 'TS-CDS-019', 'F', '1. Add a note to the latest lab result\n2. Mark it Reviewed\n3. Reopen the case and read the lab list'),
    M(P, 'TS-CDS-019', 'G', 'Lipid panels dated 2026-03-10 and 2026-10-02; note "Lipid panel reviewed, LDL at goal per patient report"'),
    M(P, 'TS-CDS-019', 'H', '1. The note is saved on the lab result\n2. The result shows as "Reviewed"\n3. Results are listed newest first and no "superseded" option or label is offered'),
  ] } ] },

  // ================================================================== prescriptions
  { key: 'ECURA-403', qs: [
    { q: 1, items: [
      M(P, 'TS-ERX-002', 'H', '1. Nothing is pre-filled in the order\n2. Approve stays disabled until the physician picks a medication from the condition list\n3. Once a medication is picked, Approve is enabled'),
      M(P, 'TS-VIS-042', 'D', 'Verify that approval is blocked when the patient chose "Let my physician choose" until the physician picks a medication'),
      M(P, 'TS-VIS-042', 'F', '1. Open the case and leave the prescription order empty\n2. Tick the acknowledgment\n3. Try Approve & Prescribe\n4. Pick a medication from the condition list'),
      M(P, 'TS-VIS-042', 'H', '1. With no medication chosen Approve & Prescribe stays disabled; no empty prescription is transmitted and no charge is made\n2. After a medication is picked from the condition list, Approve & Prescribe is enabled'),
    ] },
    { q: 2, items: [
      M(P, 'TS-ERX-029', 'H', "1. The medication sent to ScriptSure matches the listed medication's NDC ID\n2. Every listed medication carries an NDC (one without an NDC cannot be in the library), and a discontinued medication is not offered in new visits"),
      A(P, 'TS-ERX-029', 'TS-ERX', {
        B: 'Pre-filled Order', C: 'Functional',
        D: 'Verify that a medication discontinued in ScriptSure after the patient submitted shows "Discontinued – choose another medication" and must be replaced before approval',
        E: 'A pending visit whose selected medication was discontinued after submission',
        F: '1. Open the order\n2. Read the pre-filled medication\n3. Try to approve\n4. Choose another medication from the list and approve',
        G: `${PRIYA_N}; selected medication discontinued in the ScriptSure sandbox after submission`,
        H: '1. The pre-fill shows "Discontinued – choose another medication"\n2. Approve is disabled until another medication is picked\n3. The replacement is transmitted; the discontinued medication is never sent',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-404', qs: [
    { q: 2, items: [
      M(P, 'TS-ERX-057', 'D', "Verify that any non-controlled Medication Library medication off the condition's list can be prescribed with a required reason, while allergy-greyed medications stay blocked"),
      M(P, 'TS-ERX-057', 'E', 'A pending UTI visit for a patient with a sulfa allergy; Edit Rx open'),
      M(P, 'TS-ERX-057', 'F', "1. Search the Medication Library for Bactrim DS\n2. Choose a non-controlled medication not on the UTI list\n3. Try to approve without a reason\n4. Enter a short reason and approve\n5. Open the visit record, the patient's notifications and the End of Visit Summary"),
      M(P, 'TS-ERX-057', 'G', `${PRIYA_N}, sulfa allergy; reason: "Patient reports prior treatment failure"`),
      M(P, 'TS-ERX-057', 'H', "1. Bactrim DS is greyed out for the sulfa allergy and cannot be selected\n2. Approval is blocked without a reason\n3. The reason is stored on the visit\n4. The patient is notified of the change\n5. The End of Visit Summary shows the off-list medication's information (E-1106-06)"),
      M(P, 'TS-ERX-032', 'H', "1. Edit Rx offers the condition's list and a search of the Medication Library; no controlled medication is offered\n2. A controlled medication sent through the request is refused and the order is unchanged\n3. An off-list medication sent without a reason is refused and the order is unchanged (E-1106-06)"),
    ] },
    { q: 3, items: [
      M(P, 'TS-ERX-034', 'D', 'Verify that "Confirm & send updated prescription" approves and sends in one step'),
      M(P, 'TS-ERX-034', 'F', '1. Confirm the replacement with "Confirm & send updated prescription"\n2. Read the visit status, the charge and the transmission'),
      M(P, 'TS-ERX-034', 'H', '1. The visit is approved and the updated prescription transmitted in one step, with no separate Approve & Prescribe\n2. The card is charged before the transmission'),
    ] },
  ] },
  { key: 'ECURA-406', qs: [ { q: 1, items: [
    M(P, 'TS-ERX-009', 'G', 'Pharmacy: Riverside Pharmacy, 1420 High St, Columbus, OH 43215, (614) 555-0110, fax (614) 555-0111'),
    M(P, 'TS-ERX-009', 'H', '1. The pharmacy card shows name, street address, phone, fax and opening hours from the ScriptSure directory\n2. The confirm dialog shows the same pharmacy name, address and phone'),
    M(P, 'TS-ERX-038', 'H', '1. The stored pharmacy has name, address and NCPDP identifier\n2. The fax number is stored and shown to the physician with the address and phone'),
  ] } ] },
  { key: 'ECURA-408', qs: [
    { q: 1, items: [
      M(P, 'TS-ERX-015', 'H', '1. The steps appear in order: Card charged, Prescription queued, Sent to Riverside Pharmacy, Received by pharmacy\n2. A received prescription shows its RX number\n3. Status values are Pending, Sent, Received by pharmacy (when ScriptSure returns it), Failed, Cancelled and Replaced\n4. No picked-up status is shown'),
    ] },
    { q: 2, items: [ C(['provider TS-ERX-015 (updated under Q1)'], 'no picked-up status in Phase 1') ] },
  ] },
  { key: 'ECURA-409', qs: [
    { q: 1, items: [
      M(P, 'TS-ERX-016', 'D', 'Verify that a failed transmission is flagged to the physician with no automatic retry, and the charge stays in place'),
      M(P, 'TS-ERX-016', 'F', "1. Approve and transmit\n2. Wait for the result\n3. Open the queue and the case\n4. Check the physician's email, the eRx sandbox send attempts and the payment record"),
      M(P, 'TS-ERX-016', 'H', '1. The prescription shows a Failed status on the case and a red "Transmission failed" badge in the queue\n2. The physician receives an email about the failure; the patient is not told while the physician acts\n3. Only one send attempt is made: there is no automatic retry\n4. The $39.99 charge stays in place and the physician gets Resend, Change pharmacy and Cancel\n5. The physician sees "The prescription could not be sent to the pharmacy. Resend it, change the pharmacy or cancel."'),
    ] },
    { q: 2, items: [ C(['provider TS-ERX-016 (updated under Q1)', 'TS-ERX-019 (updated under Q3)'], 'red badge and physician email; patient told only on cancellation with the refund') ] },
    { q: 3, items: [
      M(P, 'TS-ERX-019', 'D', 'Verify that cancelling a prescription after an unresolved failure opens a refund pre-filled "Unresolved transmission failure" for the Super Admin to confirm'),
      M(P, 'TS-ERX-019', 'E', 'A charged visit with a failed prescription; Super Admin signed in'),
      M(P, 'TS-ERX-019', 'F', "1. Select Cancel on the failed prescription\n2. Read the refund that opens\n3. Confirm the refund\n4. Read the visit status and payment status\n5. Check the patient's notifications"),
      M(P, 'TS-ERX-019', 'H', '1. The prescription is cancelled\n2. A $39.99 refund opens pre-filled with the reason "Unresolved transmission failure" for the Super Admin to confirm; it is not issued automatically\n3. After confirmation the status reads "Cancelled – refunded"\n4. The patient is told of the cancellation and the refund'),
    ] },
    { q: 4, items: [ C(['provider TS-ERX-019 (updated under Q3)'], '"Cancelled – refunded"') ] },
  ] },
  { key: 'ECURA-410', qs: [
    { q: 3, items: [
      M(P, 'TS-ERX-051', 'D', 'Verify that the 210-character pharmacy note limit covers the whole notes field as sent, statute and footer included, and the editor shows the characters left'),
      M(P, 'TS-ERX-051', 'F', "1. Open a condition's pharmacy note and read the characters-left counter\n2. Enter text that fills the characters left and save\n3. Try one more character\n4. Approve a visit and count the characters of the notes field sent"),
      M(P, 'TS-ERX-051', 'G', 'Statute and footer added automatically (text pending — OQ-w3-16); note text at and one over the characters left'),
      M(P, 'TS-ERX-051', 'H', '1. The editor shows the characters left after the statute and footer\n2. A note that fills the characters left saves; one more character is not accepted\n3. The notes field sent to the pharmacy is at most 210 characters in total'),
      M(P, 'TS-RUL-051', 'D', 'Verify that a pharmacy note is limited to 210 characters including the auto-added statute and footer'),
      M(P, 'TS-RUL-051', 'F', '1. Read the characters-left counter\n2. Enter a note that fills the characters left and save\n3. Try one more character (type and paste)'),
      M(P, 'TS-RUL-051', 'G', 'Notes at and one over the characters left after the statute and footer'),
      M(P, 'TS-RUL-051', 'H', '1. The field counts the statute and footer within the 210 characters and shows the characters left\n2. A note filling the characters left saves\n3. One character more is not accepted'),
    ] },
    { q: 4, items: [
      M(P, 'TS-ERX-021', 'D', 'Verify that a pharmacy note naming a Medication Library drug, a dose or a quantity cannot be saved'),
      M(P, 'TS-ERX-021', 'F', '1. Enter a note naming a drug and try to save\n2. Enter a note with a dose and try to save\n3. Enter a note with a quantity and try to save\n4. Enter a note with none of them and save'),
      M(P, 'TS-ERX-021', 'G', 'Notes: "If out of stock, nitrofurantoin may be substituted."; "Use the 100 mg strength if available."; "Dispense 14 capsules."; "Asynchronous telehealth encounter. Dispense as written per listed directions."'),
      M(P, 'TS-ERX-021', 'H', '1. Each of the first three notes is refused with "Pharmacy notes can\'t include a drug name, dose or quantity."\n2. The stored note is unchanged after each refusal\n3. The note with no drug, dose or quantity saves'),
    ] },
  ] },
  { key: 'ECURA-411', qs: [
    { q: 1, items: [
      M(P, 'TS-ERX-025', 'H', '1. The original prescription remains visible marked cancelled/replaced\n2. The audit trail records the change with its reason\n3. The locked chart note gets an automatic addendum naming the cancelled and the replacement prescription, with the reason and time'),
    ] },
    { q: 2, items: [
      M(P, 'TS-ERX-024', 'H', "1. The pharmacy receives the cancellation\n2. The pharmacy receives the replacement\n3. The cancellation is sent as ScriptSure's cancel-prescription message (vendor support to be confirmed by Thinkitive)"),
    ] },
    { q: 3, items: [
      M(P, 'TS-ERX-023', 'H', '1. The original prescription is cancelled with the pharmacy\n2. The replacement is transmitted\n3. A transmitted prescription is never locked against correction\n4. No extra charge and no refund result; the correction is part of the same visit'),
    ] },
    { q: 5, items: [
      A(P, 'TS-ERX-023', 'TS-ERX', {
        B: 'Correct a Sent Prescription', C: 'Functional',
        D: 'Verify that a correction can send the replacement to a different pharmacy when the patient asked for it or the first pharmacy cannot fill it',
        E: 'A transmitted prescription; the patient has messaged that the first pharmacy cannot fill it',
        F: '1. Select Correct prescription\n2. Change the pharmacy and enter the reason\n3. Confirm "Cancel & send replacement"\n4. Check both pharmacies in the eRx sandbox and read the visit',
        G: `${PRIYA_N}; Riverside Pharmacy, 1420 High St, Columbus, OH 43215 → Lakeview Drug, 88 Oak Ave, Columbus, OH 43206; reason "First pharmacy cannot fill"`,
        H: '1. Riverside Pharmacy receives the cancellation\n2. Lakeview Drug receives the replacement\n3. The visit shows Lakeview Drug as the pharmacy and the reason is recorded',
        I: 'P1', J: 'Manual' }),
    ] },
  ] },
  { key: 'ECURA-412', qs: [ { q: 2, items: [
    M(P, 'TS-ERX-010', 'F', '1. Select Change on the pharmacy card\n2. Read the list of pharmacies\n3. Type another ZIP and search\n4. Select another pharmacy\n5. Open the approve confirmation and transmit'),
    M(P, 'TS-ERX-010', 'H', "1. The list shows pharmacies around the visit's current pharmacy ZIP by default, closest first, with name, address, phone, hours and distance, and marks the current one\n2. Typing another ZIP or an address searches around it\n3. The new pharmacy replaces the old one on the visit\n4. The approve confirmation and the transmission use the new pharmacy"),
  ] } ] },

  // ================================================================== messaging
  { key: 'ECURA-416', qs: [ { q: 1, items: [
    M(P, 'TS-MSG-037', 'D', 'Verify that topics the Messaging Reference marks priority carry Priority in the inbox and that priority threads are listed first, then oldest first'),
    M(P, 'TS-MSG-037', 'G', 'Threads aged 10 min (rash topic), 2 h and 1 day (non-priority topics)'),
    M(P, 'TS-MSG-037', 'H', '1. The rash thread (Side effect – rash, ESCALATE PRIORITY in the Messaging Reference) carries Priority; threads on non-priority topics do not\n2. The rash thread is listed first, then the 1-day thread, then the 2-hour thread'),
  ] } ] },
  { key: 'ECURA-417', qs: [ { q: 1, items: [
    M(P, 'TS-MSG-045', 'D', 'Verify that a physician reply accepts up to 2,000 characters'),
    M(P, 'TS-MSG-045', 'F', '1. Type a 2,000-character reply and send\n2. Read it in the patient portal\n3. Try to type or paste a 2,001-character reply'),
    M(P, 'TS-MSG-045', 'G', 'Replies of 2,000 and 2,001 characters of plain text'),
    M(P, 'TS-MSG-045', 'H', '1. The 2,000-character reply is sent and arrives complete\n2. The 2,001st character is not accepted, with the limit shown'),
    M(P, 'TS-MSG-110', 'G', 'Replies of zero, one and 2,000 characters, and one of 2,001'),
  ] } ] },
  { key: 'ECURA-418', qs: [ { q: 1, items: [
    M(P, 'TS-MSG-057', 'D', 'Verify that Resolve without a reply asks for no reason and the thread shows "Resolved without a reply"'),
    M(P, 'TS-MSG-057', 'F', '1. Select Resolve without a reply\n2. Note any reason prompt\n3. Open the thread under All'),
    M(P, 'TS-MSG-057', 'H', '1. No reason is asked\n2. The thread shows "Resolved without a reply"'),
  ] } ] },
  { key: 'ECURA-419', qs: [
    { q: 1, items: [
      M(P, 'TS-MSG-011', 'F', '1. Select Request Clarification\n2. Pick a preset question with its preset answer set\n3. Add one own question with Add question\n4. Add a photo request\n5. Select Send question to patient'),
      M(P, 'TS-MSG-011', 'H', '1. Preset questions carry their preset answer sets; own questions can be added; the photo request is optional\n2. "Question sent" is shown\n3. The patient sees the preset answers to pick from, a free-text box for the own question and the photo request'),
      A(T, 'TS-CLAR-007', 'TS-CLAR', {
        B: 'Clarification', C: 'Functional',
        D: "A free-text reply to the physician's own typed question accepts up to 1,000 characters, while a preset question offers its preset answers",
        E: 'Clarification with one preset question and one own typed question',
        F: '1. Pick a preset answer for question one\n2. For the typed question enter 999, then 1,000 characters\n3. Try to enter or paste 1,001 characters\n4. Send and check what the Physician receives',
        G: `${ELENA}; typed question "How many days have you had the burning?"; replies of 999, 1,000 and 1,001 characters`,
        H: 'The preset question offers its preset answers; the typed question takes free text; 999 and 1,000 characters are accepted and reach the Physician intact; the 1,001st character cannot be entered or is refused.',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 2, items: [
      M(P, 'TS-MSG-065', 'D', 'Verify that a clarification request holds up to 3 questions and a visit allows 2 clarification rounds'),
      M(P, 'TS-MSG-065', 'F', '1. Add questions until no more can be added\n2. Send the request and, after the reply, send a second request\n3. After the second reply, try to send a third'),
      M(P, 'TS-MSG-065', 'G', 'Limits: 3 questions per request, 2 rounds per visit'),
      M(P, 'TS-MSG-065', 'H', '1. A fourth question cannot be added\n2. The second round can be sent\n3. A third round cannot be sent'),
    ] },
  ] },
  { key: 'ECURA-420', qs: [ { q: 1, items: [
    M(P, 'TS-MSG-072', 'E', 'An approved visit with a transmitted prescription; prescription sent at 10:00 AM ET'),
    M(P, 'TS-MSG-072', 'F', '1. Send the message 3 h 59 min after the prescription was sent\n2. Send the message 4 h 00 min after it was sent\n3. Read the replies and the inbox'),
    M(P, 'TS-MSG-072', 'G', '4-hour start: the prescription sent time, not the visit submission time'),
    M(P, 'TS-MSG-118', 'F', '1. As a patient, send a message on an intake-routed topic\n2. Read the reply and try to write again in the same thread\n3. As the physician, check notifications, Intake-routed and Needs reply\n4. As another patient, send "prescription has not arrived" 4 h 05 min after the prescription was sent'),
  ] } ] },
];
};
