# Section 2 batch — CIF v7 GDoc sync (2026-12-01)

Exact content to be written. Nothing below is written until approved.

## A. Jira — ECURA-259 (new) and corrections to ECURA-77, 311, 383, 395

### ECURA-259
- **replace** paragraph starting “[Needs Clarification — which hide rules apply to the pregnancy answers…” with:
  > "Possibly — I could be pregnant" is treated the same as "Yes — I am currently pregnant": the same options are hidden. [Confirmed — CIF v7, pregnancy question in each CIF]
  > After "Possibly", the patient is asked when her last period started and, if within the past 4 weeks, whether she has had sex without a condom or other birth control since. Only "within the past 4 weeks" plus "No" treats her as not pregnant, and the hide rules re-run on that status; every other answer keeps her as possibly pregnant. [Confirmed — CIF v7 Adaptive Interview Engine (CDC criteria)]
  > "Trying to conceive" is set per condition in CIF v7: in most conditions it has no restriction; where the CIF gives it a hide rule (e.g. Melasma hides hydroquinone 4%, tretinoin and Tri-Luma; Rosacea hides doxycycline 40 mg) only that rule applies, and in Birth Control, Eyelash Growth, Facial Wrinkles and Period Delay it is a red flag (EPIC-CFG-US-009). [Confirmed — CIF v7, pregnancy question in each CIF]
  > Pregnancy, breastfeeding and trying-to-conceive answers are asked fresh at every visit and never pre-filled. [Confirmed — CIF v7 Adaptive Interview Engine]
- **insertAfter** paragraph starting “PRD — §6.5…” with:
  > CIF v7 — Complete CIF (Dr. Perez GDoc, shared 2026-12-01), Adaptive Interview Engine (pregnancy follow-ups) and each CIF's pregnancy question

### ECURA-77
- **replace** paragraph starting “Pregnancy red flags use PCP, with…” with:
  > Pregnancy red flags use the urgency set in that CIF: usually PCP, with "or OB/midwife" added to the warning text (there is no separate OB/GYN level); Genital Herpes Outbreak, Menstrual Cramp, Shingles, Tickbite Prophylaxis and UTI set Urgent Care. [Confirmed — CIF v7 Legend "Referral Urgency" and each CIF's pregnancy question]

### ECURA-311
- **replace** paragraph starting “For pregnancy red flags the level is PCP…” with:
  > Pregnancy red flags use the urgency set in that CIF: usually PCP, with "or OB/midwife" added to the warning text (there is no separate OB/GYN level); Genital Herpes Outbreak, Menstrual Cramp, Shingles, Tickbite Prophylaxis and UTI set Urgent Care. [Confirmed — CIF v7 Legend "Referral Urgency" and each CIF's pregnancy question]

### ECURA-383
- **replace** paragraph starting “[Needs Clarification — allowed levels in the physician Refer dialog.…” with:
  > [Needs Clarification — allowed levels in the physician Refer dialog. CIF v7 sets the intake red-flag levels as ER / Urgent Care / PCP / Redirect, with pregnancy usually "PCP (or OB/midwife)" and no separate OB/GYN level. Confirm the dialog uses the same levels (Redirect likely does not apply to a physician referral); the design still offers Urgent Care / Emergency / Emergency — call 911 / OB/GYN, and the Req Summary also lists specialist.]

### ECURA-395
- **replace** paragraph starting “Referrals screened at intake show the CIF v7 level…” with:
  > Referrals screened at intake show the CIF v7 level: ER, Urgent Care, PCP or Redirect; a PCP referral for pregnancy shows "PCP (or OB/midwife)". [Confirmed — CIF v7 Legend "Referral Urgency"]

## B. User-story sheet (Deviation_Telemedicine Feature list -Erica)

- Provider Portal row 119 (ECURA-77), column D — story statement: “…for each red flag, an urgency of ER, Urgent Care, PCP or Redirect, without a release…”
- Column M (Acceptance Criteria) replaced with the current Jira AC for ECURA-77 (Provider 119), 383 (Provider 43), 395 (Provider 37), 311 (Patient 57), 454 (Patient 102), 259 (Patient 72) — exact text in `sheet-ac-preview.txt`.
- Discussion Points row 36 (Sr.No 58), column D (Client Comments): “Answered in Complete CIF v7 (Legend ‘Referral Urgency’, 2026-12-01): levels are ER / Urgent Care / PCP / Redirect; pregnancy usually PCP (or OB/midwife), Urgent Care in 5 conditions; no OB/GYN level. Still open: 117 of 325 red-flag rows have no urgency.”

## C. Patient Portal Test Scenario workbook

### Update TS-REF-014 (04 Condition & Assessment)
- Scenario (D): Level of care follows the CIF v7 Referral Urgency: ER only → ER incl. 911; Urgent Care only → urgent care; PCP only → primary care; mixed → the highest (ER > Urgent Care > PCP > Redirect)
- Steps (F): 1. Submit with one ER red flag 2. Submit with one Urgent Care red flag 3. Submit with one PCP red flag 4. Submit with ER + Urgent Care 5. Submit with Urgent Care + PCP
- Expected (H): 1. ER wording (immediate emergency evaluation, including calling 911 when appropriate) 2. Urgent Care wording (nearest urgent care facility, today or within 24 hours) 3. PCP wording (see your primary care provider within 1–2 weeks) 4. ER 5. Urgent Care. (Red flags with no urgency in CIF v7 — open, ECURA-311.)

### Update TS-MED-060 (05 Medication Management)
- Test Data (G): Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — UTI and Melasma; answer classes: No | Yes | I am breastfeeding… | Possibly | Trying to conceive
- Expected (H): No: nothing hidden for pregnancy. Yes: pregnancy-unsafe options hidden, safe options selectable. Breastfeeding: breastfeeding-unsafe options hidden. Possibly: the same options hidden as Yes (CIF v7). Trying to conceive: per the condition's CIF v7 rule — UTI no restriction; Melasma hides hydroquinone 4%, tretinoin and Tri-Luma. No pregnancy-related option is ever shown greyed (E-1106-02).

### Insert TS-REF-049 below TS-REF-039 (09 Visit Management)
- ID: TS-REF-049
- Sub-Module: In-Person Care Recommendation
- Type: Functional
- Scenario: A Redirect never outranks a real referral: a Redirect red flag plus a PCP red flag shows PCP
- Pre-Conditions: Period Delay intake
- Steps: 1. Answer the birth-control question with a combined pill (Redirect) 2. Answer the delay length with more than 7 days (PCP) 3. Submit 4. Open the recommendation
- Test Data: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio, hannah.okafor@example.com, (614) 555-0129 — Period Delay
- Expected: Only PCP is shown as the level of care; no redirect to another visit is offered
- Priority: P1
- Automation: Automatable
- Milestone: M3

### Insert TS-REF-050 below TS-REF-049 (09 Visit Management)
- ID: TS-REF-050
- Sub-Module: In-Person Care Recommendation
- Type: Functional
- Scenario: A pregnancy red flag shows the urgency set in that CIF: PCP with "or OB/midwife", or Urgent Care where the CIF says so
- Pre-Conditions: Female patient
- Steps: 1. Start Period Delay, answer pregnancy "Yes", submit 2. Start UTI, answer pregnancy "Yes", submit 3. Read each recommendation
- Test Data: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay and UTI
- Expected: 1. Period Delay: PCP, with "or OB/midwife" in the text 2. UTI: Urgent Care 3. No separate OB/GYN level appears
- Priority: P1
- Automation: Automatable
- Milestone: M3

### Insert TS-REF-051 below TS-REF-050 (09 Visit Management)
- ID: TS-REF-051
- Sub-Module: In-Person Care Recommendation
- Type: Functional
- Scenario: Outcome when the only red flag triggered is a Redirect
- Pre-Conditions: Period Delay intake
- Steps: 1. Answer the birth-control question with a combined pill (Redirect) and nothing else that rejects 2. Submit 3. Record the screen and whether a PDF is produced
- Test Data: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay
- Expected: Per the confirmed rule (open — ECURA-454): an In-Person Care Recommendation PDF, or a redirect to the other visit. No charge either way.
- Priority: P2
- Automation: Partially Automatable
- Milestone: M3

### Insert TS-MED-081 below TS-MED-060 (05 Medication Management)
- ID: TS-MED-081
- Sub-Module: Pregnancy gray-out
- Type: Functional
- Scenario: "Possibly pregnant" follow-ups decide the pregnancy status and the hidden options re-run on it
- Pre-Conditions: Female patient; condition where options differ by pregnancy safety (Melasma)
- Steps: 1. Answer pregnancy "Possibly" 2. Answer the last-period question with each answer 3. Where shown, answer the unprotected-sex question 4. Continue to the treatment step and record hidden options
- Test Data: Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio — Melasma. Combinations: within 4 weeks + No | within 4 weeks + Yes | within 4 weeks + Not sure | more than 4 weeks | not sure | I don't get periods
- Expected: Within 4 weeks + No → treated as not pregnant: pregnancy-unsafe options shown. Every other combination → possibly pregnant: same options hidden as "Yes". The unprotected-sex question appears only after "within the past 4 weeks".
- Priority: P1
- Automation: Automatable
- Milestone: M1

### Insert TS-MED-082 below TS-MED-081 (05 Medication Management)
- ID: TS-MED-082
- Sub-Module: Pregnancy gray-out
- Type: Functional
- Scenario: Pregnancy, breastfeeding and trying-to-conceive answers are never pre-filled on a later visit
- Pre-Conditions: Returning female patient who answered "Trying to conceive" on her last visit
- Steps: 1. Sign in 2. Start a new visit for the same or another condition 3. Reach the pregnancy question
- Test Data: Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio — earlier Melasma visit answered "Trying to conceive"
- Expected: The pregnancy question is asked with no answer pre-selected and no earlier answer shown
- Priority: P1
- Automation: Automatable
- Milestone: M1

## D. Provider Portal Test Scenario workbook

### Update TS-CHT-015 (03 Patient Chart Review)
- Scenario (D): Verify that each red-flag answer is highlighted red with the triggering rule, its urgency (ER, Urgent Care, PCP or Redirect) and the pre-written clinical note
- Pre-Conditions (E): Triage-referred visits at ER, Urgent Care and PCP levels
- Test Data (G): Red flags: flank pain (Urgent Care); chest pain (ER); Period Delay pregnancy (PCP — or OB/midwife)

### Update TS-FRM-016 (10 Intake Form Builder)
- Pre-Conditions (E): Five options configured: A = Urgent Care, B = ER, C = Urgent Care, D = PCP, E = Redirect
- Steps (F): 1. Answer to trigger A only 2. Answer to trigger A and C 3. Answer to trigger A and B 4. Answer to trigger A and D 5. Answer to trigger D and E
- Expected (H): 1. A only → Urgent Care 2. A and C → Urgent Care 3. A and B → ER 4. A and D → Urgent Care 5. D and E → PCP (a Redirect never outranks a real referral)

### Insert TS-FRM-033 below TS-FRM-016 (10 Intake Form Builder)
- ID: TS-FRM-033
- Sub-Module: Answer Outcomes
- Type: Functional
- Scenario: Verify that a red-flag answer's referral urgency offers exactly ER, Urgent Care, PCP and Redirect
- Pre-Conditions: Super Admin signed in; a draft questionnaire open
- Steps: 1. Mark an answer as a red flag 2. Open the referral urgency choice 3. Read the options
- Test Data: Condition: Period Delay test questionnaire
- Expected: Exactly four levels: ER, Urgent Care, PCP, Redirect; no OB/GYN level (design differs — ECURA-77 open)
- Priority: P1
- Automation: Automatable
- Milestone: M1

Status, JIRA Link and Comments (K/L/M) are left empty on new rows and untouched on updated rows.