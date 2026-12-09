# Final Jira AC and Questions Sheet answers (Questions Sheet 2026-12-07 + CIF v7.2) — DRY RUN

Nothing was written to Jira or to any sheet. Jira was read only (GET).

**Decision (user, 2026-12-07):** where Dr. Perez's Questions Sheet answer and CIF v7.2 conflict, CIF v7.2 is followed for every conflict (v72-check.md A1–A10): no safe option = Red Flag, Primary care provider within 1 to 3 days (patient can still submit); v7.2 referral wording; no Redirect; Cold Sore Prevention, Male Pattern Baldness and Nausea and Vomiting stay hard stops, Period Delay is a red flag (PCP); hard-stop list exactly as v7.2; Motion Sickness "65 or older"; no "or OB/midwife"; nearby-care lists per v7.2; no hint text and no physician-note box; outcome types per v7.2 (no Green or Allergy flag; allergies grey out options). Halitosis / Tick Bite "I do not want treatment" stays open.

**Ops:** `jira-ops-final/<KEY>.json`. For the 32 Questions Sheet stories the base is `jira-ops-v72/KEY.doc.json`, else `jira-ops-v72/KEY.json`, else `jira-ops/KEY.json`, then corrected for v7.2. Section C stories have new v7.2-only ops. Tags: v7.2-sourced lines carry `[Confirmed — CIF v7.2 …]` (with the New Visit / Returning Visit line or section); sheet lines that v7.2 does not contradict keep `[Confirmed — Dr. Perez, Questions Sheet 2026-12-07]`.

**Dry run:** `node ../apply-ac.cjs KEY jira-ops-final/KEY.json --dry` run from this folder for all 46 files: 114 ops, **0 errors** (logs: `jira-ops-final/dry-ECURA-*.log`). All created `*.preview.json` files in the parent folder were deleted.

## Story keys (46)

ECURA-32, ECURA-44, ECURA-47, ECURA-56, ECURA-68, ECURA-74, ECURA-77, ECURA-83, ECURA-89, ECURA-132, ECURA-140, ECURA-150, ECURA-153, ECURA-167, ECURA-168, ECURA-226, ECURA-250, ECURA-251, ECURA-259, ECURA-263, ECURA-268, ECURA-275, ECURA-276, ECURA-278, ECURA-285, ECURA-293, ECURA-302, ECURA-305, ECURA-311, ECURA-320, ECURA-321, ECURA-372, ECURA-380, ECURA-383, ECURA-387, ECURA-395, ECURA-398, ECURA-400, ECURA-422, ECURA-449, ECURA-454, ECURA-460, ECURA-470, ECURA-473, ECURA-482, ECURA-485

## 1. Stories (Removed / Added / Summary change / source)

## A. The 32 Questions Sheet stories (32)

### ECURA-32 [Ready to QA] (2 ops)
**Removed:**
- The invitation email is sent from "Ecura Health" (a no-reply address on Ecura's domain). Subject: "You're invited to the Ecura Health Provider Portal". The body names the inviter and the role, has a Set password button and says the link expires in 24 hours.
- [Needs Clarification — the sender email address (Ecura's domain).]
**Added:**
- The invitation email is sent from no-reply@ecurahealth.com with the sender name "Ecura Health". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Subject: "You're invited to the Ecura Health Provider Portal". The body names the inviter and the role, has a Set password button and says the link expires in 24 hours.
- A reply to the invitation goes to support@ecurahealth.com, so replies are not lost. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-32.json (Questions Sheet draft, not affected by v7.2)

### ECURA-47 [In QA] (1 ops)
**Removed:**
- [Needs Clarification — the work/school note add-on price and when it is charged (A21).]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-47.json (Questions Sheet draft, not affected by v7.2)

### ECURA-68 [Ready to QA] (4 ops)
**Removed:**
- As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types, show-if rules, answer outcomes (hard stop, red, yellow, green and allergy flags with referral urgency) with the message the patient sees, and photo requirements, so that intake changes need no developer.
- Each hard-stop / red-flag outcome is set to a referral urgency (e.g., Urgent Care, Emergency), starting from the referral-urgency column in CIF v7; when several are triggered, the highest urgency decides the recommendation. [Confirmed — E-1106-11, Dr. Perez email]
- The answer outcomes are Hard stop (state, age, sex), Red flag, Yellow flag, Green flag and Allergy flag. Each red flag carries a referral urgency: ER, Urgent Care, PCP or Redirect. Each answer option carries its own green, yellow or red flag. [Confirmed — CIF v7 Legend; Questions Sheet R41, Dr. Perez]
- Dr. Perez can create her own questions; red, yellow and green flags per answer option and hard stops (state, age, sex) per condition are set in the admin with no code change. Only a new kind of logic needs a release. [Confirmed — Requirements Summary; Questions Sheet, Dr. Perez]
**Added:**
- As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types, show-if rules, answer outcomes (hard stop, red flag with its care level, yellow flag, hides / greys and information only) with the message the patient sees, and photo requirements, so that intake changes need no developer.
- Each red-flag outcome is set to a care level (Emergency room now, Urgent care today or Primary care provider within 1 to 3 days) from the CIF Rule column; when several are triggered, the most urgent level decides the referral. Hard stops show their own message instead. [Confirmed — E-1106-11, Dr. Perez email; CIF v7.2 New Visit "Rule types"]
- The answer outcomes are Hard stop, Red flag, Yellow flag, Hides / Greys and Information only. Each red flag carries one care level: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days; there is no Redirect level. An allergy on file greys the matching options ("Allergy on file"). [Confirmed — CIF v7.2 New Visit "Rule types" and "Referral screen by care level"]
- The outcome types are those of CIF v7.2: there is no Green flag and no Allergy Flag; an allergy on file greys the matching options ("Allergy on file") instead of raising a flag. [Confirmed — CIF v7.2 New Visit "Rule types", Standard intake Q6]
- Hard stops end the visit immediately on that screen, with no charge, and are used for: state not served; under 18; wrong sex at birth for the condition; any "Yes" to a self-harm question (Flight Anxiety, Performance Anxiety, and the Smoking Cessation returning check-in); Motion Sickness at age 65 or older; and the condition-specific stops in the CIF (Cold Sore Prevention: wants treatment for a current cold sore; Male Pattern Baldness: trying to conceive and does not want to proceed; Nausea and Vomiting: does not accept the ondansetron serotonin-syndrome risk). Every former "STOP NOW" rule is a hard stop. Every other clinical exclusion, including no safe treatment option left, is a red flag shown after Submit. [Confirmed — CIF v7.2 New Visit L17, L58, L62–63, L884, L1884, L3148, L3486, L3644, L3805; Returning Visit L2120]
- Dr. Perez can create her own questions; red and yellow flags, hides / greys and hard stops per answer option, and the state, age and sex hard stops per condition, are set in the admin with no code change. Only a new kind of logic needs a release. [Confirmed — Requirements Summary; Questions Sheet, Dr. Perez; CIF v7.2 New Visit "Rule types"]
**Source:** jira-ops-v72/ECURA-68.doc.json (v7.2 variant); v7.2 fixes: Green/Allergy Needs Clarification replaced by a confirmed outcome-type line; user-story paragraph and "green flags / hard stops (state, age, sex)" line rewritten

### ECURA-74 [In Progress] (4 ops)
**Removed:**
- The sex hard stop is set per condition with the allowed sex at birth. It applies to UTI, yeast infection and bacterial vaginosis (female) and to erectile dysfunction (male).
- The age hard stop is 18+ only; other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). [Confirmed — CIF v7]
- Only a new kind of hard-stop logic beyond state, age and sex needs a release. [Confirmed — Requirements Summary; Questions Sheet, Dr. Perez]
- The state message is "Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic.", with {{STATE_NAME}} replaced by the visitor's state. [Confirmed — CIF v7 L171]
**Added:**
- The sex hard stop is set per condition with the allowed sex at birth. It applies to Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection (female only) and Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation (male only). [Confirmed — CIF v7.2 New Visit, "Patients assigned … at birth only" rows]
- The age hard stop is under 18 for every condition. Motion Sickness also hard-stops a patient aged 65 or older, checked from the date of birth when the patient selects Motion Sickness, with the message: "For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged." Other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). [Confirmed — CIF v7.2 New Visit L31, L3486]
- Besides state, age and sex, CIF v7.2 has answer-level hard stops (any "Yes" to a self-harm question, Motion Sickness at age 65 or older, and the condition-specific stops for Cold Sore Prevention, Male Pattern Baldness and Nausea and Vomiting); these are set as answer outcomes in the questionnaire (EPIC-CFG-US-001 / ECURA-68) with no release. Only a new kind of hard-stop logic needs a release. [Confirmed — Requirements Summary; Questions Sheet, Dr. Perez; CIF v7.2 New Visit L17, L63, L884, L3148, L3486, L3805]
- The state message is "Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in [state]. Please contact your primary care provider or visit an urgent care clinic.", with [state] replaced by the visitor's state. [Confirmed — CIF v7.2 New Visit L30]
**Source:** jira-ops-v72/ECURA-74.doc.json (v7.2 variant); v7.2 fix: release-rule line now lists the v7.2 answer-level hard stops

### ECURA-77 [Ready to QA] (7 ops)
**Removed:**
- As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note, linked rejection message and, for each red flag, an urgency of ER, Urgent Care, PCP or Redirect, without a release, so that clinical logic evolves with real cases.
- In a condition's questionnaire, the user can mark an answer option as a red flag or a yellow flag. The other per-answer outcomes are hard stop and green.
- Each red-flag rule has one referral urgency, starting from the Referral Urgency column in CIF v7: ER (go to the emergency room now), Urgent Care (be seen today or within 24 hours), PCP (see your primary care provider within 1–2 weeks) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — E-1106-11, Dr. Perez email; CIF v7 Legend "Referral Urgency"]
- Pregnancy red flags use the urgency set in that CIF: usually PCP, with "or OB/midwife" added to the warning text (there is no separate OB/GYN level); Genital Herpes Outbreak, Menstrual Cramp, Shingles, Tickbite Prophylaxis and UTI set Urgent Care. [Confirmed — CIF v7 Legend "Referral Urgency" and each CIF's pregnancy question]
- The per-answer outcomes follow CIF v7: Hard stop, Red flag (ER / Urgent Care / PCP / Redirect), Yellow flag, Green flag and Allergy flag. The design's outcome set (Green / Hard stop / Recommended care / Urgent care / Emergency screen) has no client source and is not used. [Confirmed — CIF v7 Legend "Referral Urgency"]
- The order is ER, then Urgent Care, then PCP, then Redirect; a Redirect never outranks a real referral (e.g. blisters with a fever: the fever's Urgent Care referral is shown). [Confirmed — CIF v7 Legend "Referral Urgency"]
- Red, yellow and green flags per answer option and hard stops are set in the admin and published with no code change. Only a new kind of logic needs a release.
**Added:**
- As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note, linked rejection message and, for each red flag, a care level of Emergency room now, Urgent care today or Primary care provider within 1 to 3 days, without a release, so that clinical logic evolves with real cases.
- In a condition's questionnaire, the user can mark an answer option as a red flag or a yellow flag. The other per-answer outcomes are hard stop, hides / greys and information only. [Confirmed — CIF v7.2 New Visit "Rule types"]
- Each red-flag rule has one care level, set in the CIF Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days. There is no Redirect level. Each level uses its one generic patient message (EPIC-REF-US-003). [Confirmed — E-1106-11, Dr. Perez email; CIF v7.2 New Visit "Referral screen by care level"; Dr. Perez, Questions Sheet 2026-12-07]
- Pregnancy red flags use the care level set in that CIF: Primary care provider within 1 to 3 days, except Genital Herpes Outbreak, Menstrual Cramps, Shingles, Tick Bite Prophylaxis and UTI (Urgent care today). The referral message is the same for every condition; no "or OB/midwife" text is added. [Confirmed — CIF v7.2 New Visit pregnancy rows (L1976, L3336, L4842, L5143, L5383) and "Referral screen by care level"]
- The per-answer outcomes follow CIF v7.2: Hard stop, Red flag (Emergency room now / Urgent care today / Primary care provider within 1 to 3 days), Yellow flag, Hides / Greys and Information only. The design's outcome set (Green / Hard stop / Recommended care / Urgent care / Emergency screen) has no client source and is not used. [Confirmed — CIF v7.2 New Visit "Rule types"]
- The outcome types are those of CIF v7.2: there is no Green flag and no Allergy Flag; an allergy on file greys the matching options ("Allergy on file") instead of raising a flag. [Confirmed — CIF v7.2 New Visit "Rule types", Standard intake Q6]
- When several red flags are triggered, only the most urgent care level is shown, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit "Rule types" (RED FLAG)]
- Red and yellow flags, hides / greys and hard stops per answer option are set in the admin and published with no code change. Only a new kind of logic needs a release. [Confirmed — CIF v7.2 New Visit "Rule types"]
**Source:** jira-ops-v72/ECURA-77.json; v7.2 fixes: Green/Allergy Needs Clarification replaced by a confirmed line; "other outcomes are hard stop and green" and "red, yellow and green flags" lines rewritten

### ECURA-89 [Done] (1 ops)
**Removed:**
- [Needs Clarification — the library header says 50 conditions but has 46 sections; Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note have none.]
**Added:**
- No condition-specific rejection messages are needed for Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tick Bite Prophylaxis or Work Note: as of CIF v7.2 every red flag uses one of three generic messages (EPIC-REF-US-003 / ECURA-311). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-89.json (Questions Sheet draft, not affected by v7.2)

### ECURA-132 [Done] (1 ops)
**Removed:**
- [Needs Clarification — the work or school note add-on price]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-132.json (Questions Sheet draft, not affected by v7.2)

### ECURA-140 [Ready to QA] (4 ops)
**Removed:**
- The age hard stop is 18+ only; other age logic is done as option or flag rules using age. [Confirmed — CIF v7]
- For UTI, yeast infection, bacterial vaginosis and erectile dysfunction, when the sex assigned at birth does not fit the condition, the visit stops.
- Any hard stop ends the visit, shows the referral page, and never collects payment.
- On a hard stop, Continue is disabled, the patient-facing warning is shown and a "Return to Condition" button is offered; there is no "Change my answer" option. [Confirmed — CIF v7]
**Added:**
- The age hard stop is under 18 for every condition. Motion Sickness also hard-stops a patient aged 65 or older, checked from the date of birth when the patient selects Motion Sickness, with the message: "For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged." Other age logic is done as option or flag rules using age. [Confirmed — CIF v7.2 New Visit L31, L3486]
- When the sex assigned at birth does not fit a condition limited to one sex, the visit stops: Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection (female only) and Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation (male only). The message is "Service not applicable. This visit is intended for [condition] symptoms in patients assigned [sex] at birth. Please seek in-person evaluation for appropriate care." [Confirmed — CIF v7.2 New Visit L32 and "Patients assigned … at birth only" rows]
- Any hard stop ends the visit, shows its own message in place on that screen (not the In-Person Care Recommendation), and never collects payment. [Confirmed — CIF v7.2 New Visit "Rule types" (HARD STOP)]
- On a hard stop, Continue is disabled, the message appears in place on that screen with a "Return to conditions" button, and no charge is made; there is no "Change my answer" option. [Confirmed — CIF v7.2 New Visit "Rule types" (HARD STOP); CIF v7]
**Source:** jira-ops-v72/ECURA-140.doc.json (v7.2 variant); v7.2 fix: "hard stop shows the referral page" replaced by the v7.2 in-place message

### ECURA-153 [In QA] (2 ops)
**Removed:**
- [Needs Clarification — client approval of the other comparison figures]
**Added:**
- The comparison figures from the client website prototype are approved: urgent care "Typical cost $150 to $250" and "Wait time 1 to 3 hours", and the typical telemedicine rows. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- The FAQ includes the prior-authorization policy (Ecura Health does not process insurance prior authorizations). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-153.json (Questions Sheet draft, not affected by v7.2)

### ECURA-167 [In Progress] (1 ops)
**Removed:**
**Added:**
- Methimazole and PTU are not available for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-167.json (Questions Sheet draft, not affected by v7.2)

### ECURA-168 [Ready to QA] (1 ops)
**Removed:**
- [Needs Clarification — the work/school note add-on price (ECURA-47)]
**Added:**
- The work or school note add-on costs $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-168.json (Questions Sheet draft, not affected by v7.2)

### ECURA-226 [Ready to QA] (1 ops)
**Removed:**
**Added:**
- Account creation has a required checkbox acknowledging the prior-authorization policy (Ecura Health does not complete prior authorization requests); the account cannot be created until it is ticked. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-226.json (Questions Sheet draft, not affected by v7.2)

### ECURA-251 [Ready to Work] (1 ops)
**Removed:**
- Dr. Perez supplies the medication information for all 252 options; rows marked "NEW — needs physician approval" are still under her review and may change. [Confirmed — Dr. Perez email 6-Nov]
**Added:**
- Dr. Perez supplies the medication information for all 252 options; the rows marked "NEW — needs physician approval" are approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
**Source:** jira-ops/ECURA-251.json (Questions Sheet draft, not affected by v7.2)

### ECURA-263 [Ready to Work] (5 ops)
**Removed:**
- As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, and be able to go back and correct an answer, so that I am not charged and do not submit a visit that will be declined.
- When the patient's answers hide or grey out every medication option for the condition, the treatment step shows a message that Ecura cannot treat the condition online instead of an option list. [Confirmed — E-1106-02, Dr. Perez email]
- The patient cannot submit the visit. [Confirmed — E-1106-02, Dr. Perez email]
- The recommended level of care is the condition's CIF v7 value (e.g. Birth Control: PCP (OB/midwife)); PCP where the CIF sets none. [Confirmed — CIF v7]
- The visit is saved and flagged "No safe option" on the physician dashboard; the patient sees the no-safe-option message, cannot continue to payment and is not charged (same as red flags, Questions Sheet R40). [Confirmed — Dr. Perez email 6-Nov; CIF v7 "Reject (no safe option)"]
**Added:**
- As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, and be able to go back and correct an answer, so that I am not charged for a visit that will be declined.
- Having no safe treatment option left (every option hidden by the patient's answers) is a Red Flag with the care level Primary care provider within 1 to 3 days: the patient can still submit the visit and at Submit sees the generic referral message. [Confirmed — CIF v7.2 New Visit L12, L37, L62]
- [Needs Clarification — CIF v7.2 Standard intake Q8 lists a per-condition "no safe option" patient message, but L12 and L62 say the patient submits and sees the generic referral message; confirm whether the treatment step shows any message before Submit, and whether the message in AC-EPIC-MED-US-008.2 is kept. Pending Dr. Perez.]
- The care level is always Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit L62]
- The visit is saved and shown on the physician dashboard with the red-flag label "no eligible treatment option"; as for every red flag, the patient goes to the referral screen at Submit, is not asked for ID, pharmacy or payment, and is not charged. [Confirmed — CIF v7.2 New Visit L14, L62]
**Source:** jira-ops-v72/ECURA-263.doc.json (v7.2 variant); v7.2 fixes: user-story paragraph no longer says the patient cannot submit; "treatment step shows a message instead of an option list" line removed (it is the open Q8 question); Needs Clarification marked pending Dr. Perez

### ECURA-268 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.]
**Added:**
- The consent step of every visit shows a reminder of the prior-authorization policy (Ecura Health does not complete prior authorization requests). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- The policy is also listed in the FAQ (ECURA-153) and accepted with a required checkbox at account creation (EPIC-AUTH-US-015 / ECURA-226). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-268.json (Questions Sheet draft, not affected by v7.2)

### ECURA-275 [Ready to Work] (8 ops)
**Removed:**
- Symptom and history questions are answered by selecting from listed options (single or multiple select as set in the CIF), not by free typing. Free text appears only where the CIF asks for it: allergies, current medications, medical conditions, the "Other" past-treatment box and the optional note to the physician. [Confirmed — CIF v7 Adaptive Interview Engine]
- "Is there anything else your physician should know?" is optional free text of up to 250 characters, just before the confirmation step, with the text under the box: "Use this space for health information your physician should know. The medications, doses, and quantities shown are the options available through this visit — requests for different medications, doses, or refills can't be accommodated here." If filled in, the visit gets a Yellow Flag; the text is never used to build a prescription. [Confirmed — CIF v7 Adaptive Interview Engine]
- [Needs Clarification — CIF v7 says "No hint text appears under any question", yet the physician-note box has text under it; confirm this box is the only exception.]
- What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. [Needs Clarification — the per-condition pain rows are marked "NEW — needs physician approval" in CIF v7 (20 of 20)]
- Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). [Needs Clarification — 32 of the 36 cross-visit rules in CIF v7 are marked "NEW — needs physician approval"; the other 4 automate an existing rule]
- No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form (except the emergency screen in EPIC-INTAKE-US-003, if it is kept).
- [Needs Clarification — CIF v7 still ends the visit mid-form beyond state, age and sex: Cold Sore Suppressive (an active cold sore redirects), Male Pattern Baldness and Nausea/Vomiting (HARD STOP), Halitosis and Tickbite ("I do not want treatment" ends the visit). Dr. Perez moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm whether these CIF rows end the visit mid-form or become referrals at submit (emergency answers: EPIC-INTAKE-US-003).]
- Returning patients get the v7 Returning Visit questionnaire (all 52 conditions) within 12 months for episodic conditions, and within 3 months after the last prescription ends for refills; after that they answer the full CIF. [Confirmed — Dr. Perez, v7 Returning Visit doc, 6 Nov]
**Added:**
- Symptom and history questions are answered by selecting from listed options (single or multiple select as set in the CIF), not by free typing. Free text appears only where the CIF asks for it: allergies, current medications, medical conditions and the "Other" past-treatment box. [Confirmed — CIF v7 Adaptive Interview Engine; CIF v7.2 New Visit Standard intake Q6–Q7]
- There is no free-text "Is there anything else your physician should know?" question: the CIF v7.2 standard intake (Q1–Q10) has no physician-note box. [Confirmed — CIF v7.2]
- No hint or helper text appears under any question; where an explanation is needed it is part of the question wording itself (for example the UTI and Yeast Infection hemoglobin A1c questions: "(This is a blood test that shows your average blood sugar over the past 3 months.)"). [Confirmed — CIF v7.2 New Visit L5377, L5648]
- What the pain score does: on the 0–10 scale, 9–10 is a Red Flag where pain is a warning sign and 7–8 is a Yellow Flag; Shingles and Gout Attack are information only (no flag). A condition can set its own rule (Canker Sores and Cold Sores: 9–10 is a Yellow Flag). Pain that points to a different diagnosis is still a red flag without a rating. All pain rows are physician-approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2 New Visit L7, L55, L678, L768]
- Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). All cross-visit rules, including those marked "NEW — needs physician approval", are approved in CIF v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
- No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form. There is no emergency (911) screen during the questionnaire, for new visits and Bridge Refills alike: red flags, including ER-level ones, are shown only after Submit. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Answers that CIF v7 marked STOP NOW stay hard stops in CIF v7.2 ("Every former STOP NOW rule is a HARD STOP"): Cold Sore Prevention (wants treatment for a current cold sore; the message points to the Cold Sores visit), Male Pattern Baldness (trying to conceive and does not want to proceed) and Nausea and Vomiting (does not accept the ondansetron serotonin-syndrome risk). Period Delay (currently using birth control) is a red flag, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit L58, L884, L3148, L3720, L3805]
- [Needs Clarification — Halitosis and Tick Bite Prophylaxis have one treatment each and CIF v7 ended the visit on "I do not want treatment". CIF v7.2 still offers "Proceed / I do not want treatment" for single-treatment conditions (Standard intake Q8) but gives no outcome for declining. Hard stop, or end the visit without a referral? Pending Dr. Perez.]
- Hard stops end the visit immediately on that screen, with no charge, and are used for: state not served; under 18; wrong sex at birth for the condition; any "Yes" to a self-harm question (Flight Anxiety, Performance Anxiety, and the Smoking Cessation returning check-in); Motion Sickness at age 65 or older; and the condition-specific stops in the CIF (Cold Sore Prevention: wants treatment for a current cold sore; Male Pattern Baldness: trying to conceive and does not want to proceed; Nausea and Vomiting: does not accept the ondansetron serotonin-syndrome risk). Every former "STOP NOW" rule is a hard stop. Every other clinical exclusion, including no safe treatment option left, is a red flag shown after Submit. [Confirmed — CIF v7.2 New Visit L17, L58, L62–63, L884, L1884, L3148, L3486, L3644, L3805; Returning Visit L2120]
- Returning patients get the CIF v7.2 Returning Visit questionnaire (all 52 conditions): for episodic conditions after an Ecura visit for the same condition in the past 12 months, and for refill conditions while an Ecura prescription for the condition is active or ended within the past 3 months; one-time events are always a New Visit. Otherwise they answer the full CIF. [Confirmed — Dr. Perez, v7 Returning Visit doc, 6 Nov; CIF v7.2 New Visit L46]
**Source:** jira-ops-v72/ECURA-275.doc.json (v7.2 variant); v7.2 fixes: sheet hint-text lines dropped (v7.2: no hint text); physician-note box line replaced (v7.2: no note box); free-text list no longer names the note; returning-visit line relabelled to v7.2 windows; Halitosis/Tick Bite Needs Clarification marked pending Dr. Perez

### ECURA-276 [Ready to Work] (9 ops)
**Summary change:** "As a Patient, I should be able to see an emergency (call 911) screen when an answer indicates I need emergency care, so that I seek urgent help immediately." → "As a Patient, I should be able to see the "Emergency room now" referral, including when to call 911, as soon as I submit answers that indicate I need emergency care, so that I seek urgent help immediately."
**Removed:**
- [Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is.]
- The screen is shown only for answers configured as emergency-level; answers at Urgent Care level, yellow flags and other red flags never show it.
- Emergency-level answers are those whose CIF v7 Referral Urgency is "ER" (Go to the emergency room now). [Confirmed — CIF v7]
- [Needs Clarification — the level for red-flag rows that have no Referral Urgency in CIF v7 (see ECURA-311)]
- The screen tells the patient to call 911 or go to the nearest emergency room and gives a "Call 911" action that starts a phone call to 911 on a phone.
- The screen does not offer a way to continue the questionnaire.
- [Needs Clarification — exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.]
- After submission the patient reaches the In-Person Care Recommendation (EPIC-REF-US-003) at Emergency level ("immediate emergency evaluation, including calling 911 when appropriate"). It is shown immediately, can be downloaded as a PDF, and no fee is charged. [Confirmed — Questions Sheet R33, Dr. Perez]
**Added:**
- There is no emergency (911) screen during the questionnaire, for new visits and Bridge Refills alike: red flags, including ER-level ones, are shown only after Submit. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Only ER-level red flags lead to the "Emergency room now" referral at Submit; Urgent Care and PCP red flags and yellow flags never do.
- Emergency-level answers are red flags whose care level in the CIF Rule column is "Emergency room now" (CIF v7.2 New Visit: 14 rules; Returning Visit: 18); every red flag carries a care level. [Confirmed — CIF v7.2]
- An ER-level red flag shows the "Emergency room now" message at Submit: "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911." followed by "Your payment has not been processed. You owe nothing for this visit." The urgent-care list is hidden. [Confirmed — CIF v7.2 New Visit "Referral screen by care level" and "Rule types" (RED FLAG)]
- After submission the patient reaches the In-Person Care Recommendation (EPIC-REF-US-003) at the "Emergency room now" level, with the message in AC-EPIC-INTAKE-US-003.2. It is shown immediately, can be downloaded as a PDF, and no fee is charged. [Confirmed — Questions Sheet R33, Dr. Perez; CIF v7.2 New Visit "Referral screen by care level"]
**Source:** jira-ops-v72/ECURA-276.doc.json (v7.2 variant); v7.2 fixes: "CIF v7 Referral Urgency ER" line and its Needs Clarification replaced; outcome line now cites the v7.2 "Emergency room now" message

### ECURA-278 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — the SRS also excludes methimazole/PTU for hypothyroidism; no client source states this. Confirm.]
**Added:**
- Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are shown as not available and are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-278.json (Questions Sheet draft, not affected by v7.2)

### ECURA-285 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use a 911 screen at 180/110; the SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003.]
**Added:**
- A blood pressure red flag, including an ER-level one, is shown only after Submit; there is no 911 screen during the refill questionnaire. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use 180/110; the SRS adds 150/95 = yellow.]
**Source:** jira-ops/ECURA-285.json (Questions Sheet draft, not affected by v7.2)

### ECURA-302 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — the Eyelash CIF calls the photo optional but marks it Required.]
**Added:**
- Eyelash Thinning: the eyelash photos (both eyes open, looking straight ahead; both eyes closed) are required. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-302.json (Questions Sheet draft, not affected by v7.2)

### ECURA-305 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — the add-on note price is still to be set by Dr. Perez (11-02 O6, A21).]
**Added:**
- The work note and school note add-on each cost $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-305.json (Questions Sheet draft, not affected by v7.2)

### ECURA-311 [Ready to Work] (9 ops)
**Removed:**
- The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service; the recommended level of care; and a statement that no consultation fee was charged.
- For a PCP-level referral, the page tells the patient to see their primary care provider within 1–2 weeks and lists no urgent cares; non-urgent exclusions never generate an urgent-care referral or list.
- Each red flag has one urgency, set in the CIF v7 Referral Urgency column: ER ("immediate emergency evaluation, including calling 911 when appropriate"), Urgent Care ("evaluation at the nearest urgent care facility" — be seen today or within 24 hours), PCP (see your primary care provider within 1–2 weeks) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"]
- Pregnancy red flags use the urgency set in that CIF: usually PCP, with "or OB/midwife" added to the warning text (there is no separate OB/GYN level); Genital Herpes Outbreak, Menstrual Cramp, Shingles, Tickbite Prophylaxis and UTI set Urgent Care. [Confirmed — CIF v7 Legend "Referral Urgency" and each CIF's pregnancy question]
- When several red flags are triggered, only the highest urgency is shown, in the order ER, Urgent Care, PCP, Redirect; a Redirect never outranks a real referral (e.g. blisters with a fever: the fever's Urgent Care referral is shown). [Confirmed — CIF v7 Legend "Referral Urgency"]
- The 117 red-flag rows with no Referral Urgency in the Google Doc column take the care level from Dr. Perez's v7 New Visit document (6 Nov), which gives a level for every red flag.
- Any row that cannot be matched to that document is sent to Dr. Perez as a short list for her to set the level.
- Non-urgent red flags use the PCP level (see your primary care provider within 1–2 weeks); non-urgent eligibility exclusions do not automatically generate an urgent-care referral. Hard stops (wrong state, age, sex) stay on the hard-stop referral page (EPIC-ELIG-US-001). [Confirmed — CIF v7 Legend "Referral Urgency"; Questions Sheet R33, Dr. Perez]
**Added:**
- The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the generic message for the recommended level of care (AC-EPIC-REF-US-003.3); and a statement that no consultation fee was charged.
- Nearby care is searched around the device location; when location access is denied, the patient is asked for a ZIP code and the search runs around it; with no ZIP, the page shows the recommendation without a list and "Search for an urgent care near you." [Confirmed — current location: Dr. Perez, call 2026-10-29; moved from ECURA-150]
- For a Primary care provider within 1 to 3 days referral, the page lists nearby primary care and urgent care; for an Emergency room now referral the urgent-care list is hidden. [Confirmed — CIF v7.2 New Visit "Referral screen by care level"]
- [Needs Clarification — how many nearby primary care options are listed and from which source (urgent cares use the 2–3 nearest within 25 miles).]
- Each red flag has one care level, set in the CIF Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days. There is no Redirect level. [Confirmed — CIF v7.2 New Visit "Rule types"; Dr. Perez, Questions Sheet 2026-12-07]
- Every red flag uses one of three generic messages; there are no condition-specific referral messages. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2 New Visit L59]
- Emergency room now: "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911." followed by "Your payment has not been processed. You owe nothing for this visit." The urgent-care list is hidden. [Confirmed — CIF v7.2 New Visit "Referral screen by care level" and "Rule types" (RED FLAG)]
- Urgent care today: "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to an urgent care clinic today." followed by "Your payment has not been processed. You owe nothing for this visit." and nearby urgent cares. [Confirmed — CIF v7.2 New Visit "Referral screen by care level" and "Rule types" (RED FLAG)]
- Primary care provider within 1 to 3 days: "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." followed by "Your payment has not been processed. You owe nothing for this visit." and nearby primary care and urgent care. [Confirmed — CIF v7.2 New Visit "Referral screen by care level" and "Rule types" (RED FLAG)]
- Pregnancy red flags use the care level set in that CIF: Primary care provider within 1 to 3 days, except Genital Herpes Outbreak, Menstrual Cramps, Shingles, Tick Bite Prophylaxis and UTI (Urgent care today). The referral message is the same for every condition; no "or OB/midwife" text is added. [Confirmed — CIF v7.2 New Visit pregnancy rows (L1976, L3336, L4842, L5143, L5383) and "Referral screen by care level"]
- When several red flags are triggered, only the most urgent care level is shown, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit "Rule types" (RED FLAG)]
- Every red flag in CIF v7.2 carries its care level in the Rule column (New Visit: 378 red-flag rules: 14 Emergency room now, 136 Urgent care today, 228 Primary care provider within 1 to 3 days; Returning Visit: 408), and the care level is taken from there. [Confirmed — CIF v7.2 New Visit and Returning Visit, Rule column]
- Non-urgent red flags use the Primary care provider within 1 to 3 days level. Hard stops (EPIC-ELIG-US-001; the clinical hard stops in EPIC-INTAKE-US-001) show their own message on that screen (EPIC-ELIG-US-002), not the In-Person Care Recommendation. [Confirmed — CIF v7.2 New Visit "Rule types"; Questions Sheet R33, Dr. Perez; Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops-v72/ECURA-311.doc.json (v7.2 variant); plus: nearby-care search / ZIP fallback line moved here from ECURA-150

### ECURA-320 [Ready to Work] (5 ops)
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
**Source:** jira-ops/ECURA-320.json (Questions Sheet draft, not affected by v7.2)

### ECURA-321 [Ready to Work] (2 ops)
**Removed:**
- [Needs Clarification — the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form; should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit?]
- [Needs Clarification — the SRS makes thyroid palpitations a yellow flag; the Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule.]
**Added:**
- Bridge Refills follow the same rule as acute visits: red flags, including ER-level ones such as HTN chest pain, are shown only after Submit; there is no 911 screen during the refill questionnaire. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- Palpitations on thyroid medication are a red flag with the referral "Primary care provider within 1 to 3 days". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-321.json (Questions Sheet draft, not affected by v7.2)

### ECURA-380 [Backlog] (1 ops)
**Removed:**
- [Needs Clarification — the add-on note amount (see EPIC-DEC-US-019); price to be set by Dr. Perez]
**Added:**
- The work or school note add-on amount is $14.99 (see EPIC-DEC-US-019). [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-380.json (Questions Sheet draft, not affected by v7.2)

### ECURA-387 [Backlog] (1 ops)
**Removed:**
- [Needs Clarification — the add-on note price, to be set by Dr. Perez (design +$15.00 / $54.99 total are examples; MOM 2026-11-02 O6, A21)]
**Added:**
- The note add-on price is $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-387.json (Questions Sheet draft, not affected by v7.2)

### ECURA-400 [Backlog] (3 ops)
**Removed:**
- A refill case shows the last-prescribed date from the patient's proof of current use.
- [Needs Clarification — pending from Dr. Perez: how long since the last fill counts as "too long ago" (the 26-Oct call gives about 6 months for no restart and "e.g. a year" for a red flag); same as ECURA-320]
**Added:**
- Palpitations on thyroid medication: red flag, referral "Primary care provider within 1 to 3 days". [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
- A refill case shows the last pharmacy fill date from the patient's proof of current use.
- A last pharmacy fill more than 6 months ago is a red flag (referral), including when the patient reports a recent dose; a recent dose with an old fill date is noncompliance. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-400.json (Questions Sheet draft, not affected by v7.2)

### ECURA-449 [Backlog] (1 ops)
**Removed:**
- Personalized Notes are shown as written in CIF v7, including rows marked "NEW — needs physician approval", until Dr. Perez approves or changes them.
**Added:**
- Personalized Notes are shown as written in CIF v7.2; the rows marked "NEW — needs physician approval" are approved in v7.2. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]
**Source:** jira-ops/ECURA-449.json (Questions Sheet draft, not affected by v7.2)

### ECURA-454 [Backlog] (4 ops)
**Removed:**
- The PDF shows the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
- The PDF shows the recommended level of care from the CIF v7 Referral Urgency column: ER (immediate emergency evaluation, including calling 911 when appropriate), Urgent Care (nearest urgent care facility, today or within 24 hours) or PCP (primary care provider within 1–2 weeks; for pregnancy "or OB/midwife"), and states that no consultation fee was charged. [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"]
- When more than one red flag is triggered, only the highest urgency is shown, in the order ER, Urgent Care, PCP, Redirect; a Redirect never outranks a real referral. [Confirmed — CIF v7 Legend "Referral Urgency"]
- [Needs Clarification — when the only red flags triggered are Redirects (start a different Ecura visit), is an In-Person Care Recommendation PDF produced, or does the patient see a redirect to the other condition instead?]
**Added:**
- The PDF shows the generic message for the recommended level of care (EPIC-REF-US-003.3).
- The PDF shows the recommended care level from the CIF Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days, with the same wording for every condition (including pregnancy), and states that no consultation fee was charged. [Confirmed — Questions Sheet R33; CIF v7.2 New Visit "Referral screen by care level"; Dr. Perez, Questions Sheet 2026-12-07]
- When several red flags are triggered, only the most urgent care level is shown, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit "Rule types" (RED FLAG)]
**Source:** jira-ops-v72/ECURA-454.json

### ECURA-460 [Backlog] (1 ops)
**Removed:**
- [Needs Clarification — the note fee: the add-on price is not set (MOM 11-02 O6, A21); the client prototype shows $39.99 for a standalone note visit.]
**Added:**
- The note add-on fee is $14.99. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-460.json (Questions Sheet draft, not affected by v7.2)

### ECURA-473 [Backlog] (1 ops)
**Removed:**
- [Needs Clarification — methimazole and PTU are named in the story as hypothyroidism exclusions but appear in no supplied document. Confirm the full exclusion list for each of the three refill conditions]
**Added:**
- Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07]
**Source:** jira-ops/ECURA-473.json (Questions Sheet draft, not affected by v7.2)

### ECURA-482 [Backlog] (3 ops)
**Removed:**
- A total of 3 or more on either screen is a Red Flag: the visit is rejected with the anxiety or depression message and the 988 line. [Confirmed — CIF v7 Adaptive Interview Engine]
- A positive screen has referral urgency PCP, with 988 if the patient reports thoughts of self-harm. [Confirmed — CIF v7 PHQ-2/GAD-2 rows]
- [Needs Clarification — the wording of the anxiety and depression rejection messages is not in CIF v7]
**Added:**
- A total of 3 or more on either screen is a Red Flag with the care level Primary care provider within 1 to 3 days: the patient finishes the questionnaire and at Submit sees the generic referral message; there is no anxiety- or depression-specific message. The scores are shown to the physician. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2 New Visit L56 and the PHQ-2 / GAD-2 rows]
- Thoughts of self-harm are asked as a separate question: any "Yes" is a hard stop, shown immediately: "If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged." [Confirmed — CIF v7.2 New Visit L63]
**Source:** jira-ops-v72/ECURA-482.json

## B. Section C stories (v7.2 only) (14)

### ECURA-44 [Done] (1 ops)
**Removed:**
- A new condition's hard stops (state, age, sex) and its red, yellow and green flags (set per answer option) are configured in the admin without a Thinkitive code change; only a new kind of logic would need a release. [Confirmed — Requirements Summary L365; Questions Sheet R41, Dr. Perez]
**Added:**
- A new condition's hard stops (state, age, sex, and answer-level hard stops such as a self-harm "Yes" or a condition-specific stop) and its red and yellow flags and hides / greys (set per answer option) are configured in the admin without a Thinkitive code change; only a new kind of logic would need a release. [Confirmed — Requirements Summary L365; Questions Sheet R41, Dr. Perez; CIF v7.2 New Visit "Rule types"]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-56 [Done] (1 ops)
**Removed:**
- [Needs Clarification — the CIF v7 recurrence rows are pending physician approval]
**Added:**
- The recurrence rows are physician-approved in CIF v7.2: BV 3rd visit in 12 months → Red Flag, Urgent care today; yeast infection 3rd or more in 12 months → Red Flag, Urgent care today (1 previous → Yellow Flag); UTI 3 or more in 12 months → Red Flag, Primary care provider within 1 to 3 days; cold sores 3rd visit in 12 months, gout 2 or more flares in 12 months and menstrual cramps 3rd visit in 6 months → Yellow Flag. [Confirmed — CIF v7.2 New Visit L7, L336, L778, L2154, L3338, L5369, L5641]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-83 [Ready to QA] (1 ops)
**Removed:**
- When the patient's answers leave no safe option for the condition, the patient sees a message and cannot submit the visit. [Confirmed — E-1106-02, Dr. Perez email]
**Added:**
- When no safe option is left (every treatment option hidden by the patient's answers), it is a Red Flag with the care level Primary care provider within 1 to 3 days: the patient can still submit and sees the generic referral message at Submit (EPIC-MED-US-008). [Confirmed — CIF v7.2 New Visit L12, L62]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-150 [Ready to QA] (5 ops)
**Summary change:** "As a Visitor, I should be able to see an on-screen referral page when a hard stop ends my visit, explaining why Ecura cannot help and what care to seek, so that I know where to go next." → "As a Visitor, I should be able to see a stop message on screen when a hard stop ends my visit, explaining why Ecura cannot help and what care to seek, so that I know where to go next."
**Removed:**
- When a hard stop ends the visit, a referral page appears on screen at that moment.
- When the referral page recommends urgent care, it lists nearby urgent cares from a maps/places API (e.g. Google Places, urgent-care type) searched around the device location. [Confirmed — current location: Dr. Perez, call 2026-10-29]
- The list shows the 2–3 nearest urgent cares within 25 miles, each with name, address, distance and a directions link.
- When location access is denied, the visitor is asked for a ZIP code and the search runs around it; with no ZIP, the page shows the recommendation without a list and "Search for an urgent care near you."
**Added:**
- When a hard stop ends the visit, its message appears in place on that screen at that moment, with a "Return to conditions" button; Continue is disabled. [Confirmed — CIF v7.2 New Visit "Rule types" (HARD STOP)]
- Hard-stop messages carry no nearby-care list; nearby care is listed only on the red-flag referral screen at Submit (EPIC-REF-US-003 / ECURA-311). [Confirmed — CIF v7.2 New Visit L17–26, L30–32, L63]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-250 [Ready to Work] (2 ops)
**Removed:**
- The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose".
- Choosing "Let my physician choose" lets the patient continue without selecting a medication option.
**Added:**
- The treatment step offers two choices: "My clinician will choose" and "I'd like to choose from recommended options", with no hint text. Single-treatment conditions show "Proceed / I do not want treatment" instead. [Confirmed — CIF v7.2 New Visit Standard intake Q8]
- Choosing "My clinician will choose" lets the patient continue without selecting a medication option.
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-259 [Ready to Work] (1 ops)
**Removed:**
- When no safe option is left, the patient sees a message and cannot submit the visit (EPIC-MED-US-008). [Confirmed — E-1106-02, Dr. Perez email]
**Added:**
- When no safe option is left (every treatment option hidden by the patient's answers), it is a Red Flag with the care level Primary care provider within 1 to 3 days: the patient can still submit and sees the generic referral message at Submit (EPIC-MED-US-008). [Confirmed — CIF v7.2 New Visit L12, L62]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-293 [Ready to Work] (1 ops)
**Removed:**
- [Needs Clarification — the CIF v7 recurrence rows are pending physician approval]
**Added:**
- The recurrence rows are physician-approved in CIF v7.2: BV 3rd visit in 12 months → Red Flag, Urgent care today; yeast infection 3rd or more in 12 months → Red Flag, Urgent care today (1 previous → Yellow Flag); UTI 3 or more in 12 months → Red Flag, Primary care provider within 1 to 3 days; cold sores 3rd visit in 12 months, gout 2 or more flares in 12 months and menstrual cramps 3rd visit in 6 months → Yellow Flag. [Confirmed — CIF v7.2 New Visit L7, L336, L778, L2154, L3338, L5369, L5641]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-372 [Backlog] (2 ops)
**Removed:**
- Each red-flag answer shows the rule that triggered it and its urgency (ER, Urgent Care, PCP or Redirect). [Confirmed — CIF v7 Legend "Referral Urgency"]
- Allergy Flags are shown in their own Allergy Review section (EPIC-CASE-US-012) and anxiety/depression screening scores in their own panel (EPIC-CASE-US-013).
**Added:**
- Each red-flag answer shows the rule that triggered it (its label) and its care level: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2 New Visit "Rule types" (RED FLAG)]
- Reported allergies are shown in their own Allergy Review section (EPIC-CASE-US-012) and anxiety/depression screening scores in their own panel (EPIC-CASE-US-013). An allergy greys options; it is not a flag. [Confirmed — CIF v7.2 New Visit "Rule types"]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-383 [Backlog] (1 ops)
**Removed:**
- For a pregnancy referral the Provider chooses PCP and the message adds "or OB/midwife". [Confirmed — CIF v7 Legend]
**Added:**
- For a pregnancy referral the Provider chooses PCP; no "or OB/midwife" text is added, so the referral wording is the same for every condition. [Confirmed — CIF v7.2 New Visit "Referral screen by care level" (applied to physician referrals by the 2026-12-07 decision to follow v7.2)]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-395 [Backlog] (2 ops)
**Removed:**
- Referrals screened at intake show the CIF v7 level: ER, Urgent Care or PCP; a PCP referral for pregnancy shows "PCP (or OB/midwife)". [Confirmed — CIF v7 Legend "Referral Urgency"]
- A Redirect is not a referral: it is recorded as the outcome "Redirected to [condition]" and does not appear in the Referral issued tab.
**Added:**
- Referrals screened at intake show the CIF v7.2 care level: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days, with the same wording for every condition, including pregnancy (no "or OB/midwife"). [Confirmed — CIF v7.2 New Visit "Referral screen by care level"]
- There is no Redirect outcome. The former Cold Sore Prevention redirect is a hard stop whose message points the patient to the Cold Sores visit, so it does not appear in the Referral issued tab. [Confirmed — CIF v7.2 New Visit L884]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-398 [Backlog] (1 ops)
**Removed:**
- When every option for the condition is unsafe, the case does not reach the Provider: the finding is a hard stop at intake.
**Added:**
- When every treatment option for the condition is hidden by the patient's answers, it is not a hard stop: the visit is a Red Flag (Primary care provider within 1 to 3 days) recorded for the physician with the label "no eligible treatment option", and the patient sees the generic referral message at Submit. [Confirmed — CIF v7.2 New Visit L12, L62]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-422 [Backlog] (1 ops)
**Removed:**
- [Needs Clarification — is the 988 self-harm stop also recorded and flagged?]
**Added:**
- The self-harm question ("Yes" → 988 message) is an intake hard stop: like any intake hard stop it creates no visit and keeps only an audit entry; it is not flagged in the queue. [Confirmed — CIF v7.2 New Visit L63]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-470 [Backlog] (2 ops)
**Removed:**
- [Needs Clarification — no document states a default look-back period]
- A simplified return visit is an acute visit for a recurring condition. It is not a bridge refill and does not count toward the bridge refill limit (EPIC-RET-US-001).
**Added:**
- The default look-back depends on the condition type: episodic conditions, an Ecura visit for the same condition in the past 12 months; refill conditions, an active Ecura prescription for the condition or one that ended within the past 3 months; one-time events are always a New Visit, with the profile pre-filled. [Confirmed — CIF v7.2 New Visit L46]
- A returning visit (episodic or refill condition in CIF v7.2) is not a Bridge Refill (Hypertension, Hyperlipidemia, Hypothyroidism) and does not count toward the bridge refill limit (EPIC-RET-US-001). [Confirmed — CIF v7.2 New Visit L46]
**Source:** CIF v7.2 (v72-check.md section C)

### ECURA-485 [Backlog] (5 ops)
**Removed:**
- An answer reporting an allergy or possible allergy to a medication, ingredient or related drug class raises an Allergy Flag, a flag type separate from hard stop, red, yellow and green. [Confirmed — CIF v7 Legend]
- An Allergy Flag does not stop the visit; the patient continues to payment unless the allergy leaves no safe medication option (EPIC-MED-US-008). [Confirmed — CIF v7 Legend]
- The patient never sees the Allergy Flag.
- Allergy Flags are shown in a dedicated Allergy Review section of the case, in dark purple text on a light purple highlight. [Confirmed — CIF v7 Legend]
- [Needs Clarification — CIF v7 tallies hard stops, red and yellow flags separately; are Allergy Flags tallied too?]
**Added:**
- An allergy on file greys the matching treatment options, which stay visible with the label "Allergy on file" and cannot be selected; there is no separate Allergy Flag outcome. [Confirmed — CIF v7.2 New Visit "Rule types" (HIDES / GREYS), Standard intake Q6]
- An allergy does not stop the visit. If no safe option is left, that is a Red Flag with the care level Primary care provider within 1 to 3 days (EPIC-MED-US-008). [Confirmed — CIF v7.2 New Visit L12, L62]
- The patient's reported allergies are shown in a dedicated Allergy Review section of the case, in dark purple text on a light purple highlight. [Confirmed — CIF v7 Legend]
**Source:** CIF v7.2 (v72-check.md section C)


## 2. Questions Sheet answers, column C (24)

Changed from `sheet-answers.json`: ECURA-275 Q1 and Q5 (rewritten to v7.2); ECURA-89 Q3, ECURA-276 Q4 and ECURA-482 Q2 (citation now adds CIF v7.2). The other answers are unchanged.

| Tab | Key | Q | Answer (column C) | Changed |
|---|---|---|---|---|
| Sprint 1 | ECURA-32 | 4 | 4. Use no-reply@ecurahealth.com; Dr. Perez will set it up in Google Workspace and send the sending details once it is ready. If a provider replies to an invitation, the reply goes to support@ecurahealth.com so replies aren't lost. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-47 | 1 | 1. The work/school note add-on is $14.99. It is charged only when the note is issued, as already confirmed in Questions Sheet R5. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-89 | 3 | 3. No condition-specific rejection messages are needed. As of v7.2, every red flag uses one of three generic messages: Emergency room now, Urgent care today, Primary care provider within 1 to 3 days (exact texts in ECURA-311). (Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2) | yes |
| Sprint 1 | ECURA-132 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-153 | 3 | 3. Yes, approved: the comparison figures from the website prototype (urgent care "$150 to $250", "1 to 3 hours", and the typical telemedicine rows). (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-167 | 2 | 2. Yes. Methimazole and PTU are excluded from hypothyroidism since they treat hyperthyroidism, and are not included in the list; patients sometimes do not know the difference in their diagnosis. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-268 | 4 | 4. The policy is listed in the FAQ, accepted with a required checkbox at account creation, and repeated as a reminder on each visit's consent step. No wording was given beyond the existing policy text. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-275 | 1 | 1. Updated per CIF v7.2 (v7.2 is followed where it differs from the sheet answer): every former STOP NOW rule stays a hard stop: Cold Sore Prevention (wants treatment for a current cold sore; the message points to the Cold Sores visit), Male Pattern Baldness (trying to conceive and does not want to proceed) and Nausea and Vomiting (does not accept the ondansetron serotonin-syndrome risk). Period Delay (currently using birth control) is a red flag, primary care provider within 1 to 3 days. The hard stops are: state not served, under 18, wrong sex at birth for the condition, any "Yes" to a self-harm question, Motion Sickness at age 65 or older, and those condition-specific stops. No safe prescription left is a red flag (primary care provider within 1 to 3 days), not a hard stop: the patient can still submit and gets the generic referral message. Open: the outcome when a Halitosis or Tick Bite Prophylaxis patient chooses "I do not want treatment" (hard stop, or end the visit without a referral) is pending Dr. Perez. (Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2) | yes |
| Sprint 1 | ECURA-275 | 2 | 2. Approved: all "NEW — needs physician approval" rows, including the 20 pain rows, are approved in CIF v7.2, sent by email. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-275 | 3 | 3. Approved: all "NEW — needs physician approval" rows, including the 32 cross-visit rules, are approved in CIF v7.2, sent by email. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-275 | 5 | 5. Per CIF v7.2 (followed over the sheet answer): no hint or helper text appears under any question; where an explanation is needed it is part of the question wording (for example the hemoglobin A1c questions). There is no physician-note box ("Is there anything else your physician should know?") in the standard intake. The sheet's hint-text list (photo uploads, lab values, kidney disease stage, height, weight and date fields) is not used. (CIF v7.2) | yes |
| Sprint 1 | ECURA-276 | 1 | 1. No mid-questionnaire 911 screen. Red flags, including ER-level ones, show only after Submit, for acute visits and Bridge Refills alike. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-276 | 4 | 4. Not needed: there is no mid-form emergency screen. At Submit, ER-level red flags show the generic "Emergency room now" message (exact text in ECURA-311). (Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2) | yes |
| Sprint 1 | ECURA-302 | 3 | 3. The eyelash photo is required. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-305 | 1 | 1. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-320 | 1 | 1. Refill history is based on the last pharmacy fill date, not on when the patient says they last took it. Last fill more than 6 months ago = red flag (referral). A recent dose with an old fill date means noncompliance. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-321 | 1 | 1. No. Bridge Refills follow the same rule as acute visits: red flags, including ER-level ones, show only after Submit; no 911 screen during the questionnaire. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 1 | ECURA-321 | 2 | 2. Red flag: palpitations on thyroid medication = primary care provider within 1 to 3 days. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-380 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-387 | 2 | 2. $14.99 for the add-on note. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-400 | 1 | 1. Last pharmacy fill more than 6 months ago = red flag (referral), based on the pharmacy fill date, not on when the patient says they last took it; a recent dose with an old fill date means noncompliance. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-460 | 3 | 3. The add-on note fee is $14.99; the standalone note visit stays $39.99 (ECURA-303). (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-473 | 1 | 1. Methimazole and PTU are excluded from hypothyroidism since they treat hyperthyroidism, and are not included in the list. No other exclusions were named. (Dr. Perez, Questions Sheet 2026-12-07) |  |
| Sprint 2 | ECURA-482 | 2 | 2. No condition-specific messages are needed. As of v7.2, every red flag uses one of three generic messages (Emergency room now / Urgent care today / Primary care provider within 1 to 3 days). (Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2) | yes |

## 3. Open items still for Dr. Perez

1. **Halitosis and Tick Bite Prophylaxis — "I do not want treatment" (ECURA-275, sheet ECURA-275 Q1).** CIF v7.2 offers "Proceed / I do not want treatment" for single-treatment conditions (NV Standard intake Q8) but states no outcome for declining (CIF v7 had a hard stop). Hard stop, or end the visit without a referral?
2. **No-safe-option message on the treatment step (ECURA-263).** v7.2 NV Q8 lists a per-condition "no safe option" patient message, while NV L12 / L62 say the patient submits and sees the generic referral message. Does the treatment step show any message before Submit, and is the v7 text "No safe medication option available…" kept?
3. **Nearby primary care on a PCP-level referral (ECURA-311).** v7.2 lists "nearby primary care and urgent care" for Primary care provider within 1 to 3 days. How many primary care options, and from which source (urgent cares use the 2–3 nearest within 25 miles)?
4. **Prior-authorization checkbox and reminder wording (ECURA-268 / ECURA-226).** Still no exact label. v7.2 NV Q9 has six consent checkboxes and none is about prior authorization; confirm where the reminder sits.
5. **Carried over from the first draft, not affected by v7.2:** ECURA-400 Q3 (red/yellow split beyond thyroid palpitations), ECURA-285 Q1 and ECURA-400 Q4 (BP numbers), ECURA-464 Q2 (email amount with a note add-on), ECURA-153 Q4 and ECURA-95 Q3 (remaining FAQ wording), ECURA-89 Q4 (attorney-reviewed library).

## 4. For review by the QA team (not questions for Dr. Perez)

- **Manual Jira edits needed (apply-ac edits unique paragraphs only):** ECURA-276 has two identical lines "[Needs Clarification — applies only if the mid-form emergency screen is kept …]" (under 003.2 and 003.3), now obsolete, and its headings 003.1 / 003.2 / 003.3 still say "emergency screen". ECURA-485 heading "AC-EPIC-CASE-US-012.1 — Allergy Flag" and ECURA-150 heading "Referral Page Content" are headings and were not renamed.
- **ECURA-383:** the v7.2 "same wording for every condition / no OB/midwife" rule covers red flags at Submit; it was applied to physician-chosen pregnancy referrals as well under the decision. Revert that op if physician referrals should keep "or OB/midwife".
- **ECURA-150:** hard-stop screens now carry no nearby-care list (v7.2). The device-location / ZIP-fallback search line was moved to ECURA-311 so it is not lost.
- **ECURA-44 (Done) and ECURA-150, ECURA-83, ECURA-68, ECURA-77, ECURA-140 (Ready to QA):** AC changes to stories past Ready to Work may need retest.
- **ECURA-473:** "a patient who reaches an excluded medication later in the flow is still hard-stopped (CLONIDINE_REQUEST)". This is a Bridge Refill rule; CIF v7.2 does not cover Bridge Refills, so it was not changed, but it is outside the v7.2 hard-stop list.
- **ECURA-68:** the questionnaire editor still has "optional helper text" per question. v7.2 shows no hint text; the field was left as an editor capability.
- **Not changed:** ECURA-294 (user story only; consistent with the v7.2 returning window). ECURA-268 (six consent checkboxes match v7.2 NV Q9). ECURA-302 eyelash photo (v7.2 has no per-condition photo list).

## 5. New in CIF v7.2 with no Jira story (listed only, no stories created)

1. **Refill check-in for returning refill conditions** (NV L47): "How well is [drug] working?" (not well → Yellow Flag), "Are you using it as directed?" (missing doses or stopped → Yellow Flag), and a condition-specific side-effect checklist (each item Yellow or Red Flag); skipped where the condition already asks "How did [drug] work?". Closest story: ECURA-470.
2. **"Continue your current medicine"** (NV L64): refill conditions only; a listed option the patient already takes for the same condition from another provider is shown first with that label (information only); taken for a different condition → hidden; condition exceptions (Dandruff, Eczema, Facial Acne, Heartburn, Melasma, …). Closest story: ECURA-259.
3. **Dose-adjustment rule and kidney-stage follow-up** (NV L60–61): an answer that would need a dose adjustment is a Red Flag, or hides the affected options; kidney stage "Stage 1 or 2" → continue, any other answer → Red Flag. No CIF-engine story found (ECURA-321 covers Bridge Refills only).
4. **Condition types** (Episodic / Refill / One-time) on every condition (e.g. NV L3466); they drive the returning window (NV L46).
