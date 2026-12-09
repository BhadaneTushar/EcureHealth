# CIF v7.2 check of the Questions Sheet draft (2026-12-07). DRY RUN

Nothing was written to Jira or to any sheet. Jira was read only (GET and JQL search).

**Sources**
- **NV**: CIF v7.2 New Visit (`project-docs/client-documents/CIF_Library_v7.2_-_New_Visit_(clean).docx`). The line numbers (`NV L…`) refer to the plain-text extract `nv72.txt` (5,861 lines).
- **RV**: CIF v7.2 Returning Visit. The line numbers (`RV L…`) refer to `rv72.txt` (2,509 lines). RV lines 1–64 match NV except for the visit-type wording.
- **v7**: `project-docs/client-documents/02-specifications/Complete CIF v7 - Shared with Thinkitive (2026-12-01).md` (`v7 L…`).
- **Sheet**: `../client-sheet-2026-12-07.json` (Dr. Perez's answers).
- **Draft**: `jira-ops/` and `preview.md`. These were not edited.

**Proposed ops:** `jira-ops-v72/`. Each file is a complete replacement for the draft `jira-ops/<KEY>.json` of that key. It holds the draft ops, corrected, plus any new ops, and it applies against the current Jira text. Where the sheet and v7.2 disagree there are two variants: `KEY.sheet.json` follows the sheet and `KEY.doc.json` follows v7.2. Both variants include the v7.2 corrections that do not depend on the conflict.

The command `node ../apply-ac.cjs KEY jira-ops-v72/<file> --dry` was run from this folder's parent (the `2026-12-01-questions-triage` folder) for all 17 files. All 17 ran with 0 errors, and the logs are in `jira-ops-v72/dry-*.log`. The 10 `*.preview.json` files that were created were deleted.

Key general statement — NV L7: "All items in v7.2 are physician-approved. Changes from v7.1 appear as tracked changes."

---

## A) Conflicts (10)

### A1. No safe prescription left: hard stop or red flag (known conflict a)
- **Sheet (Clinical 5):** "Hard stops are for unapproved state, age less than 18 and certain gender related conditions. I also added hard stops for suicidal ideation questions and for motion sickness if patient is greater than 65 years of age, **or if there are no prescription to select because all of them are hidden due to patients' responses.**"
- **v7.2 NV L12:** "4. Treatment choice: … If no safe option remains, this is a Red Flag (primary care provider within 1 to 3 days): the patient can still submit and receives the generic referral message."
- **v7.2 NV L62:** "No safe option left | If every treatment option is hidden for a patient → Red Flag (primary care provider within 1 to 3 days). Physician label: no eligible treatment option."
- **v7.2 NV L37 (Q8):** "No safe option → Red Flag (primary care provider within 1 to 3 days); generic referral message. | Per condition (“no safe option” message)". This adds a small ambiguity: is a per-condition message also shown on the treatment step?
- **Affected draft stories:** ECURA-263 (the draft inserts "…is a hard stop"), ECURA-68 and ECURA-275 (the hard-stop list).
- **Affected other stories (C):** ECURA-259, ECURA-83, ECURA-398 and ECURA-485.
- **Ops:** `ECURA-263.sheet/.doc`, `ECURA-68.sheet/.doc`, `ECURA-275.sheet/.doc`.

### A2. Wording of the three generic referral messages (known conflict b)
| Level | Sheet (Pricing 3) | v7.2 NV L22–26 |
|---|---|---|
| Emergency room now | "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to the nearest emergency room now. If this is an emergency, call 911. Your payment has not been processed, and you owe nothing for this visit." | "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911." Urgent-care list hidden. |
| Urgent care today | "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to an urgent care clinic today for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit." | "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to an urgent care clinic today." + nearby urgent care |
| Primary care provider within 1 to 3 days | "Based on your responses, we are unable to treat your condition through Ecura Health. We recommend making an appointment with your primary care provider within 1 to 3 days for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit." | "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." + nearby primary care and urgent care |

- **Payment line.** v7.2 does not put the payment text inside the message. It adds it separately, at NV L18 (RED FLAG row): "…plus “Your payment has not been processed. You owe nothing for this visit.” and nearby care options." The sheet has the same sentence as one clause ("…has not been processed, and you owe nothing…").
- **Affected draft stories:** ECURA-276 (ER text) and ECURA-311 (all three texts). ECURA-89, ECURA-454 and ECURA-482 cite the messages by reference only and need no variant.
- **Ops:** `ECURA-276.sheet/.doc` and `ECURA-311.sheet/.doc`.

### A3. Redirect is gone in v7.2, but the draft keeps it (known conflict c)
- **v7 L125:** "Redirect: Start a different Ecura visit instead (for example, Cold Sores)."
- **v7.2:** "Redirect" appears 0 times in NV and 0 times in RV. The care levels are only "Emergency room now, then Urgent care today, then Primary care provider within 1 to 3 days" (NV L18, L59). The former Cold Sore Prevention redirect is now a HARD STOP whose message points to the Cold Sores visit (NV L884).
- **Draft lines that keep Redirect:**
  - ECURA-68 (draft line 1)
  - ECURA-77 (draft line)
  - ECURA-311 (draft line "…or Redirect (start a different Ecura visit instead, e.g. Cold Sores)")
- **Untouched Jira lines in the same stories that keep Redirect:**
  - ECURA-77: the user-story paragraph, the "per-answer outcomes follow CIF v7" line, and "The order is ER, then Urgent Care, then PCP, then Redirect"
  - ECURA-311: "…in the order ER, Urgent Care, PCP, Redirect"
  - ECURA-454: the same order line, plus the Needs Clarification about Redirect-only PDFs
- **Ops:** `ECURA-77.json`, `ECURA-454.json`, and the ECURA-68 and ECURA-311 variants (Redirect is removed in both variants, because the sheet also says "every red flag uses one of three generic messages").
- **Other stories (C):** ECURA-372 and ECURA-395.

### A4. Former STOP NOW / "I do not want treatment" rows
- **Sheet (Clinical 5):** "Ideally, these should be red flags and should continue visit and receive referral after submitting questionnaire."
- **v7.2 NV L58:** "Red Flag vs Hard Stop | … **Every former “STOP NOW” rule is a HARD STOP.**"
- **v7.2 NV L17:** HARD STOP "Used for: state not served, under 18, wrong sex for the condition, and condition-specific stops."
- **Row by row:** see B2. Three are still hard stops (Cold Sore Prevention, Male Pattern Baldness, Nausea and Vomiting). Period Delay is a red flag. Halitosis and Tick Bite have no stated outcome.
- **Affected draft story:** ECURA-275. The draft line "Answers that CIF v7 marked STOP NOW … are red flags …" follows the sheet.
- **Ops:** `ECURA-275.sheet/.doc`.

### A5. Scope of the hard-stop list
- **Sheet / draft:** "Hard stops … are used only for: unapproved state, age less than 18, certain gender-related conditions, suicidal-ideation questions, Motion Sickness when the patient is greater than 65 years of age, and no prescription left… **Every other clinical exclusion is a red flag**" (draft ECURA-68).
- **v7.2 differs in three ways:**
  1. No safe option is a red flag (A1).
  2. There are three more condition-specific hard stops (NV L884, L3148, L3805).
  3. The self-harm stop also fires in the Smoking Cessation returning check-in (RV L2120).

  The full list is in B1.
- **Affected stories:** ECURA-68 and ECURA-275. **Ops:** the `.doc` variants.

### A6. Motion Sickness age: "greater than 65" or "65 or older"
- **Sheet:** "motion sickness if patient is greater than 65 years of age". The draft ECURA-74, ECURA-140, ECURA-68 and ECURA-275 say "greater than 65 years of age".
- **v7.2 NV L3486:** "HARD STOP (Age 65 or older, checked when the patient selects Motion Sickness, from the date of birth on file): visit ends, no charge. Shown immediately: “For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged.”"
- **v7 (for comparison), L2350:** age 65 or older → Yellow Flag, "NEW — needs physician approval".
- **Ops:** `ECURA-74.sheet/.doc` and `ECURA-140.sheet/.doc`. The ECURA-68 and ECURA-275 `.doc` variants use "65 or older".

### A7. Pregnancy "or OB/midwife": draft against both sources
- **Draft and Jira:** ECURA-454 (draft line "…for pregnancy "or OB/midwife""), ECURA-311 and ECURA-77 (untouched line "with "or OB/midwife" added to the warning text").
- **Sheet:** "every red flag uses one of three generic messages."
- **v7.2 NV L22:** "Generic referral message (same wording for every condition)". "OB/midwife" now appears only in medication information and Personalized Notes (NV L1323, L2690).
- The pregnancy care levels are unchanged: PCP 1–3 days. The exceptions at Urgent care today are Genital Herpes Outbreak (L1976), Menstrual Cramps (L3336), Shingles (L4842), Tick Bite (L5143) and UTI (L5383).
- **Ops:** `ECURA-77.json`, `ECURA-454.json` and both ECURA-311 variants.
- **Other stories (C):** ECURA-263 line "PCP (OB/midwife)", ECURA-383 and ECURA-395.

### A8. Nearby-care list on the referral screen
- **Draft ECURA-311 (Questions Sheet R33):** "For a PCP-level referral, the page tells the patient to make an appointment with their primary care provider within 1 to 3 days and lists no urgent cares; non-urgent exclusions never generate an urgent-care referral or list."
- **v7.2 NV L24–26:**
  - Emergency room now: "Urgent-care list hidden"
  - Urgent care today: "+ nearby urgent care"
  - Primary care provider within 1 to 3 days: "+ nearby primary care and urgent care"
- **Ops:** `ECURA-311.sheet` keeps R33. `ECURA-311.doc` follows v7.2 and adds a Needs Clarification about the source of the primary care list.

### A9. Physician-note box and hint text: v7.2 is silent
- **Sheet (Clinical 7):** "Guidance text only for physicican note. Hint text may appear in a few places…" The draft ECURA-275 hint lines follow this answer.
- **v7.2:** the standard intake Q1–Q10 (NV L30–39) has no "Is there anything else your physician should know?" question. The text "physician should know" appears 0 times in either document, and "hint" appears 0 times.
- **The hint topics' answers lead to red flags.** In v7.2, "I don't know" on kidney stage is a red flag (NV L61: "Any other answer → Red Flag"; for example L773 "stage unknown: dose adjustment would be needed"). An unknown A1c is also a red flag (UTI, L5377: "Hemoglobin A1c greater than 10%, or unknown → … Primary care provider within 1 to 3 days"). So the sheet's hints "choose I don't know" send patients to a referral.
- **Affected story:** ECURA-275 (draft hint ops kept from the sheet, no variant). Confirm with Dr. Perez that the note box still exists.

### A10. Outcome types: Green flag and Allergy flag
- **Draft ECURA-68 and Jira ECURA-77:** "Hard stop, Red flag, Yellow flag, Green flag and Allergy flag".
- **v7.2 NV L16–21 "Rule types":** HARD STOP, RED FLAG, YELLOW FLAG, HIDES / GREYS, Information only. NV L35: allergies "GREYS matching options (“Allergy on file”)".
- **Ops:** the `ECURA-68.doc` and `ECURA-77.json` files rewrite the list and add a Needs Clarification ("confirm both are dropped").
- **Other stories (C):** ECURA-372 and ECURA-485.

---

## B) v7.2 items resolved, with proposed AC text

### B1. Exact hard-stop list (every HARD STOP row)
| # | Condition / scope | Question (v7.2) | Trigger | Patient message | Line |
|---|---|---|---|---|---|
| 1 | All | Q1. What state are you currently in? | condition not offered in that state | "Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in [state]. Please contact your primary care provider or visit an urgent care clinic." | NV L30 |
| 2 | All | Q2. What is your date of birth? | under 18 | "Age requirement not met. Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment." | NV L31 |
| 3 | 11 one-sex conditions (B8) | Q3. What was your biological sex assigned at birth? | sex does not fit | "Service not applicable. This visit is intended for [condition] symptoms in patients assigned [sex] at birth. Please seek in-person evaluation for appropriate care." | NV L32 |
| 4 | All (engine) | any self-harm question | any "Yes" | "If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged." | NV L63 |
| 5 | Flight Anxiety | Q13. In the past 2 weeks, have you had thoughts that you would be better off dead or of hurting yourself? (follow-up to anxiety/panic history) | "Yes" | as #4 | NV L1884 / RV L754 |
| 6 | Performance Anxiety | Q10. (same question) | "Yes" | as #4 | NV L3644 / RV L1561 |
| 7 | Smoking Cessation (Returning Visit check-in only) | Q1. Since starting [drug], have you had changes in mood or sleep, or thoughts of harming yourself? | "Thoughts of harming myself" | "Please stop taking this medication. If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged." | RV L2120 |
| 8 | Motion Sickness | System, at condition selection from the DOB on file | age 65 or older | "For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged." | NV L3486, L3489 / RV L1479 |
| 9 | Cold Sore Prevention | Q5. Preventive treatment does not treat a current outbreak. Are you still seeking preventive therapy at this time? (shown when there is an active cold sore) | "No, I would like treatment for my current cold sore" | "You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sores visit for appropriate care." | NV L884 / RV L363 |
| 10 | Male Pattern Baldness | Q19. If you are trying to conceive, the treatment here may affect sperm count and fertility. Do you want to proceed? | "No" ("Yes" → YELLOW) | "Based on your response, treatment on this platform is not appropriate for you. Please follow up with an in-person provider." | NV L3148 / RV L1320 |
| 11 | Nausea and Vomiting | Q10. Ondansetron can interact with these medications and rarely cause serotonin syndrome… Do you understand this risk and want to proceed? | "No" ("Yes" → YELLOW) | "Based on your response, we are unable to safely treat you on this platform. Please follow up with an in-person provider." | NV L3805 / RV L1646 |

How a hard stop behaves (NV L17): "The visit ends; Continue is disabled; the message appears in place with a “Return to conditions” button; no charge."

**Proposed AC** (`ECURA-68.doc`, `ECURA-275.doc`): "Hard stops end the visit immediately on that screen, with no charge, and are used for: state not served; under 18; wrong sex at birth for the condition; any "Yes" to a self-harm question (Flight Anxiety, Performance Anxiety, and the Smoking Cessation returning check-in); Motion Sickness at age 65 or older; and the condition-specific stops in the CIF (Cold Sore Prevention: wants treatment for a current cold sore; Male Pattern Baldness: trying to conceive and does not want to proceed; Nausea and Vomiting: does not accept the ondansetron serotonin-syndrome risk). Every former "STOP NOW" rule is a hard stop. Every other clinical exclusion, including no safe treatment option left, is a red flag shown after Submit. [Confirmed — CIF v7.2]"

### B2. Care level for each former STOP NOW / "I do not want treatment" row
| Condition | v7 | v7.2 |
|---|---|---|
| Cold Sore Prevention | v7 L651 "b→ HARD STOP" (redirect to Cold Sores) | **HARD STOP**, NV L884 (B1 #9) |
| Male Pattern Baldness | v7 L2164 "b→ HARD STOP" | **HARD STOP**, NV L3148 (B1 #10) |
| Nausea and Vomiting | v7 L2629 "If b→ HARD STOP … END VISIT" | **HARD STOP**, NV L3805 (B1 #11) |
| Period Delay | v7 L2550 "If a or b → Red Flag … OOS — redirect" | **RED FLAG → Primary care provider within 1 to 3 days**, NV L3720: "Q1. Are you currently using any of these birth control methods? … RED FLAG (Currently using birth control (any answer except “None”)) → referral at submit: Primary care provider within 1 to 3 days". (NV L3721, the Q2 row, is empty in the extract: likely a deleted tracked-change row.) |
| Halitosis | v7 L1590 "If b → Hard stop. (return to main page)" | The row was removed from the condition (NV L2267–2331). NV L37 (Q8 Notes): "Single-treatment conditions show “Proceed / I do not want treatment”". No outcome is stated. **Open** |
| Tick Bite Prophylaxis | v7 L3517 "If b-> HARD STOP end visit." | Same as Halitosis (single option, Doxycycline 100 mg, NV L5146). **Open** |

**Proposed AC** (`ECURA-275.doc`): "Answers that CIF v7 marked STOP NOW stay hard stops in CIF v7.2 ("Every former STOP NOW rule is a HARD STOP"): Cold Sore Prevention …, Male Pattern Baldness … and Nausea and Vomiting …. Period Delay (currently using birth control) is a red flag, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2]". Followed by: "[Needs Clarification — Halitosis and Tick Bite Prophylaxis … "I do not want treatment" … gives no outcome for declining. Confirm: hard stop, or end the visit without a referral?]"

### B3. Redirect does not survive
Redirect appears 0 times in either v7.2 document, which has three care levels only (NV L18, L59). See A3 for the ops.

**Proposed AC** (`ECURA-77.json`): "Each red-flag rule has one care level, set in the CIF Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days. There is no Redirect level. … [Confirmed — CIF v7.2 "Referral screen by care level"]"

### B4. Exact hint texts: NOT resolved by v7.2
v7.2 contains no hint or helper text, and no photo-instruction text: "photo" appears only in the flow rows (NV L14, L39, L57). The only explanations sit inside the question wording itself:
- the UTI A1c question, NV L5377: "(This is a blood test that shows your average blood sugar over the past 3 months.)"
- the Yeast Infection A1c question, NV L5648: "(This blood test shows your average blood sugar over the past 3 months.)"

The kidney-stage options are "Stage 1 or 2 / Stage 3 / Stage 4, Stage 5, or dialysis / I don’t know" (NV L61). The final hint strings are still needed from Dr. Perez. The draft ECURA-275 hint lines are kept as the sheet gave them. See A9.

### B5. The former "NEW — needs physician approval" rows
NV L7 says: "All items in v7.2 are physician-approved." The string "NEW" appears 0 times in either document.
- **Medication information:** NV has 252 "Medication information" blocks, matching the draft ECURA-251 "all 252 options".
- **Cross-visit rules:** NV has 41 "System:" cross-visit lines. Example, NV L81: "YELLOW (Angular cheilitis visit at Ecura in the past 3 months)". This matches the draft ECURA-275 "prior visit … past 3 months gives a Yellow Flag".

**Proposed AC:** keep the draft ECURA-251, ECURA-449 and ECURA-275 "System" lines unchanged (no new op); they are consistent with v7.2. The pain rows are covered in B11.

### B6. Referral levels for every red flag
Every RED FLAG rule in v7.2 names its care level in the Rule column, and none is left without a level:
- NV: 378 rules (14 Emergency room now, 136 Urgent care today, 228 Primary care provider within 1 to 3 days)
- RV: 408 rules (18 / 148 / 242)

Precedence, NV L18: "for the most urgent care level among all Red Flags triggered (Emergency room now, then Urgent care today, then Primary care provider within 1 to 3 days)".

**Proposed AC** (both ECURA-311 variants): "Every red flag in CIF v7.2 carries its care level in the Rule column (New Visit: 378 red-flag rules: 14 Emergency room now, 136 Urgent care today, 228 Primary care provider within 1 to 3 days; Returning Visit: 408), and the care level is taken from there. [Confirmed — CIF v7.2]". This replaces the "117 red-flag rows … 6 Nov" line and the "short list for Dr. Perez" line, which is removed.

The precedence line goes in ECURA-77, ECURA-311 and ECURA-454: "When several red flags are triggered, only the most urgent care level is shown, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days. [Confirmed — CIF v7.2]"

### B7. Motion Sickness age rule
The stop applies at age 65 or older. It is checked when the patient selects Motion Sickness, using the date of birth on file, and it ends the visit at once with its own message (NV L3486; quoted in A6).

**Proposed AC** (`ECURA-74.doc`, `ECURA-140.doc`): "The age hard stop is under 18 for every condition. Motion Sickness also hard-stops a patient aged 65 or older, checked from the date of birth when the patient selects Motion Sickness, with the message: "For your safety, …" [Confirmed — CIF v7.2]"

### B8. Gender-related hard stops
Each of these conditions has the row "Patients assigned … at birth only (others stop at the sex question)":
- **Female only:** Bacterial Vaginosis (NV L334), Birth Control (L510), Emergency Contraception (L1284), Menstrual Cramps (L3335), Period Delay (L3732), UTI (L5382), Vaginal Dryness (L5555) and Yeast Infection (L5651).
- **Male only:** Erectile Dysfunction (L1364), Male Pattern Baldness (L3150) and Premature Ejaculation (L3994).

ECURA-74 and ECURA-140 currently list only UTI, yeast infection, bacterial vaginosis and erectile dysfunction.

**Proposed AC:**
- `ECURA-74`, both variants: "The sex hard stop … applies to Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection (female only) and Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation (male only). [Confirmed — CIF v7.2]"
- `ECURA-140`, both variants: the same list, plus the message from B1 #3.

### B9. The self-harm message
This is B1 #4–#7, using the engine-standard text at NV L63.

**Proposed AC** (`ECURA-482.json`, replacing "A positive screen has referral urgency PCP, with 988 …"): "Thoughts of self-harm are asked as a separate question: any "Yes" is a hard stop, shown immediately: "If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged." [Confirmed — CIF v7.2]"

### B10. Mood screens (PHQ-2 / GAD-2)
- NV L56: "PHQ-2 / GAD-2 where listed; score 3 or more → Red Flag; scores shown to the physician."
- Every rule row is at the same level. 7 rows read "RED FLAG (PHQ-2 score 3 or higher (positive depression screen)) → referral at submit: Primary care provider within 1 to 3 days", and the 3 GAD-2 rows are the same.

**Proposed AC** (`ECURA-482.json`): "A total of 3 or more on either screen is a Red Flag with the care level Primary care provider within 1 to 3 days: the patient finishes the questionnaire and at Submit sees the generic referral message; there is no anxiety- or depression-specific message. The scores are shown to the physician. [Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]"

### B11. Pain rule
- NV L55: "0–10 scale wherever pain is asked: 9–10 Red Flag where pain is a warning sign; 7–8 Yellow Flag. Exceptions: Shingles and Gout Attack (information only, no flag)."
- Canker Sores (L678) and Cold Sores (L768) still use "YELLOW (Pain rated 9–10 out of 10)".
- The draft said "information only for gout" and left out Shingles.

**Proposed AC** (both ECURA-275 variants): "What the pain score does: on the 0–10 scale, 9–10 is a Red Flag where pain is a warning sign and 7–8 is a Yellow Flag; Shingles and Gout Attack are information only (no flag). A condition can set its own rule (Canker Sores and Cold Sores: 9–10 is a Yellow Flag). Pain that points to a different diagnosis is still a red flag without a rating. All pain rows are physician-approved in CIF v7.2. [Confirmed — CIF v7.2]"

### B12. State hard-stop message (changed since v7)
The v7 message (L171) was "Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}…". The v7.2 message is at NV L30 (B1 #1). ECURA-74 still quotes the v7 text.

**Proposed AC** (both ECURA-74 variants): "The state message is "Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in [state]. Please contact your primary care provider or visit an urgent care clinic.", with [state] replaced by the visitor's state. [Confirmed — CIF v7.2]"

### B13. Hard-stop screen behaviour
- NV L17: "Continue is disabled; the message appears in place with a “Return to conditions” button; no charge."
- ECURA-140 says "Return to Condition".

**Proposed AC** (both ECURA-140 variants): "On a hard stop, Continue is disabled, the message appears in place on that screen with a "Return to conditions" button, and no charge is made; there is no "Change my answer" option. [Confirmed — CIF v7.2]"

**Not affected by v7.2.** The following draft lines are about bridge refills (HTN/HLD/hypothyroidism), pricing, email or legal topics that v7.2 does not cover, so they were not changed: ECURA-32, 47, 132, 153, 167, 168, 226, 278, 285, 305, 320, 321, 380, 387, 400, 460 and 473.
- **ECURA-89:** consistent with NV L59.
- **ECURA-302 (eyelash photo required):** not stated in v7.2, which has no per-condition photo list (NV L57: "photos where the condition requires them").
- **ECURA-268 / 226 (prior-authorization reminder and checkbox):** not in v7.2. The NV L38 Q9 consent list has six checkboxes and none of them is about prior authorization. A reminder is not a checkbox, so there is no contradiction, but confirm the placement.

---

## C) Other stories affected by v7.2 changes (15 outside the 32, plus 1 untouched line in ECURA-263)

No ops have been drafted for these stories. Each is listed with its current Jira line and the v7.2 line.

| Key | Current AC line (Jira) | v7.2 line |
|---|---|---|
| ECURA-398 [Backlog] | "When every option for the condition is unsafe, the case does not reach the Provider: the finding is a hard stop at intake." | NV L62: "If every treatment option is hidden for a patient → Red Flag (primary care provider within 1 to 3 days)." (depends on A1) |
| ECURA-259 [Ready to Work] | "When no safe option is left, the patient sees a message and cannot submit the visit (EPIC-MED-US-008)." Also "an option that worked for me before shown first". | NV L12 (Red Flag, can submit). NV L64 adds a new "Continue your current medicine" rule for refill conditions: "that option is shown first, labeled “Continue your current medicine” (information only). If they take it for a different condition, it is hidden" |
| ECURA-83 [Ready to QA] | "When the patient's answers leave no safe option for the condition, the patient sees a message and cannot submit the visit." | NV L12 / L62 (depends on A1) |
| ECURA-485 [Backlog] | "…raises an Allergy Flag, a flag type separate from hard stop, red, yellow and green." / "…the patient continues to payment unless the allergy leaves no safe medication option" | NV L16–21 rule types (no Allergy Flag); L35 "GREYS matching options (“Allergy on file”)"; L62 (A1, A10) |
| ECURA-372 [Backlog] | "Each red-flag answer shows the rule that triggered it and its urgency (ER, Urgent Care, PCP or Redirect)." | NV L18 / L59: three levels, no Redirect; "All Red Flags triggered, with their labels, are recorded for the physician" |
| ECURA-395 [Backlog] | "…a PCP referral for pregnancy shows "PCP (or OB/midwife)"." / "A Redirect is not a referral: it is recorded as the outcome "Redirected to [condition]"…" | NV L22 (same wording for every condition); no Redirect; Cold Sore Prevention is now a HARD STOP (NV L884) |
| ECURA-383 [Backlog] | "For a pregnancy referral the Provider chooses PCP and the message adds "or OB/midwife"." | NV L22. This story covers physician referrals at review; v7.2 covers red flags at Submit, so check whether the same generic rule applies. |
| ECURA-150 [Ready to QA] | "When a hard stop ends the visit, a referral page appears on screen at that moment." / urgent-care list on the hard-stop page | NV L17: "the message appears in place with a “Return to conditions” button"; the hard-stop messages carry no nearby-care list (NV L30–32, L63) |
| ECURA-470 [Backlog] | "The look-back period is configurable per condition…" / "[Needs Clarification — no document states a default look-back period]" / "AC-…004.4 — Not a Refill" | NV L46: "Returning window \| Episodic conditions: an Ecura visit for the same condition in the past 12 months. Refill conditions: an active Ecura prescription for the condition, or one that ended within the past 3 months. One-time events: always a New Visit for each new event; profile pre-filled." NV L47 adds a refill check-in (see the note below). |
| ECURA-294 [Ready to Work] | "…with a prior visit for the same condition within the configured look-back period…" | NV L45–46 (as above); the RV document now covers all 52 conditions |
| ECURA-44 [Done] | "A new condition's hard stops (state, age, sex) and its red, yellow and green flags … only a new kind of logic would need a release." | NV L17 "condition-specific stops"; the new self-harm, Motion Sickness 65+ and condition hard stops (B1). Same issue in ECURA-74 "Only a new kind of hard-stop logic beyond state, age and sex needs a release" (preview §4). |
| ECURA-422 [Backlog] | "[Needs Clarification — is the 988 self-harm stop also recorded and flagged?]" | NV L63: the self-harm answer is a HARD STOP ("We are not able to continue this visit. You have not been charged."). By this story's own rule, "a condition hard stop in intake creates no visit and keeps only an audit entry". |
| ECURA-250 [Ready to Work] | "The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose"." | NV L37: "My clinician will choose / I’d like to choose from recommended options"; "Single-treatment conditions show “Proceed / I do not want treatment”" (no hint) |
| ECURA-56 [Ready to Work] | "[Needs Clarification — the CIF v7 recurrence rows are pending physician approval]" | NV L7 (all approved). Rows: NV L336 "RED FLAG (3rd BV visit at Ecura in 12 months (recurrent BV)) → referral at submit: Urgent care today"; L778 cold sores 3rd visit → YELLOW; L2154 gout 2+ flares → YELLOW |
| ECURA-293 [Ready to Work] | same Needs Clarification as ECURA-56 | same as ECURA-56 |
| ECURA-263 (in the 32, line not in the draft) | "The recommended level of care is the condition's CIF v7 value (e.g. Birth Control: PCP (OB/midwife)); PCP where the CIF sets none." | NV L62: always Primary care provider within 1 to 3 days. This is covered in `ECURA-263.doc`. |

**Checked and consistent (no change):**
- ECURA-268: the six consent checkboxes match NV L38 Q9: "answers accurate; not for emergencies; treatment is for the person in this chart (18+); reviewed medication information; clinician may adjust treatment; may receive follow-up questions".
- ECURA-275 line "Returning patients get the v7 Returning Visit questionnaire … within 12 months for episodic conditions, and within 3 months after the last prescription ends for refills" matches NV L46. Only the source label (v7) is out of date.
- ECURA-141 and ECURA-253 (returning DOB, sex and allergies confirm-and-update) match NV L31–35 and L51–53.
- ECURA-259 (possibly pregnant follow-up) matches NV L34.

**New in v7.2 with no Jira story (gaps):**
1. **Refill check-in for returning refill conditions** (NV L47): "“How well is [drug] working?” (not well → Yellow Flag), “Are you using it as directed?” (missing doses or stopped → Yellow Flag), and a condition-specific side-effect checklist (each item is a Yellow Flag or a Red Flag). Skipped where the condition already asks “How did [drug] work?”." The closest story is ECURA-470.
2. **"Continue your current medicine"** (NV L64): see ECURA-259 above.
3. **Dose-adjustment rule and kidney-stage follow-up** (NV L60–61): "An answer that would require a dose adjustment is a Red Flag, or hides the affected options…". Kidney stage: "Stage 1 or 2 → continue … Any other answer → Red Flag". JQL found no CIF-engine story for this; ECURA-321 covers bridge refills only.
4. **Condition types** (Episodic / Refill / One-time) on every condition ("Condition type: …", e.g. NV L3466). These drive the returning window.
