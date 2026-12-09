# Scenario changes from the Sprint 2 question answers, batch 8 preview (2026-12-07)

**Totals:** 269 cell modifies across 131 scenarios, 20 adds, 34 covered / no-change notes. Provider book: 113 modifies / 8 adds; patient book: 156 modifies / 12 adds.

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

## ECURA-442 [As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thought] — 988 self-harm event in messaging is recorded, flagged and pinned

### A 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event

- **modify** TS-MSG-045 (patient / 07 Structured Messaging) column D
  - old:
```
A 988 self-harm stop is logged and flagged according to the confirmed rule
```
  - new:
```
A 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event
```
- **modify** TS-MSG-045 (patient / 07 Structured Messaging) column F
  - old:
```
1. Trigger the 988 screen
2. As Physician, check the visit record and the dashboard
```
  - new:
```
1. Trigger the 988 screen from messaging
2. As Physician, check the visit record, the dashboard and the top of the queue
3. Check the notification channels for any page
```
- **modify** TS-MSG-045 (patient / 07 Structured Messaging) column H
  - old:
```
Logging and flagging follow the confirmed rule (OQ-s4-40).
```
  - new:
```
The visit record shows the self-harm event; it is flagged and pinned to the top of the queue, the same as a 911 event; no message is sent and the Physician is not paged.
```
- **modify** TS-MSG-043 (patient / 07 Structured Messaging) column H
  - old:
```
No message, auto-reply or queue item is created for either alert.
```
  - new:
```
No message or auto-reply is created for either alert and no message is sent to the queue; the recorded event is flagged on the visit (TS-MSG-044, TS-MSG-045).
```
- **modify** TS-MSG-088 (provider / 08 Messaging) column D
  - old:
```
Verify whether a 988 self-harm stop is recorded and flagged once confirmed
```
  - new:
```
Verify that a 988 self-harm event reached in messaging is recorded on the visit, flagged and pinned to the top of the queue, the same as a 911 event
```
- **modify** TS-MSG-088 (provider / 08 Messaging) column H
  - old:
```
1. Recording and flagging follow the confirmed rule (OQ-w4-17)
```
  - new:
```
1. The visit records the 988 self-harm event
2. The visit is flagged and pinned to the top of the queue, the same as a 911 event
```

## ECURA-443 [As a Patient, I should be able to save my credit or debit card during the visit without be] — Payment vendor is Stripe

### The payment vendor is Stripe

- **modify** TS-PAY-008 (patient / 08 Payment Processing) column H
  - old:
```
Card is charged $39.99 once; the payment shows status Charged with the card used. Vendor (Stripe pending — OQ-s6-04).
```
  - new:
```
Card is charged $39.99 once; the payment shows status Charged with the card used. The charge is processed by Stripe.
```
- covered already: patient TS-PAY-068 — already tests the Stripe charge

## ECURA-444 [As a Patient, I should be able to view, search and filter my payments and download a stand] — Payments list content and $0 receipt

### The signed-in payments list can show the condition and medication; the receipt does not show them

- **modify** TS-PAY-063 (patient / 08 Payment Processing) column D
  - old:
```
The payments list shows or hides the condition and medication, consistently with the rule that keeps them off the receipt
```
  - new:
```
The signed-in payments list can show the condition and medication, while the receipt does not show them
```
- **modify** TS-PAY-063 (patient / 08 Payment Processing) column H
  - old:
```
The list follows the confirmed rule and does not contradict the receipt, which must never name the condition or diagnosis (list and search include visit, condition and medication while the receipt must not — open, DP 60).
```
  - new:
```
The signed-in payments list can show the condition and medication and search finds the payment by condition name; the downloaded receipt shows "Telemedicine Consultation" and neither the condition nor the medication.
```

### A $0 visit has a $0 history entry and a downloadable $0.00 receipt marked "No charge"

- **modify** TS-PAY-026 (patient / 08 Payment Processing) column D
  - old:
```
$0 (declined or referred) visit receipt behaviour
```
  - new:
```
A $0 (declined or referred) visit has a $0 payment history entry and a downloadable $0.00 receipt marked "No charge"
```
- **modify** TS-PAY-026 (patient / 08 Payment Processing) column F
  - old:
```
1. Open Payments
2. Look for a receipt on the $0 entry
```
  - new:
```
1. Open Payments
2. Find the $0 entry
3. Download its receipt and read it
```
- **modify** TS-PAY-026 (patient / 08 Payment Processing) column H
  - old:
```
Either a $0 receipt or a history entry only is offered (TBD — OQ-s6-08); no charge shown in either.
```
  - new:
```
The visit has a $0 entry in payment history and a downloadable receipt for $0.00 marked "No charge".
```

## ECURA-445 [As a Patient, I should be able to add a card, set a default card and delete a card in my a] — Default card after deletion

### Deleting the default card makes the most recently added remaining card the default, with a notice

- **modify** TS-PAY-037 (patient / 08 Payment Processing) column D
  - old:
```
Deleting the default card while other cards remain
```
  - new:
```
Deleting the default card while other cards remain makes the most recently added remaining card the default and shows a notice
```
- **modify** TS-PAY-037 (patient / 08 Payment Processing) column E
  - old:
```
Patient with 2 cards; Visa default
```
  - new:
```
Patient with 3 cards added in this order: Visa 4242 (default), Mastercard 5454, then American Express 0005
```
- **modify** TS-PAY-037 (patient / 08 Payment Processing) column F
  - old:
```
1. Delete the default card
2. Check which card is default
```
  - new:
```
1. Open Cards
2. Delete the default card
3. Read the notice and check which card is the default
```
- **modify** TS-PAY-037 (patient / 08 Payment Processing) column G
  - old:
```
Daniel Reyes, DOB 1986-09-03, currently in Ohio, mobile (614) 555-0187, daniel.reyes@example.com; Visa test card ending 4242, exp 08/2029; Mastercard test card ending 5454, exp 11/2028
```
  - new:
```
Daniel Reyes, DOB 1986-09-03, currently in Ohio, mobile (614) 555-0187, daniel.reyes@example.com; Visa test card ending 4242, exp 08/2029; Mastercard test card ending 5454, exp 11/2028; American Express test card ending 0005, exp 05/2030
```
- **modify** TS-PAY-037 (patient / 08 Payment Processing) column H
  - old:
```
New default per rule TBD (OQ-s6-12); never zero defaults while cards exist (to confirm).
```
  - new:
```
The American Express card ending 0005 (the most recently added remaining card) becomes the only default, with the notice "Your default card is now [brand] ending [last 4]." filled with its brand and 0005.
```

### The open-visit block message is confirmed

- **modify** TS-PAY-035 (patient / 08 Payment Processing) column H
  - old:
```
Deletion is blocked with "This card is used for an open visit. Add another card first." (wording to confirm — OQ-s6-10); card remains.
```
  - new:
```
Deletion is blocked with "This card is used for an open visit. Add another card first."; card remains.
```

## ECURA-446 [As a Patient, I should be able to be told when my payment fails that my prescription was n] — Failed payment: patient only updates the card; 72-hour closure

### The patient only updates the card and does not pay from the patient portal; the charge runs only when the Physician re-runs it

- **modify** TS-PAY-043 (patient / 08 Payment Processing) column F
  - old:
```
1. Sign in to the portal
2. Open the visit with the failed payment and select Try again
3. Check the cards listed and the Proceed payment button before choosing a card
4. Choose another saved card
```
  - new:
```
1. Sign in to the portal
2. Open the visit with the failed payment and open the change payment method modal
3. Check the cards listed and look for any pay or charge control
4. Choose another saved card, then check the processor for charges
```
- **modify** TS-PAY-043 (patient / 08 Payment Processing) column H
  - old:
```
The payment modal opens on the decline, lists the saved cards by brand, last 4 and expiry with the failed card marked as failed, offers Add card, and Proceed payment stays disabled until a card is chosen; choosing a card updates the payment method on the visit but takes no charge — the charge runs again only when the physician re-runs it.
```
  - new:
```
The modal lists the saved cards by brand, last 4 and expiry with the failed card marked as failed and offers Add card; it has no control to pay. Choosing a card updates the payment method on the visit and takes no charge; the charge runs again only when the Physician re-runs it.
```
- **modify** TS-PAY-046 (patient / 08 Payment Processing) column D
  - old:
```
Paying again with another declining card keeps the visit in the failed-payment state
```
  - new:
```
When the Physician re-runs the charge on another declining card, the visit stays in the failed-payment state
```
- **modify** TS-PAY-046 (patient / 08 Payment Processing) column F
  - old:
```
1. Change to another decline test card and pay
2. Check status and Prescriptions
```
  - new:
```
1. As the patient, change the payment method to another declining card
2. As the Physician, re-run the charge
3. As the patient, check the visit status, alerts and Prescriptions
```
- **modify** TS-PAY-046 (patient / 08 Payment Processing) column H
  - old:
```
Payment fails again; no prescription sent; the patient is again asked to update payment.
```
  - new:
```
The charge fails again; no prescription is sent; the patient is again asked to update the payment method.
```
- **modify** TS-PAY-066 (patient / 08 Payment Processing) column E
  - old:
```
Visit with a failed payment; Try again → Add card open
```
  - new:
```
Visit with a failed payment; change payment method modal → Add card open
```
- **modify** TS-PAY-066 (patient / 08 Payment Processing) column F
  - old:
```
1. Open the visit and select Try again, then Add card
2. Enter each invalid set below in turn and try Proceed payment
3. Enter a valid new card and proceed
```
  - new:
```
1. Open the visit, open the change payment method modal, then Add card
2. Enter each invalid set below in turn and try to save the card
3. Enter a valid new card and save it
4. Check the processor for charges
```
- **modify** TS-PAY-066 (patient / 08 Payment Processing) column H
  - old:
```
Each invalid set is refused with a field-level message and no charge, and the prescription stays held; expiry in the current month is accepted (boundary); the valid card proceeds to payment (exact error text TBD).
```
  - new:
```
Each invalid set is refused with a field-level message, is not saved, and the prescription stays held; expiry in the current month is accepted (boundary); the valid card is saved as the payment method with no charge until the Physician re-runs it (exact error text TBD).
```
- **modify** TS-PAY-049 (patient / 08 Payment Processing) column D
  - old:
```
Patient cannot pay or change the payment method on another patient's failed visit
```
  - new:
```
Patient cannot change the payment method on another patient's failed visit
```
- **modify** TS-PAY-049 (patient / 08 Payment Processing) column F
  - old:
```
1. As Patient A, send the pay / change-method request with Patient B's visit ID
```
  - new:
```
1. As Patient A, send the change-payment-method request with Patient B's visit ID
```
- covered already: patient TS-PAY-041, TS-PAY-044, TS-PAY-045, TS-PAY-064, provider TS-VIS-059, TS-PAY-029 — no automatic retry, immediate alert and Physician re-run are already covered

### A visit with a failed payment stays open for 72 hours with the status "Payment failed", then closes as "Closed – Payment not completed" at $0

- **modify** TS-PAY-048 (patient / 08 Payment Processing) column H
  - old:
```
At 71:59 the visit is still open waiting for a card update; at 72:00 it closes as "Closed – Payment not completed" with $0 charged and no prescription sent, and the patient is told.
```
  - new:
```
At 71:59 the visit is still open with the status "Payment failed"; at 72:00 it closes as "Closed – Payment not completed" with $0 charged and no prescription sent, and the patient is told.
```

## ECURA-447 [As a Patient, I should be able to request a full refund from my visit in the portal within] — Two refund reasons, Super Admin decides, 48 hours from approval

### The only refund reasons offered are duplicate visit and prescription not received at the pharmacy

- **modify** TS-PAY-051 (patient / 08 Payment Processing) column D
  - old:
```
Refund reasons offered are duplicate charge, unresolved prescription transmission failure and other error that stops delivery; dissatisfaction is not offered
```
  - new:
```
The only refund reasons offered are duplicate visit and prescription not received at the pharmacy; dissatisfaction with the medication is not offered
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column F
  - old:
```
1. Open Request refund
2. Read the reason list
3. Submit once with each offered reason (three visits)
```
  - new:
```
1. Open Request refund
2. Read the reason list
3. Submit once with each offered reason (two visits)
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column G
  - old:
```
Reasons: Duplicate charge; Unresolved prescription transmission failure; Other error that stops delivery
```
  - new:
```
Reasons: duplicate visit; prescription not received at the pharmacy
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column H
  - old:
```
Exactly the three reasons are offered; no "dissatisfied with medication" option; each reason submits.
```
  - new:
```
Exactly two reasons are offered: duplicate visit and prescription not received at the pharmacy. No other reason and no dissatisfaction option is offered; each reason submits.
```
- **modify** TS-PAY-067 (patient / 08 Payment Processing) column G
  - old:
```
Nadia Brooks (synthetic); reason "I was charged more than once"; details "Charged twice for the same allergy visit."
```
  - new:
```
Nadia Brooks (synthetic); reason duplicate visit; details "Charged twice for the same allergy visit."
```

### The Super Admin approves or declines the request

- **modify** TS-PAY-050 (patient / 08 Payment Processing) column D
  - old:
```
Patient requests a refund on a charged visit within 48 hours; the request waits for the provider
```
  - new:
```
Patient requests a refund on a charged visit within 48 hours; the request waits for the Super Admin
```
- **modify** TS-PAY-050 (patient / 08 Payment Processing) column H
  - old:
```
Request is submitted and shows as pending; no automatic refund; payment still Charged until the provider decides.
```
  - new:
```
Request is submitted and shows as pending; no automatic refund; payment still Charged until the Super Admin decides.
```
- **modify** TS-PAY-025 (patient / 08 Payment Processing) column E
  - old:
```
Charged visit whose refund was approved by the provider
```
  - new:
```
Charged visit whose refund was approved by the Super Admin
```
- **modify** TS-PAY-056 (patient / 08 Payment Processing) column D
  - old:
```
Provider approves the refund and the full amount shows as Refunded in Payments
```
  - new:
```
Super Admin approves the refund and the full amount shows as Refunded in Payments
```
- **modify** TS-PAY-056 (patient / 08 Payment Processing) column F
  - old:
```
1. Provider approves the request in the Provider Portal
2. Patient opens Payments and the receipt
```
  - new:
```
1. Super Admin approves the request in the Provider Portal
2. Patient opens Payments and the receipt
```
- **modify** TS-PAY-057 (patient / 08 Payment Processing) column D
  - old:
```
Provider declines the refund and messages the patient; the payment stays charged
```
  - new:
```
Super Admin declines the refund and messages the patient; the payment stays charged
```
- **modify** TS-PAY-057 (patient / 08 Payment Processing) column F
  - old:
```
1. Provider declines the refund request and sends a message
2. As the patient, open the visit, Payments and Messages
3. Open View receipt for the visit
```
  - new:
```
1. Super Admin declines the refund request and sends a message
2. As the patient, open the visit, Payments and Messages
3. Open View receipt for the visit
```
- **modify** TS-PAY-057 (patient / 08 Payment Processing) column H
  - old:
```
Request shows declined; payment remains Charged; the patient sees the provider's message; the receipt shows the refund information as declined with the decision date and the total paid unchanged.
```
  - new:
```
Request shows declined; payment remains Charged; the patient sees the Super Admin's message; the receipt shows the refund information as declined with the decision date and the total paid unchanged.
```

### The 48 hours start at visit approval and apply to duplicate-visit requests too

- **modify** TS-PAY-053 (patient / 08 Payment Processing) column H
  - old:
```
47h59m: shown; 48h01m: hidden; exactly 48h00m per boundary rule TBD (OQ-s6-18 also confirms the start point is approval).
```
  - new:
```
47h59m after approval: shown; 48h01m: hidden; the 48 hours start at visit approval (the charge) and apply the same to a duplicate-visit request; exactly 48h00m per boundary rule TBD (OQ-s6-18).
```
- covered already: patient TS-PAY-054 — a duplicate-visit request after 48 hours is already refused

### A refund is for the full amount charged

- **modify** TS-PAY-073 (patient / 08 Payment Processing) column F
  - old:
```
1. Refund one cent against a charged visit and confirm it succeeds
2. Refund the remaining balance so the visit is fully refunded
3. Attempt a further refund of one cent
4. Check the payment dashboard for the total refunded
```
  - new:
```
1. Request a refund on a charged visit and approve it, looking for any amount field
2. Check the amount refunded on the payment dashboard
3. Attempt a further refund of the same visit
4. Check the total refunded
```
- **modify** TS-PAY-073 (patient / 08 Payment Processing) column G
  - old:
```
A visit charged at $39.99, refunded at $0.01, then in full, then once more
```
  - new:
```
A visit charged at $39.99, refunded once, then attempted again
```
- **modify** TS-PAY-073 (patient / 08 Payment Processing) column H
  - old:
```
Partial and full refunds work and the total refunded never exceeds the amount charged. The attempt beyond the full amount is refused and no money moves, so the practice cannot over-refund by accident.
```
  - new:
```
The refund is the full $39.99 with no option to change the amount. The second attempt is refused and no money moves, so the total refunded never exceeds the amount charged.
```

## ECURA-448 [As a Patient, I should be able to see my visit status, my identity verification status and] — Patient-facing statuses, timeline events and pharmacy status values

### A closed visit shows "Closed" with a reason line and "You have not been charged."

- **modify** TS-PORTAL-001 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; Patient role (project-context Test Credentials); visits (UTI, acne, seasonal allergies, HTN refill, cold sore, pink eye, yeast infection) in: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; Patient role (project-context Test Credentials); visits (UTI, acne, seasonal allergies, HTN refill, cold sore, pink eye, yeast infection) in: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed
```
- **modify** TS-PORTAL-001 (patient / 09 Visit Management) column H
  - old:
```
Each visit shows exactly one status, using exactly one of: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response. No visit shows two statuses or a label outside this list
```
  - new:
```
Each visit shows exactly one status, using exactly one of: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed. No visit shows two statuses or a label outside this list
```
- **modify** TS-PORTAL-004 (patient / 09 Visit Management) column D
  - old:
```
Visit not answered within 72 hours of a clarification request shows "Closed – No Patient Response" and $0 charged
```
  - new:
```
Visit not answered within 72 hours of a clarification request shows "Closed" with the reason line "No reply to your physician's question" and $0 charged
```
- **modify** TS-PORTAL-004 (patient / 09 Visit Management) column H
  - old:
```
Visit shows "Closed – No Patient Response" (label pending OQ-s5-01) and $0 charged in Payments; no prescription listed
```
  - new:
```
Visit shows "Closed" with the reason line "No reply to your physician's question" and states "You have not been charged."; Payments shows $0 charged; no prescription listed
```
- **add** TS-PORTAL-125 (patient / 09 Visit Management) after TS-PORTAL-004
  - A: TS-PORTAL-125
  - B: Visit Status Tracking
  - C: Functional
  - D: A visit closed because required steps were not completed shows "Closed" with the reason line "Required steps not completed"
  - E: A visit seeded as closed for required steps not completed
  - F: 1. Sign in ⏎ 2. Open the closed visit from Visits ⏎ 3. Check the status, the reason line, the charge statement and Payments
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit closed for required steps not completed
  - H: Visit shows "Closed" with the reason line "Required steps not completed" and states "You have not been charged."; Payments shows no charge
  - I: P2
  - J: Partially Automatable
  - N: M2
- **modify** TS-PORTAL-022 (patient / 09 Visit Management) column D
  - old:
```
Invalid transitions: a visit in a final status (Approved, Referred, Not approved, Closed – No Patient Response) offers no patient action that changes its status
```
  - new:
```
Invalid transitions: a visit in a final status (Approved, Referred, Not approved, Closed) offers no patient action that changes its status
```
- **modify** TS-PORTAL-054 (patient / 09 Visit Management) column E
  - old:
```
Visits in Not approved, Referred, Closed – No Patient Response, Under review
```
  - new:
```
Visits in Not approved, Referred, Closed, Under review
```
- **modify** TS-CLAR-012 (patient / 09 Visit Management) column D
  - old:
```
72-hour boundary: a reply at 71:59 is accepted; at 72:00 the visit is closed as "Closed – No Patient Response"
```
  - new:
```
72-hour boundary: a reply at 71:59 is accepted; at 72:00 the visit is closed and shows "Closed" with the reason line "No reply to your physician's question"
```
- **modify** TS-CLAR-012 (patient / 09 Visit Management) column H
  - old:
```
Visit 1 returns to the Physician queue with the badge; Visit 2 closes at 72:00 as "Closed – No Patient Response" with no prescription and $0
```
  - new:
```
Visit 1 returns to the Physician queue with the badge; Visit 2 closes at 72:00 and shows "Closed" with the reason line "No reply to your physician's question", no prescription and $0
```
- **modify** TS-CLAR-014 (patient / 09 Visit Management) column E
  - old:
```
Visit closed as "Closed – No Patient Response"
```
  - new:
```
Visit closed after 72 hours without a reply, showing "Closed" with the reason line "No reply to your physician's question"
```
- **modify** TS-CLAR-016 (patient / 09 Visit Management) column H
  - old:
```
Reminder behaviour after a reply follows the confirmed rule (OQ-s5-15); the visit never closes as "No Patient Response" after a valid reply
```
  - new:
```
Reminder behaviour after a reply follows the confirmed rule (OQ-s5-15); the visit never closes with the reason line "No reply to your physician's question" after a valid reply
```

### The timeline events are a fixed list

- **modify** TS-PORTAL-010 (patient / 09 Visit Management) column H
  - old:
```
Timeline shows each event (submitted, reviewed, clarification requested, clarification answered, decision, prescription sent) once, each with date and time, in chronological order (full event list pending OQ-s5-03)
```
  - new:
```
Timeline shows Submitted, Physician question sent, Reply received, Approved and Prescription sent once each, each with date and time, in chronological order
```
- **modify** TS-PORTAL-011 (patient / 09 Visit Management) column H
  - old:
```
Timeline lists only the submitted event with its date and time; no review, decision or prescription events appear before they happen
```
  - new:
```
Timeline lists only the Submitted event with its date and time; no review, decision or prescription events appear before they happen
```
- **modify** TS-PORTAL-018 (patient / 09 Visit Management) column H
  - old:
```
Status moves Submitted → Under review; both transitions appear on the timeline with timestamps
```
  - new:
```
Status moves Submitted → Under review; the timeline shows Submitted with its date and time
```
- **add** TS-PORTAL-126 (patient / 09 Visit Management) after TS-PORTAL-011
  - A: TS-PORTAL-126
  - B: Visit Status Tracking
  - C: Functional
  - D: Timeline shows the payment, pharmacy change, refund, referral and closure events under their listed names
  - E: Visit A: pharmacy changed, charge failed, card updated, charged, prescription sent, refund requested and refunded. Visit B: referred. Visit C: closed after 72 hours without a clarification reply
  - F: 1. Sign in ⏎ 2. Open the activity timeline of each visit ⏎ 3. Compare the event names, dates and times with the actions performed
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI visit (A), pink eye visit (B), acne visit (C)
  - H: Visit A lists Pharmacy changed, Payment failed, Card updated, Prescription sent, Refund requested and Refunded; Visit B lists Declined / Referred; Visit C lists Closed. Each has its date and time, in the order it happened, with no event name outside the listed set
  - I: P2
  - J: Partially Automatable
  - N: M2

### Pharmacy status values and explanations; the patient never sees "Failed"

- **modify** TS-PORTAL-012 (patient / 09 Visit Management) column H
  - old:
```
Visit shows the pharmacy status and "Riverside Community Pharmacy"; explanation reads exactly "Pharmacies usually have prescriptions ready within a few hours, but timing varies, so you may want to call ahead." (status values pending OQ-s5-04)
```
  - new:
```
Visit shows the pharmacy status "Sent", explained as "Your pharmacy has your prescription" (or "Received by pharmacy" if ScriptSure returns it), and "Riverside Community Pharmacy"; explanation reads exactly "Pharmacies usually have prescriptions ready within a few hours, but timing varies, so you may want to call ahead."
```
- **modify** TS-PORTAL-013 (patient / 09 Visit Management) column D
  - old:
```
Pharmacy status and the "prescription sent" information are not shown before the visit is approved
```
  - new:
```
Before approval the pharmacy status reads "Waiting for approval" and no "prescription sent" information is shown
```
- **modify** TS-PORTAL-013 (patient / 09 Visit Management) column F
  - old:
```
1. Open each unapproved visit
2. Look for pharmacy status or "sent to" information
```
  - new:
```
1. Open each unapproved visit
2. Read the pharmacy status and look for "sent to" information
```
- **modify** TS-PORTAL-013 (patient / 09 Visit Management) column H
  - old:
```
No pharmacy status or "sent to <pharmacy>" information is shown on unapproved visits
```
  - new:
```
Each unapproved visit shows the pharmacy status "Waiting for approval"; no "Sent" status and no "sent to <pharmacy>" information is shown
```
- **add** TS-PORTAL-127 (patient / 09 Visit Management) after TS-PORTAL-013
  - A: TS-PORTAL-127
  - B: Visit Status Tracking
  - C: Integration
  - D: A failed transmission shows "Sending to your pharmacy" to the patient, never "Failed", while the Physician resolves it
  - E: Approved and charged visit; the eRx sandbox is set to reject the transmission
  - F: 1. Physician approves and the transmission fails ⏎ 2. As the patient, open the visit, Prescriptions and home ⏎ 3. Read every pharmacy status
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI visit; pharmacy "Riverside Community Pharmacy, Columbus OH"
  - H: The pharmacy status reads "Sending to your pharmacy" while the Physician resolves the failed transmission; "Failed" appears on no patient screen
  - I: P1
  - J: Partially Automatable
  - N: M2
- **add** TS-PORTAL-128 (patient / 09 Visit Management) after TS-PORTAL-019
  - A: TS-PORTAL-128
  - B: Visit State Model
  - C: Integration
  - D: A cancelled prescription shows the pharmacy status "Cancelled" together with the refund
  - E: Charged visit whose prescription was cancelled after an unresolved transmission failure and refunded
  - F: 1. Sign in as the patient ⏎ 2. Open the visit and Prescriptions ⏎ 3. Read the pharmacy status and the refund information
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI visit charged $39.99, then refunded
  - H: The pharmacy status reads "Cancelled" and is shown with the refund; no "Failed" status appears
  - I: P2
  - J: Partially Automatable
  - N: M2
- covered already: patient TS-PORTAL-014 — payment failure at approval already shows the prescription was not sent and asks to update the payment method

## ECURA-449 [As a Patient, I should be able to see a confirmation when I submit my visit, with my selec] — Confirmation medication details and email wording

### The confirmation shows the selected medication's name, strength and directions with the physician-may-change line

- **modify** TS-PORTAL-030 (patient / 09 Visit Management) column D
  - old:
```
Confirmation shows the medication the patient selected
```
  - new:
```
Confirmation shows the selected medication's name, strength and directions, with the line that the physician may change it
```
- **modify** TS-PORTAL-030 (patient / 09 Visit Management) column H
  - old:
```
Confirmation shows the selected medication (detail level pending OQ-s5-06)
```
  - new:
```
Confirmation shows the selected medication's name, strength and directions, with "Your physician may change this based on your answers."
```

### Visit-status emails use the Part B template wording

- covered already: patient TS-NOTIF-014 to TS-NOTIF-020 — already test the template emails

## ECURA-450 [As a Patient, I should be able to view my past visits with the condition, date, visit type] — Visit filters and search

### Quick filters are All, In progress, Treated, Not treated and Referred

- **modify** TS-PORTAL-042 (patient / 09 Visit Management) column H
  - old:
```
Each filter shows only visits with the matching outcome; All restores the full list (filter values pending OQ-s5-09)
```
  - new:
```
The quick filters are exactly All, In progress, Treated, Not treated and Referred; each shows only visits with the matching outcome; All restores the full list
```

### Visit search matches the condition name and visit ID

- **modify** TS-PORTAL-045 (patient / 09 Visit Management) column D
  - old:
```
Searching the visit list by condition narrows it to matching visits
```
  - new:
```
Searching the visit list by condition name or visit ID narrows it to matching visits
```
- **modify** TS-PORTAL-045 (patient / 09 Visit Management) column F
  - old:
```
1. Open Visits
2. Search "UTI"
3. Clear the search
```
  - new:
```
1. Open Visits
2. Search "UTI", then clear the search
3. Search the acne visit's visit ID, then clear the search
```
- **modify** TS-PORTAL-045 (patient / 09 Visit Management) column H
  - old:
```
Only UTI visits remain; clearing restores the list (searchable fields pending OQ-s5-09)
```
  - new:
```
Searching "UTI" leaves only UTI visits; searching the visit ID leaves only that visit; clearing restores the list
```

## ECURA-452 [As a Patient, I should be able to answer the Physician's clarification request in my porta] — Photo on clarification reply and B6 reminders

### The patient can attach a new photo when the Physician's request asks for one

- **add** TS-CLAR-024 (patient / 09 Visit Management) after TS-CLAR-006
  - A: TS-CLAR-024
  - B: Clarification
  - C: Functional
  - D: The patient can attach a new photo to a clarification reply when the Physician's request asks for a photo
  - E: Visit Under review; the Physician sends a clarification that asks for a photo
  - F: 1. Open the clarification step ⏎ 2. Attach a new photo and send the reply ⏎ 3. As the Physician, open the reply
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit; photo "forehead-today.jpg" (synthetic test image)
  - H: The patient can attach the new photo to the reply, and the Physician receives it with the reply
  - I: P2
  - J: Automatable
  - N: M2

### Template B6 is used for both the 24-hour and the 48-hour reminders

- **modify** TS-CLAR-011 (patient / 09 Visit Management) column H
  - old:
```
No reminder at 23:59; first reminder at 24:00; final reminder at 48:00 stating the visit will close after 72 hours (template B6 use pending OQ-s5-12)
```
  - new:
```
No reminder at 23:59; first reminder at 24:00; final reminder at 48:00 stating the visit will close after 72 hours; both reminders use template B6, with {expiry_time} filling the closing time
```
- covered already: provider TS-MSG-098 — B6 at 24 h and 48 h is already the expected result

## ECURA-454 [As a Patient, I should be able to download my In-Person Care Recommendation as a PDF from ] — Recommendation PDF for physician referrals, not declines

### Physician referrals also get the downloadable PDF

- **modify** TS-REF-020 (patient / 09 Visit Management) column D
  - old:
```
Visit referred for in-person care shows the referral page in the portal
```
  - new:
```
Visit referred for in-person care shows the referral page in the portal and offers the downloadable PDF
```
- **modify** TS-REF-020 (patient / 09 Visit Management) column F
  - old:
```
1. Sign in
2. Open the referred visit
```
  - new:
```
1. Sign in
2. Open the referred visit
3. Download the PDF
```
- **modify** TS-REF-020 (patient / 09 Visit Management) column H
  - old:
```
Referral page shown for the visit
```
  - new:
```
Referral page shown for the visit; the In-Person Care Recommendation PDF downloads and opens
```
- covered already: provider TS-VIS-112 — already covers the PDF for a physician referral

### Declines do not get the PDF; they show the decline page and the Physician's note

- **modify** TS-REF-019 (patient / 09 Visit Management) column D
  - old:
```
Visit declined at Physician review shows the referral page in the portal
```
  - new:
```
Visit declined at Physician review shows the decline page with the Physician's note and no PDF
```
- **modify** TS-REF-019 (patient / 09 Visit Management) column E
  - old:
```
Physician declined the visit
```
  - new:
```
Physician declined the visit with a note
```
- **modify** TS-REF-019 (patient / 09 Visit Management) column F
  - old:
```
1. Sign in
2. Open the declined visit
```
  - new:
```
1. Sign in
2. Open the declined visit
3. Look for a PDF download
```
- **modify** TS-REF-019 (patient / 09 Visit Management) column H
  - old:
```
Referral page shown for the visit
```
  - new:
```
The decline page is shown with the Physician's note; no In-Person Care Recommendation PDF is offered
```

## ECURA-455 [As a Patient, I should be able to start a new visit from my portal without re-entering inf] — No second visit while one is open for the condition

### A patient cannot start a new visit for a condition that already has an open visit

- **modify** TS-PORTAL-114 (patient / 09 Visit Management) column D
  - old:
```
A second visit for the same condition on the same day follows the agreed rule rather than creating a silent duplicate
```
  - new:
```
A patient cannot start a new visit for a condition that already has an open visit, and is given a link to that visit
```
- **modify** TS-PORTAL-114 (patient / 09 Visit Management) column E
  - old:
```
Patient with one visit already submitted today for a condition
```
  - new:
```
Patient with one submitted, undecided visit for a condition
```
- **modify** TS-PORTAL-114 (patient / 09 Visit Management) column F
  - old:
```
1. Submit a visit for a condition and note the time
2. Start another visit for the same condition the same day
3. Note whether it is blocked, warned, or allowed
4. Check the Physician queue for how many cases appear
```
  - new:
```
1. Select New visit
2. Choose the condition that already has the open visit
3. Read the message and follow its link
4. Check the Physician queue for how many cases appear
```
- **modify** TS-PORTAL-114 (patient / 09 Visit Management) column G
  - old:
```
One submitted visit and a second started the same day for the same condition
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; one open acne visit, then a second acne visit attempted
```
- **modify** TS-PORTAL-114 (patient / 09 Visit Management) column H
  - old:
```
The outcome matches the agreed rule and is consistent, and the Physician never receives two cases for the same condition on the same day without that being deliberate. Expected behaviour to be confirmed with the client.
```
  - new:
```
The new visit cannot be started; the portal shows "You already have an open visit for [condition]." with the condition name filled in and a link that opens that visit; the Physician queue holds one case
```

## ECURA-456 [As a Patient, I should be able to view, search and filter my current and past prescription] — Prescription filters, search and refill link

### Filter by All, Current or Past

- **modify** TS-PORTAL-071 (patient / 09 Visit Management) column D
  - old:
```
Prescriptions list shows current prescriptions by default, with an option to see all
```
  - new:
```
Prescriptions list shows current prescriptions by default and can be filtered by All, Current or Past
```
- **modify** TS-PORTAL-071 (patient / 09 Visit Management) column F
  - old:
```
1. Open Prescriptions
2. Select the option to see all
```
  - new:
```
1. Open Prescriptions
2. Select the Past filter
3. Select All
4. Select Current
```
- **modify** TS-PORTAL-071 (patient / 09 Visit Management) column H
  - old:
```
Default shows only the current one; "all" shows both
```
  - new:
```
Default shows only the current one; Past shows only the past one; All shows both; Current shows only the current one
```

### Search matches the medication name and the pharmacy name

- **add** TS-PORTAL-129 (patient / 09 Visit Management) after TS-PORTAL-071
  - A: TS-PORTAL-129
  - B: Prescriptions
  - C: Functional
  - D: Prescription search matches the medication name and the pharmacy name
  - E: Patient has two prescriptions sent to different pharmacies
  - F: 1. Open Prescriptions and select All ⏎ 2. Search by a medication name, then clear ⏎ 3. Search by a pharmacy name, then clear
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; lisinopril at "Riverside Community Pharmacy"; nitrofurantoin at "Maple Street Pharmacy"
  - H: Searching "lisinopril" shows only the lisinopril prescription; searching "Maple Street Pharmacy" shows only the nitrofurantoin prescription; clearing restores both
  - I: P3
  - J: Automatable
  - N: M2

### A "Start a refill visit" link appears for refill-eligible conditions only and starts a Bridge Refill visit

- **modify** TS-PORTAL-072 (patient / 09 Visit Management) column H
  - old:
```
No edit or refill-request action; the API rejects changes (refill-visit link pending OQ-s5-24)
```
  - new:
```
No edit or refill-request action; the API rejects changes; the "Start a refill visit" link is not a refill request
```
- **add** TS-PORTAL-130 (patient / 09 Visit Management) after TS-PORTAL-072
  - A: TS-PORTAL-130
  - B: Prescriptions
  - C: Functional
  - D: "Start a refill visit" appears on Prescriptions for refill-eligible conditions only and starts a new Bridge Refill visit
  - E: Patient has one prescription for a refill-eligible condition and one for a condition that is not refill-eligible
  - F: 1. Open Prescriptions and select All ⏎ 2. Check each prescription for "Start a refill visit" ⏎ 3. Select the link
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; lisinopril (hypertension, refill-eligible); nitrofurantoin (UTI, not refill-eligible)
  - H: The link appears for the hypertension prescription only; selecting it starts a new Bridge Refill visit and sends no refill request
  - I: P2
  - J: Automatable
  - N: M2

## ECURA-457 [As a Patient, I should be able to view the consents I gave, each with its date, so that I ] — Consent list, no download, no withdrawal

### The list includes the six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox

- **modify** TS-PORTAL-079 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; consents given 2026-11-03 (HIPAA, Telemedicine, SMS opt-in per prototype; final list OQ-s5-25)
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; consents given 2026-11-03: the six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox given at account creation (legal texts are placeholders)
```
- **modify** TS-PORTAL-079 (patient / 09 Visit Management) column H
  - old:
```
Every consent given is listed with its name, status and full date (day, month, year)
```
  - new:
```
The six required consent checkboxes in CIF v7.2 and the prior-authorization checkbox are listed, each with its name, status and full date (day, month, year)
```

### The patient cannot download the signed form

- **modify** TS-PORTAL-083 (patient / 09 Visit Management) column D
  - old:
```
Each consent links to the form the patient agreed to
```
  - new:
```
Each consent links to the form the patient agreed to, with no download of the signed form
```
- **modify** TS-PORTAL-083 (patient / 09 Visit Management) column F
  - old:
```
1. Select each consent link
```
  - new:
```
1. Select each consent link
2. Look for a download control for the signed form
```
- **modify** TS-PORTAL-083 (patient / 09 Visit Management) column H
  - old:
```
Each link opens the matching consent form
```
  - new:
```
Each link opens the matching consent form; the portal offers no download of the signed form
```

### A consent cannot be withdrawn or updated from the portal

- **modify** TS-FUL-073 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
No control alters or removes a consent entry through the interface or a direct request, so the record of what was accepted and when cannot be changed after the fact (whether withdrawal is offered at all — open).
```
  - new:
```
No control alters or removes a consent entry through the interface or a direct request, so the record of what was accepted and when cannot be changed after the fact. A consent cannot be withdrawn or updated from the portal; the patient contacts support to update consent records.
```

## ECURA-460 [As a Patient, I should be able to download my approved note from the portal, so that I can] — Corrections to an issued note

### An issued note is corrected by voiding it and issuing a new version; the original is marked "Replaced"

- covered already: provider TS-VIS-116, patient TS-INTAKE-095, provider TS-VIS-023 — void and reissue with the original marked "Replaced" is covered; the other two only check that the issued note cannot be edited in place

## ECURA-461 [As a Patient, I should be able to see my active or unfinished visit and recent records whe] — Home recent lists and empty state

### Home lists the 3 most recent prescriptions and visits, each with View all

- **modify** TS-PORTAL-101 (patient / 09 Visit Management) column E
  - old:
```
Patient with several visits, prescriptions and messages
```
  - new:
```
Patient with at least 4 visits, 4 prescriptions and several messages
```
- **modify** TS-PORTAL-101 (patient / 09 Visit Management) column F
  - old:
```
1. Sign in
2. Check the order in each block
```
  - new:
```
1. Sign in
2. Count and check the order of the prescriptions and visits lists and the order of messages
3. Select each View all link
```
- **modify** TS-PORTAL-101 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; visits 2026-10-12, 2026-11-02, 2026-11-05
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; visits 2026-09-15, 2026-10-12, 2026-11-02, 2026-11-05, each with a prescription
```
- **modify** TS-PORTAL-101 (patient / 09 Visit Management) column H
  - old:
```
Each block is ordered newest first (number of items pending OQ-s5-36)
```
  - new:
```
Home lists exactly the 3 most recent prescriptions and the 3 most recent visits (2026-09-15 is left out), newest first, each list with a View all link that opens the full list; messages are newest first
```

### A patient with no visits sees "You have no visits yet." with a Start a visit button

- **modify** TS-PORTAL-105 (patient / 09 Visit Management) column D
  - old:
```
Home for a patient with no visits loads without errors and offers New visit
```
  - new:
```
Home for a patient with no visits shows "You have no visits yet." with a Start a visit button
```
- **modify** TS-PORTAL-105 (patient / 09 Visit Management) column F
  - old:
```
1. Sign in
```
  - new:
```
1. Sign in
2. Select Start a visit
```
- **modify** TS-PORTAL-105 (patient / 09 Visit Management) column H
  - old:
```
Home loads with New visit offered (empty-state message pending OQ-s5-36)
```
  - new:
```
Home loads without errors and shows "You have no visits yet." with a Start a visit button that opens the new-visit start
```

## ECURA-462 [As a Patient, I should be able to leave an unfinished visit and return to the exact step l] — Save and resume, expiry of an unfinished visit

### The patient re-confirms the current state on every resume

- **modify** TS-PORTAL-108 (patient / 09 Visit Management) column F
  - old:
```
1. Select Continue on each
2. Check the step opened and earlier answers
```
  - new:
```
1. Select Continue on each
2. Re-confirm the current state when asked
3. Check the step opened and earlier answers
```
- **modify** TS-PORTAL-108 (patient / 09 Visit Management) column H
  - old:
```
Each opens at the step where the patient stopped; earlier answers are kept
```
  - new:
```
On every resume the patient is asked to re-confirm the current state; each visit then opens at the exact step where the patient stopped; earlier answers are kept
```
- **modify** TS-INTAKE-136 (patient / 04 Condition & Assessment) column H
  - old:
```
Portal home shows the unfinished visit with the steps remaining; resuming opens step 5 with the step 1–4 answers kept; the visit is not charged and does not reach the Physician queue.
```
  - new:
```
Portal home shows the unfinished visit with the steps remaining; on resuming, the patient re-confirms the current state and the visit opens at step 5 with the step 1–4 answers kept; the visit is not charged and does not reach the Physician queue.
```
- **modify** TS-AUTH-062 (patient / 02 Account & Identity) column H
  - old:
```
The unfinished visit opens with the three answers restored from the draft and the patient continues from where they stopped.
```
  - new:
```
The patient re-confirms the current state on resuming; the unfinished visit opens with the three answers restored from the draft and the patient continues from where they stopped.
```
- **modify** TS-PORTAL-122 (patient / 09 Visit Management) column H
  - old:
```
The unfinished visit is clearly shown on the dashboard with a way back into it, and it reopens at or near the step the patient left, so nobody has to find their place by clicking through from the beginning.
```
  - new:
```
The unfinished visit is clearly shown on the dashboard with a way back into it; the patient re-confirms the current state and the visit reopens at the exact step the patient left, so nobody has to find their place by clicking through from the beginning.
```
- **modify** TS-INTAKE-155 (patient / 04 Condition & Assessment) column H
  - old:
```
The visit reopens at or near the question last reached with the earlier answers intact, so a long questionnaire is never lost to one interruption. Exact resume point to be confirmed with the client.
```
  - new:
```
The patient re-confirms the current state, then the visit reopens at the exact step where the patient stopped with the earlier answers intact, so a long questionnaire is never lost to one interruption.
```

### An unfinished visit is kept for 14 days and then expires

- **add** TS-PORTAL-131 (patient / 09 Visit Management) after TS-PORTAL-122
  - A: TS-PORTAL-131
  - B: Unfinished Visit
  - C: Functional
  - D: An unfinished visit is kept for 14 days and then expires, and opening an expired visit shows the expiry message
  - E: Two unfinished visits whose age can be controlled (clock control or seeded dates)
  - F: 1. Open the first visit 13 days after it was left unfinished and re-confirm the current state ⏎ 2. Open the second visit more than 14 days after it was left unfinished ⏎ 3. Read what is shown
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; unfinished UTI visits aged 13 days and 15 days
  - H: 1. The 13-day-old visit is still kept and resumes at the step where the patient stopped ⏎ 2. The 15-day-old visit has expired and opening it shows "This visit expired because it wasn't finished. Please start a new visit."
  - I: P2
  - J: Partially Automatable
  - N: M2

### No automated follow-up to patients who drop off mid-process

- **add** TS-PORTAL-132 (patient / 09 Visit Management) after TS-PORTAL-122
  - A: TS-PORTAL-132
  - B: Unfinished Visit
  - C: Functional
  - D: No automated follow-up is sent to a patient who drops off mid-process
  - E: Patient with SMS consent and email updates on; a visit left unfinished; clock control
  - F: 1. Leave a visit unfinished ⏎ 2. Advance the clock past 14 days ⏎ 3. Check the email inbox and the phone for any follow-up about the unfinished visit
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI visit left at the Pharmacy step
  - H: No automated follow-up email or SMS is sent about the unfinished visit.
  - I: P3
  - J: Partially Automatable
  - N: M2

## ECURA-463 [As a Patient, I should be able to receive text updates about my visit status, so that I kn] — Visit status texts

### A text is sent when a prescription is corrected after transmission

- **modify** TS-NOTIF-005 (patient / 10 Communication & Notifications) column D
  - old:
```
Prescription change triggers an SMS that does not name the medication
```
  - new:
```
Prescription corrected after transmission triggers an SMS that does not name the medication
```
- **modify** TS-NOTIF-005 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Physician changes the prescription
2. Read the SMS
```
  - new:
```
1. Physician corrects the transmitted prescription
2. Read the SMS
```
- **modify** TS-NOTIF-005 (patient / 10 Communication & Notifications) column H
  - old:
```
SMS sent; contains no medication name (wording TBD — OQ-s6-21).
```
  - new:
```
SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." is sent and contains no medication name.
```

### Texts for clarification reminders, failed payment, new Physician reply and refund outcome

- **modify** TS-NOTIF-011 (patient / 10 Communication & Notifications) column D
  - old:
```
Other candidate events (visit expiring soon, new message reply, refund outcome) — SMS behaviour
```
  - new:
```
Clarification reminders, a failed payment, a new Physician reply and a refund outcome each send a text with no details
```
- **modify** TS-NOTIF-011 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Trigger each event
2. Check the phone
```
  - new:
```
1. Leave a clarification unanswered to the 24-hour and 48-hour reminders
2. Cause a payment to fail
3. Send a Physician reply
4. Record a refund outcome
5. Read each text and count it toward the 24-hour limit (space the events so the limit is not exceeded)
```
- **modify** TS-NOTIF-011 (patient / 10 Communication & Notifications) column H
  - old:
```
Whether these send texts is TBD (OQ-s6-23); any text sent follows the no-PHI rule and the cap.
```
  - new:
```
A text is sent for the 24-hour reminder, the 48-hour reminder, the failed payment, the new Physician reply and the refund outcome; each counts toward the limit of 3 texts in any 24-hour period and contains no details.
```

### Card charge text and no PHI in texts

- covered already: TS-NOTIF-006, TS-NOTIF-008, TS-NOTIF-010, TS-PAY-042, TS-MSG-100 — Card charge text, no health detail and STOP handling already covered; no wording is given for the card charge text.

## ECURA-464 [As a Patient, I should be able to receive email confirmations of key visit events, so that] — Visit event emails

### Approved email for a visit with a note add-on

- **modify** TS-NOTIF-018 (patient / 10 Communication & Notifications) column H
  - old:
```
B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. A Bridge Refill approval states $39.99 as well; the note add-on amount is still open (OQ-s6-05).
```
  - new:
```
B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. A Bridge Refill approval states $39.99 as well.
```
- **add** TS-NOTIF-045 (patient / 10 Communication & Notifications) after TS-NOTIF-018
  - A: TS-NOTIF-045
  - B: Email
  - C: Functional
  - D: Approved email for a visit with a note add-on shows each charged item and the total, and omits a note that was not issued
  - E: Two acute visits with a work/school note add-on: one where the note is issued, one where the note is declined
  - F: 1. Approve the first visit and issue the note ⏎ 2. Approve the second visit and decline the note ⏎ 3. Open both approved emails and read the amounts
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; visit $39.99, work/school note $14.99
  - H: 1. The first email shows visit $39.99, work/school note $14.99 and total $54.98 ⏎ 2. The second email does not list the note that was not issued
  - I: P1
  - J: Partially Automatable
  - N: M2

### Visit-status emails use the Part B wording

- covered already: TS-MSG-026, TS-NOTIF-014, TS-NOTIF-019, TS-NOTIF-020 — Stage messages are already compared word for word with the client templates B1–B7, A2 and A3.

## ECURA-465 [As a Patient, I should be able to be notified once my prescription is sent to the pharmacy] — Prescription sent notice and final medication

### No separate "medication changed" notice

- **modify** TS-NOTIF-027 (patient / 10 Communication & Notifications) column D
  - old:
```
Physician changes the patient's chosen medication: portal shows the final one, no patient confirmation needed, and the patient is notified
```
  - new:
```
Physician changes the patient's chosen medication: portal shows the final one, no patient confirmation needed, and only the usual prescription-sent notice is sent
```
- **modify** TS-NOTIF-027 (patient / 10 Communication & Notifications) column H
  - old:
```
Prescription sent without asking the patient; portal shows medication B only; the patient receives a changed-medication notice (wording / PHI level TBD — OQ-s6-21).
```
  - new:
```
Prescription sent without asking the patient; portal shows medication B only; the patient receives the usual prescription-sent notice and no separate "medication changed" notice.
```
- **modify** TS-ERX-008 (provider / 07 Prescription Management) column D
  - old:
```
Verify that the patient is told the final prescribed medication and the portal shows it, not the original choice
```
  - new:
```
Verify that the patient gets the usual prescription-sent notice for a replaced medication and the portal shows the final prescribed medication, not the original choice
```
- **modify** TS-ERX-008 (provider / 07 Prescription Management) column H
  - old:
```
1. The patient is notified of the final medication, dosage, instructions and precautions
2. The patient portal shows the final prescribed medication, not the original choice
```
  - new:
```
1. The patient receives the usual prescription-sent notice and no separate "medication changed" notice
2. The patient portal shows the final prescribed medication, dosage, instructions and precautions, not the original choice
```

### Prescription corrections

- covered already: TS-NOTIF-028, TS-ERX-026, TS-MED-017 — Correction SMS wording and final medication in the portal already covered.

## ECURA-466 [As a Patient, I should be able to give or withdraw my SMS consent and choose my email noti] — SMS consent and email preferences

### Emails still sent, and not sent, when email updates are off

- **modify** TS-NOTIF-032 (patient / 10 Communication & Notifications) column H
  - old:
```
Preference saved; which emails are still sent when off TBD (OQ-s6-31).
```
  - new:
```
Preference saved; visit and account emails (decisions, payment failed, receipts, refunds, security) are still sent; no reminder or news emails are sent.
```
- **modify** TS-NOTIF-037 (patient / 10 Communication & Notifications) column D
  - old:
```
Emails that are still sent when the patient turns email updates off match the confirmed essential list
```
  - new:
```
With email updates off, visit and account emails are still sent and no reminder or news emails are sent
```
- **modify** TS-NOTIF-037 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Turn email updates off in Account > Notifications
2. Have a visit approved and check the mailbox
3. Cause a payment to fail and check
4. Trigger a receipt and check
```
  - new:
```
1. Turn email updates off in Account > Notifications
2. Have a visit approved and check the mailbox
3. Cause a payment to fail and check
4. Trigger a receipt, a refund and a security email and check
5. Trigger a reminder email and a news email and check
```
- **modify** TS-NOTIF-037 (patient / 10 Communication & Notifications) column G
  - old:
```
Email updates off; approval, payment failure and receipt events
```
  - new:
```
Email updates off; approval, payment failure, receipt, refund, security, reminder and news events
```
- **modify** TS-NOTIF-037 (patient / 10 Communication & Notifications) column H
  - old:
```
Only the confirmed essential emails still arrive and the patient is never left unaware of a payment failure or a charge, while optional updates stop (which emails remain when email updates are off — open).
```
  - new:
```
The decision, payment failed, receipt, refund and security emails still arrive; no reminder or news email is sent.
```
- **modify** TS-NOTIF-044 (patient / 10 Communication & Notifications) column H
  - old:
```
Optional messages arrive only by the chosen method and not the other, while the confirmed essential messages still reach the patient whichever method is chosen, so a preference never hides a payment failure.
```
  - new:
```
Optional messages arrive only by the chosen method and not the other; with email updates off, visit and account emails (decisions, payment failed, receipts, refunds, security) are still sent and no reminder or news emails are sent, so a preference never hides a payment failure.
```

### Consent and preference changes

- covered already: TS-NOTIF-029, TS-NOTIF-030, TS-NOTIF-031, TS-FUL-041, TS-AUTH-084 — Consent default, single question and settings changes already covered.

## ECURA-467 [As a Patient who sends a message outside review hours, I should receive an automatic reply] — After-hours reply and unfilled variables

### The sentence that holds a missing value is dropped

- **modify** TS-MSG-105 (provider / 08 Messaging) column H
  - old:
```
1. No "{rx_ref_number}" text or blank gap appears
2. Handling of the missing value follows OQ-w4-25
```
  - new:
```
1. No "{rx_ref_number}" text or blank gap appears
2. The sentence that holds the missing value is dropped
```

### After-hours reply and placeholders

- covered already: TS-MSG-017, TS-MSG-029, TS-MSG-071, TS-SET-050, TS-NOTIF-021 — After-hours reply and no-placeholder rule already covered.

## ECURA-468 [As a Patient, I should be able to report a medication I did not list or have started since] — Report a medication and request records

### Report any medication with search-with-suggestions, under Medication question

- **modify** TS-MSG-048 (patient / 07 Structured Messaging) column D
  - old:
```
Through the "Update my medications" sub-option, the patient reports a medication not listed, or started since the visit, and it reaches the Physician for review
```
  - new:
```
Through the "New medication" sub-option under the Medication question topic, the patient reports a medication not listed, or started since the visit, and it reaches the Physician for review
```
- **modify** TS-MSG-048 (patient / 07 Structured Messaging) column F
  - old:
```
1. Choose the "Update my medications" sub-option
2. Enter "Started sertraline 50 mg daily on Nov 1" as the detail
3. Send
4. As Physician, check the message center
```
  - new:
```
1. Choose the Medication question topic and the "New medication" sub-option
2. Find the medication with the same search-with-suggestions as the intake medication step and select it
3. Send
4. As Physician, check the message center and the visit
```
- **modify** TS-MSG-048 (patient / 07 Structured Messaging) column G
  - old:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; Physician role (project-context Test Credentials)
```
  - new:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; medication: sertraline 50 mg; Physician role (project-context Test Credentials)
```
- **modify** TS-MSG-048 (patient / 07 Structured Messaging) column H
  - old:
```
The update reaches the Physician on the visit. Routing, reply and whether the profile medication list updates are TBD — OQ-s4-41.
```
  - new:
```
Any medication can be reported through the search-with-suggestions; the report routes to the Physician for review, is not answered automatically, and the reported medication is recorded on the visit so the Physician sees it at review.
```

### "Send my records" under the General topic with recipient details and visit(s)

- **modify** TS-MSG-010 (patient / 07 Structured Messaging) column F
  - old:
```
1. Choose "Send my records" as the reason
2. Send
3. Check the thread and, as Physician, the message center
```
  - new:
```
1. Choose the General topic and "Send my records" as the reason
2. Send
3. Check the thread and, as Physician, the message center
```
- **modify** TS-MSG-049 (patient / 07 Structured Messaging) column F
  - old:
```
1. Choose "Send my records"
2. Enter the receiving clinic in the detail ("Lakeside Family Medicine, fax (614) 555-0199")
3. Send
4. As Physician or staff, check the request
```
  - new:
```
1. Choose the General topic and the "Send my records" sub-option
2. Supply the receiving clinician name, practice, fax or address, and which visit(s)
3. Send
4. As Super Admin, check the request
```
- **modify** TS-MSG-049 (patient / 07 Structured Messaging) column G
  - old:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI
```
  - new:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; receiving clinician Dr. Owen Marsh, Lakeside Family Medicine, fax (614) 555-0199; visit: the approved UTI visit
```
- **modify** TS-MSG-049 (patient / 07 Structured Messaging) column H
  - old:
```
The request is stored on the visit with the recipient details. How the recipient is captured and how the request is verified and fulfilled is TBD — OQ-s4-42.
```
  - new:
```
The request is routed to the practice with the receiving clinician name, practice, fax or address and the visit(s); records are not sent automatically.
```

### Super Admin sends the records; Staff cannot see clinical data; audit log

- **add** TS-MSG-124 (provider / 08 Messaging) after TS-MSG-040
  - A: TS-MSG-124
  - B: Message Access
  - C: Security
  - D: Verify that a records request is handled by the Super Admin, Staff cannot see clinical data, and the request is recorded in the audit log
  - E: A patient has sent a "Send my records" request; Super Admin and Staff accounts exist
  - F: 1. Sign in as Staff and look for the records request and any clinical data ⏎ 2. Sign in as the Super Admin, open the request and send the records ⏎ 3. Open the audit log and find the records request
  - G: Patient: Priya Raman (synthetic); receiving clinician Dr. Owen Marsh, Lakeside Family Medicine, fax (614) 555-0199; roles: Staff and Super Admin (project-context Test Credentials)
  - H: 1. Staff cannot see clinical data ⏎ 2. The Super Admin sends the records; nothing was sent automatically ⏎ 3. The records request is recorded in the audit log
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-469 [As a Patient, I should receive at most three SMS in any 24 hours, with further updates and] — SMS cap and failed texts

### Rolling 24-hour window; an update over the cap is sent by email

- **modify** TS-NOTIF-009 (patient / 10 Communication & Notifications) column D
  - old:
```
SMS cap: the 3rd text in 24 hours is sent, the 4th is not, and texts resume after the 24-hour window
```
  - new:
```
SMS cap: the 3rd text in a rolling 24 hours is sent, the 4th goes by email instead, and texts resume once the window allows
```
- **modify** TS-NOTIF-009 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Generate 3 triggers within 24 hours
2. Generate a 4th trigger within the same 24 hours
3. Generate another trigger after the 24 hours from the first text
```
  - new:
```
1. Generate 3 triggers within 24 hours
2. Generate a 4th trigger within the same 24 hours
3. Generate a trigger after midnight but still within 24 hours of the first text
4. Generate another trigger more than 24 hours after the first text
```
- **modify** TS-NOTIF-009 (patient / 10 Communication & Notifications) column G
  - old:
```
Texts at 09:00, 11:00, 15:00; 4th trigger 18:00 same day; next trigger 09:01 next day (rolling vs calendar window TBD — OQ-s6-22)
```
  - new:
```
Texts at 09:00, 11:00, 15:00; 4th trigger 18:00 same day; 5th trigger 00:30 next day; next trigger 09:01 next day
```
- **modify** TS-NOTIF-009 (patient / 10 Communication & Notifications) column H
  - old:
```
Texts 1–3 sent; 4th not sent by SMS; the next-day text is sent.
```
  - new:
```
Texts 1–3 sent; the 18:00 and 00:30 updates are not sent by SMS and are sent by email instead (rolling window, not calendar day); the 09:01 text is sent.
```
- **modify** TS-NOTIF-012 (patient / 10 Communication & Notifications) column D
  - old:
```
Updates over the SMS cap are not lost: held until the window passes or sent by email
```
  - new:
```
An update over the SMS cap is not dropped or held: it is sent by email instead
```
- **modify** TS-NOTIF-012 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Trigger a 4th status update
2. Check SMS after the window and the inbox
```
  - new:
```
1. Trigger a 4th status update
2. Check the email inbox
3. Check the phone after the 24-hour window passes
```
- **modify** TS-NOTIF-012 (patient / 10 Communication & Notifications) column H
  - old:
```
The update reaches the patient either by email or by a held SMS after the window (rule TBD — OQ-s6-24).
```
  - new:
```
The update is sent by email instead; no held SMS arrives after the window.
```
- **modify** TS-MSG-101 (provider / 08 Messaging) column H
  - old:
```
1. The 3rd SMS is sent
2. The 4th is not sent by SMS within the 24 hours (what happens to it — OQ-w4-22)
```
  - new:
```
1. The 3rd SMS is sent
2. The 4th is not sent by SMS and is not dropped or held; it is sent by email instead
```

### 2FA codes are exempt from the cap

- **add** TS-NOTIF-046 (patient / 10 Communication & Notifications) after TS-NOTIF-012
  - A: TS-NOTIF-046
  - B: SMS
  - C: Functional
  - D: 2FA codes by SMS are exempt from the 3-texts-in-24-hours cap
  - E: Patient uses SMS for 2FA and has already received 3 notification texts in the last 24 hours
  - F: 1. Sign out ⏎ 2. Sign in with email and password ⏎ 3. Check the phone for the code and enter it
  - G: Daniel Reyes, DOB 1986-09-03, currently in Ohio, mobile (614) 555-0187, daniel.reyes@example.com
  - H: The 2FA code is sent by SMS although the cap is reached, and sign-in completes.
  - I: P1
  - J: Partially Automatable
  - N: M2

### A failed SMS is not retried

- **modify** TS-NOTIF-013 (patient / 10 Communication & Notifications) column D
  - old:
```
Failed SMS delivery is retried
```
  - new:
```
A failed SMS is not retried: it is marked Failed and the update is sent by email right away
```
- **modify** TS-NOTIF-013 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Trigger a status update
2. Check delivery attempts in the provider log
```
  - new:
```
1. Trigger a status update
2. Check delivery attempts and the status in the SMS log
3. Check the email inbox
```
- **modify** TS-NOTIF-013 (patient / 10 Communication & Notifications) column H
  - old:
```
Failed delivery is retried (count and interval TBD — OQ-s6-25); retries never break the 3-per-24h cap (to confirm).
```
  - new:
```
Only one SMS attempt is made; it is marked Failed and the update is sent by email right away.
```

## ECURA-471 [As a Patient whose visit was declined with a request to resubmit, I should be able to star] — Resubmit after decline and recurrence limit

### Decline dialog checkbox, added line and Start new visit link

- **modify** TS-RET-013 (patient / 04 Condition & Assessment) column E
  - old:
```
Threshold 3; patient with 2 counted visits and 1 visit declined with "please resubmit"
```
  - new:
```
Threshold 3; patient with 2 counted visits and 1 visit declined with "Ask the patient to resubmit" selected
```
- **modify** TS-RET-014 (patient / 04 Condition & Assessment) column E
  - old:
```
Visit declined by Physician with resubmit request
```
  - new:
```
Visit declined by Physician with the "Ask the patient to resubmit" checkbox selected
```
- **modify** TS-RET-014 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Open the declined visit / message
2. Start the new visit
```
  - new:
```
1. Open the declined visit / decline message
2. Check for the added line and the Start new visit link
3. Start the new visit from the link
```
- **modify** TS-RET-014 (patient / 04 Condition & Assessment) column H
  - old:
```
New visit starts for the same condition and is charged the full $39.99, only on approval (entry point and linking to the declined visit TBD — OQ-s3-34).
```
  - new:
```
The decline message includes the added line and a Start new visit link; a new visit starts for the same condition, is recognised as a resubmission, and is charged the full $39.99, only on approval.
```
- **add** TS-VIS-117 (provider / 05 Visit Actions) after TS-VIS-066
  - A: TS-VIS-117
  - B: Reject a Visit
  - C: Functional
  - D: Verify that the decline dialog has an "Ask the patient to resubmit" checkbox that adds a line and a Start new visit link to the decline message
  - E: A pending visit is open with the acknowledgment ticked
  - F: 1. Select Reject Visit and a reason ⏎ 2. Select "Ask the patient to resubmit" ⏎ 3. Confirm the rejection ⏎ 4. As the patient, read the decline message
  - G: Patient: Ethan Brooks, DOB 1999-11-08, ethan.brooks@example.com (synthetic)
  - H: 1. The dialog has an "Ask the patient to resubmit" checkbox ⏎ 2. The decline message to the patient includes an added line and a Start new visit link ⏎ 3. The visit is marked so the follow-up visit is recognised as a resubmission ⏎ 4. No charge is made
  - I: P1
  - J: Partially Automatable
  - N: M2

### Declined visits never count toward the recurrence threshold

- **modify** TS-RET-015 (patient / 04 Condition & Assessment) column D
  - old:
```
A visit declined without a resubmit request still counts toward the recurrence limit
```
  - new:
```
A visit declined without a resubmit request does not count toward the recurrence limit
```
- **modify** TS-RET-015 (patient / 04 Condition & Assessment) column H
  - old:
```
Recurrence flag applies (Ecura's own visit count is the minimum, patient answer on top). Whether a plain-declined visit counts is TBD — OQ-s3-34.
```
  - new:
```
Visit proceeds; no recurrence flag from the declined visit, because declined visits never count toward the threshold.
```

### A resubmitted visit counts only if approved

- **add** TS-RET-026 (patient / 04 Condition & Assessment) after TS-RET-015
  - A: TS-RET-026
  - B: Recurrence & return visits
  - C: Integration
  - D: A resubmitted visit counts toward the recurrence threshold only if it is approved
  - E: Threshold 3; two patients, each with 2 counted visits, 1 visit declined with a resubmit request and 1 resubmitted visit: approved for patient A, declined for patient B
  - F: 1. Start another visit for the condition as patient A and submit ⏎ 2. Start another visit for the condition as patient B and submit ⏎ 3. Compare the outcomes
  - G: Patient A: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; Patient B: Nora Castillo, DOB 1984-01-19, sex at birth Female, currently in Florida, nora.castillo@example.com
  - H: 1. Patient A is counted at 3 and gets the recurrence flag ⏎ 2. Patient B is counted at 2 and proceeds with no recurrence redirect
  - I: P1
  - J: Partially Automatable
  - N: M1

### Related rows outside the story

- **modify** TS-RET-020 (patient / 04 Condition & Assessment) column E
  - old:
```
Patient with three prior visits for the condition in 12 months
```
  - new:
```
Patient with three prior visits for the condition in 12 months; none of them declined
```
- **modify** TS-NOTIF-020 (patient / 10 Communication & Notifications) column D
  - old:
```
Expiring-soon and expired visits send the B6 and B7 emails; B7 links to conditions
```
  - new:
```
Unanswered clarification sends the B6 reminder emails and, on expiry, the B7 email that links to conditions
```
- **modify** TS-NOTIF-020 (patient / 10 Communication & Notifications) column E
  - old:
```
Undecided visit approaching and passing expiry
```
  - new:
```
Visit with an unanswered clarification request
```
- **modify** TS-NOTIF-020 (patient / 10 Communication & Notifications) column F
  - old:
```
1. Let the visit reach the expiring-soon point
2. Let it expire
3. Open both emails
```
  - new:
```
1. Let the 24-hour and 48-hour reminder points pass
2. Let the visit expire
3. Open the emails
```
- **modify** TS-NOTIF-020 (patient / 10 Communication & Notifications) column H
  - old:
```
B6 received with {visit_link}; B7 received with {conditions_link}.
```
  - new:
```
B6 received at both reminder points with {visit_link} and the closing time; B7 received with {conditions_link}.
```

## ECURA-475 [As a Patient, I should have all my health information encrypted in transit (TLS 1.2 or hig] — Encryption in transit and at rest

### HTTP redirect, API refusal and HSTS values

- **modify** TS-NFR-001 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Every site is served over HTTPS
2. No content is served over plain HTTP
3. Redirect vs refuse for plain HTTP: TBD (OQ-w6-24)
```
  - new:
```
1. Every site is served over HTTPS
2. No content is served over plain HTTP
3. A plain-HTTP request for a web page is redirected (301) to HTTPS and the API refuses HTTP requests
```
- **modify** TS-NFR-002 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Every HTTPS response has the Strict-Transport-Security header
2. max-age and subdomain coverage: TBD (OQ-w6-24)
```
  - new:
```
1. Every HTTPS response has the Strict-Transport-Security header
2. The header uses a max-age of one year and includeSubDomains
```

### Encryption at rest method; BAA not tested

- **modify** TS-NFR-003 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Database encryption at rest is enabled
2. Every uploaded file has server-side encryption
3. Algorithm and key management: TBD (OQ-w6-25)
```
  - new:
```
1. The database is encrypted with RDS storage encryption
2. Every uploaded file has server-side encryption
3. Uploaded files are encrypted with AES-256 using SSE-KMS with AWS-managed keys
```
- **modify** TS-NFR-023 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Backups are encrypted
2. The read replica is encrypted
3. HIPAA-eligible hosting with a BAA: TBD (OQ-w6-26)
```
  - new:
```
1. Backups are encrypted
2. The read replica is encrypted
```
- covered already: TS-NFR-021, TS-NFR-022 — TLS versions and database SSL already covered.

## ECURA-476 [As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored encryp] — Document storage, deletion and retention

### Retake or remove before submission; no delete after submission

- **modify** TS-NFR-005 (provider / 16 Platform & Non-Functional) column D
  - old:
```
Verify that no Patient Portal or Provider Portal screen offers a delete action for a stored document
```
  - new:
```
Verify that a photo can be retaken or removed before submission and no Patient Portal or Provider Portal screen offers a delete action for a stored document after submission
```
- **modify** TS-NFR-005 (provider / 16 Platform & Non-Functional) column E
  - old:
```
A patient has a submitted visit with an ID and a condition photo
```
  - new:
```
A patient has an unsubmitted visit with a condition photo and a submitted visit with an ID and a condition photo
```
- **modify** TS-NFR-005 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Look for a delete option on stored documents as the patient
2. Repeat as the physician
3. Repeat as staff
```
  - new:
```
1. On the unsubmitted visit, retake and then remove a photo as the patient
2. Look for a delete option on the submitted visit's documents as the patient
3. Repeat as the physician
4. Repeat as staff
```
- **modify** TS-NFR-005 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Uploads: ID and condition photo on a submitted visit
```
  - new:
```
Uploads: condition photo on an unsubmitted visit; ID and condition photo on a submitted visit
```
- **modify** TS-NFR-005 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. No delete action is offered for a stored document
2. Removing a photo before submit: TBD (OQ-w6-28)
```
  - new:
```
1. Before submission the patient can retake or remove the photo
2. After submission no delete action is offered for a stored document
```
- covered already: TS-IDV-003, TS-IDV-013, TS-FUL-029, TS-INTAKE-048, TS-INTAKE-050 — Retake/delete before submission and no delete of a verified ID already covered.

### 7 years from last patient contact, all uploads, no automatic deletion

- **modify** TS-NFR-006 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Review the retention configuration
2. Confirm no purge removes documents inside 7 years
```
  - new:
```
1. Review the retention configuration
2. Confirm no purge removes documents inside 7 years from the last patient contact
3. Confirm the same rule applies to ID, selfie, clinical photos, prescription bottle photos and lab documents
4. Confirm no job deletes documents automatically after the period
```
- **modify** TS-NFR-006 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Retention: at least 7 years
```
  - new:
```
Retention: at least 7 years from the last patient contact; all upload types
```
- **modify** TS-NFR-006 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. No document inside 7 years can be removed
2. Start point of the period and covered file types: TBD (OQ-w6-30)
```
  - new:
```
1. No document inside 7 years from the last patient contact can be removed
2. All patient uploads follow the same retention rule as ID and lab uploads
3. Nothing is deleted automatically after the retention period
```
- **modify** TS-NFR-040 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Seed an ID image and a clinical photo aged 7 years minus 1 day, and two aged exactly 7 years
2. Run the retention job
3. Request each document through a valid signed link as a permitted user
```
  - new:
```
1. Seed an ID image and a clinical photo for a patient whose last contact was 7 years minus 1 day ago, and two for a patient whose last contact was exactly 7 years ago
2. Run the retention job
3. Request each document through a valid signed link as a permitted user
```
- **modify** TS-NFR-040 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Seeded document ages: 7 years − 1 day; 7 years (synthetic images)
```
  - new:
```
Seeded last patient contact: 7 years − 1 day ago; 7 years ago (synthetic images)
```
- **modify** TS-NFR-040 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. All four documents are still stored and open through a valid signed link
2. The start point of the period and what happens after 7 years are TBD — OQ-w6-30
```
  - new:
```
1. All four documents are still stored and open through a valid signed link
2. The 7 years run from the last patient contact
3. Nothing is deleted automatically after the retention period
```
- covered already: TS-NFR-004, TS-NFR-024, TS-NFR-027 — Signed links, private storage and versioning already covered.

## ECURA-477 [As a Patient, I should have my card details handled only by the payment processor as a tok] — Card handling by the processor

### PCI scope is SAQ A, using Stripe's hosted card fields

- **modify** TS-NFR-008 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. The card fields belong to the processor
2. No request to Ecura contains the card number or CVC
```
  - new:
```
1. The card fields are Stripe's hosted card fields (PCI scope SAQ A)
2. No request to Ecura contains the card number or CVC
```
- **modify** TS-PAY-012 (provider / 12 Payments) column F
  - old:
```
1. Inspect the card fields (hosted/secure fields from the payment vendor)
2. Save a card
3. Check the page and network for the full card number
```
  - new:
```
1. Inspect the card fields (Stripe's hosted card fields)
2. Save a card
3. Check the page and network for the full card number
```
- **modify** TS-PAY-012 (provider / 12 Payments) column H
  - old:
```
1. Card details are entered in secure fields
2. Exact secure-field mechanism depends on the payment vendor (A3) — OQ-w3-33
```
  - new:
```
1. Card details are entered in Stripe's hosted card fields
2. The full card number does not appear in the page or in requests to Ecura
```
- covered already: TS-NFR-007, TS-NFR-028, TS-NFR-029, TS-NFR-030, TS-NFR-031 — Token storage, statement and charges already covered.

## ECURA-479 [As a Super Admin, I should have medical records and chart notes kept for at least 7 years ] — Record retention and inactive patients

### Nothing is deleted automatically when the retention period ends

- **modify** TS-NFR-034 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. The last-contact date updates with each contact
2. Records are kept at least 7 years from it
3. State-specific longer periods and end-of-period handling: TBD (OQ-w6-34)
```
  - new:
```
1. The last-contact date updates with each contact
2. Records are kept at least 7 years from it
3. Nothing is deleted automatically when the retention period ends
4. Retention periods per launch state, and whether the longest applies to all patients: open (Dr. Perez with counsel)
```
- **modify** TS-NFR-041 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. The records of A and B (visits, answers, chart notes, prescriptions) are still stored and readable
2. Signed chart notes stay locked
3. C's last-contact date changes to the new visit date, so the period restarts
4. What happens after the period ends is TBD (AC-EPIC-NFR-US-006.1 item 5)
```
  - new:
```
1. The records of A and B (visits, answers, chart notes, prescriptions) are still stored and readable
2. Signed chart notes stay locked
3. C's last-contact date changes to the new visit date, so the period restarts
4. Nothing is deleted automatically when the retention period ends
```
- **modify** TS-NFR-047 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Records inside the period are retrievable
2. Records past the period are handled per the confirmed rule rather than removed early
3. Stored dates are unambiguous, so a record is never aged out a day early because of a time zone difference
```
  - new:
```
1. Records inside the period are retrievable
2. Records past the period are not deleted automatically
3. Stored dates are unambiguous, so a record is never aged out a day early because of a time zone difference
```

### An inactive patient cannot sign in and stays findable

- **modify** TS-NFR-012 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Look for a permanent delete action as the Super Admin
2. Remove the patient
3. Open the record as a permitted role
```
  - new:
```
1. Look for a permanent delete action as the Super Admin
2. Remove the patient
3. Open the record as a permitted role
4. Try to sign in as the patient
5. Search for the patient as a permitted role
```
- **modify** TS-NFR-012 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. No permanent delete action exists
2. The patient becomes inactive
3. The medical record stays stored and readable by permitted roles
4. Sign-in and search for inactive patients: TBD (OQ-w6-35)
```
  - new:
```
1. No permanent delete action exists
2. The patient becomes inactive
3. The medical record stays stored and readable by permitted roles
4. The inactive patient cannot sign in
5. The record stays findable in patient search by permitted roles
```

### SMS log retention period still open

- covered already: TS-NFR-013, TS-NFR-042 — Left unchanged: at least 1 year is covered; the actual period is still to be confirmed by Dr. Perez with counsel.

## ECURA-480 [As a Patient, I should be able to use the website and Patient Portal on a phone from 375 p] — Phone, tablet and desktop widths

### 375 px minimum; tablet and desktop test widths

- **modify** TS-NFR-014 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Every screen renders and every action can be completed
2. No sideways scrolling is needed
3. Minimum width 375 px to confirm (OQ-w6-37)
```
  - new:
```
1. Every screen renders and every action can be completed
2. No sideways scrolling is needed
3. 375 px is the minimum viewport width
```
- **modify** TS-NFR-037 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Open key screens on a tablet width
2. Open them on a desktop width
```
  - new:
```
1. Open key screens at 768 px (tablet)
2. Open them at 1024 px and 1440 px (desktop)
```
- **modify** TS-NFR-037 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Widths: TBD (OQ-w6-37)
```
  - new:
```
Widths: 768 px (tablet), 1024 px and 1440 px (desktop)
```

### Provider screens that must work on a phone

- **modify** TS-NFR-016 (provider / 16 Platform & Non-Functional) column D
  - old:
```
Verify that a provider can sign in to the Provider Portal on a phone
```
  - new:
```
Verify that a provider can sign in to the Provider Portal on a phone and use the queue, case review, Approve / Decline / Refer / Clarify and the message inbox
```
- **modify** TS-NFR-016 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Open the Provider Portal on a phone
2. Sign in with the second factor
3. Open the queue
```
  - new:
```
1. Open the Provider Portal on a phone
2. Sign in with the second factor
3. Open the queue and a case review
4. Use Approve / Decline / Refer / Clarify on test cases
5. Open the message inbox
```
- **modify** TS-NFR-016 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Sign-in completes on the phone
2. Which review screens must work on a phone: TBD (OQ-w6-38)
```
  - new:
```
1. Sign-in completes on the phone
2. The queue, case review, Approve / Decline / Refer / Clarify and the message inbox work on the phone
```
- covered already: TS-NFR-015, TS-NFR-046, TS-INTAKE-017 — Camera capture and phone-size completion already covered.

## ECURA-481 [As a Patient, I should be able to use the website and portal to WCAG 2.1 AA on the latest ] — Accessibility and supported browsers

### Provider portal in scope; how accessibility is checked

- **modify** TS-NFR-018 (provider / 16 Platform & Non-Functional) column D
  - old:
```
Verify that website and Patient Portal screens meet WCAG 2.1 Level A and AA
```
  - new:
```
Verify that website, Patient Portal and Provider Portal screens meet WCAG 2.1 Level A and AA
```
- **modify** TS-NFR-018 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Run the checker on each screen
2. Check contrast and labels by hand on key screens
```
  - new:
```
1. Run automated (axe) tests on each screen
2. Do a manual keyboard and screen-reader check, including contrast and labels on key screens
```
- **modify** TS-NFR-018 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Standard: WCAG 2.1 AA (to confirm — OQ-w6-39)
```
  - new:
```
Standard: WCAG 2.1 AA; sites: website, Patient Portal, Provider Portal
```
- covered already: TS-NFR-017, TS-NFR-038 — Patient flows by keyboard and screen reader already covered; no audit report is a deliverable.

### iOS 16 or later, Android 12 or later; unsupported browsers

- **modify** TS-NFR-019 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Every flow completes in each
2. No layout breaks
3. Unsupported-browser behaviour: TBD (OQ-w6-40)
```
  - new:
```
1. Every flow completes in each
2. No layout breaks
3. Only the listed browsers are supported; an unsupported browser shows no special message
```
- **modify** TS-NFR-020 (provider / 16 Platform & Non-Functional) column D
  - old:
```
Verify that the website and Patient Portal work on iOS Safari and Android Chrome
```
  - new:
```
Verify that the website and Patient Portal work on Safari on iOS 16 or later and Chrome on Android 12 or later
```
- **modify** TS-NFR-020 (provider / 16 Platform & Non-Functional) column G
  - old:
```
Devices: iPhone (iOS Safari), Android (Chrome) — versions TBD (OQ-w6-40)
```
  - new:
```
Devices: iPhone (Safari, iOS 16 or later), Android (Chrome, Android 12 or later)
```
- covered already: TS-NFR-050 — Oldest supported desktop versions already covered.

## ECURA-485 [As a Provider, I should be able to see the patient's reported medication allergies in a de] — Allergy Review section

### An allergy is not tallied with hard stops, red flags and yellow flags

- **modify** TS-CHT-057 (provider / 03 Patient Chart Review) column H
  - old:
```
Sulfa is listed in dark purple on light purple with Bactrim DS as affected; the other case shows "No known drug allergies"; the allergy is listed for review and is not a flag: it greys the matching options for the patient ("Allergy on file").
```
  - new:
```
Sulfa is listed in dark purple on light purple with Bactrim DS as affected; the other case shows "No known drug allergies"; the allergy is listed for review, is not a flag and is not tallied with hard stops, red flags and yellow flags: it only greys the matching options for the patient ("Allergy on file").
```
