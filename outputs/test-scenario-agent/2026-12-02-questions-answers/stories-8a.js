// Batch 8a (2026-12-07): story items for input-8a.json. Used by build-changes-8.js.
module.exports = ({ M, A, C, P, T, cell }) => {
const R = (book, id, column, pairs) => {
  let t = cell(book, id, column);
  for (const [from, to] of pairs) {
    if (!t.includes(from)) throw new Error(`R ${book} ${id} ${column}: text not found: ${from}`);
    t = t.split(from).join(to);
  }
  return M(book, id, column, t);
};
const TOPICS = 'Prescription status, Side effect, Not improving, Medication question and General';
const REASONS = '"My question wasn\'t answered", "My symptoms are worse or different", "I need help with my prescription or pharmacy" and "I have a new problem"';

return [
  { key: 'ECURA-421', title: 'Message routing editor', qs: [
    { q: 'The five message topics; sub-options come from the Messaging Reference and the New Auto-Response Templates and are trimmed in the routing editor', items: [
      R(P, 'TS-MSG-017', 'F', [['1. Open routing for UTI', '1. Open the routing editor for UTI and read the message topics'], ['under Side effects and remove another', 'under Side effect and remove another'], ['pick Side effects', 'pick Side effect']]),
      R(P, 'TS-MSG-017', 'H', [['2. Other conditions are unchanged', `2. Other conditions are unchanged\n3. The message topics are ${TOPICS}`]]),
    ] },
    { q: 'The emergency screen (911 or 988) is a fixed outcome the Super Admin can choose without a release', items: [
      R(P, 'TS-MSG-018', 'F', [['3. Set another to emergency screen\n4. As a patient, send each', '3. Set another to emergency screen (911) and one more to emergency screen (988), with no release\n4. Publish, then as a patient, send each']]),
      R(P, 'TS-MSG-018', 'H', [['2. Each patient message follows its outcome', '2. Each patient message follows its outcome\n3. The outcomes offered are automatic reply (with its template), physician review and emergency screen (911 or 988); choosing any of them needs no release']]),
      C(['provider TS-MSG-019', 'provider TS-MSG-079', 'provider TS-MSG-080', 'provider TS-MSG-082'], 'Super Admin only, existing templates, exact emergency wording and no-release changes are already tested'),
    ] },
    { q: 'Routing changes use draft and publish with version history, and each publish writes an audit entry', items: [
      R(P, 'TS-MSG-084', 'H', [['2. Versioning of routing follows OQ-w4-16', '2. The publish writes its own audit entry\n3. Version history lists the newly published version and keeps the earlier one']]),
      A(P, 'TS-MSG-084', 'TS-MSG', { B: 'Routing Config', C: 'Functional', D: 'Verify that a routing change saved as a draft does not reach patients until it is published, and each publish adds a version to the history', E: 'Signed in as Super Admin; a published UTI routing exists', F: '1. Change one UTI sub-option outcome and save it as a draft\n2. As a UTI patient, send that sub-option\n3. Publish the draft\n4. Send the sub-option again\n5. Open the routing version history and the audit log', G: 'UTI: Not improving sub-option, automatic reply → physician review', H: '1. Before publishing, the patient message still follows the published outcome\n2. After publishing, it goes to physician review\n3. Version history lists the new version and the earlier one\n4. The publish writes an audit entry', I: 'P2', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-422', title: 'Emergency events on the visit and queue', qs: [
    { q: 'The intake self-harm hard stop shows the 988 message, creates no visit, has no charge and keeps only an audit entry', items: [
      R(P, 'TS-MSG-121', 'H', [['1. No visit exists for the intake stop: it is', '1. The 988 message is shown, no charge is made and no visit exists for the intake stop: it is']]),
    ] },
    { q: 'An emergency reported in messaging is flagged for follow-up; it does not hold or recall a prescription', items: [
      A(P, 'TS-MSG-089', 'TS-MSG', { B: 'Emergency Events', C: 'Functional', D: 'Verify that an emergency reported in messaging flags the visit for follow-up and does not hold or recall the prescription', E: 'An approved visit with its prescription already sent to the pharmacy', F: '1. As the patient, reach an emergency hard stop in messaging\n2. As the physician, open the queue and the visit\n3. Read the prescription status and check the pharmacy sandbox', G: 'Priya Nair, DOB 1990-03-14, UTI visit; Side effect → trouble breathing', H: '1. The visit is flagged for follow-up and shown at the top of the queue\n2. The prescription is not held or recalled: it stays sent\n3. No cancellation reaches the pharmacy', I: 'P1', J: 'Automatable' }),
      C(['provider TS-MSG-020', 'provider TS-MSG-021', 'provider TS-MSG-085', 'provider TS-MSG-086', 'provider TS-MSG-087', 'provider TS-MSG-120'], 'recording, queue flag, badge, no paging and intake hard stops are already tested'),
    ] },
  ] },

  { key: 'ECURA-423', title: 'Auto-reply oversight', qs: [
    { q: 'A sent auto-reply is corrected by a follow-up correction message in the same thread; the original is never edited', items: [
      R(P, 'TS-MSG-024', 'F', [['2. Send a follow-up reply\n3. As the patient, read the thread', '2. Look for a way to edit the sent automatic reply\n3. Send a follow-up correction message\n4. As the patient, read the thread']]),
      R(P, 'TS-MSG-024', 'H', [['1. The follow-up reaches the patient\'s thread\n2. How a sent auto-reply is corrected follows OQ-w4-18', '1. The follow-up correction message reaches the patient in the same thread\n2. The original automatic reply cannot be edited and still shows its original text']]),
    ] },
  ] },

  { key: 'ECURA-424', title: 'Automatic stage messages', qs: [
    { q: 'Every stage message is a portal message and an email with the Part B wording; SMS also where consented, with no details', items: [
      M(P, 'TS-MSG-102', 'D', 'Verify that each stage message is sent as a portal message and by email with the Part B wording, plus an SMS with no details where the patient consented to SMS'),
      M(P, 'TS-MSG-102', 'E', 'Two patients, one with SMS consent and one without; their visits pass through each stage'),
      M(P, 'TS-MSG-102', 'F', '1. Take both visits through each stage\n2. For each stage, read the portal messages, the email inbox and the phone\n3. Compare the portal message and email with the Part B wording'),
      M(P, 'TS-MSG-102', 'H', '1. At every stage both patients receive the stage message as a portal message and by email, with the Part B wording written by Dr. Perez\n2. Thinkitive\'s own status emails do not replace it\n3. The patient with SMS consent also receives the EMR Dev Spec SMS with no details\n4. The patient without SMS consent receives no SMS'),
      C(['provider TS-MSG-025', 'provider TS-MSG-026', 'provider TS-MSG-100'], 'stage triggers, template wording and SMS content are already tested; patient-book email scenarios (TS-NOTIF) belong to the notification stories'),
    ] },
    { q: 'Template B6 is used for both the 24-hour and 48-hour reminders; {expiry_time} fills the closing time', items: [
      R(P, 'TS-MSG-098', 'H', [['1. B6 is sent at 24 h and at 48 h (one template for both — OQ-w4-21)', '1. Template B6 is sent at 24 h and at 48 h (one template for both)\n2. In each, {expiry_time} is filled with the closing time']]),
      C(['patient TS-CLAR-011'], 'the same cell (H) is updated under ECURA-452 (stories-8b.js): both reminders use template B6'),
      C([], 'how long an unreviewed visit waits before it expires is still [Needs Clarification]; no value added'),
    ] },
  ] },

  { key: 'ECURA-425', title: 'Automatic message variables', qs: [
    { q: 'When a variable value is missing, the sentence that holds it is dropped', items: [
      C(['provider TS-MSG-105'], 'the same cell (H) is rewritten under ECURA-467 (stories-8c.js): the sentence that holds the missing value is dropped'),
    ] },
  ] },

  { key: 'ECURA-427', title: 'Payment status on the visit', qs: [
    { q: 'Provider-side values: Not charged yet, Charged, No charge, Payment failed, Refund requested, Refunded, Refund declined', items: [
      M(P, 'TS-PAY-001', 'G', 'Visits: pending review; approved and charged $39.99; declined; approved with a failed charge; refund requested; refunded $39.99; refund declined'),
      R(P, 'TS-PAY-001', 'H', [['3. The full provider-side status list is TBD — OQ-w3-27', '3. The payment status values used are Not charged yet, Charged, No charge, Payment failed, Refund requested, Refunded and Refund declined, each matching its visit']]),
    ] },
  ] },

  { key: 'ECURA-428', title: 'Refund requests: approve or decline', qs: [
    { q: 'Refunds are always the full amount; there are no partial refunds', items: [
      R(P, 'TS-PAY-005', 'H', [['4. Partial refunds are TBD — OQ-w3-28', '4. The full amount charged is refunded; no partial amount can be entered']]),
    ] },
    { q: 'A patient can request a refund only for a duplicate visit or a prescription not received at the pharmacy, both within 48 hours of approval', items: [
      R(P, 'TS-PAY-024', 'F', [['1. As the patient, try to request a refund on each\n2. Open the Refund section', '1. As the patient, try to request a refund on each, once for a duplicate visit and once for a prescription not received at the pharmacy\n2. Read the reasons offered\n3. Open the Refund section']]),
      M(P, 'TS-PAY-024', 'G', 'Reasons: duplicate visit; prescription not received at the pharmacy'),
      R(P, 'TS-PAY-024', 'H', [['3. Each of the three qualifying reasons can be used;', '3. Only the two reasons, duplicate visit and prescription not received at the pharmacy, can be used, and both have the same 48-hour limit from approval;']]),
      M(P, 'TS-QUE-018', 'G', 'Refund requests: Owen Castillo, $39.99, reason "Duplicate visit" (requested); Nora Whitfield, $39.99 (refunded); Marcus Bell, $39.99 (declined)'),
      R(P, 'TS-QUE-064', 'G', [['reason "Duplicate charge"', 'reason "Duplicate visit"']]),
      R(P, 'TS-PAY-044', 'G', [['"Duplicate charge"', '"Duplicate visit"']]),
      R(P, 'TS-PAY-045', 'G', [['"Duplicate charge"', '"Duplicate visit"']]),
      C(['patient TS-PAY-050', 'patient TS-PAY-051', 'patient TS-PAY-053'], 'patient request form and its reason list belong to ECURA-447'),
      C(['provider TS-PAY-016'], 'Super Admin full refund for a duplicate charge, transmission failure or other error is handled under ECURA-432'),
    ] },
  ] },

  { key: 'ECURA-429', title: 'Transaction history (ledger)', qs: [
    { q: 'Only the Super Admin can open the ledger; a Physician and Staff cannot', items: [
      M(P, 'TS-PAY-010', 'D', 'Verify that only the Super Admin can open the ledger and a Physician and Staff cannot, including by direct link'),
      M(P, 'TS-PAY-010', 'E', 'Super Admin, Physician and Staff accounts'),
      M(P, 'TS-PAY-010', 'F', '1. Open the transaction history as Super Admin\n2. As the Physician, look for it and open it by direct link and request (API, endpoint TBD)\n3. Repeat step 2 as Staff\n4. As Staff, open a patient\'s payments'),
      M(P, 'TS-PAY-010', 'G', 'Roles: Super Admin, Physician, Staff'),
      M(P, 'TS-PAY-010', 'H', '1. The Super Admin can open it\n2. The Physician and Staff cannot see or open it by any route\n3. Staff see per-patient payment status, amounts and receipts only'),
    ] },
    { q: 'Ledger columns, failed charges, totals, no export, net matches the Dashboard', items: [
      R(P, 'TS-PAY-008', 'F', [['2. Read the entries\n3. Filter by a date range', '2. Read the columns and entries\n3. Filter by a date range and read the totals\n4. Look for an export action']]),
      M(P, 'TS-PAY-008', 'G', 'Charges $39.99 on 2026-11-02 and 2026-11-04; failed charge 2026-11-04; refund $39.99 2026-11-05'),
      R(P, 'TS-PAY-008', 'H', [['3. Columns, failed charges and export are TBD — OQ-w3-31', '3. Each row shows the date, visit ID, patient, type (charge or refund), amount, card brand and last 4 digits, and status\n4. The failed charge is listed with status Failed and $0 collected\n5. Totals for charged, refunded and net are shown for the selected date range\n6. The ledger has no export']]),
      R(P, 'TS-DSH-008', 'F', [['4. Add up the charges and compare', '4. Add up the charges and refunds and compare them with the charged, refunded and net totals of the transaction history']]),
      R(P, 'TS-DSH-008', 'H', [['3. No charge is counted twice', '3. No charge is counted twice\n4. The net total of the transaction history matches the Dashboard revenue for the same range']]),
    ] },
  ] },

  { key: 'ECURA-430', title: 'Card entry in the Provider Portal', qs: [
    { q: 'Payment vendor is Stripe; the portal user sees brand, last 4 digits and expiry only', items: [
      R(P, 'TS-PAY-011', 'H', [['3. What the portal user sees after saving is TBD — OQ-w3-33', '3. After saving, the portal user sees the card brand, last 4 digits and expiry only']]),
      C(['provider TS-PAY-012'], 'Stripe secure fields (F and H) are rewritten under ECURA-477 (stories-8c.js)'),
      C([], 'provider-side card entry prototype (A26) is still [Needs Clarification]'),
    ] },
    { q: 'The entered card becomes default only if the patient has no card yet or Staff tick "Make default"; the patient is notified by email', items: [
      R(P, 'TS-PAY-027', 'H', [['\n3. Whether it becomes the default card and the patient is notified is TBD — OQ-w3-34', '']]),
      A(P, 'TS-PAY-027', 'TS-PAY', { B: 'Card Entry', C: 'Functional', D: 'Verify that a card entered by Staff becomes the default only if the patient has no card yet or Staff tick "Make default" with the patient\'s agreement', E: 'Staff signed in; patient A has no saved card; patients B and C each have a default card', F: '1. Enter a card for patient A\n2. Enter a second card for patient B without ticking "Make default"\n3. Enter a second card for patient C and tick "Make default" with the patient\'s agreement\n4. Open each patient\'s saved cards', G: 'Existing default: Visa ending 4242; new card: Mastercard test card ending 5454, exp 11/2028', H: '1. Patient A\'s new card is the default\n2. Patient B keeps the Visa ending 4242 as default\n3. Patient C\'s default is the Mastercard ending 5454', I: 'P2', J: 'Automatable' }),
      A(P, 'TS-PAY-027', 'TS-PAY', { B: 'Card Entry', C: 'Functional', D: 'Verify that the patient is notified by email when a card is added to their account in the Provider Portal', E: 'Staff signed in; a patient with an email address on file', F: '1. Enter and save a card for the patient\n2. Open the patient\'s email inbox', G: 'Elena Ruiz, elena.ruiz@example.com; Mastercard test card ending 5454, exp 11/2028', H: '1. The patient receives an email reading "A card ending 5454 was added to your account by Ecura Health."\n2. The email shows no more of the card number than the last 4 digits', I: 'P2', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-431', title: 'Charge the updated card', qs: [
    { q: 'A visit with a failed payment stays open for 72 hours; paying from the patient portal is removed', items: [
      C(['provider TS-PAY-015', 'patient TS-PAY-048'], 'the 72-hour limit and "Closed – Payment not completed" are already tested'),
      C(['provider TS-PAY-029', 'provider TS-VIS-059', 'patient TS-PAY-045'], 'updating the card takes no charge until the physician runs it; no provider scenario tests payment from the patient portal'),
    ] },
  ] },

  { key: 'ECURA-432', title: 'Refund without a patient request', qs: [
    { q: 'Reasons: Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery', items: [
      R(P, 'TS-PAY-016', 'H', [['Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, and Other (with a note)', 'Duplicate charge, Unresolved prescription transmission failure and Other error preventing delivery']]),
      R(P, 'TS-ERX-019', 'D', [['"Unresolved transmission failure"', '"Unresolved prescription transmission failure"']]),
      R(P, 'TS-ERX-019', 'H', [['"Unresolved transmission failure"', '"Unresolved prescription transmission failure"']]),
    ] },
    { q: 'The amount is read-only and always the full amount; there are no partial refunds', items: [
      M(P, 'TS-PAY-033', 'F', '1. Open the refund action and try to change the amount\n2. Issue the refund\n3. Check the payment processor sandbox'),
      M(P, 'TS-PAY-033', 'H', '1. The amount is read-only and shows the full $39.99\n2. $39.99 is refunded; there are no partial refunds'),
      M(P, 'TS-PAY-036', 'F', '1. Send a refund request for one cent against a charged visit directly (API, endpoint TBD)\n2. Issue the refund of the full amount\n3. Attempt a further refund of one cent\n4. Check the payment dashboard for the total refunded against that visit'),
      M(P, 'TS-PAY-036', 'G', 'A visit charged at $39.99; attempts: $0.01, then the full amount, then $0.01 once more'),
      M(P, 'TS-PAY-036', 'H', '1. The partial refund is refused and no money moves\n2. The full $39.99 refund succeeds and the total refunded never exceeds the amount charged\n3. The attempt beyond the full amount is refused and no money moves'),
    ] },
    { q: 'The patient is notified of the refund by email', items: [
      R(P, 'TS-PAY-018', 'F', [['2. Open the patient\'s Payments and receipt', '2. Open the patient\'s Payments and receipt\n3. Open the patient\'s email inbox']]),
      R(P, 'TS-PAY-018', 'H', [['3. Whether the patient is notified is TBD — OQ-w3-37', '3. The patient is notified of the refund by email']]),
    ] },
  ] },

  { key: 'ECURA-433', title: 'Audit events and categories', qs: [
    { q: 'Failed sign-in attempts and account lockouts are recorded', items: [
      R(P, 'TS-AUT-025', 'F', [['1. Sign in as the physician (with the second factor)', '1. Enter a wrong password once, then sign in as the physician (with the second factor)']]),
      R(P, 'TS-AUT-025', 'H', [['4. Whether failed attempts are also recorded is TBD (OQ-w6-04)', '4. One entry also exists for the failed sign-in attempt']]),
      A(P, 'TS-AUD-004', 'TS-AUD', { B: 'Record Events', C: 'Security', D: 'Verify that every failed sign-in attempt and the account lockout are recorded under Sign-in', E: 'An active physician account exists; a Super Admin account exists', F: '1. Enter a wrong password for the physician until the account locks\n2. Sign in as the Super Admin and open Configuration → Audit log\n3. Select the Sign-in chip', G: 'Physician: amelia.hart@example.com; 5 wrong passwords', H: '1. One entry exists for each failed sign-in attempt\n2. One entry exists for the account lockout\n3. All are in the Sign-in category', I: 'P1', J: 'Automatable' }),
    ] },
    { q: 'Previous and new PHI values are stored in full; patient-data edits are under Patient record changes', items: [
      R(P, 'TS-AUD-015', 'H', [['3. Whether full PHI values are stored is TBD (OQ-w6-16); category TBD (OQ-w6-17)', '3. The previous and new values of the PHI field are stored in full\n4. The entry is in the Patient record changes category']]),
    ] },
    { q: 'Six categories: Case actions, Billing and refunds, Configuration, Record access, Sign-in, Patient record changes', items: [
      M(P, 'TS-AUD-020', 'D', 'Verify that each entry belongs to exactly one category: Case actions, Billing and refunds, Configuration, Record access, Sign-in or Patient record changes'),
      M(P, 'TS-AUD-020', 'G', 'Entries: decision, charge, configuration change, case view, sign-in, sign-out, failed sign-in, lockout, patient phone number edit'),
      M(P, 'TS-AUD-020', 'H', '1. Each entry appears under exactly one category\n2. Decisions → Case actions; charges/refunds → Billing and refunds; configuration → Configuration; views → Record access\n3. Sign-in, sign-out, failed sign-in and lockout → Sign-in; patient-data edits → Patient record changes'),
    ] },
  ] },

  { key: 'ECURA-434', title: 'View, filter and export the audit log', qs: [
    { q: 'Date ranges are Today, 7 days, 30 days and 90 days; chips include Sign-in and Patient record changes', items: [
      M(P, 'TS-AUD-005', 'F', '1. Read the date-range options and choose 30 days\n2. Select each chip: All, Case actions, Billing and refunds, Configuration, Record access, Sign-in, Patient record changes\n3. Compare each chip count with the rows shown'),
      M(P, 'TS-AUD-005', 'G', 'Range: 30 days'),
      M(P, 'TS-AUD-005', 'H', '1. Only entries inside the range are shown\n2. Each chip narrows the list to its category\n3. Each chip count equals the rows for that category in the range\n4. The date-range options are Today, 7 days, 30 days and 90 days'),
      M(P, 'TS-AUD-030', 'D', 'Verify the audit-log date-range boundaries for Today, 7 days, 30 days and 90 days'),
      M(P, 'TS-AUD-030', 'F', '1. Open Configuration › Audit log\n2. Choose Today and note which seeded entries are listed\n3. Repeat for 7 days, 30 days and 90 days\n4. Compare the All chip count with the rows listed for each range'),
      M(P, 'TS-AUD-030', 'H', '1. Each range lists the entries just inside it and leaves out the entries just outside it\n2. The only ranges offered are Today, 7 days, 30 days and 90 days; the 400-day entry appears in none of them\n3. Each chip count matches the rows listed for the range\n4. Whether a range counts calendar days or a rolling window is TBD — OQ-VB-05'),
      M(P, 'TS-AUD-033', 'D', 'Verify that the Today range includes entries from the start of the current day and none from the day before'),
      M(P, 'TS-AUD-033', 'E', 'Audit entries recorded at known times today and yesterday'),
      M(P, 'TS-AUD-033', 'F', '1. Choose Today\n2. Look for the first and the latest entry recorded today\n3. Look for the last entry recorded yesterday\n4. Choose 7 days and look for all three'),
      M(P, 'TS-AUD-033', 'G', 'Entries at 00:01 today, just before the check, and 23:59 yesterday'),
      M(P, 'TS-AUD-033', 'H', '1. Today includes both of today\'s entries\n2. Today excludes yesterday\'s entry\n3. 7 days includes all three'),
      R(P, 'TS-AUD-007', 'F', [['Apply Last 30 days', 'Apply 30 days']]),
      R(P, 'TS-AUD-007', 'G', [['Range: Last 30 days', 'Range: 30 days']]),
    ] },
    { q: 'Export is a CSV file of the current filter', items: [
      R(P, 'TS-AUD-007', 'H', [['3. Format (CSV proposed): TBD (OQ-w6-20)', '3. The exported file is a CSV file']]),
    ] },
    { q: 'Only the Super Admin can view and export the audit log', items: [
      R(P, 'TS-AUD-026', 'H', [['3. Physician and Staff access: TBD (OQ-w6-21)', '3. Only the Super Admin has this access; a Physician and Staff cannot view or export the audit log']]),
    ] },
  ] },

  { key: 'ECURA-435', title: 'Visit audit trail tab', qs: [
    { q: 'The case has an "Audit trail" tab showing the audit log filtered to that visit', items: [
      R(P, 'TS-AUD-008', 'F', [['2. Open its audit trail', '2. Open the case\'s "Audit trail" tab']]),
      R(P, 'TS-AUD-008', 'H', [['4. Where the trail is shown: TBD (OQ-w6-22)', '4. The "Audit trail" tab shows the audit log filtered to this visit, with no entries from other visits']]),
    ] },
    { q: 'Only the Super Admin and the physician on the case can open the tab', items: [
      A(P, 'TS-AUD-008', 'TS-AUD', { B: 'Visit Audit Trail', C: 'Security', D: 'Verify that only the Super Admin and the physician on the case can open a visit\'s "Audit trail" tab', E: 'A visit assigned to one physician; Super Admin, a second physician not on the case and Staff accounts exist', F: '1. As the physician on the case, open the "Audit trail" tab\n2. As the Super Admin, open it\n3. As the second physician and as Staff, look for the tab and request the trail directly (API, endpoint TBD)', G: 'Roles: Super Admin, Physician on the case, Physician not on the case, Staff (project-context Test Credentials)', H: '1. The physician on the case and the Super Admin can open the tab\n2. The other physician and Staff cannot open it and their direct requests are refused\n3. The physician on the case still cannot open Configuration → Audit log', I: 'P1', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-436', title: 'Append-only log and restricted access', qs: [
    { q: 'Only the Super Admin can open Configuration → Audit log or export it', items: [
      M(P, 'TS-AUD-013', 'D', 'Verify that only the Super Admin sees Configuration → Audit log and its export, and a direct URL is refused for a Physician and Staff'),
      R(P, 'TS-AUD-013', 'F', [['as a role without permission', 'as the Physician and as Staff'], ['as that role', 'as each of those roles']]),
      R(P, 'TS-AUD-013', 'H', [['1. Roles without permission do not see the tab', '1. The Physician and Staff do not see the tab'], ['4. Which roles are permitted: TBD (OQ-w6-21)', '4. Only the Super Admin can open the log and export it']]),
      C(['provider TS-AUD-011', 'provider TS-AUD-012', 'provider TS-AUD-029', 'provider TS-AUD-014'], 'append-only and permanent retention are unchanged'),
    ] },
  ] },

  { key: 'ECURA-440', title: 'Structured message compose', qs: [
    { q: 'The five topic categories; sub-options from the Messaging Reference and the New Auto-Response Templates, trimmed in the routing editor', items: [
      M(T, 'TS-MSG-007', 'D', 'The message topics are the 5 EMR Dev Spec topic categories, with the sub-options published in the routing editor'),
      M(T, 'TS-MSG-007', 'E', 'Submitted visit within the messaging window; routing for the condition published'),
      M(T, 'TS-MSG-007', 'F', '1. Open the topic list\n2. Open the reasons for each topic\n3. Compare with the routing editor for the condition'),
      M(T, 'TS-MSG-007', 'H', `The topics are ${TOPICS}; the sub-options under each come from the Messaging Reference and the New Auto-Response Templates, as trimmed by Dr. Perez in the routing editor. The "New medication" sub-option sits under the Medication question topic and the "Send my records" sub-option under the General topic.`),
    ] },
  ] },

  { key: 'ECURA-441', title: 'Message search, resolve and reopen', qs: [
    { q: 'Search matches condition, topic, reference number and visit date', items: [
      M(T, 'TS-MSG-026', 'F', '1. Search for a thread\'s condition, then its topic, its reference number and its visit date\n2. Search for "zzzz"'),
      M(T, 'TS-MSG-026', 'H', 'Each search by condition, topic, reference number and visit date shows the matching threads; "zzzz" shows no results.'),
    ] },
    { q: 'The four reopen reason options', items: [
      R(T, 'TS-MSG-034', 'H', [['Four reasons are shown as single choices', `Four reasons, ${REASONS}, are shown as single choices`], ['(reason labels and button label TBD — OQ-s4-39, OQ-PD-07)', '(button label TBD — OQ-PD-07)']]),
      M(T, 'TS-MSG-035', 'F', '1. Choose "My question wasn\'t answered", "My symptoms are worse or different" and "I need help with my prescription or pharmacy" (one thread each)\n2. As Physician, check the queue\n3. Choose "I have a new problem"'),
      M(T, 'TS-MSG-035', 'H', 'Each of the three escalations reaches the queue with a unique ESC- reference shown to the patient; "I have a new problem" starts a new visit.'),
    ] },
  ] },
];
};
