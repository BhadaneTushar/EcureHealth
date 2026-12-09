# Questions triage — rows 44 to 85

Run date: 2026-12-01. Read-only research. No sheet, Jira or Drive was changed.

Source keys used below:
- **QS** = client Questions Sheet snapshot (`outputs/user-stories-agent/2026-12-01-questions-triage/client-questions-sheet.md`), Dr. Perez written answers.
- **Email 28-Oct (a)** = Dr. Perez, 28-Oct-2026 07:19, "Re: Design Prototype for Review - Ecura Health" (forwarded by Shubham). **Email 28-Oct (b)** = Dr. Perez, 28-Oct-2026 21:26, same thread. **Email 1-Nov / 2-Nov / 3-Nov / 6-Nov** = Dr. Perez replies in thread "Re: Clarification Required on Queries in the Attached Sheet". These are Dr. Perez written instructions (tier 1). They were read from Gmail (local MCP).
- **ReqSum** = `project-docs/client-documents/01-governing/ecura-thinkitive-requirements-summary.md`
- **CIF v7** = `project-docs/client-documents/02-specifications/Complete CIF v7 - Shared with Thinkitive (2026-12-01).md`
- **Refill CIF** = `project-docs/client-documents/02-specifications/Ecura_Refill_CIF.docx.pdf`
- **Dev Spec** = `project-docs/client-documents/02-specifications/Ecura_EMR_Dev_Spec.docx`
- **New Auto-Resp** = `project-docs/client-documents/Ecura Health — New Auto-Response Templates.pdf`
- **Note Fields** = `project-docs/client-documents/Ecura-Work-School-Note-Template-Fields.pdf`
- Prototypes = `project-docs/client-documents/03-prototypes/*.html` (lowest client precedence)
- Calls = `project-docs/transcripts/*` (marked "call")

## Row 44 — ECURA-161
- Q1 [ANSWERED] — Use Dr. Perez's list: 7 categories with named subcategories (e.g. Women's Health → Vaginal & urinary health, Birth control, Period care), plus Bridge Refills and Work & School Notes as separate services. Note that the categories differ from ReqSum ("Musculoskeletal & Joints"). The QS list replaces that with "General Health".
  Source: QS R42 — "Women's Health / - Vaginal & urinary health: UTI, bacterial vaginosis, yeast infection, vaginal dryness … Separate services / - Bridge Refills: blood pressure, cholesterol and thyroid medications / - Work & School Notes"
- Q2 [PARTIAL] — The navigation goes category tiles → subcategories → conditions, with a flat "Browse all conditions" fallback. No source says whether each category gets its own index page.
  Source: ReqSum L193/L200 — "category tiles lead to concern subcategories, which lead to conditions" / "A "Browse all conditions" page remains available as a flat-list fallback"

## Row 45 — ECURA-167
- Q1 [PARTIAL] — The Refill CIF offers 30-, 60- and 90-day supply for all three conditions. For HTN, Dr. Perez later wrote that the 90-day option depends on a BMP upload. Nothing covers 60-day or the HLD/thyroid rules beyond the Refill CIF. The 30/90 design is not a client source.
  Source: Refill CIF Forms 1–3 "Refill quantity requested" — "30-day supply / 60-day supply / 90-day supply"; Email 28-Oct (b) — "For HTN refills, loading an image of the BMP is optional. If it is uploaded they can receive 90 day supply option"
- Q2 [ANSWERED] — Yes. A client prototype lists methimazole/PTU as excluded for hypothyroidism. It is the only client source, and it is the lowest-precedence one.
  Source: 03-prototypes/ecura-conditions.html L558 (also ecura-all-conditions.html L636) — "excluded:['Methimazole / PTU (hyperthyroid — specialist required)']"

## Row 46 — ECURA-168
- Q1 [PARTIAL] — Dr. Perez asked for the warning when a patient starts the questionnaire outside review hours. On the 11-02 call she approved the message Thinkitive showed. No written wording or placement exists. The review hours come from her FAQ text.
  Source: Email 1-Nov — "Can we implement a warning if a patient attempts to fill out the questionnaire after hours?"; call 2026-11-02 L144-146 — "you are starting this uh visit out uh outside the review hours…" / Erica: "Yep. Just like that."; Email 28-Oct (a) — "A physician reviews visits from 7am to 1am ET, 7 days a week."
- Q2 [PARTIAL] — The visit fee is $39.99 for acute and for the refill bridge (Dr. Perez's email overrides the $49.99 in ReqSum). The work/school note add-on amount is not decided ("like $15" was an example).
  Source: Email 28-Oct (b) — "Let's change the cost of refill bridge to $39.99."; call 2026-10-29 L399 — "add like a work note for like I don't know like $15 or whatever"; call 2026-10-29 L417 (Pranali) — "You can tell us the rate uh once uh it is uh like decided by you"

## Row 47 — ECURA-208
- Q1 [OPEN] — No client source names the patient 2FA method or says when it is set up.
  Source: —
- Q2 [PARTIAL] — The sources conflict. ReqSum says 2FA is optional. On the 10-29 call Thinkitive (not Dr. Perez) said it would be mandatory. Tushar (QA lead) then decided "mandatory" on 2026-11-03. Dr. Perez has not confirmed it in writing.
  Source: ReqSum L245 — "Email/password login with optional two-factor."; call 2026-10-29 L367 (Shubham) — "two-actor authentication will be will not be optional"; memory unlicensed-state-hard-stop.md (Tushar decision) — "Patient **2FA is mandatory**, no toggle … The method is still open."
- Q3 [OPEN] — No client source has either message.
  Source: —

## Row 48 — ECURA-209
- Q1 [OPEN] — No client source states a password rule or this message.
  Source: —
- Q2 [OPEN] — No client source states the link validity or the expiry message.
  Source: —
- Q3 [OPEN] — No client source has the reset confirmation message.
  Source: —

## Row 49 — ECURA-211
- Q1 [PARTIAL] — Age is recalculated from the verified DOB at every submission, and under 18 is a hard stop. DOB corrections go only through Ecura support with ID verification. No source says what happens to the stored website eligibility result.
  Source: CIF v7 L140 — "Age is calculated from the verified date of birth on the day of submission | Under 18 → HARD STOP (existing rule) Corrections only through Ecura support with ID verification"
- Q2 [OPEN] — No client source says whether profile changes reach a visit that is already open. "Changes apply to your next visit." is design text, not client text.
  Source: —
- Q3 [ANSWERED] — No. Sex assigned at birth comes from the verified profile and can only be corrected through Ecura support with ID verification.
  Source: CIF v7 L141 — "Not shown; value comes from the verified profile … Corrections only through Ecura support with ID verification"

## Row 50 — ECURA-217
- Q1 [OPEN] — The Dev Spec sets a 2-hour patient session but says nothing about a warning or extending the session.
  Source: Dev Spec §7 — "Patient sessions expire after 2 hours."
- Q2 [OPEN] — No client source says whether answers are kept on timeout.
  Source: —

## Row 51 — ECURA-218
- Q1 [OPEN] — The Dev Spec requires re-authentication only for sensitive actions such as approving a prescription. Nothing covers patient password change.
  Source: Dev Spec §7 — "Re-authentication required for sensitive actions (approving a prescription)."
- Q2 [OPEN] — No source.
  Source: —

## Row 52 — ECURA-220
- Q1 [OPEN] — No client source states a password rule.
  Source: —
- Q2 [OPEN] — No client source says whether 2FA is set up at activation (see Row 47).
  Source: —
- Q3 [OPEN] — The activation-code flow appears only in Thinkitive's demo. No client wording exists.
  Source: call 2026-10-29 L157 (Shubham) — "they will be able to add uh the verification code or activation code they need to set a particular new password"

## Row 53 — ECURA-226
- Q1 [ANSWERED] (call) — The address is taken before payment, after the visit is verified, not at account creation. Dr. Perez agreed explicitly.
  Source: call 2026-10-29 L165-171 — Rushabh: "So before payment we can take the address as you said. So will that work?" / Erica Perez: "Yes, that would work."
- Q2 [OPEN] — No client source has the duplicate-email message.
  Source: —

## Row 54 — ECURA-227
- Q1 [OPEN] — No source.
  Source: —
- Q2 [OPEN] — No source.
  Source: —
- Q3 [OPEN] — No source.
  Source: —

## Row 55 — ECURA-228
- Q1 [PARTIAL] — On the call, Dr. Perez said the standalone note visit still needs proof of identity. The client work-note prototype has no ID step. She did not say "selfie" for notes specifically.
  Source: call 2026-10-29 L443 — "The only thing is they still need to provide proof of their identity um you know their age and you know and who they are"; 03-prototypes/ecura-work-note.html (no ID upload; see digests/prototypes.md L22 "The work note has no ID upload.")
- Q2 [PARTIAL] — ID + selfie is the current method, but Dr. Perez said it may change.
  Source: call 2026-10-26 L107-108 — "right now I'm verifying the patient with an ID and a selfie … that might change. I'll do more research on it"
- Q3 [ANSWERED] — 2 years. The Dev Spec is the only client source. The 12 months comes from the SRS, which is derived.
  Source: Dev Spec §6.5 — "Re-verification required if more than 2 years have passed."

## Row 56 — ECURA-238
- Q1 [PARTIAL] — By default the list uses the patient's current location, and the patient can enter a different area code. No source gives a fallback when location is denied, or the screen order relative to the address step.
  Source: call 2026-10-29 L623 — "they should also have the option to put in um like let's say a different like area code … Initially, by default, it should go to where they're … currently located."
- Q2 [PARTIAL] — There is no rule for flagging or blocking. Dr. Perez said the list should not be filtered and a patient may pick a pharmacy elsewhere (airport example). Separately she mentioned pharmacy geolocation as a future truthfulness check.
  Source: call 2026-10-29 L613-619 — "you don't have to filter it out … they're at an airport and they want to choose a pharmacy elsewhere"; call 2026-10-26 L50 — "later we'll have to do like a geol location of the pharmacy … that also will determine you know I guess the truthfulness of where they are"
- Q3 [PARTIAL] — Nearest first is implied. No radius value is given.
  Source: call 2026-10-29 L615 — "Whatever option is near them, um, is preferred."

## Row 57 — ECURA-239
- Q1 [OPEN] — No source.
  Source: —
- Q2 [OPEN] — No source. The calls cover out-of-stock (patient messages the physician), not inactive pharmacies.
  Source: —

## Row 58 — ECURA-242
- Q1 [PARTIAL] — On the calls Dr. Perez described pharmacy changes after submission as a patient message to her. The client portal prototype has a "Change pharmacy" button with no handler. Neither covers self-service before approval.
  Source: call 2026-10-29 L215 — "if they want to change the pharmacy, they would have to send a message"; digests/prototypes.md L2884 (ecura-patient-portal.html L489) — "a "Change pharmacy" button (no handler)"
- Q2 [OPEN] — No source covers notification on a self-service change.
  Source: —

## Row 59 — ECURA-245
- Q1 [PARTIAL] — In Dr. Perez's flow the patient submits, red flags are referred, and accepted visits continue. So "verified" most likely means the questionnaire was accepted at submit, not ID verification. CIF v7 orders photos → ID → pharmacy → payment. The address step's exact position is not stated beyond "before payment".
  Source: Email 28-Oct (a) — "If they select red flags, then they are referred. If they are approved, then they can continue with payment and a final submission"; CIF v7 L147 — "Photos are requested only after the questionnaire is accepted … before identity verification, pharmacy, and payment"
- Q2 [OPEN] — No source.
  Source: —

## Row 60 — ECURA-250
- Q1 [ANSWERED] — The rule is per condition, as written in each CIF v7 treatment row. The CIF wins on clinical matters. Examples: Angular cheilitis allows one or a combination; Facial Acne allows up to 2 from different categories; UTI and most others allow one.
  Source: CIF v7 L188 — "You may choose one treatment or a combination."; CIF v7 L1176 — "Can select a maximum of 2 treatments from different categories."
- Q2 [PARTIAL] — Dr. Perez asked Thinkitive to check the NDCs against the eRx database and report mismatches. Nothing covers what the patient sees at runtime.
  Source: Email 3-Nov — "Please double-check the NDCs against your e-prescribing drug database, and let me know if anything doesn't match."
- Q3 [PARTIAL] — The client wording is different: "I understand my clinician may adjust my treatment", a required confirmation statement. The story's wording is not approved. Use the client wording.
  Source: CIF v7 L427 — "d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further"; Email 6-Nov — "The patient consents to this at submission ("I understand my clinician may adjust my treatment")."

## Row 61 — ECURA-251
- Q1 [PARTIAL] — Dr. Perez supplies the text, and it exists for all 252 options. Rows marked "NEW — needs physician approval" are still under her review, so that wording may change.
  Source: Email 6-Nov — "Done for all 252 options … rows marked "NEW — needs physician approval" (including most Important notes) are still under my review; the structure is final, but wording on those rows may change."
- Q2 [ANSWERED] — Yes. Add-ons have their own Medication Information rows, for example fluconazole as the BV add-on, and the panel is shown on each option.
  Source: CIF v7 L357 (BV Medication Options) — "Fluconazole 150 mg | What it is: An antifungal pill used here to prevent or treat a yeast infection after antibiotics"; Email 6-Nov — "shown to the patient in the Medication information panel on each option"

## Row 62 — ECURA-253
- Q1 [PARTIAL] — The rule is: a penicillin allergy greys cephalosporins only when the reaction was severe (anaphylaxis, swelling or a serious skin reaction). No source says how severity is asked, or whether reaction type is captured for other allergies. Dr. Perez points to the v7 questionnaire pages, which are not in the repo.
  Source: Email 6-Nov — "a penicillin allergy also greys out cephalosporins only when the patient reports a severe reaction (anaphylaxis, swelling, or a serious skin reaction)"
- Q2 [PARTIAL] — Client wording exists in CIF v7. Story wording that differs from it is not approved.
  Source: CIF v7 L148 — "Your profile lists these allergies: [list]. Is this still accurate?"; CIF v7 L3730 — "If applicable, please provide allergies to medications:"

## Row 63 — ECURA-259
- Q1 [PARTIAL] — Safety-hidden options are never shown, and greying applies to allergy or side-effect history. The combined case is not stated, but hiding implies no grey label.
  Source: Email 6-Nov — "Hidden (patient never sees it): medical safety rules … Greyed out with a label: … "Allergy on file" and "Caused side effects before.""
- Q2 [PARTIAL] — CIF v7 says hidden options are never explained to the patient. A count of "unavailable" options may conflict with that. The summary line itself is not in any client source.
  Source: CIF v7 L138 — "No hint text appears under any question, and hidden options are never explained to the patient."

## Row 64 — ECURA-260
- Q1 [PARTIAL] — The sources conflict. ReqSum caps checkout bundles at one add-on (post-approval bundles, not clinical add-ons). The Dev Spec has fields for 2 prescriptions. Dr. Perez's email has two-prescription options. CIF v7 defines one "Optional Add-on" per condition where it applies.
  Source: ReqSum L417 — "post-approval only, maximum one add-on"; Dev Spec VISITS table — "prescription_2_name … Add-on medication (e.g. Pyridium)"; Email 6-Nov — "send both together at approval as two separate prescriptions"
- Q2 [PARTIAL] — After transmission the patient is told the final prescribed medication, so a declined add-on would show by omission. No explicit add-on-declined notice exists.
  Source: QS R30 — "Once the visit is approved and the prescription is transmitted, the patient should receive notification of the final prescribed medication, dosage, instructions, and relevant precautions."

## Row 65 — ECURA-263
- Q1 [PARTIAL] — The generic wording is in the CIF v7 legend. Some CIFs set their own wording and urgency for "no safe option" (Birth Control: PCP (OB/midwife); UTI: PCP), but not all do. There is also a conflict: the email says the patient cannot submit, while the CIF rows treat it as "Reject (no safe option)", which goes to referral at submit.
  Source: CIF v7 L94 — "No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician."; CIF v7 L416 — "No safe option remaining: PCP (OB/midwife)"
- Q2 [PARTIAL] — Dr. Perez says the patient cannot submit. Whether a draft record is kept is not stated.
  Source: Email 6-Nov — "If no safe option remains, the patient sees a message and cannot submit."

## Row 66 — ECURA-268
- Q1 [OPEN] — No client source gives a date or the final consent list from the lawyers.
  Source: —
- Q2 [PARTIAL] — CIF v7 lists separate statements, each required. It neither allows nor forbids an "agree to all" control.
  Source: CIF v7 L427 — "Multi select | Required to select all to move further"
- Q3 [PARTIAL] — Client prototypes put SMS consent on the consent step (UTI prototype, and as mandatory in the CCM prototype). The Dev Spec treats it as an opt-in flag. Whether it is optional, and where it goes in the build, is not stated.
  Source: digests/prototypes.md L1496 (ecura-uti-questionnaire.html L521) — "I consent to receive SMS notifications about my visit status."; Dev Spec PATIENTS — "sms_consent … SMS opt-in — must be TRUE before any SMS is sent"

## Row 67 — ECURA-269
- Q1 [PARTIAL] — Dr. Perez describes a questionnaire Submit, then payment plus a "final submission". She does not mention a separate review screen.
  Source: Email 28-Oct (a) — "If they are approved, then they can continue with payment and a final submission, which goes to me for review."
- Q2 [OPEN] — No source.
  Source: —
- Q3 [OPEN] — No client source has this wording or these step names.
  Source: —

## Row 68 — ECURA-275
- Q1 [ANSWERED] — Not confirmed. CIF v7 still has several answers that end the visit mid-form, beyond state, age and sex: Cold Sore Suppressive (active cold sore → redirect), Male Pattern Baldness (trying to conceive "No" → HARD STOP), Nausea/Vomiting (ondansetron interaction risk "No" → HARD STOP), Halitosis and Tickbite ("I do not want treatment" → end visit).
  Source: CIF v7 L2164 — "b→ HARD STOP | HARD STOP→ | Based on your response, treatment on this platform is not appropriate for you."; CIF v7 L2629 — "If b→ HARD STOP"; CIF v7 L3517 — "If b-> HARD STOP end visit."
- Q2 [OPEN] — No date is given. The rows are still marked for approval.
  Source: CIF v7 L137 — "“NEW — needs physician approval” adds a rule that was not in Version 5"
- Q3 [OPEN] — No date is given (same marking as Q2).
  Source: CIF v7 L137 (as above)

## Row 69 — ECURA-276
- Q1 [PARTIAL] — Dr. Perez's written answers send red flags to the referral screen at Submit, shown immediately after submission, including the Emergency level. No written answer explicitly rules out a mid-form 911 screen. The prototypes and the Refill CIF show one.
  Source: QS R40 — "At Submit, the patient should go straight to the referral screen, as in v7."; QS R33 — "the referral document should be displayed immediately after the submission of the visit"; call 2026-10-26 L88 — "once they get into the portal we don't do hard stops anymore and we don't tell them which questions they get wrong"
- Q2 [PARTIAL] — The CIF v7 Referral Urgency column marks ER-level answers, but many red-flag rows have no urgency (see Row 78 Q2). QS R33 gives examples only.
  Source: CIF v7 L122 — "ER: Go to the emergency room now."; QS R33 — "Each red-flag hard stop should have an assigned urgency classification (Urgent Care or Emergency)."
- Q3 [ANSWERED] — The patient reaches the In-Person Care Recommendation at Emergency level after submission. It is displayed and downloadable, and no fee is charged.
  Source: QS R33 — "Emergency: Recommend immediate emergency evaluation, including calling 911 when appropriate." … "displayed immediately after the submission of the visit … downloadable as a PDF in the portal"

## Row 70 — ECURA-278
- Q1 [PARTIAL] — The sources conflict. The HTN prototype shows a blocking "In-person visit required" stop. ReqSum requires an existing documented diagnosis. On the call Dr. Perez said refill red flags are not hard stops and lead to a referral after the form is finished. She did not name the diagnosis question specifically.
  Source: digests/prototypes.md L1716 (ecura-htn-questionnaire.html L98-99) — "A new hypertension diagnosis requires a physical examination." / "Continue disabled"; ReqSum L70 — "The patient must have an existing documented diagnosis from another licensed physician."; call 2026-10-26 L142-144 — "then they get a red flag for that. So those are not hard stops."
- Q2 [ANSWERED] (call) — Yes. The patient picks medication, dose and frequency from dropdowns.
  Source: call 2026-10-26 L152 — "They will also have like um a drop-down to select their to select the medication and select like the dose and select the frequency."
- Q3 [PARTIAL] — Dr. Perez said a medication not in the dropdown means the patient does not continue. The prototype still has "Other (not listed)". C2 is an auto-response to a message, not an intake outcome.
  Source: call 2026-10-26 L154 — "If it's not in the drop down then, you know, obviously the patient will probably not continue um with the visit"; New Auto-Resp C2 — "Trigger: Refill request  medication not on the Ecura refill list"

## Row 71 — ECURA-284
- Q1 [PARTIAL] — Dr. Perez asked for multiple bottle images, with three suggested slots given "as an example", and said refill patients must provide proof. The prototype makes the label photo optional ("strongly recommended").
  Source: Email 28-Oct (b) — "Image one shows image of patient name on label, image 2 show dose and directions and image 3 last refill. This is an example."; call 2026-10-26 L132 — "they will have to provide proof um like have an image of the prescription bottle"
- Q2 [PARTIAL] — Example labels are given for HTN only. Nothing covers HLD or hypothyroidism.
  Source: Email 28-Oct (b) — "The HTN refills, the prescription bottle image upload section only allows one image."
- Q3 [PARTIAL] — Neither the PRD nor the SRS is a client source. The client prototype uses JPG/PNG up to 10 MB. CIF v7 adds an automatic quality check (too dark or blurry → retake).
  Source: ecura-htn-questionnaire.html (bottle upload) — "JPG or PNG · Max 10MB"; CIF v7 L147 — "If the photo is too dark, blurry, or does not show skin or the requested area → patient is asked to retake it"

## Row 72 — ECURA-285
- Q1 [PARTIAL] — The sources conflict. On the call Dr. Perez gave about 200/150 → referral as an example. The prototype has ≥180/110 → 911 and >150/95 → "elevated". The Refill CIF has ">130/80 frequently" → Escalate and "severely elevated" → Refer, with no numbers.
  Source: call 2026-10-26 L142 — "if they say something like really high like 200 over like 150 or whatever then at the they'll get a referral"; digests/prototypes.md L1719 — "A reading above 180/110 requires immediate evaluation."; Refill CIF Physician Decision Guide — "BP frequently elevated above 130/80" / "BP severely elevated on reading"
- Q2 [PARTIAL] — For HTN the BMP upload is optional, and uploading it unlocks the 90-day option. Lipid and TSH uploads are not addressed.
  Source: Email 28-Oct (b) — "For HTN refills, loading an image of the BMP is optional. If it is uploaded they can receive 90 day supply option"
- Q3 [ANSWERED] — Physician judgement. The Refill CIF says the physician may approve one (final) refill cycle. No system limit is stated.
  Source: Refill CIF Form 2 §3 — "If labs are overdue, the physician may approve one refill cycle with a recommendation to obtain labs."; Form 3 §4 — "the physician may approve one final refill cycle"

## Row 73 — ECURA-287
- Q1 [PARTIAL] — The limit is stated (two per condition per 12 months), and the C3 template is triggered by the physician. No source says whether the system also blocks automatically before the visit.
  Source: ecura-htn-questionnaire.html L569 — "Ecura Health provides a maximum of two refills per condition per 12-month period"; New Auto-Resp C3 — "Trigger: Physician determines patient has reached the online refill limit"
- Q2 [PARTIAL] — "per 12-month period" in the prototype vs "twice a year" on the call. Rolling vs calendar is not stated.
  Source: call 2026-10-26 L184 — "they only could come back no more than twice a year"
- Q3 [OPEN] — No source.
  Source: —

## Row 74 — ECURA-293
- Q1 [PARTIAL] — CIF v7 sets per-condition cross-visit thresholds: BV 3rd visit in 12 months → Red Flag; yeast ≥2 previous episodes → Red Flag (replaces the 4th-visit rule); cold sore 3rd in 12 months → Yellow; menstrual cramps 3rd in 6 months → Yellow; gout 2nd in 12 months → Yellow. Most rows are still "NEW — needs physician approval".
  Source: CIF v7 L339 — "If this is the 3rd BV visit in 12 months → Red Flag"; CIF v7 L3868 — "If previous episodes ≥ 2 … → Red Flag … NEW — needs physician approval (replaces the 4th-visit rule)"
- Q2 [ANSWERED] — Both. Ecura's own record sets a minimum, and the patient's answer is used on top of it (yeast). Other rules read "Automatic from the record". Pending physician approval.
  Source: CIF v7 L3868 — "Ecura yeast visits in the past 12 months are a minimum for the patient's count of PREVIOUS episodes"
- Q3 [ANSWERED] — At submission. Pending physician approval.
  Source: CIF v7 L339 — "Shown: Runs at submission"

## Row 75 — ECURA-302
- Q1 [PARTIAL] — The CIF v7 sections for Lice, Scabies, Shingles and Nail Fungus have no photo question, and the CIF wins on clinical matters. The PRD is derived, not a client source. No source says so explicitly.
  Source: CIF v7 — photo rows exist only for Angular cheilitis, Athlete's Foot, Canker sores, Cold sores, Dandruff, Eczema, Eyelash, Facial Acne, Facial Wrinkles, Intertrigo, Melasma, Periorificial, Razor Bumps, Ringworm, Rosacea, Tickbite, Tinea Versicolor (e.g. L2986 "Please upload a clear photo of the affected area | … | File Upload | Required")
- Q2 [PARTIAL] — See Row 71 Q3: prototype JPG/PNG up to 10 MB plus the CIF v7 quality check. No client source gives HEIC or minimum pixels.
  Source: CIF v7 L147 — "If the photo is too dark, blurry, or does not show skin or the requested area → patient is asked to retake it"
- Q3 [OPEN] — CIF v7 contradicts itself ("if you would like the clinician to review" vs "Required"). Dr. Perez must decide.
  Source: CIF v7 L1036 — "Please upload a photo of your eyelashes if you would like the clinician to review: | … | File Upload Required"

## Row 76 — ECURA-303
- Q1 [PARTIAL] — On the call Dr. Perez said standalone note patients must prove their identity. The prototype has no ID step. The method (ID + selfie) is the one from Row 55 Q2, which may change.
  Source: call 2026-10-29 L441-443 — "if it's like the separate work note … The only thing is they still need to provide proof of their identity"
- Q2 [ANSWERED] — Yes. "No proof" means no documents. The note is generated from the patient's answers, and the clinical format prints the selected condition and at least 2 symptoms.
  Source: Note Fields — "[Selected Symptoms, comma-separated (min. 2)]"; Email 2-Nov — "the sample work note is found at the end of the completed work note html. They generate based on the patient response."
- Q3 [PARTIAL] — The call allows backdating up to 3 days and "a total of like 5 days for the visit", then confirms "for the next 5 days" from submission. The prototype says "Maximum 5 consecutive days per note". It is unclear whether these are the same rule.
  Source: call 2026-10-29 L403-407 — "we could do for a total of like 5 days for the visit" / "So for the next 5 days Yep."; digests/prototypes.md L2400 — "Maximum **5 consecutive days** per note"

## Row 77 — ECURA-305
- Q1 [OPEN] — No price is set. "$15" was an example, and Thinkitive asked her to give the rate once decided.
  Source: call 2026-10-29 L399/L417 — "like $15 or whatever" / "You can tell us the rate uh once uh it is uh like decided by you"
- Q2 [PARTIAL] — The general rule is to charge only on approval with a prescription, and the note fee is "added on to the price". Nothing covers a declined note on an approved visit.
  Source: QS R5 — "Patients are charged $39.99 only when the clinician approves the visit and issues a prescription."; call 2026-10-29 L399 — "it gets you know added on to the price"
- Q3 [OPEN] — No source.
  Source: —

## Row 78 — ECURA-311
- Q1 [ANSWERED] — Yes. At Submit a red-flag patient goes straight to the referral screen, and the visit is saved and flagged on her dashboard with no charge. Dr. Perez's written answer overrides ReqSum. On the call she added that she may approve a genuine-mistake red-flag visit after the patient messages her.
  Source: QS R40 — "At Submit, the patient should go straight to the referral screen, as in v7. Please also save the visit and flag it in my dashboard so I have a record, and make sure the patient is not charged."; call 2026-11-02 L165 — "Once they have a red flag, they get um the the system declines their visit."
- Q2 [OPEN] — No client source assigns a level to rows with no urgency.
  Source: memory cif-gdoc-sync-2026-12-01.md — "117 of 325 red-flag rows have no urgency."
- Q3 [ANSWERED] — Yes. PCP is a defined level, and non-urgent exclusions must not automatically generate an urgent-care referral.
  Source: CIF v7 L124 — "PCP: See your primary care provider within 1–2 weeks."; QS R33 — "Nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral."

## Row 79 — ECURA-312
- Q1 [PARTIAL] — CIF v7 gives photos → identity verification → pharmacy → payment. The 10-29 call puts the address "before payment". The address's exact slot is not stated.
  Source: CIF v7 L147 — "Photos are requested only after the questionnaire is accepted … before identity verification, pharmacy, and payment"; call 2026-10-29 L165-171 (see Row 53)
- Q2 [OPEN] — No client source has this message.
  Source: —

## Row 80 — ECURA-315
- Q1 [PARTIAL] — Dr. Perez approved Thinkitive's demo text on the call. No written wording exists. Related client wording is the after-hours FAQ and the A2 template.
  Source: call 2026-11-02 L144-146 — "you are starting this uh visit out uh outside the review hours …" / Erica: "Yep. Just like that."; Email 28-Oct (a) — "If you submit after 1am, your visit waits in line and is reviewed when we open at 7am."
- Q2 [PARTIAL] — The email and the call both refer to the questionnaire ("fill out the questionnaire" / "starts a visit … still have access to the questionnaire"). Neither says website eligibility step or portal.
  Source: Email 1-Nov — "a warning if a patient attempts to fill out the questionnaire after hours"; call 2026-11-02 L135 — "if a patient starts a visit, let's say 4:00 in the morning … they still have access to the questionnaire"

## Row 81 — ECURA-320
- Q1 [PARTIAL] — On the call, a last refill "a year ago" was an example red flag. The prototype says "Stable on current dose for 6+ months" (thyroid). No exact thresholds are given.
  Source: call 2026-10-26 L142 — "If they say something like um the last time I got the medication refilled was a year ago… then they get a red flag for that."; digests/prototypes.md L201 (ecura-conditions.html) — "Stable on current dose for 6+ months"
- Q2 [OPEN] — No client source has this message.
  Source: —

## Row 82 — ECURA-321
- Q1 [PARTIAL] — The sources conflict. The Refill CIF marks chest pain "Escalate / 911" and dark urine "Seek in-person care today", and the prototype shows a mid-form 911 screen. Dr. Perez said refill red flags are not hard stops and the patient finishes the form, and QS R40 sends red flags to referral at Submit.
  Source: Refill CIF Form 1 §2 — "Chest pain or pressure  Yes -- Escalate / 911"; call 2026-10-26 L144 — "reaction that are considered um dangerous like um like chest pain, shortness of breath … they get a red flag … They just still continue the questionnaire"
- Q2 [PARTIAL] — The Refill CIF contradicts itself. The form says physician review, but the Decision Guide lists the finding under Refer — In-Person. The SRS yellow flag is derived.
  Source: Refill CIF Form 3 §2 — "Palpitations or rapid heartbeat  Yes -- Physician review required"; Refill CIF Physician Decision Guide (Refer -- In-Person) — "Palpitations on thyroid medication"

## Row 83 — ECURA-323
- Q1 [PARTIAL] — For HTN, Dr. Perez's email makes 90-day depend on a BMP upload. The Refill CIF offers 30/60/90 for all three conditions. HLD and thyroid have no email rule.
  Source: Email 28-Oct (b) — "If it is uploaded they can receive 90 day supply option"; Refill CIF — "30-day supply / 60-day supply / 90-day supply"
- Q2 [PARTIAL] — Client wording exists, but the SRS wording is not approved. The Refill CIF has a refill-service confirmation, and the prototype has the two-per-12-months text.
  Source: Refill CIF Form 1 §6 — "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure"; ecura-htn-questionnaire.html L678 — "This visit counts toward your hypertension refill limit."

## Row 84 — ECURA-329
- Q1 [OPEN] — No source. The prototype's limits are "1 per month · 3 per 6 months · 6 per year", with no mention of add-on notes.
  Source: —
- Q2 [PARTIAL] — The client prototype asks the patient to "confirm your usage", but has no checkbox with the SRS wording.
  Source: ecura-work-note.html L215 — "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding."

## Row 85 — ECURA-330
- Q1 [PARTIAL] — Dr. Perez wants the add-on note on the existing visit so the patient need not "do another visit". Same record vs a linked record is not stated.
  Source: call 2026-10-29 L421 — "this that this would like also simplify that for patients so they don't have to Do another you know visit"
- Q2 [OPEN] — No source.
  Source: —
- Q3 [PARTIAL] — The add-on is "added on to the price". On the 11-02 call she approved the combined total shown at selection. A standalone note is charged after physician approval. Nothing says when the add-on note fee is captured.
  Source: call 2026-10-29 L399 — "it gets you know added on to the price"; ecura-work-note.html L530 — "I understand that my note will be generated and placed in my patient portal after physician approval, and that I will be charged $39.99 at that time."

---

ANSWERED 16 / PARTIAL 55 / OPEN 35
