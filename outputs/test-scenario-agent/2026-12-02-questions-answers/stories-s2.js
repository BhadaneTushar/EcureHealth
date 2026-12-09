// Sprint 2 (2026-12-02): story items for the 73 backlog stories in
// outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/answers-by-key.json. Used by build-changes-s2.js.
// Only answers not already reflected in the live text get items; covered ones are listed with C() for the preview.
module.exports = ({ M, A, C, P, T }) => {
const PHYS = 'Role: Physician (project-context Test Credentials)';
const SA = 'Role: Super Admin (project-context Test Credentials)';
const STAFF = 'Role: Staff (project-context Test Credentials)';
const REJECT_SMS = '"Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps."';
const CORRECTION_SMS = '"Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."';
const PRIYA = 'Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI';
const ELENA = 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187';
const MAYA = 'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142';

return [
  // ------------------------------------------------------------------ provider: queue and staff view
  { key: 'ECURA-116', qs: [ { q: 5, items: [ C(['provider TS-SET-019'], 'Staff resend sends the activation email with a new code; earlier codes stop working.') ] } ] },
  { key: 'ECURA-344', qs: [ { q: 3, items: [
    M(P, 'TS-QUE-009', 'H', '1. Staff can list and search patients\n2. The case shows Staff name, DOB, phone, email, address, pharmacy, visit status and dates, condition name, admin/support messages and payment status; questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown\n3. The Intake Form address opened directly is refused by the server'),
  ] } ] },
  { key: 'ECURA-345', qs: [
    { q: 1, items: [ C(['provider TS-QUE-012', 'TS-QUE-013'], 'every flag shown; highest severity drives the highlight') ] },
    { q: 2, items: [ C(['provider TS-QUE-026', 'TS-REF-001', 'TS-REF-023'], 'red-flag visit is under Referral issued, not Pending review; returns to normal review only after Reopen for correction and resubmission') ] },
  ] },
  { key: 'ECURA-348', qs: [ { q: 2, items: [
    M(P, 'TS-QUE-015', 'E', 'Super Admin signed in'),
    M(P, 'TS-QUE-015', 'G', SA),
    M(P, 'TS-QUE-018', 'H', '1. The row shows every listed field\n2. The Super Admin sees the tab and can approve or decline; Staff can view refund requests but not decide them; a Physician who is not Super Admin has no Refunds tab (filter set TBD — OQ-w1-21)'),
    M(P, 'TS-QUE-018', 'G', 'Refund request: Owen Castillo, $39.99, reason "Duplicate charge"'),
    A(P, 'TS-QUE-015', 'TS-QUE', {
      B: 'Queue Tabs', C: 'Security',
      D: 'Verify that a Physician who is not Super Admin sees no Refunds tab and cannot open refund requests by direct link',
      E: 'Physician (not Super Admin) signed in; one open refund request exists',
      F: '1. Open the Visit queue and read the tab names\n2. Open the Refunds tab address directly\n3. Request the refund list directly with the physician session',
      G: `${PHYS}\nRefund request: Owen Castillo, $39.99, reason "Duplicate charge"`,
      H: '1. Five tabs are shown: Pending review, Awaiting clarification, Referral issued, Declined, Completed; there is no Refunds tab\n2. The direct address shows no refund request\n3. The direct data request is refused',
      I: 'P1', J: 'Automatable' }),
  ] } ] },
  { key: 'ECURA-351', qs: [ { q: 2, items: [
    M(P, 'TS-QUE-048', 'D', 'Explore the same physician deciding one case from two browser sessions at the same time'),
    M(P, 'TS-QUE-048', 'E', 'One physician account signed in on two browsers; one pending visit'),
    M(P, 'TS-QUE-048', 'G', `${PHYS} (two sessions); visit: Owen Castillo`),
    M(P, 'TS-QUE-048', 'H', '1. Observed behaviour is recorded\n2. Only one decision takes effect; the second is refused and the visit is not charged or transmitted twice\n3. No "in review" marker or multi-user locking is expected at launch: one physician (Dr. Perez) decides every case and Staff cannot decide visits; concurrent review comes with multi-physician routing (deferred)'),
  ] } ] },
  { key: 'ECURA-353', qs: [
    { q: 2, items: [
      M(P, 'TS-ERX-016', 'H', '1. The prescription shows a failed status on the case\n2. The physician is shown the failure\n3. The card was charged at approval and one automatic retry runs before the failure is shown; the physician then gets Resend, Change pharmacy and Cancel, and an unresolved failure is refunded in full ($39.99)'),
    ] },
    { q: 4, items: [
      M(P, 'TS-QUE-023', 'H', '1. The new visit appears without reload\n2. The decided visit leaves Pending review and appears in its new tab\n3. Updates arrive live; with the live connection blocked, the change still appears within 30 seconds (polling fallback)'),
    ] },
  ] },
  { key: 'ECURA-360', qs: [ { q: 3, items: [
    M(P, 'TS-CHT-006', 'H', '1. Staff sees contact and pharmacy details, visit status and dates, the condition name, admin messages and payment status\n2. Questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown, and the direct address is refused by the server'),
  ] } ] },
  { key: 'ECURA-363', qs: [ { q: 1, items: [ C(['provider TS-QUE-009', 'TS-CHT-006'], 'Intake Form not shown to Staff; direct address refused') ] } ] },

  // ------------------------------------------------------------------ provider: chart review
  { key: 'ECURA-366', qs: [ { q: 1, items: [
    M(P, 'TS-CHT-011', 'H', '1. The record and Ecura prescriptions are shown\n2. Allergies and medications are carried forward: the profile list confirmed at this visit is shown, including earlier entries the patient kept, and updates made at this visit are saved back to the profile'),
  ] } ] },
  { key: 'ECURA-369', qs: [ { q: 1, items: [
    M(P, 'TS-CHT-040', 'D', 'Verify that previous visits are listed in Visit History with plain-language outcomes: Treated, Clarification requested, Referred, Not treated and In review'),
    M(P, 'TS-CHT-040', 'E', 'Patient with a treated, a clarification-requested, a referred, a declined and an open visit'),
    M(P, 'TS-CHT-040', 'G', 'Visits: approved, clarification requested, referred, declined, open (in review)'),
    M(P, 'TS-CHT-040', 'H', '1. All five visits are listed\n2. Their outcomes read "Treated", "Clarification requested", "Referred", "Not treated" and "In review"\n3. No design-only label such as "In queue" is shown'),
  ] } ] },
  { key: 'ECURA-372', qs: [ { q: 1, items: [
    M(P, 'TS-CHT-015', 'H', '1. Each red-flag answer is highlighted red\n2. Each shows the rule and urgency\n3. The clinician note shown is the Clinical Notes text of that answer\'s CIF v7 row'),
    M(P, 'TS-CHT-016', 'H', '1. The answer is highlighted yellow\n2. The clinician note shown is the Clinical Notes text of that answer\'s CIF v7 row'),
    A(P, 'TS-CHT-016', 'TS-CHT', {
      B: 'Flag Alerts', C: 'Functional',
      D: 'Verify that a flagged answer whose CIF v7 row has no Clinical Notes text shows the answer and flag only, with no empty note block',
      E: 'A pending visit with a flagged answer whose CIF v7 row carries no clinician note',
      F: '1. Open the Intake Form\n2. Read the flagged answer and the area where a clinician note would show',
      G: 'Patient: Owen Castillo, DOB 1987-05-22; condition with a yellow-flag row that has an empty Clinical Notes column',
      H: '1. The answer is highlighted with its flag colour\n2. No clinician note, placeholder or empty note box is shown\n3. Other flagged answers on the same visit still show their notes',
      I: 'P2', J: 'Automatable' }),
  ] } ] },
  { key: 'ECURA-485', qs: [ { q: 1, items: [ C(['provider TS-CHT-057'], 'Allergy Review section already scenario-tested') ] } ] },

  // ------------------------------------------------------------------ provider: visit actions
  { key: 'ECURA-380', qs: [
    { q: 1, items: [ C(['provider TS-ERX-012', 'patient TS-PAY-014 (updated under ECURA-443 Q4)'], '$39.99 for New Visit and Bridge Refill') ] },
    { q: 3, items: [
      A(P, 'TS-VIS-001', 'TS-VIS', {
        B: 'Approve & Send', C: 'Security',
        D: 'Verify that Staff cannot see or use Approve & Prescribe, any other decision action or Add addendum, on screen or by direct request',
        E: 'Staff signed in; one pending visit',
        F: '1. Sign in as staff and open the pending visit\n2. Look for Approve & Prescribe, Reject, Refer, Request clarification and Add addendum\n3. Send an approve request and an addendum request directly with the staff session',
        G: `${STAFF}\nVisit: Nora Whitfield, UTI, pending review`,
        H: '1. No decision, prescribing or addendum action is shown to Staff\n2. Both direct requests are refused by the server\n3. The visit stays in Pending review with no charge, prescription or chart change',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-382', qs: [
    { q: 2, items: [
      M(P, 'TS-VIS-009', 'H', '1. The message is pre-filled from the library for that condition and reason\n2. The physician can edit it before release, in an editable field inside the Reject dialog\n3. The patient receives the edited wording\n4. How several reasons map to one message is checked once confirmed (OQ-w2-07)'),
    ] },
    { q: 4, items: [ C(['provider TS-RUL-068'], 'library messages end with "If you have questions, you can send me a message from your patient portal by choosing a message topic."') ] },
    { q: 5, items: [
      M(P, 'TS-VIS-065', 'H', `1. Neither the SMS nor the email names the reason or any clinical detail\n2. The SMS directs the patient to the portal\n3. The SMS reads exactly ${REJECT_SMS}`),
    ] },
  ] },
  { key: 'ECURA-383', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-012', 'H', '1. The levels offered are ER, Urgent Care and PCP only; there is no Redirect, OB/GYN or Specialist level\n2. The dialog shows "$0.00 — no charge"\n3. The dialog shows the resulting status "Referred — closed"'),
    ] },
    { q: 2, items: [
      M(P, 'TS-VIS-013', 'H', '1. The message is pre-filled for the chosen level and editable: template B5 text for ER and Urgent Care, B4 wording for PCP\n2. The clarifying note is optional\n3. The patient sees the edited message and the note on the portal referral page'),
    ] },
    { q: 3, items: [
      M(P, 'TS-VIS-014', 'H', '1. The SMS reads "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."\n2. The email carries template B5 text with the urgency selected ("today at an urgent care clinic") and the visit link\n3. The SMS carries no clinical detail; the email names only the condition, as B5 does, and never the red flag or answers\n4. The referral page states no charge was made'),
    ] },
  ] },
  { key: 'ECURA-384', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-100', 'D', 'Verify that the acknowledgment is one checkbox with the full statement, not a checklist of separate items'),
      M(P, 'TS-VIS-100', 'E', 'Pending visit open'),
      M(P, 'TS-VIS-100', 'F', '1. Open a pending case\n2. Count the acknowledgment controls\n3. Try to approve with the checkbox unticked\n4. Tick the checkbox and approve'),
      M(P, 'TS-VIS-100', 'G', 'Visit: Nora Whitfield, UTI, pending review'),
      M(P, 'TS-VIS-100', 'H', '1. A single checkbox carries the whole acknowledgment statement; there is no list of separate items\n2. Approval is blocked while it is unticked\n3. The decision completes once it is ticked'),
      M(P, 'TS-VIS-104', 'D', 'Verify that the acknowledgment checkbox is unticked again when the Physician leaves a case and returns to it'),
      M(P, 'TS-VIS-104', 'E', 'Visit open with the acknowledgment ticked'),
      M(P, 'TS-VIS-104', 'F', '1. Tick the acknowledgment on a pending visit\n2. Return to the queue without deciding\n3. Reopen the same visit\n4. Note whether the checkbox is still ticked'),
      M(P, 'TS-VIS-104', 'G', 'Visit: Owen Castillo, acne, pending review'),
      M(P, 'TS-VIS-104', 'H', '1. On return the checkbox is unticked and the decision buttons are disabled, consistent with the reset in TS-VIS-049\n2. Ticking it again enables the decisions\n3. A tick from an earlier opening never counts for a decision'),
      M(P, 'TS-QUE-061', 'E', 'Case part-reviewed with a note entered and the acknowledgment ticked'),
      M(P, 'TS-QUE-061', 'F', '1. Open a pending case, enter a note and tick the acknowledgment\n2. Return to the queue without deciding\n3. Reopen the same case\n4. Note whether the note is still held and whether the acknowledgment is unticked'),
      M(P, 'TS-QUE-061', 'G', 'A case with a part-written note and the acknowledgment ticked'),
      M(P, 'TS-QUE-061', 'H', '1. The case reopens with the note intact\n2. The acknowledgment is unticked again (TS-VIS-049) and the case is still available to decide\n3. A Physician interrupted mid-review does not start the note again (expected behaviour to be confirmed with the client)'),
      M(P, 'TS-ERX-055', 'E', 'A pending visit with a pre-filled order, a selected pharmacy and a saved card; acknowledgment checkbox ticked'),
      M(P, 'TS-AUD-010', 'E', 'A physician has ticked the acknowledgment and decided a visit'),
      M(P, 'TS-AUD-010', 'F', '1. Tick the acknowledgment and approve a visit\n2. Open the visit audit trail\n3. Find the acknowledgment entry and the decision entry\n4. Compare their times'),
      M(P, 'TS-NFR-051', 'F', '1. Open a case, enter a chart note and tick the acknowledgment\n2. Disconnect the network for twenty seconds\n3. Restore it and attempt to continue, then attempt to approve\n4. Check the visit history, the charge and the prescription transmission'),
      M(P, 'TS-NFR-051', 'H', '1. The Physician is told clearly that the connection dropped rather than seeing a silent failure\n2. The note is not lost\n3. No partial decision, charge or prescription is recorded from the interrupted attempt'),
    ] },
    { q: 2, items: [
      M(P, 'TS-VIS-072', 'H', '1. The text reads exactly "I have reviewed this patient\'s responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment."\n2. "pregnancy status" is present (the design and prototype omit it)'),
    ] },
  ] },
  { key: 'ECURA-385', qs: [
    { q: 1, items: [
      M(P, 'TS-VIS-019', 'G', 'Visit: UTI with two red-flag answers whose CIF v7 rows carry Clinical Notes text (e.g. fever with flank pain)'),
      M(P, 'TS-VIS-019', 'H', '1. Each red-flag answer has its pre-written CIF v7 Clinical Notes text in Internal Physician Notes'),
    ] },
    { q: 2, items: [
      M(P, 'TS-VIS-020', 'H', '1. The decision is added to the note\n2. The note shows "Signed and locked · addenda only" with the date and time\n3. The signed text cannot be edited\n4. The note is signed with the physician\'s stored signature image; no Draw or Type signature step appears at decision time'),
    ] },
  ] },
  { key: 'ECURA-386', qs: [ { q: 5, items: [ C(['provider new Staff scenario under ECURA-380 Q3', 'TS-CHT-006'], 'Staff get no Add addendum action and see no clinical notes') ] } ] },
  { key: 'ECURA-387', qs: [ { q: 3, items: [ C(['provider TS-VIS-110', 'patient TS-INTAKE-110', 'TS-INTAKE-178'], 'note add-on charged only when the note is issued') ] } ] },
  { key: 'ECURA-388', qs: [ { q: 2, items: [ C(['provider TS-VIS-110'], 'prescription sent, note "Declined" with reason, add-on not charged') ] } ] },
  { key: 'ECURA-390', qs: [
    { q: 1, items: [ C(['provider TS-REF-001', 'TS-REF-003'], 'red-flag visits saved and flagged in Referral issued with no mandatory review') ] },
    { q: 2, items: [
      A(P, 'TS-REF-023', 'TS-REF', {
        B: 'Referral Issued', C: 'Functional',
        D: 'Verify that a Physician who is not Super Admin can start Reopen for correction on a declined red-flag visit after her own review, with no patient request',
        E: 'A red-flag visit declined at submit; no reopen request from the patient; Physician (not Super Admin) signed in',
        F: '1. Open the visit in Referral issued and review the answers\n2. Select Reopen for correction\n3. As the patient, correct the answer and resubmit\n4. As the Physician, open Pending review and the visit audit trail',
        G: `${PHYS}\nPatient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com, (614) 555-0110; UTI; fever Yes → No`,
        H: '1. Reopen for correction is available without a patient message\n2. The resubmitted visit returns to Pending review for normal review and is charged $39.99 only if approved\n3. The audit trail records the physician-started reopen, the original answer and the correction with user and time',
        I: 'P1', J: 'Automatable' }),
    ] },
    { q: 3, items: [ C(['provider TS-MSG-040 (updated under ECURA-416 Q3)'], 'reopen requests are clinical; Staff see no clinical threads') ] },
    { q: 4, items: [ C(['provider new TS-REF scenario under Q2'], 'run as a Physician who is not Super Admin') ] },
  ] },

  // ------------------------------------------------------------------ provider: dashboard
  { key: 'ECURA-391', qs: [ { q: 6, items: [
    M(P, 'TS-DSH-001', 'E', 'Super Admin signed in; visits exist in several dispositions today'),
    M(P, 'TS-DSH-001', 'F', '1. Sign in as the Super Admin\n2. Open the Visit queue\n3. Read the tiles above the queue tabs'),
    M(P, 'TS-DSH-001', 'G', `${SA}\nVisits: 4 pending (1 yellow-flagged), 2 approved today, 1 rejected today`),
    M(P, 'TS-DSH-003', 'H', '1. Pending decreases by 1\n2. Approved today increases by 1\n3. In the Super Admin\'s view, Revenue today increases by the charged amount; the physician\'s view has no Revenue today tile'),
    A(P, 'TS-DSH-001', 'TS-DSH', {
      B: 'Queue Metrics', C: 'Security',
      D: 'Verify that a Physician sees the Pending, Flagged, Approved today and Rejected today tiles but no Revenue today tile or amount',
      E: 'Physician (not Super Admin) signed in; visits approved and charged today',
      F: '1. Sign in as the physician\n2. Open the Visit queue and read the tiles\n3. Request the queue metrics data directly with the physician session',
      G: `${PHYS}\nVisits today: 2 approved and charged $39.99 each, 1 rejected`,
      H: '1. Four tiles are shown: Pending, Flagged, Approved today, Rejected today\n2. No Revenue today tile and no revenue amount appear on the queue\n3. The direct data response carries no revenue figure',
      I: 'P1', J: 'Automatable' }),
  ] } ] },
  { key: 'ECURA-392', qs: [ { q: 1, items: [
    M(P, 'TS-DSH-018', 'D', 'Verify that a Staff user cannot see the Dashboard or its figures, from the navigation or by opening its address directly'),
    M(P, 'TS-DSH-018', 'F', '1. Sign in as staff\n2. Look for the Dashboard tab\n3. Open the Dashboard address directly\n4. Request the Dashboard data directly'),
    M(P, 'TS-DSH-018', 'H', '1. No Dashboard tab is shown\n2. The direct address does not show any figure\n3. The data request is refused; the Dashboard is Super Admin only'),
  ] } ] },

  // ------------------------------------------------------------------ provider: rejection and referral
  { key: 'ECURA-394', qs: [
    { q: 1, items: [ C(['provider TS-REF-014', 'TS-REF-023'], 'genuine-mistake messages handled through Reopen for correction') ] },
    { q: 2, items: [
      A(P, 'TS-REF-001', 'TS-REF', {
        B: 'Triage Referrals', C: 'Functional',
        D: 'Verify that a visit stopped by a Red recurrence flag is listed in Referral issued, not in Declined, with no charge',
        E: 'Recurrence threshold set to Red for the condition; the patient reaches it and submits',
        F: '1. As the patient, submit a visit that reaches the Red recurrence threshold\n2. As the physician, open Referral issued, Declined and Pending review',
        G: 'Patient: Grace Huang, DOB 1995-02-11, grace.huang@example.com; bacterial vaginosis, third visit in 12 months (Red per CIF v7)',
        H: '1. The visit is in Referral issued with its red flag marker\n2. It is not in Declined or Pending review\n3. Payment shows no charge',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-395', qs: [ { q: 3, items: [
    M(P, 'TS-REF-016', 'G', 'Levels: ER (intake referral), PCP (physician referral)'),
    M(P, 'TS-REF-016', 'H', '1. Each shows its level of care\n2. Each shows no charge\n3. Provider-decided referrals show only ER, Urgent Care or PCP, the same as the Refer dialog'),
  ] } ] },

  // ------------------------------------------------------------------ provider: clinical decision support
  { key: 'ECURA-398', qs: [
    { q: 1, items: [ M(P, 'TS-CDS-006', 'G', 'Pregnancy: yes; Condition: UTI (unsafe options are the pregnancy-dependent hidden options in the UTI CIF v7)') ] },
    { q: 2, items: [
      M(P, 'TS-CDS-007', 'G', 'Conflicting condition: as written in this condition\'s own CIF (never inferred from another condition\'s CIF)'),
      A(P, 'TS-CDS-007', 'TS-CDS', {
        B: 'Contraindications', C: 'Functional',
        D: 'Verify that a reported condition contraindicates a medication only where this condition\'s CIF says so, never by inference from another condition\'s CIF',
        E: 'A reported condition that another condition\'s CIF treats as a contraindication but this condition\'s CIF does not',
        F: '1. Open the case\n2. Read the reported condition\n3. Open the medication options',
        G: 'Patient: Nora Whitfield, DOB 1985-12-04; visit condition and reported medical condition chosen so that only a different condition\'s CIF lists the contraindication',
        H: '1. No medication is grayed out for that reported condition\n2. No contraindication pill is shown on the answer\n3. The options match this condition\'s CIF exactly',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-399', qs: [ { q: 1, items: [
    M(P, 'TS-CDS-009', 'H', '1. The dose matches the CIF list for that condition\n2. The dose is pre-filled; the physician does not type it\n3. No age-specific dose is applied; age logic comes only from option or flag rules (e.g. ED 65+ sildenafil 25 mg)'),
  ] } ] },
  { key: 'ECURA-400', qs: [ { q: 2, items: [
    M(P, 'TS-CDS-011', 'H', '1. 150/95: no BP flag\n2. 151/95 and 150/96: BP_ELEVATED (amber)\n3. 180/110: BP_ELEVATED only\n4. 181/110 and 180/111: BP_CRITICAL (red, "BP critical — review urgently")\n5. A chip that is a Refill CIF red flag refers the visit at submit (In-Person Care Recommendation, not charged, saved and flagged under Referral issued); other chips reach the physician as yellow flags in Pending review'),
    M(P, 'TS-CDS-014', 'H', '1. STATIN_MUSCLE_SX (red)\n2. STATIN_DARK_URINE (red, "Dark urine — refer in-person")\n3. CARDIAC_EVENT (red)\n4. PREGNANCY_DISCLOSED (amber)\n5. Reported chest pain is a red flag: the visit is referred at submit, not charged, and saved and flagged under Referral issued like any red flag'),
  ] } ] },
  { key: 'ECURA-401', qs: [
    { q: 1, items: [
      M(P, 'TS-CDS-016', 'H', '1. With 0 or 1 prior refills the refill can be issued\n2. With 2 prior refills the system stops the third at visit start with the limit message, so no third refill reaches the physician\n3. The count is rolling 12 months from each approved refill and only approved refills count; the physician can still use template C3 for edge cases'),
    ] },
    { q: 2, items: [ C(['provider TS-CDS-017', 'patient TS-RET-009', 'TS-RET-021'], 'limit is per refill condition; acute conditions use CIF v7 recurrence flags') ] },
    { q: 3, items: [ C(['provider TS-CDS-050', 'patient TS-RET-004'], 'rolling 12 months, approved refills only (also stated in TS-CDS-016 above)') ] },
  ] },
  { key: 'ECURA-402', qs: [ { q: 1, items: [
    M(P, 'TS-CDS-018', 'H', '1. Each case shows the lab type, date of the most recent test and whether results were normal\n2. Lab upload is optional: on hypertension a BMP image can be uploaded (it unlocks the 90-day supply); other labs are self-reported only'),
    A(P, 'TS-CDS-018', 'TS-CDS', {
      B: 'Lab Review', C: 'Functional',
      D: 'Verify that a hypertension refill with an uploaded BMP image shows the image on the case with the 90-day supply, and one without an upload shows no image',
      E: 'Two hypertension refill visits: one with a BMP image uploaded and 90 days chosen, one with no upload',
      F: '1. Open the refill with the upload and read the lab section and the order\n2. Open the refill without the upload and read the same areas',
      G: 'Patient: Daniel Okafor, DOB 1968-09-03, hypertension, lisinopril 10 mg once daily; BMP image (synthetic lab report)',
      H: '1. The first case shows the BMP image and a 90-day supply\n2. The second case shows the self-reported lab answers, no image and no 90-day supply\n3. Neither visit was stopped for a missing upload',
      I: 'P2', J: 'Partially Automatable' }),
  ] } ] },

  // ------------------------------------------------------------------ provider: prescriptions
  { key: 'ECURA-404', qs: [ { q: 1, items: [
    M(P, 'TS-ERX-003', 'H', '1. Edit Rx lists the condition\'s alternative medications with directions and quantity; the patient\'s choice is marked "Original selection"\n2. The chosen medication replaces the order\n3. Before transmission the medication, strength (from the Medication Library), directions, quantity, refills and duration can all be edited'),
    A(P, 'TS-ERX-003', 'TS-ERX', {
      B: 'Edit Order', C: 'Functional',
      D: 'Verify that the physician can edit strength, directions, quantity, refills and duration before transmission and the pharmacy receives the edited values',
      E: 'A pending visit with a pre-filled order',
      F: '1. Open the order before approval\n2. Change the strength to another Medication Library strength, then directions, quantity, refills and duration\n3. Approve and transmit\n4. Read the prescription in the ScriptSure sandbox',
      G: 'Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; nitrofurantoin 100 mg capsule, "Take 1 capsule by mouth twice daily for 5 days", quantity 10, refills 0 → quantity 14, duration 7 days',
      H: '1. Each field can be edited; strength can be chosen only from the Medication Library\n2. The transmitted prescription carries exactly the edited values\n3. The original order and the edits are kept in the audit trail',
      I: 'P1', J: 'Partially Automatable' }),
  ] } ] },
  { key: 'ECURA-405', qs: [ { q: 1, items: [
    M(P, 'TS-ERX-007', 'H', '1. The clarification request is sent to the patient\n2. Clarification is optional: the physician can also approve the changed medication directly (TS-ERX-006), and the system does not force a clarification for a material change'),
  ] } ] },
  { key: 'ECURA-407', qs: [ { q: 1, items: [ C(['provider TS-VIS-098', 'TS-VIS-001'], 'no re-authentication or 2FA before approving') ] }, { q: 2, items: [
    M(P, 'TS-ERX-048', 'D', 'Verify that no re-authentication is asked before an approved or edited prescription is transmitted, and that the licensure check runs before transmission'),
    M(P, 'TS-ERX-048', 'F', '1. Open a pending case and tick the acknowledgment\n2. Select Approve & Prescribe, then Approve & transmit prescription\n3. Check that no "Confirm it\'s you" step asks for a password or code\n4. Repeat through Edit Rx → Confirm & send updated prescription\n5. Repeat on a visit whose state licence has expired'),
    M(P, 'TS-ERX-048', 'H', '1. No "Confirm it\'s you" or second-factor prompt appears before an approved or edited prescription is transmitted\n2. Nothing is transmitted and no charge is taken before the approval is confirmed\n3. When the patient\'s state has no active licence, transmission is blocked'),
  ] } ] },
  { key: 'ECURA-409', qs: [ { q: 5, items: [ C(['provider TS-ERX-016 (updated under ECURA-353 Q2)', 'TS-ERX-012', 'TS-ERX-019'], 'charge first, then transmit; unresolved failure refunded in full') ] } ] },
  { key: 'ECURA-410', qs: [
    { q: 1, items: [ C(['provider TS-ERX-020'], 'note set and edited per condition in Configuration') ] },
    { q: 2, items: [
      M(P, 'TS-ERX-020', 'H', '1. The note is saved without a release\n2. The saved note is added to the prescription sent for that condition\n3. Only the Super Admin can edit the note'),
      A(P, 'TS-ERX-020', 'TS-ERX', {
        B: 'Pharmacy Notes', C: 'Security',
        D: 'Verify that a Physician or Staff user cannot edit a condition\'s pharmacy note, on screen or by direct request',
        E: 'Physician (not Super Admin) and Staff accounts; a condition with a saved pharmacy note',
        F: '1. As each role, open the condition\'s pharmacy note in Configuration\n2. Send a save request for the note directly with each session\n3. As the Super Admin, read the note',
        G: `${PHYS}; ${STAFF}\nNote: "Asynchronous telehealth encounter. Dispense as written per listed directions."`,
        H: '1. Neither role can edit or save the note on screen\n2. Both direct save requests are refused\n3. The stored note is unchanged',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-411', qs: [ { q: 4, items: [
    M(P, 'TS-ERX-026', 'H', `1. The replacement is shown as the final prescription\n2. The patient receives the SMS ${CORRECTION_SMS}`),
  ] } ] },
  { key: 'ECURA-412', qs: [ { q: 1, items: [
    M(P, 'TS-ERX-010', 'E', 'A pending visit, prescription not transmitted; the patient has asked by message to change the pharmacy'),
    M(T, 'TS-PORTAL-074', 'D', 'A pharmacy change on a visit under review is asked for by message, and the Physician applies it before sending the prescription'),
    M(T, 'TS-PORTAL-074', 'F', '1. Open the visit and look for a pharmacy change control\n2. Send a "Change pharmacy" message on the visit\n3. Physician changes the pharmacy and approves'),
    M(T, 'TS-PORTAL-074', 'H', 'No self-service pharmacy change is offered on the submitted visit; after the message the Physician changes it and the prescription is sent to Maple Street Pharmacy (see EPIC-FUL-US-004)'),
    M(T, 'TS-FUL-017', 'D', 'A pharmacy change asked for by message just as the Physician sends the prescription leaves one consistent pharmacy on visit and prescription'),
    M(T, 'TS-FUL-017', 'F', '1. Patient sends a "Change pharmacy" message on the waiting visit\n2. At the same moment the Physician sends the prescription\n3. Compare visit, case and prescription'),
    M(T, 'TS-FUL-017', 'H', 'The patient has no self-service change on the submitted visit; the prescription went to exactly one pharmacy, the one set on the visit when the Physician sent it, and the visit shows that same pharmacy.'),
  ] } ] },

  // ------------------------------------------------------------------ provider: messaging
  { key: 'ECURA-416', qs: [
    { q: 2, items: [
      M(P, 'TS-MSG-037', 'D', 'Verify that topics the Messaging Reference marks priority carry Priority in the inbox, and check the sort order once the rule is confirmed'),
      M(P, 'TS-MSG-037', 'H', '1. The rash thread (Side effect – rash, ESCALATE PRIORITY in the Messaging Reference) carries Priority; threads on non-priority topics do not\n2. Order follows the confirmed rule (oldest first or priority first — OQ-w4-01)'),
    ] },
    { q: 3, items: [
      M(P, 'TS-MSG-040', 'D', 'Verify that Staff see only admin and support threads (payment, pharmacy, technical) in Messages and no clinical thread'),
      M(P, 'TS-MSG-040', 'E', 'A staff account; threads on payment, pharmacy, technical, clinical and reopen-request topics'),
      M(P, 'TS-MSG-040', 'F', '1. Sign in as staff\n2. Open Messages from the menu and read the list\n3. Open the clinical thread by its direct link'),
      M(P, 'TS-MSG-040', 'G', `${STAFF}; clinical thread ESC-20461`),
      M(P, 'TS-MSG-040', 'H', '1. Staff see the payment, pharmacy and technical threads\n2. Clinical threads, including reopen requests, are not listed\n3. The clinical thread\'s direct link shows no content'),
    ] },
  ] },
  { key: 'ECURA-418', qs: [ { q: 2, items: [
    M(P, 'TS-MSG-055', 'D', 'Verify the reopen boundary at the end of the 7-day messaging window, counted from visit approval'),
    M(P, 'TS-MSG-055', 'F', '1. Try to reopen at 6 days 23 hours 59 minutes after approval\n2. Try again at 7 days 0 hours 1 minute after approval'),
    M(P, 'TS-MSG-055', 'G', 'Window: messaging opens at submission; the 7 days count from approval (visit approved 2026-11-04 10:00 ET)'),
  ] } ] },
  { key: 'ECURA-419', qs: [ { q: 3, items: [ C(['provider TS-MSG-012', 'patient TS-CLAR-004', 'TS-NOTIF-002'], 'request in the portal; SMS carries no details') ] } ] },
  { key: 'ECURA-420', qs: [
    { q: 2, items: [
      M(P, 'TS-MSG-073', 'D', 'Verify that "not feeling better" on Day 1–2 gets the intake-routed expected-timeline reply, and on Day 3+ or after the course goes to physician review'),
      M(P, 'TS-MSG-073', 'F', '1. Send "Symptoms not improving" on day 2 after the start\n2. Send it on day 3'),
      M(P, 'TS-MSG-073', 'G', 'Threshold per Messaging Reference §1: Day 1–2 intake-routed; Day 3+ or course finished escalate (or the condition\'s own branch where given)'),
      M(P, 'TS-MSG-073', 'H', '1. On day 2 the expected-timeline reply is sent with the patient\'s name and medication\n2. On day 3 the message goes to physician review'),
    ] },
    { q: 3, items: [
      M(P, 'TS-MSG-077', 'D', 'Verify that orange or red urine with Pyridium gets the intake-routed expected-side-effect reply'),
      M(P, 'TS-MSG-077', 'H', '1. The pre-written expected-side-effect education reply is sent\n2. The physician is notified and the thread locks\n3. The thread is not placed in the physician review queue'),
    ] },
    { q: 4, items: [
      M(P, 'TS-MSG-015', 'H', '1. The automatic reply is sent\n2. Its variables are filled\n3. The physician gets a notification only; the thread locks and is not placed in the physician queue'),
    ] },
  ] },
  { key: 'ECURA-421', qs: [ { q: 3, items: [
    M(P, 'TS-MSG-019', 'H', '1. Super Admin can change routing\n2. Physician and staff cannot change routing on screen, and their direct save requests are refused; a denied save changes nothing'),
  ] } ] },
  { key: 'ECURA-422', qs: [ { q: 1, items: [
    A(P, 'TS-MSG-085', 'TS-MSG', {
      B: 'Emergency Events', C: 'Integration',
      D: 'Verify that an intake hard stop creates no visit and nothing in the queue, and keeps only an audit entry',
      E: 'A patient reaches an intake hard stop before submitting',
      F: '1. As the patient, answer to trigger a hard stop\n2. As the physician, open Pending review, Referral issued and the patient\'s facesheet\n3. Open the audit log',
      G: 'Patient: Theo Hartman, DOB 1990-07-14, theo.hartman@example.com; hard stop answer on the UTI intake',
      H: '1. No visit is created and no emergency event appears in the queue or on the facesheet\n2. The audit log has one entry with date, condition and stop reason\n3. No answers are saved',
      I: 'P1', J: 'Partially Automatable' }),
  ] } ] },
  { key: 'ECURA-423', qs: [
    { q: 1, items: [ C(['provider TS-MSG-015 (updated under ECURA-420 Q4)'], 'notified only; not escalated') ] },
    { q: 3, items: [
      M(P, 'TS-MSG-093', 'D', 'Verify that the monthly sample is drawn at random from intake-routed threads and each review is recorded as Correct or Error with a note'),
      M(P, 'TS-MSG-093', 'F', '1. Open the monthly sample twice from a fresh seed and compare the threads drawn\n2. Mark one thread Correct and one Error with a note\n3. Read the progress'),
      M(P, 'TS-MSG-093', 'H', '1. The sample is drawn at random from that month\'s intake-routed threads\n2. Each review is saved as Correct or Error with its note\n3. Progress becomes "2 of 20 reviewed"'),
    ] },
  ] },
  { key: 'ECURA-425', qs: [ { q: 1, items: [
    M(P, 'TS-MSG-103', 'G', 'Four submissions on a Sunday (review hours apply 7 days a week)'),
    M(P, 'TS-MSG-103', 'H', '1. 12:59am gets B1\n2. 1:00am gets A2\n3. 6:59am gets A2\n4. 7:00am gets B1 (7:00am inclusive, 1:00am exclusive)'),
  ] } ] },

  // ------------------------------------------------------------------ provider: payments
  { key: 'ECURA-428', qs: [
    { q: 2, items: [
      M(P, 'TS-PAY-024', 'G', 'Reasons: duplicate charge; unresolved prescription transmission failure; other error that stops delivery'),
      M(P, 'TS-PAY-024', 'H', '1. Requests at 47 h 59 min and 48 h 00 min reach the Refund section\n2. No request can be made at 48 h 01 min or on the $0 visit\n3. Each of the three qualifying reasons can be used; the inclusive boundary at exactly 48 h is TBD — OQ-w3-29'),
    ] },
    { q: 4, items: [
      M(P, 'TS-PAY-025', 'H', '1. Both decisions are recorded with the user and time\n2. Only the Super Admin can decide refunds'),
      A(P, 'TS-PAY-025', 'TS-PAY', {
        B: 'Refund Review', C: 'Security',
        D: 'Verify that a Physician or Staff user cannot approve, decline or issue a refund, on screen or by direct request',
        E: 'Physician (not Super Admin) and Staff accounts; one open refund request and one charged visit',
        F: '1. As Staff, open the refund request and look for Approve, Decline and Refund\n2. Send approve, decline and refund requests directly with the staff session\n3. Repeat 2 with the physician session\n4. Check the processor sandbox',
        G: `${PHYS}; ${STAFF}\nRequest: Owen Castillo, $39.99, "Duplicate charge"; charged visit: Grace Huang, $39.99`,
        H: '1. Staff can view the request but get no decision or refund action\n2. Every direct request from either role is refused\n3. No refund reaches the processor and the request stays requested',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-429', qs: [ { q: 2, items: [ C(['provider TS-PAY-010', 'TS-NFR-010'], 'Super Admin opens the ledger; physician refused') ] } ] },
  { key: 'ECURA-431', qs: [ { q: 2, items: [
    M(P, 'TS-VIS-007', 'H', '1. The case shows that card details were updated (badge "Card details updated" with the card and amount)\n2. The physician can run the payment from the provider portal (control location TBD — OQ-w2-05)\n3. The charge is the price shown when the visit started ($39.99); once it succeeds the prescription is sent and the visit completes as a normal approval'),
  ] } ] },
  { key: 'ECURA-432', qs: [
    { q: 1, items: [
      M(P, 'TS-PAY-016', 'H', '1. Both refunds are issued\n2. The internal note is optional\n3. The reason list is Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, and Other (with a note)'),
    ] },
    { q: 4, items: [
      M(P, 'TS-PAY-016', 'E', 'Super Admin signed in; a charged visit not yet refunded'),
      M(P, 'TS-PAY-018', 'D', 'Verify that the refund shows in the Refunds tab as refunded and issued by the Super Admin without a request, and in the patient\'s Payments and receipt'),
      M(P, 'TS-PAY-018', 'H', '1. The refund is listed as refunded, marked issued without a request, with the Super Admin who issued it and when\n2. The patient\'s Payments and receipt show the refund\n3. Whether the patient is notified is TBD — OQ-w3-37'),
    ] },
  ] },

  // ------------------------------------------------------------------ provider: audit and platform
  { key: 'ECURA-436', qs: [ { q: 1, items: [
    M(P, 'TS-AUD-014', 'D', 'Verify that audit entries are kept permanently and never purged'),
    M(P, 'TS-AUD-014', 'G', 'Retention: permanent — never purged (Dev Spec §7.2)'),
    M(P, 'TS-AUD-014', 'H', '1. No purge job or retention rule removes audit entries\n2. The configured policy is permanent retention'),
    M(P, 'TS-AUD-031', 'D', 'Verify that seeded audit entries older than 6 years are still kept after the retention job runs'),
    M(P, 'TS-AUD-031', 'F', '1. Seed audit entries aged 6 years minus 1 day, exactly 6 years and 7 years\n2. Run the retention job\n3. Search the audit log for all three entries'),
    M(P, 'TS-AUD-031', 'G', 'Seeded entry ages: 6 years − 1 day; 6 years; 7 years'),
    M(P, 'TS-AUD-031', 'H', '1. All three entries are still listed after the job runs\n2. None can be edited or deleted\n3. Audit entries are kept permanently, never removed after 6 years'),
  ] } ] },
  { key: 'ECURA-476', qs: [ { q: 2, items: [
    M(P, 'TS-NFR-027', 'H', '1. Versioning is enabled\n2. The earlier version can be recovered\n3. When an ID or selfie is replaced at re-verification, the earlier image is kept as a prior version'),
  ] } ] },
  { key: 'ECURA-477', qs: [
    { q: 1, items: [ M(P, 'TS-NFR-029', 'H', '1. The text reads exactly "Encrypted and processed securely. Ecura Health does not store your card number."') ] },
    { q: 3, items: [
      M(P, 'TS-NFR-031', 'H', '1. Charge and refund were made against the token\n2. Ecura records the amount and the processor reference for each\n3. No authorization hold was placed when the card was saved; the only charge is the one at approval (PCI scope: TBD — OQ-w6-32)'),
      M(T, 'TS-PAY-001', 'H', 'Card is saved to the patient account (brand, last 4, expiry). No charge and no authorization hold appear in Payments or at the processor; visit payment status shows not charged yet.'),
    ] },
  ] },
  { key: 'ECURA-478', qs: [
    { q: 1, items: [ M(P, 'TS-NFR-010', 'H', '1. Each request returns an access error and no data\n2. Permissions follow the role model: Physician decides, prescribes and messages for assigned patients with no questionnaire editing, analytics, ledger, configuration or team management; Staff see no questionnaire answers, photos, ID images, prescriptions or clinical notes; Super Admin has everything') ] },
    { q: 2, items: [ C(['provider TS-QUE-063', 'TS-MSG-042'], 'physician sees only assigned patients (all assigned to Dr. Perez at launch)') ] },
  ] },

  // ------------------------------------------------------------------ patient
  { key: 'ECURA-440', qs: [
    { q: 2, items: [
      M(T, 'TS-MSG-014', 'E', 'Approved visit with a controllable clock; the 7 days count from approval (messaging opened at submission)'),
      M(T, 'TS-MSG-050', 'D', 'Messaging opens at submission and the 7-day window counts from visit approval'),
      M(T, 'TS-MSG-050', 'F', '1. Note the submission and approval dates of the visit\n2. Send a message before approval and again 7 days after submission\n3. Send at approval + 6 days 23:59 and at approval + 7 days 00:01'),
      M(T, 'TS-MSG-050', 'G', `${PRIYA}; visit submitted 2026-11-02 21:00 ET, approved 2026-11-04 10:00 ET`),
      M(T, 'TS-MSG-050', 'H', 'Messages before approval and 7 days after submission are sent; at approval + 6 days 23:59 sending works; at approval + 7 days 00:01 new message is disabled with the in-person follow-up disclaimer. The same rule applies to every visit.'),
    ] },
    { q: 3, items: [
      M(T, 'TS-MSG-019', 'H', 'No reply states a hard-coded time; physician-review replies show the computed review ETA. The follow-up review target is within 2 hours of physician notification during review hours (Messaging Reference §5).'),
    ] },
  ] },
  { key: 'ECURA-443', qs: [
    { q: 1, items: [
      M(T, 'TS-ELIG-050', 'H', 'Note states nothing is charged now and the fee is charged only on approval; no charge occurs. The card is asked for later, after the questionnaire is accepted (photos > ID > home address > pharmacy > card).'),
      M(T, 'TS-PAY-062', 'D', 'The card is collected after the questionnaire is accepted, as the last step before submission, for each visit type'),
      M(T, 'TS-PAY-062', 'F', '1. Work through a new visit and note where the card step falls\n2. Work through a work or school note visit and note where it falls\n3. Select "Submit visit" on the payment step'),
      M(T, 'TS-PAY-062', 'H', 'On both visit types the order is photos (where required) > ID > home address > pharmacy > card, after the questionnaire is accepted; "Submit visit" on the payment step is the final submission and no card is asked for before screening passes.'),
    ] },
    { q: 2, items: [ C(['patient TS-PAY-001 (updated under ECURA-477 Q3)'], 'saved card, no hold; charge on approval') ] },
    { q: 4, items: [
      M(T, 'TS-PAY-014', 'D', 'Approval of a refill visit charges $39.99'),
      M(T, 'TS-PAY-014', 'H', 'Card charged once at $39.99, the same as a New Visit.'),
      M(T, 'TS-WEB-019', 'G', 'Refill: $39.99; note add-on price still open (OQ-s1-05)'),
    ] },
  ] },
  { key: 'ECURA-447', qs: [ { q: 1, items: [
    M(T, 'TS-PAY-051', 'D', 'Refund reasons offered are duplicate charge, unresolved prescription transmission failure and other error that stops delivery; dissatisfaction is not offered'),
    M(T, 'TS-PAY-051', 'F', '1. Open Request refund\n2. Read the reason list\n3. Submit once with each offered reason (three visits)'),
    M(T, 'TS-PAY-051', 'G', 'Reasons: Duplicate charge; Unresolved prescription transmission failure; Other error that stops delivery'),
    M(T, 'TS-PAY-051', 'H', 'Exactly the three reasons are offered; no "dissatisfied with medication" option; each reason submits.'),
  ] } ] },
  { key: 'ECURA-448', qs: [ { q: 3, items: [
    M(T, 'TS-PORTAL-006', 'G', `${ELENA}; acne visit submitted at 10:00 ET inside review hours (7am–1am ET, 7 days a week)`),
    M(T, 'TS-PORTAL-009', 'E', 'Review hours 7am–1am ET, 7 days a week (7:00am inclusive, 1:00am exclusive); clock control available'),
    M(T, 'TS-PORTAL-009', 'F', '1. Submit visits at 6:59am, 7:00am, 7:01am, 12:59am, 1:00am and 1:01am ET\n2. Check the expected review time on each visit and confirmation screen'),
    M(T, 'TS-PORTAL-009', 'H', '7:00am, 7:01am and 12:59am show "typically within 2 hours"; 6:59am, 1:00am and 1:01am show {review_eta}.'),
    M(T, 'TS-FUL-063', 'E', 'Review hours 7am–1am ET, 7 days a week (7:00 inclusive, 1:00 exclusive)'),
    M(T, 'TS-FUL-063', 'H', '06:59 → A2; 07:00 → B1; 00:59 → B1; 01:00 → A2.'),
    M(T, 'TS-NOTIF-014', 'E', 'Review hours 7am–1am ET, 7 days a week'),
    M(T, 'TS-NOTIF-017', 'E', 'Review hours 7am–1am ET, 7 days a week (7:00am inclusive, 1:00am exclusive)'),
    M(T, 'TS-NOTIF-017', 'H', 'Each submission gets B1 inside the hours and A2 outside: 6:59am A2, 7:00am B1, 12:59am B1, 1:00am A2, 1:01am A2.'),
    A(T, 'TS-PORTAL-006', 'TS-PORTAL', {
      B: 'Visit Status Tracking', C: 'Functional',
      D: 'A visit submitted on a Saturday or Sunday inside 7am–1am ET is treated as inside review hours',
      E: 'Clock set to a Saturday and then a Sunday at 11:00 ET',
      F: '1. Submit a visit on the Saturday\n2. Submit another on the Sunday\n3. Open each visit and the submission email',
      G: `${ELENA}; acne visit Saturday 2026-11-07 11:00 ET; UTI visit Sunday 2026-11-08 11:00 ET`,
      H: 'Both visits show "typically within 2 hours" and receive the B1 email; neither is treated as outside hours because of the weekend.',
      I: 'P2', J: 'Automatable' }),
  ] } ] },
  { key: 'ECURA-449', qs: [ { q: 2, items: [ C(['patient TS-FUL-094'], 'Personalized Notes built as written in CIF v7') ] } ] },
  { key: 'ECURA-450', qs: [ { q: 1, items: [ C(['patient TS-PORTAL-038'], '"New Visit", "Bridge Refill", "Work or School Note"') ] } ] },
  { key: 'ECURA-453', qs: [
    { q: 1, items: [ C(['patient TS-REF-028', 'TS-REF-029'], 'device location, ZIP fallback, no list without ZIP') ] },
    { q: 2, items: [ C(['patient TS-REF-014', 'TS-REF-050'], 'ER, Urgent Care, PCP; no Specialist appears in any patient scenario') ] },
    { q: 3, items: [ C(['patient TS-REF-041', 'TS-REF-022', 'TS-REF-023'], 'no trigger disclosed; only the physician\'s own note') ] },
  ] },
  { key: 'ECURA-454', qs: [ { q: 1, items: [ C(['patient TS-REF-015', 'TS-REF-034'], 'PDF downloadable from the portal') ] } ] },
  { key: 'ECURA-455', qs: [ { q: 1, items: [
    M(T, 'TS-PORTAL-069', 'D', 'A new visit reuses information already on file: medical history is shown for confirmation, profile data and ID are reused, and pregnancy is asked fresh'),
    M(T, 'TS-PORTAL-069', 'E', 'Patient with a past paid visit 5 months ago, ID verified then, preferred pharmacy and a default card saved'),
    M(T, 'TS-PORTAL-069', 'F', '1. Start a new visit\n2. Go through the steps\n3. Note which items are shown for confirmation, which are reused silently and which are asked fresh'),
    M(T, 'TS-PORTAL-069', 'H', 'Allergies, medications, medical conditions and height/weight are shown for confirmation; DOB and sex at birth come from the profile; pregnancy/breastfeeding is asked fresh; the ID is reused (verified under 2 years ago); the preferred pharmacy and default card are pre-selected.'),
  ] } ] },
  { key: 'ECURA-458', qs: [ { q: 2, items: [
    M(T, 'TS-PORTAL-085', 'D', '"Cancel my visit" is offered as a structured message topic, with a confirmation step, while no Physician decision has been made'),
    M(T, 'TS-PORTAL-085', 'E', 'Visits in Submitted and Under review'),
    M(T, 'TS-PORTAL-085', 'F', '1. Open New message for each waiting visit\n2. Look for the "Cancel my visit" topic\n3. Choose it and read the next screen'),
    M(T, 'TS-PORTAL-085', 'H', '"Cancel my visit" is offered as a message topic on both; choosing it asks the patient to confirm before anything is cancelled, and there is no separate cancel button (Clarification requested state pending OQ-s5-28)'),
    M(T, 'TS-PORTAL-091', 'F', '1. Choose the "Cancel my visit" message topic\n2. Double-click Confirm'),
  ] } ] },
  { key: 'ECURA-459', qs: [ { q: 1, items: [
    M(T, 'TS-PORTAL-095', 'H', 'New-message option disabled; disclaimer recommends in-person follow-up (the window counted 7 days from approval)'),
  ] } ] },
  { key: 'ECURA-460', qs: [ { q: 2, items: [ C(['patient TS-INTAKE-110', 'TS-INTAKE-178'], 'note part charged only when issued; visit fee only on approval') ] } ] },
  { key: 'ECURA-463', qs: [ { q: 2, items: [
    M(T, 'TS-NOTIF-004', 'H', `An SMS is sent reading exactly ${REJECT_SMS}; it names no condition or medication.`),
  ] } ] },
  { key: 'ECURA-464', qs: [
    { q: 1, items: [
      M(T, 'TS-NOTIF-018', 'H', 'B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. A Bridge Refill approval states $39.99 as well; the note add-on amount is still open (OQ-s6-05).'),
    ] },
    { q: 3, items: [
      M(T, 'TS-NOTIF-023', 'D', 'Approval email may name the condition, medication and pharmacy, and carries the after-visit summary PDF'),
      M(T, 'TS-NOTIF-023', 'H', 'The B2 email may name the condition, medication and pharmacy as Dr. Perez\'s templates do; the SMS for the same event names none of them. The after-visit summary PDF is attached to the email and also downloadable from the visit in the portal.'),
    ] },
    { q: 4, items: [ C(['patient TS-NOTIF-023 (updated under Q3)'], 'AVS attached and in the portal') ] },
  ] },
  { key: 'ECURA-465', qs: [ { q: 1, items: [
    M(T, 'TS-NOTIF-028', 'H', `Portal shows the replacement; the patient receives the SMS ${CORRECTION_SMS}`),
  ] } ] },
  { key: 'ECURA-466', qs: [ { q: 1, items: [
    M(T, 'TS-NOTIF-029', 'H', 'Text updates show off; no SMS sent. SMS consent is asked in notification preferences at account activation (editable later in the profile) and is optional (see TS-FUL-041, TS-AUTH-084).'),
  ] } ] },
  { key: 'ECURA-467', qs: [
    { q: 1, items: [ C(['provider TS-MSG-103 (updated under ECURA-425)', 'patient new TS-PORTAL scenario under ECURA-448'], 'review hours 7 days a week') ] },
    { q: 3, items: [ C(['patient TS-MSG-047', 'provider TS-MSG-049'], 'internal field rename has no patient-facing step; prohibited wording already tested') ] },
  ] },
  { key: 'ECURA-470', qs: [
    { q: 2, items: [
      M(T, 'TS-RET-016', 'H', 'Shorter questionnaire; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.'),
    ] },
    { q: 3, items: [
      A(T, 'TS-RET-016', 'TS-RET', {
        B: 'Recurrence & return visits', C: 'Functional',
        D: 'Changing a pre-filled medication or weight on the follow-up questionnaire re-runs the interaction and weight-based rules on the confirmed values',
        E: 'Prior UTI visit 2 months ago with no flags; follow-up questionnaire open',
        F: '1. Add a medication that the UTI CIF flags for interaction to the pre-filled list\n2. Change the pre-filled weight to a value that crosses a weight-based rule\n3. Submit',
        G: `${MAYA}; UTI follow-up with a medication from the UTI CIF interaction list; second follow-up for a condition with a CIF weight/BMI rule`,
        H: 'The interaction rule and the weight/BMI rule fire on the confirmed list and weight exactly as on a full intake; the flag or outcome they set reaches the visit, and the profile is updated after submission.',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-471', qs: [ { q: 3, items: [
    M(T, 'TS-RET-014', 'H', 'New visit starts for the same condition and is charged the full $39.99, only on approval (entry point and linking to the declined visit TBD — OQ-s3-34).'),
  ] } ] },
  { key: 'ECURA-482', qs: [
    { q: 1, items: [
      M(T, 'TS-INTAKE-169', 'H', 'GAD-2 (2 questions, last 2 weeks, 0–3 each, with 1 labelled "Several days" and 2 "More than half the days") appears below the anxiety question; PHQ-2 appears below the depression question with the same labels; both disappear when the answers are cleared.'),
    ] },
    { q: 3, items: [
      M(T, 'TS-INTAKE-170', 'D', 'Screen total of 3 or more refers to primary care (PCP), with the 988 line only for thoughts of self-harm; 2 or less continues; the patient never sees the score'),
      M(T, 'TS-INTAKE-170', 'H', 'Total 2 → visit continues; total 3 or 6 → In-Person Care Recommendation at PCP level with the anxiety (or depression) message; the 988 line is added only when the patient reports thoughts of self-harm; no score or positive/negative label is shown to the patient at any point.'),
    ] },
  ] },
];
};
