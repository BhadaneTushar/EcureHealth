// Extension of build-changes.js, part 3: answered questions not covered by the first draft
// (answers-by-key.json re-read 2026-12-02 13:44, 69 stories incl. new ECURA-132 and ECURA-141).
module.exports = ({ M, A, C, P, T }) => [
  // ============================================================ provider book
  { key: 'ECURA-50', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-042', 'D', 'Verify that a condition cannot be published as Live without a linked, published questionnaire, while Draft and Coming soon conditions may have none'),
      M(P, 'TS-CAT-042', 'F', '1. Try to set the condition Live and publish\n2. Save the same condition as Coming soon\n3. Link a published questionnaire and publish it as Live'),
      M(P, 'TS-CAT-042', 'G', 'Condition: Motion sickness, draft CIF only'),
      M(P, 'TS-CAT-042', 'H', '1. Publishing as Live is blocked and the missing questionnaire is named\n2. Coming soon saves with no questionnaire\n3. With a published questionnaire linked the condition publishes as Live'),
    ] },
    { q: 3, items: [
      M(P, 'TS-CAT-025', 'H', '1. Each row shows category, medications, intake, status and price\n2. The intake column shows the condition\'s own CIF and version, or "None" for a Draft or Coming soon condition; "Standard" is never shown'),
    ] },
  ] },
  { key: 'ECURA-65', book: P, qs: [
    { q: 1, items: [
      M(P, 'TS-CAT-022', 'D', 'Verify that a category can be hidden only when it has no Live or Coming soon conditions, and only a category that never had conditions can be deleted'),
      M(P, 'TS-CAT-022', 'F', '1. Try to hide the category while it holds Live conditions\n2. Move or archive its conditions and hide it\n3. Check the website navigation, then show it again\n4. Delete an empty category that never had conditions'),
      M(P, 'TS-CAT-022', 'H', '1. Hiding is refused with "Move or archive its conditions first."\n2. Once empty, the category hides: it leaves the website navigation, its history is kept and it can be shown again\n3. The never-used empty category can be deleted'),
    ] },
  ] },
  { key: 'ECURA-68', book: P, qs: [
    { q: 2, items: [
      C(['TS-RUL-004', 'TS-RUL-005', 'TS-ELIG-036 (patient)'], 'flags per answer option and hard stops per condition set in the admin with no release'),
    ] },
    { q: 3, items: [
      M(P, 'TS-FRM-003', 'H', '1. Question 2 is shown when question 1 is "Yes"\n2. Question 2 is hidden when question 1 is "No"\n3. Question 2 shows on the same screen as question 1'),
      A(P, 'TS-FRM-003', 'TS-FRM', {
        B: 'Questions & Logic', C: 'Functional',
        D: 'Verify that a show-if rule can join several conditions with AND or with OR, including age and prior Ecura visits, and that AND and OR cannot be mixed',
        E: 'Questionnaire draft open in the builder',
        F: '1. Set a follow-up to show when Q1 = "Yes" AND age ≥ 65\n2. Preview as a 70-year-old and a 40-year-old answering "Yes"\n3. Change the rule to Q1 = "Yes" OR prior Ecura visits ≥ 2 and preview as a patient with 2 visits answering "No"\n4. Try to combine AND and OR in one rule or nest a group',
        G: 'Patients: Walter Hughes, DOB 1956-02-11 (70); Ethan Cole, DOB 1986-01-22 (40); Rachel Kim, DOB 1990-05-27, 2 prior Ecura visits',
        H: '1. AND: the follow-up shows only for the 70-year-old\n2. OR: the follow-up shows for Rachel Kim from her prior visits\n3. Mixing AND with OR or nesting is not allowed\n4. The follow-up appears on the same screen as the triggering answer',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-74', book: P, qs: [
    { q: 1, items: [
      C(['TS-RUL-042', 'TS-ELIG-036 (patient)'], 'state, age and sex hard stops set per condition and applied on publish without a release'),
    ] },
    { q: 2, items: [
      C(['TS-ELIG-029 (patient)'], 'age hard stop 18+ only, no ED band (modified under ECURA-140)'),
    ] },
  ] },
  { key: 'ECURA-77', book: P, qs: [
    { q: 2, items: [
      M(P, 'TS-REF-014', 'D', 'Verify that when a patient asks to reopen a declined red-flag visit, the case shows the patient\'s text and offers Reopen for correction'),
      M(P, 'TS-REF-014', 'H', '1. The case shows the reopen text\n2. Reopen for correction is offered'),
      A(P, 'TS-REF-014', 'TS-REF', {
        B: 'Referral Issued', C: 'Functional',
        D: 'Verify that Reopen for correction lets the patient correct the answer and resubmit for normal review, charged only if approved, with the original answer kept in the audit trail',
        E: 'A red-flag visit declined at submit; the patient asked to reopen it',
        F: '1. As the Physician, select Reopen for correction\n2. As the patient, correct the flank pain answer and resubmit\n3. As the Physician, review and approve\n4. Open the visit audit trail',
        G: 'Patient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com, (614) 555-0110; UTI; flank pain Yes → No',
        H: '1. The patient can change the answer and resubmit\n2. The visit returns to normal review and is charged $39.99 only on approval\n3. The audit trail keeps the original answer, the reopen and the correction with user and time',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [
      A(P, 'TS-REF-001', 'TS-REF', {
        B: 'Referral Issued', C: 'Integration',
        D: 'Verify that a visit declined at submit shows the patient only the In-Person Care Recommendation and keeps the linked rejection message on the flagged visit for the physician',
        E: 'Red-flag answer "flank pain" has a linked rejection message in the library',
        F: '1. As the patient, submit a UTI intake with flank pain\n2. Read the patient screen and the portal visit\n3. As the physician, open the flagged visit in Referral issued',
        G: 'Patient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com; UTI with flank pain (Urgent Care)',
        H: '1. The patient sees the standard In-Person Care Recommendation only; the triggering answer and the rejection message are not shown\n2. The flagged visit holds the linked rejection message for the physician to use if she contacts the patient or reopens it',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-92', book: P, qs: [
    { q: 2, items: [
      A(P, 'TS-RUL-050', 'TS-RUL', {
        B: 'Content Libraries', C: 'Functional',
        D: 'Verify that a template has one body and its course details are filled from the visit at send time, with no per-course variants',
        E: 'Template "Treatment started" uses {course_length} and {medication_instructions}',
        F: '1. Open the template and look for variants\n2. Approve a 3-day course visit and a 7-day course visit\n3. Read the message each patient receives',
        G: 'Patients: Maya Thornton, DOB 1991-04-12, maya.thornton@example.com (3-day course); Jordan Ellis, DOB 1994-03-30, jordan.ellis@example.com (7-day course)',
        H: '1. The template has a single body and no variant selector\n2. Each message shows its own course length and instructions\n3. No braces remain',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 3, items: [
      M(T, 'TS-FUL-085', 'H', 'The updated consent is presented at the start of the next visit and must be accepted before the visit continues; past visits keep the version accepted then, and the new acceptance is recorded with version and date.'),
    ] },
  ] },
  { key: 'ECURA-95', book: P, qs: [
    { q: 2, items: [
      C(['TS-RUL-018', 'TS-RUL-054'], 'FAQ editor raised as a design gap; preview, draft/publish and version history covered'),
    ] },
  ] },
  { key: 'ECURA-98', book: P, qs: [
    { q: 3, items: [
      C(['TS-RUL-022'], 'message "Controlled substances (DEA Schedules II–V) can\'t be added." (modified under ECURA-53 Q2)'),
    ] },
  ] },
  { key: 'ECURA-110', book: P, qs: [
    { q: 1, items: [
      C(['TS-SET-012', 'TS-AUT-002', 'TS-QUE-063 (new, ECURA-110 Q3)'], 'Physician: assigned patients only, no analytics, ledger, configuration or team management'),
    ] },
    { q: 2, items: [
      A(P, 'TS-SET-013', 'TS-SET', {
        B: 'Role Permissions', C: 'Security',
        D: 'Verify that Staff see admin and support messages and payment details but not clinical messages, card details or a refund approval',
        E: 'A patient with a pharmacy message, a payment message, a clinical message and a refund request',
        F: '1. As Staff, open the patient\'s messages\n2. Open the patient\'s payments and the refund request\n3. Try to approve the refund\n4. As the Super Admin, approve it',
        G: 'Patient: Nora Whitfield, DOB 1985-12-04, nora.whitfield@example.com; Staff: Rosa Delgado, rosa.delgado@example.com',
        H: '1. Staff see the pharmacy and payment messages, not the clinical one\n2. Staff see payment status, amount, receipts and the refund request, with no card details\n3. Staff cannot approve the refund; the Super Admin can',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  // ============================================================ patient book
  { key: 'ECURA-128', book: T, qs: [
    { q: 2, items: [
      M(T, 'TS-WEB-005', 'D', 'Search matches condition names and search terms only: a medication name returns nothing, a symptom returns a condition only when it is a search term'),
      M(T, 'TS-WEB-005', 'G', 'Medication term: "nitrofurantoin"; symptom term: "burning when urinating" (added as a UTI search term)'),
      M(T, 'TS-WEB-005', 'H', '"nitrofurantoin" returns no condition and no error page; "burning when urinating" returns UTI through its search term.'),
    ] },
  ] },
  { key: 'ECURA-132', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-WEB-016', 'H', 'The website reads "The $39.99 visit fee covers your physician review. Medication is paid for separately at your pharmacy." (Dr. Perez, call 2026-08-23).'),
    ] },
  ] },
  { key: 'ECURA-141', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-ELIG-042', 'D', 'An existing patient stopped on a return visit gets no visit, the account is unchanged and only an audit entry is kept'),
      M(T, 'TS-ELIG-042', 'H', 'No visit is created and nothing reaches the physician; the account and earlier visits are unchanged; only an audit entry (date, condition, stop reason) is kept and no answers are saved (Requirements Summary L109).'),
    ] },
    { q: 2, items: [
      M(T, 'TS-ELIG-044', 'D', 'A returning patient whose sex was never asked is asked sex at birth once on a sex-specific visit, and the sex hard stop is applied'),
      M(T, 'TS-ELIG-044', 'F', '1. Sign in\n2. Start a visit for Bacterial vaginosis and answer sex at birth\n3. Check the profile\n4. Start another sex-specific visit'),
      M(T, 'TS-ELIG-044', 'H', 'Sex at birth is asked on that visit, saved to the profile and the sex hard stop applied (Female passes for BV); the next sex-specific visit takes it from the profile without asking.'),
    ] },
  ] },
  { key: 'ECURA-211', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-AUTH-057', 'D', 'Date of birth can be corrected only through Ecura support; a corrected date that makes the patient under 18 is a hard stop at the next submission'),
      M(T, 'TS-AUTH-057', 'F', '1. Look for a date-of-birth edit in Profile\n2. Have Ecura support correct the DOB to an under-18 date after ID verification\n3. Start a new visit and submit\n4. Check the stored website eligibility result'),
      M(T, 'TS-AUTH-057', 'H', 'Profile offers no DOB edit; at submission age is recalculated from the verified DOB and the visit gets the under-18 hard stop; the stored website eligibility result is unchanged (CIF v7).'),
      M(T, 'TS-AUTH-031', 'D', 'A date of birth corrected through Ecura support (still 18+) marks the ID for re-verification on the next visit'),
      M(T, 'TS-AUTH-031', 'F', '1. Have Ecura support correct the DOB after ID verification\n2. Start a new visit and pass screening\n3. Check the ID step'),
      M(T, 'TS-AUTH-031', 'H', 'ID and selfie are asked again; Physician approval is blocked until Verified.'),
    ] },
  ] },
  { key: 'ECURA-228', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-IDV-017', 'D', 'A standalone work or school note visit asks for ID and selfie'),
      M(T, 'TS-IDV-017', 'H', 'The ID and selfie step appears on every standalone note visit, as on a treatment visit (Dr. Perez, call 2026-10-29).'),
    ] },
    { q: 2, items: [
      C(['TS-IDV-017'], 'ID + selfie is the current method; keeping it replaceable is a design requirement, no patient-visible behaviour to add'),
    ] },
  ] },
  { key: 'ECURA-250', book: T, qs: [
    { q: 3, items: [
      M(T, 'TS-MED-015', 'D', 'The required acknowledgement "I understand my clinician may adjust my treatment" is shown, and ticking it lets the patient continue'),
      M(T, 'TS-MED-015', 'H', 'The acknowledgement reads "I understand my clinician may adjust my treatment"; continuing is blocked until it is ticked and allowed once it is (CIF v7; Dr. Perez email 6-Nov).'),
    ] },
  ] },
  { key: 'ECURA-251', book: T, qs: [
    { q: 1, items: [
      C(['TS-MED-021'], 'panel text matches Medication Master List v7; "NEW — needs physician approval" rows may change'),
    ] },
  ] },
  { key: 'ECURA-276', book: T, qs: [
    { q: 2, items: [
      M(T, 'TS-INTAKE-018', 'E', 'Mid-form emergency screen is kept (OQ-s3-08); condition with an answer whose CIF v7 Referral Urgency is "ER"'),
    ] },
  ] },
  { key: 'ECURA-278', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-041', 'D', 'Answering "No" to the diagnosis question is a red flag: the patient finishes the form and gets the In-Person Care Recommendation at submit'),
      M(T, 'TS-INTAKE-041', 'F', '1. Answer "No" to the diagnosis question\n2. Answer the remaining questions\n3. Submit\n4. As the Physician, open the dashboard'),
      M(T, 'TS-INTAKE-041', 'H', 'No stop screen or "Change my answer" appears mid-form; at Submit the In-Person Care Recommendation is shown; the visit is saved and flagged for the Physician and nothing is charged.'),
    ] },
  ] },
  { key: 'ECURA-285', book: T, qs: [
    { q: 2, items: [
      C(['TS-INTAKE-134', 'TS-INTAKE-079'], 'lab upload optional; HTN BMP unlocks 90-day supply'),
    ] },
  ] },
  { key: 'ECURA-303', book: T, qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-097', 'H', 'ID and selfie are requested on the standalone note visit (Dr. Perez, call 2026-10-29).'),
    ] },
  ] },
];
