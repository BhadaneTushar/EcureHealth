# Scenario changes from the Sprint 2 question answers, batch 8 preview (2026-12-07)

**Totals:** 86 cell modifies across 45 scenarios, 7 adds, 13 covered / no-change notes. Provider book: 40 modifies / 2 adds; patient book: 46 modifies / 5 adds.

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

- **add** TS-PORTAL-125 (patient / 09 Visit Management) after TS-PORTAL-122
  - A: TS-PORTAL-125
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

- **add** TS-PORTAL-126 (patient / 09 Visit Management) after TS-PORTAL-122
  - A: TS-PORTAL-126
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
- **modify** TS-MSG-007 (patient / 07 Structured Messaging) column H
  - old:
```
The topics and reasons match the confirmed list (5 categories plus 27-Oct sub-options pending shortlisting — OQ-s4-33).
```
  - new:
```
The "New medication" sub-option sits under the Medication question topic and the "Send my records" sub-option under the General topic; the topics and reasons match the confirmed list (5 categories plus 27-Oct sub-options pending shortlisting — OQ-s4-33).
```

### Super Admin sends the records; Staff cannot see clinical data; audit log

- **add** TS-MSG-122 (provider / 08 Messaging) after TS-MSG-040
  - A: TS-MSG-122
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
