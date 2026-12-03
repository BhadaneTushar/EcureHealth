# Scenario changes from agreed answers — Sprint 2 preview (2026-12-02)

**Totals:** 167 cell modifies across 91 scenarios, 14 adds. Provider book: 113 modifies / 12 adds; patient book: 54 modifies / 2 adds.

Scope: the 73 Sprint 2 backlog stories in `outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/answers-by-key.json` (109 approved answers, none starting "Open:"). Answers already reflected in the live text are listed as covered. Old text is the live text from `live-snapshot.json` (fresh snapshot). Applier: `apply-live.js` (dry run only; nothing written).

Placeholders left in place because no Sprint 2 answer settles them: OQ-w1-21 filter set, OQ-w2-07 reason mapping, OQ-w3-12 refund automation, OQ-w3-28 partial refunds, OQ-w3-29 48 h boundary, OQ-w3-32 Staff ledger access, OQ-w4-01 inbox order, OQ-w6-32 PCI scope, OQ-s3-34, OQ-s5-28, OQ-s6-05 note price.

## ECURA-116

### Q5. When Staff resend the activation, is it the same email and code as the patient's own "Resend code", and does it invalidate the earlier code?

**Answer:** Yes. Same email with a new code; earlier codes stop working. Same as ECURA-227 Q3.

- covered already: provider TS-SET-019 — Staff resend sends the activation email with a new code; earlier codes stop working.

## ECURA-344

### Q3. What does a Staff user see when opening a case?

**Answer:** Name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin/support messages and payment status. No questionnaire answers, photos, ID images, prescriptions or clinical notes. Same as ECURA-110 Q2.

- **modify** TS-QUE-009 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Staff can list and search patients
2. The case shows Staff name, DOB, phone, email, address, pharmacy, visit status and dates and condition name; questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown
3. The Intake Form address opened directly is refused by the server
```
  - new:
```
1. Staff can list and search patients
2. The case shows Staff name, DOB, phone, email, address, pharmacy, visit status and dates, condition name, admin/support messages and payment status; questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown
3. The Intake Form address opened directly is refused by the server
```

## ECURA-345

### Q1. When a queue row has several flags, is each flag shown or only a count?

**Answer:** Each flag is shown; the highest severity sets the row highlight. "Where a case carries multiple flags, all of them are shown... no flag is collapsed or hidden behind another." (Requirements Summary)

- covered already: provider TS-QUE-012, TS-QUE-013 — every flag shown; highest severity drives the highlight

### Q2. Can a red-flagged visit appear in Pending review at all?

**Answer:** Only after the physician uses "Reopen for correction" and the patient resubmits. Otherwise a red-flag visit is saved, flagged and declined at submit and is listed under Referred, not Pending review.

- covered already: provider TS-QUE-026, TS-REF-001, TS-REF-023 — red-flag visit is under Referral issued, not Pending review; returns to normal review only after Reopen for correction and resubmission

## ECURA-348

### Q2. Which roles see the Refunds tab and can approve refunds (Questions Sheet R6 says an authorised administrator; the tab sits in the physician queue)?

**Answer:** The Super Admin sees the tab and approves or declines refunds. Staff can see refund requests but not decide them. A Physician who is not Super Admin does not see it. Same as ECURA-110 Q2.

- **modify** TS-QUE-015 (provider / 02 Patient Queue Management) column E
  - old:
```
Physician signed in
```
  - new:
```
Super Admin signed in
```
- **modify** TS-QUE-015 (provider / 02 Patient Queue Management) column G
  - old:
```
Role: Physician (project-context Test Credentials)
```
  - new:
```
Role: Super Admin (project-context Test Credentials)
```
- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The row shows every listed field
2. Who sees the tab and filter set TBD (OQ-w1-21)
```
  - new:
```
1. The row shows every listed field
2. The Super Admin sees the tab and can approve or decline; Staff can view refund requests but not decide them; a Physician who is not Super Admin has no Refunds tab (filter set TBD — OQ-w1-21)
```
- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column G
  - old:
```
Refund request: Owen Castillo, $39.99, reason "Medication not available at pharmacy"
```
  - new:
```
Refund request: Owen Castillo, $39.99, reason "Duplicate charge"
```
- **add** TS-QUE-064 (provider / 02 Patient Queue Management) after TS-QUE-015
  - A: TS-QUE-064
  - B: Queue Tabs
  - C: Security
  - D: Verify that a Physician who is not Super Admin sees no Refunds tab and cannot open refund requests by direct link
  - E: Physician (not Super Admin) signed in; one open refund request exists
  - F: 1. Open the Visit queue and read the tab names ⏎ 2. Open the Refunds tab address directly ⏎ 3. Request the refund list directly with the physician session
  - G: Role: Physician (project-context Test Credentials) ⏎ Refund request: Owen Castillo, $39.99, reason "Duplicate charge"
  - H: 1. Five tabs are shown: Pending review, Awaiting clarification, Referral issued, Declined, Completed; there is no Refunds tab ⏎ 2. The direct address shows no refund request ⏎ 3. The direct data request is refused
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-351

### Q2. With more than one user, does a case opened by one show as "in review" to others, and can two users decide the same case?

**Answer:** Not at launch: one physician (Dr. Perez) decides every case and Staff cannot decide visits. Concurrent review comes with multi-physician routing (deferred).

- **modify** TS-QUE-048 (provider / 02 Patient Queue Management) column D
  - old:
```
Explore two physicians opening and deciding the same case at the same time
```
  - new:
```
Explore the same physician deciding one case from two browser sessions at the same time
```
- **modify** TS-QUE-048 (provider / 02 Patient Queue Management) column E
  - old:
```
Two physician accounts; one pending visit
```
  - new:
```
One physician account signed in on two browsers; one pending visit
```
- **modify** TS-QUE-048 (provider / 02 Patient Queue Management) column G
  - old:
```
Two physician accounts; visit: Owen Castillo
```
  - new:
```
Role: Physician (project-context Test Credentials) (two sessions); visit: Owen Castillo
```
- **modify** TS-QUE-048 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Observed behaviour is recorded
2. Only one decision should take effect; the expected rule is TBD (OQ-w1-23)
```
  - new:
```
1. Observed behaviour is recorded
2. Only one decision takes effect; the second is refused and the visit is not charged or transmitted twice
3. No "in review" marker or multi-user locking is expected at launch: one physician (Dr. Perez) decides every case and Staff cannot decide visits; concurrent review comes with multi-physician routing (deferred)
```

## ECURA-353

### Q2. How is a transmission failure handled now that the charge happens first (Dev Spec assumes no charge and one retry; Questions Sheet R5 refunds unresolved failures)?

**Answer:** Charge at approval, then transmit; retry once automatically; if it still fails, the physician resends, changes the pharmacy or cancels, and an unresolved failure is refunded in full. "A full refund of $39.99 should generally be provided for... unresolved prescription transmission failures" (Questions Sheet R5)

- **modify** TS-ERX-016 (provider / 07 Prescription Management) column H
  - old:
```
1. The prescription shows a failed status on the case
2. The physician is shown the failure
3. Whether one automatic retry happens first under charge-first is TBD — OQ-w3-11
```
  - new:
```
1. The prescription shows a failed status on the case
2. The physician is shown the failure
3. The card was charged at approval and one automatic retry runs before the failure is shown; the physician then gets Resend, Change pharmacy and Cancel, and an unresolved failure is refunded in full ($39.99)
```

### Q4. What refresh method and interval should the queue use?

**Answer:** Live updates without reload, with a 30-second polling fallback. "Queue refreshes without page reload (websocket or polling at 30-second intervals)" (Dev Spec §3.1)

- **modify** TS-QUE-023 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The new visit appears without reload
2. The decided visit leaves Pending review and appears in its new tab
3. Refresh interval TBD (OQ-w1-26)
```
  - new:
```
1. The new visit appears without reload
2. The decided visit leaves Pending review and appears in its new tab
3. Updates arrive live; with the live connection blocked, the change still appears within 30 seconds (polling fallback)
```

## ECURA-360

### Q3. Confirm Staff do not see questionnaire answers, and which facesheet fields Staff can see.

**Answer:** Confirmed: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Staff see name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin messages and payment status. Same as ECURA-110 Q2.

- **modify** TS-CHT-006 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Staff sees contact and pharmacy details, visit status and dates and the condition name
2. Questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown, and the direct address is refused by the server
```
  - new:
```
1. Staff sees contact and pharmacy details, visit status and dates, the condition name, admin messages and payment status
2. Questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown, and the direct address is refused by the server
```

## ECURA-363

### Q1. Is the Intake Form tab hidden from Staff?

**Answer:** Yes. Staff cannot see questionnaire answers.

- covered already: provider TS-QUE-009, TS-CHT-006 — Intake Form not shown to Staff; direct address refused

## ECURA-366

### Q1. Does the record carry allergies and medications forward from earlier visits, or show only this visit's answers?

**Answer:** Carried forward: the profile list is shown and confirmed at each visit and updates are saved back. "Stored allergies are pre-loaded into the CIF allergy step... Updates are saved to the profile after submission" (CIF v7)

- **modify** TS-CHT-011 (provider / 03 Patient Chart Review) column H
  - old:
```
1. The record and Ecura prescriptions are shown
2. Carry-forward from earlier visits TBD (OQ-w1-30)
```
  - new:
```
1. The record and Ecura prescriptions are shown
2. Allergies and medications are carried forward: the profile list confirmed at this visit is shown, including earlier entries the patient kept, and updates made at this visit are saved back to the profile
```

## ECURA-369

### Q1. What are the final outcome labels in the previous-visits list (Requirements Summary plain-language outcomes vs design "Referred" and "In queue")?

**Answer:** Plain language: Treated, Clarification requested, Referred, Not treated, plus In review for an open visit. "outcome (treated / clarification requested / referred). Outcome must be plain language" (Requirements Summary)

- **modify** TS-CHT-040 (provider / 03 Patient Chart Review) column D
  - old:
```
Verify that referred and declined visits are listed in Visit History as well as treated ones
```
  - new:
```
Verify that previous visits are listed in Visit History with plain-language outcomes: Treated, Clarification requested, Referred, Not treated and In review
```
- **modify** TS-CHT-040 (provider / 03 Patient Chart Review) column E
  - old:
```
Patient with a treated, a referred and a declined visit
```
  - new:
```
Patient with a treated, a clarification-requested, a referred, a declined and an open visit
```
- **modify** TS-CHT-040 (provider / 03 Patient Chart Review) column G
  - old:
```
Visits: approved, referred, declined
```
  - new:
```
Visits: approved, clarification requested, referred, declined, open (in review)
```
- **modify** TS-CHT-040 (provider / 03 Patient Chart Review) column H
  - old:
```
1. All three visits are listed with their outcomes (labels TBD — OQ-w1-31)
```
  - new:
```
1. All five visits are listed
2. Their outcomes read "Treated", "Clarification requested", "Referred", "Not treated" and "In review"
3. No design-only label such as "In queue" is shown
```

## ECURA-372

### Q1. Where does the clinician note for each flag come from, given the design shows only rule title and urgency?

**Answer:** From the CIF row's Clinical Notes column; rows with no note show the answer and flag only. "The dashboard should display the corresponding 'Clinician Note'" (CIF v7 Legend)

- **modify** TS-CHT-015 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Each red-flag answer is highlighted red
2. Each shows the rule and urgency
3. A pre-written clinical note explains the rejection (note source TBD — OQ-w1-32)
```
  - new:
```
1. Each red-flag answer is highlighted red
2. Each shows the rule and urgency
3. The clinician note shown is the Clinical Notes text of that answer's CIF v7 row
```
- **modify** TS-CHT-016 (provider / 03 Patient Chart Review) column H
  - old:
```
1. The answer is highlighted yellow
2. The clinician note names the trigger (note source TBD — OQ-w1-32)
```
  - new:
```
1. The answer is highlighted yellow
2. The clinician note shown is the Clinical Notes text of that answer's CIF v7 row
```
- **add** TS-CHT-059 (provider / 03 Patient Chart Review) after TS-CHT-016
  - A: TS-CHT-059
  - B: Flag Alerts
  - C: Functional
  - D: Verify that a flagged answer whose CIF v7 row has no Clinical Notes text shows the answer and flag only, with no empty note block
  - E: A pending visit with a flagged answer whose CIF v7 row carries no clinician note
  - F: 1. Open the Intake Form ⏎ 2. Read the flagged answer and the area where a clinician note would show
  - G: Patient: Owen Castillo, DOB 1987-05-22; condition with a yellow-flag row that has an empty Clinical Notes column
  - H: 1. The answer is highlighted with its flag colour ⏎ 2. No clinician note, placeholder or empty note box is shown ⏎ 3. Other flagged answers on the same visit still show their notes
  - I: P2
  - J: Automatable
  - N: M2

## ECURA-485

### Q1. Should the Allergy Review section be added, given the latest design has none?

**Answer:** Yes (design gap). "Allergy Flags should be displayed in a dedicated Allergy Review section" (CIF v7 Legend)

- covered already: provider TS-CHT-057 — Allergy Review section already scenario-tested

## ECURA-380

### Q1. What is the refill visit price: $39.99 (Dev Spec, design) or $49.99 (Requirements Summary)?

**Answer:** $39.99 for New Visit and Bridge Refill. Same as ECURA-168 Q2.

- covered already: provider TS-ERX-012, patient TS-PAY-014 (updated under ECURA-443 Q4) — $39.99 for New Visit and Bridge Refill

### Q3. Can Staff see or use Approve & Prescribe?

**Answer:** No. Staff cannot see prescriptions or take prescribing actions.

- **add** TS-VIS-111 (provider / 05 Visit Actions) after TS-VIS-001
  - A: TS-VIS-111
  - B: Approve & Send
  - C: Security
  - D: Verify that Staff cannot see or use Approve & Prescribe, any other decision action or Add addendum, on screen or by direct request
  - E: Staff signed in; one pending visit
  - F: 1. Sign in as staff and open the pending visit ⏎ 2. Look for Approve & Prescribe, Reject, Refer, Request clarification and Add addendum ⏎ 3. Send an approve request and an addendum request directly with the staff session
  - G: Role: Staff (project-context Test Credentials) ⏎ Visit: Nora Whitfield, UTI, pending review
  - H: 1. No decision, prescribing or addendum action is shown to Staff ⏎ 2. Both direct requests are refused by the server ⏎ 3. The visit stays in Pending review with no charge, prescription or chart change
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-382

### Q2. The design's Reject dialog has no editable message; where does the Provider see and edit it?

**Answer:** In the Reject dialog, as an editable field pre-filled from the library (design gap). "the applicable message from the Rejection Response Library already populated in an editable field" (Requirements Summary)

- **modify** TS-VIS-009 (provider / 05 Visit Actions) column H
  - old:
```
1. The message is pre-filled from the library for that condition and reason
2. The physician can edit it before release
3. The patient receives the edited wording
4. Where the message is edited and how several reasons map to one message is checked once confirmed (OQ-w2-07)
```
  - new:
```
1. The message is pre-filled from the library for that condition and reason
2. The physician can edit it before release, in an editable field inside the Reject dialog
3. The patient receives the edited wording
4. How several reasons map to one message is checked once confirmed (OQ-w2-07)
```

### Q4. Every library message ends "you may reply to this message", which conflicts with structured-only messaging; what replaces it?

**Answer:** Replace it with "If you have questions, you can send me a message from your patient portal by choosing a message topic." Same as ECURA-89 Q2.

- covered already: provider TS-RUL-068 — library messages end with "If you have questions, you can send me a message from your patient portal by choosing a message topic."

### Q5. Which rejection SMS wording is used: the Dev Spec text or a generic "log in for details" notice?

**Answer:** "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." It already carries no condition or medication. (Dev Spec §3.4)

- **modify** TS-VIS-065 (provider / 05 Visit Actions) column H
  - old:
```
1. Neither the SMS nor the email names the reason or any clinical detail
2. The SMS directs the patient to the portal
3. The exact SMS wording is checked once confirmed (OQ-w2-08)
```
  - new:
```
1. Neither the SMS nor the email names the reason or any clinical detail
2. The SMS directs the patient to the portal
3. The SMS reads exactly "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps."
```

## ECURA-383

### Q1. Which levels does the physician Refer dialog offer (design: Urgent Care / Emergency / call 911 / OB/GYN; CIF v7: ER / Urgent Care / PCP / Redirect)?

**Answer:** ER, Urgent Care and PCP. No Redirect, OB/GYN or Specialist level; pregnancy uses PCP with "or OB/midwife". "For pregnancy rejections... use PCP and add 'or OB/midwife'... We don't need a separate OB level." (CIF v7 Legend)

- **modify** TS-VIS-012 (provider / 05 Visit Actions) column H
  - old:
```
1. A level of care can be chosen (final list TBD — OQ-w2-09)
2. The dialog shows "$0.00 — no charge"
3. The dialog shows the resulting status "Referred — closed"
```
  - new:
```
1. The levels offered are ER, Urgent Care and PCP only; there is no Redirect, OB/GYN or Specialist level
2. The dialog shows "$0.00 — no charge"
3. The dialog shows the resulting status "Referred — closed"
```

### Q2. What is the source of the pre-filled, editable message in the Refer dialog?

**Answer:** Template B5 for ER and Urgent Care, and B4 wording for PCP, with an optional physician note. "B5. Referred for in-person care... physician selects urgency" (New Auto-Response Templates)

- **modify** TS-VIS-013 (provider / 05 Visit Actions) column H
  - old:
```
1. The message is pre-filled for the chosen level and editable (source text TBD — OQ-w2-10)
2. The clarifying note is optional
3. The patient sees the edited message and the note on the portal referral page
```
  - new:
```
1. The message is pre-filled for the chosen level and editable: template B5 text for ER and Urgent Care, B4 wording for PCP
2. The clarifying note is optional
3. The patient sees the edited message and the note on the portal referral page
```

### Q3. What is the referral email text?

**Answer:** Template B5 text as the email. (New Auto-Response Templates)

- **modify** TS-VIS-014 (provider / 05 Visit Actions) column H
  - old:
```
1. The SMS reads "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
2. An email notification is sent (text TBD — OQ-w2-10)
3. Neither carries clinical detail
4. The referral page states no charge was made
```
  - new:
```
1. The SMS reads "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
2. The email carries template B5 text with the urgency selected ("today at an urgent care clinic") and the visit link
3. The SMS carries no clinical detail; the email names only the condition, as B5 does, and never the red flag or answers
4. The referral page states no charge was made
```

## ECURA-384

### Q1. Is the acknowledgment one statement or a checklist of several items?

**Answer:** One checkbox. "A single checkbox the physician must check before any action button is enabled." (Dev Spec §3.2)

- **modify** TS-VIS-100 (provider / 05 Visit Actions) column D
  - old:
```
Verify that a decision is blocked while a single acknowledgment item is left unticked
```
  - new:
```
Verify that the acknowledgment is one checkbox with the full statement, not a checklist of separate items
```
- **modify** TS-VIS-100 (provider / 05 Visit Actions) column E
  - old:
```
Pending visit open with the review checklist showing
```
  - new:
```
Pending visit open
```
- **modify** TS-VIS-100 (provider / 05 Visit Actions) column F
  - old:
```
1. Tick every acknowledgment item except the last one
2. Attempt to approve the visit
3. Read the message and note whether the missing item is identified
4. Tick the last item and approve
```
  - new:
```
1. Open a pending case
2. Count the acknowledgment controls
3. Try to approve with the checkbox unticked
4. Tick the checkbox and approve
```
- **modify** TS-VIS-100 (provider / 05 Visit Actions) column G
  - old:
```
A checklist complete except for one item
```
  - new:
```
Visit: Nora Whitfield, UTI, pending review
```
- **modify** TS-VIS-100 (provider / 05 Visit Actions) column H
  - old:
```
1. The decision is blocked while one item is unticked
2. The specific outstanding item is highlighted rather than a general error shown
3. The decision completes once every item is ticked
```
  - new:
```
1. A single checkbox carries the whole acknowledgment statement; there is no list of separate items
2. Approval is blocked while it is unticked
3. The decision completes once it is ticked
```
- **modify** TS-VIS-104 (provider / 05 Visit Actions) column D
  - old:
```
Verify that a part-completed acknowledgment checklist is held when the Physician leaves and returns
```
  - new:
```
Verify that the acknowledgment checkbox is unticked again when the Physician leaves a case and returns to it
```
- **modify** TS-VIS-104 (provider / 05 Visit Actions) column E
  - old:
```
Visit open with part of the checklist ticked
```
  - new:
```
Visit open with the acknowledgment ticked
```
- **modify** TS-VIS-104 (provider / 05 Visit Actions) column F
  - old:
```
1. Tick half the acknowledgment items on a pending visit
2. Return to the queue without deciding
3. Reopen the same visit
4. Note whether the ticked items are still ticked
```
  - new:
```
1. Tick the acknowledgment on a pending visit
2. Return to the queue without deciding
3. Reopen the same visit
4. Note whether the checkbox is still ticked
```
- **modify** TS-VIS-104 (provider / 05 Visit Actions) column G
  - old:
```
A checklist with half its items ticked
```
  - new:
```
Visit: Owen Castillo, acne, pending review
```
- **modify** TS-VIS-104 (provider / 05 Visit Actions) column H
  - old:
```
1. The behaviour is consistent every time: either the ticks are held or the checklist resets cleanly
2. A partly ticked checklist never counts as a completed acknowledgment
3. Expected behaviour to be confirmed with the client
```
  - new:
```
1. On return the checkbox is unticked and the decision buttons are disabled, consistent with the reset in TS-VIS-049
2. Ticking it again enables the decisions
3. A tick from an earlier opening never counts for a decision
```
- **modify** TS-QUE-061 (provider / 02 Patient Queue Management) column E
  - old:
```
Case part-reviewed with notes entered and part of the checklist completed
```
  - new:
```
Case part-reviewed with a note entered and the acknowledgment ticked
```
- **modify** TS-QUE-061 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Open a pending case, enter a note and complete part of the checklist
2. Return to the queue without deciding
3. Reopen the same case
4. Note whether the note and checklist progress are still held
```
  - new:
```
1. Open a pending case, enter a note and tick the acknowledgment
2. Return to the queue without deciding
3. Reopen the same case
4. Note whether the note is still held and whether the acknowledgment is unticked
```
- **modify** TS-QUE-061 (provider / 02 Patient Queue Management) column G
  - old:
```
A case with a part-written note and a part-completed checklist
```
  - new:
```
A case with a part-written note and the acknowledgment ticked
```
- **modify** TS-QUE-061 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The case reopens with the note and checklist progress intact
2. The case is still available to decide
3. A Physician interrupted mid-review does not start again (expected behaviour to be confirmed with the client)
```
  - new:
```
1. The case reopens with the note intact
2. The acknowledgment is unticked again (TS-VIS-049) and the case is still available to decide
3. A Physician interrupted mid-review does not start the note again (expected behaviour to be confirmed with the client)
```
- **modify** TS-ERX-055 (provider / 07 Prescription Management) column E
  - old:
```
A pending visit with a pre-filled order, a selected pharmacy and a saved card; acknowledgment checklist completed
```
  - new:
```
A pending visit with a pre-filled order, a selected pharmacy and a saved card; acknowledgment checkbox ticked
```
- **modify** TS-AUD-010 (provider / 15 Audit Logs) column E
  - old:
```
A physician has completed the checklist and decided a visit
```
  - new:
```
A physician has ticked the acknowledgment and decided a visit
```
- **modify** TS-AUD-010 (provider / 15 Audit Logs) column F
  - old:
```
1. Complete the checklist and approve a visit
2. Open the visit audit trail
3. Find the acknowledgment entry and the decision entry
4. Compare their times
```
  - new:
```
1. Tick the acknowledgment and approve a visit
2. Open the visit audit trail
3. Find the acknowledgment entry and the decision entry
4. Compare their times
```
- **modify** TS-NFR-051 (provider / 16 Platform & Non-Functional) column F
  - old:
```
1. Open a case, enter a chart note and tick part of the checklist
2. Disconnect the network for twenty seconds
3. Restore it and attempt to continue, then attempt to approve
4. Check the visit history, the charge and the prescription transmission
```
  - new:
```
1. Open a case, enter a chart note and tick the acknowledgment
2. Disconnect the network for twenty seconds
3. Restore it and attempt to continue, then attempt to approve
4. Check the visit history, the charge and the prescription transmission
```
- **modify** TS-NFR-051 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. The Physician is told clearly that the connection dropped rather than seeing a silent failure
2. The note and checklist progress are not lost
3. No partial decision, charge or prescription is recorded from the interrupted attempt
```
  - new:
```
1. The Physician is told clearly that the connection dropped rather than seeing a silent failure
2. The note is not lost
3. No partial decision, charge or prescription is recorded from the interrupted attempt
```

### Q2. What is the final acknowledgment text, given the design and prototype omit "pregnancy status"?

**Answer:** "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment." (Dev Spec §3.2)

- **modify** TS-VIS-072 (provider / 05 Visit Actions) column H
  - old:
```
1. The text reads "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment." (final text TBD — OQ-w2-11)
```
  - new:
```
1. The text reads exactly "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment."
2. "pregnancy status" is present (the design and prototype omit it)
```

## ECURA-385

### Q1. Which red-flag notes go into the chart note for each condition?

**Answer:** The Clinical Notes text on each CIF v7 red-flag row; rows without a note go to Dr. Perez to fill. "A pre-written clinical note (provided in the CIF) must be auto-populated in the 'Internal Physician Notes' section" (CIF v7 Legend)

- **modify** TS-VIS-019 (provider / 05 Visit Actions) column G
  - old:
```
Visit: two red-flag answers (list per condition TBD — OQ-w2-12)
```
  - new:
```
Visit: UTI with two red-flag answers whose CIF v7 rows carry Clinical Notes text (e.g. fever with flank pain)
```
- **modify** TS-VIS-019 (provider / 05 Visit Actions) column H
  - old:
```
1. Each red-flag answer has its pre-written CIF note in Internal Physician Notes
```
  - new:
```
1. Each red-flag answer has its pre-written CIF v7 Clinical Notes text in Internal Physician Notes
```

### Q2. Is the note signed with the stored signature image or a per-decision Draw/Type signature?

**Answer:** The stored signature image; no per-decision signature pad.

- **modify** TS-VIS-020 (provider / 05 Visit Actions) column H
  - old:
```
1. The decision is added to the note
2. The note shows "Signed and locked · addenda only" with the date and time
3. The signed text cannot be edited
4. How the note is signed is checked once confirmed (OQ-w2-13)
```
  - new:
```
1. The decision is added to the note
2. The note shows "Signed and locked · addenda only" with the date and time
3. The signed text cannot be edited
4. The note is signed with the physician's stored signature image; no Draw or Type signature step appears at decision time
```

## ECURA-386

### Q5. Can Staff add addenda?

**Answer:** No. Staff cannot see clinical notes.

- covered already: provider new Staff scenario under ECURA-380 Q3, TS-CHT-006 — Staff get no Add addendum action and see no clinical notes

## ECURA-387

### Q3. Is the add-on charged when the prescription is approved but the note is not?

**Answer:** No. The note add-on is charged only when the note is issued. Same as ECURA-305 Q2.

- covered already: provider TS-VIS-110, patient TS-INTAKE-110, TS-INTAKE-178 — note add-on charged only when the note is issued

## ECURA-388

### Q2. For a note added to an acute visit, can the Provider decline the note while approving the prescription, and is the add-on charge dropped?

**Answer:** Yes. The prescription is sent and the note shows "Declined" with the reason; the note add-on is not charged. Same as ECURA-330 Q2 / ECURA-305 Q2.

- covered already: provider TS-VIS-110 — prescription sent, note "Declined" with reason, add-on not charged

## ECURA-390

### Q1. Must the Provider review red-flag visits that have no reopen request?

**Answer:** No mandatory review. They are saved and flagged for her record in the Referred list. "Please also save the visit and flag it in my dashboard so I have a record" (Dr. Perez, Questions Sheet R40)

- covered already: provider TS-REF-001, TS-REF-003 — red-flag visits saved and flagged in Referral issued with no mandatory review

### Q2. Is the override in scope, which red flags may be overridden, and is the patient message the only route?

**Answer:** In scope, limited: on any declined red-flag visit the physician may "Reopen for correction"; the patient corrects and resubmits, normal review follows, charged only if approved. She can start it herself after reviewing; a patient request arrives through a structured message topic. Same as ECURA-77 Q2.

- **add** TS-REF-025 (provider / 04 Rejection and Referral) after TS-REF-023
  - A: TS-REF-025
  - B: Referral Issued
  - C: Functional
  - D: Verify that a Physician who is not Super Admin can start Reopen for correction on a declined red-flag visit after her own review, with no patient request
  - E: A red-flag visit declined at submit; no reopen request from the patient; Physician (not Super Admin) signed in
  - F: 1. Open the visit in Referral issued and review the answers ⏎ 2. Select Reopen for correction ⏎ 3. As the patient, correct the answer and resubmit ⏎ 4. As the Physician, open Pending review and the visit audit trail
  - G: Role: Physician (project-context Test Credentials) ⏎ Patient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com, (614) 555-0110; UTI; fever Yes → No
  - H: 1. Reopen for correction is available without a patient message ⏎ 2. The resubmitted visit returns to Pending review for normal review and is charged $39.99 only if approved ⏎ 3. The audit trail records the physician-started reopen, the original answer and the correction with user and time
  - I: P1
  - J: Automatable
  - N: M2

### Q3. Can Staff see reopen requests?

**Answer:** No. They are clinical and Staff do not see clinical messages.

- covered already: provider TS-MSG-040 (updated under ECURA-416 Q3) — reopen requests are clinical; Staff see no clinical threads

### Q4. May a Physician (not only the Super Admin) use the override?

**Answer:** Yes. A Physician decides visits for assigned patients. At launch Dr. Perez is the only physician.

- covered already: provider new TS-REF scenario under Q2 — run as a Physician who is not Super Admin

## ECURA-391

### Q6. Does a Physician see the Revenue today tile?

**Answer:** No. A Physician has no analytics or ledger access; only the Super Admin sees revenue.

- **modify** TS-DSH-001 (provider / 01 Dashboard) column E
  - old:
```
Physician signed in; visits exist in several dispositions today
```
  - new:
```
Super Admin signed in; visits exist in several dispositions today
```
- **modify** TS-DSH-001 (provider / 01 Dashboard) column F
  - old:
```
1. Sign in as the physician
2. Open the Visit queue
3. Read the tiles above the queue tabs
```
  - new:
```
1. Sign in as the Super Admin
2. Open the Visit queue
3. Read the tiles above the queue tabs
```
- **modify** TS-DSH-001 (provider / 01 Dashboard) column G
  - old:
```
Role: Physician (project-context Test Credentials)
Visits: 4 pending (1 yellow-flagged), 2 approved today, 1 rejected today
```
  - new:
```
Role: Super Admin (project-context Test Credentials)
Visits: 4 pending (1 yellow-flagged), 2 approved today, 1 rejected today
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column H
  - old:
```
1. Pending decreases by 1
2. Approved today increases by 1
3. Revenue today increases by the charged amount
```
  - new:
```
1. Pending decreases by 1
2. Approved today increases by 1
3. In the Super Admin's view, Revenue today increases by the charged amount; the physician's view has no Revenue today tile
```
- **add** TS-DSH-034 (provider / 01 Dashboard) after TS-DSH-001
  - A: TS-DSH-034
  - B: Queue Metrics
  - C: Security
  - D: Verify that a Physician sees the Pending, Flagged, Approved today and Rejected today tiles but no Revenue today tile or amount
  - E: Physician (not Super Admin) signed in; visits approved and charged today
  - F: 1. Sign in as the physician ⏎ 2. Open the Visit queue and read the tiles ⏎ 3. Request the queue metrics data directly with the physician session
  - G: Role: Physician (project-context Test Credentials) ⏎ Visits today: 2 approved and charged $39.99 each, 1 rejected
  - H: 1. Four tiles are shown: Pending, Flagged, Approved today, Rejected today ⏎ 2. No Revenue today tile and no revenue amount appear on the queue ⏎ 3. The direct data response carries no revenue figure
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-392

### Q1. Can Staff see the Dashboard, given the actor "Provider" conflicts with the Physician restriction?

**Answer:** No. The Dashboard is Super Admin only; the actor changes to Super Admin.

- **modify** TS-DSH-018 (provider / 01 Dashboard) column D
  - old:
```
Verify what a Staff user sees for the Dashboard (permission pending)
```
  - new:
```
Verify that a Staff user cannot see the Dashboard or its figures, from the navigation or by opening its address directly
```
- **modify** TS-DSH-018 (provider / 01 Dashboard) column F
  - old:
```
1. Sign in as staff
2. Look for the Dashboard tab
3. Open the Dashboard address directly
```
  - new:
```
1. Sign in as staff
2. Look for the Dashboard tab
3. Open the Dashboard address directly
4. Request the Dashboard data directly
```
- **modify** TS-DSH-018 (provider / 01 Dashboard) column H
  - old:
```
1. Result is recorded; the expected access is TBD until Erica's permissions write-up (A9) (OQ-w1-03)
```
  - new:
```
1. No Dashboard tab is shown
2. The direct address does not show any figure
3. The data request is refused; the Dashboard is Super Admin only
```

## ECURA-394

### Q1. How does the Provider act on a "genuine mistake" message for a referred visit (design offers Reopen visit and Decline)?

**Answer:** Through "Reopen for correction" (limited option). Same as ECURA-77 Q2.

- covered already: provider TS-REF-014, TS-REF-023 — genuine-mistake messages handled through Reopen for correction

### Q2. Which tab lists a recurrence-limit visit: Declined (design) or Referred (Requirements Summary)?

**Answer:** Referred. "The patient sees a clear clinical explanation and a referral, not a system error — and is never charged." (Requirements Summary)

- **add** TS-REF-026 (provider / 04 Rejection and Referral) after TS-REF-001
  - A: TS-REF-026
  - B: Triage Referrals
  - C: Functional
  - D: Verify that a visit stopped by a Red recurrence flag is listed in Referral issued, not in Declined, with no charge
  - E: Recurrence threshold set to Red for the condition; the patient reaches it and submits
  - F: 1. As the patient, submit a visit that reaches the Red recurrence threshold ⏎ 2. As the physician, open Referral issued, Declined and Pending review
  - G: Patient: Grace Huang, DOB 1995-02-11, grace.huang@example.com; bacterial vaginosis, third visit in 12 months (Red per CIF v7)
  - H: 1. The visit is in Referral issued with its red flag marker ⏎ 2. It is not in Declined or Pending review ⏎ 3. Payment shows no charge
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-395

### Q3. Which levels are shown for provider-decided referrals?

**Answer:** ER, Urgent Care and PCP, the same as the Refer dialog. Same as ECURA-383 Q1. (CIF v7 Legend)

- **modify** TS-REF-016 (provider / 04 Rejection and Referral) column G
  - old:
```
Levels: Emergency, Urgent Care
```
  - new:
```
Levels: ER (intake referral), PCP (physician referral)
```
- **modify** TS-REF-016 (provider / 04 Rejection and Referral) column H
  - old:
```
1. Each shows its level of care
2. Each shows no charge
3. Final care-level list TBD (OQ-w1-39)
```
  - new:
```
1. Each shows its level of care
2. Each shows no charge
3. Provider-decided referrals show only ER, Urgent Care or PCP, the same as the Refer dialog
```

## ECURA-398

### Q1. Where does the per-condition pregnancy grey-out list come from, given it was pending from Dr. Perez?

**Answer:** From CIF v7, which carries the pregnancy-dependent hidden options per condition. "Pregnancy-dependent rules (rejections and hidden options) re-run on the updated status" (CIF v7)

- **modify** TS-CDS-006 (provider / 06 Clinical Decision Support) column G
  - old:
```
Pregnancy: yes; Condition: UTI (unsafe list per condition TBD — OQ-w2-31)
```
  - new:
```
Pregnancy: yes; Condition: UTI (unsafe options are the pregnancy-dependent hidden options in the UTI CIF v7)
```

### Q2. Which conditions contraindicate which medications?

**Answer:** Only as written in each condition's CIF; never inferred across conditions. "which is which is defined per condition in the CIF Library" (Requirements Summary)

- **modify** TS-CDS-007 (provider / 06 Clinical Decision Support) column G
  - old:
```
Conflicting condition: as defined in the CIF Library (mapping TBD — OQ-w2-32)
```
  - new:
```
Conflicting condition: as written in this condition's own CIF (never inferred from another condition's CIF)
```
- **add** TS-CDS-058 (provider / 06 Clinical Decision Support) after TS-CDS-007
  - A: TS-CDS-058
  - B: Contraindications
  - C: Functional
  - D: Verify that a reported condition contraindicates a medication only where this condition's CIF says so, never by inference from another condition's CIF
  - E: A reported condition that another condition's CIF treats as a contraindication but this condition's CIF does not
  - F: 1. Open the case ⏎ 2. Read the reported condition ⏎ 3. Open the medication options
  - G: Patient: Nora Whitfield, DOB 1985-12-04; visit condition and reported medical condition chosen so that only a different condition's CIF lists the contraindication
  - H: 1. No medication is grayed out for that reported condition ⏎ 2. No contraindication pill is shown on the answer ⏎ 3. The options match this condition's CIF exactly
  - I: P2
  - J: Partially Automatable
  - N: M2

## ECURA-399

### Q1. Does any condition need an age-specific dose, and what is the rule?

**Answer:** No age-specific dosing. Age logic is done as option or flag rules (e.g. ED 65+ sildenafil 25 mg). Same as ECURA-74 Q2.

- **modify** TS-CDS-009 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The dose matches the CIF list for that condition
2. The dose is pre-filled; the physician does not type it
3. Any age-specific dose is checked once confirmed (OQ-w2-33)
```
  - new:
```
1. The dose matches the CIF list for that condition
2. The dose is pre-filled; the physician does not type it
3. No age-specific dose is applied; age logic comes only from option or flag rules (e.g. ED 65+ sildenafil 25 mg)
```

## ECURA-400

### Q2. How do refill flags behave, given the Dev Spec makes them informational and red flags now auto-decline?

**Answer:** A refill red flag works like any red flag: In-Person Care Recommendation at submit, saved and flagged, not charged. Other Dev Spec refill chips reach the physician as yellow flags.

- **modify** TS-CDS-011 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. 150/95: no BP flag
2. 151/95 and 150/96: BP_ELEVATED (amber)
3. 180/110: BP_ELEVATED only
4. 181/110 and 180/111: BP_CRITICAL (red, "BP critical — review urgently")
5. Flag behaviour (informational vs decline) is checked once confirmed (OQ-w2-35)
```
  - new:
```
1. 150/95: no BP flag
2. 151/95 and 150/96: BP_ELEVATED (amber)
3. 180/110: BP_ELEVATED only
4. 181/110 and 180/111: BP_CRITICAL (red, "BP critical — review urgently")
5. A chip that is a Refill CIF red flag refers the visit at submit (In-Person Care Recommendation, not charged, saved and flagged under Referral issued); other chips reach the physician as yellow flags in Pending review
```
- **modify** TS-CDS-014 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. STATIN_MUSCLE_SX (red)
2. STATIN_DARK_URINE (red, "Dark urine — refer in-person")
3. CARDIAC_EVENT (red)
4. PREGNANCY_DISCLOSED (amber)
5. Chest pain handling is checked once confirmed (OQ-w2-35)
```
  - new:
```
1. STATIN_MUSCLE_SX (red)
2. STATIN_DARK_URINE (red, "Dark urine — refer in-person")
3. CARDIAC_EVENT (red)
4. PREGNANCY_DISCLOSED (amber)
5. Reported chest pain is a red flag: the visit is referred at submit, not charged, and saved and flagged under Referral issued like any red flag
```

## ECURA-401

### Q1. Is the twice-a-year limit enforced by the system before the visit, at approval, or left to the Provider?

**Answer:** Both: the system stops a third bridge refill for the same condition at visit start, and the physician can still use template C3 for edge cases. Same as ECURA-287 Q1.

- **modify** TS-CDS-016 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. With 0 or 1 prior refills the refill can be issued
2. With 2 prior refills a third is not issued
3. Where the limit is enforced and the period basis are checked once confirmed (OQ-w2-36)
```
  - new:
```
1. With 0 or 1 prior refills the refill can be issued
2. With 2 prior refills the system stops the third at visit start with the limit message, so no third refill reaches the physician
3. The count is rolling 12 months from each approved refill and only approved refills count; the physician can still use template C3 for edge cases
```

### Q2. Does the limit also apply to acute conditions, and what does "similar condition" mean?

**Answer:** Bridge refills only; "similar" means the same refill condition. Acute conditions use the CIF v7 recurrence flags instead. Same as ECURA-56 Q2.

- covered already: provider TS-CDS-017, patient TS-RET-009, TS-RET-021 — limit is per refill condition; acute conditions use CIF v7 recurrence flags

### Q3. Rolling 12 months or calendar year, and do only approved prescriptions count?

**Answer:** Rolling 12 months from each approved refill; only approved refills count. Same as ECURA-287 Q2/Q3.

- covered already: provider TS-CDS-050, patient TS-RET-004 — rolling 12 months, approved refills only (also stated in TS-CDS-016 above)

## ECURA-402

### Q1. Do Phase 1 refills include a lab upload (Refill CIF asks only dates and status; Dev Spec lists "Lab upload")?

**Answer:** Yes, optional: for hypertension, uploading a BMP image unlocks the 90-day supply; other labs are self-reported. Same as ECURA-285 Q2. (Dr. Perez email 28-Oct)

- **modify** TS-CDS-018 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. Each case shows the lab type, date of the most recent test and whether results were normal
2. Lab upload is checked once confirmed (OQ-w2-38)
```
  - new:
```
1. Each case shows the lab type, date of the most recent test and whether results were normal
2. Lab upload is optional: on hypertension a BMP image can be uploaded (it unlocks the 90-day supply); other labs are self-reported only
```
- **add** TS-CDS-059 (provider / 06 Clinical Decision Support) after TS-CDS-018
  - A: TS-CDS-059
  - B: Lab Review
  - C: Functional
  - D: Verify that a hypertension refill with an uploaded BMP image shows the image on the case with the 90-day supply, and one without an upload shows no image
  - E: Two hypertension refill visits: one with a BMP image uploaded and 90 days chosen, one with no upload
  - F: 1. Open the refill with the upload and read the lab section and the order ⏎ 2. Open the refill without the upload and read the same areas
  - G: Patient: Daniel Okafor, DOB 1968-09-03, hypertension, lisinopril 10 mg once daily; BMP image (synthetic lab report)
  - H: 1. The first case shows the BMP image and a 90-day supply ⏎ 2. The second case shows the self-reported lab answers, no image and no 90-day supply ⏎ 3. Neither visit was stopped for a missing upload
  - I: P2
  - J: Partially Automatable
  - N: M2

## ECURA-404

### Q1. Which prescription fields are editable before transmission, and with what limits (story: strength, directions, quantity, duration; design: choose another listed medication only)?

**Answer:** Medication, strength (from the Medication Library), directions, quantity, refills and duration. "Before transmission, prescriptions should be directly editable." (Dr. Perez, Questions Sheet R29; Dev Spec: "Physician can edit medication, sig, quantity, refills")

- **modify** TS-ERX-003 (provider / 07 Prescription Management) column H
  - old:
```
1. Edit Rx lists the condition's alternative medications with directions and quantity; the patient's choice is marked "Original selection"
2. The chosen medication replaces the order
3. Strength, form, dose and quantity can be changed at approval in every case (E-1106-03); field limits still TBD — OQ-w3-03
```
  - new:
```
1. Edit Rx lists the condition's alternative medications with directions and quantity; the patient's choice is marked "Original selection"
2. The chosen medication replaces the order
3. Before transmission the medication, strength (from the Medication Library), directions, quantity, refills and duration can all be edited
```
- **add** TS-ERX-067 (provider / 07 Prescription Management) after TS-ERX-003
  - A: TS-ERX-067
  - B: Edit Order
  - C: Functional
  - D: Verify that the physician can edit strength, directions, quantity, refills and duration before transmission and the pharmacy receives the edited values
  - E: A pending visit with a pre-filled order
  - F: 1. Open the order before approval ⏎ 2. Change the strength to another Medication Library strength, then directions, quantity, refills and duration ⏎ 3. Approve and transmit ⏎ 4. Read the prescription in the ScriptSure sandbox
  - G: Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; nitrofurantoin 100 mg capsule, "Take 1 capsule by mouth twice daily for 5 days", quantity 10, refills 0 → quantity 14, duration 7 days
  - H: 1. Each field can be edited; strength can be chosen only from the Medication Library ⏎ 2. The transmitted prescription carries exactly the edited values ⏎ 3. The original order and the edits are kept in the audit trail
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-405

### Q1. Is requesting clarification required or optional for a material medication change?

**Answer:** Optional; the system does not enforce it. "the clinician should be able to request clarification before approving the visit... No additional patient confirmation step should be required" (Dr. Perez, Questions Sheet R30)

- **modify** TS-ERX-007 (provider / 07 Prescription Management) column H
  - old:
```
1. The clarification request is sent to the patient
2. Whether clarification is required or optional for a material change is TBD — OQ-w3-06
```
  - new:
```
1. The clarification request is sent to the patient
2. Clarification is optional: the physician can also approve the changed medication directly (TS-ERX-006), and the system does not force a clarification for a material change
```

## ECURA-407

### Q1. Is re-authentication required before approving a prescription (Dev Spec §7.1)?

**Answer:** No. No 2FA or re-authentication before approving a prescription.

- covered already: provider TS-VIS-098, TS-VIS-001 — no re-authentication or 2FA before approving

### Q2. Is a licensure check done before transmission (Dev Spec §7.4)?

**Answer:** Yes. Transmission is blocked when the patient's state has no active licence. Same as ECURA-119 Q1.

- **modify** TS-ERX-048 (provider / 07 Prescription Management) column D
  - old:
```
Verify that no re-authentication is asked before an approved or edited prescription is transmitted, and whether a licensure check runs
```
  - new:
```
Verify that no re-authentication is asked before an approved or edited prescription is transmitted, and that the licensure check runs before transmission
```
- **modify** TS-ERX-048 (provider / 07 Prescription Management) column F
  - old:
```
1. Open a pending case and complete the acknowledgment checklist
2. Select Approve & Prescribe, then Approve & transmit prescription
3. Check that no "Confirm it's you" step asks for a password or code
4. Repeat through Edit Rx → Confirm & send updated prescription
5. Note whether a licensure check runs before transmission
```
  - new:
```
1. Open a pending case and tick the acknowledgment
2. Select Approve & Prescribe, then Approve & transmit prescription
3. Check that no "Confirm it's you" step asks for a password or code
4. Repeat through Edit Rx → Confirm & send updated prescription
5. Repeat on a visit whose state licence has expired
```
- **modify** TS-ERX-048 (provider / 07 Prescription Management) column H
  - old:
```
1. No "Confirm it's you" or second-factor prompt appears before an approved or edited prescription is transmitted
2. Nothing is transmitted and no charge is taken before the approval is confirmed
3. Licensure check before transmission: TBD (OQ-w3-09)
```
  - new:
```
1. No "Confirm it's you" or second-factor prompt appears before an approved or edited prescription is transmitted
2. Nothing is transmitted and no charge is taken before the approval is confirmed
3. When the patient's state has no active licence, transmission is blocked
```

## ECURA-409

### Q5. Does the latest call (charge before transmit) govern over Dev Spec §6.1 (not approved, not charged on failure)?

**Answer:** Yes. Charge at approval, then transmit; an unresolved failure is refunded in full. "A full refund... for duplicate charges, unresolved prescription transmission failures" (Questions Sheet R5)

- covered already: provider TS-ERX-016 (updated under ECURA-353 Q2), TS-ERX-012, TS-ERX-019 — charge first, then transmit; unresolved failure refunded in full

## ECURA-410

### Q1. Is the pharmacy note editable in Configuration or hard-coded per condition (Requirements Summary says both)?

**Answer:** Editable per condition in Configuration. "editable by Ecura through an admin interface... pharmacy note text per condition" (Requirements Summary §6)

- covered already: provider TS-ERX-020 — note set and edited per condition in Configuration

### Q2. Who can edit it?

**Answer:** Super Admin only.

- **modify** TS-ERX-020 (provider / 07 Prescription Management) column H
  - old:
```
1. The note is saved without a release
2. The saved note is added to the prescription sent for that condition
3. Who can edit the note (Super Admin only?) is TBD — OQ-w3-13
```
  - new:
```
1. The note is saved without a release
2. The saved note is added to the prescription sent for that condition
3. Only the Super Admin can edit the note
```
- **add** TS-ERX-068 (provider / 07 Prescription Management) after TS-ERX-020
  - A: TS-ERX-068
  - B: Pharmacy Notes
  - C: Security
  - D: Verify that a Physician or Staff user cannot edit a condition's pharmacy note, on screen or by direct request
  - E: Physician (not Super Admin) and Staff accounts; a condition with a saved pharmacy note
  - F: 1. As each role, open the condition's pharmacy note in Configuration ⏎ 2. Send a save request for the note directly with each session ⏎ 3. As the Super Admin, read the note
  - G: Role: Physician (project-context Test Credentials); Role: Staff (project-context Test Credentials) ⏎ Note: "Asynchronous telehealth encounter. Dispense as written per listed directions."
  - H: 1. Neither role can edit or save the note on screen ⏎ 2. Both direct save requests are refused ⏎ 3. The stored note is unchanged
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-411

### Q4. Is the patient notified of a correction, and with what wording?

**Answer:** Yes. SMS: "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." (client prototype)

- **modify** TS-ERX-026 (provider / 07 Prescription Management) column H
  - old:
```
1. The replacement is shown as the final prescription
2. Whether and how the patient is notified of the correction is TBD — OQ-w3-19
```
  - new:
```
1. The replacement is shown as the final prescription
2. The patient receives the SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."
```

## ECURA-412

### Q1. Is a pharmacy change during review a patient request by message, or self-service until approval?

**Answer:** Request by message; no self-service change after submission. Same as ECURA-242 Q1.

- **modify** TS-ERX-010 (provider / 07 Prescription Management) column E
  - old:
```
A pending visit, prescription not transmitted
```
  - new:
```
A pending visit, prescription not transmitted; the patient has asked by message to change the pharmacy
```
- **modify** TS-PORTAL-074 (patient / 09 Visit Management) column D
  - old:
```
Pharmacy can be changed while the Physician has not yet submitted the prescription
```
  - new:
```
A pharmacy change on a visit under review is asked for by message, and the Physician applies it before sending the prescription
```
- **modify** TS-PORTAL-074 (patient / 09 Visit Management) column F
  - old:
```
1. Change the pharmacy on the visit
2. Physician approves
```
  - new:
```
1. Open the visit and look for a pharmacy change control
2. Send a "Change pharmacy" message on the visit
3. Physician changes the pharmacy and approves
```
- **modify** TS-PORTAL-074 (patient / 09 Visit Management) column H
  - old:
```
Change is accepted and the prescription is sent to Maple Street Pharmacy (see EPIC-FUL-US-004)
```
  - new:
```
No self-service pharmacy change is offered on the submitted visit; after the message the Physician changes it and the prescription is sent to Maple Street Pharmacy (see EPIC-FUL-US-004)
```
- **modify** TS-FUL-017 (patient / 03 Location & Pharmacy) column D
  - old:
```
A pharmacy change made while the Physician is sending the prescription leaves one consistent pharmacy on visit and prescription
```
  - new:
```
A pharmacy change asked for by message just as the Physician sends the prescription leaves one consistent pharmacy on visit and prescription
```
- **modify** TS-FUL-017 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Patient submits a pharmacy change
2. At the same moment the Physician sends the prescription
3. Compare visit, case and prescription
```
  - new:
```
1. Patient sends a "Change pharmacy" message on the waiting visit
2. At the same moment the Physician sends the prescription
3. Compare visit, case and prescription
```
- **modify** TS-FUL-017 (patient / 03 Location & Pharmacy) column H
  - old:
```
The prescription went to exactly one pharmacy and the visit shows that same pharmacy (which action wins — OQ-s2-23).
```
  - new:
```
The patient has no self-service change on the submitted visit; the prescription went to exactly one pharmacy, the one set on the visit when the Physician sent it, and the visit shows that same pharmacy.
```

## ECURA-416

### Q2. Which topics are marked Priority?

**Answer:** Those the Messaging Reference marks priority, e.g. side effect – rash. "Side effect — rash... ESCALATE (PRIORITY)" (Messaging Reference §1)

- **modify** TS-MSG-037 (provider / 08 Messaging) column D
  - old:
```
Verify the inbox sort order and which topics are marked Priority once the rule is confirmed
```
  - new:
```
Verify that topics the Messaging Reference marks priority carry Priority in the inbox, and check the sort order once the rule is confirmed
```
- **modify** TS-MSG-037 (provider / 08 Messaging) column H
  - old:
```
1. Order and Priority marking follow the confirmed rule (oldest first or priority first — OQ-w4-01)
```
  - new:
```
1. The rash thread (Side effect – rash, ESCALATE PRIORITY in the Messaging Reference) carries Priority; threads on non-priority topics do not
2. Order follows the confirmed rule (oldest first or priority first — OQ-w4-01)
```

### Q3. Can Staff see the inbox?

**Answer:** Only admin/support threads (payment, pharmacy, technical), not clinical ones. Same as ECURA-110 Q2.

- **modify** TS-MSG-040 (provider / 08 Messaging) column D
  - old:
```
Verify that staff access to Messages follows the confirmed role permissions
```
  - new:
```
Verify that Staff see only admin and support threads (payment, pharmacy, technical) in Messages and no clinical thread
```
- **modify** TS-MSG-040 (provider / 08 Messaging) column E
  - old:
```
A staff account and a physician account exist
```
  - new:
```
A staff account; threads on payment, pharmacy, technical, clinical and reopen-request topics
```
- **modify** TS-MSG-040 (provider / 08 Messaging) column F
  - old:
```
1. Sign in as staff
2. Try to open Messages from the menu
3. Try to open a thread by its direct link
```
  - new:
```
1. Sign in as staff
2. Open Messages from the menu and read the list
3. Open the clinical thread by its direct link
```
- **modify** TS-MSG-040 (provider / 08 Messaging) column G
  - old:
```
Role: staff; thread ESC-20461
```
  - new:
```
Role: Staff (project-context Test Credentials); clinical thread ESC-20461
```
- **modify** TS-MSG-040 (provider / 08 Messaging) column H
  - old:
```
1. Staff can or cannot see the inbox exactly as the confirmed permissions state (OQ-w4-03)
2. Where denied, no thread content is shown by menu or direct link
```
  - new:
```
1. Staff see the payment, pharmacy and technical threads
2. Clinical threads, including reopen requests, are not listed
3. The clinical thread's direct link shows no content
```

## ECURA-418

### Q2. When does the 7-day messaging window start: approval (2026-10-26) or submission (2026-10-29)?

**Answer:** Messaging opens at submission; the 7 days count from approval. "After the visit has been approved" (Dr. Perez, call 2026-10-26); "as soon as they submit... they can send you the message" (call 2026-10-29)

- **modify** TS-MSG-055 (provider / 08 Messaging) column D
  - old:
```
Verify the reopen boundary at the end of the 7-day messaging window once its start point is confirmed
```
  - new:
```
Verify the reopen boundary at the end of the 7-day messaging window, counted from visit approval
```
- **modify** TS-MSG-055 (provider / 08 Messaging) column F
  - old:
```
1. Try to reopen at 6 days 23 hours 59 minutes after the window start
2. Try again at 7 days 0 hours 1 minute
```
  - new:
```
1. Try to reopen at 6 days 23 hours 59 minutes after approval
2. Try again at 7 days 0 hours 1 minute after approval
```
- **modify** TS-MSG-055 (provider / 08 Messaging) column G
  - old:
```
Window start: visit approval or submission (OQ-w4-08)
```
  - new:
```
Window: messaging opens at submission; the 7 days count from approval (visit approved 2026-11-04 10:00 ET)
```

## ECURA-419

### Q3. Is the request sent by SMS or in the portal?

**Answer:** In the portal, with an SMS that carries no details. "I understand my physician may send me follow-up questions through my patient portal" (CIF v7); SMS "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond." (Dev Spec §3.4)

- covered already: provider TS-MSG-012, patient TS-CLAR-004, TS-NOTIF-002 — request in the portal; SMS carries no details

## ECURA-420

### Q2. For "not improving", is the auto-reply window "< 24 hours" (call) or "Day 1–2" (Messaging Reference)?

**Answer:** Day 1–2, or the condition's own branch where given. "Symptoms not improving — Day 1–2 — INTAKE-ROUTED — expected timeline" (Messaging Reference §1)

- **modify** TS-MSG-073 (provider / 08 Messaging) column D
  - old:
```
Verify that "not feeling better" under 24 hours gets the auto-reply with name and medication, and at 24 hours or more goes to physician review
```
  - new:
```
Verify that "not feeling better" on Day 1–2 gets the intake-routed expected-timeline reply, and on Day 3+ or after the course goes to physician review
```
- **modify** TS-MSG-073 (provider / 08 Messaging) column F
  - old:
```
1. Send at 23 h 59 min after the start
2. Send at 24 h 00 min
```
  - new:
```
1. Send "Symptoms not improving" on day 2 after the start
2. Send it on day 3
```
- **modify** TS-MSG-073 (provider / 08 Messaging) column G
  - old:
```
Threshold wording "< 24 hours" vs "Day 1–2" (OQ-w4-13)
```
  - new:
```
Threshold per Messaging Reference §1: Day 1–2 intake-routed; Day 3+ or course finished escalate (or the condition's own branch where given)
```
- **modify** TS-MSG-073 (provider / 08 Messaging) column H
  - old:
```
1. Under 24 h the auto-reply names the patient and medication
2. At 24 h the message goes to physician review
```
  - new:
```
1. On day 2 the expected-timeline reply is sent with the patient's name and medication
2. On day 3 the message goes to physician review
```

### Q3. Is orange/red urine with Pyridium an auto-reply (Messaging Reference) or physician review (call: "side effects does not have auto response")?

**Answer:** Auto-reply (intake-routed) with expected-side-effect education. "Side effect — orange/red urine — Pyridium prescribed — INTAKE-ROUTED" (Messaging Reference §1)

- **modify** TS-MSG-077 (provider / 08 Messaging) column D
  - old:
```
Verify the route for orange or red urine with Pyridium once confirmed
```
  - new:
```
Verify that orange or red urine with Pyridium gets the intake-routed expected-side-effect reply
```
- **modify** TS-MSG-077 (provider / 08 Messaging) column H
  - old:
```
1. The message is auto-replied or sent to physician review as confirmed (OQ-w4-14)
```
  - new:
```
1. The pre-written expected-side-effect education reply is sent
2. The physician is notified and the thread locks
3. The thread is not placed in the physician review queue
```

### Q4. Does every auto-replied message also reach the clinician's queue, or only a notification?

**Answer:** Only a notification: the pre-written reply is sent, the physician is notified and the thread locks. Only escalate routes go to the physician queue. Same as ECURA-92 Q1.

- **modify** TS-MSG-015 (provider / 08 Messaging) column H
  - old:
```
1. The automatic reply is sent
2. Its variables are filled
3. Whether the physician also sees it follows OQ-w4-11
```
  - new:
```
1. The automatic reply is sent
2. Its variables are filled
3. The physician gets a notification only; the thread locks and is not placed in the physician queue
```

## ECURA-421

### Q3. Who can configure routing?

**Answer:** Super Admin only.

- **modify** TS-MSG-019 (provider / 08 Messaging) column H
  - old:
```
1. Super Admin can change routing
2. Physician and staff access follows the confirmed permissions (OQ-w4-15); a denied save changes nothing
```
  - new:
```
1. Super Admin can change routing
2. Physician and staff cannot change routing on screen, and their direct save requests are refused; a denied save changes nothing
```

## ECURA-422

### Q1. Do only submitted (red-flag) visits record intake emergency events, given hard stops create no visit?

**Answer:** Yes. Hard stops create no visit and keep only an audit entry; red-flag visits are saved and flagged. Same as ECURA-141 Q1.

- **add** TS-MSG-120 (provider / 08 Messaging) after TS-MSG-085
  - A: TS-MSG-120
  - B: Emergency Events
  - C: Integration
  - D: Verify that an intake hard stop creates no visit and nothing in the queue, and keeps only an audit entry
  - E: A patient reaches an intake hard stop before submitting
  - F: 1. As the patient, answer to trigger a hard stop ⏎ 2. As the physician, open Pending review, Referral issued and the patient's facesheet ⏎ 3. Open the audit log
  - G: Patient: Theo Hartman, DOB 1990-07-14, theo.hartman@example.com; hard stop answer on the UTI intake
  - H: 1. No visit is created and no emergency event appears in the queue or on the facesheet ⏎ 2. The audit log has one entry with date, condition and stop reason ⏎ 3. No answers are saved
  - I: P1
  - J: Partially Automatable
  - N: M3

## ECURA-423

### Q1. Is an auto-sent reply also escalated to the physician, or only notified?

**Answer:** Notified only; only escalate routes go to the physician queue. Same as ECURA-92 Q1.

- covered already: provider TS-MSG-015 (updated under ECURA-420 Q4) — notified only; not escalated

### Q3. How is the review sample drawn, and how is a review recorded?

**Answer:** Monthly random sample of intake-routed threads, at least 10% or 20 threads; each marked Correct or Error with a note. "Reviewing a random sample of intake-routed threads monthly (minimum 10% of volume or 20 threads, whichever is greater)" (Messaging Reference §5)

- **modify** TS-MSG-093 (provider / 08 Messaging) column D
  - old:
```
Verify how a sample review is recorded and how the sample is drawn once confirmed
```
  - new:
```
Verify that the monthly sample is drawn at random from intake-routed threads and each review is recorded as Correct or Error with a note
```
- **modify** TS-MSG-093 (provider / 08 Messaging) column F
  - old:
```
1. Review one thread
2. Read the progress
```
  - new:
```
1. Open the monthly sample twice from a fresh seed and compare the threads drawn
2. Mark one thread Correct and one Error with a note
3. Read the progress
```
- **modify** TS-MSG-093 (provider / 08 Messaging) column H
  - old:
```
1. Progress becomes "1 of 20 reviewed"
2. Draw and record method follow OQ-w4-20
```
  - new:
```
1. The sample is drawn at random from that month's intake-routed threads
2. Each review is saved as Correct or Error with its note
3. Progress becomes "2 of 20 reviewed"
```

## ECURA-425

### Q1. On which days do the 7am–1am ET review hours apply?

**Answer:** 7 days a week. Same as ECURA-113 Q2.

- **modify** TS-MSG-103 (provider / 08 Messaging) column G
  - old:
```
Four submissions on a weekday
```
  - new:
```
Four submissions on a Sunday (review hours apply 7 days a week)
```
- **modify** TS-MSG-103 (provider / 08 Messaging) column H
  - old:
```
1. 12:59am gets B1
2. 1:00am gets A2
3. 6:59am gets A2
4. 7:00am gets B1 (inclusive ends to confirm — OQ-w4-24)
```
  - new:
```
1. 12:59am gets B1
2. 1:00am gets A2
3. 6:59am gets A2
4. 7:00am gets B1 (7:00am inclusive, 1:00am exclusive)
```

## ECURA-428

### Q2. What other reasons qualify for a refund?

**Answer:** Duplicate charges, unresolved prescription transmission failures, other errors that stop delivery. (Dr. Perez, Questions Sheet R5)

- **modify** TS-PAY-024 (provider / 12 Payments) column G
  - old:
```
Reasons: duplicate visit; prescription not received at the pharmacy
```
  - new:
```
Reasons: duplicate charge; unresolved prescription transmission failure; other error that stops delivery
```
- **modify** TS-PAY-024 (provider / 12 Payments) column H
  - old:
```
1. Requests at 47 h 59 min and 48 h 00 min reach the Refund section
2. No request can be made at 48 h 01 min or on the $0 visit
3. Inclusive boundary at exactly 48 h and other qualifying reasons are TBD — OQ-w3-29
```
  - new:
```
1. Requests at 47 h 59 min and 48 h 00 min reach the Refund section
2. No request can be made at 48 h 01 min or on the $0 visit
3. Each of the three qualifying reasons can be used; the inclusive boundary at exactly 48 h is TBD — OQ-w3-29
```

### Q4. Which roles can decide refunds?

**Answer:** Super Admin only. Same as ECURA-110 Q2.

- **modify** TS-PAY-025 (provider / 12 Payments) column H
  - old:
```
1. Both decisions are recorded with the user and time
2. Which roles may decide refunds is TBD — OQ-w3-30
```
  - new:
```
1. Both decisions are recorded with the user and time
2. Only the Super Admin can decide refunds
```
- **add** TS-PAY-044 (provider / 12 Payments) after TS-PAY-025
  - A: TS-PAY-044
  - B: Refund Review
  - C: Security
  - D: Verify that a Physician or Staff user cannot approve, decline or issue a refund, on screen or by direct request
  - E: Physician (not Super Admin) and Staff accounts; one open refund request and one charged visit
  - F: 1. As Staff, open the refund request and look for Approve, Decline and Refund ⏎ 2. Send approve, decline and refund requests directly with the staff session ⏎ 3. Repeat 2 with the physician session ⏎ 4. Check the processor sandbox
  - G: Role: Physician (project-context Test Credentials); Role: Staff (project-context Test Credentials) ⏎ Request: Owen Castillo, $39.99, "Duplicate charge"; charged visit: Grace Huang, $39.99
  - H: 1. Staff can view the request but get no decision or refund action ⏎ 2. Every direct request from either role is refused ⏎ 3. No refund reaches the processor and the request stays requested
  - I: P1
  - J: Automatable
  - N: M3

## ECURA-429

### Q2. Who is the actor, given "Provider" conflicts with the Physician ledger restriction?

**Answer:** The Super Admin; the story actor changes to Super Admin.

- covered already: provider TS-PAY-010, TS-NFR-010 — Super Admin opens the ledger; physician refused

## ECURA-431

### Q2. Is the charge the original amount?

**Answer:** Yes, the price shown when the visit started.

- **modify** TS-VIS-007 (provider / 05 Visit Actions) column H
  - old:
```
1. The case shows that card details were updated (badge "Card details updated" with the card and amount)
2. The physician can run the payment from the provider portal (control location TBD — OQ-w2-05)
3. Once the payment succeeds the prescription is sent and the visit completes as a normal approval
```
  - new:
```
1. The case shows that card details were updated (badge "Card details updated" with the card and amount)
2. The physician can run the payment from the provider portal (control location TBD — OQ-w2-05)
3. The charge is the price shown when the visit started ($39.99); once it succeeds the prescription is sent and the visit completes as a normal approval
```

## ECURA-432

### Q1. What is the refund reason list?

**Answer:** Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, plus Other with a note. (Dr. Perez, Questions Sheet R5)

- **modify** TS-PAY-016 (provider / 12 Payments) column H
  - old:
```
1. Both refunds are issued
2. The internal note is optional
3. The reason list is TBD — OQ-w3-36
```
  - new:
```
1. Both refunds are issued
2. The internal note is optional
3. The reason list is Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, and Other (with a note)
```

### Q4. Which roles may issue it?

**Answer:** Super Admin only. Same as ECURA-110 Q2.

- **modify** TS-PAY-016 (provider / 12 Payments) column E
  - old:
```
A charged visit not yet refunded
```
  - new:
```
Super Admin signed in; a charged visit not yet refunded
```
- **modify** TS-PAY-018 (provider / 12 Payments) column D
  - old:
```
Verify that the refund shows in the Refunds tab as refunded and started by staff, and in the patient's Payments and receipt
```
  - new:
```
Verify that the refund shows in the Refunds tab as refunded and issued by the Super Admin without a request, and in the patient's Payments and receipt
```
- **modify** TS-PAY-018 (provider / 12 Payments) column H
  - old:
```
1. The refund is listed as refunded, marked started by staff, with who issued it and when
2. The patient's Payments and receipt show the refund
3. Whether the patient is notified is TBD — OQ-w3-37
```
  - new:
```
1. The refund is listed as refunded, marked issued without a request, with the Super Admin who issued it and when
2. The patient's Payments and receipt show the refund
3. Whether the patient is notified is TBD — OQ-w3-37
```

## ECURA-436

### Q1. What is the audit retention: at least 6 years or permanent (Dev Spec §7.2)?

**Answer:** Permanent. "Permanent — never purged. Audit log is the legal paper trail." (Dev Spec §7.2)

- **modify** TS-AUD-014 (provider / 15 Audit Logs) column D
  - old:
```
Verify that audit entries are kept for at least the confirmed retention period
```
  - new:
```
Verify that audit entries are kept permanently and never purged
```
- **modify** TS-AUD-014 (provider / 15 Audit Logs) column G
  - old:
```
Retention: at least 6 years (or permanent — OQ-w6-23)
```
  - new:
```
Retention: permanent — never purged (Dev Spec §7.2)
```
- **modify** TS-AUD-014 (provider / 15 Audit Logs) column H
  - old:
```
1. No entry inside the retention period can be removed
2. The configured period matches the confirmed policy
```
  - new:
```
1. No purge job or retention rule removes audit entries
2. The configured policy is permanent retention
```
- **modify** TS-AUD-031 (provider / 15 Audit Logs) column D
  - old:
```
Verify the audit retention boundary with seeded entries just inside and at 6 years
```
  - new:
```
Verify that seeded audit entries older than 6 years are still kept after the retention job runs
```
- **modify** TS-AUD-031 (provider / 15 Audit Logs) column F
  - old:
```
1. Seed audit entries aged 6 years minus 1 day and exactly 6 years
2. Run the retention job
3. Search the audit log for both entries
```
  - new:
```
1. Seed audit entries aged 6 years minus 1 day, exactly 6 years and 7 years
2. Run the retention job
3. Search the audit log for all three entries
```
- **modify** TS-AUD-031 (provider / 15 Audit Logs) column G
  - old:
```
Seeded entry ages: 6 years − 1 day; 6 years
```
  - new:
```
Seeded entry ages: 6 years − 1 day; 6 years; 7 years
```
- **modify** TS-AUD-031 (provider / 15 Audit Logs) column H
  - old:
```
1. Both entries are still listed after the job runs
2. Neither entry can be edited or deleted
3. What happens after 6 years (kept permanently or removed) is TBD — OQ-w6-23
```
  - new:
```
1. All three entries are still listed after the job runs
2. None can be edited or deleted
3. Audit entries are kept permanently, never removed after 6 years
```

## ECURA-476

### Q2. When ID or selfie is replaced at re-verification, is the earlier one kept?

**Answer:** Yes, as a prior version. "Store in S3 with versioning enabled. Do not allow direct deletion from UI." (Dev Spec §7.2)

- **modify** TS-NFR-027 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Versioning is enabled
2. The earlier version can be recovered
3. Re-verification ID replacement: TBD (OQ-w6-29)
```
  - new:
```
1. Versioning is enabled
2. The earlier version can be recovered
3. When an ID or selfie is replaced at re-verification, the earlier image is kept as a prior version
```

## ECURA-477

### Q1. What is the exact card-security copy?

**Answer:** "Encrypted and processed securely. Ecura Health does not store your card number." (client prototype)

- **modify** TS-NFR-029 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. A statement that Ecura Health does not store the card number is shown (exact copy TBD — OQ-w6-31)
```
  - new:
```
1. The text reads exactly "Encrypted and processed securely. Ecura Health does not store your card number."
```

### Q3. Hold or no hold at submission?

**Answer:** No hold. Same as ECURA-443 Q2. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary)

- **modify** TS-NFR-031 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Charge and refund were made against the token
2. Ecura records the amount and the processor reference for each
3. PCI scope and authorization hold: TBD (OQ-w6-32)
```
  - new:
```
1. Charge and refund were made against the token
2. Ecura records the amount and the processor reference for each
3. No authorization hold was placed when the card was saved; the only charge is the one at approval (PCI scope: TBD — OQ-w6-32)
```
- **modify** TS-PAY-001 (patient / 08 Payment Processing) column H
  - old:
```
Card is saved to the patient account (brand, last 4, expiry). No charge appears in Payments; visit payment status shows not charged yet. Payment hold vs no hold is TBD (OQ-s6-02).
```
  - new:
```
Card is saved to the patient account (brand, last 4, expiry). No charge and no authorization hold appear in Payments or at the processor; visit payment status shows not charged yet.
```

## ECURA-478

### Q1. What are the role permissions?

**Answer:** Physician: decides, prescribes and messages for assigned patients; no questionnaire editing, analytics, ledger, configuration or team management. Staff: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Super Admin: everything. Same as ECURA-110 Q1/Q2.

- **modify** TS-NFR-010 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Each request returns an access error and no data
2. Full role permissions (incl. Staff questionnaires): TBD (OQ-w6-06)
```
  - new:
```
1. Each request returns an access error and no data
2. Permissions follow the role model: Physician decides, prescribes and messages for assigned patients with no questionnaire editing, analytics, ledger, configuration or team management; Staff see no questionnaire answers, photos, ID images, prescriptions or clinical notes; Super Admin has everything
```

### Q2. Do Physicians see all patients or only assigned ones, and how is a patient assigned?

**Answer:** Only assigned patients. At launch every patient is assigned to Dr. Perez; assignment rules come with multi-physician routing (deferred).

- covered already: provider TS-QUE-063, TS-MSG-042 — physician sees only assigned patients (all assigned to Dr. Perez at launch)

## ECURA-440

### Q2. When does the 7-day window start: approval or submission?

**Answer:** Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29)

- **modify** TS-MSG-014 (patient / 07 Structured Messaging) column E
  - old:
```
Approved visit with a controllable clock; window start point as confirmed (approval vs. submission — OQ-s4-34)
```
  - new:
```
Approved visit with a controllable clock; the 7 days count from approval (messaging opened at submission)
```
- **modify** TS-MSG-050 (patient / 07 Structured Messaging) column D
  - old:
```
The 7-day messaging window starts at visit approval or at submission, per the confirmed rule
```
  - new:
```
Messaging opens at submission and the 7-day window counts from visit approval
```
- **modify** TS-MSG-050 (patient / 07 Structured Messaging) column F
  - old:
```
1. Note the submission date and the approval date of one visit
2. Count seven days from each
3. Attempt to send a message on each of those two dates
4. Note the date on which messaging stops
```
  - new:
```
1. Note the submission and approval dates of the visit
2. Send a message before approval and again 7 days after submission
3. Send at approval + 6 days 23:59 and at approval + 7 days 00:01
```
- **modify** TS-MSG-050 (patient / 07 Structured Messaging) column G
  - old:
```
Visit submitted and approved on different days
```
  - new:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; visit submitted 2026-11-02 21:00 ET, approved 2026-11-04 10:00 ET
```
- **modify** TS-MSG-050 (patient / 07 Structured Messaging) column H
  - old:
```
The window closes seven days from the confirmed starting point and the same rule applies to every visit (2026-10-26 says seven days from approval, 2026-10-29 says from submission of payment and questionnaire — open, MOM 10-29 O2).
```
  - new:
```
Messages before approval and 7 days after submission are sent; at approval + 6 days 23:59 sending works; at approval + 7 days 00:01 new message is disabled with the in-person follow-up disclaimer. The same rule applies to every visit.
```

### Q3. What is the review-time target for follow-up messages?

**Answer:** Within 2 hours during review hours. "Reviewing all escalation threads within 2 hours of physician notification during operating hours" (Messaging Reference §5)

- **modify** TS-MSG-019 (patient / 07 Structured Messaging) column H
  - old:
```
No reply states a hard-coded time; physician-review replies show the computed review ETA. The follow-up review target is TBD — OQ-s4-36.
```
  - new:
```
No reply states a hard-coded time; physician-review replies show the computed review ETA. The follow-up review target is within 2 hours of physician notification during review hours (Messaging Reference §5).
```

## ECURA-443

### Q1. Where is the card captured, given the 11-02 call removed payment before submission but the work-note flow still collects it before the waiting screen?

**Answer:** After the questionnaire is accepted: photos > ID > home address > pharmacy > card; the payment step's "Submit visit" is the final submission. Same as ECURA-245 Q1 / ECURA-269 Q1.

- **modify** TS-ELIG-050 (patient / 01 Website Flow) column H
  - old:
```
Note states nothing is charged now and the fee is charged only on approval; no charge occurs. Card capture location — OQ-s1-29.
```
  - new:
```
Note states nothing is charged now and the fee is charged only on approval; no charge occurs. The card is asked for later, after the questionnaire is accepted (photos > ID > home address > pharmacy > card).
```
- **modify** TS-PAY-062 (patient / 08 Payment Processing) column D
  - old:
```
The card is collected at the confirmed point in the journey, and at the same point for each visit type
```
  - new:
```
The card is collected after the questionnaire is accepted, as the last step before submission, for each visit type
```
- **modify** TS-PAY-062 (patient / 08 Payment Processing) column F
  - old:
```
1. Work through a new visit and note where the card step falls
2. Work through a work or school note visit and note where it falls
3. Compare both against the confirmed screen order
```
  - new:
```
1. Work through a new visit and note where the card step falls
2. Work through a work or school note visit and note where it falls
3. Select "Submit visit" on the payment step
```
- **modify** TS-PAY-062 (patient / 08 Payment Processing) column H
  - old:
```
The card is collected at the confirmed point for each visit type and never before screening passes (2026-11-02 removed a pre-submission payment option while the note flow still collects the card before the waiting screen — open, MOM 11-02 O3).
```
  - new:
```
On both visit types the order is photos (where required) > ID > home address > pharmacy > card, after the questionnaire is accepted; "Submit visit" on the payment step is the final submission and no card is asked for before screening passes.
```

### Q2. Is there an authorization hold at submission (Dev Spec PaymentIntent requires_capture) or just a saved card?

**Answer:** Saved card, no hold; the charge runs on approval. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary)

- covered already: patient TS-PAY-001 (updated under ECURA-477 Q3) — saved card, no hold; charge on approval

### Q4. What is the refill visit price ($49.99 Requirements Summary vs $39.99 Dev Spec and design)?

**Answer:** $39.99. Same as ECURA-168 Q2.

- **modify** TS-PAY-014 (patient / 08 Payment Processing) column D
  - old:
```
Approval of a refill visit charges the configured refill price
```
  - new:
```
Approval of a refill visit charges $39.99
```
- **modify** TS-PAY-014 (patient / 08 Payment Processing) column H
  - old:
```
Card charged once at the configured refill price ($49.99 vs $39.99 TBD — OQ-s6-05).
```
  - new:
```
Card charged once at $39.99, the same as a New Visit.
```
- **modify** TS-WEB-019 (patient / 01 Website Flow) column G
  - old:
```
Refill: $49.99 vs $39.99 conflict; note add-on price unknown (OQ-s1-05)
```
  - new:
```
Refill: $39.99; note add-on price still open (OQ-s1-05)
```

## ECURA-447

### Q1. Which other reasons qualify for a patient refund request?

**Answer:** Duplicate charge, unresolved prescription transmission failure, other error that stops delivery; Dr. Perez may add scenarios later. (Dr. Perez, Questions Sheet R5)

- **modify** TS-PAY-051 (patient / 08 Payment Processing) column D
  - old:
```
Refund reasons offered are duplicate visit and prescription/medication not received; dissatisfaction is not offered
```
  - new:
```
Refund reasons offered are duplicate charge, unresolved prescription transmission failure and other error that stops delivery; dissatisfaction is not offered
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column F
  - old:
```
1. Open Request refund
2. Read the reason list
3. Submit once with each offered reason (two visits)
```
  - new:
```
1. Open Request refund
2. Read the reason list
3. Submit once with each offered reason (three visits)
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column G
  - old:
```
Reasons: Duplicate visit; Prescription / medication not received at the pharmacy
```
  - new:
```
Reasons: Duplicate charge; Unresolved prescription transmission failure; Other error that stops delivery
```
- **modify** TS-PAY-051 (patient / 08 Payment Processing) column H
  - old:
```
Exactly the two reasons are offered (further reasons TBD — OQ-s6-16); no "dissatisfied with medication" option; each reason submits.
```
  - new:
```
Exactly the three reasons are offered; no "dissatisfied with medication" option; each reason submits.
```

## ECURA-448

### Q3. On which days do the review hours apply?

**Answer:** 7am–1am ET, 7 days a week. Same as ECURA-113 Q2.

- **modify** TS-PORTAL-006 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit submitted on an open day inside review hours (hours TBD — OQ-s5-02)
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit submitted at 10:00 ET inside review hours (7am–1am ET, 7 days a week)
```
- **modify** TS-PORTAL-009 (patient / 09 Visit Management) column E
  - old:
```
Review hours configured (values TBD — OQ-s5-02); clock control available
```
  - new:
```
Review hours 7am–1am ET, 7 days a week (7:00am inclusive, 1:00am exclusive); clock control available
```
- **modify** TS-PORTAL-009 (patient / 09 Visit Management) column F
  - old:
```
1. Submit visits at: open − 1 min, open, open + 1 min, close − 1 min, close, close + 1 min
2. Check the expected review time on each visit and confirmation screen
```
  - new:
```
1. Submit visits at 6:59am, 7:00am, 7:01am, 12:59am, 1:00am and 1:01am ET
2. Check the expected review time on each visit and confirmation screen
```
- **modify** TS-PORTAL-009 (patient / 09 Visit Management) column H
  - old:
```
Times inside review hours show "typically within 2 hours"; times outside show {review_eta}. Whether the exact close time is inside or outside is defined by the hours rule (OQ-s5-02)
```
  - new:
```
7:00am, 7:01am and 12:59am show "typically within 2 hours"; 6:59am, 1:00am and 1:01am show {review_eta}.
```
- **modify** TS-FUL-063 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
Review hours as confirmed (draft 7am–1am ET — OQ-s4-31)
```
  - new:
```
Review hours 7am–1am ET, 7 days a week (7:00 inclusive, 1:00 exclusive)
```
- **modify** TS-FUL-063 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
Inside hours → B1, outside → A2; the boundaries follow the confirmed hours.
```
  - new:
```
06:59 → A2; 07:00 → B1; 00:59 → B1; 01:00 → A2.
```
- **modify** TS-NOTIF-014 (patient / 10 Communication & Notifications) column E
  - old:
```
Review hours configured (times TBD — OQ-s6-26)
```
  - new:
```
Review hours 7am–1am ET, 7 days a week
```
- **modify** TS-NOTIF-017 (patient / 10 Communication & Notifications) column E
  - old:
```
Review hours start/end times known (TBD — OQ-s6-26)
```
  - new:
```
Review hours 7am–1am ET, 7 days a week (7:00am inclusive, 1:00am exclusive)
```
- **modify** TS-NOTIF-017 (patient / 10 Communication & Notifications) column H
  - old:
```
Each submission gets B1 or A2 per the boundary rule (inclusive/exclusive TBD).
```
  - new:
```
Each submission gets B1 inside the hours and A2 outside: 6:59am A2, 7:00am B1, 12:59am B1, 1:00am A2, 1:01am A2.
```
- **add** TS-PORTAL-124 (patient / 09 Visit Management) after TS-PORTAL-006
  - A: TS-PORTAL-124
  - B: Visit Status Tracking
  - C: Functional
  - D: A visit submitted on a Saturday or Sunday inside 7am–1am ET is treated as inside review hours
  - E: Clock set to a Saturday and then a Sunday at 11:00 ET
  - F: 1. Submit a visit on the Saturday ⏎ 2. Submit another on the Sunday ⏎ 3. Open each visit and the submission email
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit Saturday 2026-11-07 11:00 ET; UTI visit Sunday 2026-11-08 11:00 ET
  - H: Both visits show "typically within 2 hours" and receive the B1 email; neither is treated as outside hours because of the weekend.
  - I: P2
  - J: Automatable
  - N: M3

## ECURA-449

### Q2. Should only Personalized Notes whose CIF v7 rule is approved be shown?

**Answer:** No. CIF v7 rows are built as written until Dr. Perez approves them. Same as ECURA-275 Q2/Q3.

- covered already: patient TS-FUL-094 — Personalized Notes built as written in CIF v7

## ECURA-450

### Q1. Which visit-type labels are shown (design "New visit" vs Acute / Refill), and is Work/School Note a third type?

**Answer:** "New Visit", "Bridge Refill" and "Work or School Note". Same as ECURA-149 Q1.

- covered already: patient TS-PORTAL-038 — "New Visit", "Bridge Refill", "Work or School Note"

## ECURA-453

### Q1. What is the fallback when location access is denied, and the data source for urgent cares?

**Answer:** A maps/places API around the device location; if denied, ask for a ZIP; with no ZIP, show the recommendation without a list. Same as ECURA-150 Q2.

- covered already: patient TS-REF-028, TS-REF-029 — device location, ZIP fallback, no list without ZIP

### Q2. Which next-step levels are allowed (design adds Specialist; templates give urgent care, ER and primary care)?

**Answer:** ER, Urgent Care and PCP; no Specialist. (CIF v7 Legend, Referral urgency)

- covered already: patient TS-REF-014, TS-REF-050 — ER, Urgent Care, PCP; no Specialist appears in any patient scenario

### Q3. What reason text, if any, appears for physician declines and referrals (Requirements Summary "clinical reason" vs Questions Sheet R33 no disclosure)?

**Answer:** No trigger or criteria; only the physician's own note if she adds one. "The document must NOT disclose the specific red flag, questionnaire response, or exclusion criteria" (Dr. Perez, Questions Sheet R33)

- covered already: patient TS-REF-041, TS-REF-022, TS-REF-023 — no trigger disclosed; only the physician's own note

## ECURA-454

### Q1. Does the PDF replace the "referrals are pages, not files" rule (Requirements Summary)?

**Answer:** Yes. "there should also be downloadable as a PDF in the portal" (Dr. Perez, Questions Sheet R33, newer and higher)

- covered already: patient TS-REF-015, TS-REF-034 — PDF downloadable from the portal

## ECURA-455

### Q1. Which fields are reused and which are re-confirmed on a new visit?

**Answer:** Shown and confirmed: allergies, medications, medical conditions, height/weight; from the profile: DOB, sex at birth; asked fresh: pregnancy/breastfeeding. ID reused for 2 years (ECURA-228 Q3); preferred pharmacy and default card pre-selected. (CIF v7 engine rows)

- **modify** TS-PORTAL-069 (patient / 09 Visit Management) column D
  - old:
```
Information already on file, such as payment history, is not re-entered on a new visit
```
  - new:
```
A new visit reuses information already on file: medical history is shown for confirmation, profile data and ID are reused, and pregnancy is asked fresh
```
- **modify** TS-PORTAL-069 (patient / 09 Visit Management) column E
  - old:
```
Patient with a past paid visit
```
  - new:
```
Patient with a past paid visit 5 months ago, ID verified then, preferred pharmacy and a default card saved
```
- **modify** TS-PORTAL-069 (patient / 09 Visit Management) column F
  - old:
```
1. Start a new visit
2. Go through the steps
3. Check for prompts to re-enter on-file information
```
  - new:
```
1. Start a new visit
2. Go through the steps
3. Note which items are shown for confirmation, which are reused silently and which are asked fresh
```
- **modify** TS-PORTAL-069 (patient / 09 Visit Management) column H
  - old:
```
No re-entry of on-file information is required (exact reused fields pending OQ-s5-21)
```
  - new:
```
Allergies, medications, medical conditions and height/weight are shown for confirmation; DOB and sex at birth come from the profile; pregnancy/breastfeeding is asked fresh; the ID is reused (verified under 2 years ago); the preferred pharmacy and default card are pre-selected.
```

## ECURA-458

### Q2. Is "Cancel my visit" a button or a structured message topic, and is there a confirmation step?

**Answer:** A structured message topic, with a confirmation step. "Patient selects 'Cancel my visit' before a physician decision." (New Auto-Response Templates D2)

- **modify** TS-PORTAL-085 (patient / 09 Visit Management) column D
  - old:
```
"Cancel my visit" is available while no Physician decision has been made
```
  - new:
```
"Cancel my visit" is offered as a structured message topic, with a confirmation step, while no Physician decision has been made
```
- **modify** TS-PORTAL-085 (patient / 09 Visit Management) column E
  - old:
```
Cancellation enabled (OQ-s5-27); visits in Submitted and Under review
```
  - new:
```
Visits in Submitted and Under review
```
- **modify** TS-PORTAL-085 (patient / 09 Visit Management) column F
  - old:
```
1. Open each waiting visit
2. Look for "Cancel my visit"
```
  - new:
```
1. Open New message for each waiting visit
2. Look for the "Cancel my visit" topic
3. Choose it and read the next screen
```
- **modify** TS-PORTAL-085 (patient / 09 Visit Management) column H
  - old:
```
"Cancel my visit" is available on both (Clarification requested state pending OQ-s5-28)
```
  - new:
```
"Cancel my visit" is offered as a message topic on both; choosing it asks the patient to confirm before anything is cancelled, and there is no separate cancel button (Clarification requested state pending OQ-s5-28)
```
- **modify** TS-PORTAL-091 (patient / 09 Visit Management) column F
  - old:
```
1. Double-click "Cancel my visit"
```
  - new:
```
1. Choose the "Cancel my visit" message topic
2. Double-click Confirm
```

## ECURA-459

### Q1. When does the one-week window start?

**Answer:** Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29)

- **modify** TS-PORTAL-095 (patient / 09 Visit Management) column H
  - old:
```
New-message option disabled; disclaimer recommends in-person follow-up (window start pending OQ-s5-29)
```
  - new:
```
New-message option disabled; disclaimer recommends in-person follow-up (the window counted 7 days from approval)
```

## ECURA-460

### Q2. When is the note fee charged, and is it charged if the visit itself is not approved?

**Answer:** The combined total is shown when the note is added; the note part is charged only when the note is issued, the visit fee only on approval. Same as ECURA-330 Q3 / ECURA-305 Q2.

- covered already: patient TS-INTAKE-110, TS-INTAKE-178 — note part charged only when issued; visit fee only on approval

## ECURA-463

### Q2. Which rejection text wording is used?

**Answer:** "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." (Dev Spec §3.4; it already carries no details)

- **modify** TS-NOTIF-004 (patient / 10 Communication & Notifications) column H
  - old:
```
An SMS is sent with no condition/medication detail; exact wording TBD (OQ-s6-20).
```
  - new:
```
An SMS is sent reading exactly "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps."; it names no condition or medication.
```

## ECURA-464

### Q1. What amount does the approval email show for a refill visit?

**Answer:** $39.99. Same as ECURA-168 Q2.

- **modify** TS-NOTIF-018 (patient / 10 Communication & Notifications) column H
  - old:
```
B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. Refill / note add-on amounts TBD (OQ-s6-05).
```
  - new:
```
B2 email states "Your card has been charged $39.99 for this visit." and has {visit_link}. A Bridge Refill approval states $39.99 as well; the note add-on amount is still open (OQ-s6-05).
```

### Q3. May emails name the condition, medication and pharmacy (B-templates do; SRS says no)?

**Answer:** Yes, as Dr. Perez's templates do; the no-PHI rule applies to SMS. "Your physician has reviewed your visit for {condition_name}" (New Auto-Response Templates B4)

- **modify** TS-NOTIF-023 (patient / 10 Communication & Notifications) column D
  - old:
```
Health details and AVS attachment in emails
```
  - new:
```
Approval email may name the condition, medication and pharmacy, and carries the after-visit summary PDF
```
- **modify** TS-NOTIF-023 (patient / 10 Communication & Notifications) column H
  - old:
```
Content per decision TBD (OQ-s6-27 names in email; OQ-s6-28 AVS attached or portal link).
```
  - new:
```
The B2 email may name the condition, medication and pharmacy as Dr. Perez's templates do; the SMS for the same event names none of them. The after-visit summary PDF is attached to the email and also downloadable from the visit in the portal.
```

### Q4. Is the after-visit summary PDF attached to the email or linked in the portal only?

**Answer:** Attached to the approval notification and in the portal. "viewable and downloadable from the visit record and attached to the approval notification" (Requirements Summary)

- covered already: patient TS-NOTIF-023 (updated under Q3) — AVS attached and in the portal

## ECURA-465

### Q1. When a prescription is corrected after transmission, is the patient notified, and with what wording?

**Answer:** Yes. "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." Same as ECURA-411 Q4. (client prototype)

- **modify** TS-NOTIF-028 (patient / 10 Communication & Notifications) column H
  - old:
```
Portal shows the replacement; notification behaviour TBD (OQ-s6-29).
```
  - new:
```
Portal shows the replacement; the patient receives the SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."
```

## ECURA-466

### Q1. Where is SMS consent asked, and is it required to continue?

**Answer:** In notification preferences at account activation (editable in the profile), optional. A patient choosing SMS for 2FA must turn SMS consent on. Same as ECURA-268 Q3.

- **modify** TS-NOTIF-029 (patient / 10 Communication & Notifications) column H
  - old:
```
Text updates show off; no SMS sent. Where the question is asked and whether it is required TBD (OQ-s6-30).
```
  - new:
```
Text updates show off; no SMS sent. SMS consent is asked in notification preferences at account activation (editable later in the profile) and is optional (see TS-FUL-041, TS-AUTH-084).
```

## ECURA-467

### Q1. On which days do the 7am–1am ET review hours apply?

**Answer:** 7 days a week. Same as ECURA-113 Q2.

- covered already: provider TS-MSG-103 (updated under ECURA-425), patient new TS-PORTAL scenario under ECURA-448 — review hours 7 days a week

### Q3. The Dev Spec field `auto_resolved` is described as "handled without physician", which is prohibited wording; is it corrected?

**Answer:** Yes. Rename it (e.g. `intake_routed`) with the description "Answered by an intake-routed template; physician notified". "'System handled without physician'... PROHIBITED in all patient-facing communications and in all internal documentation" (Messaging Reference §5)

- covered already: patient TS-MSG-047, provider TS-MSG-049 — internal field rename has no patient-facing step; prohibited wording already tested

## ECURA-470

### Q2. Which other answers are pre-filled?

**Answer:** Allergies, medications, medical conditions, height/weight (confirmed), DOB and sex at birth (from profile); pregnancy never. (CIF v7 engine rows)

- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column H
  - old:
```
Shorter questionnaire; allergies and medications pre-filled for confirmation (content not yet designed — OQ-s3-35).
```
  - new:
```
Shorter questionnaire; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.
```

### Q3. Does changing a pre-filled answer re-run the flag rules?

**Answer:** Yes. "shared interaction rules re-run on the confirmed list"; "BMI and weight-based rules re-run on the confirmed weight" (CIF v7)

- **add** TS-RET-023 (patient / 04 Condition & Assessment) after TS-RET-016
  - A: TS-RET-023
  - B: Recurrence & return visits
  - C: Functional
  - D: Changing a pre-filled medication or weight on the follow-up questionnaire re-runs the interaction and weight-based rules on the confirmed values
  - E: Prior UTI visit 2 months ago with no flags; follow-up questionnaire open
  - F: 1. Add a medication that the UTI CIF flags for interaction to the pre-filled list ⏎ 2. Change the pre-filled weight to a value that crosses a weight-based rule ⏎ 3. Submit
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; UTI follow-up with a medication from the UTI CIF interaction list; second follow-up for a condition with a CIF weight/BMI rule
  - H: The interaction rule and the weight/BMI rule fire on the confirmed list and weight exactly as on a full intake; the flag or outcome they set reaches the visit, and the profile is updated after submission.
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-471

### Q3. Is the resubmitted visit charged the full fee or treated as a free continuation?

**Answer:** Full fee, charged only on approval. "Flat, charged on approval only... no discounted return-visit pricing." (Requirements Summary)

- **modify** TS-RET-014 (patient / 04 Condition & Assessment) column H
  - old:
```
New visit starts for the same condition (entry point and linking to the declined visit TBD — OQ-s3-34).
```
  - new:
```
New visit starts for the same condition and is charged the full $39.99, only on approval (entry point and linking to the declined visit TBD — OQ-s3-34).
```

## ECURA-482

### Q1. What are the labels for scores 1 and 2?

**Answer:** "Several days (1)" and "More than half the days (2)". (CIF v7 PHQ-2/GAD-2 rows)

- **modify** TS-INTAKE-169 (patient / 04 Condition & Assessment) column H
  - old:
```
GAD-2 (2 questions, last 2 weeks, 0–3 each) appears below the anxiety question; PHQ-2 appears below the depression question; both disappear when the answers are cleared.
```
  - new:
```
GAD-2 (2 questions, last 2 weeks, 0–3 each, with 1 labelled "Several days" and 2 "More than half the days") appears below the anxiety question; PHQ-2 appears below the depression question with the same labels; both disappear when the answers are cleared.
```

### Q3. What is the referral urgency for a positive screen?

**Answer:** PCP, with 988 if thoughts of self-harm. (CIF v7 PHQ-2/GAD-2 rows, Referral urgency)

- **modify** TS-INTAKE-170 (patient / 04 Condition & Assessment) column D
  - old:
```
Screen total of 3 or more rejects with the 988 line; 2 or less continues; the patient never sees the score
```
  - new:
```
Screen total of 3 or more refers to primary care (PCP), with the 988 line only for thoughts of self-harm; 2 or less continues; the patient never sees the score
```
- **modify** TS-INTAKE-170 (patient / 04 Condition & Assessment) column H
  - old:
```
Total 2 → visit continues; total 3 or 6 → rejected with the anxiety (or depression) message and the 988 line; no score or positive/negative label is shown to the patient at any point.
```
  - new:
```
Total 2 → visit continues; total 3 or 6 → In-Person Care Recommendation at PCP level with the anxiety (or depression) message; the 988 line is added only when the patient reports thoughts of self-harm; no score or positive/negative label is shown to the patient at any point.
```
