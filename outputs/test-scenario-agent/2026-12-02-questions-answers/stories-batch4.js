// Batch 4 (2026-12-02): story items for the 11 keys in scenario-pending-unique.txt. Used by build-changes-4.js.
module.exports = ({ M, A, C, P, T }) => {
const DANIEL_PENDING = 'Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187, daniel.okafor@example.net';
const DANIEL_HTN = 'Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily';
const JORDAN = 'Jordan Ellis, DOB 1994-03-30, currently in Ohio, employer "Lakeview Logistics", supervisor "Karen Hale"';
const MAYA_FULL = 'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142';
const RESEND_MSG = '"If an account is waiting for activation, we\'ve sent a new code."';
const SUBMIT_ERR = '"We couldn\'t submit your answers. Please try again."';
const DECLINE_REASON = 'decline reason "Requested dates are longer than the illness supports"';

return [
  { key: 'ECURA-227', qs: [
    { q: 1, items: [
      M(T, 'TS-AUTH-005', 'D', 'A Pending activation account has no password yet, so signing in with its email and any password gets the generic error and no hint that the account exists'),
      M(T, 'TS-AUTH-005', 'F', '1. Open sign-in\n2. Enter the pending account\'s email and any password\n3. Submit\n4. Check the message and find the "Resend activation code" link'),
      M(T, 'TS-AUTH-005', 'H', '"Email or password is incorrect." shows, the same as for an unregistered email; the patient is not signed in and nothing reveals that a pending account exists. The way back to activation is the "Resend activation code" link on Sign in; the password is set after the code, so there is no password-based route.'),
      M(T, 'TS-AUTH-064', 'D', 'A patient who closed the activation page or lost the email gets a new code through "Resend activation code" on Sign in'),
      M(T, 'TS-AUTH-064', 'E', 'Account pending activation; activation page closed and activation email deleted'),
      M(T, 'TS-AUTH-064', 'F', '1. Open the portal sign-in page fresh\n2. Select "Resend activation code"\n3. Enter the patient email and submit\n4. Read the screen message\n5. Open the new email, enter the new code and set a password'),
      M(T, 'TS-AUTH-064', 'G', `${DANIEL_PENDING} (Pending activation)`),
      M(T, 'TS-AUTH-064', 'H', `The screen says ${RESEND_MSG}; a new code arrives and earlier codes stop working; the new code opens the password step and the patient completes activation unaided. A patient who typed a wrong email repeats the request with the right one.`),
      M(T, 'TS-AUTH-053', 'D', 'Sign-in page shows the Email field, the Password field, the Forgot password link and the "Resend activation code" link, each labelled'),
      M(T, 'TS-AUTH-053', 'H', 'Email, Password, Forgot password and "Resend activation code" are all present and labelled; no control is unlabelled and nothing else on the page invites credentials.'),
      A(T, 'TS-AUTH-064', 'TS-AUTH', {
        B: 'Activation', C: 'Security',
        D: '"Resend activation code" shows the same message for a pending, an active and an unknown email, and sends a code only to the pending account',
        E: 'Three emails: one pending activation, one already active, one with no account',
        F: '1. On Sign in select "Resend activation code"\n2. Submit the pending email, then the active email, then the unknown email\n3. Compare the three screen messages\n4. Check the three mailboxes',
        G: 'Pending: daniel.okafor@example.net; active: maya.thornton@example.com; no account: jordan.ellis@example.org',
        H: `All three show ${RESEND_MSG} with identical wording; only the pending account receives a new activation code; the active and unknown addresses receive nothing, so the screen never reveals whether an account exists.`,
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-278', qs: [
    { q: 3, items: [
      M(T, 'TS-INTAKE-131', 'D', 'Choosing "Other (not listed)" in the refill medication list ends the visit before payment with the medication-not-available message'),
      M(T, 'TS-INTAKE-131', 'F', '1. Open the medication list and find "Other (not listed)"\n2. Select it and continue\n3. Read the message\n4. Check for any ID, pharmacy or payment step, any charge, and the Physician queue'),
      M(T, 'TS-INTAKE-131', 'G', 'Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension; medication "Other (not listed)"'),
      M(T, 'TS-INTAKE-131', 'H', '"Other (not listed)" is in the list; choosing it shows "This medication isn\'t available for refill through Ecura. Please contact your prescribing physician." and the visit ends; no ID, pharmacy or payment step follows, nothing is sent to the Physician and nothing is charged (Dr. Perez, call 2026-10-26).'),
    ] },
  ] },
  { key: 'ECURA-284', qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-049', 'H', '0/1/2 → blocked; 3 → continues. All three photos are required (label with your name, dose and directions, last refill date — Dr. Perez email 28-Oct); no "Strongly recommended" or optional wording is shown.'),
    ] },
    { q: 2, items: [
      M(T, 'TS-INTAKE-047', 'F', '1. Open the photo step\n2. Read each slot label, instruction and example\n3. Repeat for a hyperlipidemia and a hypothyroidism refill'),
      M(T, 'TS-INTAKE-047', 'G', `${DANIEL_HTN}; Priya Raman, DOB 1975-02-17, currently in Georgia, hyperlipidemia, atorvastatin 20 mg once daily; Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily`),
      M(T, 'TS-INTAKE-047', 'H', 'Three slots labelled "Label with your name", "Dose and directions" and "Last refill date", each with its own instructions and example image; the required label content is stated; the same three labels are used for hypertension, hyperlipidemia and hypothyroidism.'),
    ] },
    { q: 3, items: [
      M(T, 'TS-INTAKE-051', 'D', 'Only JPG, PNG or HEIC files up to 10 MB are accepted as label photos; other or invalid files are refused'),
      M(T, 'TS-INTAKE-051', 'F', '1. Upload a JPG, a PNG and a HEIC\n2. Upload a JPG of exactly 10 MB and one of 10 MB + 1 KB\n3. Upload a PDF and a 0-byte .jpg\n4. Upload an .exe renamed to .jpg'),
      M(T, 'TS-INTAKE-051', 'G', `${DANIEL_HTN}; label.jpg 2.4 MB, label.png 3.1 MB, label.heic 1.8 MB, label-10mb.jpg exactly 10 MB, label-big.jpg 10 MB + 1 KB`),
      M(T, 'TS-INTAKE-051', 'H', 'JPG, PNG and HEIC are accepted, and so is the 10 MB file; the 10 MB + 1 KB file, the PDF, the 0-byte file and the renamed executable are refused with a message naming JPG, PNG or HEIC up to 10 MB, and the slot stays empty.'),
      M(T, 'TS-INTAKE-132', 'D', 'Label photo quality check: a too-dark or blurry photo asks for a retake; a clear photo is accepted whatever its pixel size'),
      M(T, 'TS-INTAKE-132', 'F', '1. Upload a very dark label photo\n2. Upload a blurred label photo\n3. Retake with a clear photo\n4. Upload a clear but small photo'),
      M(T, 'TS-INTAKE-132', 'G', `${DANIEL_HTN}; label-dark.jpg, label-blurry.jpg, label-clear.jpg 3024×4032, label-small.jpg 640×480`),
      M(T, 'TS-INTAKE-132', 'H', 'The dark and the blurry photo each get the automatic quality message asking for a retake and are not accepted as they are; the clear retake is accepted; the clear 640×480 photo is accepted because there is no minimum pixel size (CIF v7 quality check).'),
    ] },
  ] },
  { key: 'ECURA-287', qs: [
    { q: 1, items: [
      M(T, 'TS-RET-019', 'D', 'The system blocks a third bridge refill for the same condition when the visit starts, and the Physician can still use C3 for edge cases'),
      M(T, 'TS-RET-019', 'E', 'Patient at two approved refills for the condition in the rolling 12 months; Physician signed in'),
      M(T, 'TS-RET-019', 'F', '1. Start a third HTN refill visit\n2. Note whether the system blocks it before any question\n3. As Physician, open an HTN refill case under review and check the C3 template'),
      M(T, 'TS-RET-019', 'G', `${DANIEL_HTN}; approved refills 2026-03-02 and 2026-07-10; Physician role (project-context Test Credentials)`),
      M(T, 'TS-RET-019', 'H', 'The visit is stopped at start with the limit message, so a patient at the limit never reaches the Physician this way; the C3 template stays available to the Physician for edge cases on refill cases under review (Dr. Perez: both).'),
    ] },
    { q: 2, items: [
      M(T, 'TS-RET-004', 'D', 'Rolling 12-month window: an approved refill 12 months + 1 day ago no longer counts, while one from the previous calendar year inside 12 months still counts'),
      M(T, 'TS-RET-004', 'E', 'Two seeded HTN patients; test date 2027-01-15'),
      M(T, 'TS-RET-004', 'F', '1. Start an HTN refill for patient A (approved refills 2026-02-10 and 2026-11-20)\n2. Start an HTN refill for patient B (approved refills 2026-01-14 and 2026-11-20)'),
      M(T, 'TS-RET-004', 'G', `A: ${DANIEL_HTN}; B: Michael Turner, DOB 1961-12-02, currently in Ohio, hypertension, amlodipine 5 mg once daily`),
      M(T, 'TS-RET-004', 'H', 'A → limit message: both refills are inside the last 12 months although one is from the previous calendar year. B → questionnaire opens: the 2026-01-14 refill is 12 months + 1 day old and no longer counts. The window is rolling 12 months from each approved refill date, not a calendar year.'),
      M(P, 'TS-CDS-047', 'H', '1. The earlier Ecura prescriptions for the same condition are listed with dates\n2. The count of approved bridge refills for the condition in the last 12 months is shown (2)\n3. The count matches the prescriptions listed in Visit History\n4. The count covers a rolling 12 months from each approved refill, not the calendar year, so a "this year" label still shows the last-12-months count (ECURA-287)'),
      M(P, 'TS-CDS-050', 'H', '1. The refill approved 364 days ago is counted\n2. The refill approved 366 days ago is not counted\n3. The window is rolling 12 months from each approved refill date, not a calendar year; the result at exactly 365 days is recorded\n4. A refill for a different condition never changes the count'),
    ] },
    { q: 3, items: [
      M(T, 'TS-RET-003', 'H', 'Questionnaire opens: only approved refills (prescription sent) count; referred, rejected and expired refills do not.'),
    ] },
  ] },
  { key: 'ECURA-303', qs: [
    { q: 3, items: [
      M(T, 'TS-INTAKE-089', 'H', '4/5 ok; 6 blocked; equal/before → exact message. A note covers at most 5 consecutive days and its first day may be up to 3 days before submission; this is one rule, not a separate window from the submission date (Dr. Perez, call 2026-10-29). (Design labels the dates "First day of absence" / "Last day of absence" and disables Continue when both are the same day instead of showing the message; inclusive last day vs return date, and single-day notes, are TBD — OQ-PC-05.)'),
      A(T, 'TS-INTAKE-089', 'TS-INTAKE', {
        B: 'Standalone note visit', C: 'Functional',
        D: 'Widest note window: for a note submitted on 10 Dec, 7–11 Dec is accepted; 7–12 Dec and 6–10 Dec are refused',
        E: 'Dates step of a standalone note; submission date 2026-12-10 (test clock)',
        F: '1. Enter first day 2026-12-07 and last day 2026-12-11 and continue\n2. Go back and change the last day to 2026-12-12\n3. Enter first day 2026-12-06 and last day 2026-12-10',
        G: JORDAN,
        H: '7–11 Dec (5 consecutive days starting 3 days before submission) is accepted; 7–12 Dec is refused as longer than 5 days; 6–10 Dec is refused as starting more than 3 days before submission (Dr. Perez, call 2026-10-29).',
        I: 'P1', J: 'Automatable' }),
      M(T, 'TS-INTAKE-109', 'D', 'Add-on note date boundaries: first day T-3 accepted, T-4 blocked; at most 5 consecutive days, so T-3 to T+1 is accepted and T-3 to T+2 is blocked'),
      M(T, 'TS-INTAKE-109', 'F', '1. Enter first day T-3, then T-4\n2. With first day T-3, enter last day T+1, then T+2'),
      M(T, 'TS-INTAKE-109', 'H', 'T-3 accepted, T-4 blocked; T-3 to T+1 (5 consecutive days) accepted, T-3 to T+2 (6 days) blocked — the same single rule as the standalone note (Dr. Perez, call 2026-10-29).'),
    ] },
  ] },
  { key: 'ECURA-305', qs: [
    { q: 2, items: [
      M(T, 'TS-INTAKE-110', 'H', 'Total = visit fee + note charge; reverts to visit fee. The combined total is only shown here; payment is taken at approval, and the note part only if the note is issued, so a declined note is not charged (Questions Sheet R5).'),
      A(T, 'TS-INTAKE-112', 'TS-INTAKE', {
        B: 'Visit outputs', C: 'Integration',
        D: 'Prescription approved but add-on note declined: the visit shows prescription "Sent" and note "Declined" with the reason, and only the visit fee is charged',
        E: 'Acute UTI visit with a Work note add-on; the Physician approves the prescription and declines the note with a reason',
        F: '1. As Physician, approve the prescription and decline the note with a reason\n2. As the patient, open the visit\n3. Open Payments and the receipt',
        G: `${MAYA_FULL}; ${DECLINE_REASON}; visit fee $39.99`,
        H: 'The visit shows the prescription as "Sent" and the note as "Declined" with the physician\'s reason; no note PDF is offered; $39.99 is charged with no note line, so the declined note is not charged (Questions Sheet R5).',
        I: 'P1', J: 'Partially Automatable' }),
      A(P, 'TS-VIS-080', 'TS-VIS', {
        B: 'Work Note Decision', C: 'Integration',
        D: 'Verify that approving the prescription and declining the add-on note charges only the visit fee and shows the note as Declined with the reason',
        E: 'A pending acute visit has a work note add-on',
        F: '1. Approve & Prescribe the medication\n2. Decline the note with a reason\n3. Check the payment record\n4. Open the visit as the patient',
        G: `Visit: acute UTI with a work note add-on; ${DECLINE_REASON}; visit fee $39.99`,
        H: '1. The prescription is sent and is not held for the note\n2. The note is declined with the reason recorded\n3. Only $39.99 is charged; there is no note charge\n4. The patient sees prescription "Sent" and note "Declined" with the reason',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [
      M(T, 'TS-INTAKE-111', 'D', 'The note question is asked on every New Visit, including return visits, and not on Bridge Refill visits'),
      M(T, 'TS-INTAKE-111', 'E', 'Returning patient starting a UTI New Visit; HTN Bridge Refill patient'),
      M(T, 'TS-INTAKE-111', 'F', '1. Run the returning UTI New Visit intake and look for the note question\n2. Run the HTN Bridge Refill intake and look for it'),
      M(T, 'TS-INTAKE-111', 'H', 'The returning New Visit asks "Do you need work or school note with your prescription?"; the Bridge Refill visit never asks it and shows no note option or note charge.'),
      M(T, 'TS-INTAKE-111', 'J', 'Automatable'),
    ] },
  ] },
  { key: 'ECURA-312', qs: [
    { q: 1, items: [C(['TS-FUL-019'], 'order photos → ID → home address → pharmacy → card already in place')] },
    { q: 2, items: [
      M(T, 'TS-INTAKE-029', 'H', `${SUBMIT_ERR} is shown, nothing is lost, and the retry submits once.`),
      M(T, 'TS-PORTAL-037', 'H', `No "submitted" confirmation or email; the visit is not listed as Submitted; answers are kept; ${SUBMIT_ERR} is shown and the patient can retry.`),
    ] },
  ] },
  { key: 'ECURA-315', qs: [
    { q: 1, items: [C(['TS-INTAKE-031', 'TS-ELIG-049'], 'approved after-hours wording already in place')] },
    { q: 2, items: [C(['TS-INTAKE-031', 'TS-ELIG-049'], 'notice at the start of the portal questionnaire, before the first question, already in place')] },
  ] },
  { key: 'ECURA-320', qs: [
    { q: 2, items: [
      M(T, 'TS-INTAKE-066', 'H', 'Today accepted; a future date is refused with "Enter a date in the past."'),
    ] },
  ] },
  { key: 'ECURA-329', qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-105', 'D', 'Add-on notes from acute visits count toward the same per-patient note limits as standalone notes'),
      M(T, 'TS-INTAKE-105', 'E', 'Patient with 1 add-on note issued this month on an acute visit and no standalone notes'),
      M(T, 'TS-INTAKE-105', 'F', '1. Start a standalone note visit\n2. Read the usage on the limits step\n3. Try to continue'),
      M(T, 'TS-INTAKE-105', 'H', 'Usage shows "Notes this month 1 of 1 used", counting the add-on note; the standalone note is blocked with the monthly limit message and not charged. Add-on and standalone notes share the limits of 1 per month, 3 per 6 months and 6 per year.'),
    ] },
    { q: 2, items: [C(['TS-INTAKE-139'], 'required usage confirmation already in place')] },
  ] },
  { key: 'ECURA-330', qs: [
    { q: 1, items: [C(['TS-INTAKE-112'], 'note part of the same visit already in place')] },
    { q: 2, items: [
      A(T, 'TS-INTAKE-112', 'TS-INTAKE', {
        B: 'Visit outputs', C: 'Integration',
        D: 'A prescription sent before the note is issued is not held: the visit shows prescription "Sent" and note "Pending" until the note is issued',
        E: 'Acute UTI visit with a School note add-on; the Physician sends the prescription and decides the note later',
        F: '1. As Physician, approve and send the prescription without issuing the note\n2. As the patient, open the visit and the payment record\n3. As Physician, issue the note\n4. As the patient, check the visit and payment record again',
        G: `${MAYA_FULL}; pharmacy "CVS Pharmacy #4521, Columbus OH" (synthetic); visit fee $39.99; note fee as configured`,
        H: 'Step 2: prescription "Sent" to the pharmacy and note "Pending"; only the visit fee $39.99 is charged. Step 4: the note is issued and downloads as a PDF, and only then is the note part charged; the prescription was never held for the note (ECURA-330; Questions Sheet R5).',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [C(['TS-INTAKE-110'], 'combined total at selection; charge at approval, note part only if issued (modified under ECURA-305 Q2)')] },
  ] },
];
};
