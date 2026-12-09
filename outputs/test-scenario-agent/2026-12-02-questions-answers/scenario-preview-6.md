# Scenario changes from agreed answers — batch 6 preview (2026-12-03)

**Totals:** 229 cell modifies across 95 scenarios, 17 adds, 14 covered notes, 7 open answers (no change). Provider book: 208 modifies / 16 adds; patient book: 21 modifies / 1 adds.

Scope: the 44 stories in `outputs/user-stories-agent/2026-12-01-questions-triage/sprint2/pending2-work.json` (newly approved answers). Answers marked open get no change and are listed as open. Answers already reflected in the live text are listed as covered. Old text is the live text from `live-snapshot.json` (refreshed 2026-12-03). Applier: `apply-live.js` (dry run only; nothing written).

## ECURA-116 — As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic.

### Q1. Which patient contact fields may Staff edit: mobile, email and home address?

**Answer:** Mobile, home address and preferred pharmacy. Email, name, DOB and sex at birth are read-only for Staff (the invitation/activation goes to the email; identity changes only through Ecura support with ID verification).

- **modify** TS-SET-018 (provider / 09 Settings) column D
  - old:
```
Verify that Staff can edit a patient's contact details and the saved changes show on the patient record
```
  - new:
```
Verify that Staff can edit a patient's mobile number and home address, the saved changes show on the patient record and the patient is emailed about the change
```
- **modify** TS-SET-018 (provider / 09 Settings) column F
  - old:
```
1. Open the patient record
2. Change the mobile number and save
3. Refresh and read it back
```
  - new:
```
1. Open the patient record as Staff
2. Change the mobile number and the home address and save
3. Refresh and read both back
4. Open the patient mailbox
```
- **modify** TS-SET-018 (provider / 09 Settings) column G
  - old:
```
Patient: Theo Hartman; mobile (216) 555-0131 → (216) 555-0188
```
  - new:
```
Patient: Theo Hartman, theo.hartman@example.com; mobile (216) 555-0131 → (216) 555-0188; home address 410 Euclid Ave, Cleveland, OH 44114 → 92 Lorain Rd, Cleveland, OH 44102
```
- **modify** TS-SET-018 (provider / 09 Settings) column H
  - old:
```
1. The contact detail is saved
2. The patient record shows the new value after a refresh
```
  - new:
```
1. Both changes are saved
2. The patient record shows the new values after a refresh
3. The patient receives the email "Your contact details were updated by Ecura Health. If you did not ask for this, contact support."
```
- **add** TS-SET-094 (provider / 09 Settings) after TS-SET-018
  - A: TS-SET-094
  - B: Patient Details
  - C: Security
  - D: Verify that Staff cannot change a patient's email, name, date of birth or sex at birth, on screen or by direct request
  - E: Staff signed in; patient record exists
  - F: 1. Open the patient record as Staff ⏎ 2. Try to edit the email, name, date of birth and sex at birth ⏎ 3. Send save requests for the email and the date of birth directly with the Staff session ⏎ 4. Read the record and the email the patient signs in with
  - G: Role: Staff (project-context Test Credentials) ⏎ Patient: Theo Hartman, theo.hartman@example.com, DOB 1987-06-02, sex at birth Male; attempted email theo.h.new@example.com
  - H: 1. Email, name, date of birth and sex at birth are shown read-only to Staff ⏎ 2. Both direct requests are refused by the server ⏎ 3. The record and the sign-in email are unchanged; identity changes go only through Ecura support with ID verification
  - I: P1
  - J: Automatable
  - N: M1

### Q2. If Staff change a patient's email, does it also change the email the patient signs in with?

**Answer:** Not applicable: Staff cannot change the email.

- covered already: provider new TS-SET scenario under Q1 — Staff cannot change the email, so the sign-in email never changes through Staff

### Q3. Is the patient told when Staff change their contact details?

**Answer:** Yes. When Staff change contact details, an email goes to the patient: "Your contact details were updated by Ecura Health. If you did not ask for this, contact support."

- covered already: provider TS-SET-018 (updated under Q1) — contact-details email checked in step 4

### Q4. Do Staff pick the pharmacy from the same ScriptSure-registered pharmacy list the patient sees?

**Answer:** Yes. Same ScriptSure pharmacy directory and search as the patient (10 miles, nearest first, any ZIP can be typed; same as ECURA-238).

- **modify** TS-SET-053 (provider / 09 Settings) column F
  - old:
```
1. Open the visit as Staff
2. Change the pharmacy
3. Save and read the visit back
```
  - new:
```
1. Open the visit as Staff
2. Select Change pharmacy and read the search results
3. Type another ZIP and search again
4. Choose a pharmacy, save and read the visit back
```
- **modify** TS-SET-053 (provider / 09 Settings) column G
  - old:
```
Patient: Theo Hartman; Riverside Pharmacy → Lakeview Pharmacy (Cleveland OH)
```
  - new:
```
Patient: Theo Hartman, home ZIP 44114; Riverside Pharmacy → Lakeview Pharmacy (Cleveland OH); second search ZIP 44102
```
- **modify** TS-SET-053 (provider / 09 Settings) column H
  - old:
```
1. The new pharmacy is saved on the visit
2. The prescription, when sent, goes to the new pharmacy
```
  - new:
```
1. The search uses the same ScriptSure pharmacy directory as the patient: pharmacies within 10 miles, nearest first, and any typed ZIP can be searched
2. The new pharmacy is saved on the visit
3. The prescription, when sent, goes to the new pharmacy
```

## ECURA-341 — As a Provider, I should be able to see all pending cases ordered oldest first by submission time, with the visit type (acute, refill or note) shown on each case, so that I review cases in order and know which flow each one followed.

### Q1. Should flagged visits be pinned to the top of the oldest-first queue by default (Dev Spec "urgent flags surfaced to the top") or appear only by submission time (Requirements Summary)?

**Answer:** Oldest first by submission time, no pinning; flagged visits are highlighted and the queue can be sorted by Flags. (Requirements Summary outranks Dev Spec)

- **modify** TS-QUE-001 (provider / 02 Patient Queue Management) column G
  - old:
```
Queue: at least four pending visits submitted at different times
```
  - new:
```
Queue: at least four pending visits submitted at different times; the newest one has a yellow flag
```
- **modify** TS-QUE-001 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Every pending case is listed
2. The oldest submission appears first
3. A newly submitted visit joins the bottom of the list
4. No case is skipped or hidden
```
  - new:
```
1. Every pending case is listed
2. The oldest submission appears first
3. A newly submitted visit joins the bottom of the list
4. No case is skipped or hidden
5. The yellow-flagged visit keeps its submission-time position, highlighted, and is not pinned to the top; it moves only when the queue is sorted by Flags
```

### Q2. When an acute or refill visit has a work/school note added, does the queue row show a note indicator as well as the visit type?

**Answer:** Yes. The row shows the visit type plus a "+ Note" chip.

- **modify** TS-QUE-002 (provider / 02 Patient Queue Management) column E
  - old:
```
One visit of each type pending
```
  - new:
```
One visit of each type pending, plus an acute visit with an added work note
```
- **modify** TS-QUE-002 (provider / 02 Patient Queue Management) column G
  - old:
```
Visits: sinusitis (acute), lisinopril refill, standalone work note
```
  - new:
```
Visits: sinusitis (acute), lisinopril refill, standalone work note, UTI (acute) with an added work note
```
- **modify** TS-QUE-002 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Rows show Acute, Refill and Work note
2. The standalone work-note visit shows Work note
3. Note indicator on acute/refill visits TBD (OQ-w1-13)
```
  - new:
```
1. Rows show Acute, Refill and Work note
2. The standalone work-note visit shows Work note
3. The UTI visit shows Acute with a "+ Note" chip; visits without an added note show no chip
```

### Q3. Are queue filters required (Dev Spec: status, condition category, urgency), given the design has sort and search only?

**Answer:** Yes, two filters: condition category and flag (yellow / none); status is covered by the tabs.

- **add** TS-QUE-065 (provider / 02 Patient Queue Management) after TS-QUE-030
  - A: TS-QUE-065
  - B: Pending Queue
  - C: Functional
  - D: Verify that the queue can be filtered by condition category and by flag (Yellow / None), and that there is no status filter
  - E: Pending visits in two condition categories, some yellow-flagged
  - F: 1. Open Pending review ⏎ 2. Filter by the condition category of UTI ⏎ 3. Filter by flag Yellow, then None ⏎ 4. Combine both filters, then clear them ⏎ 5. Look for a status filter
  - G: Pending: Nora Whitfield, UTI (yellow flag); Owen Castillo, UTI (no flag); Grace Huang, acne (yellow flag); Marcus Bell, sinusitis (no flag); UTI and acne in different condition categories
  - H: 1. The category filter shows only visits of that category ⏎ 2. Yellow shows only yellow-flagged visits; None shows only unflagged visits ⏎ 3. Combined filters narrow together; clearing restores the full list oldest first ⏎ 4. No status filter is offered; status is covered by the tabs
  - I: P2
  - J: Automatable
  - N: M2

## ECURA-344 — As a Provider or Staff, I should be able to view a list of all patients, search for any patient by name, date of birth, email or phone, and open a patient's case, so that I can open records outside the active queue.

### Q1. What partial-match rules apply to patient search, and which date-of-birth format is accepted?

**Answer:** Name, email and phone match any part, case-insensitive (phone ignores spaces and dashes); date of birth must be a full date in MM/DD/YYYY.

- **modify** TS-QUE-006 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Open the patients list
2. Search by the patient's last name
3. Search by their date of birth
4. Search by their email
5. Search by their phone number
```
  - new:
```
1. Open the patients list
2. Search by part of the last name typed in lower case
3. Search by the full date of birth in MM/DD/YYYY
4. Search by part of the email
5. Search by the phone typed with spaces and dashes
6. Search by a partial date of birth and by the date in another format
```
- **modify** TS-QUE-006 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Each of the four searches finds the patient
2. The right patient is returned every time
3. A partial name also matches
```
  - new:
```
1. Name, email and phone match on any part, case-insensitive: "ragh", "raghavan01@yop" and "415-555 0101" each find the patient
2. The full date of birth 03/14/1990 finds the patient
3. A partial date of birth (03/14) or another format (1990-03-14) does not match; date of birth must be a full MM/DD/YYYY date
4. The right patient is returned every time
```

### Q2. With no separate patient page in the design, how does the user open an earlier visit?

**Answer:** From the Visit History tab: each row opens that visit's case read-only.

- **modify** TS-QUE-008 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Open Patients
2. Select the patient
```
  - new:
```
1. Open Patients
2. Select the patient
3. Open the Visit History tab and select the 2026-09-02 visit
```
- **modify** TS-QUE-008 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The 2026-10-20 case opens
2. Opening an earlier visit is TBD (OQ-w1-16)
```
  - new:
```
1. The 2026-10-20 case opens
2. Selecting the 2026-09-02 row in Visit History opens that visit's case read-only, with no decision or edit action
```

## ECURA-348 — As a Provider, I should be able to view the queue in tabs for pending review, awaiting clarification, referred, declined and completed visits and refund requests, so that I can work each type of case efficiently.

### Q1. Which tab lists visits closed as "Closed – No Patient Response"?

**Answer:** The Completed tab, which lists every closed visit with its outcome label (e.g. "Closed – No Patient Response").

- **modify** TS-QUE-037 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Pending review → Completed on approval
2. Pending review → Declined on decline; → Referral issued on referral
3. Pending review → Awaiting clarification on request; an answered request shows "Clarification received"
4. Awaiting clarification → closed "Closed – No Patient Response" on expiry (tab TBD — OQ-w1-19)
```
  - new:
```
1. Pending review → Completed on approval
2. Pending review → Declined on decline; → Referral issued on referral
3. Pending review → Awaiting clarification on request; an answered request shows "Clarification received"
4. Awaiting clarification → closed "Closed – No Patient Response" on expiry, listed in the Completed tab with that outcome label
```

### Q3. Should the refund filters be Requested, Refunded and Declined (call) or Requested, Refunded and All (design)?

**Answer:** Requested, Refunded, Declined and All.

- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Open the Refunds tab
2. Read the row
```
  - new:
```
1. Open the Refunds tab
2. Read the row
3. Select each filter in turn
```
- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column G
  - old:
```
Refund request: Owen Castillo, $39.99, reason "Duplicate charge"
```
  - new:
```
Refund requests: Owen Castillo, $39.99, reason "Duplicate charge" (requested); Nora Whitfield, $39.99 (refunded); Marcus Bell, $39.99 (declined)
```
- **modify** TS-QUE-018 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The row shows every listed field
2. The Super Admin sees the tab and can approve or decline; Staff can view refund requests but not decide them; a Physician who is not Super Admin has no Refunds tab (filter set TBD — OQ-w1-21)
```
  - new:
```
1. The row shows every listed field
2. The Super Admin sees the tab and can approve or decline; Staff can view refund requests but not decide them; a Physician who is not Super Admin has no Refunds tab
3. The filters are Requested, Refunded, Declined and All; each shows only requests in that state and All shows every request
```

### Q4. Which tab lists escalated or follow-up-flagged visits, given Escalate does not resolve the visit?

**Answer:** No Escalate action at launch (routing to a covering physician is deferred with multi-physician routing). A "Follow up" flag shows as a chip on the visit in whichever tab it sits.

- **modify** TS-VIS-099 (provider / 05 Visit Actions) column B
  - old:
```
Escalate / Flag
```
  - new:
```
Follow-up Flag
```
- **modify** TS-VIS-099 (provider / 05 Visit Actions) column D
  - old:
```
Verify that Escalate / Flag needs at least one reason, records the escalation with its internal notes, and does not decide or charge the visit
```
  - new:
```
Verify that there is no Escalate action at launch and that a "Follow up" flag shows as a chip on the visit in whichever tab it sits, without deciding or charging it
```
- **modify** TS-VIS-099 (provider / 05 Visit Actions) column F
  - old:
```
1. Select Escalate / Flag
2. Try to confirm with no reason selected
3. Select "Flag for quality review", add an internal note and confirm
4. Read the case decision panel, the queue tabs and the payment state
```
  - new:
```
1. Read the decision actions on the case
2. Set the Follow up flag on the visit
3. Read the visit row in Pending review
4. Reject the visit and read its row in Declined
5. Check the payment state
```
- **modify** TS-VIS-099 (provider / 05 Visit Actions) column G
  - old:
```
Visit: Urinary tract infection (UTI), first visit; note "Recheck photos with the covering physician"
```
  - new:
```
Visit: Urinary tract infection (UTI), first visit
```
- **modify** TS-VIS-099 (provider / 05 Visit Actions) column H
  - old:
```
1. Confirm escalation stays disabled until at least one reason is selected
2. After confirming, "Escalated and flagged." is shown
3. The visit is not approved, rejected or referred, and nothing is charged or sent
4. The reason and internal note are kept on the visit record and are not shown to the patient
5. Which tab lists escalated visits, and whether escalation saves the chart note without locking it, is TBD (OQ-VA-08)
```
  - new:
```
1. No Escalate action is offered (routing to a covering physician is deferred with multi-physician routing)
2. The visit shows a "Follow up" chip in Pending review
3. Setting the flag does not approve, reject, refer or charge the visit
4. After the rejection the chip still shows on the visit in Declined
```
- **modify** TS-VIS-015 (provider / 05 Visit Actions) column G
  - old:
```
Buttons: Approve & Prescribe, Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag, Reject Visit
```
  - new:
```
Buttons: Approve & Prescribe, Edit Rx, Request Clarification, Refer — In-Person, Reject Visit (no Escalate action at launch)
```
- **modify** TS-AUD-002 (provider / 15 Audit Logs) column D
  - old:
```
Verify that every clinical decision type is recorded: approve, reject, refer, request clarification, escalate and chart signed
```
  - new:
```
Verify that every clinical decision type is recorded: approve, reject, refer, request clarification and chart signed
```
- **modify** TS-AUD-002 (provider / 15 Audit Logs) column F
  - old:
```
1. Approve one visit, reject one, refer one, request clarification on one, escalate one, sign a chart
2. Open the audit log filtered to Case actions
3. Find each entry
```
  - new:
```
1. Approve one visit, reject one, refer one, request clarification on one, sign a chart
2. Open the audit log filtered to Case actions
3. Find each entry
```
- **modify** TS-AUD-002 (provider / 15 Audit Logs) column G
  - old:
```
Six pending visits (synthetic patients)
```
  - new:
```
Five pending visits (synthetic patients)
```

## ECURA-351 — As a Provider, I should be able to see the current status of each visit, so that I can pick up the cases that need my action next.

### Q1. What is the final visit status list and labels (Requirements Summary, Dev Spec, Questions Sheet and design all differ)?

**Answer:** Pending review, Awaiting clarification, Payment failed, Approved, Declined, Referred, Closed – No Patient Response, Expired. "In review" and "Escalated" are not used (only needed with several physicians, deferred).

- **modify** TS-QUE-019 (provider / 02 Patient Queue Management) column H
  - old:
```
1. All three places show the same status
2. After the request all three show "Clarification requested" without reload
3. Final status list TBD (OQ-w1-22)
```
  - new:
```
1. All three places show the same status
2. After the request all three show "Clarification requested" without reload
3. Statuses used are Pending review, Awaiting clarification, Payment failed, Approved, Declined, Referred, Closed – No Patient Response and Expired; "In review" and "Escalated" never appear
```

## ECURA-353 — As a Provider, I should see a confirmation of what the system did after each decision and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place.

### Q1. What are the exact messages when a decision partly fails (payment or transmission)?

**Answer:** Payment failed: "Payment failed. The prescription was not sent. The patient has been asked to update their card." Transmission failed: "The prescription could not be sent to the pharmacy. It will be retried once automatically."

- **modify** TS-QUE-024 (provider / 02 Patient Queue Management) column H
  - old:
```
1. The confirmation states the prescription was not sent
2. No prescription is transmitted
3. The patient is alerted to update their payment method
4. Exact failure text TBD (OQ-w1-24)
```
  - new:
```
1. The confirmation reads "Payment failed. The prescription was not sent. The patient has been asked to update their card."
2. No prescription is transmitted
3. The patient is alerted to update their payment method
```
- **modify** TS-VIS-004 (provider / 05 Visit Actions) column H
  - old:
```
1. The result says the payment failed and the prescription was not sent
2. The case shows a payment-failed state (design: "Payment failed · Waiting for approval")
```
  - new:
```
1. The result reads "Payment failed. The prescription was not sent. The patient has been asked to update their card."
2. The visit stays in Pending review with a "Payment failed" badge
```
- covered already: provider TS-ERX-016 (updated under ECURA-409 Q1) — transmission-failure message as re-approved: "…Resend it, change the pharmacy or cancel."

### Q3. Which visit is "next" after a decision: the next oldest in Pending review or the next row in the current sort?

**Answer:** The next row in the user's current tab and sort (by default, the next oldest pending visit).

- **modify** TS-QUE-022 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Decide the first visit
2. Choose Next case
3. Decide it and choose Back to queue
```
  - new:
```
1. Decide the first visit
2. Choose Next case
3. Decide it and choose Back to queue
4. Sort Pending review by Flags, decide a visit and choose Next case
```
- **modify** TS-QUE-022 (provider / 02 Patient Queue Management) column G
  - old:
```
2 pending visits
```
  - new:
```
3 pending visits submitted at different times, one yellow-flagged
```
- **modify** TS-QUE-022 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Next case opens another visit without showing the queue
2. Back to queue returns to the Visit queue
3. Which visit is "next" TBD (OQ-w1-25)
```
  - new:
```
1. Next case opens another visit without showing the queue
2. Back to queue returns to the Visit queue
3. Next case opens the next row in the current tab and sort: by default the next oldest pending visit; sorted by Flags, the next row in that order
```

## ECURA-357 — As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who and where the patient is before I decide.

### Q1. Is time in queue shown in the case header, given the latest design has neither time in queue nor pharmacy there?

**Answer:** No. Time in queue stays in the queue row (Dev Spec queue fields); the case header shows the submission date and time.

- **modify** TS-CHT-033 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Header shows "Emergency reported" with 09:15
2. Time in queue display TBD (OQ-w1-27)
```
  - new:
```
1. Header shows "Emergency reported" with 09:15
2. The header shows the submission date and time; time in queue is not shown in the header (it stays on the queue row)
```

## ECURA-360 — As a Provider or Staff, I should be able to see a patient's facesheet with their overview, visits, prescriptions, messages and payments, so that I have the patient's context in one place.

### Q1. With no separate facesheet page, where is the facesheet?

**Answer:** The Visit History tab, opened from the Patients list, is the facesheet: overview, visits, prescriptions, messages and payments.

- **modify** TS-CHT-004 (provider / 03 Patient Chart Review) column F
  - old:
```
1. Open the patient's facesheet (location TBD — OQ-w1-28)
2. Read the overview
```
  - new:
```
1. Open Patients and select the patient
2. Open the Visit History tab (the facesheet)
3. Read the overview
```

### Q2. Are per-patient payments shown on the facesheet, and to which roles?

**Answer:** Payment status per visit is shown to all roles; amounts, receipts and refunds only to the Super Admin and Staff.

- **modify** TS-CHT-005 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Both visits are listed
2. Amoxicillin is listed as prescribed via Ecura
3. Each message shows date, type, subject and resolution
4. Payments view TBD (OQ-w1-29)
```
  - new:
```
1. Both visits are listed
2. Amoxicillin is listed as prescribed via Ecura
3. Each message shows date, type, subject and resolution
4. Each visit shows its payment status; signed in as the Super Admin, the amounts, receipts and refunds are also shown
```
- **add** TS-CHT-060 (provider / 03 Patient Chart Review) after TS-CHT-005
  - A: TS-CHT-060
  - B: Facesheet
  - C: Security
  - D: Verify that on the facesheet a Physician who is not Super Admin sees each visit's payment status but no amounts, receipts or refunds, while Staff see them
  - E: Patient with a charged visit and a refunded visit; Physician (not Super Admin) and Staff accounts
  - F: 1. As the Physician, open the patient's Visit History tab and read the payments ⏎ 2. Request the payment details directly with the Physician session ⏎ 3. Repeat step 1 as Staff
  - G: Role: Physician (project-context Test Credentials) ⏎ Role: Staff (project-context Test Credentials) ⏎ Owen Castillo: sinusitis 2026-09-02 charged $39.99; acne 2026-10-20 charged $39.99 and refunded
  - H: 1. The Physician sees each visit's payment status with no amount, receipt or refund detail ⏎ 2. The direct request returns no amounts to the Physician ⏎ 3. Staff see the status, the $39.99 amounts, the receipts and the refund
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-369 — As a Provider, I should be able to see the patient's previous Ecura visits, so that I keep continuity of care.

### Q2. Can the user open a previous visit's full case from the list?

**Answer:** Yes. Each row opens that visit read-only.

- **modify** TS-CHT-012 (provider / 03 Patient Chart Review) column F
  - old:
```
1. Open the Visit History tab
2. Read the count and each visit
```
  - new:
```
1. Open the Visit History tab
2. Read the count and each visit
3. Select an earlier visit
```
- **modify** TS-CHT-012 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Total count shows 3
2. Each visit shows date, condition, prescription issued, outcome and notes
3. The open visit is marked "Current visit"
```
  - new:
```
1. Total count shows 3
2. Each visit shows date, condition, prescription issued, outcome and notes
3. The open visit is marked "Current visit"
4. Selecting an earlier visit opens that visit read-only, with no decision or edit action
```

## ECURA-375 — As a Provider, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart.

### Q1. Where are refill proof-of-use label photos shown on the case?

**Answer:** In the Photos tab, in a "Refill proof" group above clinical photos.

- **modify** TS-CHT-018 (provider / 03 Patient Chart Review) column H
  - old:
```
1. All 3 clinical photos show with their labels
2. The ID document and selfie are shown
3. Label-photo placement for refills TBD (OQ-w1-33)
```
  - new:
```
1. All 3 clinical photos show with their labels
2. The ID document and selfie are shown
```
- **add** TS-CHT-061 (provider / 03 Patient Chart Review) after TS-CHT-018
  - A: TS-CHT-061
  - B: Uploaded Files
  - C: Functional
  - D: Verify that refill proof-of-use label photos show in the Photos tab in a "Refill proof" group above the clinical photos
  - E: A refill visit with a bottle label photo and a clinical photo
  - F: 1. Open the refill case ⏎ 2. Open the Photos tab ⏎ 3. Read the groups and their order ⏎ 4. Zoom the label photo
  - G: Patient: Marcus Bell, lisinopril 10 mg refill; one bottle label photo and one clinical photo
  - H: 1. The label photo is in a group titled "Refill proof" ⏎ 2. The group sits above the clinical photos ⏎ 3. The label text can be read at full zoom
  - I: P2
  - J: Automatable
  - N: M2

### Q2. Are non-image documents (for example PDF) accepted, and how do they open?

**Answer:** No. Phase 1 accepts images only (JPG, PNG, HEIC, max 10 MB); "documents" means ID images.

- **modify** TS-IDV-007 (patient / 02 Account & Identity) column D
  - old:
```
ID upload accepts a driver's licence, state ID or passport as JPG, PNG, PDF or HEIC and enforces the 10 MB size boundary
```
  - new:
```
ID upload accepts a driver's licence, state ID or passport as JPG, PNG or HEIC, refuses PDF, and enforces the 10 MB size boundary
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column F
  - old:
```
1. Upload a driver's licence JPG, a state ID PNG, a passport PDF and a HEIC phone photo
2. Upload images of 9.9 MB, 10.0 MB and 10.1 MB
```
  - new:
```
1. Upload a driver's licence JPG, a state ID PNG and a HEIC phone photo of a passport
2. Try a passport PDF
3. Upload images of 9.9 MB, 10.0 MB and 10.1 MB
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column G
  - old:
```
Synthetic driver's licence (JPG), state ID (PNG), passport photo page (PDF), phone photo (HEIC); images of the listed sizes
```
  - new:
```
Synthetic driver's licence (JPG), state ID (PNG), passport photo page (HEIC phone photo and PDF); images of the listed sizes
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column H
  - old:
```
JPG, PNG, PDF and HEIC are accepted for each ID type; 9.9 and 10.0 MB accepted; 10.1 MB refused.
```
  - new:
```
JPG, PNG and HEIC are accepted for each ID type; the PDF is refused (Phase 1 accepts images only); 9.9 and 10.0 MB accepted; 10.1 MB refused.
```
- **modify** TS-IDV-020 (patient / 02 Account & Identity) column H
  - old:
```
Each unsupported file is refused and the allowed types (JPG, PNG, PDF, HEIC) are named on screen. Only the supported file is accepted, so nothing unreadable reaches the Physician in place of an ID.
```
  - new:
```
Each unsupported file, including the PDF, is refused and the allowed types (JPG, PNG, HEIC) are named on screen. Only the supported file is accepted, so nothing unreadable reaches the Physician in place of an ID.
```

## ECURA-378 — As a Provider, I should be able to see a Physician Brief at the top of case review showing the patient-reported condition, the treatment selected by patient, what the rules cannot assess and a link to each source answer, so that I can decide safely.

### Q1. Should the Physician Brief show on all cases or only on zero-flag cases?

**Answer:** On all cases.

- **modify** TS-CHT-022 (provider / 03 Patient Chart Review) column E
  - old:
```
A provider has a submitted visit to review
```
  - new:
```
Two pending visits: one with no flags and one with a yellow flag
```
- **modify** TS-CHT-022 (provider / 03 Patient Chart Review) column F
  - old:
```
1. Open a pending case
2. Note what appears at the top
3. Read the Physician Brief
```
  - new:
```
1. Open each pending case
2. Note what appears at the top
3. Switch through every tab of the case
```
- **modify** TS-CHT-022 (provider / 03 Patient Chart Review) column G
  - old:
```
Visit: pending
```
  - new:
```
Visits: Nora Whitfield, UTI, no flags; Owen Castillo, acne, one yellow flag
```
- **modify** TS-CHT-022 (provider / 03 Patient Chart Review) column H
  - old:
```
1. The Physician Brief is shown at the top of the case
2. It appears before the full answers
3. It is clearly labelled
```
  - new:
```
1. The Physician Brief is shown on both cases, with and without flags
2. It is pinned above all tabs and stays visible on every tab of the case
3. It is clearly labelled
```

### Q2. Should the Physician Brief be pinned above all tabs or sit inside the Intake tab?

**Answer:** Pinned above all tabs.

- covered already: provider TS-CHT-022 (updated under Q1) — brief pinned above all tabs

### Q3. Who writes the "Rules cannot assess" content for each condition, and where is it configured?

**Answer:** The Super Admin, per condition in the condition editor (draft and publish), pre-filled with standard text: recurrence patterns, clinical gestalt, anything the structured intake cannot capture.

- **modify** TS-CHT-044 (provider / 03 Patient Chart Review) column H
  - old:
```
1. A "Rules cannot assess" row is shown with its items (content source TBD — OQ-w1-36)
```
  - new:
```
1. A "Rules cannot assess" row is shown with the text published for the condition in the condition editor
```
- **add** TS-CAT-089 (provider / 11 Condition Catalogue) after TS-CAT-009
  - A: TS-CAT-089
  - B: Condition Editor
  - C: Functional
  - D: Verify that the Super Admin edits a condition's "Rules cannot assess" text in the condition editor, pre-filled with the standard text, and the published text shows on the Physician Brief
  - E: Super Admin signed in; Sinusitis condition published
  - F: 1. Open the Sinusitis condition editor and read the "Rules cannot assess" field ⏎ 2. Add a line and save as draft ⏎ 3. As the Physician, open a new sinusitis case and read the brief ⏎ 4. Publish the condition and open another new sinusitis case
  - G: Role: Super Admin (project-context Test Credentials) ⏎ Added line: "Duration of nasal congestion beyond 10 days"
  - H: 1. The field is pre-filled with the standard text: recurrence patterns, clinical gestalt, anything the structured intake cannot capture ⏎ 2. The draft line is not shown on the brief ⏎ 3. After publishing, the brief shows the published text including the added line
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-379 — As a Provider, I should be able to see which consents the patient has given and when, including whether they agreed to text messages, so that I can confirm the visit is properly consented before I prescribe.

### Q1. What is the final list of consents, pending the client's legal forms?

**Answer:** Open: same as ECURA-143 Q1. Waiting on Dr. Perez for the final consent list with the legal texts.

- open — no scenario change

### Q2. Is approval blocked when a required consent is missing?

**Answer:** Yes. Approve is disabled with "Required consent missing: [name]". In practice a visit cannot be submitted without all required consents.

- **add** TS-CHT-062 (provider / 03 Patient Chart Review) after TS-CHT-027
  - A: TS-CHT-062
  - B: Consents
  - C: Functional
  - D: Verify that Approve is disabled with "Required consent missing: [name]" on a visit that lacks a required consent
  - E: A pending visit seeded without one required consent (a patient cannot normally submit without all required consents)
  - F: 1. Open the case and tick the acknowledgment ⏎ 2. Read the Approve button and the message ⏎ 3. Send an approve request directly
  - G: Visit: Caleb Ferris, DOB 1985-01-30, sinusitis; Telemedicine consent missing (seeded)
  - H: 1. Approve is disabled with "Required consent missing: Telemedicine consent" ⏎ 2. The direct approve request is refused; no charge or prescription results
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-380 — As a Provider, I should be able to approve a visit and send its prescription in one action, so that straightforward cases close quickly.

### Q2. What is the add-on work/school note amount?

**Answer:** Open: same as ECURA-47 Q1. Add-on note price to be set by Dr. Perez.

- open — no scenario change

## ECURA-381 — As a Provider, I should be able to see clearly when a patient's card is declined at approval, with no prescription sent and the visit left open to me, so that I can let the patient fix their payment without losing the review I have already done.

### Q1. Which queue tab holds a visit whose card was declined at approval?

**Answer:** Pending review, with a "Payment failed" badge.

- **modify** TS-QUE-044 (provider / 02 Patient Queue Management) column D
  - old:
```
Verify that Completed rows show decision time, outcome and prescription status, and a failed payment shows "Payment failed · Waiting for approval"
```
  - new:
```
Verify that Completed rows show decision time, outcome and prescription status, and a visit whose card was declined stays in Pending review with a "Payment failed" badge
```
- **modify** TS-QUE-044 (provider / 02 Patient Queue Management) column F
  - old:
```
1. Open Completed
2. Read both rows
```
  - new:
```
1. Open Completed and read visit A
2. Look for visit B in Completed
3. Open Pending review and read visit B
```
- **modify** TS-QUE-044 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Visit A shows decision time, outcome and "$39.99 charged" / "Received by pharmacy"
2. Visit B shows "Payment failed · Waiting for approval"
```
  - new:
```
1. Visit A shows decision time, outcome and "$39.99 charged" / "Received by pharmacy"
2. Visit B is not in Completed
3. Visit B is in Pending review with a "Payment failed" badge
```
- covered already: provider TS-VIS-004 (updated under ECURA-353 Q1) — Pending review with a "Payment failed" badge

### Q2. How long does a visit with a failed payment stay open before it closes?

**Answer:** 72 hours, then it closes as "Closed – Payment not completed" at $0 and the patient is told.

- **modify** TS-PAY-015 (provider / 12 Payments) column H
  - old:
```
1. Nothing is sent to the pharmacy
2. The patient is alerted again to update the payment method
3. How long such a visit stays open is TBD — OQ-w3-35
```
  - new:
```
1. Nothing is sent to the pharmacy
2. The patient is alerted again to update the payment method
3. The visit stays open for 72 hours from the failed charge, then closes as "Closed – Payment not completed" at $0 and the patient is told
```
- **modify** TS-PAY-048 (patient / 08 Payment Processing) column E
  - old:
```
Approval charge failed and the patient does nothing
```
  - new:
```
Approval charge failed and the patient does not update the card
```
- **modify** TS-PAY-048 (patient / 08 Payment Processing) column F
  - old:
```
1. Leave the visit unresolved
2. Check the visit status over time
```
  - new:
```
1. Leave the visit unresolved
2. Check the visit at 71:59 and at 72:00 after the failed charge
3. Check the patient notifications and Payments
```
- **modify** TS-PAY-048 (patient / 08 Payment Processing) column H
  - old:
```
Status while pending and when the visit closes are TBD (OQ-s6-15); no prescription is sent and no charge is made.
```
  - new:
```
At 71:59 the visit is still open waiting for a card update; at 72:00 it closes as "Closed – Payment not completed" with $0 charged and no prescription sent, and the patient is told.
```

### Q3. Is the failed charge retried automatically?

**Answer:** No. The patient is asked to update the card; the charge runs again only when the physician re-runs it.

- **modify** TS-PAY-064 (patient / 08 Payment Processing) column D
  - old:
```
A declined charge at approval is retried automatically before the patient is alerted, per the confirmed rule
```
  - new:
```
A declined charge at approval is not retried automatically; the charge runs again only when the physician re-runs it
```
- **modify** TS-PAY-064 (patient / 08 Payment Processing) column F
  - old:
```
1. Approve a visit whose saved card will decline
2. Watch the payment attempts recorded
3. Count the attempts before the patient is alerted
4. Note the timing of the alert
```
  - new:
```
1. Approve a visit whose saved card will decline
2. Watch the payment attempts recorded over the next 2 hours
3. Read the patient alert
4. Update the card as the patient and check whether a charge runs before the physician acts
```
- **modify** TS-PAY-064 (patient / 08 Payment Processing) column H
  - old:
```
The number of automatic attempts matches the confirmed rule and the patient is alerted only once they are exhausted, never before a confirmed retry has run (SRS assumes one retry — open).
```
  - new:
```
Exactly one charge attempt is recorded and no automatic retry runs; the patient is asked to update the card straight away; updating the card takes no charge until the physician re-runs it.
```
- **modify** TS-PAY-041 (patient / 08 Payment Processing) column H
  - old:
```
Alert explains the prescription was not sent due to payment failure and asks to update the payment method. Auto-retry before alerting TBD (OQ-s6-13).
```
  - new:
```
Alert explains the prescription was not sent due to payment failure and asks to update the payment method; it is sent straight after the single failed attempt, with no automatic retry first.
```
- **modify** TS-PAY-043 (patient / 08 Payment Processing) column H
  - old:
```
The payment modal opens on the decline, lists the saved cards by brand, last 4 and expiry with the failed card marked as failed, offers Add card, and Proceed payment stays disabled until a card is chosen; the payment method can be changed.
```
  - new:
```
The payment modal opens on the decline, lists the saved cards by brand, last 4 and expiry with the failed card marked as failed, offers Add card, and Proceed payment stays disabled until a card is chosen; choosing a card updates the payment method on the visit but takes no charge — the charge runs again only when the physician re-runs it.
```
- **modify** TS-PAY-045 (patient / 08 Payment Processing) column D
  - old:
```
Recovery path B: patient pays from the patient portal, the physician is notified and the prescription is sent
```
  - new:
```
Recovery path B: patient updates the card in the portal; no charge is taken until the physician runs "Charge updated card & send prescription"
```
- **modify** TS-PAY-045 (patient / 08 Payment Processing) column F
  - old:
```
1. Patient changes the payment method and pays in the portal
2. Check the physician notification
3. Physician proceeds; check Prescriptions
```
  - new:
```
1. Patient changes the payment method in the portal
2. Check the processor for charges
3. Physician opens the visit, sees "Card details updated" and runs "Charge updated card & send prescription"
4. Check Prescriptions
```
- **modify** TS-PAY-045 (patient / 08 Payment Processing) column H
  - old:
```
Charge succeeds once; physician notified; prescription then sent and shown in the portal.
```
  - new:
```
Updating the card takes no charge; the physician sees the card was updated; the charge runs once when the physician runs it and the prescription is then sent and shown in the portal.
```
- **modify** TS-PAY-047 (patient / 08 Payment Processing) column D
  - old:
```
Patient pays from the portal while the physician runs the payment at the same time — charged once
```
  - new:
```
Patient changes the card again while the physician runs the charge — charged once on one card
```
- **modify** TS-PAY-047 (patient / 08 Payment Processing) column F
  - old:
```
1. Patient submits payment in the portal
2. At the same moment the physician runs the payment
3. Check Payments and processor charges
```
  - new:
```
1. Patient starts changing the card in the portal
2. At the same moment the physician runs "Charge updated card & send prescription"
3. Check Payments and processor charges
```
- **modify** TS-VIS-059 (provider / 05 Visit Actions) column D
  - old:
```
Verify that when the patient pays from the patient portal the physician is notified and then the prescription is sent
```
  - new:
```
Verify that when the patient updates the card in the patient portal no charge runs until the physician runs it, then the prescription is sent
```
- **modify** TS-VIS-059 (provider / 05 Visit Actions) column F
  - old:
```
1. Have the card decline at approval
2. Have the patient change the payment method and pay in the Patient Portal
3. Sign in as the physician and check the notification
4. Proceed with the prescription
```
  - new:
```
1. Have the card decline at approval
2. Have the patient change the payment method in the Patient Portal
3. Check the payment processor sandbox for charges
4. Sign in as the physician, read the case and run "Charge updated card & send prescription"
```
- **modify** TS-VIS-059 (provider / 05 Visit Actions) column H
  - old:
```
1. The physician is notified that the patient paid
2. The physician proceeds and the prescription is sent
3. The visit completes as a normal approval
```
  - new:
```
1. Updating the card takes no charge and no automatic retry runs
2. The case shows "Card details updated"
3. The charge runs once when the physician runs it, the prescription is sent and the visit completes as a normal approval
```
- **modify** TS-PAY-029 (provider / 12 Payments) column D
  - old:
```
Verify that when the patient pays from the patient portal, the physician is notified and the visit shows it is paid
```
  - new:
```
Verify that a card updated in the patient portal is not charged until the physician runs the charge
```
- **modify** TS-PAY-029 (provider / 12 Payments) column F
  - old:
```
1. As the patient, pay from the patient portal
2. As the physician, check notifications and open the visit
```
  - new:
```
1. As the patient, update the card in the patient portal
2. Check the processor sandbox
3. As the physician, open the visit
```
- **modify** TS-PAY-029 (provider / 12 Payments) column H
  - old:
```
1. The physician is notified
2. The visit shows it is paid
3. The prescription is then sent
```
  - new:
```
1. No charge is taken when the patient updates the card
2. The visit shows "Card details updated" with the card
3. The prescription is sent only after the physician runs "Charge updated card & send prescription"
```

### Q4. Must the acknowledgment be ticked again before the payment is re-run?

**Answer:** Yes. The acknowledgment resets when the physician leaves the case and must be ticked again.

- **modify** TS-VIS-006 (provider / 05 Visit Actions) column F
  - old:
```
1. Review the case, save the chart note and set the prescription and pharmacy
2. Approve and have the card decline
3. Reopen the case
4. Check the intake, chart note, prescription and pharmacy
```
  - new:
```
1. Review the case, save the chart note and set the prescription and pharmacy
2. Approve and have the card decline
3. Leave the case and reopen it
4. Check the intake, chart note, prescription and pharmacy
5. Read the queue tab and the acknowledgment
```
- **modify** TS-VIS-006 (provider / 05 Visit Actions) column H
  - old:
```
1. The visit is not closed and stays available to the physician
2. The intake, chart note, selected prescription and pharmacy are still there
3. Which tab holds it and whether the acknowledgment must be ticked again is checked once confirmed (OQ-w2-03, OQ-w2-04)
```
  - new:
```
1. The visit is not closed and stays available to the physician
2. The intake, chart note, selected prescription and pharmacy are still there
3. The visit is in Pending review with a "Payment failed" badge
4. The acknowledgment is unticked on return and must be ticked again before the payment is re-run
```

### Q5. The design has a "Card details updated" badge but no control to charge the updated card; what control should the case have?

**Answer:** Add a "Charge updated card & send prescription" button on the case, shown when the patient has updated the card (design gap).

- **modify** TS-VIS-007 (provider / 05 Visit Actions) column F
  - old:
```
1. Have the card decline at approval
2. Have the patient add a working card in the Patient Portal
3. Sign in as the physician and open the case
4. Run the payment from the provider portal
```
  - new:
```
1. Have the card decline at approval
2. Have the patient add a working card in the Patient Portal
3. Sign in as the physician and open the case
4. Tick the acknowledgment again and select "Charge updated card & send prescription"
```
- **modify** TS-VIS-007 (provider / 05 Visit Actions) column H
  - old:
```
1. The case shows that card details were updated (badge "Card details updated" with the card and amount)
2. The physician can run the payment from the provider portal (control location TBD — OQ-w2-05)
3. The charge is the price shown when the visit started ($39.99); once it succeeds the prescription is sent and the visit completes as a normal approval
```
  - new:
```
1. The case shows that card details were updated (badge "Card details updated" with the card and amount)
2. "Charge updated card & send prescription" is shown on the case once the patient has updated the card, and not before
3. The charge is the price shown when the visit started ($39.99); once it succeeds the prescription is sent and the visit completes as a normal approval
```
- **modify** TS-PAY-014 (provider / 12 Payments) column F
  - old:
```
1. Open the visit
2. Run the payment
3. Read the payment and transmission status
4. Open the patient portal
```
  - new:
```
1. Open the visit
2. Tick the acknowledgment and select "Charge updated card & send prescription"
3. Read the payment and transmission status
4. Open the patient portal
```
- **modify** TS-PAY-030 (provider / 12 Payments) column F
  - old:
```
1. Click Run payment twice quickly
2. Check the payment processor sandbox
```
  - new:
```
1. Click "Charge updated card & send prescription" twice quickly
2. Check the payment processor sandbox
```
- **modify** TS-PAY-044 (patient / 08 Payment Processing) column H
  - old:
```
Payment succeeds on the new card; prescription is sent and shown in the portal. Physician notification on card add TBD (OQ-s6-14).
```
  - new:
```
Payment succeeds on the new card; prescription is sent and shown in the portal. The physician sees "Card details updated" on the case and runs the charge with "Charge updated card & send prescription".
```

## ECURA-382 — As a Provider, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and is told it was not approved.

### Q1. Is at least one rejection reason mandatory (the client prototype allows none)?

**Answer:** Yes. At least one reason is required.

- **modify** TS-VIS-061 (provider / 05 Visit Actions) column D
  - old:
```
Verify what happens when the physician confirms a rejection with no reason selected
```
  - new:
```
Verify that a rejection cannot be confirmed with no reason selected
```
- **modify** TS-VIS-061 (provider / 05 Visit Actions) column F
  - old:
```
1. Select Reject Visit
2. Select no reason
3. Select Confirm rejection
4. Record what is shown and what is recorded
```
  - new:
```
1. Select Reject Visit
2. Select no reason
3. Try to confirm the rejection
4. Select one reason and confirm
```
- **modify** TS-VIS-061 (provider / 05 Visit Actions) column H
  - old:
```
1. The behaviour matches the confirmed rule: blocked, or recorded as "No reason specified" (TBD — OQ-w2-06)
```
  - new:
```
1. The rejection cannot be confirmed while no reason is selected and nothing is recorded
2. With one reason selected the rejection completes
```

### Q3. How do the generic reasons map to the per-condition library reasons, and which message is used when several reasons are selected?

**Answer:** Show the condition's own library reasons in the dialog instead of the generic list. The first reason selected pre-fills the message; other reasons are recorded but add no text.

- **modify** TS-VIS-008 (provider / 05 Visit Actions) column D
  - old:
```
Verify that Reject Visit opens "Select rejection reason(s)" listing the ten reasons and allows one or several to be selected
```
  - new:
```
Verify that Reject Visit lists the condition's own Rejection Response Library reasons, not a generic list, and allows one or several to be selected
```
- **modify** TS-VIS-008 (provider / 05 Visit Actions) column E
  - old:
```
A pending visit is open with the acknowledgment ticked
```
  - new:
```
A pending UTI visit is open with the acknowledgment ticked
```
- **modify** TS-VIS-008 (provider / 05 Visit Actions) column G
  - old:
```
Reasons: Drug interaction identified; Requires in-person evaluation
```
  - new:
```
Condition: UTI; reasons taken from the UTI entries of the Rejection Response Library
```
- **modify** TS-VIS-008 (provider / 05 Visit Actions) column H
  - old:
```
1. The dialog lists: Drug interaction identified, Contraindication to requested Rx, Requires in-person evaluation, Poor photo quality, Incomplete or inconsistent intake, Red flag symptoms present, Suspected misuse or diversion, Outside scope of async care, Pregnancy — Rx not safe, State licensing issue
2. One reason can be selected
3. More than one reason can be selected
```
  - new:
```
1. The dialog lists the UTI reasons from the Rejection Response Library, not the generic ten-reason list
2. One reason can be selected
3. More than one reason can be selected
```
- **modify** TS-VIS-009 (provider / 05 Visit Actions) column F
  - old:
```
1. Open the case and select Reject Visit
2. Choose a reason
3. Read the pre-filled message and compare it with the library entry
4. Edit the wording and release
```
  - new:
```
1. Open the case and select Reject Visit
2. Choose two reasons, one after the other
3. Read the pre-filled message and compare it with the library entry of the first reason
4. Edit the wording and release
```
- **modify** TS-VIS-009 (provider / 05 Visit Actions) column G
  - old:
```
Condition: UTI; Reason: Drug interaction identified
```
  - new:
```
Condition: UTI; two reasons from the UTI Rejection Response Library, selected in order
```
- **modify** TS-VIS-009 (provider / 05 Visit Actions) column H
  - old:
```
1. The message is pre-filled from the library for that condition and reason
2. The physician can edit it before release, in an editable field inside the Reject dialog
3. The patient receives the edited wording
4. How several reasons map to one message is checked once confirmed (OQ-w2-07)
```
  - new:
```
1. The message is pre-filled from the library for that condition and the first reason selected
2. The physician can edit it before release, in an editable field inside the Reject dialog
3. The patient receives the edited wording
4. The second reason is recorded on the visit but adds no text to the message
```

## ECURA-383 — As a Provider, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, so that the patient gets the right next step securely.

### Q4. Does a physician referral also produce the downloadable In-Person Care Recommendation PDF?

**Answer:** Yes. The same standardized PDF, showing the level the physician chose.

- **add** TS-VIS-112 (provider / 05 Visit Actions) after TS-VIS-014
  - A: TS-VIS-112
  - B: Refer to In-Person
  - C: Functional
  - D: Verify that a physician referral produces the In-Person Care Recommendation PDF showing the level chosen, and the physician can open it read-only from the case
  - E: A pending visit about to be referred by the physician
  - F: 1. Refer the visit at Urgent Care ⏎ 2. Sign in as the patient and download the In-Person Care Recommendation PDF ⏎ 3. As the physician, open the PDF from the case ⏎ 4. Look for any edit control
  - G: Patient: Lucas Moreno, DOB 1989-10-04, lucas.moreno@example.com; sinusitis; level Urgent Care
  - H: 1. The patient's PDF is the standardized In-Person Care Recommendation with level of care Urgent Care ⏎ 2. The physician opens the same PDF from the case ⏎ 3. The PDF is read-only for the physician
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-385 — As a Provider, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked.

### Q3. Does a clarification request save the chart note without locking it?

**Answer:** Yes. It saves as a draft; the note locks only at the final decision.

- **add** TS-VIS-113 (provider / 05 Visit Actions) after TS-VIS-074
  - A: TS-VIS-113
  - B: Chart Note
  - C: Functional
  - D: Verify that sending a clarification request saves the chart note as a draft that stays editable, and the note locks only at the final decision
  - E: A pending visit with an edited chart note; acknowledgment ticked
  - F: 1. Edit the chart note ⏎ 2. Send a clarification request ⏎ 3. Reopen the case and edit the note again ⏎ 4. After the patient replies, approve the visit ⏎ 5. Try to edit the note
  - G: Visit: Nora Whitfield, UTI; note edit "Awaiting symptom duration"; question "How many days have you had symptoms?"
  - H: 1. The note is saved as a draft when the request is sent; it is not signed or locked ⏎ 2. The note can still be edited while the visit awaits clarification ⏎ 3. At approval the note is signed and locked ("Signed and locked · addenda only") and can no longer be edited
  - I: P1
  - J: Automatable
  - N: M2

## ECURA-386 — As a Provider, I should be able to add to a signed chart note as a free text

### Q1. Does each addendum show its author and time, and is it signed?

**Answer:** Yes. Each addendum shows author, date and time and is signed with the stored signature image.

- **modify** TS-VIS-021 (provider / 05 Visit Actions) column F
  - old:
```
1. Open the signed note
2. Select the add-addendum option
3. Type the addendum and save
4. Reopen the note
```
  - new:
```
1. Open the signed note
2. Select the add-addendum option
3. Type the addendum and save
4. Reopen the note and look for edit or delete on the addendum
5. Add a second addendum correcting the first
```
- **modify** TS-VIS-021 (provider / 05 Visit Actions) column G
  - old:
```
Addendum: "Patient called to confirm pharmacy pickup"
```
  - new:
```
Addendum 1: "Patient called to confirm pharmacy pickup"; addendum 2: "Correction to addendum 1: pickup confirmed at Riverside Pharmacy"
```
- **modify** TS-VIS-021 (provider / 05 Visit Actions) column H
  - old:
```
1. An add-addendum option is offered on the signed note
2. The addendum is added below the original note
3. The original signed note is unchanged
4. Author, time, signing and editing of addenda are checked once confirmed (OQ-w2-14)
```
  - new:
```
1. An add-addendum option is offered on the signed note
2. The addendum is added below the original note with the author, date and time, signed with the physician's stored signature image
3. The original signed note is unchanged
4. A saved addendum offers no edit or delete; the mistake is fixed by the second addendum and both are kept in order
```

### Q2. Can an addendum be edited or deleted once saved?

**Answer:** No. Addenda are append-only; a mistake is fixed with another addendum.

- covered already: provider TS-VIS-021 (updated under Q1) — addenda append-only; correction by another addendum

### Q3. Is there a length limit for an addendum?

**Answer:** 2,000 characters.

- **add** TS-VIS-114 (provider / 05 Visit Actions) after TS-VIS-079
  - A: TS-VIS-114
  - B: Addendum
  - C: Functional
  - D: Verify that an addendum accepts up to 2,000 characters
  - E: A signed and locked chart note exists
  - F: 1. Enter an addendum of 1,999 characters and save ⏎ 2. Enter one of 2,000 characters and save ⏎ 3. Try to enter or paste 2,001 characters
  - G: Generated addendum text of 1,999, 2,000 and 2,001 characters
  - H: 1. The 1,999- and 2,000-character addenda are saved and shown in full ⏎ 2. The 2,001st character is not accepted, with the limit shown rather than silently cut
  - I: P2
  - J: Automatable
  - N: M2

### Q4. Are addenda recorded in the audit log?

**Answer:** Yes, with author, time and visit.

- **add** TS-AUD-040 (provider / 15 Audit Logs) after TS-AUD-002
  - A: TS-AUD-040
  - B: Record Events
  - C: Security
  - D: Verify that each addendum is recorded in the audit log with its author, time and visit
  - E: A physician has added an addendum to a signed chart note
  - F: 1. Add an addendum to a signed note ⏎ 2. Open the audit log filtered to Case actions ⏎ 3. Find the addendum entry
  - G: Visit: Owen Castillo, acne; addendum "Patient reports mild dryness, continue as prescribed"
  - H: 1. One entry is recorded for the addendum ⏎ 2. It names the author, the time and the visit ⏎ 3. It is in the Case actions category
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-387 — As a Provider, I should be able to review a work or school note request and issue a signed, locked PDF note built from the standard Ecura note template to the patient's portal, so that the patient has valid documentation.

### Q1. Can the Provider change the dates or content of a note before issuing it?

**Answer:** Yes, within the rules: dates may be shortened inside the patient's request (max 5 consecutive days, start up to 3 days before submission) and free-text fields edited; the template layout stays fixed.

- **modify** TS-VIS-022 (provider / 05 Visit Actions) column H
  - old:
```
1. Approve & Issue Note is shown in place of Approve & Prescribe
2. The preview shows the note type, employer and ATTN, the absence dates, and the condition, symptoms and symptom status
3. Whether the physician can change dates or content is checked once confirmed (OQ-w2-15)
```
  - new:
```
1. Approve & Issue Note is shown in place of Approve & Prescribe
2. The preview shows the note type, employer and ATTN, the absence dates, and the condition, symptoms and symptom status
3. The physician can shorten the dates within the patient's request and edit the free-text fields; the template layout stays fixed
```
- **add** TS-VIS-115 (provider / 05 Visit Actions) after TS-VIS-022
  - A: TS-VIS-115
  - B: Work Note Decision
  - C: Functional
  - D: Verify that the physician can shorten the absence dates only inside the patient's request and the note rules (max 5 consecutive days, start up to 3 days before submission) and edit free-text fields
  - E: A note request for 2026-11-03 to 2026-11-07 submitted on 2026-11-05
  - F: 1. Open the note request ⏎ 2. Shorten the end date to 2026-11-06 and preview ⏎ 3. Try to extend the end date to 2026-11-08 ⏎ 4. Try to move the start date to 2026-11-01 ⏎ 5. Edit the employer name and preview
  - G: Patient: Daniel Reyes, DOB 1990-03-14, Ohio; work note; Employer: Brightline Logistics → Brightline Logistics Inc.
  - H: 1. The shortened dates show on the preview ⏎ 2. An end date outside the patient's request is refused ⏎ 3. A start date more than 3 days before submission is refused ⏎ 4. The edited employer name shows while the template layout stays fixed
  - I: P1
  - J: Automatable
  - N: M2

### Q2. What is the add-on note price?

**Answer:** Open: same as ECURA-47 Q1. Add-on note price to be set by Dr. Perez.

- open — no scenario change

### Q4. Can an issued note be corrected or reissued?

**Answer:** Yes, by voiding it and issuing a new version; the original stays on the record marked "Replaced".

- **add** TS-VIS-116 (provider / 05 Visit Actions) after TS-VIS-023
  - A: TS-VIS-116
  - B: Work Note Decision
  - C: Functional
  - D: Verify that an issued note is corrected only by voiding it and issuing a new version, with the original kept on the record marked "Replaced"
  - E: A work note has been issued
  - F: 1. Open the issued note and look for an edit control ⏎ 2. Void it and issue a new version with corrected dates ⏎ 3. Open the visit as the physician and as the patient
  - G: Patient: Daniel Reyes, DOB 1990-03-14, Ohio; note dates 2026-11-04 to 2026-11-06 corrected to 2026-11-04 to 2026-11-05
  - H: 1. The issued note cannot be edited in place ⏎ 2. The new version is issued as a locked PDF ⏎ 3. The original stays on the record marked "Replaced"
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-388 — As a Provider, I should be able to decline a work or school note request with a reason and an editable message, so that the patient is told the note was not issued and is not charged.

### Q1. What are the note-decline reasons and message text, given the library has no Work Note section?

**Answer:** Reasons: Not enough information, Dates outside the allowed range, Note limit reached, Not appropriate for a note, Other. Message: "Your physician reviewed your request and is unable to issue a work or school note for this visit. You have not been charged for the note." Dr. Perez approves the text.

- **modify** TS-VIS-024 (provider / 05 Visit Actions) column G
  - old:
```
Reason: one from the configured list (list TBD — OQ-w2-17)
```
  - new:
```
Reason: Dates outside the allowed range
```
- **modify** TS-VIS-024 (provider / 05 Visit Actions) column H
  - old:
```
1. A reason can be chosen
2. The message is pre-filled and editable
3. The patient receives the edited message
```
  - new:
```
1. The reasons offered are Not enough information, Dates outside the allowed range, Note limit reached, Not appropriate for a note and Other
2. The message is pre-filled "Your physician reviewed your request and is unable to issue a work or school note for this visit. You have not been charged for the note." and is editable
3. The patient receives the edited message
```

## ECURA-389 — As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient does not answer my clarification request within 72 hours, so that no prescription is issued and the patient is not charged.

### Q1. Which queue tab shows visits closed for no response?

**Answer:** Completed, with the label "Closed – No Patient Response". Same as ECURA-348 Q1.

- covered already: provider TS-QUE-037 (updated under ECURA-348 Q1) — Completed tab with "Closed – No Patient Response"

### Q2. Is a patient reply arriving after closure blocked, or does it start a new visit?

**Answer:** Blocked. The patient sees "This visit has closed. Please start a new visit." with a Start a new visit button.

- **modify** TS-VIS-091 (provider / 05 Visit Actions) column D
  - old:
```
Verify what happens when the patient replies after the visit closed for no response
```
  - new:
```
Verify that a patient reply after the visit closed for no response is blocked with a prompt to start a new visit
```
- **modify** TS-VIS-091 (provider / 05 Visit Actions) column H
  - old:
```
1. The closed visit does not return to pending review
2. Whether the reply is blocked or starts a new visit matches the confirmed rule (TBD — OQ-w2-19)
```
  - new:
```
1. The closed visit does not return to pending review
2. The patient sees "This visit has closed. Please start a new visit." with a Start a new visit button
3. No reply is stored
```
- **modify** TS-CLAR-014 (patient / 09 Visit Management) column H
  - old:
```
No reply action is offered; the API rejects the reply; the visit stays closed with $0 (message TBD — OQ-s5-43)
```
  - new:
```
No reply action is offered; "This visit has closed. Please start a new visit." is shown with a Start a new visit button that opens the new-visit start; the API rejects the reply; the visit stays closed with $0.
```
- **modify** TS-CLAR-015 (patient / 09 Visit Management) column H
  - old:
```
Reply is not accepted; the patient sees the visit is closed; no "clarification received" badge appears for the Physician
```
  - new:
```
Reply is not accepted; the patient sees "This visit has closed. Please start a new visit." with a Start a new visit button; no "clarification received" badge appears for the Physician.
```

## ECURA-391 — As a Provider, I should be able to see key queue metrics at the top of the Visit queue, so that I can see my workload at a glance.

### Q1. Do the queue KPI tiles stay, given the 2026-10-29 call decided to remove them but the latest design still shows them?

**Answer:** Remove them; this story becomes Covered by the Dashboard story.

- **modify** TS-DSH-001 (provider / 01 Dashboard) column D
  - old:
```
Verify that the Visit queue shows the KPI tiles Pending, Flagged, Approved today, Rejected today and Revenue today above the queue tabs
```
  - new:
```
Verify that the Visit queue shows no KPI tiles above the queue tabs
```
- **modify** TS-DSH-001 (provider / 01 Dashboard) column H
  - old:
```
1. Five tiles are shown above the queue tabs: Pending, Flagged, Approved today, Rejected today, Revenue today
2. Each tile shows a count, and Revenue today shows an amount
3. Tile retention is pending the A11/A22 decision (OQ-w1-01)
```
  - new:
```
1. No KPI tiles (Pending, Flagged, Approved today, Rejected today, Revenue today) are shown above the queue tabs
2. The queue opens directly on the tabs
3. Visit and revenue figures are available only on the Dashboard
```
- **modify** TS-DSH-034 (provider / 01 Dashboard) column D
  - old:
```
Verify that a Physician sees the Pending, Flagged, Approved today and Rejected today tiles but no Revenue today tile or amount
```
  - new:
```
Verify that a Physician sees no KPI tiles on the Visit queue and the queue data carries no metrics or revenue
```
- **modify** TS-DSH-034 (provider / 01 Dashboard) column H
  - old:
```
1. Four tiles are shown: Pending, Flagged, Approved today, Rejected today
2. No Revenue today tile and no revenue amount appear on the queue
3. The direct data response carries no revenue figure
```
  - new:
```
1. No KPI tiles are shown on the queue
2. No revenue amount appears on the queue
3. The direct data response carries no metric or revenue figure
```

### Q2. Which flags count as "Flagged" on the tiles?

**Answer:** Pending visits with a yellow flag (red-flag visits are not pending).

- covered already: provider TS-DSH-001 (updated under Q1), TS-QUE-011 — the Flagged tile is removed with the queue tiles; yellow-flag highlighting of pending visits stays covered by TS-QUE-011

### Q3. Does "Rejected" include referrals and declines?

**Answer:** Declines only; referrals are counted separately.

- **modify** TS-DSH-002 (provider / 01 Dashboard) column B
  - old:
```
Queue Metrics
```
  - new:
```
Breakdowns
```
- **modify** TS-DSH-002 (provider / 01 Dashboard) column D
  - old:
```
Verify that the Pending tile equals the number of visits in the Pending review tab for the signed-in user's practice
```
  - new:
```
Verify that the Declined outcome counts declines only and referrals are counted separately
```
- **modify** TS-DSH-002 (provider / 01 Dashboard) column E
  - old:
```
Several visits waiting for a decision
```
  - new:
```
Super Admin on the Dashboard; declines and referrals in the period
```
- **modify** TS-DSH-002 (provider / 01 Dashboard) column F
  - old:
```
1. Read the Pending tile
2. Open the Pending review tab and count the visits (all pages)
3. Compare
```
  - new:
```
1. Select 7 days
2. Read the Declined count and the referral counts
3. Compare with the Declined and Referral issued tabs
```
- **modify** TS-DSH-002 (provider / 01 Dashboard) column G
  - old:
```
Visits: 7 in Pending review (rows per page 10)
```
  - new:
```
Role: Super Admin (project-context Test Credentials)
7 days: 3 declined, 2 referred by the physician, 1 referred at intake
```
- **modify** TS-DSH-002 (provider / 01 Dashboard) column H
  - old:
```
1. The Pending tile shows 7
2. The count matches the Pending review tab for the practice
```
  - new:
```
1. Declined shows 3
2. Referrals are counted separately (2 by the physician, 1 at intake) and are not included in Declined
```

### Q4. Which time zone defines "today"?

**Answer:** Eastern Time.

- **modify** TS-DSH-016 (provider / 01 Dashboard) column B
  - old:
```
Queue Metrics
```
  - new:
```
Period Selector
```
- **modify** TS-DSH-016 (provider / 01 Dashboard) column D
  - old:
```
Verify that Approved today and Rejected today count only decisions made on the current day
```
  - new:
```
Verify that "Today" on the Dashboard runs from midnight to midnight Eastern Time
```
- **modify** TS-DSH-016 (provider / 01 Dashboard) column E
  - old:
```
Decisions exist yesterday at 23:58 and today at 00:01
```
  - new:
```
Super Admin on the Dashboard; decisions around midnight ET
```
- **modify** TS-DSH-016 (provider / 01 Dashboard) column F
  - old:
```
1. Read Approved today and Rejected today
2. Compare with the decision times in Completed and Declined
```
  - new:
```
1. Select Today
2. Read Approved and Declined
3. Compare with the decision times in Completed and Declined
```
- **modify** TS-DSH-016 (provider / 01 Dashboard) column G
  - old:
```
Approvals: 1 at 23:58 yesterday, 1 at 00:01 today; rejections: 1 at 23:59 yesterday
```
  - new:
```
Approvals: 1 at 11:58 PM ET yesterday, 1 at 12:01 AM ET today; declines: 1 at 11:59 PM ET yesterday
```
- **modify** TS-DSH-016 (provider / 01 Dashboard) column H
  - old:
```
1. Approved today counts 1 (00:01 today only)
2. Rejected today counts 0
3. The time zone defining "today" is TBD (OQ-w1-02)
```
  - new:
```
1. Approved counts 1 (12:01 AM ET today only)
2. Declined counts 0
3. The day boundary is Eastern Time whatever the reader's time zone
```

### Q5. Is "Revenue today" net of refunds?

**Answer:** Yes, net of refunds issued that day.

- **modify** TS-DSH-003 (provider / 01 Dashboard) column B
  - old:
```
Queue Metrics
```
  - new:
```
Headline Numbers
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column D
  - old:
```
Verify that the Pending and Approved today tiles change after the physician approves a visit
```
  - new:
```
Verify that Revenue for Today is net of refunds issued that day
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column E
  - old:
```
At least one pending visit with a saved card and a chosen pharmacy
```
  - new:
```
Super Admin on the Dashboard; a visit charged earlier today
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column F
  - old:
```
1. Note the Pending and Approved today values
2. Approve one pending visit
3. Return to the Visit queue without reloading
4. Read the tiles again
```
  - new:
```
1. Select Today and note Revenue
2. Approve and charge one visit
3. Issue a $39.99 refund on a visit charged earlier today
4. Reload the Dashboard and read Revenue
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column G
  - old:
```
Visit: Nora Whitfield, UTI, pending, card saved
```
  - new:
```
Visit: Nora Whitfield, UTI, card saved; refund: Owen Castillo, $39.99, "Duplicate charge"
```
- **modify** TS-DSH-003 (provider / 01 Dashboard) column H
  - old:
```
1. Pending decreases by 1
2. Approved today increases by 1
3. In the Super Admin's view, Revenue today increases by the charged amount; the physician's view has no Revenue today tile
```
  - new:
```
1. Revenue rises by $39.99 after the charge
2. Revenue falls by $39.99 after the refund issued the same day
3. Revenue is net of refunds issued that day
```

## ECURA-392 — As a Super Admin, I should be able to see how many visits came in, how much money was taken and how many were approved, for today, the last week, month or three months, compared with the period before, so that I can tell whether things are improving.

### Q2. Which periods are offered (call: today, 7, 90 days; design adds 30 days and "Current"), what does "Current" mean, and which time zone defines a day?

**Answer:** Today, 7 days, 30 days and 90 days; drop "Current". Days are Eastern Time.

- **modify** TS-DSH-005 (provider / 01 Dashboard) column H
  - old:
```
1. All four periods are offered
2. Each choice refreshes every KPI, the trend chart and every breakdown for that period
3. "Current" and the time zone are TBD (OQ-w1-04)
```
  - new:
```
1. Today, 7 days, 30 days and 90 days are offered; there is no "Current" option
2. Each choice refreshes every KPI, the trend chart and every breakdown for that period
3. Days are counted in Eastern Time
```
- **modify** TS-DSH-027 (provider / 01 Dashboard) column G
  - old:
```
Visits: one at 12:00 AM today and one at 11:59 PM yesterday; one on the first day of the 7-, 30- and 90-day windows and one on the day before each
```
  - new:
```
Visits: one at 12:00 AM ET today and one at 11:59 PM ET yesterday; one on the first day of the 7-, 30- and 90-day windows and one on the day before each
```
- **modify** TS-DSH-027 (provider / 01 Dashboard) column H
  - old:
```
1. Today counts the visit at 12:00 AM today and not the one at 11:59 PM yesterday
2. Each longer period counts the visit on its first day and not the one on the day before
3. Every figure, chart and breakdown uses the same period edges
4. The time zone and whether "7 days" includes today are TBD (OQ-VA-12)
```
  - new:
```
1. Today counts the visit at 12:00 AM ET today and not the one at 11:59 PM ET yesterday
2. Each longer period counts the visit on its first day and not the one on the day before
3. Every figure, chart and breakdown uses the same period edges
4. Period edges are midnight Eastern Time (whether "7 days" includes today is still to be confirmed — OQ-VA-12)
```
- **modify** TS-DSH-030 (provider / 01 Dashboard) column D
  - old:
```
Verify that daily counts are calculated on the practice's own day boundary rather than the server's
```
  - new:
```
Verify that daily counts are calculated on the Eastern Time day boundary rather than the server's or the reader's
```
- **modify** TS-DSH-030 (provider / 01 Dashboard) column F
  - old:
```
1. Submit a visit at 11:58 pm practice time and another at 12:02 am
2. Open the dashboard for the first day and read the count
3. Open it for the second day and read the count
4. Add the two and compare against the two visits
```
  - new:
```
1. Submit a visit at 11:58 pm ET and another at 12:02 am ET
2. Open the dashboard for the first day and read the count
3. Open it for the second day and read the count
4. Add the two and compare against the two visits
```
- **modify** TS-DSH-030 (provider / 01 Dashboard) column G
  - old:
```
Visits at 11:58 pm and 12:02 am, practice time zone
```
  - new:
```
Visits at 11:58 pm and 12:02 am Eastern Time
```
- **modify** TS-DSH-030 (provider / 01 Dashboard) column H
  - old:
```
1. Each visit is counted on the day it happened in the practice time zone
2. Neither visit is counted on both days or on neither
3. The two daily counts add up to the real total
```
  - new:
```
1. Each visit is counted on the day it happened in Eastern Time
2. Neither visit is counted on both days or on neither
3. The two daily counts add up to the real total
```

### Q3. Is the approval rate based on all submitted visits or decided visits only?

**Answer:** Decided visits only (approved ÷ approved + declined + referred).

- **modify** TS-DSH-004 (provider / 01 Dashboard) column G
  - old:
```
7 days: 20 visits submitted, 12 approved and charged $39.99 each
```
  - new:
```
7 days: 20 visits submitted (2 of them referred at intake), 12 approved and charged $39.99 each, 2 declined, 2 referred by the physician, 2 still pending
```
- **modify** TS-DSH-004 (provider / 01 Dashboard) column H
  - old:
```
1. Visits submitted shows 20
2. Revenue shows $479.88
3. Approval rate is shown as a percentage (denominator TBD — OQ-w1-05)
```
  - new:
```
1. Visits submitted shows 20, including the 2 visits referred at intake
2. Revenue shows $479.88
3. Approval rate shows 66.7%: 12 approved ÷ 18 decided (12 approved + 2 declined + 4 referred); pending visits are left out
```

### Q4. Is Revenue net of refunds?

**Answer:** Yes, net of refunds. Same as ECURA-391 Q5.

- **modify** TS-DSH-008 (provider / 01 Dashboard) column H
  - old:
```
1. The money taken on the dashboard equals the total of the charges in the transaction history
2. Refunds are handled the way the client has agreed
3. No charge is counted twice
```
  - new:
```
1. The money taken on the dashboard equals the charges in the transaction history minus the refunds issued in the period
2. Revenue is net of refunds
3. No charge is counted twice
```

### Q5. Do visits referred at intake (red flag at submit) count as submitted?

**Answer:** Yes. They are submitted visits with the outcome Referred.

- covered already: provider TS-DSH-004 (updated under Q3) — intake referrals counted in Visits submitted and as Referred

### Q6. Do all five design layouts ship, or is one chosen?

**Answer:** One: the KPI grid.

- **modify** TS-DSH-024 (provider / 01 Dashboard) column D
  - old:
```
Verify that the Report layout lists each metric with This period, Previous period, Change and Trend
```
  - new:
```
Verify that the Dashboard ships one layout, the KPI grid, with no layout switch
```
- **modify** TS-DSH-024 (provider / 01 Dashboard) column F
  - old:
```
1. Switch to the Report layout
2. Read the columns for each metric
```
  - new:
```
1. Open the Dashboard
2. Look for a layout switch or a Report layout
```
- **modify** TS-DSH-024 (provider / 01 Dashboard) column H
  - old:
```
1. Each metric row shows This period, Previous period, Change and Trend
2. Which layouts ship is TBD (OQ-w1-07)
```
  - new:
```
1. The KPI grid is shown
2. No layout switch, Report layout or other design layout is offered
```

## ECURA-393 — As a Provider, I should be able to see how my visits ended, where the money came from, which conditions and states bring me the most work, and how much messaging the system handled itself, so that I understand what sits behind the headline numbers.

### Q1. Are "Clarification requested" and "Closed – No Patient Response" outcomes on the Dashboard?

**Answer:** Yes, both.

- **modify** TS-DSH-009 (provider / 01 Dashboard) column D
  - old:
```
Verify that the Dashboard shows each visit outcome with its count and percentage of visits in the period
```
  - new:
```
Verify that the Dashboard shows each visit outcome, including Clarification requested and Closed – No Patient Response, with its count and percentage of visits in the period
```
- **modify** TS-DSH-009 (provider / 01 Dashboard) column F
  - old:
```
1. Select 30 days
2. Read Approved, Referred at intake, Referred by physician, Declined and Cancelled
3. Calculate each percentage
```
  - new:
```
1. Select 30 days
2. Read Approved, Referred at intake, Referred by physician, Declined, Clarification requested and Closed – No Patient Response
3. Calculate each percentage
```
- **modify** TS-DSH-009 (provider / 01 Dashboard) column G
  - old:
```
30 days: 40 visits — 24 approved, 6 referred at intake, 4 referred by physician, 4 declined, 2 cancelled
```
  - new:
```
30 days: 40 visits — 22 approved, 6 referred at intake, 4 referred by physician, 4 declined, 2 clarification requested, 2 closed – no patient response
```
- **modify** TS-DSH-009 (provider / 01 Dashboard) column H
  - old:
```
1. Counts are 24, 6, 4, 4, 2
2. Percentages are 60%, 15%, 10%, 10%, 5% of visits in the period
3. Extra outcomes from the design are TBD (OQ-w1-08)
```
  - new:
```
1. Counts are 22, 6, 4, 4, 2, 2
2. Percentages are 55%, 15%, 10%, 10%, 5%, 5% of visits in the period
3. "Clarification requested" and "Closed – No Patient Response" are shown as outcomes
```

### Q2. Are refunds deducted from revenue by visit type?

**Answer:** Yes. Revenue by visit type is net of refunds.

- **modify** TS-DSH-010 (provider / 01 Dashboard) column G
  - old:
```
30 days: 10 acute, 3 refill, 2 work note charged; 1 refund of $39.99
```
  - new:
```
30 days: 10 acute, 3 refill, 2 work note charged $39.99 each; 1 refund of $39.99 on an acute visit
```
- **modify** TS-DSH-010 (provider / 01 Dashboard) column H
  - old:
```
1. Each visit type shows its amount and share of revenue
2. Shares add to 100%
3. Refunds for the period are shown (deduction rule TBD — OQ-w1-09)
```
  - new:
```
1. Acute shows $359.91 (10 × $39.99 less the $39.99 refund), Refill $119.97, Work or school note $79.98
2. Shares add to 100%
3. Revenue by visit type is net of refunds
```

### Q3. How many conditions are listed in the top-conditions chart?

**Answer:** Top 10, with "Other" for the rest.

- **modify** TS-DSH-011 (provider / 01 Dashboard) column G
  - old:
```
UTI 12 visits, Acne 8, Sinusitis 6 (different approval rates)
```
  - new:
```
Visits in 12 conditions in the period: UTI 12, Acne 8, Sinusitis 6 and 9 other conditions with fewer visits each
```
- **modify** TS-DSH-011 (provider / 01 Dashboard) column H
  - old:
```
1. Default ranking is by visit count, highest first
2. The switch re-ranks by revenue
3. Each condition shows visits and approval rate
4. Number listed TBD (OQ-w1-10)
```
  - new:
```
1. Default ranking is by visit count, highest first
2. The switch re-ranks by revenue
3. Each condition shows visits and approval rate
4. The top 10 conditions are listed and the remaining 2 are grouped as "Other"
```

### Q4. Which state list does the states chart use, and is the state the eligibility state given at visit start?

**Answer:** No fixed list: it shows every state that has visits. The state is the eligibility state given at visit start.

- **modify** TS-DSH-025 (provider / 01 Dashboard) column D
  - old:
```
Verify that visits by state are listed highest first and a switch shows Launch states or Other states
```
  - new:
```
Verify that visits by state list every state that has visits, highest first, using the eligibility state given at visit start
```
- **modify** TS-DSH-025 (provider / 01 Dashboard) column E
  - old:
```
Visits from several states in the period
```
  - new:
```
Visits from several states in the period, including a patient whose home address is in another state
```
- **modify** TS-DSH-025 (provider / 01 Dashboard) column F
  - old:
```
1. Read visits by state
2. Switch between Launch states and Other states
```
  - new:
```
1. Read visits by state
2. Compare each count with the states given at visit start
3. Look for a Launch states / Other states switch
```
- **modify** TS-DSH-025 (provider / 01 Dashboard) column G
  - old:
```
Ohio 9, Texas 6, Florida 3 visits
```
  - new:
```
Ohio 9, Texas 6, Florida 3 visits; one Ohio visit from a patient whose home address is in Kentucky
```
- **modify** TS-DSH-025 (provider / 01 Dashboard) column H
  - old:
```
1. States are listed highest first
2. The switch changes the list between Launch and Other states (Launch list pending A7 — OQ-w1-11)
```
  - new:
```
1. Every state with visits is listed, highest first, with no fixed state list
2. Each visit counts under the eligibility state given at visit start (the Kentucky-address patient counts under Ohio)
3. No Launch states / Other states switch is offered
```

## ECURA-434 — As a Provider, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review.

### Q2. The previous/new value view is not in the latest design; should it be added?

**Answer:** Yes. Each change entry shows the previous and new value of every changed field (design gap: the design does not show it yet).

- **modify** TS-AUD-006 (provider / 15 Audit Logs) column F
  - old:
```
1. Change the UTI visit price as the Super Admin
2. Open the audit log
3. Open the change entry details
```
  - new:
```
1. Change the UTI visit price and its patient-facing description as the Super Admin in one save
2. Open the audit log
3. Open the change entry details
```
- **modify** TS-AUD-006 (provider / 15 Audit Logs) column G
  - old:
```
Old price: $39.99
New price: $44.99
```
  - new:
```
Price: $39.99 → $44.99
Description: "Treatment for uncomplicated bladder infections" → "Treatment for uncomplicated bladder infections in adult women"
```
- **modify** TS-AUD-006 (provider / 15 Audit Logs) column H
  - old:
```
1. The details show the previous value
2. The details show the new value
3. Layout is a design gap — TBD (OQ-w6-19)
```
  - new:
```
1. The details list each changed field
2. Each changed field shows its previous value and its new value (design gap: not in the design yet)
```

## ECURA-395 — As a Provider, I should be able to see every referral issued to a patient, so that I have a record of care routed outside Ecura.

### Q1. Is a per-patient list or filter of referrals needed beyond the Visit History tab?

**Answer:** No. A "Referred" filter on the Visit History tab is enough.

- **add** TS-CHT-063 (provider / 03 Patient Chart Review) after TS-CHT-012
  - A: TS-CHT-063
  - B: Previous Visits
  - C: Functional
  - D: Verify that the Visit History tab has a "Referred" filter that lists only the patient's referred visits
  - E: Patient with an approved, a declined, a referred-at-intake and a physician-referred visit
  - F: 1. Open the Visit History tab ⏎ 2. Select the Referred filter ⏎ 3. Clear the filter
  - G: Owen Castillo: approved 2026-06-12, declined 2026-08-01, referred at intake 2026-09-02, referred by the physician 2026-10-20
  - H: 1. Referred lists only the two referred visits, intake and physician referrals alike ⏎ 2. Clearing the filter lists all four visits
  - I: P2
  - J: Automatable
  - N: M2

### Q2. Can the provider open the patient-facing In-Person Care Recommendation PDF from the case?

**Answer:** Yes, read-only from the case.

- covered already: provider new TS-VIS scenario under ECURA-383 Q4 — physician opens the In-Person Care Recommendation PDF read-only from the case

### Q4. Is a Redirect (start a different Ecura visit) listed as a referral at all?

**Answer:** No. It is recorded as the outcome "Redirected to [condition]", not as a referral.

- **add** TS-REF-027 (provider / 04 Rejection and Referral) after TS-REF-007
  - A: TS-REF-027
  - B: Referral History
  - C: Functional
  - D: Verify that a Redirect is recorded as the outcome "Redirected to [condition]" and is not listed as a referral
  - E: A visit whose only red-flag outcome is a Redirect to another Ecura visit
  - F: 1. Submit a Period Delay visit that triggers only the Redirect outcome ⏎ 2. As the physician, open Referral issued ⏎ 3. Open the patient's Visit History and select the Referred filter ⏎ 4. Read the visit outcome
  - G: Patient: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay, combined pill answer (Redirect)
  - H: 1. The visit is not listed in Referral issued ⏎ 2. It is not shown under the Referred filter ⏎ 3. Its outcome reads "Redirected to [condition]", naming the condition the patient is redirected to
  - I: P2
  - J: Partially Automatable
  - N: M2

## ECURA-396 — As a Provider, I should be able to see an alert when a medication I am prescribing interacts with the patient's current medications, so that I avoid harmful combinations.

### Q1. What is the source of drug-interaction checking, and which severities are shown?

**Answer:** The e-prescribing vendor's (ScriptSure) drug-interaction check plus the CIF interaction rules; show major and moderate interactions.

- **modify** TS-CDS-001 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. An interaction alert is shown before the physician approves
2. Its source and severity are checked once confirmed (OQ-w2-28)
```
  - new:
```
1. An interaction alert is shown before the physician approves
2. The alert comes from the ScriptSure drug-interaction check plus the CIF interaction rules and shows its severity; major and moderate interactions are shown
```

### Q2. Does a severe interaction block approval or only warn?

**Answer:** Warn only; the physician must acknowledge a major interaction with a reason before sending.

- **modify** TS-CDS-022 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that the interaction alert is visible where the physician approves and cannot be passed without being shown
```
  - new:
```
Verify that a major interaction warns but does not block, and the physician must acknowledge it with a reason before sending
```
- **modify** TS-CDS-022 (provider / 06 Clinical Decision Support) column F
  - old:
```
1. Open the case and set the interacting medication
2. Note where the alert appears
3. Go to Approve & Prescribe
```
  - new:
```
1. Open the case and set a medication with a major interaction
2. Note where the alert appears
3. Try to approve without acknowledging the interaction
4. Acknowledge it with a reason and approve
```
- **modify** TS-CDS-022 (provider / 06 Clinical Decision Support) column G
  - old:
```
Current medication: Warfarin
```
  - new:
```
Current medication: Warfarin; prescribed Bactrim DS (major interaction); reason "INR check arranged with the patient's PCP"
```
- **modify** TS-CDS-022 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The alert is shown before approval in the decision area
2. Whether a severe interaction blocks or only warns is checked once confirmed (OQ-w2-29)
```
  - new:
```
1. The alert is shown before approval in the decision area
2. Sending is held until the major interaction is acknowledged with a reason; it is a warning, not a block
3. After the acknowledgment the approval goes through and the reason is kept on the visit
```

## ECURA-397 — As a Provider, I should be able to see a medicine greyed out when a medication conflicts with the patient's reported allergies, so that I do not prescribe an unsafe option.

### Q1. Can the Provider override a greyed (allergy-conflict) medication?

**Answer:** No. A medication greyed out for an allergy conflict cannot be selected; there is no override.

- **modify** TS-CDS-041 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The penicillin-class alternative is grayed out with "PCN allergy"
2. It cannot be selected (physician override TBD — OQ-w2-30)
```
  - new:
```
1. The penicillin-class alternative is grayed out with "PCN allergy"
2. It cannot be selected and there is no override
```
- covered already: provider TS-CDS-004, TS-CDS-008 — grayed medication cannot be selected or forced in by request

## ECURA-400 — As a Provider, I should be able to see refill-specific flags (high blood pressure, abnormal TSH, overdue labs, a last fill too long ago, reported chest pain) on a refill case, so that I can judge whether a bridge prescription is safe.

### Q1. How long is "a last fill too long ago"?

**Answer:** Open: same as ECURA-320 Q1. Last-fill threshold from Dr. Perez.

- open — no scenario change

### Q3. Which refill findings are red flags and which are yellow?

**Answer:** Open: Dr. Perez to mark each refill flag red or yellow (working split in AC: red = BP critical, TSH high/low, labs missing, statin muscle symptoms/dark urine, cardiac event; amber = BP elevated, labs overdue, pregnancy disclosed, new interacting medication). Tied to ECURA-285 Q1 and ECURA-320 Q1.

- open — no scenario change

### Q4. Which BP thresholds apply (call 200/150 vs Dev Spec 150/95 and 180/110)?

**Answer:** Open: same as ECURA-285 Q1. Dev Spec values (amber >150/95, red >180/110) stay until Dr. Perez confirms.

- open — no scenario change

## ECURA-401 — As a Provider, I can issue prescription only twice in a year for a similar condition

### Q4. What is the "too soon" interval?

**Answer:** No separate interval. Refills use the 2-per-12-months limit; acute repeats use the CIF recurrence flags and the physician's "Duplicate therapy" reason.

- **modify** TS-CDS-015 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that a recent Ecura prescription for the same condition shows a duplicate-therapy alert and the physician can reject with the library "Duplicate therapy" message
```
  - new:
```
Verify that a repeat acute visit for the same condition is handled by the CIF recurrence flags and the physician's "Duplicate therapy" reason, with no separate "too soon" interval
```
- **modify** TS-CDS-015 (provider / 06 Clinical Decision Support) column F
  - old:
```
1. Open the new case
2. Read the alert
3. Reject the visit
4. Read the pre-filled message
```
  - new:
```
1. Open the new case
2. Read the flags shown
3. Reject the visit with "Duplicate therapy"
4. Read the pre-filled message
```
- **modify** TS-CDS-015 (provider / 06 Clinical Decision Support) column G
  - old:
```
Earlier prescription: Macrobid (UTI), recent; interval TBD — OQ-w2-37
```
  - new:
```
Earlier prescription: Macrobid (UTI) 20 days ago
```
- **modify** TS-CDS-015 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. A duplicate-therapy alert is shown
2. The rejection offers the library "Duplicate therapy" message for that condition
```
  - new:
```
1. Any recurrence flag the CIF sets for this history is shown; no separate "too soon" alert or block applies
2. "Duplicate therapy" is offered as a rejection reason and pre-fills the library message for that condition
3. Refills follow only the 2-per-12-months limit (TS-CDS-016)
```

## ECURA-402 — As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values.

### Q2. Are "mark older results superseded" and a confirmed/verified status wanted?

**Answer:** Keep a "Reviewed" confirmation (Dev Spec: "Physician reviews and confirms"); drop "superseded". Results are listed newest first.

- **modify** TS-CDS-019 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that the physician can add a note to a lab result and mark it confirmed
```
  - new:
```
Verify that the physician can add a note to a lab result and mark it "Reviewed", with results listed newest first and no superseded marking
```
- **modify** TS-CDS-019 (provider / 06 Clinical Decision Support) column F
  - old:
```
1. Add a note to the lab result
2. Mark the result confirmed
3. Reopen the case
```
  - new:
```
1. Add a note to the latest lab result
2. Mark it Reviewed
3. Reopen the case and read the lab list
```
- **modify** TS-CDS-019 (provider / 06 Clinical Decision Support) column G
  - old:
```
Note: "Lipid panel reviewed, LDL at goal per patient report"
```
  - new:
```
Lipid panels dated 2026-03-10 and 2026-10-02; note "Lipid panel reviewed, LDL at goal per patient report"
```
- **modify** TS-CDS-019 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The note is saved on the lab result
2. The result shows as confirmed
```
  - new:
```
1. The note is saved on the lab result
2. The result shows as "Reviewed"
3. Results are listed newest first and no "superseded" option or label is offered
```

## ECURA-403 — As a Provider, I should be able to see the patient's selected medication pre-filled in the order, so that I do not re-enter it.

### Q1. What does the order show when the patient chose "Let my physician choose"?

**Answer:** No pre-fill. The physician must pick a medication from the condition's list before Approve is enabled.

- **modify** TS-ERX-002 (provider / 07 Prescription Management) column H
  - old:
```
1. The order shows the agreed behaviour for "Let my physician choose" (no pre-fill or a default medication — TBD, OQ-w3-01)
2. The physician can choose a medication from the condition list before approving
```
  - new:
```
1. Nothing is pre-filled in the order
2. Approve stays disabled until the physician picks a medication from the condition list
3. Once a medication is picked, Approve is enabled
```
- **modify** TS-VIS-042 (provider / 05 Visit Actions) column D
  - old:
```
Verify what the approval does when the patient chose "Let my physician choose" and no medication is set
```
  - new:
```
Verify that approval is blocked when the patient chose "Let my physician choose" until the physician picks a medication
```
- **modify** TS-VIS-042 (provider / 05 Visit Actions) column F
  - old:
```
1. Open the case and leave the prescription order empty
2. Tick the acknowledgment
3. Try Approve & Prescribe
4. Record what is shown
```
  - new:
```
1. Open the case and leave the prescription order empty
2. Tick the acknowledgment
3. Try Approve & Prescribe
4. Pick a medication from the condition list
```
- **modify** TS-VIS-042 (provider / 05 Visit Actions) column H
  - old:
```
1. No empty prescription is transmitted and no charge is made for an empty order
2. The exact behaviour (blocked, or a default medication) matches the confirmed rule (TBD — OQ-w2-27)
```
  - new:
```
1. With no medication chosen Approve & Prescribe stays disabled; no empty prescription is transmitted and no charge is made
2. After a medication is picked from the condition list, Approve & Prescribe is enabled
```

### Q2. What is shown if a listed medication has no NDC or is discontinued in ScriptSure?

**Answer:** A medication without an NDC cannot be in the library, and a discontinued one is not offered in new visits (ECURA-62 Q2). If it was discontinued after the patient submitted, the pre-fill shows "Discontinued – choose another medication" and the physician must pick another before approving.

- **modify** TS-ERX-029 (provider / 07 Prescription Management) column H
  - old:
```
1. The medication sent to ScriptSure matches the listed medication's NDC ID
2. A listed medication with no NDC or discontinued in ScriptSure follows the agreed handling (TBD, OQ-w3-02)
```
  - new:
```
1. The medication sent to ScriptSure matches the listed medication's NDC ID
2. Every listed medication carries an NDC (one without an NDC cannot be in the library), and a discontinued medication is not offered in new visits
```
- **add** TS-ERX-069 (provider / 07 Prescription Management) after TS-ERX-029
  - A: TS-ERX-069
  - B: Pre-filled Order
  - C: Functional
  - D: Verify that a medication discontinued in ScriptSure after the patient submitted shows "Discontinued – choose another medication" and must be replaced before approval
  - E: A pending visit whose selected medication was discontinued after submission
  - F: 1. Open the order ⏎ 2. Read the pre-filled medication ⏎ 3. Try to approve ⏎ 4. Choose another medication from the list and approve
  - G: Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; selected medication discontinued in the ScriptSure sandbox after submission
  - H: 1. The pre-fill shows "Discontinued – choose another medication" ⏎ 2. Approve is disabled until another medication is picked ⏎ 3. The replacement is transmitted; the discontinued medication is never sent
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-404 — As a Provider, I should be able to change the medication, strength, directions, quantity or duration before the prescription is transmitted, so that the prescription fits the patient.

### Q2. Can the clinician prescribe a medication that is not on the condition's list?

**Answer:** Yes, any non-controlled medication from the Medication Library, with a required reason. Allergy-greyed medications stay blocked (ECURA-397).

- **modify** TS-ERX-057 (provider / 07 Prescription Management) column D
  - old:
```
Verify that prescribing an off-list medication from the formulary requires a reason, records it on the visit and notifies the patient
```
  - new:
```
Verify that any non-controlled Medication Library medication off the condition's list can be prescribed with a required reason, while allergy-greyed medications stay blocked
```
- **modify** TS-ERX-057 (provider / 07 Prescription Management) column E
  - old:
```
A pending UTI visit; Edit Rx open
```
  - new:
```
A pending UTI visit for a patient with a sulfa allergy; Edit Rx open
```
- **modify** TS-ERX-057 (provider / 07 Prescription Management) column F
  - old:
```
1. Search the formulary and choose a medication not on the UTI list
2. Try to approve without a reason
3. Enter a short reason and approve
4. Open the visit record, the patient's notifications and the End of Visit Summary
```
  - new:
```
1. Search the Medication Library for Bactrim DS
2. Choose a non-controlled medication not on the UTI list
3. Try to approve without a reason
4. Enter a short reason and approve
5. Open the visit record, the patient's notifications and the End of Visit Summary
```
- **modify** TS-ERX-057 (provider / 07 Prescription Management) column G
  - old:
```
Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; reason: "Patient reports prior treatment failure"
```
  - new:
```
Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio, sulfa allergy; reason: "Patient reports prior treatment failure"
```
- **modify** TS-ERX-057 (provider / 07 Prescription Management) column H
  - old:
```
1. Approval is blocked without a reason
2. The reason is stored on the visit
3. The patient is notified of the change
4. The End of Visit Summary shows the off-list medication's information (E-1106-06)
```
  - new:
```
1. Bactrim DS is greyed out for the sulfa allergy and cannot be selected
2. Approval is blocked without a reason
3. The reason is stored on the visit
4. The patient is notified of the change
5. The End of Visit Summary shows the off-list medication's information (E-1106-06)
```
- **modify** TS-ERX-032 (provider / 07 Prescription Management) column H
  - old:
```
1. Edit Rx offers the condition's list and a searchable formulary; no controlled medication is offered
2. A controlled medication sent through the request is refused and the order is unchanged
3. An off-list medication sent without a reason is refused and the order is unchanged (E-1106-06)
```
  - new:
```
1. Edit Rx offers the condition's list and a search of the Medication Library; no controlled medication is offered
2. A controlled medication sent through the request is refused and the order is unchanged
3. An off-list medication sent without a reason is refused and the order is unchanged (E-1106-06)
```

### Q3. Should editing return to the order for a separate Approve & Prescribe, or does "Confirm & send updated prescription" approve and send in one step?

**Answer:** One step: "Confirm & send updated prescription" approves and sends.

- **modify** TS-ERX-034 (provider / 07 Prescription Management) column D
  - old:
```
Verify what happens after "Confirm & send updated prescription"
```
  - new:
```
Verify that "Confirm & send updated prescription" approves and sends in one step
```
- **modify** TS-ERX-034 (provider / 07 Prescription Management) column F
  - old:
```
1. Confirm the replacement
2. Note whether the prescription is transmitted at once or the order returns for Approve & Prescribe
```
  - new:
```
1. Confirm the replacement with "Confirm & send updated prescription"
2. Read the visit status, the charge and the transmission
```
- **modify** TS-ERX-034 (provider / 07 Prescription Management) column H
  - old:
```
1. The behaviour matches the agreed flow (one-step approve and transmit vs return to the order — TBD, OQ-w3-05)
2. In either flow the card is charged before any transmission
```
  - new:
```
1. The visit is approved and the updated prescription transmitted in one step, with no separate Approve & Prescribe
2. The card is charged before the transmission
```

## ECURA-406 — As a Provider, I should be able to see the patient's selected pharmacy with its address and contact details, so that the prescription goes to the right place.

### Q1. Is the pharmacy's fax number shown to the clinician?

**Answer:** Yes, with address and phone, from the ScriptSure directory.

- **modify** TS-ERX-009 (provider / 07 Prescription Management) column G
  - old:
```
Pharmacy: Riverside Pharmacy, 1420 High St, Columbus, OH 43215, (614) 555-0110
```
  - new:
```
Pharmacy: Riverside Pharmacy, 1420 High St, Columbus, OH 43215, (614) 555-0110, fax (614) 555-0111
```
- **modify** TS-ERX-009 (provider / 07 Prescription Management) column H
  - old:
```
1. The pharmacy card shows name, street address, phone and opening hours
2. The confirm dialog shows the same pharmacy name, address and phone
```
  - new:
```
1. The pharmacy card shows name, street address, phone, fax and opening hours from the ScriptSure directory
2. The confirm dialog shows the same pharmacy name, address and phone
```
- **modify** TS-ERX-038 (provider / 07 Prescription Management) column H
  - old:
```
1. The stored pharmacy has name, address and NCPDP identifier
2. Whether the fax number is shown to the physician is TBD — OQ-w3-07
```
  - new:
```
1. The stored pharmacy has name, address and NCPDP identifier
2. The fax number is stored and shown to the physician with the address and phone
```

## ECURA-408 — As a Provider, I should be able to see each prescription's transmission status and time, so that I can confirm the pharmacy received it.

### Q1. What is the full transmission status list and wording, and which statuses does the e-prescribing vendor return?

**Answer:** Pending, Sent, Received by pharmacy (if ScriptSure returns it), Failed, Cancelled, Replaced. Thinkitive to confirm which acknowledgements ScriptSure returns.

- **modify** TS-ERX-015 (provider / 07 Prescription Management) column H
  - old:
```
1. The steps appear in order: Card charged, Prescription queued, Sent to Riverside Pharmacy, Received by pharmacy
2. A received prescription shows its RX number
3. The full status list (failed, cancelled, replaced, picked up) is TBD — OQ-w3-10
```
  - new:
```
1. The steps appear in order: Card charged, Prescription queued, Sent to Riverside Pharmacy, Received by pharmacy
2. A received prescription shows its RX number
3. Status values are Pending, Sent, Received by pharmacy (when ScriptSure returns it), Failed, Cancelled and Replaced
4. No picked-up status is shown
```

### Q2. Does Phase 1 show a picked-up status?

**Answer:** No, unless ScriptSure provides pickup data; then it is added later.

- covered already: provider TS-ERX-015 (updated under Q1) — no picked-up status in Phase 1

## ECURA-409 — As a Provider, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly.

### Q1. Does the automatic retry apply now that the charge happens first?

**Answer:** No automatic retry. A failed transmission is flagged and the physician resends, changes the pharmacy or cancels; the charge stays in place while the physician acts.

- **modify** TS-ERX-016 (provider / 07 Prescription Management) column D
  - old:
```
Verify that a failed transmission shows a failed status and the failure is shown to the physician
```
  - new:
```
Verify that a failed transmission is flagged to the physician with no automatic retry, and the charge stays in place
```
- **modify** TS-ERX-016 (provider / 07 Prescription Management) column F
  - old:
```
1. Approve and transmit
2. Wait for the result
3. Open the case
```
  - new:
```
1. Approve and transmit
2. Wait for the result
3. Open the queue and the case
4. Check the physician's email, the eRx sandbox send attempts and the payment record
```
- **modify** TS-ERX-016 (provider / 07 Prescription Management) column H
  - old:
```
1. The prescription shows a failed status on the case
2. The physician is shown the failure
3. The card was charged at approval and one automatic retry runs before the failure is shown; the physician then gets Resend, Change pharmacy and Cancel, and an unresolved failure is refunded in full ($39.99)
```
  - new:
```
1. The prescription shows a Failed status on the case and a red "Transmission failed" badge in the queue
2. The physician receives an email about the failure; the patient is not told while the physician acts
3. Only one send attempt is made: there is no automatic retry
4. The $39.99 charge stays in place and the physician gets Resend, Change pharmacy and Cancel
5. The physician sees "The prescription could not be sent to the pharmacy. Resend it, change the pharmacy or cancel."
```

### Q2. How is the clinician alerted to a failure, and is the patient told?

**Answer:** A red "Transmission failed" badge in the queue plus an email to the physician. The patient is told only if the prescription is cancelled (with the refund).

- covered already: provider TS-ERX-016 (updated under Q1), TS-ERX-019 (updated under Q3) — red badge and physician email; patient told only on cancellation with the refund

### Q3. Does cancelling refund automatically or create a refund for the administrator to approve?

**Answer:** It opens the refund pre-filled "Unresolved transmission failure" for the Super Admin to confirm (at launch the same person).

- **modify** TS-ERX-019 (provider / 07 Prescription Management) column D
  - old:
```
Verify that cancelling a prescription after an unresolved failure makes the visit qualify for a full refund
```
  - new:
```
Verify that cancelling a prescription after an unresolved failure opens a refund pre-filled "Unresolved transmission failure" for the Super Admin to confirm
```
- **modify** TS-ERX-019 (provider / 07 Prescription Management) column E
  - old:
```
A charged visit with a failed prescription
```
  - new:
```
A charged visit with a failed prescription; Super Admin signed in
```
- **modify** TS-ERX-019 (provider / 07 Prescription Management) column F
  - old:
```
1. Select Cancel on the failed prescription
2. Read the visit status and payment status
```
  - new:
```
1. Select Cancel on the failed prescription
2. Read the refund that opens
3. Confirm the refund
4. Read the visit status and payment status
5. Check the patient's notifications
```
- **modify** TS-ERX-019 (provider / 07 Prescription Management) column H
  - old:
```
1. The prescription is cancelled
2. The visit qualifies for a full refund of $39.99
3. Whether the refund is automatic or waits for approval, and the visit outcome recorded, are TBD — OQ-w3-12
```
  - new:
```
1. The prescription is cancelled
2. A $39.99 refund opens pre-filled with the reason "Unresolved transmission failure" for the Super Admin to confirm; it is not issued automatically
3. After confirmation the status reads "Cancelled – refunded"
4. The patient is told of the cancellation and the refund
```

### Q4. What status is recorded after a cancel?

**Answer:** "Cancelled – refunded".

- covered already: provider TS-ERX-019 (updated under Q3) — "Cancelled – refunded"

## ECURA-410 — As a Provider, I should be able to maintain the pharmacy note for each condition within 210 characters, never naming a drug, dose or quantity, so that every prescription carries compliant pharmacy text.

### Q3. Does the 210-character limit include the auto-added statute and universal footer?

**Answer:** Yes. 210 is the whole notes field as sent; the editor shows the characters left after statute and footer.

- **modify** TS-ERX-051 (provider / 07 Prescription Management) column D
  - old:
```
Verify that the pharmacy note accepts at most 210 characters
```
  - new:
```
Verify that the 210-character pharmacy note limit covers the whole notes field as sent, statute and footer included, and the editor shows the characters left
```
- **modify** TS-ERX-051 (provider / 07 Prescription Management) column F
  - old:
```
1. Enter 209 characters and save
2. Enter 210 characters and save
3. Try to enter 211 characters
```
  - new:
```
1. Open a condition's pharmacy note and read the characters-left counter
2. Enter text that fills the characters left and save
3. Try one more character
4. Approve a visit and count the characters of the notes field sent
```
- **modify** TS-ERX-051 (provider / 07 Prescription Management) column G
  - old:
```
Generated text of 209, 210 and 211 characters
```
  - new:
```
Statute and footer added automatically (text pending — OQ-w3-16); note text at and one over the characters left
```
- **modify** TS-ERX-051 (provider / 07 Prescription Management) column H
  - old:
```
1. 209 and 210 characters are saved
2. The 211th character is not accepted
3. Whether the limit includes the statute and footer is TBD — OQ-w3-14
```
  - new:
```
1. The editor shows the characters left after the statute and footer
2. A note that fills the characters left saves; one more character is not accepted
3. The notes field sent to the pharmacy is at most 210 characters in total
```
- **modify** TS-RUL-051 (provider / 13 Rules Configurations) column D
  - old:
```
Verify that a pharmacy note is limited to 210 characters
```
  - new:
```
Verify that a pharmacy note is limited to 210 characters including the auto-added statute and footer
```
- **modify** TS-RUL-051 (provider / 13 Rules Configurations) column F
  - old:
```
1. Enter 209 characters and save
2. Enter 210 and save
3. Try 211 (type and paste)
```
  - new:
```
1. Read the characters-left counter
2. Enter a note that fills the characters left and save
3. Try one more character (type and paste)
```
- **modify** TS-RUL-051 (provider / 13 Rules Configurations) column G
  - old:
```
209, 210, 211-character notes
```
  - new:
```
Notes at and one over the characters left after the statute and footer
```
- **modify** TS-RUL-051 (provider / 13 Rules Configurations) column H
  - old:
```
1. 209 and 210 save
2. 211 is not accepted by the field
```
  - new:
```
1. The field counts the statute and footer within the 210 characters and shows the characters left
2. A note filling the characters left saves
3. One character more is not accepted
```

### Q4. Should the system block a note that names a drug, dose or quantity, given the Pharmacy Toolkit's substitution template names drugs?

**Answer:** Yes, block saving when the note contains a Medication Library drug name or a dose/quantity pattern, with "Pharmacy notes can't include a drug name, dose or quantity."

- **modify** TS-ERX-021 (provider / 07 Prescription Management) column D
  - old:
```
Verify that a pharmacy note that names a drug, dose or quantity is saved (writing guideline, not a block) and the 210-character limit still applies
```
  - new:
```
Verify that a pharmacy note naming a Medication Library drug, a dose or a quantity cannot be saved
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column F
  - old:
```
1. Enter a note naming a drug, a dose and a quantity
2. Save it
3. Approve a visit for that condition and read the note on the prescription
4. Enter a 211-character note naming a drug and try to save
```
  - new:
```
1. Enter a note naming a drug and try to save
2. Enter a note with a dose and try to save
3. Enter a note with a quantity and try to save
4. Enter a note with none of them and save
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column G
  - old:
```
Note: "If out of stock, nitrofurantoin macrocrystals 100 mg may be substituted. Dispense 14 capsules."; 211-character note (synthetic)
```
  - new:
```
Notes: "If out of stock, nitrofurantoin may be substituted."; "Use the 100 mg strength if available."; "Dispense 14 capsules."; "Asynchronous telehealth encounter. Dispense as written per listed directions."
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column H
  - old:
```
1. The note naming a drug, dose and quantity is saved and is not blocked
2. The prescription carries the note as saved
3. The 211-character note is not accepted (210-character limit)
```
  - new:
```
1. Each of the first three notes is refused with "Pharmacy notes can't include a drug name, dose or quantity."
2. The stored note is unchanged after each refusal
3. The note with no drug, dose or quantity saves
```

### Q5. What is the statute text per state and the exact footer wording?

**Answer:** Open: Dr. Perez to provide the statute text for each launch state and the universal footer wording (asynchronous encounter, no phone clarifications, fax and platform contact).

- open — no scenario change

## ECURA-411 — As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction.

### Q1. How is a correction documented on the locked chart note?

**Answer:** As an automatic addendum naming the cancelled and the replacement prescription, with reason and time.

- **modify** TS-ERX-025 (provider / 07 Prescription Management) column H
  - old:
```
1. The original prescription remains visible marked cancelled/replaced
2. The audit trail records the change with its reason
3. How the locked chart note documents the correction is TBD — OQ-w3-18
```
  - new:
```
1. The original prescription remains visible marked cancelled/replaced
2. The audit trail records the change with its reason
3. The locked chart note gets an automatic addendum naming the cancelled and the replacement prescription, with the reason and time
```

### Q2. Does the eRx vendor support cancellation messages?

**Answer:** Use ScriptSure's cancel-prescription message; Thinkitive to confirm support with the vendor.

- **modify** TS-ERX-024 (provider / 07 Prescription Management) column H
  - old:
```
1. The pharmacy receives the cancellation
2. The pharmacy receives the replacement
3. Whether the eRx vendor supports cancellation messages is TBD — OQ-w3-17
```
  - new:
```
1. The pharmacy receives the cancellation
2. The pharmacy receives the replacement
3. The cancellation is sent as ScriptSure's cancel-prescription message (vendor support to be confirmed by Thinkitive)
```

### Q3. Does any extra charge or refund apply to a correction?

**Answer:** No. A correction is part of the same visit.

- **modify** TS-ERX-023 (provider / 07 Prescription Management) column H
  - old:
```
1. The original prescription is cancelled with the pharmacy
2. The replacement is transmitted
3. A transmitted prescription is never locked against correction
```
  - new:
```
1. The original prescription is cancelled with the pharmacy
2. The replacement is transmitted
3. A transmitted prescription is never locked against correction
4. No extra charge and no refund result; the correction is part of the same visit
```

### Q5. Can a correction send the replacement to a different pharmacy?

**Answer:** Yes, when the patient asked for it or the first pharmacy cannot fill it.

- **add** TS-ERX-070 (provider / 07 Prescription Management) after TS-ERX-023
  - A: TS-ERX-070
  - B: Correct a Sent Prescription
  - C: Functional
  - D: Verify that a correction can send the replacement to a different pharmacy when the patient asked for it or the first pharmacy cannot fill it
  - E: A transmitted prescription; the patient has messaged that the first pharmacy cannot fill it
  - F: 1. Select Correct prescription ⏎ 2. Change the pharmacy and enter the reason ⏎ 3. Confirm "Cancel & send replacement" ⏎ 4. Check both pharmacies in the eRx sandbox and read the visit
  - G: Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; Riverside Pharmacy, 1420 High St, Columbus, OH 43215 → Lakeview Drug, 88 Oak Ave, Columbus, OH 43206; reason "First pharmacy cannot fill"
  - H: 1. Riverside Pharmacy receives the cancellation ⏎ 2. Lakeview Drug receives the replacement ⏎ 3. The visit shows Lakeview Drug as the pharmacy and the reason is recorded
  - I: P1
  - J: Manual
  - N: M2

## ECURA-412 — As a Provider, I should be able to change the patient's pharmacy during review, up until the prescription is transmitted, so that I can act on a patient's request without delaying their visit.

### Q2. Where does the clinician's pharmacy search look: the patient's current location, home address or a typed address?

**Answer:** Around the visit's current pharmacy ZIP by default; the clinician can type any ZIP or address.

- **modify** TS-ERX-010 (provider / 07 Prescription Management) column F
  - old:
```
1. Select Change on the pharmacy card
2. Read the list of pharmacies
3. Select another pharmacy
4. Open the approve confirmation and transmit
```
  - new:
```
1. Select Change on the pharmacy card
2. Read the list of pharmacies
3. Type another ZIP and search
4. Select another pharmacy
5. Open the approve confirmation and transmit
```
- **modify** TS-ERX-010 (provider / 07 Prescription Management) column H
  - old:
```
1. The list shows nearby pharmacies closest first with name, address, phone, hours and distance, and marks the current one
2. The new pharmacy replaces the old one on the visit
3. The approve confirmation and the transmission use the new pharmacy
```
  - new:
```
1. The list shows pharmacies around the visit's current pharmacy ZIP by default, closest first, with name, address, phone, hours and distance, and marks the current one
2. Typing another ZIP or an address searches around it
3. The new pharmacy replaces the old one on the visit
4. The approve confirmation and the transmission use the new pharmacy
```

## ECURA-416 — As a Provider, I should be able to work physician-review and reopened threads in a structured inbox with search, quick filters, unread markers, category tags and reference numbers, with the visit context beside them, so that no patient concern is missed.

### Q1. What is the inbox sort order?

**Answer:** Priority threads first, then oldest first.

- **modify** TS-MSG-037 (provider / 08 Messaging) column D
  - old:
```
Verify that topics the Messaging Reference marks priority carry Priority in the inbox, and check the sort order once the rule is confirmed
```
  - new:
```
Verify that topics the Messaging Reference marks priority carry Priority in the inbox and that priority threads are listed first, then oldest first
```
- **modify** TS-MSG-037 (provider / 08 Messaging) column G
  - old:
```
Threads aged 10 min, 2 h, 1 day; one rash topic
```
  - new:
```
Threads aged 10 min (rash topic), 2 h and 1 day (non-priority topics)
```
- **modify** TS-MSG-037 (provider / 08 Messaging) column H
  - old:
```
1. The rash thread (Side effect – rash, ESCALATE PRIORITY in the Messaging Reference) carries Priority; threads on non-priority topics do not
2. Order follows the confirmed rule (oldest first or priority first — OQ-w4-01)
```
  - new:
```
1. The rash thread (Side effect – rash, ESCALATE PRIORITY in the Messaging Reference) carries Priority; threads on non-priority topics do not
2. The rash thread is listed first, then the 1-day thread, then the 2-hour thread
```

## ECURA-417 — As a Provider, I should be able to reply to a thread from a template or with my own text, so that I answer common questions consistently.

### Q1. Is there a length limit on a clinician reply?

**Answer:** 2,000 characters.

- **modify** TS-MSG-045 (provider / 08 Messaging) column D
  - old:
```
Verify how a very long physician reply is handled once a length limit is confirmed
```
  - new:
```
Verify that a physician reply accepts up to 2,000 characters
```
- **modify** TS-MSG-045 (provider / 08 Messaging) column F
  - old:
```
1. Type a 2,000-character reply
2. Select Send reply
3. Read the reply in the patient portal
```
  - new:
```
1. Type a 2,000-character reply and send
2. Read it in the patient portal
3. Try to type or paste a 2,001-character reply
```
- **modify** TS-MSG-045 (provider / 08 Messaging) column G
  - old:
```
Reply: 2,000 characters of plain text
```
  - new:
```
Replies of 2,000 and 2,001 characters of plain text
```
- **modify** TS-MSG-045 (provider / 08 Messaging) column H
  - old:
```
1. The reply is accepted or limited exactly as the confirmed limit states (no limit stated for clinician replies — OQ-w4-06)
2. Any text sent arrives complete
```
  - new:
```
1. The 2,000-character reply is sent and arrives complete
2. The 2,001st character is not accepted, with the limit shown
```
- **modify** TS-MSG-110 (provider / 08 Messaging) column G
  - old:
```
Replies at zero, one and the maximum length, and one character over
```
  - new:
```
Replies of zero, one and 2,000 characters, and one of 2,001
```

## ECURA-418 — As a Provider, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window.

### Q1. Does resolving a thread without a reply need a reason, and what are the options?

**Answer:** No reason required; the thread shows "Resolved without a reply".

- **modify** TS-MSG-057 (provider / 08 Messaging) column D
  - old:
```
Verify whether Resolve without a reply asks for a reason once confirmed
```
  - new:
```
Verify that Resolve without a reply asks for no reason and the thread shows "Resolved without a reply"
```
- **modify** TS-MSG-057 (provider / 08 Messaging) column F
  - old:
```
1. Select Resolve without a reply
2. Note any reason prompt and its options
```
  - new:
```
1. Select Resolve without a reply
2. Note any reason prompt
3. Open the thread under All
```
- **modify** TS-MSG-057 (provider / 08 Messaging) column H
  - old:
```
1. A reason is or is not required as confirmed (OQ-w4-09)
```
  - new:
```
1. No reason is asked
2. The thread shows "Resolved without a reply"
```

## ECURA-419 — As a Provider, I should be able to send the patient a structured clarification request, so that I get the missing information before I decide.

### Q1. What does a "structured" clarification request contain?

**Answer:** Preset questions with preset answer sets (the design's five templates) and/or the physician's own typed questions, plus an optional photo request. The patient picks a preset answer, or replies in free text (max 1,000 characters) to a typed question.

- **modify** TS-MSG-011 (provider / 08 Messaging) column F
  - old:
```
1. Select Request Clarification
2. Pick a preset question
3. Add one own question with Add question
4. Select Send question to patient
```
  - new:
```
1. Select Request Clarification
2. Pick a preset question with its preset answer set
3. Add one own question with Add question
4. Add a photo request
5. Select Send question to patient
```
- **modify** TS-MSG-011 (provider / 08 Messaging) column H
  - old:
```
1. Preset and own questions can both be added
2. "Question sent" is shown
```
  - new:
```
1. Preset questions carry their preset answer sets; own questions can be added; the photo request is optional
2. "Question sent" is shown
3. The patient sees the preset answers to pick from, a free-text box for the own question and the photo request
```
- **add** TS-CLAR-023 (patient / 09 Visit Management) after TS-CLAR-007
  - A: TS-CLAR-023
  - B: Clarification
  - C: Functional
  - D: A free-text reply to the physician's own typed question accepts up to 1,000 characters, while a preset question offers its preset answers
  - E: Clarification with one preset question and one own typed question
  - F: 1. Pick a preset answer for question one ⏎ 2. For the typed question enter 999, then 1,000 characters ⏎ 3. Try to enter or paste 1,001 characters ⏎ 4. Send and check what the Physician receives
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; typed question "How many days have you had the burning?"; replies of 999, 1,000 and 1,001 characters
  - H: The preset question offers its preset answers; the typed question takes free text; 999 and 1,000 characters are accepted and reach the Physician intact; the 1,001st character cannot be entered or is refused.
  - I: P2
  - J: Automatable
  - N: M2

### Q2. How many questions per request and how many clarification rounds per visit?

**Answer:** Up to 3 questions per request and 2 rounds per visit.

- **modify** TS-MSG-065 (provider / 08 Messaging) column D
  - old:
```
Verify the maximum number of questions per request and of clarification rounds per visit once confirmed
```
  - new:
```
Verify that a clarification request holds up to 3 questions and a visit allows 2 clarification rounds
```
- **modify** TS-MSG-065 (provider / 08 Messaging) column F
  - old:
```
1. Add questions until no more can be added
2. After a reply, try to send a second and third request
```
  - new:
```
1. Add questions until no more can be added
2. Send the request and, after the reply, send a second request
3. After the second reply, try to send a third
```
- **modify** TS-MSG-065 (provider / 08 Messaging) column G
  - old:
```
Limits: not stated (OQ-w4-10)
```
  - new:
```
Limits: 3 questions per request, 2 rounds per visit
```
- **modify** TS-MSG-065 (provider / 08 Messaging) column H
  - old:
```
1. Limits match the confirmed rule
```
  - new:
```
1. A fourth question cannot be added
2. The second round can be sent
3. A third round cannot be sent
```

## ECURA-420 — As a Provider, I should be able to have each patient message checked first for an emergency, then answered automatically when a matching template exists, and otherwise routed to me, so that I can manage message volume as a solo physician.

### Q1. Are the "4 hours" for Rx not received counted from visit submission (call) or from prescription sent time (Messaging Reference)?

**Answer:** From the prescription sent time.

- **modify** TS-MSG-072 (provider / 08 Messaging) column E
  - old:
```
An approved visit with a transmitted prescription
```
  - new:
```
An approved visit with a transmitted prescription; prescription sent at 10:00 AM ET
```
- **modify** TS-MSG-072 (provider / 08 Messaging) column F
  - old:
```
1. Send the message at 3 h 59 min
2. Send the message at 4 h 00 min
3. Read the replies and the inbox
```
  - new:
```
1. Send the message 3 h 59 min after the prescription was sent
2. Send the message 4 h 00 min after it was sent
3. Read the replies and the inbox
```
- **modify** TS-MSG-072 (provider / 08 Messaging) column G
  - old:
```
4-hour start: submission or prescription sent time (OQ-w4-12)
```
  - new:
```
4-hour start: the prescription sent time, not the visit submission time
```
- **modify** TS-MSG-118 (provider / 08 Messaging) column F
  - old:
```
1. As a patient, send a message on an intake-routed topic
2. Read the reply and try to write again in the same thread
3. As the physician, check notifications, Intake-routed and Needs reply
4. As another patient, send "prescription has not arrived" 4 h 05 min after approval
```
  - new:
```
1. As a patient, send a message on an intake-routed topic
2. Read the reply and try to write again in the same thread
3. As the physician, check notifications, Intake-routed and Needs reply
4. As another patient, send "prescription has not arrived" 4 h 05 min after the prescription was sent
```
