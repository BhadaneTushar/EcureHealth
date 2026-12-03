# Scenario changes from agreed answers — preview 4 (2026-12-02)

**Totals:** 56 cell modifies across 21 scenarios, 5 adds. Provider book: 2 modifies / 1 adds; patient book: 54 modifies / 4 adds.

Scope: the 11 keys in `outputs/user-stories-agent/2026-12-01-questions-triage/scenario-pending-unique.txt`. Answers already reflected in the live text (incl. the earlier batches `scenario-changes.full.json` and `scenario-changes.batch3.json`) and answers starting "Open:" are left out. Old text is the live text from `live-snapshot.json` (fresh snapshot). Applier: `apply-live.js` (dry run only; nothing written).

Not changed (Open): ECURA-305 Q1 (add-on note price), ECURA-320 Q1 (off-medication / last-fill thresholds). ECURA-227 Q2–Q3 were applied in batch 3; TS-AUTH-005 and TS-AUTH-064 (held back then) are updated here.

## ECURA-227

### Q1. How does a patient who closed the page or lost the email reach the code screen again (e.g. from Sign in by entering the email)?

**Answer:** A "Resend activation code" link on Sign in: the patient enters their email and a new code is sent; the screen always says "If an account is waiting for activation, we've sent a new code." (nothing reveals whether an account exists). The password is set after the code, so there is no password-based route.

- **modify** TS-AUTH-005 (patient / 02 Account & Identity) column D
  - old:
```
Patient whose account is still Pending activation is told to activate with the emailed code
```
  - new:
```
A Pending activation account has no password yet, so signing in with its email and any password gets the generic error and no hint that the account exists
```
- **modify** TS-AUTH-005 (patient / 02 Account & Identity) column F
  - old:
```
1. Open sign-in
2. Enter the email and any password
3. Submit
4. Check the message
```
  - new:
```
1. Open sign-in
2. Enter the pending account's email and any password
3. Submit
4. Check the message and find the "Resend activation code" link
```
- **modify** TS-AUTH-005 (patient / 02 Account & Identity) column H
  - old:
```
"Activate your account using the code we emailed you." shows; the patient is not signed in.
```
  - new:
```
"Email or password is incorrect." shows, the same as for an unregistered email; the patient is not signed in and nothing reveals that a pending account exists. The way back to activation is the "Resend activation code" link on Sign in; the password is set after the code, so there is no password-based route.
```
- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column D
  - old:
```
A patient who closed the activation page can reach the code screen again without contacting the practice
```
  - new:
```
A patient who closed the activation page or lost the email gets a new code through "Resend activation code" on Sign in
```
- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column E
  - old:
```
Account pending activation; activation page closed
```
  - new:
```
Account pending activation; activation page closed and activation email deleted
```
- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column F
  - old:
```
1. Close the activation page without entering the code
2. Open the portal sign-in page fresh
3. Enter the patient email
4. Follow the route offered back to the code screen
```
  - new:
```
1. Open the portal sign-in page fresh
2. Select "Resend activation code"
3. Enter the patient email and submit
4. Read the screen message
5. Open the new email, enter the new code and set a password
```
- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column G
  - old:
```
Pending-activation email address
```
  - new:
```
Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187, daniel.okafor@example.net (Pending activation)
```
- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column H
  - old:
```
The patient reaches the code screen again and completes activation unaided; a patient who typed a wrong email has a defined route to correct it (open).
```
  - new:
```
The screen says "If an account is waiting for activation, we've sent a new code."; a new code arrives and earlier codes stop working; the new code opens the password step and the patient completes activation unaided. A patient who typed a wrong email repeats the request with the right one.
```
- **modify** TS-AUTH-053 (patient / 02 Account & Identity) column D
  - old:
```
Sign-in page shows the Email field, the Password field and the Forgot password link, each labelled
```
  - new:
```
Sign-in page shows the Email field, the Password field, the Forgot password link and the "Resend activation code" link, each labelled
```
- **modify** TS-AUTH-053 (patient / 02 Account & Identity) column H
  - old:
```
Email, Password and Forgot password are all present and labelled; no control is unlabelled and nothing else on the page invites credentials.
```
  - new:
```
Email, Password, Forgot password and "Resend activation code" are all present and labelled; no control is unlabelled and nothing else on the page invites credentials.
```
- **add** TS-AUTH-085 (patient / 02 Account & Identity) after TS-AUTH-064
  - A: TS-AUTH-085
  - B: Activation
  - C: Security
  - D: "Resend activation code" shows the same message for a pending, an active and an unknown email, and sends a code only to the pending account
  - E: Three emails: one pending activation, one already active, one with no account
  - F: 1. On Sign in select "Resend activation code" ⏎ 2. Submit the pending email, then the active email, then the unknown email ⏎ 3. Compare the three screen messages ⏎ 4. Check the three mailboxes
  - G: Pending: daniel.okafor@example.net; active: maya.thornton@example.com; no account: jordan.ellis@example.org
  - H: All three show "If an account is waiting for activation, we've sent a new code." with identical wording; only the pending account receives a new activation code; the active and unknown addresses receive nothing, so the screen never reveals whether an account exists.
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-278

### Q3. Is the "Other (not listed)" option kept? If chosen, is it a red flag or the C2 "Medication not available for refill" message?

**Answer:** Keep it. Choosing "Other (not listed)" shows "This medication isn't available for refill through Ecura. Please contact your prescribing physician." and the visit ends before payment; nothing is sent to the physician and nothing is charged. (Dr. Perez, call 2026-10-26: medication not in the list does not continue)

- **modify** TS-INTAKE-131 (patient / 04 Condition & Assessment) column D
  - old:
```
An "Other (not listed)" refill medication option is kept or removed, and if kept is handled per the confirmed rule
```
  - new:
```
Choosing "Other (not listed)" in the refill medication list ends the visit before payment with the medication-not-available message
```
- **modify** TS-INTAKE-131 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Look for an other or not-listed option in the medication list
2. If present, select it and enter a medication and dose
3. Continue and note the outcome
```
  - new:
```
1. Open the medication list and find "Other (not listed)"
2. Select it and continue
3. Read the message
4. Check for any ID, pharmacy or payment step, any charge, and the Physician queue
```
- **modify** TS-INTAKE-131 (patient / 04 Condition & Assessment) column G
  - old:
```
Other option with a custom dose
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension; medication "Other (not listed)"
```
- **modify** TS-INTAKE-131 (patient / 04 Condition & Assessment) column H
  - old:
```
The option is absent, or present and routed per the confirmed rule as a red flag or the medication-not-available message; the patient is never charged for a medication Ecura cannot bridge (open).
```
  - new:
```
"Other (not listed)" is in the list; choosing it shows "This medication isn't available for refill through Ecura. Please contact your prescribing physician." and the visit ends; no ID, pharmacy or payment step follows, nothing is sent to the Physician and nothing is charged (Dr. Perez, call 2026-10-26).
```

## ECURA-284

### Q1. Are all three photos required? The client HTN prototype made the label photo optional.

**Answer:** Yes. All three are required: label with patient name, dose and directions, last refill date. (proof images: Dr. Perez email 28-Oct)

- **modify** TS-INTAKE-049 (patient / 04 Condition & Assessment) column H
  - old:
```
0/1/2 → blocked; 3 → continues. (Required vs optional — OQ-s3-20.) (Design currently marks the label photos "Strongly recommended. Without it your physician may follow up before approving." — optional vs required is TBD, OQ-PC-07; test against the AC.)
```
  - new:
```
0/1/2 → blocked; 3 → continues. All three photos are required (label with your name, dose and directions, last refill date — Dr. Perez email 28-Oct); no "Strongly recommended" or optional wording is shown.
```

### Q2. What are the slot labels? Are the same labels used for hyperlipidemia and hypothyroidism (SRS Open Issue 7)?

**Answer:** "Label with your name", "Dose and directions", "Last refill date" — the same for all three refill conditions.

- **modify** TS-INTAKE-047 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Open the photo step
2. Read each slot label, instruction and example
```
  - new:
```
1. Open the photo step
2. Read each slot label, instruction and example
3. Repeat for a hyperlipidemia and a hypothyroidism refill
```
- **modify** TS-INTAKE-047 (patient / 04 Condition & Assessment) column G
  - old:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; Design slot labels (pending AC-EPIC-INTAKE-US-007.1 item 3): "Image 1: Patient name on label", "Image 2: Dose and directions", "Image 3: Last refill date"
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; Priya Raman, DOB 1975-02-17, currently in Georgia, hyperlipidemia, atorvastatin 20 mg once daily; Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily
```
- **modify** TS-INTAKE-047 (patient / 04 Condition & Assessment) column H
  - old:
```
Three slots with distinct label, instructions and example image; the required label content is stated. (Slot labels per condition TBD — OQ-s3-19.)
```
  - new:
```
Three slots labelled "Label with your name", "Dose and directions" and "Last refill date", each with its own instructions and example image; the required label content is stated; the same three labels are used for hypertension, hyperlipidemia and hypothyroidism.
```

### Q3. Which file rules apply: PRD (JPEG/PNG, 10 MB, min 1080 px, blur rejection) or SRS (JPG/PNG/HEIC, 10 MB)?

**Answer:** JPG, PNG or HEIC, max 10 MB, with the CIF v7 automatic quality check (too dark or blurry → retake). No minimum pixel size.

- **modify** TS-INTAKE-051 (patient / 04 Condition & Assessment) column D
  - old:
```
Unsupported or invalid files are not accepted as label photos (non-image, zero-byte, oversize, renamed executable)
```
  - new:
```
Only JPG, PNG or HEIC files up to 10 MB are accepted as label photos; other or invalid files are refused
```
- **modify** TS-INTAKE-051 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Upload a PDF
2. Upload a 0-byte .jpg
3. Upload an image over the size limit
4. Upload an .exe renamed to .jpg
```
  - new:
```
1. Upload a JPG, a PNG and a HEIC
2. Upload a JPG of exactly 10 MB and one of 10 MB + 1 KB
3. Upload a PDF and a 0-byte .jpg
4. Upload an .exe renamed to .jpg
```
- **modify** TS-INTAKE-051 (patient / 04 Condition & Assessment) column G
  - old:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; Design file hint for label photos: "JPG or PNG · Max 10 MB" (rules pending AC-EPIC-INTAKE-US-007.2 item 2) — also test 10 MB vs 10 MB + 1 KB, .heic and .pdf
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; label.jpg 2.4 MB, label.png 3.1 MB, label.heic 1.8 MB, label-10mb.jpg exactly 10 MB, label-big.jpg 10 MB + 1 KB
```
- **modify** TS-INTAKE-051 (patient / 04 Condition & Assessment) column H
  - old:
```
Invalid files are refused with a message and the slot stays empty. Allowed types, size limit, minimum resolution and blur rejection TBD — OQ-s3-21 (PRD JPEG/PNG ≤10 MB, ≥1080 px; SRS adds HEIC).
```
  - new:
```
JPG, PNG and HEIC are accepted, and so is the 10 MB file; the 10 MB + 1 KB file, the PDF, the 0-byte file and the renamed executable are refused with a message naming JPG, PNG or HEIC up to 10 MB, and the slot stays empty.
```
- **modify** TS-INTAKE-132 (patient / 04 Condition & Assessment) column D
  - old:
```
Label photo file type, size and quality rules match the confirmed specification
```
  - new:
```
Label photo quality check: a too-dark or blurry photo asks for a retake; a clear photo is accepted whatever its pixel size
```
- **modify** TS-INTAKE-132 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Upload a JPG, a PNG, a HEIC and a PDF in turn
2. Upload a file just under and just over the size limit
3. Upload a low-resolution and a visibly blurred image
```
  - new:
```
1. Upload a very dark label photo
2. Upload a blurred label photo
3. Retake with a clear photo
4. Upload a clear but small photo
```
- **modify** TS-INTAKE-132 (patient / 04 Condition & Assessment) column G
  - old:
```
JPG, PNG, HEIC, PDF; 9 MB and 12 MB; blurred image
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; label-dark.jpg, label-blurry.jpg, label-clear.jpg 3024×4032, label-small.jpg 640×480
```
- **modify** TS-INTAKE-132 (patient / 04 Condition & Assessment) column H
  - old:
```
Only the confirmed types and sizes are accepted and a blurred or undersized image is handled per the confirmed rule (PRD says JPEG/PNG with minimum resolution and blur rejection, SRS says JPG/PNG/HEIC — open).
```
  - new:
```
The dark and the blurry photo each get the automatic quality message asking for a retake and are not accepted as they are; the clear retake is accepted; the clear 640×480 photo is accepted because there is no minimum pixel size (CIF v7 quality check).
```

## ECURA-287

### Q1. Is the two-per-12-months limit enforced automatically before the visit, decided by the physician (C3 template), or both?

**Answer:** Both. The system checks when the visit starts and stops a third bridge refill for the same condition with the limit message; the physician can still use C3 for edge cases.

- **modify** TS-RET-019 (patient / 04 Condition & Assessment) column D
  - old:
```
The two-refill limit is enforced automatically before the visit, decided by the Physician, or both, per the confirmed rule
```
  - new:
```
The system blocks a third bridge refill for the same condition when the visit starts, and the Physician can still use C3 for edge cases
```
- **modify** TS-RET-019 (patient / 04 Condition & Assessment) column E
  - old:
```
Patient at two approved refills for the condition in 12 months
```
  - new:
```
Patient at two approved refills for the condition in the rolling 12 months; Physician signed in
```
- **modify** TS-RET-019 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start a refill visit for that condition
2. Note whether the system blocks it before any question
3. If not blocked, submit it and open the case in the Provider Portal
```
  - new:
```
1. Start a third HTN refill visit
2. Note whether the system blocks it before any question
3. As Physician, open an HTN refill case under review and check the C3 template
```
- **modify** TS-RET-019 (patient / 04 Condition & Assessment) column G
  - old:
```
Two approved refills in the last 12 months
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; approved refills 2026-03-02 and 2026-07-10; Physician role (project-context Test Credentials)
```
- **modify** TS-RET-019 (patient / 04 Condition & Assessment) column H
  - old:
```
Enforcement matches the confirmed rule: either the patient never reaches the Physician, or the Physician is shown the limit and may issue a short bridge (C3 template implies a Physician determination — open).
```
  - new:
```
The visit is stopped at start with the limit message, so a patient at the limit never reaches the Physician this way; the C3 template stays available to the Physician for edge cases on refill cases under review (Dr. Perez: both).
```

### Q2. Is the 12-month window rolling or a calendar year (SRS Open Issue 5)?

**Answer:** Rolling 12 months from the date of each approved refill. (prototype: "per 12-month period")

- **modify** TS-RET-004 (patient / 04 Condition & Assessment) column D
  - old:
```
Window boundary: oldest of two approved refills exactly 12 months ago vs 12 months + 1 day ago
```
  - new:
```
Rolling 12-month window: an approved refill 12 months + 1 day ago no longer counts, while one from the previous calendar year inside 12 months still counts
```
- **modify** TS-RET-004 (patient / 04 Condition & Assessment) column E
  - old:
```
Two seeded patients
```
  - new:
```
Two seeded HTN patients; test date 2027-01-15
```
- **modify** TS-RET-004 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start an HTN refill for each
```
  - new:
```
1. Start an HTN refill for patient A (approved refills 2026-02-10 and 2026-11-20)
2. Start an HTN refill for patient B (approved refills 2026-01-14 and 2026-11-20)
```
- **modify** TS-RET-004 (patient / 04 Condition & Assessment) column G
  - old:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily
```
  - new:
```
A: Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; B: Michael Turner, DOB 1961-12-02, currently in Ohio, hypertension, amlodipine 5 mg once daily
```
- **modify** TS-RET-004 (patient / 04 Condition & Assessment) column H
  - old:
```
12 months + 1 day → no longer counted (opens). Exactly 12 months and rolling vs calendar year TBD — OQ-s3-30.
```
  - new:
```
A → limit message: both refills are inside the last 12 months although one is from the previous calendar year. B → questionnaire opens: the 2026-01-14 refill is 12 months + 1 day old and no longer counts. The window is rolling 12 months from each approved refill date, not a calendar year.
```
- **modify** TS-CDS-047 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The earlier Ecura prescriptions for the same condition are listed with dates
2. The count of approved bridge refills for the condition in the last 12 months is shown (2)
3. The count matches the prescriptions listed in Visit History
4. The design labels the count "this year"; rolling 12 months vs calendar year is TBD (OQ-VA-10)
```
  - new:
```
1. The earlier Ecura prescriptions for the same condition are listed with dates
2. The count of approved bridge refills for the condition in the last 12 months is shown (2)
3. The count matches the prescriptions listed in Visit History
4. The count covers a rolling 12 months from each approved refill, not the calendar year, so a "this year" label still shows the last-12-months count (ECURA-287)
```
- **modify** TS-CDS-050 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The refill approved 364 days ago is counted
2. The refill approved 366 days ago is not counted
3. The 365-day edge, and rolling 12 months vs calendar year, are TBD (OQ-VA-10)
4. A refill for a different condition never changes the count
```
  - new:
```
1. The refill approved 364 days ago is counted
2. The refill approved 366 days ago is not counted
3. The window is rolling 12 months from each approved refill date, not a calendar year; the result at exactly 365 days is recorded
4. A refill for a different condition never changes the count
```

### Q3. Do only approved refills count, excluding referred, rejected and expired visits?

**Answer:** Yes. Only approved refills (prescription sent) count; referred, rejected and expired visits do not.

- **modify** TS-RET-003 (patient / 04 Condition & Assessment) column H
  - old:
```
Per SRS only approved count → questionnaire opens; rule TBD — OQ-s3-30.
```
  - new:
```
Questionnaire opens: only approved refills (prescription sent) count; referred, rejected and expired refills do not.
```

## ECURA-303

### Q3. Is "up to 5 days from the visit submission date" the same as the 5-consecutive-day maximum (PRD, client HTML), or a separate window?

**Answer:** One rule: a note covers at most 5 consecutive days, and its start date may be up to 3 days before the submission date (e.g. submitted 10 Dec → at most 7–11 Dec). (Dr. Perez, call 2026-10-29; prototype "5 consecutive days maximum")

- **modify** TS-INTAKE-089 (patient / 04 Condition & Assessment) column H
  - old:
```
4/5 ok; 6 blocked; equal/before → exact message. How days are counted (return date inclusive?) and the "5 days from submission" rule — OQ-s3-40. (Design labels the dates "First day of absence" / "Last day of absence" and disables Continue when both are the same day instead of showing the message; inclusive last day vs return date, and single-day notes, are TBD — OQ-PC-05.)
```
  - new:
```
4/5 ok; 6 blocked; equal/before → exact message. A note covers at most 5 consecutive days and its first day may be up to 3 days before submission; this is one rule, not a separate window from the submission date (Dr. Perez, call 2026-10-29). (Design labels the dates "First day of absence" / "Last day of absence" and disables Continue when both are the same day instead of showing the message; inclusive last day vs return date, and single-day notes, are TBD — OQ-PC-05.)
```
- **add** TS-INTAKE-176 (patient / 04 Condition & Assessment) after TS-INTAKE-089
  - A: TS-INTAKE-176
  - B: Standalone note visit
  - C: Functional
  - D: Widest note window: for a note submitted on 10 Dec, 7–11 Dec is accepted; 7–12 Dec and 6–10 Dec are refused
  - E: Dates step of a standalone note; submission date 2026-12-10 (test clock)
  - F: 1. Enter first day 2026-12-07 and last day 2026-12-11 and continue ⏎ 2. Go back and change the last day to 2026-12-12 ⏎ 3. Enter first day 2026-12-06 and last day 2026-12-10
  - G: Jordan Ellis, DOB 1994-03-30, currently in Ohio, employer "Lakeview Logistics", supervisor "Karen Hale"
  - H: 7–11 Dec (5 consecutive days starting 3 days before submission) is accepted; 7–12 Dec is refused as longer than 5 days; 6–10 Dec is refused as starting more than 3 days before submission (Dr. Perez, call 2026-10-29).
  - I: P1
  - J: Automatable
  - N: M2
- **modify** TS-INTAKE-109 (patient / 04 Condition & Assessment) column D
  - old:
```
Add-on note date boundaries: first day T-3 accepted, T-4 blocked; up to 5 days from the submission date accepted, beyond blocked
```
  - new:
```
Add-on note date boundaries: first day T-3 accepted, T-4 blocked; at most 5 consecutive days, so T-3 to T+1 is accepted and T-3 to T+2 is blocked
```
- **modify** TS-INTAKE-109 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Enter first day T-3, T-4
2. Enter ranges ending submission+4, +5, +6 days
```
  - new:
```
1. Enter first day T-3, then T-4
2. With first day T-3, enter last day T+1, then T+2
```
- **modify** TS-INTAKE-109 (patient / 04 Condition & Assessment) column H
  - old:
```
T-3 ok, T-4 blocked; 5-day boundary per final counting rule — OQ-s3-40.
```
  - new:
```
T-3 accepted, T-4 blocked; T-3 to T+1 (5 consecutive days) accepted, T-3 to T+2 (6 days) blocked — the same single rule as the standalone note (Dr. Perez, call 2026-10-29).
```

## ECURA-305

### Q2. Is the note charge taken only when the visit is approved and a prescription issued (R5)? Is it charged if the physician approves the prescription but declines the note?

**Answer:** The visit fee is charged only when the visit is approved with a prescription; the note add-on is charged only when the note is issued, so a declined note is not charged. (Questions Sheet R5: charge only on approval)

- **modify** TS-INTAKE-110 (patient / 04 Condition & Assessment) column H
  - old:
```
Total = visit fee + note charge; reverts to visit fee. Charge timing and partial approval — OQ-s3-47.
```
  - new:
```
Total = visit fee + note charge; reverts to visit fee. The combined total is only shown here; payment is taken at approval, and the note part only if the note is issued, so a declined note is not charged (Questions Sheet R5).
```
- **add** TS-INTAKE-177 (patient / 04 Condition & Assessment) after TS-INTAKE-112
  - A: TS-INTAKE-177
  - B: Visit outputs
  - C: Integration
  - D: Prescription approved but add-on note declined: the visit shows prescription "Sent" and note "Declined" with the reason, and only the visit fee is charged
  - E: Acute UTI visit with a Work note add-on; the Physician approves the prescription and declines the note with a reason
  - F: 1. As Physician, approve the prescription and decline the note with a reason ⏎ 2. As the patient, open the visit ⏎ 3. Open Payments and the receipt
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; decline reason "Requested dates are longer than the illness supports"; visit fee $39.99
  - H: The visit shows the prescription as "Sent" and the note as "Declined" with the physician's reason; no note PDF is offered; $39.99 is charged with no note line, so the declined note is not charged (Questions Sheet R5).
  - I: P1
  - J: Partially Automatable
  - N: M2
- **add** TS-VIS-110 (provider / 05 Visit Actions) after TS-VIS-080
  - A: TS-VIS-110
  - B: Work Note Decision
  - C: Integration
  - D: Verify that approving the prescription and declining the add-on note charges only the visit fee and shows the note as Declined with the reason
  - E: A pending acute visit has a work note add-on
  - F: 1. Approve & Prescribe the medication ⏎ 2. Decline the note with a reason ⏎ 3. Check the payment record ⏎ 4. Open the visit as the patient
  - G: Visit: acute UTI with a work note add-on; decline reason "Requested dates are longer than the illness supports"; visit fee $39.99
  - H: 1. The prescription is sent and is not held for the note ⏎ 2. The note is declined with the reason recorded ⏎ 3. Only $39.99 is charged; there is no note charge ⏎ 4. The patient sees prescription "Sent" and note "Declined" with the reason
  - I: P1
  - J: Partially Automatable
  - N: M2

### Q3. Is the note question also asked on return visits and on refill visits?

**Answer:** Asked on every New Visit, including return visits; not asked on Bridge Refill visits.

- **modify** TS-INTAKE-111 (patient / 04 Condition & Assessment) column D
  - old:
```
Note question on return and refill visits
```
  - new:
```
The note question is asked on every New Visit, including return visits, and not on Bridge Refill visits
```
- **modify** TS-INTAKE-111 (patient / 04 Condition & Assessment) column E
  - old:
```
Returning acute patient; HTN refill patient
```
  - new:
```
Returning patient starting a UTI New Visit; HTN Bridge Refill patient
```
- **modify** TS-INTAKE-111 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Run each intake
```
  - new:
```
1. Run the returning UTI New Visit intake and look for the note question
2. Run the HTN Bridge Refill intake and look for it
```
- **modify** TS-INTAKE-111 (patient / 04 Condition & Assessment) column H
  - old:
```
Whether the question is shown is TBD — OQ-s3-48; record observed.
```
  - new:
```
The returning New Visit asks "Do you need work or school note with your prescription?"; the Bridge Refill visit never asks it and shows no note option or note charge.
```
- **modify** TS-INTAKE-111 (patient / 04 Condition & Assessment) column J
  - old:
```
Partially Automatable
```
  - new:
```
Automatable
```

## ECURA-312

### Q1. What is the exact screen order after screening: photos, ID, pharmacy, home address, card (O3)?

**Answer:** Photos > ID > home address > pharmacy > card (same as ECURA-238 / ECURA-245).

- covered already: TS-FUL-019 — order photos → ID → home address → pharmacy → card already in place

### Q2. Is the submit error "We couldn't submit your answers. Please try again." (answers kept) approved?

**Answer:** Yes. "We couldn't submit your answers. Please try again."; answers stay saved and the patient can retry.

- **modify** TS-INTAKE-029 (patient / 04 Condition & Assessment) column H
  - old:
```
An error is shown, nothing is lost, the retry submits once. Error wording TBD — OQ-s3-12 (SRS: "We couldn't submit your answers. Please try again.").
```
  - new:
```
"We couldn't submit your answers. Please try again." is shown, nothing is lost, and the retry submits once.
```
- **modify** TS-PORTAL-037 (patient / 09 Visit Management) column H
  - old:
```
No "submitted" confirmation or email; the visit is not listed as Submitted; answers are kept; an error message is shown (text TBD — OQ-s5-43)
```
  - new:
```
No "submitted" confirmation or email; the visit is not listed as Submitted; answers are kept; "We couldn't submit your answers. Please try again." is shown and the patient can retry.
```

## ECURA-315

### Q1. What is the exact notice wording (11-02 demo text approved "just like that")?

**Answer:** "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02; hours from her email 28-Oct)

- covered already: TS-INTAKE-031, TS-ELIG-049 — approved after-hours wording already in place

### Q2. Where does "starting a visit" happen: the website eligibility step or the portal questionnaire?

**Answer:** At the start of the portal questionnaire, before the first question (same as ECURA-168). (Dr. Perez email 1-Nov; call 2026-11-02)

- covered already: TS-INTAKE-031, TS-ELIG-049 — notice at the start of the portal questionnaire, before the first question, already in place

## ECURA-320

### Q2. Is the SRS error "Enter a date in the past." for a future last-prescribed date approved?

**Answer:** Yes. "Enter a date in the past." for a future date.

- **modify** TS-INTAKE-066 (patient / 04 Condition & Assessment) column H
  - old:
```
Today accepted; future date refused (message TBD — OQ-s3-25; SRS "Enter a date in the past.").
```
  - new:
```
Today accepted; a future date is refused with "Enter a date in the past."
```

## ECURA-329

### Q1. Do notes added to an acute visit (EPIC-INTAKE-US-011) count toward these limits?

**Answer:** Yes. Add-on notes count toward the same per-patient limits as standalone notes (1 per month, 3 per 6 months, 6 per year).

- **modify** TS-INTAKE-105 (patient / 04 Condition & Assessment) column D
  - old:
```
Whether add-on notes from an acute visit count toward the note limits
```
  - new:
```
Add-on notes from acute visits count toward the same per-patient note limits as standalone notes
```
- **modify** TS-INTAKE-105 (patient / 04 Condition & Assessment) column E
  - old:
```
Patient with 1 add-on note this month and no standalone notes
```
  - new:
```
Patient with 1 add-on note issued this month on an acute visit and no standalone notes
```
- **modify** TS-INTAKE-105 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start a standalone note visit
```
  - new:
```
1. Start a standalone note visit
2. Read the usage on the limits step
3. Try to continue
```
- **modify** TS-INTAKE-105 (patient / 04 Condition & Assessment) column H
  - old:
```
Behaviour TBD — OQ-s3-44; record usage shown and whether start is allowed.
```
  - new:
```
Usage shows "Notes this month 1 of 1 used", counting the add-on note; the standalone note is blocked with the monthly limit message and not charged. Add-on and standalone notes share the limits of 1 per month, 3 per 6 months and 6 per year.
```

### Q2. Is the SRS acknowledgement checkbox ("Please confirm you understand these limits.") needed?

**Answer:** Yes, a required confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding." (client work-note prototype)

- covered already: TS-INTAKE-139 — required usage confirmation already in place

## ECURA-330

### Q1. Does the note appear on the same visit and not as a separate record (A2)?

**Answer:** Yes. The add-on note is part of the same visit, not a separate visit. (Dr. Perez, call 2026-10-29)

- covered already: TS-INTAKE-112 — note part of the same visit already in place

### Q2. What does the visit show when the prescription is approved but the note is declined, or the note is not yet issued when the prescription is sent?

**Answer:** The visit shows the prescription and the note separately: prescription "Sent"; note "Pending" or "Declined" with the physician's reason. The prescription is not held for the note.

- **add** TS-INTAKE-178 (patient / 04 Condition & Assessment) after TS-INTAKE-112
  - A: TS-INTAKE-178
  - B: Visit outputs
  - C: Integration
  - D: A prescription sent before the note is issued is not held: the visit shows prescription "Sent" and note "Pending" until the note is issued
  - E: Acute UTI visit with a School note add-on; the Physician sends the prescription and decides the note later
  - F: 1. As Physician, approve and send the prescription without issuing the note ⏎ 2. As the patient, open the visit and the payment record ⏎ 3. As Physician, issue the note ⏎ 4. As the patient, check the visit and payment record again
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; pharmacy "CVS Pharmacy #4521, Columbus OH" (synthetic); visit fee $39.99; note fee as configured
  - H: Step 2: prescription "Sent" to the pharmacy and note "Pending"; only the visit fee $39.99 is charged. Step 4: the note is issued and downloads as a PDF, and only then is the note part charged; the prescription was never held for the note (ECURA-330; Questions Sheet R5).
  - I: P2
  - J: Partially Automatable
  - N: M2

### Q3. When is the note charge taken: on note issue (SRS) or as part of the visit total (11-02)?

**Answer:** The combined total is shown when the note is added; payment is taken at approval, and the note part only if the note is issued (same as ECURA-305 Q2). (combined total: call 2026-11-02; charge on approval: Questions Sheet R5)

- covered already: TS-INTAKE-110 — combined total at selection; charge at approval, note part only if issued (modified under ECURA-305 Q2)
