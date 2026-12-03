# Section 4 batch — CIF v7 GDoc sync (2026-12-01)

Exact content to be written. Nothing below is written until approved.

## A. AC changes on existing Jira stories

### ECURA-275
- **insertAfter** — paragraph starting “The patient cannot continue past a required question without answering…”:
  > Whenever a patient reports pain on any question, "How would you rate your pain?" appears directly below it as a row of 11 buttons from 0 (no pain) to 10 (worst pain imaginable). [Confirmed — CIF v7 Adaptive Interview Engine]
  > What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. [Needs Clarification — the per-condition pain rows are marked "NEW — needs physician approval" in CIF v7 (20 of 20)]
  > For each past treatment selected, the patient is asked "How did [treatment] work for you?": It cleared my symptoms / It helped partly / No change / It caused side effects. The answers drive the ordering and greying of options (EPIC-MED-US-005). [Confirmed — CIF v7 Adaptive Interview Engine]
  > When a medical condition the patient listed matches a condition this CIF checks for, and the patient did not select it on the CIF checklist, the patient is asked "You listed [condition]. Is this correct?". Yes → the checklist answer is treated as selected and its rule applies; No → no change. If the confirmed answer opens a follow-up on an earlier page, Continue takes the patient back there with the note "Based on the medical history you entered, we need one more answer here." [Confirmed — CIF v7 Adaptive Interview Engine]
  > Questions marked "System" in the CIF are answered automatically from the patient's Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). [Needs Clarification — 32 of the 36 cross-visit rules in CIF v7 are marked "NEW — needs physician approval"; the other 4 automate an existing rule]
- **replace** — paragraph starting “CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive In…”:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (medical conditions, past treatments, note to physician, pain rating, consistency checks); each CIF's "System — … (cross-visit)" rows

### ECURA-253
- **insertAfter** — paragraph starting “The patient can confirm the saved lists or change them…”:
  > At the top of the allergy step a returning patient sees: "Your profile lists these allergies: [list]. Is this still accurate?" with "Yes" or "I need to update my allergies"; the second opens the list for editing. [Confirmed — CIF v7 Adaptive Interview Engine]
  > At the top of the medication step a returning patient sees: "Your profile lists these medications: [list]. Is this still accurate?" with "Yes" or "I need to update my medications". [Confirmed — CIF v7 Adaptive Interview Engine]
  > At the top of the medical history section a returning patient sees: "Your profile lists these medical conditions: [list]. Is this still accurate?" and can remove or add conditions; "No medical conditions" is pre-selected if the profile has none. [Confirmed — CIF v7 Adaptive Interview Engine]
  > When a medication on the confirmed list matches an interaction keyword in the CIF (WARFARIN, QT, POTASSIUM, ESTROGEN, NSAID, SEDATION), the patient is asked "You listed [drug]. Are you currently taking it?". Yes → the matching rule applies; "No, I've stopped it" → the drug is removed from the active list for this visit. [Confirmed — CIF v7 Adaptive Interview Engine]
  > Updates to allergies, medications and medical conditions are saved to the profile after submission. [Confirmed — CIF v7 Adaptive Interview Engine]
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (allergies, medications and medical history on file; interacting medication confirmation)

### ECURA-141
- **insertAfter** — paragraph starting “Age eligibility (18+) is calculated from the stored date of birth…”:
  > A returning patient with a verified date of birth sees it displayed as "Date of birth on file: [date]" and cannot change it in the visit; the sex used for CIF rules comes from the verified profile and the question is skipped. Corrections are made only through Ecura support with ID verification. [Confirmed — CIF v7 Adaptive Interview Engine]
- **insertAfter** — paragraph starting “A new visit started from the portal does not ask again for information…”:
  > In conditions that use height or weight, a returning patient sees "Height on file: [x]" with an "Update height" link (saved to the profile, no support request) and "We have your weight as [y] lb from [date]. Is this still accurate?" (Yes / I need to update my weight). A weight older than 6 months is not shown and must be entered again; BMI and weight rules re-run on the confirmed weight. [Confirmed — CIF v7 Adaptive Interview Engine]
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (returning-patient date of birth, sex, height and weight)

### ECURA-302
- **summary** →  As a Patient, I should be able to upload photos of my condition once my questionnaire is accepted, so that the Physician can assess it visually.
- **replace** — paragraph starting “[Needs Clarification — the CIF Library routes to photo upload inside t…”:
  > Photos are requested only after the questionnaire is accepted (after "Analyze questionnaire for acceptance or rejection"), before identity verification, pharmacy and payment. [Confirmed — CIF v7 Adaptive Interview Engine]
- **insertAfter** — paragraph starting “The patient cannot continue until all required photos are uploaded.…”:
  > Each uploaded photo is checked automatically; if it is too dark, blurry, or does not show skin or the requested area, the patient is asked to retake it. [Confirmed — CIF v7 Adaptive Interview Engine]
  > The patient cannot continue until an acceptable photo is uploaded or they confirm they cannot take a better one; that confirmation gives the visit a Yellow Flag. [Confirmed — CIF v7 Adaptive Interview Engine]
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (photo step and photo quality check)

### ECURA-268
- **insertAfter** — paragraph starting “Under "Please confirm before submitting" the patient must tick all of…”:
  > The required statements also include: "I understand my physician may send me follow-up questions through my patient portal, and that my visit will be paused until I respond." [Confirmed — CIF v7 Adaptive Interview Engine]
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (added confirmation statement)

### ECURA-449
- **insertAfter** — paragraph starting “[Needs Clarification — which medication details the confirmation shows…”:
  > The End of Visit Summary includes the condition's "Personalized Notes" from the CIF, each shown only when its condition applies (for example "Take your dentures out at night and clean them daily…" only when the patient answered No to taking dentures out at night). [Confirmed — CIF v7, End of Visit Summary of each CIF]
  > [Needs Clarification — many Personalized Notes depend on rows marked "NEW — needs physician approval" in CIF v7; show only notes whose rule is approved?]
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), End of Visit Summary — Personalized Notes (45 conditions)

### ECURA-372
- **replace** — paragraph starting “Each red-flag answer shows the rule that triggered it and its urgency …”:
  > Each red-flag answer shows the rule that triggered it and its urgency (ER, Urgent Care, PCP or Redirect). [Confirmed — CIF v7 Legend "Referral Urgency"]
- **insertAfter** — paragraph starting “Every flag on the visit is shown; none is hidden.…”:
  > Allergy Flags are shown in their own Allergy Review section (EPIC-CASE-US-012) and anxiety/depression screening scores in their own panel (EPIC-CASE-US-013).
- **append to Source documents**:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Legend (Referral Urgency, Allergy Flag)

## B. New Jira stories (type Story, status Backlog, priority Medium, no sprint/assignee/label)

### EPIC-CASE-US-012 — epic ECURA-14 (Provider Portal / Red Flag Alerts / Allergy review)
**Summary:** As a Provider, I should be able to see the patient's reported medication allergies in a dedicated Allergy Review section, with the treatment options each one affects, so that I can confirm the safe choices quickly.

**AC-EPIC-CASE-US-012.1 — Allergy Flag**
- An answer reporting an allergy or possible allergy to a medication, ingredient or related drug class raises an Allergy Flag, a flag type separate from hard stop, red, yellow and green. [Confirmed — CIF v7 Legend]
- An Allergy Flag does not stop the visit; the patient continues to payment unless the allergy leaves no safe medication option (EPIC-MED-US-008). [Confirmed — CIF v7 Legend]
- The patient never sees the Allergy Flag.

**AC-EPIC-CASE-US-012.2 — Allergy Review section**
- Allergy Flags are shown in a dedicated Allergy Review section of the case, in dark purple text on a light purple highlight. [Confirmed — CIF v7 Legend]
- Each entry shows the medication or drug class the patient reported and the treatment options it affects. [Confirmed — CIF v7 Legend]
- A case with no reported allergies shows the section with "No known drug allergies".
- [Needs Clarification — the 2026-11-03 design has no Allergy Review section; CIF v7 tallies hard stops, red and yellow flags separately — are Allergy Flags tallied too?]

**Source documents**
- CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Legend "Allergy Flag"

### EPIC-INTAKE-US-022 — epic ECURA-274 (Patient Portal / Dynamic Questionnaire / Anxiety and depression screen)
**Summary:** As a Patient, I should be able to answer a short anxiety or depression screen when I report a history of either, so that the Physician knows whether online treatment is safe for me.

**AC-EPIC-INTAKE-US-022.1 — When the screen is asked**
- The GAD-2 anxiety screen appears directly below a CIF question about a history of anxiety or panic disorder when the patient selects it. [Confirmed — CIF v7 Adaptive Interview Engine]
- The PHQ-2 depression screen appears directly below a CIF question about depression (history, treatment or antidepressant use) when the answer is yes. If both are selected, both screens are asked. [Confirmed — CIF v7 Adaptive Interview Engine]

**AC-EPIC-INTAKE-US-022.2 — Questions and scoring**
- GAD-2 asks about the last 2 weeks: feeling nervous, anxious, or on edge; not being able to stop or control worrying. PHQ-2 asks about the last 2 weeks: little interest or pleasure in doing things; feeling down, depressed, or hopeless. [Confirmed — CIF v7 Adaptive Interview Engine]
- Each question is scored 0 (not at all) to 3 (nearly every day); the system adds the two answers into a total of 0–6. [Confirmed — CIF v7 Adaptive Interview Engine]
- [Needs Clarification — the labels for scores 1 and 2 are not given in CIF v7 (the standard tool uses "Several days" and "More than half the days")]

**AC-EPIC-INTAKE-US-022.3 — Outcome**
- A total of 3 or more on either screen is a Red Flag: the visit is rejected with the anxiety or depression message and the 988 line. [Confirmed — CIF v7 Adaptive Interview Engine]
- A total below 3 continues the visit; the CIF's own anxiety or depression rules (for example "well controlled?" or a Yellow Flag) still apply. [Confirmed — CIF v7 Adaptive Interview Engine]
- The patient never sees the score or whether it was positive.
- [Needs Clarification — the wording of the anxiety and depression rejection messages, and the referral urgency for a positive screen, are not in CIF v7]

**Source documents**
- CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (GAD-2, PHQ-2); used in Flight Anxiety, Performance Anxiety, Smoking Cessation, Rosacea, Nausea/Vomiting, Excessive Sweating, Male Pattern Baldness

### EPIC-CASE-US-013 — epic ECURA-14 (Provider Portal / Complete Patient View / Screening scores)
**Summary:** As a Provider, I should be able to see each anxiety or depression screening score on the case, so that I can judge the patient's mental-health risk at a glance.

**AC-EPIC-CASE-US-013.1 — Scores on the case**
- For every GAD-2 or PHQ-2 screen asked, the case shows the tool name, the total out of 6, positive (3 or more) or negative, and each question with the patient's answer and points. [Confirmed — CIF v7 Adaptive Interview Engine]
- Scores are shown for every outcome, including rejected visits. [Confirmed — CIF v7 Adaptive Interview Engine]
- A visit where no screen was asked shows no screening panel.

**AC-EPIC-CASE-US-013.2 — Storage and privacy**
- The scores are saved in the visit record and the interview path. [Confirmed — CIF v7 Adaptive Interview Engine]
- Scores are never shown to the patient. [Confirmed — CIF v7 Adaptive Interview Engine]

**Source documents**
- CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine ("Screening scores shown to the physician")

## C. New scenario rows (inserted below the anchor; K/L/M left empty)

| ID | Workbook / tab | Below | MS | Scenario | Expected |
|---|---|---|---|---|---|
| TS-INTAKE-165 | Patient / 04 Condition & Assessment | TS-INTAKE-164 | M1 | Reporting pain shows the 0–10 pain rating directly below the question, and the score follows the condition's CIF rule | 11 buttons 0–10 appear directly below the question and an answer is required; 0–6 continues, 7–8 gives a Yellow Flag, 9–10 rejects (Urgent Care). Per-condition thresholds are pending physician approval (ECURA-275). |
| TS-INTAKE-166 | Patient / 04 Condition & Assessment | TS-INTAKE-165 | M1 | "How did [treatment] work for you?" is asked once for each past treatment selected | One follow-up per selected treatment with the four CIF answers; clotrimazole is listed last; hydrocortisone is greyed out with "Caused side effects before". |
| TS-INTAKE-167 | Patient / 04 Condition & Assessment | TS-INTAKE-166 | M1 | A listed medical condition that matches an unselected CIF checklist item asks "You listed [condition]. Is this correct?" | The question names the condition; Yes treats Diabetes as selected (steroid options hidden) and returns to the earlier page with "Based on the medical history you entered, we need one more answer here." where a follow-up is needed; No changes nothing. |
| TS-INTAKE-168 | Patient / 04 Condition & Assessment | TS-INTAKE-167 | M1 | A "System" cross-visit rule is answered from the patient's record without a question | No question is shown for the prior visit; the visit gets a Yellow Flag; the End of Visit Summary suggests checking for diabetes, low iron or low B vitamins. Rule pending physician approval (ECURA-275). |
| TS-INTAKE-169 | Patient / 04 Condition & Assessment | TS-INTAKE-168 | M1 | Selecting anxiety or depression history shows the GAD-2 or PHQ-2 directly below; both are asked when both are selected | GAD-2 (2 questions, last 2 weeks, 0–3 each) appears below the anxiety question; PHQ-2 appears below the depression question; both disappear when the answers are cleared. |
| TS-INTAKE-170 | Patient / 04 Condition & Assessment | TS-INTAKE-169 | M1 | Screen total of 3 or more rejects with the 988 line; 2 or less continues; the patient never sees the score | Total 2 → visit continues; total 3 or 6 → rejected with the anxiety (or depression) message and the 988 line; no score or positive/negative label is shown to the patient at any point. |
| TS-FUL-091 | Patient / 04 Condition & Assessment | TS-FUL-030 | M1 | The photo step comes only after the questionnaire is accepted, before ID, pharmacy and payment; a rejected patient is never asked for photos | Accepted: questionnaire → photos → identity → pharmacy → payment. Rejected: the referral shows and the photo step never appears. |
| TS-FUL-092 | Patient / 04 Condition & Assessment | TS-FUL-091 | M1 | A dark, blurry or off-target photo is rejected with a retake request; confirming no better photo is possible continues with a Yellow Flag | Steps 1–3 each ask for a retake and block Continue; step 4 lets the patient continue and the visit reaches the physician with a Yellow Flag. |
| TS-MED-083 | Patient / 05 Medication Management | TS-MED-034 | M1 | A returning patient is asked whether the allergies, medications and medical conditions on file are still accurate | Each step opens with "Your profile lists these … Is this still accurate?"; Yes keeps the list; the update options open the list for editing; changes are in the profile only after submission. |
| TS-MED-084 | Patient / 05 Medication Management | TS-MED-083 | M1 | A listed interacting medication is confirmed: still taking it applies the rule; stopped removes it for this visit | Yes → the warfarin rule applies to the treatment options; No → warfarin is not applied for this visit and the options return. |
| TS-ELIG-062 | Patient / 01 Website Flow | TS-ELIG-044 | M1 | A returning patient sees "Date of birth on file" and cannot change it in the visit; the sex question is skipped | "Date of birth on file: 03/14/1990" is shown read-only with corrections only through Ecura support; the sex question is not shown and women go straight to the pregnancy question. |
| TS-ELIG-063 | Patient / 01 Website Flow | TS-ELIG-062 | M1 | Height on file can be updated directly; a weight older than 6 months is not shown and must be entered again | 2 months: "We have your weight as 150 lb from [date]. Is this still accurate?"; 7 months: no weight shown, entry required; height updates without a support request; BMI rules use the confirmed values. |
| TS-FUL-093 | Patient / 06 Consent & Acknowledgments | TS-FUL-035 | M3 | The confirmation step includes the required statement about follow-up questions pausing the visit | "I understand my physician may send me follow-up questions through my patient portal, and that my visit will be paused until I respond." is shown and required; submit stays disabled without it. |
| TS-FUL-094 | Patient / 06 Consent & Acknowledgments | TS-FUL-061 | M3 | Personalized Notes appear on the End of Visit Summary only when their condition applies | Visit 1 shows "Take your dentures out at night and clean them daily…"; visit 2 shows no denture notes; no developer note text is ever shown. |
| TS-CHT-057 | Provider / 03 Patient Chart Review | TS-CHT-056 | M2 | Verify that reported medication allergies appear in the Allergy Review section in purple, with the treatment options each one affects | Sulfa is listed in dark purple on light purple with Bactrim DS as affected; the other case shows "No known drug allergies"; the patient never sees the flag. |
| TS-CHT-058 | Provider / 03 Patient Chart Review | TS-CHT-057 | M2 | Verify that each GAD-2 / PHQ-2 screen shows its total, positive or negative, and each answer, including on rejected visits | Accepted: GAD-2, 2/6, negative, both answers with points. Rejected: PHQ-2, 4/6, positive, both answers. A visit with no screen shows no panel. |

Full row text (pre-conditions, steps, test data, priority): ../../test-scenario-agent/2026-12-01-cif-gdoc-sync/scenarios-section4.json