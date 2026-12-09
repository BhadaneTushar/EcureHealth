# Scenario changes from the Sprint 2 question answers, batch 8 preview (2026-12-07)

**Totals:** 80 cell modifies across 38 scenarios, 6 adds, 13 covered / no-change notes. Provider book: 71 modifies / 6 adds; patient book: 9 modifies / 0 adds.

## ECURA-421 [As a Provider, I should be able to configure, per condition, the sub-options a patient can] — Message routing editor

### The five message topics; sub-options come from the Messaging Reference and the New Auto-Response Templates and are trimmed in the routing editor

- **modify** TS-MSG-017 (provider / 08 Messaging) column F
  - old:
```
1. Open routing for UTI
2. Add a sub-option under Side effects and remove another
3. Save and publish
4. As a UTI patient, open compose and pick Side effects
```
  - new:
```
1. Open the routing editor for UTI and read the message topics
2. Add a sub-option under Side effect and remove another
3. Save and publish
4. As a UTI patient, open compose and pick Side effect
```
- **modify** TS-MSG-017 (provider / 08 Messaging) column H
  - old:
```
1. The patient sees "mild itching" and not "headache"
2. Other conditions are unchanged
```
  - new:
```
1. The patient sees "mild itching" and not "headache"
2. Other conditions are unchanged
3. The message topics are Prescription status, Side effect, Not improving, Medication question and General
```

### The emergency screen (911 or 988) is a fixed outcome the Super Admin can choose without a release

- **modify** TS-MSG-018 (provider / 08 Messaging) column F
  - old:
```
1. Set a sub-option to automatic reply and choose a template
2. Set another to physician review
3. Set another to emergency screen
4. As a patient, send each
```
  - new:
```
1. Set a sub-option to automatic reply and choose a template
2. Set another to physician review
3. Set another to emergency screen (911) and one more to emergency screen (988), with no release
4. Publish, then as a patient, send each
```
- **modify** TS-MSG-018 (provider / 08 Messaging) column H
  - old:
```
1. Each sub-option can have only one outcome
2. Each patient message follows its outcome
```
  - new:
```
1. Each sub-option can have only one outcome
2. Each patient message follows its outcome
3. The outcomes offered are automatic reply (with its template), physician review and emergency screen (911 or 988); choosing any of them needs no release
```
- covered already: provider TS-MSG-019, provider TS-MSG-079, provider TS-MSG-080, provider TS-MSG-082 — Super Admin only, existing templates, exact emergency wording and no-release changes are already tested

### Routing changes use draft and publish with version history, and each publish writes an audit entry

- **modify** TS-MSG-084 (provider / 08 Messaging) column H
  - old:
```
1. An entry shows user, role, time, Configuration category and the previous and new value
2. Versioning of routing follows OQ-w4-16
```
  - new:
```
1. An entry shows user, role, time, Configuration category and the previous and new value
2. The publish writes its own audit entry
3. Version history lists the newly published version and keeps the earlier one
```
- **add** TS-MSG-122 (provider / 08 Messaging) after TS-MSG-084
  - A: TS-MSG-122
  - B: Routing Config
  - C: Functional
  - D: Verify that a routing change saved as a draft does not reach patients until it is published, and each publish adds a version to the history
  - E: Signed in as Super Admin; a published UTI routing exists
  - F: 1. Change one UTI sub-option outcome and save it as a draft ⏎ 2. As a UTI patient, send that sub-option ⏎ 3. Publish the draft ⏎ 4. Send the sub-option again ⏎ 5. Open the routing version history and the audit log
  - G: UTI: Not improving sub-option, automatic reply → physician review
  - H: 1. Before publishing, the patient message still follows the published outcome ⏎ 2. After publishing, it goes to physician review ⏎ 3. Version history lists the new version and the earlier one ⏎ 4. The publish writes an audit entry
  - I: P2
  - J: Automatable
  - N: M2

## ECURA-422 [As a Provider, I should be able to see every emergency event from a submitted intake or a ] — Emergency events on the visit and queue

### The intake self-harm hard stop shows the 988 message, creates no visit, has no charge and keeps only an audit entry

- **modify** TS-MSG-121 (provider / 08 Messaging) column H
  - old:
```
1. No visit exists for the intake stop: it is in no queue tab, has no "Emergency reported" badge and is not shown at the top of the queue
2. The audit log holds one entry for the hard stop with its date and time
3. The messaging emergency on the approved visit is still recorded on that visit and flagged at the top of the queue
```
  - new:
```
1. The 988 message is shown, no charge is made and no visit exists for the intake stop: it is in no queue tab, has no "Emergency reported" badge and is not shown at the top of the queue
2. The audit log holds one entry for the hard stop with its date and time
3. The messaging emergency on the approved visit is still recorded on that visit and flagged at the top of the queue
```

### An emergency reported in messaging is flagged for follow-up; it does not hold or recall a prescription

- **add** TS-MSG-123 (provider / 08 Messaging) after TS-MSG-089
  - A: TS-MSG-123
  - B: Emergency Events
  - C: Functional
  - D: Verify that an emergency reported in messaging flags the visit for follow-up and does not hold or recall the prescription
  - E: An approved visit with its prescription already sent to the pharmacy
  - F: 1. As the patient, reach an emergency hard stop in messaging ⏎ 2. As the physician, open the queue and the visit ⏎ 3. Read the prescription status and check the pharmacy sandbox
  - G: Priya Nair, DOB 1990-03-14, UTI visit; Side effect → trouble breathing
  - H: 1. The visit is flagged for follow-up and shown at the top of the queue ⏎ 2. The prescription is not held or recalled: it stays sent ⏎ 3. No cancellation reaches the pharmacy
  - I: P1
  - J: Automatable
  - N: M2
- covered already: provider TS-MSG-020, provider TS-MSG-021, provider TS-MSG-085, provider TS-MSG-086, provider TS-MSG-087, provider TS-MSG-120 — recording, queue flag, badge, no paging and intake hard stops are already tested

## ECURA-423 [As a Provider, I should be able to see every automatic reply the system sent on my behalf ] — Auto-reply oversight

### A sent auto-reply is corrected by a follow-up correction message in the same thread; the original is never edited

- **modify** TS-MSG-024 (provider / 08 Messaging) column F
  - old:
```
1. Open the entry
2. Send a follow-up reply
3. As the patient, read the thread
```
  - new:
```
1. Open the entry
2. Look for a way to edit the sent automatic reply
3. Send a follow-up correction message
4. As the patient, read the thread
```
- **modify** TS-MSG-024 (provider / 08 Messaging) column H
  - old:
```
1. The follow-up reaches the patient's thread
2. How a sent auto-reply is corrected follows OQ-w4-18
```
  - new:
```
1. The follow-up correction message reaches the patient in the same thread
2. The original automatic reply cannot be edited and still shows its original text
```

## ECURA-424 [As a Provider, I should be able to have the system message the patient on its own at each ] — Automatic stage messages

### Every stage message is a portal message and an email with the Part B wording; SMS also where consented, with no details

- **modify** TS-MSG-102 (provider / 08 Messaging) column D
  - old:
```
Verify the channel used for each stage message once confirmed
```
  - new:
```
Verify that each stage message is sent as a portal message and by email with the Part B wording, plus an SMS with no details where the patient consented to SMS
```
- **modify** TS-MSG-102 (provider / 08 Messaging) column E
  - old:
```
A visit passes through each stage
```
  - new:
```
Two patients, one with SMS consent and one without; their visits pass through each stage
```
- **modify** TS-MSG-102 (provider / 08 Messaging) column F
  - old:
```
1. Note for each stage whether email, SMS or both was sent
```
  - new:
```
1. Take both visits through each stage
2. For each stage, read the portal messages, the email inbox and the phone
3. Compare the portal message and email with the Part B wording
```
- **modify** TS-MSG-102 (provider / 08 Messaging) column H
  - old:
```
1. Channels match the confirmed rule (OQ-w4-23)
```
  - new:
```
1. At every stage both patients receive the stage message as a portal message and by email, with the Part B wording written by Dr. Perez
2. Thinkitive's own status emails do not replace it
3. The patient with SMS consent also receives the EMR Dev Spec SMS with no details
4. The patient without SMS consent receives no SMS
```
- covered already: provider TS-MSG-025, provider TS-MSG-026, provider TS-MSG-100 — stage triggers, template wording and SMS content are already tested; patient-book email scenarios (TS-NOTIF) belong to the notification stories

### Template B6 is used for both the 24-hour and 48-hour reminders; {expiry_time} fills the closing time

- **modify** TS-MSG-098 (provider / 08 Messaging) column H
  - old:
```
1. B6 is sent at 24 h and at 48 h (one template for both — OQ-w4-21)
```
  - new:
```
1. Template B6 is sent at 24 h and at 48 h (one template for both)
2. In each, {expiry_time} is filled with the closing time
```
- covered already: patient TS-CLAR-011 — the same cell (H) is updated under ECURA-452 (stories-8b.js): both reminders use template B6
- how long an unreviewed visit waits before it expires is still [Needs Clarification]; no value added

## ECURA-425 [As a Provider, I should be able to have each automatic message fill in its own details — n] — Automatic message variables

### When a variable value is missing, the sentence that holds it is dropped

- covered already: provider TS-MSG-105 — the same cell (H) is rewritten under ECURA-467 (stories-8c.js): the sentence that holds the missing value is dropped

## ECURA-427 [As a Provider, I should be able to see the payment status of each visit, so that I know wh] — Payment status on the visit

### Provider-side values: Not charged yet, Charged, No charge, Payment failed, Refund requested, Refunded, Refund declined

- **modify** TS-PAY-001 (provider / 12 Payments) column G
  - old:
```
Visits: approved and charged $39.99; declined; refunded
```
  - new:
```
Visits: pending review; approved and charged $39.99; declined; approved with a failed charge; refund requested; refunded $39.99; refund declined
```
- **modify** TS-PAY-001 (provider / 12 Payments) column H
  - old:
```
1. Each visit shows its payment status and amount in the queue
2. The case shows the same status and amount
3. The full provider-side status list is TBD — OQ-w3-27
```
  - new:
```
1. Each visit shows its payment status and amount in the queue
2. The case shows the same status and amount
3. The payment status values used are Not charged yet, Charged, No charge, Payment failed, Refund requested, Refunded and Refund declined, each matching its visit
```

## ECURA-428 [As a Provider, I should be able to review refund requests in the visit queue's Refund sect] — Refund requests: approve or decline

### Refunds are always the full amount; there are no partial refunds

- **modify** TS-PAY-005 (provider / 12 Payments) column H
  - old:
```
1. $39.99 is refunded to the card
2. The request moves to refunded
3. The patient's Payments and receipt show the refund
4. Partial refunds are TBD — OQ-w3-28
```
  - new:
```
1. $39.99 is refunded to the card
2. The request moves to refunded
3. The patient's Payments and receipt show the refund
4. The full amount charged is refunded; no partial amount can be entered
```

### A patient can request a refund only for a duplicate visit or a prescription not received at the pharmacy, both within 48 hours of approval

- **modify** TS-PAY-024 (provider / 12 Payments) column F
  - old:
```
1. As the patient, try to request a refund on each
2. Open the Refund section
```
  - new:
```
1. As the patient, try to request a refund on each, once for a duplicate visit and once for a prescription not received at the pharmacy
2. Read the reasons offered
3. Open the Refund section
```
- **modify** TS-PAY-024 (provider / 12 Payments) column G
  - old:
```
Reasons: duplicate charge; unresolved prescription transmission failure; other error that stops delivery
```
  - new:
```
Reasons: duplicate visit; prescription not received at the pharmacy
```
- **modify** TS-PAY-024 (provider / 12 Payments) column H
  - old:
```
1. Requests at 47 h 59 min and 48 h 00 min reach the Refund section
2. No request can be made at 48 h 01 min or on the $0 visit
3. Each of the three qualifying reasons can be used; the inclusive boundary at exactly 48 h is TBD — OQ-w3-29
```
  - new:
```
1. Requests at 47 h 59 min and 48 h 00 min reach the Refund section
2. No request can be made at 48 h 01 min or on the $0 visit
3. Only the two reasons, duplicate visit and prescription not received at the pharmacy, can be used, and both have the same 48-hour limit from approval; the inclusive boundary at exactly 48 h is TBD — OQ-w3-29
```
- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column G
  - old:
```
Refund requests: Owen Castillo, $39.99, reason "Duplicate charge" (requested); Nora Whitfield, $39.99 (refunded); Marcus Bell, $39.99 (declined)
```
  - new:
```
Refund requests: Owen Castillo, $39.99, reason "Duplicate visit" (requested); Nora Whitfield, $39.99 (refunded); Marcus Bell, $39.99 (declined)
```
- **modify** TS-QUE-064 (provider / 02 Patient Queue Management) column G
  - old:
```
Role: Physician (project-context Test Credentials)
Refund request: Owen Castillo, $39.99, reason "Duplicate charge"
```
  - new:
```
Role: Physician (project-context Test Credentials)
Refund request: Owen Castillo, $39.99, reason "Duplicate visit"
```
- **modify** TS-PAY-044 (provider / 12 Payments) column G
  - old:
```
Role: Physician (project-context Test Credentials); Role: Staff (project-context Test Credentials)
Request: Owen Castillo, $39.99, "Duplicate charge"; charged visit: Grace Huang, $39.99
```
  - new:
```
Role: Physician (project-context Test Credentials); Role: Staff (project-context Test Credentials)
Request: Owen Castillo, $39.99, "Duplicate visit"; charged visit: Grace Huang, $39.99
```
- **modify** TS-PAY-045 (provider / 12 Payments) column G
  - old:
```
Role: Physician (project-context Test Credentials)
Requested: Owen Castillo, $39.99, "Duplicate charge"; refunded: Grace Huang, $39.99
```
  - new:
```
Role: Physician (project-context Test Credentials)
Requested: Owen Castillo, $39.99, "Duplicate visit"; refunded: Grace Huang, $39.99
```
- covered already: patient TS-PAY-050, patient TS-PAY-051, patient TS-PAY-053 — patient request form and its reason list belong to ECURA-447
- covered already: provider TS-PAY-016 — Super Admin full refund for a duplicate charge, transmission failure or other error is handled under ECURA-432

## ECURA-429 [As a Provider, I should be able to view all transactions and refunds, so that I can reconc] — Transaction history (ledger)

### Only the Super Admin can open the ledger; a Physician and Staff cannot

- **modify** TS-PAY-010 (provider / 12 Payments) column D
  - old:
```
Verify that the Super Admin can open the ledger and a physician cannot, including by direct link
```
  - new:
```
Verify that only the Super Admin can open the ledger and a Physician and Staff cannot, including by direct link
```
- **modify** TS-PAY-010 (provider / 12 Payments) column E
  - old:
```
Super Admin and physician accounts
```
  - new:
```
Super Admin, Physician and Staff accounts
```
- **modify** TS-PAY-010 (provider / 12 Payments) column F
  - old:
```
1. Open the transaction history as Super Admin
2. As the physician, look for it and open it by direct link and request (API, endpoint TBD)
```
  - new:
```
1. Open the transaction history as Super Admin
2. As the Physician, look for it and open it by direct link and request (API, endpoint TBD)
3. Repeat step 2 as Staff
4. As Staff, open a patient's payments
```
- **modify** TS-PAY-010 (provider / 12 Payments) column G
  - old:
```
Roles: Super Admin, Physician
```
  - new:
```
Roles: Super Admin, Physician, Staff
```
- **modify** TS-PAY-010 (provider / 12 Payments) column H
  - old:
```
1. The Super Admin can open it
2. The physician cannot see or open it by any route
3. Staff access is TBD — OQ-w3-32
```
  - new:
```
1. The Super Admin can open it
2. The Physician and Staff cannot see or open it by any route
3. Staff see per-patient payment status, amounts and receipts only
```

### Ledger columns, failed charges, totals, no export, net matches the Dashboard

- **modify** TS-PAY-008 (provider / 12 Payments) column F
  - old:
```
1. Open the transaction history
2. Read the entries
3. Filter by a date range
```
  - new:
```
1. Open the transaction history
2. Read the columns and entries
3. Filter by a date range and read the totals
4. Look for an export action
```
- **modify** TS-PAY-008 (provider / 12 Payments) column G
  - old:
```
Charges 2026-11-02 and 2026-11-04; refund 2026-11-05
```
  - new:
```
Charges $39.99 on 2026-11-02 and 2026-11-04; failed charge 2026-11-04; refund $39.99 2026-11-05
```
- **modify** TS-PAY-008 (provider / 12 Payments) column H
  - old:
```
1. Every charge and refund is listed with its transaction ID
2. Only entries in the date range remain after filtering
3. Columns, failed charges and export are TBD — OQ-w3-31
```
  - new:
```
1. Every charge and refund is listed with its transaction ID
2. Only entries in the date range remain after filtering
3. Each row shows the date, visit ID, patient, type (charge or refund), amount, card brand and last 4 digits, and status
4. The failed charge is listed with status Failed and $0 collected
5. Totals for charged, refunded and net are shown for the selected date range
6. The ledger has no export
```
- **modify** TS-DSH-008 (provider / 01 Dashboard) column F
  - old:
```
1. Open the dashboard and select the last month
2. Note the money taken
3. Open the transaction history for the same period
4. Add up the charges and compare
```
  - new:
```
1. Open the dashboard and select the last month
2. Note the money taken
3. Open the transaction history for the same period
4. Add up the charges and refunds and compare them with the charged, refunded and net totals of the transaction history
```
- **modify** TS-DSH-008 (provider / 01 Dashboard) column H
  - old:
```
1. The money taken on the dashboard equals the charges in the transaction history minus the refunds issued in the period
2. Revenue is net of refunds
3. No charge is counted twice
```
  - new:
```
1. The money taken on the dashboard equals the charges in the transaction history minus the refunds issued in the period
2. Revenue is net of refunds
3. No charge is counted twice
4. The net total of the transaction history matches the Dashboard revenue for the same range
```

## ECURA-430 [As Staff or a Provider, I should be able to enter a patient's card in secure fields in the] — Card entry in the Provider Portal

### Payment vendor is Stripe; the portal user sees brand, last 4 digits and expiry only

- **modify** TS-PAY-011 (provider / 12 Payments) column H
  - old:
```
1. The card is saved by staff and by the physician
2. It appears in the patient's saved cards
3. What the portal user sees after saving is TBD — OQ-w3-33
```
  - new:
```
1. The card is saved by staff and by the physician
2. It appears in the patient's saved cards
3. After saving, the portal user sees the card brand, last 4 digits and expiry only
```
- covered already: provider TS-PAY-012 — Stripe secure fields (F and H) are rewritten under ECURA-477 (stories-8c.js)
- provider-side card entry prototype (A26) is still [Needs Clarification]

### The entered card becomes default only if the patient has no card yet or Staff tick "Make default"; the patient is notified by email

- **modify** TS-PAY-027 (provider / 12 Payments) column H
  - old:
```
1. No charge is taken when the card is entered
2. The charge is taken only on approval
3. Whether it becomes the default card and the patient is notified is TBD — OQ-w3-34
```
  - new:
```
1. No charge is taken when the card is entered
2. The charge is taken only on approval
```
- **add** TS-PAY-046 (provider / 12 Payments) after TS-PAY-027
  - A: TS-PAY-046
  - B: Card Entry
  - C: Functional
  - D: Verify that a card entered by Staff becomes the default only if the patient has no card yet or Staff tick "Make default" with the patient's agreement
  - E: Staff signed in; patient A has no saved card; patients B and C each have a default card
  - F: 1. Enter a card for patient A ⏎ 2. Enter a second card for patient B without ticking "Make default" ⏎ 3. Enter a second card for patient C and tick "Make default" with the patient's agreement ⏎ 4. Open each patient's saved cards
  - G: Existing default: Visa ending 4242; new card: Mastercard test card ending 5454, exp 11/2028
  - H: 1. Patient A's new card is the default ⏎ 2. Patient B keeps the Visa ending 4242 as default ⏎ 3. Patient C's default is the Mastercard ending 5454
  - I: P2
  - J: Automatable
  - N: M2
- **add** TS-PAY-047 (provider / 12 Payments) after TS-PAY-027
  - A: TS-PAY-047
  - B: Card Entry
  - C: Functional
  - D: Verify that the patient is notified by email when a card is added to their account in the Provider Portal
  - E: Staff signed in; a patient with an email address on file
  - F: 1. Enter and save a card for the patient ⏎ 2. Open the patient's email inbox
  - G: Elena Ruiz, elena.ruiz@example.com; Mastercard test card ending 5454, exp 11/2028
  - H: 1. The patient receives an email reading "A card ending 5454 was added to your account by Ecura Health." ⏎ 2. The email shows no more of the card number than the last 4 digits
  - I: P2
  - J: Automatable
  - N: M2

## ECURA-431 [As a Provider, I should be able to charge a patient's updated card after a failed payment ] — Charge the updated card

### A visit with a failed payment stays open for 72 hours; paying from the patient portal is removed

- covered already: provider TS-PAY-015, patient TS-PAY-048 — the 72-hour limit and "Closed – Payment not completed" are already tested
- covered already: provider TS-PAY-029, provider TS-VIS-059, patient TS-PAY-045 — updating the card takes no charge until the physician runs it; no provider scenario tests payment from the patient portal

## ECURA-432 [As a Provider, I should be able to refund a charged visit myself with a reason and interna] — Refund without a patient request

### Reasons: Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery

- **modify** TS-PAY-016 (provider / 12 Payments) column H
  - old:
```
1. Both refunds are issued
2. The internal note is optional
3. The reason list is Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, and Other (with a note)
```
  - new:
```
1. Both refunds are issued
2. The internal note is optional
3. The reason list is Duplicate charge, Unresolved prescription transmission failure and Other error preventing delivery
```
- **modify** TS-ERX-019 (provider / 07 Prescription Management) column D
  - old:
```
Verify that cancelling a prescription after an unresolved failure opens a refund pre-filled "Unresolved transmission failure" for the Super Admin to confirm
```
  - new:
```
Verify that cancelling a prescription after an unresolved failure opens a refund pre-filled "Unresolved prescription transmission failure" for the Super Admin to confirm
```
- **modify** TS-ERX-019 (provider / 07 Prescription Management) column H
  - old:
```
1. The prescription is cancelled
2. A $39.99 refund opens pre-filled with the reason "Unresolved transmission failure" for the Super Admin to confirm; it is not issued automatically
3. After confirmation the status reads "Cancelled – refunded"
4. The patient is told of the cancellation and the refund
```
  - new:
```
1. The prescription is cancelled
2. A $39.99 refund opens pre-filled with the reason "Unresolved prescription transmission failure" for the Super Admin to confirm; it is not issued automatically
3. After confirmation the status reads "Cancelled – refunded"
4. The patient is told of the cancellation and the refund
```

### The amount is read-only and always the full amount; there are no partial refunds

- **modify** TS-PAY-033 (provider / 12 Payments) column F
  - old:
```
1. Issue a refund
2. Check the payment processor sandbox
```
  - new:
```
1. Open the refund action and try to change the amount
2. Issue the refund
3. Check the payment processor sandbox
```
- **modify** TS-PAY-033 (provider / 12 Payments) column H
  - old:
```
1. $39.99 is refunded
2. Partial amounts are TBD — OQ-w3-28
```
  - new:
```
1. The amount is read-only and shows the full $39.99
2. $39.99 is refunded; there are no partial refunds
```
- **modify** TS-PAY-036 (provider / 12 Payments) column F
  - old:
```
1. Refund one cent against a charged visit and confirm it succeeds
2. Refund the remaining balance so the visit is fully refunded
3. Attempt a further refund of one cent
4. Check the payment dashboard for the total refunded against that visit
```
  - new:
```
1. Send a refund request for one cent against a charged visit directly (API, endpoint TBD)
2. Issue the refund of the full amount
3. Attempt a further refund of one cent
4. Check the payment dashboard for the total refunded against that visit
```
- **modify** TS-PAY-036 (provider / 12 Payments) column G
  - old:
```
A visit charged at $39.99, refunded at $0.01, then in full, then once more
```
  - new:
```
A visit charged at $39.99; attempts: $0.01, then the full amount, then $0.01 once more
```
- **modify** TS-PAY-036 (provider / 12 Payments) column H
  - old:
```
1. Partial and full refunds both work
2. The total refunded never exceeds the amount charged
3. The attempt beyond the full amount is refused and no money moves
```
  - new:
```
1. The partial refund is refused and no money moves
2. The full $39.99 refund succeeds and the total refunded never exceeds the amount charged
3. The attempt beyond the full amount is refused and no money moves
```

### The patient is notified of the refund by email

- **modify** TS-PAY-018 (provider / 12 Payments) column F
  - old:
```
1. Open the Refunds tab
2. Open the patient's Payments and receipt
```
  - new:
```
1. Open the Refunds tab
2. Open the patient's Payments and receipt
3. Open the patient's email inbox
```
- **modify** TS-PAY-018 (provider / 12 Payments) column H
  - old:
```
1. The refund is listed as refunded, marked issued without a request, with the Super Admin who issued it and when
2. The patient's Payments and receipt show the refund
3. Whether the patient is notified is TBD — OQ-w3-37
```
  - new:
```
1. The refund is listed as refunded, marked issued without a request, with the Super Admin who issued it and when
2. The patient's Payments and receipt show the refund
3. The patient is notified of the refund by email
```

## ECURA-433 [As a System, I should record an audit entry for every view or change of patient data, clin] — Audit events and categories

### Failed sign-in attempts and account lockouts are recorded

- **modify** TS-AUT-025 (provider / 14 Provider Onboarding) column F
  - old:
```
1. Sign in as the physician (with the second factor)
2. Sign out
3. Sign in as a user permitted to read the audit log
4. Open Configuration → Audit log
5. Find the sign-in and sign-out entries
```
  - new:
```
1. Enter a wrong password once, then sign in as the physician (with the second factor)
2. Sign out
3. Sign in as a user permitted to read the audit log
4. Open Configuration → Audit log
5. Find the sign-in and sign-out entries
```
- **modify** TS-AUT-025 (provider / 14 Provider Onboarding) column H
  - old:
```
1. One entry exists for the sign-in
2. One entry exists for the sign-out
3. Each names the user, role and time
4. Whether failed attempts are also recorded is TBD (OQ-w6-04)
```
  - new:
```
1. One entry exists for the sign-in
2. One entry exists for the sign-out
3. Each names the user, role and time
4. One entry also exists for the failed sign-in attempt
```
- **add** TS-AUD-041 (provider / 15 Audit Logs) after TS-AUD-004
  - A: TS-AUD-041
  - B: Record Events
  - C: Security
  - D: Verify that every failed sign-in attempt and the account lockout are recorded under Sign-in
  - E: An active physician account exists; a Super Admin account exists
  - F: 1. Enter a wrong password for the physician until the account locks ⏎ 2. Sign in as the Super Admin and open Configuration → Audit log ⏎ 3. Select the Sign-in chip
  - G: Physician: amelia.hart@example.com; 5 wrong passwords
  - H: 1. One entry exists for each failed sign-in attempt ⏎ 2. One entry exists for the account lockout ⏎ 3. All are in the Sign-in category
  - I: P1
  - J: Automatable
  - N: M2

### Previous and new PHI values are stored in full; patient-data edits are under Patient record changes

- **modify** TS-AUD-015 (provider / 15 Audit Logs) column H
  - old:
```
1. An entry exists for the change
2. It shows the previous and the new value
3. Whether full PHI values are stored is TBD (OQ-w6-16); category TBD (OQ-w6-17)
```
  - new:
```
1. An entry exists for the change
2. It shows the previous and the new value
3. The previous and new values of the PHI field are stored in full
4. The entry is in the Patient record changes category
```

### Six categories: Case actions, Billing and refunds, Configuration, Record access, Sign-in, Patient record changes

- **modify** TS-AUD-020 (provider / 15 Audit Logs) column D
  - old:
```
Verify that each entry belongs to exactly one category: Case actions, Billing and refunds, Configuration or Record access
```
  - new:
```
Verify that each entry belongs to exactly one category: Case actions, Billing and refunds, Configuration, Record access, Sign-in or Patient record changes
```
- **modify** TS-AUD-020 (provider / 15 Audit Logs) column G
  - old:
```
Entries: decision, charge, configuration change, case view
```
  - new:
```
Entries: decision, charge, configuration change, case view, sign-in, sign-out, failed sign-in, lockout, patient phone number edit
```
- **modify** TS-AUD-020 (provider / 15 Audit Logs) column H
  - old:
```
1. Each entry appears under exactly one category
2. Decisions → Case actions; charges/refunds → Billing and refunds; configuration → Configuration; views → Record access
3. Category of sign-in and patient-data change: TBD (OQ-w6-17)
```
  - new:
```
1. Each entry appears under exactly one category
2. Decisions → Case actions; charges/refunds → Billing and refunds; configuration → Configuration; views → Record access
3. Sign-in, sign-out, failed sign-in and lockout → Sign-in; patient-data edits → Patient record changes
```

## ECURA-434 [As a Provider, I should be able to view, filter and export the audit log and see the previ] — View, filter and export the audit log

### Date ranges are Today, 7 days, 30 days and 90 days; chips include Sign-in and Patient record changes

- **modify** TS-AUD-005 (provider / 15 Audit Logs) column F
  - old:
```
1. Choose Last 30 days
2. Select each chip: All, Case actions, Billing and refunds, Configuration, Record access
3. Compare each chip count with the rows shown
```
  - new:
```
1. Read the date-range options and choose 30 days
2. Select each chip: All, Case actions, Billing and refunds, Configuration, Record access, Sign-in, Patient record changes
3. Compare each chip count with the rows shown
```
- **modify** TS-AUD-005 (provider / 15 Audit Logs) column G
  - old:
```
Range: Last 30 days
```
  - new:
```
Range: 30 days
```
- **modify** TS-AUD-005 (provider / 15 Audit Logs) column H
  - old:
```
1. Only entries inside the range are shown
2. Each chip narrows the list to its category
3. Each chip count equals the rows for that category in the range
4. The design offers Last 7 days, Last 30 days, Last 90 days and All time; confirm the list (OQ-w6-18)
```
  - new:
```
1. Only entries inside the range are shown
2. Each chip narrows the list to its category
3. Each chip count equals the rows for that category in the range
4. The date-range options are Today, 7 days, 30 days and 90 days
```
- **modify** TS-AUD-030 (provider / 15 Audit Logs) column D
  - old:
```
Verify the audit-log date-range boundaries for Last 7 days, Last 30 days, Last 90 days and All time
```
  - new:
```
Verify the audit-log date-range boundaries for Today, 7 days, 30 days and 90 days
```
- **modify** TS-AUD-030 (provider / 15 Audit Logs) column F
  - old:
```
1. Open Configuration › Audit log
2. Choose Last 7 days and note which seeded entries are listed
3. Repeat for Last 30 days, Last 90 days and All time
4. Compare the All chip count with the rows listed for each range
```
  - new:
```
1. Open Configuration › Audit log
2. Choose Today and note which seeded entries are listed
3. Repeat for 7 days, 30 days and 90 days
4. Compare the All chip count with the rows listed for each range
```
- **modify** TS-AUD-030 (provider / 15 Audit Logs) column H
  - old:
```
1. Each range lists the entries just inside it and leaves out the entries just outside it
2. All time lists every entry, including the 400-day one
3. Each chip count matches the rows listed for the range
4. Whether a range counts calendar days or a rolling window is TBD — OQ-VB-05
```
  - new:
```
1. Each range lists the entries just inside it and leaves out the entries just outside it
2. The only ranges offered are Today, 7 days, 30 days and 90 days; the 400-day entry appears in none of them
3. Each chip count matches the rows listed for the range
4. Whether a range counts calendar days or a rolling window is TBD — OQ-VB-05
```
- **modify** TS-AUD-033 (provider / 15 Audit Logs) column D
  - old:
```
Verify that the date range filter includes entries on the first and last day of the range
```
  - new:
```
Verify that the Today range includes entries from the start of the current day and none from the day before
```
- **modify** TS-AUD-033 (provider / 15 Audit Logs) column E
  - old:
```
Audit entries recorded on known dates
```
  - new:
```
Audit entries recorded at known times today and yesterday
```
- **modify** TS-AUD-033 (provider / 15 Audit Logs) column F
  - old:
```
1. Note an entry recorded on a specific date
2. Filter for a range starting and ending on that date and confirm the entry appears
3. Filter for a range ending the day before and confirm it does not
4. Attempt a range where the start is later than the end
```
  - new:
```
1. Choose Today
2. Look for the first and the latest entry recorded today
3. Look for the last entry recorded yesterday
4. Choose 7 days and look for all three
```
- **modify** TS-AUD-033 (provider / 15 Audit Logs) column G
  - old:
```
A single-day range, an adjacent range and an inverted range
```
  - new:
```
Entries at 00:01 today, just before the check, and 23:59 yesterday
```
- **modify** TS-AUD-033 (provider / 15 Audit Logs) column H
  - old:
```
1. Entries on the first and last day of the range are included
2. Entries outside are excluded
3. An inverted range is refused with a clear message rather than returning a silently empty list
```
  - new:
```
1. Today includes both of today's entries
2. Today excludes yesterday's entry
3. 7 days includes all three
```
- **modify** TS-AUD-007 (provider / 15 Audit Logs) column F
  - old:
```
1. Apply Last 30 days and the Configuration chip
2. Export
3. Open the exported file
4. Compare its rows with the screen
```
  - new:
```
1. Apply 30 days and the Configuration chip
2. Export
3. Open the exported file
4. Compare its rows with the screen
```
- **modify** TS-AUD-007 (provider / 15 Audit Logs) column G
  - old:
```
Range: Last 30 days; Category: Configuration
```
  - new:
```
Range: 30 days; Category: Configuration
```

### Export is a CSV file of the current filter

- **modify** TS-AUD-007 (provider / 15 Audit Logs) column H
  - old:
```
1. The export contains only the entries of the current filter
2. The rows match the screen
3. Format (CSV proposed): TBD (OQ-w6-20)
```
  - new:
```
1. The export contains only the entries of the current filter
2. The rows match the screen
3. The exported file is a CSV file
```

### Only the Super Admin can view and export the audit log

- **modify** TS-AUD-026 (provider / 15 Audit Logs) column H
  - old:
```
1. The log is visible
2. The export works
3. Physician and Staff access: TBD (OQ-w6-21)
```
  - new:
```
1. The log is visible
2. The export works
3. Only the Super Admin has this access; a Physician and Staff cannot view or export the audit log
```

## ECURA-435 [As a Provider, I should be able to see a visit's audit trail of patient input, system auto] — Visit audit trail tab

### The case has an "Audit trail" tab showing the audit log filtered to that visit

- **modify** TS-AUD-008 (provider / 15 Audit Logs) column F
  - old:
```
1. Open the visit
2. Open its audit trail
3. Read every entry
```
  - new:
```
1. Open the visit
2. Open the case's "Audit trail" tab
3. Read every entry
```
- **modify** TS-AUD-008 (provider / 15 Audit Logs) column H
  - old:
```
1. The trail shows the submission and the clarification answers
2. It shows system-filled items (chart note, pre-filled prescription and pharmacy)
3. It shows the acknowledgment, each change and the decision with user and time
4. Where the trail is shown: TBD (OQ-w6-22)
```
  - new:
```
1. The trail shows the submission and the clarification answers
2. It shows system-filled items (chart note, pre-filled prescription and pharmacy)
3. It shows the acknowledgment, each change and the decision with user and time
4. The "Audit trail" tab shows the audit log filtered to this visit, with no entries from other visits
```

### Only the Super Admin and the physician on the case can open the tab

- **add** TS-AUD-042 (provider / 15 Audit Logs) after TS-AUD-008
  - A: TS-AUD-042
  - B: Visit Audit Trail
  - C: Security
  - D: Verify that only the Super Admin and the physician on the case can open a visit's "Audit trail" tab
  - E: A visit assigned to one physician; Super Admin, a second physician not on the case and Staff accounts exist
  - F: 1. As the physician on the case, open the "Audit trail" tab ⏎ 2. As the Super Admin, open it ⏎ 3. As the second physician and as Staff, look for the tab and request the trail directly (API, endpoint TBD)
  - G: Roles: Super Admin, Physician on the case, Physician not on the case, Staff (project-context Test Credentials)
  - H: 1. The physician on the case and the Super Admin can open the tab ⏎ 2. The other physician and Staff cannot open it and their direct requests are refused ⏎ 3. The physician on the case still cannot open Configuration → Audit log
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-436 [As a System, I should keep audit entries append-only and permanently, block every user fro] — Append-only log and restricted access

### Only the Super Admin can open Configuration → Audit log or export it

- **modify** TS-AUD-013 (provider / 15 Audit Logs) column D
  - old:
```
Verify that only permitted roles see Configuration → Audit log and its export, and a direct URL is refused for others
```
  - new:
```
Verify that only the Super Admin sees Configuration → Audit log and its export, and a direct URL is refused for a Physician and Staff
```
- **modify** TS-AUD-013 (provider / 15 Audit Logs) column F
  - old:
```
1. Sign in as each role and look for the Audit log tab
2. Paste the audit log address directly as a role without permission
3. Try the export as that role
```
  - new:
```
1. Sign in as each role and look for the Audit log tab
2. Paste the audit log address directly as the Physician and as Staff
3. Try the export as each of those roles
```
- **modify** TS-AUD-013 (provider / 15 Audit Logs) column H
  - old:
```
1. Roles without permission do not see the tab
2. A direct URL is refused and no entries are shown
3. Export is refused
4. Which roles are permitted: TBD (OQ-w6-21)
```
  - new:
```
1. The Physician and Staff do not see the tab
2. A direct URL is refused and no entries are shown
3. Export is refused
4. Only the Super Admin can open the log and export it
```
- covered already: provider TS-AUD-011, provider TS-AUD-012, provider TS-AUD-029, provider TS-AUD-014 — append-only and permanent retention are unchanged

## ECURA-440 [As a Patient, I should be able to send a message about a visit within its 7-day messaging ] — Structured message compose

### The five topic categories; sub-options from the Messaging Reference and the New Auto-Response Templates, trimmed in the routing editor

- **modify** TS-MSG-007 (patient / 07 Structured Messaging) column D
  - old:
```
The topic and reason options match the confirmed list
```
  - new:
```
The message topics are the 5 EMR Dev Spec topic categories, with the sub-options published in the routing editor
```
- **modify** TS-MSG-007 (patient / 07 Structured Messaging) column E
  - old:
```
Final topic and sub-option list confirmed
```
  - new:
```
Submitted visit within the messaging window; routing for the condition published
```
- **modify** TS-MSG-007 (patient / 07 Structured Messaging) column F
  - old:
```
1. Open the topic list
2. Open the reasons for each topic
3. Compare with the confirmed list
```
  - new:
```
1. Open the topic list
2. Open the reasons for each topic
3. Compare with the routing editor for the condition
```
- **modify** TS-MSG-007 (patient / 07 Structured Messaging) column H
  - old:
```
The topics and reasons match the confirmed list (5 categories plus 27-Oct sub-options pending shortlisting — OQ-s4-33).
```
  - new:
```
The topics are Prescription status, Side effect, Not improving, Medication question and General; the sub-options under each come from the Messaging Reference and the New Auto-Response Templates, as trimmed by Dr. Perez in the routing editor. The "New medication" sub-option sits under the Medication question topic and the "Send my records" sub-option under the General topic.
```

## ECURA-441 [As a Patient, I should be able to search and filter my messages, read replies, mark a thre] — Message search, resolve and reopen

### Search matches condition, topic, reference number and visit date

- **modify** TS-MSG-026 (patient / 07 Structured Messaging) column F
  - old:
```
1. Search for a term in a thread's topic or condition
2. Search for "zzzz"
```
  - new:
```
1. Search for a thread's condition, then its topic, its reference number and its visit date
2. Search for "zzzz"
```
- **modify** TS-MSG-026 (patient / 07 Structured Messaging) column H
  - old:
```
Matching threads are shown for the first search; the second shows no results. The searchable fields are TBD — OQ-s4-37.
```
  - new:
```
Each search by condition, topic, reference number and visit date shows the matching threads; "zzzz" shows no results.
```

### The four reopen reason options

- **modify** TS-MSG-034 (patient / 07 Structured Messaging) column H
  - old:
```
Four reasons are shown as single choices with no free-text field; Continue stays disabled until a reason is chosen; Cancel closes the selector and the thread is unchanged (reason labels and button label TBD — OQ-s4-39, OQ-PD-07).
```
  - new:
```
Four reasons, "My question wasn't answered", "My symptoms are worse or different", "I need help with my prescription or pharmacy" and "I have a new problem", are shown as single choices with no free-text field; Continue stays disabled until a reason is chosen; Cancel closes the selector and the thread is unchanged (button label TBD — OQ-PD-07).
```
- **modify** TS-MSG-035 (patient / 07 Structured Messaging) column F
  - old:
```
1. Choose each of the 3 escalating reasons (one thread each)
2. As Physician, check the queue
3. Choose the fourth reason
```
  - new:
```
1. Choose "My question wasn't answered", "My symptoms are worse or different" and "I need help with my prescription or pharmacy" (one thread each)
2. As Physician, check the queue
3. Choose "I have a new problem"
```
- **modify** TS-MSG-035 (patient / 07 Structured Messaging) column H
  - old:
```
Each escalation reaches the queue with a unique ESC- reference shown to the patient; the fourth reason opens a new intake.
```
  - new:
```
Each of the three escalations reaches the queue with a unique ESC- reference shown to the patient; "I have a new problem" starts a new visit.
```
