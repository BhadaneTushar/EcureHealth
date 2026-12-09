# Scenario changes from the Sprint 2 question answers, batch 8 preview (2026-12-07)

**Totals:** 99 cell modifies across 47 scenarios, 7 adds, 8 covered / no-change notes. Provider book: 2 modifies / 0 adds; patient book: 97 modifies / 7 adds.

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
No reminder at 23:59; first reminder at 24:00; final reminder at 48:00 stating the visit will close after 72 hours; both reminders use template B6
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
