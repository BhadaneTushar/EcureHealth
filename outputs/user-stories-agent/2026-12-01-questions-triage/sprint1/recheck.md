# Sprint 1 — live NC recheck (2026-12-02)

Source: sprint1/nc-live-2026-12-02.json (89 NC lines, 49 stories) checked against the open sheet questions (19 stories), to-discuss.txt, answers-by-key.json (approved, binding) and the 63 earlier drafts (new-questions-by-key.json). Read-only; nothing written to the Sheet or Jira.

| Class | NC lines |
|---|---|
| NEW | 36 (37 draft questions, 24 stories) |
| ANSWERED (stale in Jira) | 20 |
| COVERED-OPEN | 33 |
| Total | 89 |

Earlier drafts: 27 of 63 are obsolete; 36 are still needed (reused, some reworded, merged or renumbered below).

Numbering continues each story's original numbering in questions.json. ECURA-80 has no original questions, so it starts at 1. Where one NC line holds two unrelated asks (ECURA-275 #2) it gets two questions.

## 1. NEW questions (by story)

### ECURA-32
- NC: the sender email address (Ecura's domain).
  - **4. What is the no-reply sender address on Ecura's domain for provider invitations (sender name "Ecura Health", per the approved Q3 answer)?**

### ECURA-59
- NC: limits on term length or count
  - **3. Are there limits on the length of a search term or on the number of search terms per condition?**

### ECURA-62
- NC: whether a deactivated medication can be reactivated
  - **4. Can a deactivated medication be reactivated later, and does it come back with its earlier restrictions and settings?**

### ECURA-68
- NC: which steps are built-in and locked; the "Allergy checklist" and "Conditional" types are design only
  - **4. Which questionnaire steps are built-in and locked, and are the "Allergy checklist" and "Conditional" question types shown in the design wanted?**

### ECURA-80
- NC: the threshold for "multiple symptoms" (Refill CIF Form 3 §1) is not stated; Dr. Perez to give it.
  - **1. How many symptoms count as "multiple symptoms" in Refill CIF Form 3 §1?**

### ECURA-89
- NC: the library must have attorney review before launch; confirm which version is loaded at go-live.
  - **4. The rejection library must have attorney review before launch: which reviewed version will be loaded at go-live, and by when?**

### ECURA-92
- NC: EPIC-CFG-US-024 / ECURA-95 also covers the FAQ editor; confirm which story owns FAQs, legal pages, consents and AVS templates.
  - **4. Which story owns the editors for legal pages, consents and AVS templates (the FAQ editor is already raised under ECURA-95)?**
- NC: the design shows only message templates; no editor for FAQs, legal pages, consents or AVS templates exists (design gap).
  - **5. The design shows only message templates: will editors for legal pages, consents and AVS templates be designed (design gap)?**
- NC: whether the system blocks a note that names a drug, dosage or quantity, or this is a guideline only (dev-feedback 2026-11-04 on EPIC-ERX-US-008).
  - **6. Does the system block a note that names a drug, dosage or quantity, or is this only a writing guideline?**

### ECURA-95
- NC: FAQ wording other than the review-hours and states answers is still open.
  - **3. Apart from the review-hours and states answers, who supplies and approves the remaining FAQ wording, and by when?**

### ECURA-101
- NC: accepted file types and size for the signature image
  - **4. Which file types and maximum file size are accepted for the signature image?**
- NC: whether documents already issued keep the details they were issued with (assumed, not stated); whether profile changes are audit-logged in the Configuration category
  - **5. When a clinician's profile changes, do documents already issued keep the details they were issued with, and is the change recorded in the audit log under Configuration?**

### ECURA-107
- NC: whether a disabled user can be re-enabled
  - **4. Can a disabled user be re-enabled, and if so do they get their earlier role back?**
- NC: whether user invites, role changes and disables are audit-logged in the Configuration category
  - **5. Are user invites, role changes and disables recorded in the audit log under the Configuration category?**

### ECURA-110
- NC: whether a Physician who is not the Super Admin sees refund requests in the visit queue (EPIC-QUEUE-US-006, EPIC-PAY-US-002)
  - **4. Refunds are approved by the Super Admin only: does a Physician who is not the Super Admin still see refund requests for their assigned patients in the visit queue?**
- NC: whether permissions are fixed per role or set per user; the design shows five switches per user (Review & decide visits — always on; Message patients; View patient records; Edit catalogue & questionnaires; Manage team & billing) — design only. Detailed permissions pending Erica's write-up (A9)
  - **5. Are permissions fixed per role, or set per user with the five switches shown in the design (design only)?**

### ECURA-119
- NC: the per-licence "Public" switch ("show on the public credentials page") is design only and has no story
  - **4. Is the per-licence "Public" switch ("show on the public credentials page") in the design wanted, or are all valid licensed states shown automatically?**

### ECURA-122
- NC: allowed ranges for each value
  - **4. What are the allowed minimum and maximum values for each configurable limit and timer?**
- NC: whether the audit entry also holds the old and new values
  - **5. Should the audit entry for a limit or timer change also hold the old and new values?**

### ECURA-128
- NC: which suggestion chips are shown
  - **4. Which suggestion chips are shown with the search box?**

### ECURA-153
- NC: client approval of the remaining FAQ text
  - **4. Has the client approved the remaining FAQ text on this page?**

### ECURA-227
- NC: how a patient who typed a wrong email corrects it.
  - **4. How does a patient who typed a wrong email at sign-up correct it, given the activation code goes to that email?**

### ECURA-228
- NC: the 2026-10-29 call describes ID front and selfie only; the story, SRS and design add ID back. Confirm ID back is required.
  - **4. Is the back of the ID required? The 2026-10-29 call mentions ID front and selfie only; the story, SRS and design add ID back.**
- NC: accepted file types and size (SRS: JPG, PNG, HEIC, max 10 MB; client prototypes: JPG, PNG, PDF, max 10 MB) and accepted ID types (SRS: driver's licence, passport, state ID; design: "Other reliable forms of ID are accepted").
  - **5. Which file types, maximum size and ID types are accepted: JPG/PNG/HEIC up to 10 MB with driver's licence, passport or state ID (SRS), or JPG/PNG/PDF up to 10 MB with "other reliable forms of ID" (prototypes/design)?**
- NC: the "Federal telemedicine law requires identity verification…" text is unverified (prototype digest L409) and needs compliance review; the upload instruction wording comes from the design/SRS
  - **6. Is the "Federal telemedicine law requires identity verification…" text approved after compliance review, together with the upload instruction wording?**

### ECURA-268
- NC: the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.
  - **4. What is the wording of the prior-authorization policy disclosure ("Our patients are informed of this policy at registration"), and does it belong on this consent step?**

### ECURA-275
- NC: the CIF Library is being updated by Dr. Perez (A6, 11-02); which CIF version is loaded at launch, and is the version stored on the visit?
  - **4. Which CIF version is loaded at launch while Dr. Perez updates the CIF Library (A6)? (Storing the version on each visit is already settled: ECURA-71 Q2.)**
- NC: CIF v7 says "No hint text appears under any question", yet the physician-note box has text under it; confirm this box is the only exception. The suggestion source in production is the National Library of Medicine Clinical Tables conditions lookup; confirm this third-party service is approved.
  - **5. CIF v7 says no hint text appears under any question: is the physician-note box the only exception?**
  - **6. Is the National Library of Medicine Clinical Tables conditions lookup approved as the third-party source for condition suggestions?**
- NC: the SRS adds "Question n of N", answers saved on Continue, resume at the last unanswered question and "None of the above" clearing other choices; are these confirmed?
  - **7. Are the SRS additions "Question n of N", saving answers on each Continue and "None of the above" clearing other choices confirmed? (Resume of an unfinished visit is settled: ECURA-217 Q2.)**
- NC: the shorter follow-up questionnaire for returning acute patients is not yet designed by Dr. Perez (10-26 O6, 11-02 A32); until then, do returning patients answer the full CIF again?
  - **8. Until Dr. Perez designs the shorter follow-up questionnaire for returning acute patients (O6, A32), do they answer the full CIF again?**

### ECURA-276
- NC: exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.
  - **4. If a mid-form emergency screen is kept, what is its exact wording for all conditions? Only the HTN prototype gives text ("Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately.").**

### ECURA-287
- NC: the client prototypes direct HTN to "your primary care physician" and HLD/thyroid to "your prescribing physician (or endocrinologist)"; confirm one message per condition, and whether a visit record is created.
  - **4. Is the refill-limit message one per condition (HTN: "your primary care physician"; HLD/thyroid: "your prescribing physician (or endocrinologist)"), and is a visit record created when the limit stops a visit?**

### ECURA-305
- NC: does the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?
  - **4. Do the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?**
- NC: the provider flow (view the request, write the note; patient views and downloads it) has not been shown (11-02 A2).
  - **5. When will the add-on note provider flow be shown (view the request, write the note; patient views and downloads it) (A2)?**

### ECURA-312
- NC: where the consents step sits in this order.
  - **3. Where does the consents step sit in the order photos > ID > home address > pharmacy > card?**

### ECURA-315
- NC: how closed days are shown (A3 "Closed day or physician away").
  - **3. Review hours are 7am–1am ET every day: how is a day when the physician is away shown to patients (A3 "Closed day or physician away")?**

## 2. ANSWERED but stale in Jira (NC can be replaced by the approved answer)

| Story | Live NC | Resolving text | From |
|---|---|---|---|
| ECURA-68 | whether photo requirements are edited in the questionnaire or in the condition's visit rules (both named in stories) | Photo requirements are edited in the condition editor ("Clinical photos" section: required on/off, minimum count, label + guidance per view, optional sample image), not in the questionnaire; design gap to add. | ECURA-56 Q1 |
| ECURA-74 | whether Staff can view hard-stop rules; detailed permissions pending Erica's write-up (A9). | No. Hard-stop rules are condition configuration, edited and published by the Super Admin only; Staff see only patient contact, visit status, admin messages and payment info, not configuration. (Erica's A9 write-up date stays open in to-discuss ECURA-110 Q1.) | ECURA-110 Q1-Q2; ECURA-53 Q1 |
| ECURA-77 | the SRS says in-progress visits finish on the version they started; confirm. The 2026-10-26 call said red-flag logic needs a code change (KD 17); the internal check (MOM 2026-10-29 A12) is open. | Yes. A visit keeps the questionnaire/rule version it started on; changes apply to new visits only. Red/yellow/green flags per answer option and hard stops are set in the admin with no code change; only a new kind of logic needs a release (supersedes KD 17 / A12). | ECURA-71 Q2; ECURA-62 Q3 / ECURA-83 Q3; ECURA-68 Q2; ECURA-44 Q2; ECURA-74 Q1 |
| ECURA-77 | Staff access; permissions pending A9. | Red-flag rules are Super Admin only; Staff have no access to rule configuration (Staff see only the listed patient/admin/payment info). A9 date stays open in to-discuss ECURA-110 Q1. | ECURA-110 Q1-Q2; ECURA-53 Q1 |
| ECURA-80 | can a count-based flag be a red flag, a yellow flag or an advisory, or only one type? (dev-feedback 2026-11-04) | A count-based flag can be any flag level; the level is set per CIF row (e.g. BV 3rd visit/12 mo → Red, yeast 1 previous episode → Yellow, cold sores 3rd/12 mo → Yellow). "Advisory" is not an outcome type: outcomes are Hard stop, Red, Yellow, Green and Allergy flag. | ECURA-56 Q2 / ECURA-293 Q1; ECURA-68 Q1 |
| ECURA-83 | which roles can edit restrictions (Super Admin only?); permissions pending A9. | Super Admin only. Only the Super Admin (Dr. Perez) edits and publishes condition content; the Physician role has no configuration access. | ECURA-53 Q1; ECURA-110 Q1 |
| ECURA-86 | which roles can edit state lists; permissions pending A9. | Super Admin only; configuration is not available to the Physician or Staff role, and configuration changes are recorded in the audit log. | ECURA-110 Q1-Q2; ECURA-122 Q3 / ECURA-104 Q2 |
| ECURA-92 | which roles can edit content libraries; permissions pending A9. | Super Admin only (Dr. Perez) edits content libraries with draft and publish; the physician can adjust text per case before sending without changing the library. | ECURA-89 Q1; ECURA-53 Q1 |
| ECURA-107 | the invite rules and the NPI/licence requirement are design only; invite expiry and resend not stated | Invitation link valid 24 hours; an expired one shows "This invitation has expired. Ask your administrator to resend it." (the Super Admin resends). NPI (10 digits, unique) and licensed states are required profile fields. One Super Admin only. | ECURA-32 Q1; ECURA-101 Q1; ECURA-107 Q3 |
| ECURA-110 | Erica excluded only the Physician from the Dashboard and the ledger (MOM 2026-11-02 §13); confirm whether Staff can see them. Detailed permissions pending A9 | No. Staff see only name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin messages and per-patient payment status, amount, receipts and refund requests; the Dashboard (analytics) and ledger are Super Admin only. (Inferred: not in the approved Staff list.) | ECURA-110 Q1-Q2 |
| ECURA-211 | the 5-digit ZIP rule and "Enter a valid US address." come from the Thinkitive SRS only; confirm with Dr. Perez | Use as written: system messages and validation wording do not need Dr. Perez's sign-off (only clinical and legal text does). | ECURA-269 Q3 |
| ECURA-211 | the duplicate-email message come from the Thinkitive SRS only; confirm with Dr. Perez | Use as written: system messages do not need Dr. Perez's sign-off. Approved wording elsewhere: "An account with this email already exists. Sign in or reset your password." | ECURA-269 Q3; ECURA-226 Q2 |
| ECURA-227 | the 24-hour code expiry and its message come from the Thinkitive SRS only; confirm with Dr. Perez | Not 24 hours: the activation code is 6 digits, valid 15 minutes; an expired code shows "This code has expired. Request a new code." (5 wrong tries lock 15 minutes). | ECURA-220 Q3 |
| ECURA-238 | "No pharmacies found. Try another ZIP code." come from the Thinkitive SRS only; confirm with Dr. Perez | Use as written: system messages do not need Dr. Perez's sign-off. | ECURA-269 Q3 |
| ECURA-238 | "Choose a pharmacy for your prescription." come from the Thinkitive SRS only; confirm with Dr. Perez | Use as written: step names do not need Dr. Perez's sign-off. | ECURA-269 Q3 |
| ECURA-245 | the 5-digit ZIP rule and message come from the Thinkitive SRS and design only; confirm with Dr. Perez | Use as written: system validation and messages do not need Dr. Perez's sign-off. | ECURA-269 Q3 |
| ECURA-253 | how the severity of a penicillin reaction is asked, and whether the reaction type is captured for other allergies | Remove the NC: ECURA-253 Q1 was dropped by the QA lead on 2026-12-02 (AC deleted in Jira). Not an approved answer. | dropped.txt (user decision) |
| ECURA-268 | "Please agree to the required statements to continue." come from the Thinkitive SRS only; confirm with Dr. Perez | Use as written: system messages do not need Dr. Perez's sign-off. | ECURA-269 Q3 |
| ECURA-311 | the 10-29 call asked for "see your primary care" plus at least two nearby urgent cares on the referral page; these are not in Dr. Perez's written field list (Discussion Point 57). | Nearby urgent cares (2–3 nearest within 25 miles, via a maps/places API) are shown only for an Urgent Care-level referral; a PCP-level referral says see your PCP within 1–2 weeks, and non-urgent exclusions must not auto-generate an urgent-care referral or list. | ECURA-150 Q1-Q2; ECURA-311 Q3 |
| ECURA-311 | Dr. Perez may allow a Physician to approve a red-flag visit after a patient's "genuine mistake" message ("very limited option", 11-02 A13); not decided. | Yes, limited: on a declined red-flag visit the physician can "Reopen for correction"; the patient corrects and resubmits, normal review follows, charged only if approved; the original answer and the reopen are kept in the audit trail. | ECURA-77 Q2 |

Notes: ECURA-253 #1 is listed here because the question was dropped by the QA lead (not answered); the NC should simply be removed. ECURA-110 #2 is inferred from the approved Staff visibility list (Dashboard and ledger are not in it); confirm before editing Jira.

## 3. COVERED-OPEN (already asked; no new question)

| Story | Live NC | Covered by |
|---|---|---|
| ECURA-26 | the rest of the per-role permissions are pending Erica's write-up (A9). | to-discuss ECURA-110 Q1 (client: date for Erica's permissions write-up A9); the Staff part is already answered in ECURA-26 Q3 |
| ECURA-47 | the work/school note add-on price and when it is charged (A21). | sheet ECURA-47 Q1 |
| ECURA-56 | the CIF v7 recurrence rows are pending physician approval | sheet ECURA-275 Q3 (approval date for the "NEW — needs physician approval" cross-visit System rules; recurrence counts are cross-visit rules, built as written in CIF v7 until then) |
| ECURA-62 | what "Look up" by NDC queries (ScriptSure or another source) and what it fills in; handling of a missing or discontinued NDC (O12). | sheet ECURA-62 Q1-Q2 (parked in to-discuss) |
| ECURA-71 | whether the preview runs the show-if rules and outcomes or only shows the questions | sheet ECURA-71 Q1 |
| ECURA-86 | an updated state list is pending from Dr. Perez (MOM 2026-10-26 A7). | sheet ECURA-86 Q1 |
| ECURA-89 | the library header says 50 conditions but has 46 sections; Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note have none. | sheet ECURA-89 Q3 |
| ECURA-98 | how the system knows a medication is scheduled (e.g., from the ScriptSure record linked by NDC ID). | sheet ECURA-98 Q1 (parked with ECURA-62 Q1/Q2) |
| ECURA-110 | Erica's detailed permissions write-up (A9) is pending; client to provide the date and confirm the Physician role model above. | to-discuss ECURA-110 Q1 (client: A9 date); the Physician role model is in the approved ECURA-110 Q1 answer, sent to Dr. Perez as a draft |
| ECURA-122 | the unreviewed-visit expiry value; client to provide | to-discuss ECURA-122 Q1 (client: unreviewed-visit expiry value) |
| ECURA-132 | the work or school note add-on price | sheet ECURA-132 Q2 |
| ECURA-140 | The current restricted list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. [Needs Clarification — updated list pending from Dr. Perez (A7) | sheet ECURA-86 Q1 (updated restricted-state list, A7) |
| ECURA-143 | legal text pending from Dr. Perez's lawyers (A20) | sheet ECURA-143 Q1 |
| ECURA-153 | client approval of the other comparison figures | sheet ECURA-153 Q3 |
| ECURA-168 | the work/school note add-on price (ECURA-47) | sheet ECURA-47 Q1 (add-on price) |
| ECURA-250 | NDCs are supplied in the NDC list v7 (E-1104-01, E-1106-14); what is shown if a listed medication's NDC is missing or discontinued in ScriptSure (11-02 O12)? | sheet ECURA-250 Q2 (= ECURA-62 Q2, parked) |
| ECURA-275 | What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. [Needs Clarification — the per-condition pain rows are marked "NEW — needs physician approval" in CIF v7 (20 of 20) | sheet ECURA-275 Q2 |
| ECURA-275 | Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). [Needs Clarification — 32 of the 36 cross-visit rules in CIF v7 are marked "NEW — needs physician approval"; the other 4 automate an existing rule | sheet ECURA-275 Q3 |
| ECURA-275 | CIF v7 still ends the visit mid-form beyond state, age and sex: Cold Sore Suppressive (an active cold sore redirects), Male Pattern Baldness and Nausea/Vomiting (HARD STOP), Halitosis and Tickbite ("I do not want treatment" ends the visit). Dr. Perez moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm whether these CIF rows end the visit mid-form or become referrals at submit (emergency answers: EPIC-INTAKE-US-003). | sheet ECURA-275 Q1 |
| ECURA-276 | Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is. | sheet ECURA-276 Q1 |
| ECURA-276 | the level for red-flag rows that have no Referral Urgency in CIF v7 (see ECURA-311) | sheet ECURA-311 Q2 |
| ECURA-276 | applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1) | sheet ECURA-276 Q1 |
| ECURA-276 | applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1) | sheet ECURA-276 Q1 |
| ECURA-278 | the SRS also excludes methimazole/PTU for hypothyroidism; no client source states this. Confirm. | sheet ECURA-167 Q2 (methimazole/PTU) |
| ECURA-285 | numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use a 911 screen at 180/110; the SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003. | sheet ECURA-285 Q1 |
| ECURA-293 | the CIF v7 recurrence rows are pending physician approval | sheet ECURA-275 Q3 (approval of NEW cross-visit rows; recurrence rows built as written in CIF v7 until then) |
| ECURA-302 | the Eyelash CIF calls the photo optional but marks it Required. | sheet ECURA-302 Q3 |
| ECURA-302 | file rules; PRD: JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection; SRS: JPG, PNG or HEIC up to 10 MB. | sheet ECURA-302 Q2 |
| ECURA-305 | the add-on note price is still to be set by Dr. Perez (11-02 O6, A21). | sheet ECURA-305 Q1 |
| ECURA-311 | CIF v7 sets the levels (ER / Urgent Care / PCP / Redirect), but 117 of its 325 red-flag rows (46 conditions) have no Referral Urgency; which level do those get? The R33 table's "often emergency/ophthalmology" wording is not in CIF v7 (Discussion Point 58). | sheet ECURA-311 Q2 |
| ECURA-320 | Dr. Perez to confirm the thresholds; proposed: off the medication more than 6 months, or last fill more than 12 months ago, is a red flag. | sheet ECURA-320 Q1 |
| ECURA-321 | the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form; should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit? | sheet ECURA-321 Q1 |
| ECURA-321 | the SRS makes thyroid palpitations a yellow flag; the Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule. | sheet ECURA-321 Q2 |

## 4. Earlier drafts now obsolete: 27 of 63

- ECURA-35 Q4: Is the provider idle timeout a fixed value, or can it be changed in Configure limits and timers? — no live NC; answered (timeouts fixed, ECURA-122 Q1)
- ECURA-44 Q4: Is the "notify-me page" for Coming soon conditions (design only) wanted, and what does it collect from the visitor? — no live NC; answered (Coming soon not shown on website, ECURA-159 Q2)
- ECURA-68 Q5: Are photo requirements edited in the questionnaire or in the condition's visit rules (both are named in the stories)? — answered by ECURA-56 Q1
- ECURA-74 Q4: Can Staff view hard-stop rules? (Detailed permissions are pending Erica's write-up, A9.) — answered by ECURA-110 Q1-Q2 / ECURA-53 Q1
- ECURA-77 Q4: Do in-progress visits finish on the red-flag rule version they started with (SRS)? — answered by ECURA-71 Q2 / ECURA-62 Q3
- ECURA-77 Q5: Can red-flag logic be edited without a code change (2026-10-26 call KD 17 vs the internal check A12, still open)? — answered by ECURA-68 Q2 / ECURA-44 Q2
- ECURA-77 Q6: Can Staff view red-flag rules? (Permissions are pending Erica's write-up, A9.) — answered by ECURA-110 Q1-Q2
- ECURA-83 Q4: Which roles can edit medication restrictions: Super Admin only? (Permissions are pending A9.) — answered by ECURA-53 Q1 / ECURA-110 Q1
- ECURA-86 Q4: Which roles can edit the state lists? (Permissions are pending A9.) — answered by ECURA-110 Q1 / ECURA-122 Q3
- ECURA-92 Q7: Which roles can edit content libraries? (Permissions are pending A9.) — answered by ECURA-89 Q1
- ECURA-107 Q4: Are the invite rules and the NPI/licence requirement for new users (design only) confirmed? — answered by ECURA-32 Q1 / ECURA-101 Q1
- ECURA-107 Q5: How long does a team invite stay valid, and can it be resent? — answered by ECURA-32 Q1 (24 h, admin resends)
- ECURA-110 Q4: Can Staff see the Dashboard and the ledger? (Erica excluded only the Physician, MOM 2026-11-02 §13.) — answered (inferred) by ECURA-110 Q2
- ECURA-140 Q3: When will Dr. Perez send the updated restricted-state list (A7)? The current list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. — covered by open sheet ECURA-86 Q1
- ECURA-211 Q4: Are the 5-digit ZIP rule and the message "Enter a valid US address." (Thinkitive SRS only) approved? — answered by ECURA-269 Q3
- ECURA-211 Q5: Is the duplicate-email message (Thinkitive SRS only) approved for profile edits? — answered by ECURA-269 Q3 / ECURA-226 Q2
- ECURA-218 Q3: Is the message "Passwords don't match." (Thinkitive SRS only) approved? — no live NC (answered by ECURA-209 Q1 / ECURA-269 Q3)
- ECURA-227 Q4: Is the 30-second wait before a code can be resent (Thinkitive SRS only) approved? — no live NC for the 30-second wait (ECURA-227 Q2 answer: 60 s)
- ECURA-227 Q5: Are the 24-hour code expiry and its expired-code message (Thinkitive SRS only) approved? — answered by ECURA-220 Q3 (15 min)
- ECURA-238 Q4: Is the empty-result message "No pharmacies found. Try another ZIP code." (Thinkitive SRS only) approved? — answered by ECURA-269 Q3
- ECURA-238 Q5: Is the step heading "Choose a pharmacy for your prescription." (Thinkitive SRS only) approved? — answered by ECURA-269 Q3
- ECURA-245 Q3: Are the 5-digit ZIP rule and its error message (Thinkitive SRS and design only) approved? — answered by ECURA-269 Q3
- ECURA-268 Q4: Is the message "Please agree to the required statements to continue." (Thinkitive SRS only) approved? — answered by ECURA-269 Q3
- ECURA-278 Q4: Is methimazole/PTU an exclusion for hypothyroidism? The SRS says so, but no client source does. — covered by open sheet ECURA-167 Q2
- ECURA-293 Q4: What is the explanation text per condition, and is the referral the In-Person Care Recommendation? — no live NC
- ECURA-311 Q4: Should the referral page show "see your primary care" plus at least two nearby urgent cares (2026-10-29 call)? These are not in Dr. Perez's written field list. — answered by ECURA-150 Q1-Q2 / ECURA-311 Q3
- ECURA-311 Q5: Can a Physician approve a red-flag visit after a patient's "genuine mistake" message (A13, a "very limited option", not decided)? — answered by ECURA-77 Q2

Still needed (36): ECURA-32 Q4, ECURA-59 Q3, ECURA-62 Q4, ECURA-68 Q4, ECURA-89 Q4, ECURA-92 Q4, ECURA-92 Q5, ECURA-92 Q6, ECURA-95 Q3, ECURA-101 Q4, ECURA-101 Q5, ECURA-101 Q6, ECURA-107 Q6, ECURA-107 Q7, ECURA-110 Q5, ECURA-110 Q6, ECURA-119 Q4, ECURA-122 Q4, ECURA-122 Q5, ECURA-128 Q4, ECURA-153 Q4, ECURA-228 Q4, ECURA-228 Q5, ECURA-228 Q6, ECURA-228 Q7, ECURA-268 Q5, ECURA-275 Q4, ECURA-275 Q5, ECURA-275 Q6, ECURA-275 Q7, ECURA-275 Q8, ECURA-276 Q4, ECURA-287 Q4, ECURA-305 Q4, ECURA-305 Q5, ECURA-315 Q3. Reworded/merged/renumbered: ECURA-101 Q4-Q6 → Q4-Q5; ECURA-228 Q5-Q6 → Q5, Q7 → Q6; ECURA-268 Q5 → Q4; ECURA-110 Q5-Q6 → Q4-Q5; ECURA-275 Q4 trimmed; ECURA-315 Q3 reworded (hours now answered, ECURA-113 Q2).
