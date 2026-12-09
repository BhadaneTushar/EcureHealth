// Batch 8, part b (2026-12-07): patient messaging, payments and portal stories (input-8b.json). Used by build-changes-8.js.
// M = rewrite one cell; R = find-and-replace inside the live text of one cell; A = add a row; C = no change (preview only).
module.exports = ({ M, A, C, P, T, cell }) => {
const R = (book, id, column, pairs) => {
  let t = cell(book, id, column);
  for (const [from, to] of pairs) {
    if (!t.includes(from)) throw new Error(`R ${book} ${id} ${column}: text not found: ${from}`);
    t = t.split(from).join(to);
  }
  return M(book, id, column, t);
};
const ELENA = 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187';
const NOREPLY = '"No reply to your physician\'s question"';
const NOCHARGE = '"You have not been charged."';

return [
  { key: 'ECURA-442', title: '988 self-harm event in messaging is recorded, flagged and pinned', qs: [
    { q: 'A 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event', items: [
      M(T, 'TS-MSG-045', 'D', 'A 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event'),
      M(T, 'TS-MSG-045', 'F', '1. Trigger the 988 screen from messaging\n2. As Physician, check the visit record, the dashboard and the top of the queue\n3. Check the notification channels for any page'),
      M(T, 'TS-MSG-045', 'H', 'The visit record shows the self-harm event; it is flagged and pinned to the top of the queue, the same as a 911 event; no message is sent and the Physician is not paged.'),
      R(T, 'TS-MSG-043', 'H', [['No message, auto-reply or queue item is created for either alert.', 'No message or auto-reply is created for either alert and no message is sent to the queue; the recorded event is flagged on the visit (TS-MSG-044, TS-MSG-045).']]),
      M(P, 'TS-MSG-088', 'D', 'Verify that a 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event'),
      M(P, 'TS-MSG-088', 'H', '1. The visit records the 988 self-harm event\n2. The visit is flagged and pinned to the top of the queue, the same as a 911 event'),
    ] },
  ] },

  { key: 'ECURA-443', title: 'Payment vendor is Stripe', qs: [
    { q: 'The payment vendor is Stripe', items: [
      R(T, 'TS-PAY-008', 'H', [['Vendor (Stripe pending — OQ-s6-04).', 'The charge is processed by Stripe.']]),
      C(['patient TS-PAY-068'], 'already tests the Stripe charge'),
    ] },
  ] },

  { key: 'ECURA-444', title: 'Payments list content and $0 receipt', qs: [
    { q: 'The signed-in payments list can show the condition and medication; the receipt does not show them', items: [
      M(T, 'TS-PAY-063', 'D', 'The signed-in payments list can show the condition and medication, while the receipt does not show them'),
      M(T, 'TS-PAY-063', 'H', 'The signed-in payments list can show the condition and medication and search finds the payment by condition name; the downloaded receipt shows "Telemedicine Consultation" and neither the condition nor the medication.'),
    ] },
    { q: 'A $0 visit has a $0 history entry and a downloadable $0.00 receipt marked "No charge"', items: [
      M(T, 'TS-PAY-026', 'D', 'A $0 (declined or referred) visit has a $0 payment history entry and a downloadable $0.00 receipt marked "No charge"'),
      M(T, 'TS-PAY-026', 'F', '1. Open Payments\n2. Find the $0 entry\n3. Download its receipt and read it'),
      M(T, 'TS-PAY-026', 'H', 'The visit has a $0 entry in payment history and a downloadable receipt for $0.00 marked "No charge".'),
    ] },
  ] },

  { key: 'ECURA-445', title: 'Default card after deletion', qs: [
    { q: 'Deleting the default card makes the most recently added remaining card the default, with a notice', items: [
      M(T, 'TS-PAY-037', 'D', 'Deleting the default card while other cards remain makes the most recently added remaining card the default and shows a notice'),
      M(T, 'TS-PAY-037', 'E', 'Patient with 3 cards added in this order: Visa 4242 (default), Mastercard 5454, then American Express 0005'),
      M(T, 'TS-PAY-037', 'F', '1. Open Cards\n2. Delete the default card\n3. Read the notice and check which card is the default'),
      M(T, 'TS-PAY-037', 'G', 'Daniel Reyes, DOB 1986-09-03, currently in Ohio, mobile (614) 555-0187, daniel.reyes@example.com; Visa test card ending 4242, exp 08/2029; Mastercard test card ending 5454, exp 11/2028; American Express test card ending 0005, exp 05/2030'),
      M(T, 'TS-PAY-037', 'H', 'The American Express card ending 0005 (the most recently added remaining card) becomes the only default, with the notice "Your default card is now [brand] ending [last 4]." filled with its brand and 0005.'),
    ] },
    { q: 'The open-visit block message is confirmed', items: [
      R(T, 'TS-PAY-035', 'H', [[' (wording to confirm — OQ-s6-10)', '']]),
    ] },
  ] },

  { key: 'ECURA-446', title: 'Failed payment: patient only updates the card; 72-hour closure', qs: [
    { q: 'The patient only updates the card and does not pay from the patient portal; the charge runs only when the Physician re-runs it', items: [
      M(T, 'TS-PAY-043', 'F', '1. Sign in to the portal\n2. Open the visit with the failed payment and open the change payment method modal\n3. Check the cards listed and look for any pay or charge control\n4. Choose another saved card, then check the processor for charges'),
      M(T, 'TS-PAY-043', 'H', 'The modal lists the saved cards by brand, last 4 and expiry with the failed card marked as failed and offers Add card; it has no control to pay. Choosing a card updates the payment method on the visit and takes no charge; the charge runs again only when the Physician re-runs it.'),
      M(T, 'TS-PAY-046', 'D', 'When the Physician re-runs the charge on another declining card, the visit stays in the failed-payment state'),
      M(T, 'TS-PAY-046', 'F', '1. As the patient, change the payment method to another declining card\n2. As the Physician, re-run the charge\n3. As the patient, check the visit status, alerts and Prescriptions'),
      M(T, 'TS-PAY-046', 'H', 'The charge fails again; no prescription is sent; the patient is again asked to update the payment method.'),
      M(T, 'TS-PAY-066', 'E', 'Visit with a failed payment; change payment method modal → Add card open'),
      M(T, 'TS-PAY-066', 'F', '1. Open the visit, open the change payment method modal, then Add card\n2. Enter each invalid set below in turn and try to save the card\n3. Enter a valid new card and save it\n4. Check the processor for charges'),
      M(T, 'TS-PAY-066', 'H', 'Each invalid set is refused with a field-level message, is not saved, and the prescription stays held; expiry in the current month is accepted (boundary); the valid card is saved as the payment method with no charge until the Physician re-runs it (exact error text TBD).'),
      M(T, 'TS-PAY-049', 'D', "Patient cannot change the payment method on another patient's failed visit"),
      M(T, 'TS-PAY-049', 'F', "1. As Patient A, send the change-payment-method request with Patient B's visit ID"),
      C(['patient TS-PAY-041, TS-PAY-044, TS-PAY-045, TS-PAY-064', 'provider TS-VIS-059, TS-PAY-029'], 'no automatic retry, immediate alert and Physician re-run are already covered'),
    ] },
    { q: 'A visit with a failed payment stays open for 72 hours with the status "Payment failed", then closes as "Closed – Payment not completed" at $0', items: [
      M(T, 'TS-PAY-048', 'H', 'At 71:59 the visit is still open with the status "Payment failed"; at 72:00 it closes as "Closed – Payment not completed" with $0 charged and no prescription sent, and the patient is told.'),
    ] },
  ] },

  { key: 'ECURA-447', title: 'Two refund reasons, Super Admin decides, 48 hours from approval', qs: [
    { q: 'The only refund reasons offered are duplicate visit and prescription not received at the pharmacy', items: [
      M(T, 'TS-PAY-051', 'D', 'The only refund reasons offered are duplicate visit and prescription not received at the pharmacy; dissatisfaction with the medication is not offered'),
      M(T, 'TS-PAY-051', 'F', '1. Open Request refund\n2. Read the reason list\n3. Submit once with each offered reason (two visits)'),
      M(T, 'TS-PAY-051', 'G', 'Reasons: duplicate visit; prescription not received at the pharmacy'),
      M(T, 'TS-PAY-051', 'H', 'Exactly two reasons are offered: duplicate visit and prescription not received at the pharmacy. No other reason and no dissatisfaction option is offered; each reason submits.'),
      R(T, 'TS-PAY-067', 'G', [['reason "I was charged more than once"', 'reason duplicate visit']]),
    ] },
    { q: 'The Super Admin approves or declines the request', items: [
      M(T, 'TS-PAY-050', 'D', 'Patient requests a refund on a charged visit within 48 hours; the request waits for the Super Admin'),
      R(T, 'TS-PAY-050', 'H', [['until the provider decides', 'until the Super Admin decides']]),
      R(T, 'TS-PAY-025', 'E', [['approved by the provider', 'approved by the Super Admin']]),
      M(T, 'TS-PAY-056', 'D', 'Super Admin approves the refund and the full amount shows as Refunded in Payments'),
      R(T, 'TS-PAY-056', 'F', [['1. Provider approves', '1. Super Admin approves']]),
      M(T, 'TS-PAY-057', 'D', 'Super Admin declines the refund and messages the patient; the payment stays charged'),
      R(T, 'TS-PAY-057', 'F', [['1. Provider declines', '1. Super Admin declines']]),
      R(T, 'TS-PAY-057', 'H', [["the provider's message", "the Super Admin's message"]]),
    ] },
    { q: 'The 48 hours start at visit approval and apply to duplicate-visit requests too', items: [
      M(T, 'TS-PAY-053', 'H', '47h59m after approval: shown; 48h01m: hidden; the 48 hours start at visit approval (the charge) and apply the same to a duplicate-visit request; exactly 48h00m per boundary rule TBD (OQ-s6-18).'),
      C(['patient TS-PAY-054'], 'a duplicate-visit request after 48 hours is already refused'),
    ] },
    { q: 'A refund is for the full amount charged', items: [
      M(T, 'TS-PAY-073', 'F', '1. Request a refund on a charged visit and approve it, looking for any amount field\n2. Check the amount refunded on the payment dashboard\n3. Attempt a further refund of the same visit\n4. Check the total refunded'),
      M(T, 'TS-PAY-073', 'G', 'A visit charged at $39.99, refunded once, then attempted again'),
      M(T, 'TS-PAY-073', 'H', 'The refund is the full $39.99 with no option to change the amount. The second attempt is refused and no money moves, so the total refunded never exceeds the amount charged.'),
    ] },
  ] },

  { key: 'ECURA-448', title: 'Patient-facing statuses, timeline events and pharmacy status values', qs: [
    { q: 'A closed visit shows "Closed" with a reason line and "You have not been charged."', items: [
      R(T, 'TS-PORTAL-001', 'G', [['Not approved, Closed – No Patient Response', 'Not approved, Closed']]),
      R(T, 'TS-PORTAL-001', 'H', [['Not approved, Closed – No Patient Response.', 'Not approved, Closed.']]),
      M(T, 'TS-PORTAL-004', 'D', `Visit not answered within 72 hours of a clarification request shows "Closed" with the reason line ${NOREPLY} and $0 charged`),
      M(T, 'TS-PORTAL-004', 'H', `Visit shows "Closed" with the reason line ${NOREPLY} and states ${NOCHARGE}; Payments shows $0 charged; no prescription listed`),
      A(T, 'TS-PORTAL-004', 'TS-PORTAL', {
        B: 'Visit Status Tracking', C: 'Functional',
        D: 'A visit closed because required steps were not completed shows "Closed" with the reason line "Required steps not completed"',
        E: 'A visit seeded as closed for required steps not completed',
        F: '1. Sign in\n2. Open the closed visit from Visits\n3. Check the status, the reason line, the charge statement and Payments',
        G: `${ELENA}; acne visit closed for required steps not completed`,
        H: `Visit shows "Closed" with the reason line "Required steps not completed" and states ${NOCHARGE}; Payments shows no charge`,
        I: 'P2', J: 'Partially Automatable' }),
      R(T, 'TS-PORTAL-022', 'D', [['Not approved, Closed – No Patient Response', 'Not approved, Closed']]),
      R(T, 'TS-PORTAL-054', 'E', [['Closed – No Patient Response', 'Closed']]),
      M(T, 'TS-CLAR-012', 'D', `72-hour boundary: a reply at 71:59 is accepted; at 72:00 the visit is closed and shows "Closed" with the reason line ${NOREPLY}`),
      R(T, 'TS-CLAR-012', 'H', [['as "Closed – No Patient Response" with no prescription and $0', `and shows "Closed" with the reason line ${NOREPLY}, no prescription and $0`]]),
      M(T, 'TS-CLAR-014', 'E', `Visit closed after 72 hours without a reply, showing "Closed" with the reason line ${NOREPLY}`),
      R(T, 'TS-CLAR-016', 'H', [['the visit never closes as "No Patient Response" after a valid reply', `the visit never closes with the reason line ${NOREPLY} after a valid reply`]]),
    ] },
    { q: 'The timeline events are a fixed list', items: [
      M(T, 'TS-PORTAL-010', 'H', 'Timeline shows Submitted, Physician question sent, Reply received, Approved and Prescription sent once each, each with date and time, in chronological order'),
      R(T, 'TS-PORTAL-011', 'H', [['only the submitted event', 'only the Submitted event']]),
      R(T, 'TS-PORTAL-018', 'H', [['both transitions appear on the timeline with timestamps', 'the timeline shows Submitted with its date and time']]),
      A(T, 'TS-PORTAL-011', 'TS-PORTAL', {
        B: 'Visit Status Tracking', C: 'Functional',
        D: 'Timeline shows the payment, pharmacy change, refund, referral and closure events under their listed names',
        E: 'Visit A: pharmacy changed, charge failed, card updated, charged, prescription sent, refund requested and refunded. Visit B: referred. Visit C: closed after 72 hours without a clarification reply',
        F: '1. Sign in\n2. Open the activity timeline of each visit\n3. Compare the event names, dates and times with the actions performed',
        G: `${ELENA}; UTI visit (A), pink eye visit (B), acne visit (C)`,
        H: 'Visit A lists Pharmacy changed, Payment failed, Card updated, Prescription sent, Refund requested and Refunded; Visit B lists Declined / Referred; Visit C lists Closed. Each has its date and time, in the order it happened, with no event name outside the listed set',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
    { q: 'Pharmacy status values and explanations; the patient never sees "Failed"', items: [
      R(T, 'TS-PORTAL-012', 'H', [['Visit shows the pharmacy status and "Riverside Community Pharmacy"', 'Visit shows the pharmacy status "Sent", explained as "Your pharmacy has your prescription" (or "Received by pharmacy" if ScriptSure returns it), and "Riverside Community Pharmacy"'], [' (status values pending OQ-s5-04)', '']]),
      M(T, 'TS-PORTAL-013', 'D', 'Before approval the pharmacy status reads "Waiting for approval" and no "prescription sent" information is shown'),
      M(T, 'TS-PORTAL-013', 'F', '1. Open each unapproved visit\n2. Read the pharmacy status and look for "sent to" information'),
      M(T, 'TS-PORTAL-013', 'H', 'Each unapproved visit shows the pharmacy status "Waiting for approval"; no "Sent" status and no "sent to <pharmacy>" information is shown'),
      A(T, 'TS-PORTAL-013', 'TS-PORTAL', {
        B: 'Visit Status Tracking', C: 'Integration',
        D: 'A failed transmission shows "Sending to your pharmacy" to the patient, never "Failed", while the Physician resolves it',
        E: 'Approved and charged visit; the eRx sandbox is set to reject the transmission',
        F: '1. Physician approves and the transmission fails\n2. As the patient, open the visit, Prescriptions and home\n3. Read every pharmacy status',
        G: `${ELENA}; UTI visit; pharmacy "Riverside Community Pharmacy, Columbus OH"`,
        H: 'The pharmacy status reads "Sending to your pharmacy" while the Physician resolves the failed transmission; "Failed" appears on no patient screen',
        I: 'P1', J: 'Partially Automatable' }),
      A(T, 'TS-PORTAL-019', 'TS-PORTAL', {
        B: 'Visit State Model', C: 'Integration',
        D: 'A cancelled prescription shows the pharmacy status "Cancelled" together with the refund',
        E: 'Charged visit whose prescription was cancelled after an unresolved transmission failure and refunded',
        F: '1. Sign in as the patient\n2. Open the visit and Prescriptions\n3. Read the pharmacy status and the refund information',
        G: `${ELENA}; UTI visit charged $39.99, then refunded`,
        H: 'The pharmacy status reads "Cancelled" and is shown with the refund; no "Failed" status appears',
        I: 'P2', J: 'Partially Automatable' }),
      C(['patient TS-PORTAL-014'], 'payment failure at approval already shows the prescription was not sent and asks to update the payment method'),
    ] },
  ] },

  { key: 'ECURA-449', title: 'Confirmation medication details and email wording', qs: [
    { q: "The confirmation shows the selected medication's name, strength and directions with the physician-may-change line", items: [
      M(T, 'TS-PORTAL-030', 'D', "Confirmation shows the selected medication's name, strength and directions, with the line that the physician may change it"),
      M(T, 'TS-PORTAL-030', 'H', "Confirmation shows the selected medication's name, strength and directions, with \"Your physician may change this based on your answers.\""),
    ] },
    { q: 'Visit-status emails use the Part B template wording', items: [
      C(['patient TS-NOTIF-014 to TS-NOTIF-020'], 'already test the template emails'),
    ] },
  ] },

  { key: 'ECURA-450', title: 'Visit filters and search', qs: [
    { q: 'Quick filters are All, In progress, Treated, Not treated and Referred', items: [
      R(T, 'TS-PORTAL-042', 'H', [['Each filter shows only visits with the matching outcome; All restores the full list (filter values pending OQ-s5-09)', 'The quick filters are exactly All, In progress, Treated, Not treated and Referred; each shows only visits with the matching outcome; All restores the full list']]),
    ] },
    { q: 'Visit search matches the condition name and visit ID', items: [
      M(T, 'TS-PORTAL-045', 'D', 'Searching the visit list by condition name or visit ID narrows it to matching visits'),
      M(T, 'TS-PORTAL-045', 'F', "1. Open Visits\n2. Search \"UTI\", then clear the search\n3. Search the acne visit's visit ID, then clear the search"),
      M(T, 'TS-PORTAL-045', 'H', 'Searching "UTI" leaves only UTI visits; searching the visit ID leaves only that visit; clearing restores the list'),
    ] },
  ] },

  { key: 'ECURA-452', title: 'Photo on clarification reply and B6 reminders', qs: [
    { q: "The patient can attach a new photo when the Physician's request asks for one", items: [
      A(T, 'TS-CLAR-006', 'TS-CLAR', {
        B: 'Clarification', C: 'Functional',
        D: "The patient can attach a new photo to a clarification reply when the Physician's request asks for a photo",
        E: 'Visit Under review; the Physician sends a clarification that asks for a photo',
        F: '1. Open the clarification step\n2. Attach a new photo and send the reply\n3. As the Physician, open the reply',
        G: `${ELENA}; acne visit; photo "forehead-today.jpg" (synthetic test image)`,
        H: 'The patient can attach the new photo to the reply, and the Physician receives it with the reply',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 'Template B6 is used for both the 24-hour and the 48-hour reminders', items: [
      R(T, 'TS-CLAR-011', 'H', [[' (template B6 use pending OQ-s5-12)', '; both reminders use template B6, with {expiry_time} filling the closing time']]),
      C(['provider TS-MSG-098'], 'B6 at 24 h and 48 h is already the expected result'),
    ] },
  ] },

  { key: 'ECURA-454', title: 'Recommendation PDF for physician referrals, not declines', qs: [
    { q: 'Physician referrals also get the downloadable PDF', items: [
      M(T, 'TS-REF-020', 'D', 'Visit referred for in-person care shows the referral page in the portal and offers the downloadable PDF'),
      M(T, 'TS-REF-020', 'F', '1. Sign in\n2. Open the referred visit\n3. Download the PDF'),
      M(T, 'TS-REF-020', 'H', 'Referral page shown for the visit; the In-Person Care Recommendation PDF downloads and opens'),
      C(['provider TS-VIS-112'], 'already covers the PDF for a physician referral'),
    ] },
    { q: "Declines do not get the PDF; they show the decline page and the Physician's note", items: [
      M(T, 'TS-REF-019', 'D', "Visit declined at Physician review shows the decline page with the Physician's note and no PDF"),
      M(T, 'TS-REF-019', 'E', 'Physician declined the visit with a note'),
      M(T, 'TS-REF-019', 'F', '1. Sign in\n2. Open the declined visit\n3. Look for a PDF download'),
      M(T, 'TS-REF-019', 'H', "The decline page is shown with the Physician's note; no In-Person Care Recommendation PDF is offered"),
    ] },
  ] },

  { key: 'ECURA-455', title: 'No second visit while one is open for the condition', qs: [
    { q: 'A patient cannot start a new visit for a condition that already has an open visit', items: [
      M(T, 'TS-PORTAL-114', 'D', 'A patient cannot start a new visit for a condition that already has an open visit, and is given a link to that visit'),
      M(T, 'TS-PORTAL-114', 'E', 'Patient with one submitted, undecided visit for a condition'),
      M(T, 'TS-PORTAL-114', 'F', '1. Select New visit\n2. Choose the condition that already has the open visit\n3. Read the message and follow its link\n4. Check the Physician queue for how many cases appear'),
      M(T, 'TS-PORTAL-114', 'G', `${ELENA}; one open acne visit, then a second acne visit attempted`),
      M(T, 'TS-PORTAL-114', 'H', 'The new visit cannot be started; the portal shows "You already have an open visit for [condition]." with the condition name filled in and a link that opens that visit; the Physician queue holds one case'),
    ] },
  ] },

  { key: 'ECURA-456', title: 'Prescription filters, search and refill link', qs: [
    { q: 'Filter by All, Current or Past', items: [
      M(T, 'TS-PORTAL-071', 'D', 'Prescriptions list shows current prescriptions by default and can be filtered by All, Current or Past'),
      M(T, 'TS-PORTAL-071', 'F', '1. Open Prescriptions\n2. Select the Past filter\n3. Select All\n4. Select Current'),
      M(T, 'TS-PORTAL-071', 'H', 'Default shows only the current one; Past shows only the past one; All shows both; Current shows only the current one'),
    ] },
    { q: 'Search matches the medication name and the pharmacy name', items: [
      A(T, 'TS-PORTAL-071', 'TS-PORTAL', {
        B: 'Prescriptions', C: 'Functional',
        D: 'Prescription search matches the medication name and the pharmacy name',
        E: 'Patient has two prescriptions sent to different pharmacies',
        F: '1. Open Prescriptions and select All\n2. Search by a medication name, then clear\n3. Search by a pharmacy name, then clear',
        G: `${ELENA}; lisinopril at "Riverside Community Pharmacy"; nitrofurantoin at "Maple Street Pharmacy"`,
        H: 'Searching "lisinopril" shows only the lisinopril prescription; searching "Maple Street Pharmacy" shows only the nitrofurantoin prescription; clearing restores both',
        I: 'P3', J: 'Automatable' }),
    ] },
    { q: 'A "Start a refill visit" link appears for refill-eligible conditions only and starts a Bridge Refill visit', items: [
      R(T, 'TS-PORTAL-072', 'H', [[' (refill-visit link pending OQ-s5-24)', '; the "Start a refill visit" link is not a refill request']]),
      A(T, 'TS-PORTAL-072', 'TS-PORTAL', {
        B: 'Prescriptions', C: 'Functional',
        D: '"Start a refill visit" appears on Prescriptions for refill-eligible conditions only and starts a new Bridge Refill visit',
        E: 'Patient has one prescription for a refill-eligible condition and one for a condition that is not refill-eligible',
        F: '1. Open Prescriptions and select All\n2. Check each prescription for "Start a refill visit"\n3. Select the link',
        G: `${ELENA}; lisinopril (hypertension, refill-eligible); nitrofurantoin (UTI, not refill-eligible)`,
        H: 'The link appears for the hypertension prescription only; selecting it starts a new Bridge Refill visit and sends no refill request',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-457', title: 'Consent list, no download, no withdrawal', qs: [
    { q: 'The list includes the six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox', items: [
      M(T, 'TS-PORTAL-079', 'G', `${ELENA}; consents given 2026-11-03: the six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox given at account creation (legal texts are placeholders)`),
      M(T, 'TS-PORTAL-079', 'H', 'The six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox are listed, each with its name, status and full date (day, month, year)'),
    ] },
    { q: 'The patient cannot download the signed form', items: [
      M(T, 'TS-PORTAL-083', 'D', 'Each consent links to the form the patient agreed to, with no download of the signed form'),
      M(T, 'TS-PORTAL-083', 'F', '1. Select each consent link\n2. Look for a download control for the signed form'),
      M(T, 'TS-PORTAL-083', 'H', 'Each link opens the matching consent form; the portal offers no download of the signed form'),
    ] },
    { q: 'A consent cannot be withdrawn or updated from the portal', items: [
      R(T, 'TS-FUL-073', 'H', [[' (whether withdrawal is offered at all — open).', '. A consent cannot be withdrawn or updated from the portal; the patient contacts support to update consent records.']]),
    ] },
  ] },

  { key: 'ECURA-460', title: 'Corrections to an issued note', qs: [
    { q: 'An issued note is corrected by voiding it and issuing a new version; the original is marked "Replaced"', items: [
      C(['provider TS-VIS-116', 'patient TS-INTAKE-095', 'provider TS-VIS-023'], 'void and reissue with the original marked "Replaced" is covered; the other two only check that the issued note cannot be edited in place'),
    ] },
  ] },

  { key: 'ECURA-461', title: 'Home recent lists and empty state', qs: [
    { q: 'Home lists the 3 most recent prescriptions and visits, each with View all', items: [
      M(T, 'TS-PORTAL-101', 'E', 'Patient with at least 4 visits, 4 prescriptions and several messages'),
      M(T, 'TS-PORTAL-101', 'F', '1. Sign in\n2. Count and check the order of the prescriptions and visits lists and the order of messages\n3. Select each View all link'),
      M(T, 'TS-PORTAL-101', 'G', `${ELENA}; visits 2026-09-15, 2026-10-12, 2026-11-02, 2026-11-05, each with a prescription`),
      M(T, 'TS-PORTAL-101', 'H', 'Home lists exactly the 3 most recent prescriptions and the 3 most recent visits (2026-09-15 is left out), newest first, each list with a View all link that opens the full list; messages are newest first'),
    ] },
    { q: 'A patient with no visits sees "You have no visits yet." with a Start a visit button', items: [
      M(T, 'TS-PORTAL-105', 'D', 'Home for a patient with no visits shows "You have no visits yet." with a Start a visit button'),
      M(T, 'TS-PORTAL-105', 'F', '1. Sign in\n2. Select Start a visit'),
      M(T, 'TS-PORTAL-105', 'H', 'Home loads without errors and shows "You have no visits yet." with a Start a visit button that opens the new-visit start'),
    ] },
  ] },
];
};
