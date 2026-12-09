# Questions triage — Rows 2 to 43

Read-only triage of `questions.md` rows 2–43 against client sources (2026-12-01).
Abbreviations: **QS** = client Questions Sheet snapshot (`client-questions-sheet.md`); **Req Summary** = `project-docs/client-documents/01-governing/ecura-thinkitive-requirements-summary.md`; **CIF v7** = `project-docs/client-documents/02-specifications/Complete CIF v7 - Shared with Thinkitive (2026-12-01).md`; **Dev Spec** = `02-specifications/Ecura_EMR_Dev_Spec.docx`; **Messaging Ref** = `02-specifications/Ecura_Messaging_System_Reference.docx`; **Rejection Library** = `02-specifications/Ecura_Rejection_Response_Library.docx`; **Pharmacy Toolkit** = `02-specifications/Ecura_Pharmacy_Toolkit.docx`. Memory decisions are labelled with who made them (Dr. Perez or Tushar). "(call)" marks a statement made only in a meeting.

## Row 2 — ECURA-26
- Q1 [OPEN] — —
  Source: none found. The prototypes' sign-in screens are stubs with no error copy (`digests/prototypes.md` L991: "Login is a stub.").
- Q2 [OPEN] — —
  Source: memory `no-rate-limiting-scope.md` (Tushar, 2026-11-17) — "Open: whether a password reset ends the lock early, whether a Super Admin can unlock"
- Q3 [PARTIAL] — Staff should see patient information needed for tasks such as contacting the pharmacy, but not questionnaires. Prescribing actions are not mentioned. The written permissions document (A9) is still pending.
  Source: transcripts/2026-11-02 Discovery Call.txt L303 (call) — "general staff probably shouldn't have access to like questioners and so forth. It should probably um have enough information regarding like the patient … in case they need to like contact the pharmacy"; L313 — "Um, I will send one to you. I will write one up."

## Row 3 — ECURA-29
- Q1 [OPEN] — —
  Source: none found. No client source gives a password rule.
- Q2 [OPEN] — —
  Source: none found. No client source gives reset-link validity or the expiry message.
- Q3 [OPEN] — —
  Source: none found.

## Row 4 — ECURA-32
- Q1 [OPEN] — —
  Source: none found.
- Q2 [OPEN] — Dev Spec only recommends MFA for physicians. It does not say when MFA is set up or which method is used.
  Source: Dev Spec §7.1 — "MFA recommended for physician accounts."
- Q3 [OPEN] — —
  Source: none found.

## Row 5 — ECURA-35
- Q1 [ANSWERED] — The physician idle timeout is 4 hours. The patient timeout is 2 hours. The 30-minute value comes from our SRS, which is not a client source.
  Source: Dev Spec §7.1 — "Physician sessions expire after 4 hours of inactivity. Patient sessions expire after 2 hours."
- Q2 [OPEN] — —
  Source: none found.
- Q3 [OPEN] — —
  Source: none found.

## Row 6 — ECURA-38
- Q1 [OPEN] — —
  Source: none found.
- Q2 [OPEN] — —
  Source: none found.
- Q3 [OPEN] — —
  Source: none found.

## Row 7 — ECURA-41
- Q1 [OPEN] — —
  Source: Dev Spec §7.1 — "MFA recommended for physician accounts." (no method given). Memory `unlicensed-state-hard-stop.md` (Tushar) applies to patients only: "Patient 2FA is mandatory … The method is still open."
- Q2 [OPEN] — —
  Source: none found.
- Q3 [PARTIAL] — Yes. Re-authentication is required before a prescription is approved. Which story owns it is our decision, not the client's.
  Source: Dev Spec §7.1 — "Re-authentication required for sensitive actions (approving a prescription)."

## Row 8 — ECURA-44
- Q1 [OPEN] — —
  Source: none found.
- Q2 [PARTIAL] — The sources conflict. The governing docs and Dr. Perez's written answers say flag logic is configured without a release, with each answer option carrying its own flag. In the 10-26 call, Thinkitive said hard stops need code, and Dr. Perez accepted that.
  Source: Req Summary L365 — "red/yellow flag criteria and thresholds … must all be editable by Ecura through an admin interface, without a Thinkitive release"; QS R41 (Dr. Perez) — "Each answer option should carry its own flag (green, yellow or red)."; transcripts/2026-10-26-discovery-call.txt L376 (call) — "so in the future if I because they require hard stops and red flags, I would need to contact you so you could add it in the code."
- Q3 [OPEN] — The governing docs say only "archive". Restoring an archived condition is not stated.
  Source: Req Summary L383 — "Condition and intake form management: add, edit, archive."

## Row 9 — ECURA-47
- Q1 [PARTIAL] — The sources conflict. The prototypes price the work note at $39.99, charged on approval. In a call, Dr. Perez floated a discounted add-on of about $15 at the end of a visit. No final price is set.
  Source: `digests/prototypes.md` L339 — "Note delivered to portal · $39.99 charged on approval"; transcripts/2026-10-29 Discovery Call.txt L399 (call) — "do you want to also add like a work note for like I don't know like \$15 or whatever"
- Q2 [OPEN] — —
  Source: none found.

## Row 10 — ECURA-50
- Q1 [PARTIAL] — Every condition has its own CIF. Nothing says what happens if a Live condition has no published questionnaire.
  Source: Req Summary L76 — "Each condition has its own Clinical Intake Form (CIF) with its own flag logic."
- Q2 [ANSWERED] — There is one shared return engine with condition-specific variable blocks. It loads when a prior visit exists and the condition is configured for simplified return.
  Source: Req Summary L251 — "Built as one return engine with condition-specific variable blocks — not as a separate form per condition."
- Q3 [OPEN] — "Standard" is a design label. No client source defines it.
  Source: none found.

## Row 11 — ECURA-53
- Q1 [PARTIAL] — Clinical-logic changes need physician review, and new CIF rows are marked as needing physician approval. Nothing says description wording must be approved before publishing.
  Source: Dev Spec closing — "All changes to this document require physician review for clinical logic changes"; CIF v7 L136 — "“NEW — needs physician approval” adds a rule that was not in Version 5"
- Q2 [OPEN] — Controlled substances are excluded, but no message text is given.
  Source: Req Summary L50 — "No controlled substances are prescribed through the platform in any phase."

## Row 12 — ECURA-56
- Q1 [PARTIAL] — CIF v7 sets the photo views and guidance per condition, and an engine-wide photo quality check. It does not say where the admin edits them.
  Source: CIF v7 L728 — "Take at least one close up photo of your scalp  b) Take  one wider photo of the scalp"; CIF v7 L147 — "Photos are requested only after the questionnaire is accepted"
- Q2 [PARTIAL] — CIF v7 sets per-condition cross-visit rules, all marked "NEW — needs physician approval": BV 3rd visit in 12 months → Red Flag; yeast ≥2 previous episodes in 12 months → Red Flag (1 → Yellow); cold sore 3rd visit in 12 months → Yellow; gout 2nd in 12 months → Yellow; menstrual cramps 3rd in 6 months → Yellow. For UTI, the patient's answer "3 or more UTIs" → red flag. Except for the patient-answer UTI rule, these are flags, not hard limits.
  Source: CIF v7 L339 — "If this is the 3rd BV visit in 12 months → Red Flag"; L3715 — "c) 3 or more UTIs | Single-select | If c → red flag"; L2291 — "If this is the 3rd visit in 6 months → Yellow Flag"
- Q3 [PARTIAL] — The Req Summary says to count prior Ecura visits. CIF v7 combines both for yeast: Ecura visits set a minimum for the patient's answer.
  Source: Req Summary L252 — "Implemented as a database query on prior visit count."; CIF v7 L3868 — "Ecura yeast visits in the past 12 months are a minimum for the patient’s count of PREVIOUS episodes"

## Row 13 — ECURA-59
- Q1 [OPEN] — —
  Source: none found.
- Q2 [OPEN] — —
  Source: none found.

## Row 14 — ECURA-62
- Q1 [PARTIAL] — NDC IDs link Ecura's medication list to ScriptSure medications, and Dr. Perez said she would add NDCs to the document. Which fields auto-fill is not stated.
  Source: transcripts/2026-11-02 Discovery Call.txt L253 (call, Thinkitive) — "if we need to link them with the medications in descripture we need the NDC ids"; L256 (Dr. Perez) — "Okay. So I will also add that into um I will also add that so in in the document."
- Q2 [OPEN] — —
  Source: none found.
- Q3 [PARTIAL] — Each visit records the CIF version used, as an audit trail. Snapshot behaviour for medication changes is not stated.
  Source: Dev Spec §2 VISITS — "cif_version … Version of CIF used — e.g. "UTI_v2" — for audit trail"

## Row 15 — ECURA-65
- Q1 [PARTIAL] — Dr. Perez must be able to add, rename and re-categorize without a deployment. Removing or hiding a category, and what happens to its conditions, is not stated.
  Source: Req Summary L203 — "Dr. Perez will be adding, renaming, and re-categorizing conditions continuously after launch"
- Q2 [PARTIAL] — The sources conflict. The Req Summary includes "Musculoskeletal & Joints". Dr. Perez's later written list has "General Health" (with Joints: gout) as the seventh category and no Musculoskeletal category. Proposed answer: follow QS R42, which has higher precedence.
  Source: Req Summary L194 — "Travel & Prevention; Musculoskeletal & Joints."; QS R42 (Dr. Perez) — "General Health / - Anxiety & habits: performance anxiety, smoking cessation / - Joints: gout"
- Q3 [ANSWERED] — No. Work & School Notes is a separate service, not a category.
  Source: QS R42 (Dr. Perez) — "Separate services / - Bridge Refills: blood pressure, cholesterol and thyroid medications / - Work & School Notes"; memory `config-screens-decisions-2026-11-23.md` (Dr. Perez) — "Bridge Refills and Work & School Notes are separate services."

## Row 16 — ECURA-68
- Q1 [ANSWERED] — Hard stop (state, age, sex), Red Flag, Yellow Flag, Green and Allergy Flag. Each red flag carries a referral urgency of ER, Urgent Care, PCP or Redirect. Per Dr. Perez, each answer option carries green, yellow or red. The design's outcome set does not match this.
  Source: CIF v7 Legend L74–92 — "1. HARD STOP … 2. Red Flags … 3. Yellow Flags … 4. GREEN FLAG … 5. Allergy Flag"; CIF v7 L120 — "Referral Urgency (Red Flags). Each rejecting response carries one urgency level."; QS R41 — "Each answer option should carry its own flag (green, yellow or red)."
- Q2 [PARTIAL] — Same conflict as Row 8 Q2. Red/yellow flags are client-configurable per answer option. Whether hard stops can be added without code is disputed (10-26 call).
  Source: Req Summary L321 — "Flag criteria per condition must be configurable without a code deployment"; transcripts/2026-10-26-discovery-call.txt L372 (call, Thinkitive) — "for what stops uh we are hard coding we need the hard coding code only"
- Q3 [PARTIAL] — CIF v7 uses compound triggers (answer plus age, or answer plus prior record) and same-screen follow-ups. It does not define an admin AND/OR format.
  Source: CIF v7 L1651 — "If b and over 60 years of age → Red Flag"; CIF v7 L136 — "Follow-up questions appear on the same screen as the answer that triggers them"

## Row 17 — ECURA-71
- Q1 [OPEN] — —
  Source: none found.
- Q2 [OPEN] — —
  Source: none found. QS R39 covers FAQ versions only, not questionnaires.

## Row 18 — ECURA-74
- Q1 [PARTIAL] — Same conflict as Row 8 Q2.
  Source: Req Summary L365 — "without a Thinkitive release"; transcripts/2026-10-26-discovery-call.txt L376 (call) — "I would need to contact you so you could add it in the code."
- Q2 [PARTIAL] — The sources conflict. CIF v7 has only the 18+ hard stop for ED, with age-specific options (sildenafil 25 mg for 65+). The ED prototype uses a 30–65 hard stop. CIF wins on clinical matters, so the proposed answer is 18+ only, with age-based option and flag rules per CIF.
  Source: CIF v7 ED L943 — "Age calculated from date of birth on the day of submission. Under 18 → HARD STOP"; `digests/prototypes.md` L1553 — "Are you between the ages of 30 and 65?"
- Q3 [ANSWERED] — Insert the state name through the {{STATE_NAME}} variable: "Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic."
  Source: CIF v7 L171 (same in every CIF, 52 occurrences) — "Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic."

## Row 19 — ECURA-77
- Q1 [ANSWERED] — The outcomes follow CIF v7: Hard stop, Red (ER / Urgent Care / PCP / Redirect), Yellow, Green and Allergy flag. The design's Green / Hard stop / Recommended care / Urgent care / Emergency screen set has no client source.
  Source: CIF v7 L120–124 — "ER: Go to the emergency room now. - Urgent Care: Be seen today or within 24 hours. - PCP: See your primary care provider within 1–2 weeks. - Redirect: Start a different Ecura visit instead"
- Q2 [PARTIAL] — In a call, Dr. Perez said approving a red-flag visit after a genuine mistake is acceptable as a "very limited option". Her written answer sends red flags straight to referral.
  Source: transcripts/2026-11-02 Discovery Call.txt L159 (call) — "if there is an option for me as the provider to to to take a red flag um visit and approve it, then that's fine. … But that's like a very limited option."; QS R40 — "At Submit, the patient should go straight to the referral screen, as in v7."
- Q3 [PARTIAL] — The sources conflict. Dr. Perez's written answers (higher precedence) say red flags go straight to a standardized referral at submit, which must not disclose the trigger, and the visit is saved and flagged on the dashboard. The Req Summary has the physician release a pre-filled Rejection Library message. How a linked rejection message is used at submit is not stated.
  Source: QS R40 — "Please also save the visit and flag it in my dashboard so I have a record"; QS R33 — "The document must NOT disclose the specific red flag"; Req Summary L312 — "the applicable message from the Rejection Response Library already populated in an editable field"

## Row 20 — ECURA-83
- Q1 [PARTIAL] — Allergy rules grey options out. Pregnancy rules hide options, and hidden options are never explained. When both apply, nothing says which wins. The Req Summary wants pregnancy-unsafe options greyed with a reason, which conflicts with CIF v7.
  Source: CIF v7 L137 — "hidden options are never explained to the patient"; CIF v7 L148 — "ALLERGY rule greys matching options"; Req Summary L136 — "the unsafe options gray out and the safe ones stay available"
- Q2 [PARTIAL] — Weight bands are set per condition in CIF v7, not as global ranges. Example: Birth Control weight ≥198 lb or BMI ≥30 hides the patch; Influenza under 40 kg → Red Flag. Global Under 40 kg / Over 120 kg ranges have no source.
  Source: CIF v7 L415 — "If weight ≥198 lb (90 kg) OR BMI ≥30 → hide patch"; CIF v7 L1800 — "a. Less than 40 kg (88 lbs) … If a → Red Flag"
- Q3 [PARTIAL] — The visit records the CIF version used. Snapshot behaviour for restriction changes is not stated.
  Source: Dev Spec §2 VISITS — "Version of CIF used — e.g. "UTI_v2" — for audit trail"

## Row 21 — ECURA-86
- Q1 [OPEN] — Dr. Perez said she would update the list. No date was given.
  Source: transcripts/2026-10-26-discovery-call.txt L357–359 (call) — "the hard stops may change for those states either we add new states or … I will update that information and provide that to you"
- Q2 [PARTIAL] — The launch list drives where the practice markets, and is kept separate from the async-restricted list. Any other use, such as the Dashboard switch, is not stated.
  Source: Req Summary L416 — "The ten-state launch list drives where the practice actively markets. Confirm both are held as independent, editable configurations."
- Q3 [OPEN] — —
  Source: none found.

## Row 22 — ECURA-89
- Q1 [PARTIAL] — The physician edits the message for each case before sending. Who edits the library itself, and whether there is a draft/publish step, is not stated.
  Source: Rejection Library title block — "Select the appropriate reason and edit the message as needed before sending"; Req Summary L312 — "already populated in an editable field"
- Q2 [PARTIAL] — The sources conflict. Every library message invites a reply, but the governing docs forbid free-text patient messaging. The final wording is not given.
  Source: Rejection Library — "If you have questions, you may reply to this message and I will respond as promptly as possible."; Req Summary L257 — "Patients never get a free-text message field to the physician."
- Q3 [OPEN] — —
  Source: none found. The Rejection Library has no sections for these six conditions (`digests/rejection-response-library.md` L16).

## Row 23 — ECURA-92
- Q1 [ANSWERED] — No. An intake-routed (auto) reply is sent, the physician is notified, and the thread locks. Only "≥ 4 hours" and similar routes escalate to the physician queue.
  Source: Messaging Ref §1 — "INTAKE-ROUTED System sends pre-written response. Physician notified and accountable. Thread locked after delivery."; "Rx not received ≥ 4 hours ESCALATE — physician follows up on transmission"
- Q2 [OPEN] — —
  Source: none found.
- Q3 [OPEN] — —
  Source: none found.

## Row 24 — ECURA-95
- Q1 [ANSWERED] — Yes. Previous published FAQ versions are kept and can be restored. Edits stay in draft until Publish, and delete means archive.
  Source: QS R39 (Dr. Perez) — "keep previous published versions so they can be restored."
- Q2 [OPEN] — This is a design-team decision. No client source covers it.
  Source: none found.

## Row 25 — ECURA-98
- Q1 [OPEN] — —
  Source: none found.
- Q2 [ANSWERED] — Yes, remove them. No controlled substances may be prescribed, and the CIF v7 Flight Anxiety options are non-controlled (hydroxyzine, propranolol). The lorazepam row in the Pharmacy Toolkit and the benzodiazepine text in the Rejection Library are superseded.
  Source: Req Summary L50 — "No controlled substances are prescribed through the platform in any phase."; CIF v7 L1291 — "Treatment options may include non-controlled medications such as hydroxyzine"
- Q3 [OPEN] — —
  Source: none found.

## Row 26 — ECURA-101
- Q1 [PARTIAL] — The Dev Spec physician record has name (as on licence), NPI (10-digit, required), DEA number (if applicable), email, licensed states, active flag, SLA hours and notification SMS/email. Photo, board certification and bio are not stated.
  Source: Dev Spec §2 PHYSICIANS — "npi | VARCHAR(10) UNIQUE NOT NULL | 10-digit NPI number"
- Q2 [PARTIAL] — The work/school note templates use a stored signature image. Nothing covers the per-approval pad.
  Source: `Ecura-Work-School-Note-Template-Fields.pdf` — "[Physician Signature Image]"; sample notes — "{{PHYSICIAN_SIGNATURE_IMAGE}}"
- Q3 [OPEN] — —
  Source: none found.

## Row 27 — ECURA-104
- Q1 [OPEN] — —
  Source: none found.
- Q2 [PARTIAL] — Thinkitive proposed, and Dr. Perez agreed, that the Super Admin "controls all the configuration and settings". The practice profile is not named.
  Source: transcripts/2026-11-02 Discovery Call.txt L318–320 (call) — "super admin is nothing but who controls all the configuration and settings of the application" / Erica Perez: "Yep. Exactly. That would be perfect."
- Q3 [OPEN] — Every prescription must show the fax and the platform contact route. Where these are stored is not stated.
  Source: Req Summary L353 — "giving the fax and platform contact route."

## Row 28 — ECURA-107
- Q1 [PARTIAL] — The sources conflict. The Req Summary says one physician reviews every case, but it also asks whether multi-physician routing for a coverage physician is needed at launch. The 11-02 call agreed on a Physician role separate from the Super Admin.
  Source: Req Summary L41 — "One physician reviews every case."; L420 — "Confirm whether the platform needs multi-physician routing at launch or whether that is deferred."
- Q2 [PARTIAL] — The Dev Spec says a second physician needs an inter-physician transfer mechanism, but defines no rule and no decider.
  Source: Dev Spec §8.2 — "Adding a second physician requires: physician selection logic for new patients, inter-physician visit transfer mechanism"
- Q3 [PARTIAL] — There is no NP role: reviews cannot be delegated to NPs or PAs. The call said the Super Admin "will be you only". Whether more than one Super Admin is allowed is not stated.
  Source: Req Summary L41 — "No delegation to NPs or PAs."; transcripts/2026-11-02 Discovery Call.txt L319 (call) — "So super admin in this case will be you only."

## Row 29 — ECURA-110
- Q1 [PARTIAL] — Non-Super-Admin physicians get questionnaire and patient-messaging access, but cannot modify questionnaires or see analysis or the ledger. Dr. Perez will send a written roles document (A9). No date was given.
  Source: transcripts/2026-11-02 Discovery Call.txt L303 (call) — "the physician will have like the same … without like the ability to like you know modify the questionnaires or … have access to like you know the analysis or you know the ledger"; L313 — "I will write one up."
- Q2 [PARTIAL] — Staff see patient information needed to contact the pharmacy, and do not see questionnaires. Messages, payments and the condition name are not stated.
  Source: transcripts/2026-11-02 Discovery Call.txt L303 (call) — "have enough information regarding like the patient … in case they need to like contact the pharmacy"
- Q3 [ANSWERED] — A physician sees only patients assigned to them.
  Source: Dev Spec §7.1 — "Physicians can only access patients assigned to them (physician_id match)."

## Row 30 — ECURA-113
- Q1 [PARTIAL] — The CIF patient copy promises review within 2 hours, and the physician default SLA is 2 hours. No formula for {review_eta} is given.
  Source: CIF v7 L239 — "A board-certified physician will review your visit within 2 hours"; Dev Spec §2 PHYSICIANS — "default_sla_hours | INTEGER DEFAULT 2"
- Q2 [OPEN] — The 7 a.m.–1 a.m. hours were shown by Thinkitive in a demo. No client source covers them.
  Source: none found.

## Row 31 — ECURA-119
- Q1 [PARTIAL] — Prescription transmission is gated on the physician's licensed states. Licence expiry is not mentioned.
  Source: Dev Spec §7.4 — "system must verify that the physician's licensed states (physicians.licensed_states array) includes the patient's state … before allowing prescription transmission."
- Q2 [OPEN] — —
  Source: none found.
- Q3 [OPEN] — —
  Source: none found.

## Row 32 — ECURA-122
- Q1 [PARTIAL] — The sources give these values: clarification wait 72 h with reminders at 24 h and 48 h; 7-day message window; session timeouts physician 4 h / patient 2 h. Lockout values are fixed, not configurable (Tushar). Nobody gives a full list of configurable values.
  Source: QS R24–R25 (Dr. Perez) — "72 hours is reasonable." / "Send a reminder after 24 hours and a final reminder at 48 hours"; CIF v7 L137 — "the 7-day message window"; Dev Spec §7.1 — "Physician sessions expire after 4 hours of inactivity. Patient sessions expire after 2 hours."; memory `no-rate-limiting-scope.md` (Tushar) — "Values are fixed, not a setting in limits and timers (ECURA-122)"
- Q2 [OPEN] — —
  Source: none found.
- Q3 [PARTIAL] — The Super Admin controls configuration and settings (call).
  Source: transcripts/2026-11-02 Discovery Call.txt L318 (call) — "super admin is nothing but who controls all the configuration and settings of the application"

## Row 33 — ECURA-128
- Q1 [PARTIAL] — The sources conflict. CIF v7 indexes "52 Complete CIFs", including Work Note and the refill CIF. Dr. Perez's subcategory list and the Req Summary say about 51. Dev Spec says 46. The CIF v7 index is the newest client source.
  Source: CIF v7 L12 — "CONDITION INDEX — 52 Complete CIFs"; Req Summary L417 — "Approximately 51 conditions across 7 categories."; memory `config-screens-decisions-2026-11-23.md` (Dr. Perez) — "7 categories, 51 conditions."
- Q2 [PARTIAL] — The Dev Spec mentions full-text search by condition name only. Medication and symptom matching is not stated.
  Source: Dev Spec §8.1 — "full-text search (condition name search)"
- Q3 [PARTIAL] — Same conflict as Row 15 Q2. QS R42 has no Musculoskeletal category, and gout sits under General Health.
  Source: QS R42 — "General Health / … - Joints: gout"; Req Summary L194 — "Musculoskeletal & Joints."

## Row 34 — ECURA-132
- Q1 [PARTIAL] — The policy is confirmed: patients pay for their own medication at the pharmacy. No exact wording is given.
  Source: transcripts/03-23-aug-phase1-scoping-erica-perez.txt L394–396 (call) — "So patients pay for their … own medications."
- Q2 [PARTIAL] — Same as Row 9 Q1: the prototypes say $39.99, and a call floated about $15. Not final.
  Source: `digests/prototypes.md` L339 — "$39.99 charged on approval"; transcripts/2026-10-29 Discovery Call.txt L399 (call) — "like \$15 or whatever"

## Row 35 — ECURA-137
- Q1 [ANSWERED] — Every CIF asks "What was your sex at birth?" (52 of 52 CIFs). Returning patients are not asked again; the value comes from the verified profile.
  Source: CIF v7 L173 (and every CIF) — "What was your sex at birth? |  | a. Male b. Female"; CIF v7 L141 — "Not shown; value comes from the verified profile"
- Q2 [ANSWERED] — No. Nothing is saved for under-18 visitors (call, explicit).
  Source: transcripts/2026-10-26-discovery-call.txt L76 (call) — "No, we're not saving the information for patients under 18."
- Q3 [ANSWERED] — Build "What state are you located in right now?" (CIF v7 outranks the design).
  Source: CIF v7 L171 (every CIF) — "What state are you located in right now?"

## Row 36 — ECURA-140
- Q1 [PARTIAL] — The CIF says to disable Continue, show the warning and offer a "Return to Condition" button. It does not mention "Change my answer". The Req Summary says the questionnaire terminates immediately.
  Source: CIF v7 L76 — "Disable “continue” button, display patient facing warning, “Return to Condition” button presents."; Req Summary L109 — "The questionnaire terminates immediately at the question that triggered it."
- Q2 [PARTIAL] — Same conflict as Row 18 Q2. CIF v7 uses 18+ only, with age-based options and flags (for example 65+ yellow for scopolamine). The ED prototype has 30–65.
  Source: CIF v7 L2350 — "System — age 65 or older | … | Yellow Flag"; `digests/prototypes.md` L1553 — "Are you between the ages of 30 and 65?"

## Row 37 — ECURA-141
- Q1 [PARTIAL] — Nothing is stored for hard stops (no case is created). Tushar's decision makes an unlicensed state a hard stop. What is kept for an existing patient's account on a return visit is not stated.
  Source: Req Summary L109 — "No case is created and nothing reaches the physician queue."; transcripts/2026-10-26-discovery-call.txt L76 (call) — "we're not saving if so if they have hard stops on under 18 or not in the current state"
- Q2 [PARTIAL] — Every CIF asks sex at birth, and returning patients use the stored value. Sex is not re-asked (call). The never-stored case is not covered.
  Source: CIF v7 L141 — "CIF sex rules apply to the stored value"; transcripts/2026-10-29 Discovery Call.txt L343 (call) — "the gender part doesn't have to be … once we have that we don't have to really continue asking that."

## Row 38 — ECURA-143
- Q1 [PARTIAL] — Dr. Perez's lawyers are still drafting the legal texts. Thinkitive said it would use placeholders. No date was given.
  Source: transcripts/2026-10-29 Discovery Call.txt L287 (call) — "Um my lawyers are still working on that. So um once once they are once they complete that then I will send that to you."; L289 (Thinkitive) — "So we'll just add placeholders for the time being."
- Q2 [OPEN] — —
  Source: none found.

## Row 39 — ECURA-149
- Q1 [PARTIAL] — The visit types are acute and refill. Dr. Perez asked for a different patient-facing name for refill (now "Bridge Refills" in QS R42). The final label values are not stated.
  Source: Req Summary L246 — "visit type (acute or refill)"; `01-governing/requirements-from-dr-erica.md` row 1 — "Need different name for refill to avoid confusion from patient's perspectives"; QS R42 — "Separate services / - Bridge Refills"
- Q2 [OPEN] — —
  Source: none found.

## Row 40 — ECURA-150
- Q1 [PARTIAL] — The sources conflict. In a call, Dr. Perez asked for PCP plus at least two nearby urgent cares on referrals. Her later written answer says non-urgent eligibility exclusions must not automatically generate an urgent-care referral. Written outranks the call.
  Source: transcripts/2026-10-29 Discovery Call.txt L465 (call) — "by default there's always going to be like you need to see your primary care um but the other options will be like at least two urgent cares within the patient's um location."; QS R33 — "Nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral."
- Q2 [PARTIAL] — Use the patient's current device location, not the home address. The API/provider and the location-denied behaviour are not stated.
  Source: transcripts/2026-10-29 Discovery Call.txt L483 (call) — "So the the so where they currently are."

## Row 41 — ECURA-153
- Q1 [PARTIAL] — The client prototype says 1–3 minutes. The 3–5 minutes figure is from our design, not a client source.
  Source: `digests/prototypes.md` L85 — "Takes 1-3 minutes and is available 24 hours a day, 7 days a week."
- Q2 [PARTIAL] — Per the client, the account is created after the hard-stop questions pass, so "no account needed" applies only to the eligibility step. Exact copy is not given.
  Source: transcripts/2026-10-26-discovery-call.txt L335 (call) — "then they can sign sign in then create an account right and then from there once they create that account then they can continue with the questionnaire."
- Q3 [OPEN] — —
  Source: none found.

## Row 42 — ECURA-158
- Q1 [OPEN] — —
  Source: none found.
- Q2 [OPEN] — —
  Source: none found.

## Row 43 — ECURA-159
- Q1 [PARTIAL] — Each CIF has an Introduction section that could be the source. Who approves the text is not stated beyond the general rule that clinical logic changes need physician review.
  Source: CIF v7 L10 — "Each condition listed has a complete CIF in this document: Introduction | Questionnaire | Medication Information | End of Visit Summary"
- Q2 [OPEN] — —
  Source: none found. Note: QS R11 says not to label conditions without red flags as "Coming soon", which is not this question.

---
Totals: ANSWERED 13 / PARTIAL 53 / OPEN 46 (112 questions)
