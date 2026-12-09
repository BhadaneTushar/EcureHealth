// Batch 8, part c (2026-12-07): story items for the stories in input-8c.json (AC updated after the question answers).
// Used by build-changes-8.js. Old text comes from live-snapshot.json.
// M = rewrite one cell; R = find-and-replace inside the live text of one cell (throws when the text is not found);
// A = add a row after an anchor; C = already covered / no change (preview only).
// Still open, so not changed: retention periods per launch state, SMS log retention period, card-charge SMS wording.
module.exports = ({ M, A, C, P, T, cell }) => {
const R = (book, id, column, pairs) => {
  let t = cell(book, id, column);
  for (const [from, to] of pairs) {
    if (!t.includes(from)) throw new Error(`R ${book} ${id} ${column}: text not found: ${from}`);
    t = t.split(from).join(to);
  }
  return M(book, id, column, t);
};

const DANIEL = 'Daniel Reyes, DOB 1986-09-03, currently in Ohio, mobile (614) 555-0187, daniel.reyes@example.com';
const PRIYA_N = 'Priya Natarajan, DOB 1993-02-17, currently in Texas, mobile (512) 555-0163, priya.natarajan@example.com';
const ELENA = 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187';
const MAYA = 'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142';
const PRIYA_R = 'Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI';
const EXPIRED_MSG = '"This visit expired because it wasn\'t finished. Please start a new visit."';
const RX_UPDATED = '"Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."';

return [
  { key: 'ECURA-462', title: 'Save and resume, expiry of an unfinished visit', qs: [
    { q: 'The patient re-confirms the current state on every resume', items: [
      R(T, 'TS-PORTAL-108', 'F', [['2. Check the step opened and earlier answers', '2. Re-confirm the current state when asked\n3. Check the step opened and earlier answers']]),
      M(T, 'TS-PORTAL-108', 'H', 'On every resume the patient is asked to re-confirm the current state; each visit then opens at the exact step where the patient stopped; earlier answers are kept'),
      M(T, 'TS-INTAKE-136', 'H', 'Portal home shows the unfinished visit with the steps remaining; on resuming, the patient re-confirms the current state and the visit opens at step 5 with the step 1–4 answers kept; the visit is not charged and does not reach the Physician queue.'),
      M(T, 'TS-AUTH-062', 'H', 'The patient re-confirms the current state on resuming; the unfinished visit opens with the three answers restored from the draft and the patient continues from where they stopped.'),
      M(T, 'TS-PORTAL-122', 'H', 'The unfinished visit is clearly shown on the dashboard with a way back into it; the patient re-confirms the current state and the visit reopens at the exact step the patient left, so nobody has to find their place by clicking through from the beginning.'),
      M(T, 'TS-INTAKE-155', 'H', 'The patient re-confirms the current state, then the visit reopens at the exact step where the patient stopped with the earlier answers intact, so a long questionnaire is never lost to one interruption.'),
    ] },
    { q: 'An unfinished visit is kept for 14 days and then expires', items: [
      A(T, 'TS-PORTAL-122', 'TS-PORTAL', {
        B: 'Unfinished Visit', C: 'Functional',
        D: 'An unfinished visit is kept for 14 days and then expires, and opening an expired visit shows the expiry message',
        E: 'Two unfinished visits whose age can be controlled (clock control or seeded dates)',
        F: '1. Open the first visit 13 days after it was left unfinished and re-confirm the current state\n2. Open the second visit more than 14 days after it was left unfinished\n3. Read what is shown',
        G: `${ELENA}; unfinished UTI visits aged 13 days and 15 days`,
        H: `1. The 13-day-old visit is still kept and resumes at the step where the patient stopped\n2. The 15-day-old visit has expired and opening it shows ${EXPIRED_MSG}`,
        I: 'P2', J: 'Partially Automatable' }),
    ] },
    { q: 'No automated follow-up to patients who drop off mid-process', items: [
      A(T, 'TS-PORTAL-122', 'TS-PORTAL', {
        B: 'Unfinished Visit', C: 'Functional',
        D: 'No automated follow-up is sent to a patient who drops off mid-process',
        E: 'Patient with SMS consent and email updates on; a visit left unfinished; clock control',
        F: '1. Leave a visit unfinished\n2. Advance the clock past 14 days\n3. Check the email inbox and the phone for any follow-up about the unfinished visit',
        G: `${ELENA}; UTI visit left at the Pharmacy step`,
        H: 'No automated follow-up email or SMS is sent about the unfinished visit.',
        I: 'P3', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-463', title: 'Visit status texts', qs: [
    { q: 'A text is sent when a prescription is corrected after transmission', items: [
      M(T, 'TS-NOTIF-005', 'D', 'Prescription corrected after transmission triggers an SMS that does not name the medication'),
      M(T, 'TS-NOTIF-005', 'F', '1. Physician corrects the transmitted prescription\n2. Read the SMS'),
      M(T, 'TS-NOTIF-005', 'H', `SMS ${RX_UPDATED} is sent and contains no medication name.`),
    ] },
    { q: 'Texts for clarification reminders, failed payment, new Physician reply and refund outcome', items: [
      M(T, 'TS-NOTIF-011', 'D', 'Clarification reminders, a failed payment, a new Physician reply and a refund outcome each send a text with no details'),
      M(T, 'TS-NOTIF-011', 'F', '1. Leave a clarification unanswered to the 24-hour and 48-hour reminders\n2. Cause a payment to fail\n3. Send a Physician reply\n4. Record a refund outcome\n5. Read each text and count it toward the 24-hour limit (space the events so the limit is not exceeded)'),
      M(T, 'TS-NOTIF-011', 'H', 'A text is sent for the 24-hour reminder, the 48-hour reminder, the failed payment, the new Physician reply and the refund outcome; each counts toward the limit of 3 texts in any 24-hour period and contains no details.'),
    ] },
    { q: 'Card charge text and no PHI in texts', items: [
      C(['TS-NOTIF-006', 'TS-NOTIF-008', 'TS-NOTIF-010', 'TS-PAY-042', 'TS-MSG-100'], 'Card charge text, no health detail and STOP handling already covered; no wording is given for the card charge text.'),
    ] },
  ] },

  { key: 'ECURA-464', title: 'Visit event emails', qs: [
    { q: 'Approved email for a visit with a note add-on', items: [
      M(T, 'TS-NOTIF-018', 'H', 'B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. A Bridge Refill approval states $39.99 as well.'),
      A(T, 'TS-NOTIF-018', 'TS-NOTIF', {
        B: 'Email', C: 'Functional',
        D: 'Approved email for a visit with a note add-on shows each charged item and the total, and omits a note that was not issued',
        E: 'Two acute visits with a work/school note add-on: one where the note is issued, one where the note is declined',
        F: '1. Approve the first visit and issue the note\n2. Approve the second visit and decline the note\n3. Open both approved emails and read the amounts',
        G: `${MAYA}; visit $39.99, work/school note $14.99`,
        H: '1. The first email shows visit $39.99, work/school note $14.99 and total $54.98\n2. The second email does not list the note that was not issued',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 'Visit-status emails use the Part B wording', items: [
      C(['TS-MSG-026', 'TS-NOTIF-014', 'TS-NOTIF-019', 'TS-NOTIF-020'], 'Stage messages are already compared word for word with the client templates B1–B7, A2 and A3.'),
    ] },
  ] },

  { key: 'ECURA-465', title: 'Prescription sent notice and final medication', qs: [
    { q: 'No separate "medication changed" notice', items: [
      M(T, 'TS-NOTIF-027', 'D', 'Physician changes the patient\'s chosen medication: portal shows the final one, no patient confirmation needed, and only the usual prescription-sent notice is sent'),
      M(T, 'TS-NOTIF-027', 'H', 'Prescription sent without asking the patient; portal shows medication B only; the patient receives the usual prescription-sent notice and no separate "medication changed" notice.'),
      M(P, 'TS-ERX-008', 'D', 'Verify that the patient gets the usual prescription-sent notice for a replaced medication and the portal shows the final prescribed medication, not the original choice'),
      M(P, 'TS-ERX-008', 'H', '1. The patient receives the usual prescription-sent notice and no separate "medication changed" notice\n2. The patient portal shows the final prescribed medication, dosage, instructions and precautions, not the original choice'),
    ] },
    { q: 'Prescription corrections', items: [
      C(['TS-NOTIF-028', 'TS-ERX-026', 'TS-MED-017'], 'Correction SMS wording and final medication in the portal already covered.'),
    ] },
  ] },

  { key: 'ECURA-466', title: 'SMS consent and email preferences', qs: [
    { q: 'Emails still sent, and not sent, when email updates are off', items: [
      M(T, 'TS-NOTIF-032', 'H', 'Preference saved; visit and account emails (decisions, payment failed, receipts, refunds, security) are still sent; no reminder or news emails are sent.'),
      M(T, 'TS-NOTIF-037', 'D', 'With email updates off, visit and account emails are still sent and no reminder or news emails are sent'),
      M(T, 'TS-NOTIF-037', 'F', '1. Turn email updates off in Account > Notifications\n2. Have a visit approved and check the mailbox\n3. Cause a payment to fail and check\n4. Trigger a receipt, a refund and a security email and check\n5. Trigger a reminder email and a news email and check'),
      M(T, 'TS-NOTIF-037', 'G', 'Email updates off; approval, payment failure, receipt, refund, security, reminder and news events'),
      M(T, 'TS-NOTIF-037', 'H', 'The decision, payment failed, receipt, refund and security emails still arrive; no reminder or news email is sent.'),
      M(T, 'TS-NOTIF-044', 'H', 'Optional messages arrive only by the chosen method and not the other; with email updates off, visit and account emails (decisions, payment failed, receipts, refunds, security) are still sent and no reminder or news emails are sent, so a preference never hides a payment failure.'),
    ] },
    { q: 'Consent and preference changes', items: [
      C(['TS-NOTIF-029', 'TS-NOTIF-030', 'TS-NOTIF-031', 'TS-FUL-041', 'TS-AUTH-084'], 'Consent default, single question and settings changes already covered.'),
    ] },
  ] },

  { key: 'ECURA-467', title: 'After-hours reply and unfilled variables', qs: [
    { q: 'The sentence that holds a missing value is dropped', items: [
      M(P, 'TS-MSG-105', 'H', '1. No "{rx_ref_number}" text or blank gap appears\n2. The sentence that holds the missing value is dropped'),
    ] },
    { q: 'After-hours reply and placeholders', items: [
      C(['TS-MSG-017', 'TS-MSG-029', 'TS-MSG-071', 'TS-SET-050', 'TS-NOTIF-021'], 'After-hours reply and no-placeholder rule already covered.'),
    ] },
  ] },

  { key: 'ECURA-468', title: 'Report a medication and request records', qs: [
    { q: 'Report any medication with search-with-suggestions, under Medication question', items: [
      M(T, 'TS-MSG-048', 'D', 'Through the "New medication" sub-option under the Medication question topic, the patient reports a medication not listed, or started since the visit, and it reaches the Physician for review'),
      M(T, 'TS-MSG-048', 'F', '1. Choose the Medication question topic and the "New medication" sub-option\n2. Find the medication with the same search-with-suggestions as the intake medication step and select it\n3. Send\n4. As Physician, check the message center and the visit'),
      M(T, 'TS-MSG-048', 'G', `${PRIYA_R}; medication: sertraline 50 mg; Physician role (project-context Test Credentials)`),
      M(T, 'TS-MSG-048', 'H', 'Any medication can be reported through the search-with-suggestions; the report routes to the Physician for review, is not answered automatically, and the reported medication is recorded on the visit so the Physician sees it at review.'),
    ] },
    { q: '"Send my records" under the General topic with recipient details and visit(s)', items: [
      M(T, 'TS-MSG-010', 'F', '1. Choose the General topic and "Send my records" as the reason\n2. Send\n3. Check the thread and, as Physician, the message center'),
      M(T, 'TS-MSG-049', 'F', '1. Choose the General topic and the "Send my records" sub-option\n2. Supply the receiving clinician name, practice, fax or address, and which visit(s)\n3. Send\n4. As Super Admin, check the request'),
      M(T, 'TS-MSG-049', 'G', `${PRIYA_R}; receiving clinician Dr. Owen Marsh, Lakeside Family Medicine, fax (614) 555-0199; visit: the approved UTI visit`),
      M(T, 'TS-MSG-049', 'H', 'The request is routed to the practice with the receiving clinician name, practice, fax or address and the visit(s); records are not sent automatically.'),
    ] },
    { q: 'Super Admin sends the records; Staff cannot see clinical data; audit log', items: [
      A(P, 'TS-MSG-040', 'TS-MSG', {
        B: 'Message Access', C: 'Security',
        D: 'Verify that a records request is handled by the Super Admin, Staff cannot see clinical data, and the request is recorded in the audit log',
        E: 'A patient has sent a "Send my records" request; Super Admin and Staff accounts exist',
        F: '1. Sign in as Staff and look for the records request and any clinical data\n2. Sign in as the Super Admin, open the request and send the records\n3. Open the audit log and find the records request',
        G: 'Patient: Priya Raman (synthetic); receiving clinician Dr. Owen Marsh, Lakeside Family Medicine, fax (614) 555-0199; roles: Staff and Super Admin (project-context Test Credentials)',
        H: '1. Staff cannot see clinical data\n2. The Super Admin sends the records; nothing was sent automatically\n3. The records request is recorded in the audit log',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-469', title: 'SMS cap and failed texts', qs: [
    { q: 'Rolling 24-hour window; an update over the cap is sent by email', items: [
      M(T, 'TS-NOTIF-009', 'D', 'SMS cap: the 3rd text in a rolling 24 hours is sent, the 4th goes by email instead, and texts resume once the window allows'),
      M(T, 'TS-NOTIF-009', 'F', '1. Generate 3 triggers within 24 hours\n2. Generate a 4th trigger within the same 24 hours\n3. Generate a trigger after midnight but still within 24 hours of the first text\n4. Generate another trigger more than 24 hours after the first text'),
      M(T, 'TS-NOTIF-009', 'G', 'Texts at 09:00, 11:00, 15:00; 4th trigger 18:00 same day; 5th trigger 00:30 next day; next trigger 09:01 next day'),
      M(T, 'TS-NOTIF-009', 'H', 'Texts 1–3 sent; the 18:00 and 00:30 updates are not sent by SMS and are sent by email instead (rolling window, not calendar day); the 09:01 text is sent.'),
      M(T, 'TS-NOTIF-012', 'D', 'An update over the SMS cap is not dropped or held: it is sent by email instead'),
      M(T, 'TS-NOTIF-012', 'F', '1. Trigger a 4th status update\n2. Check the email inbox\n3. Check the phone after the 24-hour window passes'),
      M(T, 'TS-NOTIF-012', 'H', 'The update is sent by email instead; no held SMS arrives after the window.'),
      M(P, 'TS-MSG-101', 'H', '1. The 3rd SMS is sent\n2. The 4th is not sent by SMS and is not dropped or held; it is sent by email instead'),
    ] },
    { q: '2FA codes are exempt from the cap', items: [
      A(T, 'TS-NOTIF-012', 'TS-NOTIF', {
        B: 'SMS', C: 'Functional',
        D: '2FA codes by SMS are exempt from the 3-texts-in-24-hours cap',
        E: 'Patient uses SMS for 2FA and has already received 3 notification texts in the last 24 hours',
        F: '1. Sign out\n2. Sign in with email and password\n3. Check the phone for the code and enter it',
        G: DANIEL,
        H: 'The 2FA code is sent by SMS although the cap is reached, and sign-in completes.',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 'A failed SMS is not retried', items: [
      M(T, 'TS-NOTIF-013', 'D', 'A failed SMS is not retried: it is marked Failed and the update is sent by email right away'),
      M(T, 'TS-NOTIF-013', 'F', '1. Trigger a status update\n2. Check delivery attempts and the status in the SMS log\n3. Check the email inbox'),
      M(T, 'TS-NOTIF-013', 'H', 'Only one SMS attempt is made; it is marked Failed and the update is sent by email right away.'),
    ] },
  ] },

  { key: 'ECURA-471', title: 'Resubmit after decline and recurrence limit', qs: [
    { q: 'Decline dialog checkbox, added line and Start new visit link', items: [
      M(T, 'TS-RET-013', 'E', 'Threshold 3; patient with 2 counted visits and 1 visit declined with "Ask the patient to resubmit" selected'),
      M(T, 'TS-RET-014', 'E', 'Visit declined by Physician with the "Ask the patient to resubmit" checkbox selected'),
      M(T, 'TS-RET-014', 'F', '1. Open the declined visit / decline message\n2. Check for the added line and the Start new visit link\n3. Start the new visit from the link'),
      M(T, 'TS-RET-014', 'H', 'The decline message includes the added line and a Start new visit link; a new visit starts for the same condition, is recognised as a resubmission, and is charged the full $39.99, only on approval.'),
      A(P, 'TS-VIS-066', 'TS-VIS', {
        B: 'Reject a Visit', C: 'Functional',
        D: 'Verify that the decline dialog has an "Ask the patient to resubmit" checkbox that adds a line and a Start new visit link to the decline message',
        E: 'A pending visit is open with the acknowledgment ticked',
        F: '1. Select Reject Visit and a reason\n2. Select "Ask the patient to resubmit"\n3. Confirm the rejection\n4. As the patient, read the decline message',
        G: 'Patient: Ethan Brooks, DOB 1999-11-08, ethan.brooks@example.com (synthetic)',
        H: '1. The dialog has an "Ask the patient to resubmit" checkbox\n2. The decline message to the patient includes an added line and a Start new visit link\n3. The visit is marked so the follow-up visit is recognised as a resubmission\n4. No charge is made',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 'Declined visits never count toward the recurrence threshold', items: [
      M(T, 'TS-RET-015', 'D', 'A visit declined without a resubmit request does not count toward the recurrence limit'),
      M(T, 'TS-RET-015', 'H', 'Visit proceeds; no recurrence flag from the declined visit, because declined visits never count toward the threshold.'),
    ] },
    { q: 'A resubmitted visit counts only if approved', items: [
      A(T, 'TS-RET-015', 'TS-RET', {
        B: 'Recurrence & return visits', C: 'Integration',
        D: 'A resubmitted visit counts toward the recurrence threshold only if it is approved',
        E: 'Threshold 3; two patients, each with 2 counted visits, 1 visit declined with a resubmit request and 1 resubmitted visit: approved for patient A, declined for patient B',
        F: '1. Start another visit for the condition as patient A and submit\n2. Start another visit for the condition as patient B and submit\n3. Compare the outcomes',
        G: `Patient A: ${MAYA}; Patient B: Nora Castillo, DOB 1984-01-19, sex at birth Female, currently in Florida, nora.castillo@example.com`,
        H: '1. Patient A is counted at 3 and gets the recurrence flag\n2. Patient B is counted at 2 and proceeds with no recurrence redirect',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },

  { key: 'ECURA-475', title: 'Encryption in transit and at rest', qs: [
    { q: 'HTTP redirect, API refusal and HSTS values', items: [
      M(P, 'TS-NFR-001', 'H', '1. Every site is served over HTTPS\n2. No content is served over plain HTTP\n3. A plain-HTTP request for a web page is redirected (301) to HTTPS and the API refuses HTTP requests'),
      M(P, 'TS-NFR-002', 'H', '1. Every HTTPS response has the Strict-Transport-Security header\n2. The header uses a max-age of one year and includeSubDomains'),
    ] },
    { q: 'Encryption at rest method; BAA not tested', items: [
      M(P, 'TS-NFR-003', 'H', '1. The database is encrypted with RDS storage encryption\n2. Every uploaded file has server-side encryption\n3. Uploaded files are encrypted with AES-256 using SSE-KMS with AWS-managed keys'),
      M(P, 'TS-NFR-023', 'H', '1. Backups are encrypted\n2. The read replica is encrypted'),
      C(['TS-NFR-021', 'TS-NFR-022'], 'TLS versions and database SSL already covered.'),
    ] },
  ] },

  { key: 'ECURA-476', title: 'Document storage, deletion and retention', qs: [
    { q: 'Retake or remove before submission; no delete after submission', items: [
      M(P, 'TS-NFR-005', 'D', 'Verify that a photo can be retaken or removed before submission and no Patient Portal or Provider Portal screen offers a delete action for a stored document after submission'),
      M(P, 'TS-NFR-005', 'E', 'A patient has an unsubmitted visit with a condition photo and a submitted visit with an ID and a condition photo'),
      M(P, 'TS-NFR-005', 'F', '1. On the unsubmitted visit, retake and then remove a photo as the patient\n2. Look for a delete option on the submitted visit\'s documents as the patient\n3. Repeat as the physician\n4. Repeat as staff'),
      M(P, 'TS-NFR-005', 'G', 'Uploads: condition photo on an unsubmitted visit; ID and condition photo on a submitted visit'),
      M(P, 'TS-NFR-005', 'H', '1. Before submission the patient can retake or remove the photo\n2. After submission no delete action is offered for a stored document'),
      C(['TS-IDV-003', 'TS-IDV-013', 'TS-FUL-029', 'TS-INTAKE-048', 'TS-INTAKE-050'], 'Retake/delete before submission and no delete of a verified ID already covered.'),
    ] },
    { q: '7 years from last patient contact, all uploads, no automatic deletion', items: [
      M(P, 'TS-NFR-006', 'F', '1. Review the retention configuration\n2. Confirm no purge removes documents inside 7 years from the last patient contact\n3. Confirm the same rule applies to ID, selfie, clinical photos, prescription bottle photos and lab documents\n4. Confirm no job deletes documents automatically after the period'),
      M(P, 'TS-NFR-006', 'G', 'Retention: at least 7 years from the last patient contact; all upload types'),
      M(P, 'TS-NFR-006', 'H', '1. No document inside 7 years from the last patient contact can be removed\n2. All patient uploads follow the same retention rule as ID and lab uploads\n3. Nothing is deleted automatically after the retention period'),
      M(P, 'TS-NFR-040', 'F', '1. Seed an ID image and a clinical photo for a patient whose last contact was 7 years minus 1 day ago, and two for a patient whose last contact was exactly 7 years ago\n2. Run the retention job\n3. Request each document through a valid signed link as a permitted user'),
      M(P, 'TS-NFR-040', 'G', 'Seeded last patient contact: 7 years − 1 day ago; 7 years ago (synthetic images)'),
      M(P, 'TS-NFR-040', 'H', '1. All four documents are still stored and open through a valid signed link\n2. The 7 years run from the last patient contact\n3. Nothing is deleted automatically after the retention period'),
      C(['TS-NFR-004', 'TS-NFR-024', 'TS-NFR-027'], 'Signed links, private storage and versioning already covered.'),
    ] },
  ] },

  { key: 'ECURA-477', title: 'Card handling by the processor', qs: [
    { q: 'PCI scope is SAQ A, using Stripe\'s hosted card fields', items: [
      M(P, 'TS-NFR-008', 'H', '1. The card fields are Stripe\'s hosted card fields (PCI scope SAQ A)\n2. No request to Ecura contains the card number or CVC'),
      M(P, 'TS-PAY-012', 'F', '1. Inspect the card fields (Stripe\'s hosted card fields)\n2. Save a card\n3. Check the page and network for the full card number'),
      M(P, 'TS-PAY-012', 'H', '1. Card details are entered in Stripe\'s hosted card fields\n2. The full card number does not appear in the page or in requests to Ecura'),
      C(['TS-NFR-007', 'TS-NFR-028', 'TS-NFR-029', 'TS-NFR-030', 'TS-NFR-031'], 'Token storage, statement and charges already covered.'),
    ] },
  ] },

  { key: 'ECURA-479', title: 'Record retention and inactive patients', qs: [
    { q: 'Nothing is deleted automatically when the retention period ends', items: [
      M(P, 'TS-NFR-034', 'H', '1. The last-contact date updates with each contact\n2. Records are kept at least 7 years from it\n3. Nothing is deleted automatically when the retention period ends\n4. Retention periods per launch state, and whether the longest applies to all patients: open (Dr. Perez with counsel)'),
      R(P, 'TS-NFR-041', 'H', [['4. What happens after the period ends is TBD (AC-EPIC-NFR-US-006.1 item 5)', '4. Nothing is deleted automatically when the retention period ends']]),
      R(P, 'TS-NFR-047', 'H', [['2. Records past the period are handled per the confirmed rule rather than removed early', '2. Records past the period are not deleted automatically']]),
    ] },
    { q: 'An inactive patient cannot sign in and stays findable', items: [
      M(P, 'TS-NFR-012', 'F', '1. Look for a permanent delete action as the Super Admin\n2. Remove the patient\n3. Open the record as a permitted role\n4. Try to sign in as the patient\n5. Search for the patient as a permitted role'),
      M(P, 'TS-NFR-012', 'H', '1. No permanent delete action exists\n2. The patient becomes inactive\n3. The medical record stays stored and readable by permitted roles\n4. The inactive patient cannot sign in\n5. The record stays findable in patient search by permitted roles'),
    ] },
    { q: 'SMS log retention period still open', items: [
      C(['TS-NFR-013', 'TS-NFR-042'], 'Left unchanged: at least 1 year is covered; the actual period is still to be confirmed by Dr. Perez with counsel.'),
    ] },
  ] },

  { key: 'ECURA-480', title: 'Phone, tablet and desktop widths', qs: [
    { q: '375 px minimum; tablet and desktop test widths', items: [
      M(P, 'TS-NFR-014', 'H', '1. Every screen renders and every action can be completed\n2. No sideways scrolling is needed\n3. 375 px is the minimum viewport width'),
      M(P, 'TS-NFR-037', 'F', '1. Open key screens at 768 px (tablet)\n2. Open them at 1024 px and 1440 px (desktop)'),
      M(P, 'TS-NFR-037', 'G', 'Widths: 768 px (tablet), 1024 px and 1440 px (desktop)'),
    ] },
    { q: 'Provider screens that must work on a phone', items: [
      M(P, 'TS-NFR-016', 'D', 'Verify that a provider can sign in to the Provider Portal on a phone and use the queue, case review, Approve / Decline / Refer / Clarify and the message inbox'),
      M(P, 'TS-NFR-016', 'F', '1. Open the Provider Portal on a phone\n2. Sign in with the second factor\n3. Open the queue and a case review\n4. Use Approve / Decline / Refer / Clarify on test cases\n5. Open the message inbox'),
      M(P, 'TS-NFR-016', 'H', '1. Sign-in completes on the phone\n2. The queue, case review, Approve / Decline / Refer / Clarify and the message inbox work on the phone'),
      C(['TS-NFR-015', 'TS-NFR-046', 'TS-INTAKE-017'], 'Camera capture and phone-size completion already covered.'),
    ] },
  ] },

  { key: 'ECURA-481', title: 'Accessibility and supported browsers', qs: [
    { q: 'Provider portal in scope; how accessibility is checked', items: [
      M(P, 'TS-NFR-018', 'D', 'Verify that website, Patient Portal and Provider Portal screens meet WCAG 2.1 Level A and AA'),
      M(P, 'TS-NFR-018', 'F', '1. Run automated (axe) tests on each screen\n2. Do a manual keyboard and screen-reader check, including contrast and labels on key screens'),
      M(P, 'TS-NFR-018', 'G', 'Standard: WCAG 2.1 AA; sites: website, Patient Portal, Provider Portal'),
      C(['TS-NFR-017', 'TS-NFR-038'], 'Patient flows by keyboard and screen reader already covered; no audit report is a deliverable.'),
    ] },
    { q: 'iOS 16 or later, Android 12 or later; unsupported browsers', items: [
      M(P, 'TS-NFR-019', 'H', '1. Every flow completes in each\n2. No layout breaks\n3. Only the listed browsers are supported; an unsupported browser shows no special message'),
      M(P, 'TS-NFR-020', 'D', 'Verify that the website and Patient Portal work on Safari on iOS 16 or later and Chrome on Android 12 or later'),
      M(P, 'TS-NFR-020', 'G', 'Devices: iPhone (Safari, iOS 16 or later), Android (Chrome, Android 12 or later)'),
      C(['TS-NFR-050'], 'Oldest supported desktop versions already covered.'),
    ] },
  ] },

  { key: 'ECURA-485', title: 'Allergy Review section', qs: [
    { q: 'An allergy is not tallied with hard stops, red flags and yellow flags', items: [
      R(P, 'TS-CHT-057', 'H', [['the allergy is listed for review and is not a flag: it greys', 'the allergy is listed for review, is not a flag and is not tallied with hard stops, red flags and yellow flags: it only greys']]),
    ] },
  ] },
];
};

// two rows outside the drafted lists that contradicted today's AC (ECURA-424 B6 use; ECURA-471 declined visits never count)
const base8c = module.exports;
module.exports = (h) => {
  const out = base8c(h);
  const { M, T, cell } = h;
  out.find((s) => s.key === 'ECURA-471').qs.push({ q: 'Related rows outside the story', items: [
    M(T, 'TS-RET-020', 'E', cell(T, 'TS-RET-020', 'E') + '; none of them declined'),
    M(T, 'TS-NOTIF-020', 'D', 'Unanswered clarification sends the B6 reminder emails and, on expiry, the B7 email that links to conditions'),
    M(T, 'TS-NOTIF-020', 'E', 'Visit with an unanswered clarification request'),
    M(T, 'TS-NOTIF-020', 'F', '1. Let the 24-hour and 48-hour reminder points pass\n2. Let the visit expire\n3. Open the emails'),
    M(T, 'TS-NOTIF-020', 'H', 'B6 received at both reminder points with {visit_link} and the closing time; B7 received with {conditions_link}.'),
  ] });
  return out;
};
