# Dr. Perez answers (Questions Sheet 2026-12-07): Jira AC and Questions Sheet preview — DRY RUN

Nothing was written to Jira or to any sheet. Every ops file in `jira-ops/` was dry-run with `node ../apply-ac.cjs KEY jira-ops/KEY.json --dry`: 32 stories, 55 ops, 0 errors (logs: `dry-ECURA-*.log`; the KEY.preview.json files were deleted). `build-ops.cjs` regenerates the ops files.

Source: `../client-sheet-2026-12-07.json` (13 answers). Tags used: `[Confirmed — Dr. Perez, Questions Sheet 2026-12-07]`. Where the answer defers to v7.2, the tag is `[Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]`.

| Client answer | Stories edited |
|---|---|
| Clinical 1 — refills: no 911 screen mid-questionnaire | ECURA-276, 321, 285, 275 |
| Clinical 2 — last pharmacy fill > 6 months = red flag; recent dose + old fill = noncompliance | ECURA-320, 400 |
| Clinical 3 — thyroid palpitations = red flag, PCP within 1 to 3 days | ECURA-321, 400 |
| Clinical 4 — Methimazole/PTU excluded | ECURA-167, 278, 473 |
| Clinical 5 — STOP NOW answers become red flags; new hard-stop list | ECURA-275, 68, 74, 140, 263, 311 |
| Clinical 6 — all "NEW — needs physician approval" rows approved in v7.2 | ECURA-275, 251, 449 |
| Clinical 7 — hint-text exceptions | ECURA-275 |
| Clinical 8 — eyelash photo required | ECURA-302 |
| Pricing 1 — note add-on $14.99 | ECURA-47, 132, 305, 168, 380, 387, 460 |
| Pricing 2 — comparison figures approved | ECURA-153 |
| Pricing 3 — three generic red-flag messages; no condition-specific messages | ECURA-89, 311, 454, 77, 482 |
| Legal 1 — prior-auth policy: FAQ + required checkbox at account creation + reminder on each visit's consent step | ECURA-268, 226, 153 |
| Operations 1 — no-reply@ecurahealth.com; replies to support@ecurahealth.com | ECURA-32 |

## 1. Jira stories (Removed / Added / Summary change / driver)

### ECURA-32 [Ready to QA] — driven by Operations 1
**Removed:**
- The invitation email is sent from "Ecura Health" (a no-reply address on Ecura's domain). Subject: "You're invited to the Ecura Health Provider Portal". The body names the inviter and the role, has a Set password button and says the link expires in 24 hours.
- [Needs Clarification — the sender email address (Ecura's domain).]
**Added:**
- The invitation email is sent from no-reply@ecurahealth.com with the sender name "Ecura Health". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Subject: "You're invited to the Ecura Health Provider Portal". The body names the inviter and the role, has a Set password button and says the link expires in 24 hours.
- A reply to the invitation goes to support@ecurahealth.com, so replies are not lost. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-47 [In QA] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the work/school note add-on price and when it is charged (A21).]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-68 [Ready to QA] — driven by Clinical 5
**Removed:**
- The answer outcomes are Hard stop (state, age, sex), Red flag, Yellow flag, Green flag and Allergy flag. Each red flag carries a referral urgency: ER, Urgent Care, PCP or Redirect. Each answer option carries its own green, yellow or red flag. [Confirmed — CIF v7 Legend; Questions Sheet R41, Dr. Perez]
**Added:**
- The answer outcomes are Hard stop, Red flag, Yellow flag, Green flag and Allergy flag. Each red flag carries a referral urgency: ER, Urgent Care, PCP or Redirect. Each answer option carries its own green, yellow or red flag. [Confirmed — CIF v7 Legend; Questions Sheet R41, Dr. Perez]
- Hard stops end the visit immediately and are used only for: unapproved state, age less than 18, certain gender-related conditions, suicidal-ideation questions, Motion Sickness when the patient is greater than 65 years of age, and no prescription left to select because all are hidden by the patient's responses. Every other clinical exclusion is a red flag shown after Submit. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-74 [In Progress] — driven by Clinical 5
**Removed:**
- The age hard stop is 18+ only; other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). [Confirmed — CIF v7]
**Added:**
- The age hard stop is under 18 for every condition; Motion Sickness also hard-stops a patient greater than 65 years of age. Other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-77 [Ready to QA] — driven by Pricing 3
**Removed:**
- Each red-flag rule has one referral urgency, starting from the Referral Urgency column in CIF v7: ER (go to the emergency room now), Urgent Care (be seen today or within 24 hours), PCP (see your primary care provider within 1–2 weeks) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — E-1106-11, Dr. Perez email; CIF v7 Legend "Referral Urgency"]
**Added:**
- Each red-flag rule has one referral urgency, starting from the Referral Urgency column in the CIF: ER (go to the emergency room now), Urgent Care (go to an urgent care clinic today), PCP (see your primary care provider within 1 to 3 days) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). Each level uses its one generic patient message (EPIC-REF-US-003). [Confirmed — E-1106-11, Dr. Perez email; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-89 [Done] — driven by Pricing 3
**Removed:**
- [Needs Clarification — the library header says 50 conditions but has 46 sections; Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note have none.]
**Added:**
- No condition-specific rejection messages are needed for Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tick Bite Prophylaxis or Work Note: as of CIF v7.2 every red flag uses one of three generic messages (EPIC-REF-US-003 / ECURA-311). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-132 [Done] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the work or school note add-on price]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-140 [Ready to QA] — driven by Clinical 5
**Removed:**
- The age hard stop is 18+ only; other age logic is done as option or flag rules using age. [Confirmed — CIF v7]
**Added:**
- The age hard stop is under 18 for every condition; Motion Sickness also hard-stops a patient greater than 65 years of age. Other age logic is done as option or flag rules using age. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-153 [In QA] — driven by Pricing 2; Legal 1 (FAQ)
**Removed:**
- [Needs Clarification — client approval of the other comparison figures]
**Added:**
- The comparison figures from the client website prototype are approved: urgent care "Typical cost $150 to $250" and "Wait time 1 to 3 hours", and the typical telemedicine rows. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- *(inserted after: ""Which states are you available in?" answers…")*
- The FAQ includes the prior-authorization policy (Ecura Health does not process insurance prior authorizations). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-167 [In Progress] — driven by Clinical 4
**Removed:**
- (none)
**Added:**
- *(inserted after: "Before the questionnaire starts, the visitor sees the exclus…")*
- Methimazole and PTU are not available for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-168 [Ready to QA] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the work/school note add-on price (ECURA-47)]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-226 [Ready to QA] — driven by Legal 1
**Removed:**
- (none)
**Added:**
- *(inserted after: "The home address is not asked at account creation…")*
- Account creation has a required checkbox acknowledging the prior-authorization policy (Ecura Health does not complete prior authorization requests); the account cannot be created until it is ticked. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-251 [Ready to Work] — driven by Clinical 6
**Removed:**
- Dr. Perez supplies the medication information for all 252 options; rows marked "NEW — needs physician approval" are still under her review and may change. [Confirmed — Dr. Perez email 6-Nov]
**Added:**
- Dr. Perez supplies the medication information for all 252 options; the rows marked "NEW — needs physician approval" are approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-263 [Ready to Work] — driven by Clinical 5 (no prescription left = hard stop)
**Removed:**
- (none)
**Added:**
- *(inserted after: "The patient cannot submit the visit.…")*
- Having no prescription left to select because every option is hidden by the patient's responses is a hard stop. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-268 [Ready to Work] — driven by Legal 1
**Removed:**
- [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.]
**Added:**
- The consent step of every visit shows a reminder of the prior-authorization policy (Ecura Health does not complete prior authorization requests). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- The policy is also listed in the FAQ (ECURA-153) and accepted with a required checkbox at account creation (EPIC-AUTH-US-015 / ECURA-226). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-275 [Ready to Work] — driven by Clinical 1, 5, 6, 7
**Removed:**
- [Needs Clarification — CIF v7 says "No hint text appears under any question", yet the physician-note box has text under it; confirm this box is the only exception.]
- What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. [Needs Clarification — the per-condition pain rows are marked "NEW — needs physician approval" in CIF v7 (20 of 20)]
- Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). [Needs Clarification — 32 of the 36 cross-visit rules in CIF v7 are marked "NEW — needs physician approval"; the other 4 automate an existing rule]
- No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form (except the emergency screen in EPIC-INTAKE-US-003, if it is kept).
- [Needs Clarification — CIF v7 still ends the visit mid-form beyond state, age and sex: Cold Sore Suppressive (an active cold sore redirects), Male Pattern Baldness and Nausea/Vomiting (HARD STOP), Halitosis and Tickbite ("I do not want treatment" ends the visit). Dr. Perez moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm whether these CIF rows end the visit mid-form or become referrals at submit (emergency answers: EPIC-INTAKE-US-003).]
**Added:**
- Guidance text appears only under the physician-note box. Hint text appears only where it helps the patient answer correctly: photo uploads (how to take the photo: good lighting, close-up, no filters); lab values, for example hemoglobin A1c (where to find the number, and to choose "I don't know" if they don't have it); kidney disease stage ("If you're not sure of your stage, choose I don't know"); height, weight and date fields (the format expected); and the physician-note box. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- No hint text appears anywhere else; a new hint needs Dr. Perez's approval first. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. The per-condition pain rows are approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). All cross-visit rules, including those marked "NEW — needs physician approval", are approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form. There is no emergency (911) screen during the questionnaire, for new visits and Bridge Refills alike: red flags, including ER-level ones, are shown only after Submit. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Answers that CIF v7 marked STOP NOW or "I do not want treatment" (Cold Sore Prevention, Male Pattern Baldness, Nausea/Vomiting, Period Delay, Halitosis, Tick Bite) are red flags: the patient continues the visit and receives the referral after submitting the questionnaire. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Hard stops end the visit immediately and are used only for: unapproved state, age less than 18, certain gender-related conditions, suicidal-ideation questions, Motion Sickness when the patient is greater than 65 years of age, and no prescription left to select because all are hidden by the patient's responses. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-276 [Ready to Work] — driven by Clinical 1 (no 911 screen mid-questionnaire); Pricing 3 (ER message text)
**Summary change:** "As a Patient, I should be able to see an emergency (call 911) screen when an answer indicates I need emergency care, so that I seek urgent help immediately." → "As a Patient, I should be able to see the "Emergency room now" referral, including when to call 911, as soon as I submit answers that indicate I need emergency care, so that I seek urgent help immediately."
**Removed:**
- [Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is.]
- The screen is shown only for answers configured as emergency-level; answers at Urgent Care level, yellow flags and other red flags never show it.
- The screen tells the patient to call 911 or go to the nearest emergency room and gives a "Call 911" action that starts a phone call to 911 on a phone.
- The screen does not offer a way to continue the questionnaire.
- [Needs Clarification — exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.]
**Added:**
- There is no emergency (911) screen during the questionnaire, for new visits and Bridge Refills alike: red flags, including ER-level ones, are shown only after Submit. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Only ER-level red flags lead to the "Emergency room now" referral at Submit; Urgent Care and PCP red flags and yellow flags never do.
- An ER-level red flag shows the "Emergency room now" message at Submit: "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to the nearest emergency room now. If this is an emergency, call 911. Your payment has not been processed, and you owe nothing for this visit." [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-278 [Ready to Work] — driven by Clinical 4
**Removed:**
- [Needs Clarification — the SRS also excludes methimazole/PTU for hypothyroidism; no client source states this. Confirm.]
**Added:**
- Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are shown as not available and are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-285 [Ready to Work] — driven by Clinical 1
**Removed:**
- [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use a 911 screen at 180/110; the SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003.]
**Added:**
- A blood pressure red flag, including an ER-level one, is shown only after Submit; there is no 911 screen during the refill questionnaire. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use 180/110; the SRS adds 150/95 = yellow.]

### ECURA-302 [Ready to Work] — driven by Clinical 8
**Removed:**
- [Needs Clarification — the Eyelash CIF calls the photo optional but marks it Required.]
**Added:**
- Eyelash Thinning: the eyelash photos (both eyes open, looking straight ahead; both eyes closed) are required. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-305 [Ready to Work] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the add-on note price is still to be set by Dr. Perez (11-02 O6, A21).]
**Added:**
- The work note and school note add-on each cost $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-311 [Ready to Work] — driven by Pricing 3; Clinical 5 (hard stops)
**Removed:**
- The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service; the recommended level of care; and a statement that no consultation fee was charged.
- For a PCP-level referral, the page tells the patient to see their primary care provider within 1–2 weeks and lists no urgent cares; non-urgent exclusions never generate an urgent-care referral or list.
- Each red flag has one urgency, set in the CIF v7 Referral Urgency column: ER ("immediate emergency evaluation, including calling 911 when appropriate"), Urgent Care ("evaluation at the nearest urgent care facility" — be seen today or within 24 hours), PCP (see your primary care provider within 1–2 weeks) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"]
- Non-urgent red flags use the PCP level (see your primary care provider within 1–2 weeks); non-urgent eligibility exclusions do not automatically generate an urgent-care referral. Hard stops (wrong state, age, sex) stay on the hard-stop referral page (EPIC-ELIG-US-001). [Confirmed — CIF v7 Legend "Referral Urgency"; Questions Sheet R33, Dr. Perez]
**Added:**
- The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the generic message for the recommended level of care (AC-EPIC-REF-US-003.3); and a statement that no consultation fee was charged.
- For a PCP-level referral, the page tells the patient to make an appointment with their primary care provider within 1 to 3 days and lists no urgent cares; non-urgent exclusions never generate an urgent-care referral or list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Each red flag has one urgency, set in the CIF Referral Urgency column: ER (Emergency room now), Urgent Care (Urgent care today), PCP (Primary care provider within 1 to 3 days) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]
- Every red flag uses one of three generic messages; there are no condition-specific referral messages. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Emergency room now: "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to the nearest emergency room now. If this is an emergency, call 911. Your payment has not been processed, and you owe nothing for this visit." [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Urgent care today: "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to an urgent care clinic today for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit." [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Primary care provider within 1 to 3 days: "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend making an appointment with your primary care provider within 1 to 3 days for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit." [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- Non-urgent red flags use the PCP level (primary care provider within 1 to 3 days); non-urgent eligibility exclusions do not automatically generate an urgent-care referral. Hard stops (EPIC-ELIG-US-001; the clinical hard stops in EPIC-INTAKE-US-001) stay on the hard-stop referral page. [Confirmed — CIF v7 Legend "Referral Urgency"; Questions Sheet R33, Dr. Perez; Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-320 [Ready to Work] — driven by Clinical 2
**Summary change:** "As a Patient, I should be able to confirm that I still take my medication, when it was last prescribed and how much I have left, so that the Physician never restarts a stopped medication." → "As a Patient, I should be able to confirm that I still take my medication, when it was last filled at the pharmacy and how much I have left, so that the Physician never restarts a stopped medication."
**Removed:**
- The refill visit asks whether the patient is currently taking the medication, when it was last prescribed, and how many days of medication are left.
- A future last-prescribed date shows "Enter a date in the past."
- A patient who has been off the medication too long, or whose last fill was too long ago, can still finish the questionnaire; the answer is a red flag and the patient gets the referral at submit (EPIC-REF-US-003).
- [Needs Clarification — Dr. Perez to confirm the thresholds; proposed: off the medication more than 6 months, or last fill more than 12 months ago, is a red flag.]
**Added:**
- The refill visit asks whether the patient is currently taking the medication, the date of the last pharmacy fill, and how many days of medication are left.
- A future last-fill date shows "Enter a date in the past."
- Refill history is based on the last pharmacy fill date, not on when the patient says they last took the medication. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- A last pharmacy fill more than 6 months ago is a red flag: the patient can still finish the questionnaire and gets the referral at submit (EPIC-REF-US-003). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- A recently reported dose with a last fill more than 6 months ago is noncompliance and is still the same red flag. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-321 [Ready to Work] — driven by Clinical 1; Clinical 3
**Removed:**
- [Needs Clarification — the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form; should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit?]
- [Needs Clarification — the SRS makes thyroid palpitations a yellow flag; the Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule.]
**Added:**
- Bridge Refills follow the same rule as acute visits: red flags, including ER-level ones such as HTN chest pain, are shown only after Submit; there is no 911 screen during the refill questionnaire. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Palpitations on thyroid medication are a red flag with the referral "Primary care provider within 1 to 3 days". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-380 [Backlog] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the add-on note amount (see EPIC-DEC-US-019); price to be set by Dr. Perez]
**Added:**
- The work or school note add-on amount is $14.99 (see EPIC-DEC-US-019). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-387 [Backlog] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the add-on note price, to be set by Dr. Perez (design +$15.00 / $54.99 total are examples; MOM 2026-11-02 O6, A21)]
**Added:**
- The note add-on price is $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-400 [Backlog] — driven by Clinical 2; Clinical 3
**Removed:**
- A refill case shows the last-prescribed date from the patient's proof of current use.
- [Needs Clarification — pending from Dr. Perez: how long since the last fill counts as "too long ago" (the 26-Oct call gives about 6 months for no restart and "e.g. a year" for a red flag); same as ECURA-320]
**Added:**
- *(inserted after: "Symptoms and history: STATIN_MUSCLE_SX…")*
- Palpitations on thyroid medication: red flag, referral "Primary care provider within 1 to 3 days". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- A refill case shows the last pharmacy fill date from the patient's proof of current use.
- A last pharmacy fill more than 6 months ago is a red flag (referral), including when the patient reports a recent dose; a recent dose with an old fill date is noncompliance. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-449 [Backlog] — driven by Clinical 6
**Removed:**
- Personalized Notes are shown as written in CIF v7, including rows marked "NEW — needs physician approval", until Dr. Perez approves or changes them.
**Added:**
- Personalized Notes are shown as written in CIF v7.2; the rows marked "NEW — needs physician approval" are approved in v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]

### ECURA-454 [Backlog] — driven by Pricing 3
**Removed:**
- The PDF shows the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
- The PDF shows the recommended level of care from the CIF v7 Referral Urgency column: ER (immediate emergency evaluation, including calling 911 when appropriate), Urgent Care (nearest urgent care facility, today or within 24 hours) or PCP (primary care provider within 1–2 weeks; for pregnancy "or OB/midwife"), and states that no consultation fee was charged. [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"]
**Added:**
- The PDF shows the generic message for the recommended level of care (EPIC-REF-US-003.3).
- The PDF shows the recommended level of care from the CIF Referral Urgency column: ER (Emergency room now), Urgent Care (Urgent care today) or PCP (Primary care provider within 1 to 3 days; for pregnancy "or OB/midwife"), and states that no consultation fee was charged. [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-460 [Backlog] — driven by Pricing 1
**Removed:**
- [Needs Clarification — the note fee: the add-on price is not set (MOM 11-02 O6, A21); the client prototype shows $39.99 for a standalone note visit.]
**Added:**
- The note add-on fee is $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-473 [Backlog] — driven by Clinical 4
**Removed:**
- [Needs Clarification — methimazole and PTU are named in the story as hypothyroidism exclusions but appear in no supplied document. Confirm the full exclusion list for each of the three refill conditions]
**Added:**
- Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]

### ECURA-482 [Backlog] — driven by Pricing 3
**Removed:**
- A total of 3 or more on either screen is a Red Flag: the visit is rejected with the anxiety or depression message and the 988 line. [Confirmed — CIF v7 Adaptive Interview Engine]
- [Needs Clarification — the wording of the anxiety and depression rejection messages is not in CIF v7]
**Added:**
- A total of 3 or more on either screen is a Red Flag: the patient finishes the questionnaire and at Submit sees the generic message for the flag's care level; there is no anxiety- or depression-specific message. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
## 2. Questions Sheet answers (column C text; dry run, nothing written)

24 open questions closed (18 in Sprint 1, 6 in Sprint 2). Each replaces that question's "n. Open: …" or empty answer line in column C; the other numbered answers in the cell stay. Full list: `sheet-answers.json`.

| Tab | Key | Q | New column C text |
|---|---|---|---|
| Sprint 1 | ECURA-32 | 4 | 4. Use no-reply@ecurahealth.com; Dr. Perez will set it up in Google Workspace and send the sending details once it is ready. If a provider replies to an invitation, the reply goes to support@ecurahealth.com so replies aren't lost. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-47 | 1 | 1. The work/school note add-on is $14.99. It is charged only when the note is issued, as already confirmed in Questions Sheet R5. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-89 | 3 | 3. No condition-specific rejection messages are needed. As of v7.2, every red flag uses one of three generic messages: Emergency room now, Urgent care today, Primary care provider within 1 to 3 days (exact texts in ECURA-311). (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-132 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-153 | 3 | 3. Yes, approved: the comparison figures from the website prototype (urgent care "$150 to $250", "1 to 3 hours", and the typical telemedicine rows). (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-167 | 2 | 2. Yes. Methimazole and PTU are excluded from hypothyroidism since they treat hyperthyroidism, and are not included in the list; patients sometimes do not know the difference in their diagnosis. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-268 | 4 | 4. The policy is listed in the FAQ, accepted with a required checkbox at account creation, and repeated as a reminder on each visit's consent step. No wording was given beyond the existing policy text. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-275 | 1 | 1. No. Updated in v7.2: these answers are red flags; the visit continues and the patient gets the referral after submitting the questionnaire. Hard stops are only for unapproved state, age less than 18, certain gender-related conditions, suicidal-ideation questions, motion sickness if the patient is greater than 65 years of age, and no prescription left to select because all are hidden by the patient's responses. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-275 | 2 | 2. Approved: all "NEW — needs physician approval" rows, including the 20 pain rows, are approved in CIF v7.2, sent by email. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-275 | 3 | 3. Approved: all "NEW — needs physician approval" rows, including the 32 cross-visit rules, are approved in CIF v7.2, sent by email. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-275 | 5 | 5. No. Guidance text only for the physician note. Hint text may also appear for photo uploads (how to take the photo), lab values such as hemoglobin A1c (where to find the number; choose "I don't know" if not known), kidney disease stage ("If you're not sure of your stage, choose I don't know") and height, weight and date fields (the format expected). No hint text anywhere else; any new hint needs her approval first. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-276 | 1 | 1. No mid-questionnaire 911 screen. Red flags, including ER-level ones, show only after Submit, for acute visits and Bridge Refills alike. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-276 | 4 | 4. Not needed: there is no mid-form emergency screen. At Submit, ER-level red flags show the generic "Emergency room now" message (exact text in ECURA-311). (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-302 | 3 | 3. The eyelash photo is required. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-305 | 1 | 1. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-320 | 1 | 1. Refill history is based on the last pharmacy fill date, not on when the patient says they last took it. Last fill more than 6 months ago = red flag (referral). A recent dose with an old fill date means noncompliance. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-321 | 1 | 1. No. Bridge Refills follow the same rule as acute visits: red flags, including ER-level ones, show only after Submit; no 911 screen during the questionnaire. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 1 | ECURA-321 | 2 | 2. Red flag: palpitations on thyroid medication = primary care provider within 1 to 3 days. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-380 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-387 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-400 | 1 | 1. Last pharmacy fill more than 6 months ago = red flag (referral), based on the pharmacy fill date, not on when the patient says they last took it; a recent dose with an old fill date means noncompliance. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-460 | 3 | 3. The add-on note fee is $14.99; the standalone note visit stays $39.99 (ECURA-303). (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-473 | 1 | 1. Methimazole and PTU are excluded from hypothyroidism since they treat hyperthyroidism, and are not included in the list. No other exclusions were named. (Dr. Perez, Questions Sheet 2026-12-07) |
| Sprint 2 | ECURA-482 | 2 | 2. No condition-specific messages are needed. As of v7.2, every red flag uses one of three generic messages (Emergency room now / Urgent care today / Primary care provider within 1 to 3 days). (Dr. Perez, Questions Sheet 2026-12-07) |

**Not closed (partly answered, stay open):** ECURA-400 Q3 (red/yellow split; only thyroid palpitations is settled), ECURA-285 Q1 and ECURA-400 Q4 (BP numbers; the BP question was not in her sheet), ECURA-464 Q2 (email amount for a visit with a note add-on), ECURA-153 Q4 and ECURA-95 Q3 (remaining FAQ wording), ECURA-89 Q4 (attorney-reviewed library).

## 3. Needs the v7.2 document

Her answers defer to CIF v7.2 (sent by email). These cannot be written precisely from the sheet text alone:

1. **The new hard stops, row by row.** Which questions count as "suicidal ideation questions" in each CIF, the Motion Sickness age > 65 stop (where it fires: website eligibility or questionnaire), and "certain gender related conditions" (is the list still UTI, yeast infection, BV, ED, or longer?). Affects ECURA-275, 68, 74, 140.
2. **The former STOP NOW rows.** The care level (ER / Urgent Care / PCP) each one now gets as a red flag: Cold Sore Prevention, Male Pattern Baldness, Nausea/Vomiting, Period Delay, Halitosis, Tick Bite. The Halitosis and Tick Bite "I do not want treatment" rows need checking in particular, because a referral for declining treatment is unusual.
3. **The approved "NEW — needs physician approval" rows.** The final v7.2 wording of the 20 pain rows, the 32 cross-visit "System" rules, the medication-information rows (ECURA-251) and the Personalized Notes (ECURA-449). Our AC now says "approved in v7.2" but still quotes v7 values.
4. **Referral urgency for the 117 red-flag rows** with no Referral Urgency (ECURA-311 / ECURA-276 still cite the 6 Nov v7 New Visit document). This should now come from v7.2.
5. **Whether "Redirect" survives as a fourth red-flag outcome.** Her answer says every red flag uses one of the three generic messages. ECURA-77, 68, 311, 454 still list Redirect (start a different Ecura visit).
6. **The exact hint texts.** For photo uploads, lab values, kidney disease stage, and height, weight and date fields (ECURA-275). Her answer gives the topics, not the final strings.

## 4. For review (not edited)

- **ECURA-276: two duplicate lines left behind.** "[Needs Clarification — applies only if the mid-form emergency screen is kept …]" appears twice (under 003.2 and 003.3). apply-ac matches only unique paragraphs, so they cannot be removed by an op and must be deleted by hand in Jira. The headings "003.1 — When the emergency screen is shown" and "003.2 — Emergency screen content and action" are also unchanged, because apply-ac edits paragraphs only. The "Call 911" tap-to-call action was removed with the mid-form screen. Decide whether the Emergency room now referral page should keep a tap-to-call link.
- **ECURA-382, ECURA-77 and ECURA-89 (physician rejection).** The physician Reject dialog still pre-fills condition-specific Rejection Response Library text, and ECURA-77 links each flag rule to a library message. Her answer covers red flags. It is not clear whether physician rejections at review also drop condition-specific text. For the 6 conditions with no library messages, ECURA-382 has nothing to pre-fill.
- **ECURA-311, ECURA-77 and ECURA-454: pregnancy wording.** Pregnancy referrals add "or OB/midwife" to the PCP text. This conflicts with "exact texts" for the three generic messages, so it was kept as is.
- **ECURA-453 (physician-referred page).** It says "today at an urgent care clinic, or right away at an emergency room" and "If you think you are having a medical emergency, call 911." Consider aligning this with the three generic texts. It covers physician referrals, not red flags at Submit.
- **ECURA-482: 988 line.** "A positive screen has referral urgency PCP, with 988 if the patient reports thoughts of self-harm". Suicidal-ideation questions are now hard stops, so check against v7.2.
- **ECURA-473: excluded medication later in the flow.** "A patient who reaches an excluded medication later in the flow is still hard-stopped (CLONIDINE_REQUEST)". An excluded medication is not in her hard-stop list. It could be a red flag, or simply absent from the list.
- **ECURA-74: release rule.** "Only a new kind of hard-stop logic beyond state, age and sex needs a release". The suicidal-ideation and no-prescription stops are new kinds. Confirm whether they are configurable.
- **ECURA-293 and ECURA-56: recurrence rows.** "[Needs Clarification — the CIF v7 recurrence rows are pending physician approval]". If these rows carry the "NEW — needs physician approval" marker, v7.2 approves them. Check this in v7.2 before closing.
- **ECURA-250: hint under an option.** The treatment-choice option has the hint "Your physician may adjust it if clinically needed." Her rule is "No hint text anywhere else".
- **ECURA-268 / ECURA-226: missing wording.** No wording was given for the account-creation checkbox or the consent-step reminder. The AC uses the policy substance ("Ecura Health does not complete prior authorization requests"). Ask for the exact label, or reuse the FAQ wording.
- **ECURA-464 Q2.** The approved-email amount for a visit with a $14.99 note add-on is still open, because the note is charged separately when issued.
- **Other emails.** Patient emails (activation, ECURA-220/227; visit emails, ECURA-464) state no sender. Her answer covers provider invitations. Confirm that no-reply@ecurahealth.com is the sender for all system emails.
- **ECURA-338 (In Progress)** has only the user story (it names methimazole/PTU) and no AC, so it was not edited.
