// Extension of build-changes.js, part 2: patient-book stories, the Staff visibility decision
// (merged into ECURA-26 Q3) and ECURA-293 Q1. Loaded by build-changes.js.
module.exports = ({ M, A, C, P, T }) => [
  // ---- Staff visibility: ECURA-110 Q2 (and binding decision)
  { key: 'ECURA-110', book: P, qs: [
    { q: 2, items: [
      M(P, 'TS-QUE-009', 'D', 'Verify that Staff can view the Patients list and search, and the case shows Staff no prescriptions, questionnaire answers, photos, ID or clinical notes'),
      M(P, 'TS-QUE-009', 'H', '1. Staff can list and search patients\n2. The case shows Staff name, DOB, phone, email, address, pharmacy, visit status and dates and condition name; questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown\n3. The Intake Form address opened directly is refused by the server'),
      M(P, 'TS-CHT-006', 'D', 'Verify that a Staff user can see the patient information needed to act for the patient and cannot see questionnaire answers, photos, ID or clinical notes'),
      M(P, 'TS-CHT-006', 'H', '1. Staff sees contact and pharmacy details, visit status and dates and the condition name\n2. Questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown, and the direct address is refused by the server'),
      M(P, 'TS-CHT-038', 'H', '1. Each question and answer is shown with the reply time\n2. Staff cannot open View clarification, as it holds questionnaire answers'),
    ] },
  ] },
  // ---- ECURA-293 Q1 (first draft covered Q2/Q3 only)
  { key: 'ECURA-293', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-RET-009', 'E', 'UTI recurrence flag: "3 or more UTIs" in 12 months → Red (CIF v7); recurrence values are editable per condition'),
      A(T, 'TS-RET-009', 'TS-RET', {
        B: 'Recurrence & return visits', C: 'Functional',
        D: 'A Yellow recurrence flag lets the visit continue and only marks it for the Physician',
        E: 'Cold sores: 3rd visit in 12 months → Yellow (CIF v7); patient has 2 Ecura cold sores visits in the past 12 months',
        F: '1. Start a cold sores visit\n2. Answer every question and submit\n3. Continue through the remaining steps\n4. As the Physician, open the case',
        G: 'Rachel Kim, DOB 1990-05-27, sex at birth Female, currently in Ohio, rachel.kim@example.com, (614) 555-0178; 2 Ecura cold sores visits in the past 12 months',
        H: 'The patient sees no recurrence message and continues to photos, ID, pharmacy and card; the case reaches the queue with a yellow recurrence flag; the visit is not stopped (CIF v7).',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  // ============================================================ patient book
  { key: 'ECURA-128', book: T, qs: [
    { q: 1, items: [
      A(T, 'TS-WEB-063', 'TS-WEB', {
        B: 'Browse All', C: 'Functional',
        D: 'Browse all lists 51 conditions across the 7 categories, with Bridge Refills and Work & School Notes under "Separate services"',
        E: 'Live catalogue published',
        F: '1. Open Browse all conditions and select All conditions\n2. Count the conditions under each category\n3. Read the "Separate services" section',
        G: "Categories: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; General Health",
        H: '51 conditions are listed across the 7 categories, each once; Bridge Refills (blood pressure, cholesterol, thyroid) and Work & School Notes appear under "Separate services" and are not counted in any category (Dr. Perez, Questions Sheet R42).',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 3, items: [
      C(['TS-WEB-006', 'TS-WEB-057'], 'General Health replaces Musculoskeletal & Joints (modified in the first draft under ECURA-161)'),
    ] },
  ] },
  { key: 'ECURA-140', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-ELIG-035', 'D', 'The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to Condition" is offered'),
      M(T, 'TS-ELIG-035', 'F', '1. Trigger an under-18 stop\n2. Look for a "Change my answer" or back-to-answer option\n3. Try Continue\n4. Select Return to Condition\n5. Check records'),
      M(T, 'TS-ELIG-035', 'H', 'No "Change my answer" option exists; Continue is disabled; the patient-facing warning is shown with a "Return to Condition" button, and nothing from the stopped attempt is stored (CIF v7).'),
    ] },
    { q: 2, items: [
      M(T, 'TS-ELIG-029', 'D', 'No condition-specific age band is applied at eligibility: an erectile dysfunction visitor of any age from 18 passes the age check'),
      M(T, 'TS-ELIG-029', 'G', 'Ethan Brooks, sex at birth Male, currently in Texas, ethan.brooks@example.com; ages 18, 29 and 66 on the run date'),
      M(T, 'TS-ELIG-029', 'H', 'All three pass the age check; only the 18+ hard stop applies at eligibility; other age logic runs later as option or flag rules (CIF v7).'),
    ] },
  ] },
  { key: 'ECURA-150', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-REF-001', 'G', 'Restricted state (NY) · unlicensed state (Oregon) · per-condition block · under 18 · sex not fitting UTI'),
      M(T, 'TS-REF-001', 'H', 'Each shows a reason specific to the stop and the standard stop message (e.g. "Ecura Health is not currently available in New York. Please contact your primary care provider or visit an urgent care clinic."); no urgent-care referral or list of nearby urgent cares is generated (Dr. Perez, Questions Sheet R33).'),
      M(T, 'TS-REF-005', 'D', 'An eligibility stop shows no list of nearby urgent cares, with location access allowed or denied'),
      M(T, 'TS-REF-005', 'E', 'Location permission can be allowed or denied in the browser'),
      M(T, 'TS-REF-005', 'H', 'No nearby urgent-care list or map is shown in either case; the stop screen is complete and denying location does not block it (Dr. Perez, Questions Sheet R33).'),
    ] },
  ] },
  { key: 'ECURA-153', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-WEB-059', 'H', 'Both screens state an intake time of 1–3 minutes (client prototype).'),
    ] },
  ] },
  { key: 'ECURA-159', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-WEB-036', 'H', 'All items present; the info control shows additional condition information and closes. The who-it-is-for text matches the condition\'s CIF v7 Introduction (review wording — OQ-s1-26). Design 2026-11-06 shows no separate typical-symptoms block (OQ-PA-18).'),
    ] },
  ] },
  { key: 'ECURA-167', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-079', 'G', 'Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; options 30, 60 and 90 days (Refill CIF)'),
      M(T, 'TS-INTAKE-079', 'H', 'Supply is chosen and shown on the review step; 30, 60 and 90 days are offered, and on hypertension the 90-day option is offered only when a BMP report is uploaded (Refill CIF; Dr. Perez email 28-Oct).'),
      A(T, 'TS-INTAKE-079', 'TS-INTAKE', {
        B: 'Continuous use, symptoms & bridge terms', C: 'Functional',
        D: 'Hypothyroidism and hyperlipidemia refills offer 30, 60 and 90 days with no lab upload needed for 90 days',
        E: 'Refill at the supply step, no lab report uploaded',
        F: '1. Reach the supply step of a hypothyroidism refill\n2. Read and select each option\n3. Repeat on a hyperlipidemia refill',
        G: 'Laura Bennett, DOB 1979-06-14, currently in Ohio, laura.bennett@example.com, (614) 555-0193, hypothyroidism, levothyroxine 75 mcg once daily; Marcus Hill, DOB 1971-03-08, currently in Ohio, marcus.hill@example.com, hyperlipidemia, atorvastatin 20 mg once daily',
        H: 'Both refills offer 30, 60 and 90 days; 90 days can be chosen without any upload and the choice shows on the review step (Refill CIF; Dr. Perez email 28-Oct).',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-168', book: T, qs: [
    { q: 2, items: [
      C(['TS-INTAKE-107', 'TS-INTAKE-110', 'TS-FUL-050'], 'note add-on added to the total shown (note price still open, ECURA-47 Q1)'),
      M(T, 'TS-FUL-051', 'H', 'The review screen shows $39.99, the same fee as a New Visit (Dr. Perez email 28-Oct; Questions Sheet R5).'),
      M(P, 'TS-CAT-038', 'D', 'Verify that the Bridge Refill price is $39.99 and the work/school note add-on price matches its configured value'),
      M(P, 'TS-CAT-038', 'H', '1. The Bridge Refill price is $39.99 on the editor and the website, the same as a New Visit\n2. The work/school note add-on price matches its configured value (amount still open — ECURA-47 Q1)'),
      M(P, 'TS-VIS-051', 'H', '1. The dialog shows $39.99\n2. The card is charged $39.99\n3. The receipt shows $39.99\n4. A Bridge Refill visit is charged the same $39.99'),
    ] },
  ] },
  { key: 'ECURA-208', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-AUTH-001', 'H', 'Sign-in page shows Email, Password and Forgot password; a 6-digit code is sent by email or SMS, as the patient chose; after the correct code the patient is signed in and lands on portal home.'),
      M(T, 'TS-AUTH-009', 'H', 'Sign-in is not completed; "That code isn\'t right. Check your email and try again." shows; no portal data is shown and the portal home redirects to sign-in or the code step.'),
      A(T, 'TS-AUTH-009', 'TS-AUTH', {
        B: 'Two-factor', C: 'Functional',
        D: 'A sign-in code works for 15 minutes; an expired code shows the expired message and a new code can be requested',
        E: 'Account activated with SMS chosen for codes; test clock can be set',
        F: '1. Sign in with email and password\n2. Enter the code at 14 minutes on one attempt and at 16 minutes on another\n3. Select resend and enter the new code',
        G: 'Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; code by SMS',
        H: 'At 14 minutes the code signs her in; at 16 minutes "This code has expired. Request a new code." shows; the resent code signs her in and the expired one stays refused.',
        I: 'P1', J: 'Partially Automatable' }),
      A(T, 'TS-AUTH-079', 'TS-AUTH', {
        B: 'Two-factor', C: 'Security',
        D: 'Five wrong sign-in codes lock the account for 15 minutes; four wrong then the correct code signs in',
        E: 'Account activated; code by email; test clock can be set',
        F: '1. Enter 4 wrong codes, then the correct code\n2. On a new sign-in, enter 5 wrong codes\n3. Enter the correct password and code at 14 minutes, then after 15 minutes',
        G: 'Jordan Ellis, DOB 1994-03-30, currently in Ohio, jordan.ellis@example.com, (614) 555-0157; wrong codes 000000–444444',
        H: 'After 4 wrong codes the correct code signs in; the 5th wrong code locks the account for 15 minutes; at 14 minutes sign-in is refused; after 15 minutes sign-in works.',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 2, items: [
      C(['TS-AUTH-011'], 'no setting turns 2FA off'),
    ] },
    { q: 3, items: [
      C(['TS-AUTH-003', 'TS-AUTH-004', 'TS-AUTH-005'], 'generic credential message and activate-your-account message'),
    ] },
  ] },
  { key: 'ECURA-209', book: T, qs: [
    { q: 1, items: [
      C(['TS-AUTH-018', 'TS-AUTH-019'], 'password rule and "Passwords don\'t match." (max length still open — OQ-s2-01)'),
    ] },
    { q: 2, items: [
      C(['TS-AUTH-020', 'TS-AUTH-056'], '60-minute validity, expired text, new request invalidates earlier links'),
      M(T, 'TS-AUTH-021', 'H', 'The link cannot be used again and shows "This link has expired. Request a new one."; the password stays as set the first time.'),
    ] },
    { q: 3, items: [
      M(T, 'TS-AUTH-015', 'H', '"If an account exists for this email, we\'ve sent a password reset link." shows; a reset email with a link arrives.'),
    ] },
  ] },
  { key: 'ECURA-217', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-AUTH-061', 'D', 'No warning is shown before the idle timeout; an active patient stays signed in and an inactive one is signed out when the access token expires'),
      M(T, 'TS-AUTH-061', 'F', '1. Sign in and keep working across the access-token lifetime\n2. On another sign-in, leave the session idle until the access token expires\n3. Watch for any warning before the session ends'),
      M(T, 'TS-AUTH-061', 'H', 'The active patient stays signed in (the refresh token renews the session); the idle patient is signed out at access-token expiry with no warning and no option to extend.'),
    ] },
    { q: 2, items: [
      M(T, 'TS-AUTH-062', 'D', 'Answers in an unfinished visit are kept as a draft on idle timeout and restored after the next sign-in'),
      M(T, 'TS-AUTH-062', 'H', 'The unfinished visit opens with the three answers restored from the draft and the patient continues from where they stopped.'),
    ] },
  ] },
  { key: 'ECURA-218', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-AUTH-059', 'D', 'Change password requires the current password, and no two-factor code, before the new password is accepted'),
      M(T, 'TS-AUTH-059', 'F', '1. Open Account > Sign-in & security and select Change password\n2. Note what is requested\n3. Attempt to save a new password without the current password\n4. Enter a wrong current password and save\n5. Enter the correct current password and save'),
      M(T, 'TS-AUTH-059', 'H', 'Only the current password is requested (no two-factor code); the change is refused without it or with a wrong one, and accepted with the correct one.'),
      M(T, 'TS-AUTH-040', 'H', 'Old password is refused; new password plus 2FA signs in (the change needed the current password only).'),
    ] },
    { q: 2, items: [
      A(T, 'TS-AUTH-042', 'TS-AUTH', {
        B: 'Change password', C: 'Security',
        D: 'Changing the password signs out every session, including the current one',
        E: 'Patient signed in on a laptop and a phone',
        F: '1. On the laptop, change the password\n2. Check the laptop screen\n3. On the phone, open any portal page\n4. Sign in with the new password',
        G: 'Maya Thornton, DOB 1991-04-12, maya.thornton@example.com; old "Harbor#2026" → new "Juniper$4410"',
        H: 'The laptop is taken to sign-in straight after the change; the phone session also shows sign-in and no portal data; the new password plus 2FA signs in.',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-220', book: T, qs: [
    { q: 1, items: [
      C(['TS-WEB-052', 'TS-WEB-053'], 'password rule on the activation password step'),
    ] },
    { q: 2, items: [
      M(T, 'TS-WEB-054', 'D', 'After the password is set the patient sets up the second factor (email or SMS code), then the account becomes Active and the chosen condition\'s questionnaire opens'),
      M(T, 'TS-WEB-054', 'F', '1. Set the password\n2. Choose SMS for sign-in codes and enter the code sent\n3. Check sign-in state and page shown\n4. Check the account status'),
      M(T, 'TS-WEB-054', 'H', 'The second-factor step follows the password step and offers email or SMS; after the code is entered the account is Active, the patient is signed in and the UTI questionnaire opens without selecting the condition again.'),
    ] },
    { q: 3, items: [
      C(['TS-WEB-046', 'TS-WEB-047', 'TS-WEB-049'], '6-digit code, wrong-code text, 5 wrong → 15-minute lock'),
      M(T, 'TS-AUTH-073', 'H', 'Each of the first 4 wrong codes shows "That code isn\'t right. Check your email and try again."; the 5th locks code entry for 15 minutes; the correct code is refused while locked and works after 15 minutes.'),
    ] },
  ] },
  { key: 'ECURA-242', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-FUL-014', 'D', 'After submission the patient cannot change the pharmacy and asks by message; the Physician changes it before sending'),
      M(T, 'TS-FUL-014', 'F', '1. Open the submitted visit and look for a pharmacy change option\n2. Send a message asking for Riverside Pharmacy\n3. As the Physician, change the pharmacy and send the prescription\n4. Check the visit, the case and the visit activity'),
      M(T, 'TS-FUL-014', 'H', 'No self-service pharmacy change is offered on the submitted visit; after the Physician changes it, Riverside Pharmacy shows on the visit and case, the prescription goes there, and the change is logged in visit activity (Dr. Perez, call 2026-10-29).'),
    ] },
  ] },
  { key: 'ECURA-245', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-FUL-019', 'D', 'First-visit patient is asked for the home address after the questionnaire is accepted at Submit and after the ID step, before the pharmacy and card steps'),
      M(T, 'TS-FUL-019', 'H', 'Home address is asked once, in the order photos → ID → home address → pharmacy → card (Dr. Perez email 28-Oct; CIF v7).'),
      M(T, 'TS-INTAKE-026', 'H', 'Acne: photos → ID → home address → pharmacy → card. UTI: ID → home address → pharmacy → card (no photo step). Placement of consents TBD — OQ-s3-11.'),
    ] },
  ] },
  { key: 'ECURA-253', book: T, qs: [
    { q: 2, items: [
      M(T, 'TS-INTAKE-011', 'H', 'Allergies show "Your profile lists these allergies: penicillin. Is this still accurate?" (CIF v7); medications are pre-filled with "(For returning patients: Please review and update your previously provided … information as needed.)"; the updated value is kept on the new visit.'),
      M(T, 'TS-MED-035', 'H', 'Nothing is pre-filled, the returning-patient sentence is not shown, and the allergy question reads "If applicable, please provide allergies to medications:" (CIF v7).'),
    ] },
  ] },
  { key: 'ECURA-259', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-MED-042', 'H', 'Allergy → option greyed with "Allergy on file"; pregnancy → option hidden; both on the same option → hidden with no reason shown; both on different options → one greyed and one hidden (CIF v7).'),
    ] },
    { q: 2, items: [
      M(T, 'TS-MED-038', 'D', 'No summary line about unavailable options is shown, whether 0, 1 or several options are greyed; each greyed option shows its own label'),
      M(T, 'TS-MED-038', 'F', '1. With no allergy, check the treatment step\n2. Declare one allergy that greys 1 option and check again\n3. Declare allergies that grey 2 options and check again'),
      M(T, 'TS-MED-038', 'H', 'No "options are unavailable" line appears in any case; each greyed option shows its own label ("Allergy on file", "Caused side effects before") (CIF v7; Dr. Perez email 6-Nov).'),
      M(T, 'TS-MED-059', 'H', 'Both nitrofurantoin forms are greyed, listed, not selectable and each shows "Allergy on file"; no summary line is shown.'),
      M(T, 'TS-MED-039', 'H', 'Pregnancy-unsafe options are hidden — not listed, not greyed and never explained; safe options can be selected. The per-condition rules are the HIDES rules in CIF v7 (E-1106-02).'),
      M(T, 'TS-MED-063', 'F', '1. Enter a current medication that interacts with one option and reach the treatment step\n2. Repeat with a DOB outside the option\'s age rule\n3. Repeat with the health condition that rules the option out\n4. In each case read the option list'),
      M(T, 'TS-MED-063', 'H', 'In each case the ruled-out option is not listed, is never explained and cannot be submitted through the request; other options stay selectable (E-1106-02).'),
    ] },
  ] },
  { key: 'ECURA-260', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-MED-052', 'D', 'At most one add-on can be selected, and only on a condition whose CIF v7 defines one'),
      M(T, 'TS-MED-052', 'E', 'UTI (CIF v7 defines the Pyridium add-on); a condition with no add-on in CIF v7'),
      M(T, 'TS-MED-052', 'F', '1. Select the add-on\n2. Try to select a second add-on\n3. Start a visit for the condition with no add-on and look for one'),
      M(T, 'TS-MED-052', 'H', 'One add-on can be selected and no second one; the condition with no CIF add-on offers none; a visit carries at most two prescriptions, sent together (CIF v7; Dr. Perez email 6-Nov).'),
    ] },
  ] },
  { key: 'ECURA-263', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-MED-053', 'H', '"No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." shows with the condition\'s CIF level of care (PCP where none is set). No ID, pharmacy or card step is shown (CIF v7).'),
    ] },
  ] },
  { key: 'ECURA-302', book: T, qs: [
    { q: 1, items: [
      A(T, 'TS-INTAKE-026', 'TS-INTAKE', {
        B: 'Condition photos', C: 'Functional',
        D: 'Head lice, scabies, shingles and nail fungus visits have no photo step',
        E: 'Activated patient signed in; each condition published from CIF v7',
        F: '1. Complete and submit a visit for each condition\n2. Note the steps shown after Submit',
        G: 'Olivia Grant, DOB 1987-09-15, sex at birth Female, currently in Ohio, olivia.grant@example.com, (614) 555-0121',
        H: 'For all four conditions the steps after Submit go straight to ID, home address, pharmacy and card; no photo is asked for (CIF v7).',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-315', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-031', 'H', 'Notice reads "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02).'),
      M(T, 'TS-INTAKE-032', 'E', 'Review hours 7:00 am–1:00 am ET, 7 days a week (Dr. Perez email 28-Oct)'),
      M(T, 'TS-INTAKE-032', 'H', '6:59 → notice; 7:00 and 7:01 → none; 12:59 → none; 1:00 and 1:01 → notice (7:00 am is inside hours, 1:00 am is outside).'),
    ] },
  ] },
  { key: 'ECURA-323', book: T, qs: [
    { q: 1, items: [
      C(['TS-INTAKE-079'], '30/60/90 days, HTN 90-day needs BMP (modified under ECURA-167)'),
    ] },
    { q: 2, items: [
      A(T, 'TS-INTAKE-081', 'TS-INTAKE', {
        B: 'Continuous use, symptoms & bridge terms', C: 'Functional',
        D: 'Hypertension refill shows the client acknowledgement wording and the refill-limit notice before submit',
        E: 'Hypertension refill at the confirmation step',
        F: '1. Read the acknowledgement and the limit notice\n2. Try to continue without ticking the acknowledgement\n3. Tick it and continue',
        G: 'Daniel Okafor, DOB 1968-09-03, currently in Ohio, daniel.okafor@example.com, (614) 555-0136, hypertension, lisinopril 10 mg once daily',
        H: 'The acknowledgement reads "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure" and the notice reads "This visit counts toward your hypertension refill limit."; the patient continues only after ticking it (Refill CIF; client HTN prototype).',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-329', book: T, qs: [
    { q: 2, items: [
      M(T, 'TS-INTAKE-139', 'D', 'Note limits step: Continue requires the usage confirmation'),
      M(T, 'TS-INTAKE-139', 'G', 'Confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding."'),
      M(T, 'TS-INTAKE-139', 'H', 'The patient cannot continue until the confirmation is ticked; after ticking, the note-type step opens (client work-note prototype).'),
    ] },
  ] },
  { key: 'ECURA-330', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-112', 'H', 'One visit shows prescription + pharmacy and the note; the note is part of the same visit, not a separate visit; the PDF downloads (Dr. Perez, call 2026-10-29).'),
    ] },
  ] },
];
