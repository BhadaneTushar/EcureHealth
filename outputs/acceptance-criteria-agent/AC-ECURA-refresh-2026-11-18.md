# AC refresh — all ECURA stories (2026-11-18)

**Why:** Dr. Perez email decisions of 28 Oct – 6 Nov (outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md) and the 2026-11-17 lockout decision (5 attempts / 15 min, fixed) were not in the AC copied into Jira.
**Scope:** 68 stories — 39 change (22 Patient, 17 Provider), 29 unchanged. Destination: Jira (replace the AC part of the description; story text kept).

# Part 1 — Change log

## Patient Portal

Sources: 2026-11-06 Dr. Perez email decisions (E-IDs, outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md), OQ resolutions (outputs/test-scenario-agent/2026-11-06-email-sync/oq-resolutions.md), lockout decision (Tushar 2026-11-17/18: 5 attempts / 15 min, fixed, password and OTP).
AC IDs kept verbatim; one new section ID per new section (next free N). "User Story (full text)" blocks already in Jira descriptions are kept verbatim at the top of each body.

## ECURA-128 — find my condition by search, category tiles or browsing all conditions with shor
- AC-EPIC-WEB-US-001.2 item 1: tile list → adds "Chronic Medication Refill" (E-1102-01)
- AC-EPIC-WEB-US-001.2 item 2 (new): Chronic Medication Refill is a category holding the bridge refills (E-1102-01); old items 2–3 → 3–4
- AC-EPIC-WEB-US-001.2 item 4: NC narrowed to Musculoskeletal & Joints only (OQ-PA-02 partly resolved)
- AC-EPIC-WEB-US-001.4 item 3: NC kept, adds the 52-condition count from E-1104-01 / E-1106-08

## ECURA-132 — see the visit fee, that it does not include the medication, and that I pay only 
- AC-EPIC-WEB-US-003.3 item 3: NC refill price ($49.99 vs $39.99) → confirmed $39.99 (E-1029-02); add-on price kept open as item 4

## ECURA-137 — complete a short eligibility check with my contact details, current state, date 
- AC-EPIC-ELIG-US-001.1 item 2: adds the state question wording "What state are you located in right now?" (E-1106-10)
- AC-EPIC-ELIG-US-001.1 item 4: age calculated from DOB "on the day of submission" (E-1106-09)

## ECURA-140 — be stopped on the website when my state, age or sex at birth does not fit the co
- AC-EPIC-ELIG-US-002.2 item 1: under-18 check uses age calculated from DOB on the day of submission (E-1106-09)
- AC-EPIC-ELIG-US-002.2 item 3: NC narrowed — "whether checked from DOB" answered (E-1106-09); age bands still open

## ECURA-141 — confirm my current state each time I start a visit, without repeating my sex or 
- AC-EPIC-ELIG-US-003.2 item 2: age from stored DOB "on the day of submission" (E-1106-09)

## ECURA-143 — open the Privacy, Terms, HIPAA Notice, Physician Credentials and Contact pages f
- AC-EPIC-WEB-US-008.2 item 2: entity "LLC vs PLLC" NC → confirmed "Ecura Health PLLC" (E-1028-05); legal text kept open as item 3

## ECURA-149 — choose a new visit or a work or school note when I start, with bridge refills st
- AC-EPIC-WEB-US-009.1 items 1–3: CONFLICT — "three options incl. Prescription Refill" and "refill section at the bottom" → two options (New Visit, Work or School Note); refills via the Chronic Medication Refill category (E-1102-01)
- AC-EPIC-WEB-US-009.2 item 1: NC new name for "Prescription Refill" (A27) → resolved, no separate option; category "Chronic Medication Refill" (E-1102-01); new NC item 2 on visit-type labels (OQ-s5-08)

## ECURA-153 — read how Ecura works, how it compares with other care options and answers to com
- AC-EPIC-WEB-US-010.2 item 2 (new): "Leave home?" row = "No visit needed" (E-1028-08); NC narrowed to other figures
- AC-EPIC-WEB-US-010.3 items 2–3 (new): FAQ review-hours text (E-1028-04) and states answer (E-1028-06); NC narrowed to remaining FAQ text
- AC-EPIC-WEB-US-010.4 items 4–5 (new): no "24/7" / "most U.S. States" copy; "typically within 2 hours" (E-1028-02/04/06)

## ECURA-158 — see the physician's credentials and the states she is licensed in, so that I can
- AC-EPIC-WEB-US-011.1 item 3 (new): physician updates the credentials page herself (E-1028-07)

## ECURA-159 — view a condition page with who it is for, the price and the medications offered,
- AC-EPIC-WEB-US-006.2 item 3: review-time wording NC → "typically within 2 hours" (E-1028-02); "who it is for" source kept open as item 4

## ECURA-167 — find bridge refills as conditions under the Chronic Medication Refill category, 
- AC-EPIC-WEB-US-013.1 items 1–3: CONFLICT — "refill section reachable from Get Treatment Now" → refills are conditions in the Chronic Medication Refill category, no separate section (E-1102-01); title changed
- AC-EPIC-WEB-US-013.2 item 3: NC price / section name / supply → $39.99 confirmed (E-1029-02); section name resolved (no section); item 4 (new) BMP → 90-day (E-1029-04); item 5 NC base supply options (OQ-PC-09)

## ECURA-168 — see what happens next, with my review ETA and payment note, so that I know to ac
- AC-EPIC-ELIG-US-006.3 item 3: NC wording/hours → "typically within 2 hours", 7am–1am ET 7 days (E-1028-02/04); item 4 NC after-hours warning placement
- AC-EPIC-ELIG-US-006.4 item 2: NC card capture point → after questionnaire submit + screening, before final submission; auto-charge on approval (E-1028-10, E-1102-02); fee-by-visit-type kept open as item 3

## ECURA-208 — sign in to the Patient Portal and sign out when I finish, so that my health info
- AC-EPIC-AUTH-US-005.2 item 1: lockout 5 / 15 min confirmed (was NC item 3 "SRS only"); values fixed
- AC-EPIC-AUTH-US-005.2 item 3: NC "lockout comes only from SRS" → replaced by confirmed 2FA-code lockout 5 / 15 min (Tushar 2026-11-17)

## ECURA-220 — enter the code emailed to me and set a password, so that I can access my portal 
- AC-EPIC-WEB-US-004.2 item 4: "code is locked" → "account is locked" 5 / 15 min, confirmed (Tushar 2026-11-17 decision says account lock — wording conflict noted); item 5 NC drops the lockout part
- AC-EPIC-WEB-US-004.3 item 4: NC drops "and lockout"

## ECURA-250 — choose my medication option, including its form, from my condition's curated lis
- AC-EPIC-MED-US-002.2 item 4 (new): option cards with name, strength, dosage, duration, formulation, extra info; no dropdown (E-1102-07); NDC NC moved to item 5 and narrowed (NDC list v7 supplied)
- AC-EPIC-MED-US-002.4 item 3: NC kept; notes E-1106-06 gives only the submission consent wording
- AC-EPIC-MED-US-002.5 (new section): selection rule per condition — patient dropdown / system-set / single strength; physician can change at approval (E-1106-03) — covers updated story text "according to the condition's selection rule"

## ECURA-251 — see, for each medication option, how to take it, its common side effects, import
- AC-EPIC-MED-US-003.2 item 1: "side effects and when to seek care" → Medication information panel with how to take it, side effects, precautions, when to stop and seek care (E-1106-07; matches updated story text)
- AC-EPIC-MED-US-003.2 item 3: NC "who supplies the text" → Medication Master List v7 / CIF v7 (E-1106-07); item 4 (new) End of Visit Summary

## ECURA-253 — declare my drug allergies and current medications or, as a returning patient, co
- AC-EPIC-MED-US-004.1 item 2: NKDA not preselected, mutually exclusive with any allergy (E-1102-08)
- AC-EPIC-MED-US-004.1 item 4: allergy matched by drug/class keywords, greys with "Allergy on file" (E-1106-05, E-1106-02)
- AC-EPIC-MED-US-004.3 item 4: NC reaction type → penicillin/cephalosporin severe-reaction rule confirmed (E-1106-05); item 5 NC narrowed

## ECURA-259 — see only the medication options that are medically safe for me, with unsafe ones
- AC-EPIC-MED-US-005.1 item 3: example reason "Not available: you reported a sulfa drugs allergy." → label "Allergy on file" (E-1106-02); item 5 NC narrowed to summary wording
- AC-EPIC-MED-US-005.2 items 1–2: CONFLICT — pregnancy/breastfeeding "grayed out" → HIDDEN; "all unsafe → CIF hard stop, no list" → message + cannot submit (E-1106-02)
- AC-EPIC-MED-US-005.2 items 3–4: NC pregnancy list → CIF v7 HIDES rules; NC gray-out vs red flag → resolved (hide); new NC on "Possibly"/"Trying to conceive"
- AC-EPIC-MED-US-005.3 item 2: NC gray vs hide (Flight Anxiety) → medical-safety flags hide (E-1106-02); item 3 NC both-trigger case (OQ-s4-17)
- AC-EPIC-MED-US-005.4 (new section): "Caused side effects before" grey label; worked-before first, didn't-help last (E-1106-02; matches updated story text)

## ECURA-263 — be told before I give ID, pharmacy or card details that Ecura cannot treat me on
- Placeholder "Acceptance Criteria — not yet written" → 4 new AC sections AC-EPIC-MED-US-008.1–.4 from the story text and E-1106-02 (no safe option → message, cannot submit); 2 NC (wording/level of care; draft retention)

## ECURA-260 — add optional additional therapy where configured during treatment selection, so 
- AC-EPIC-MED-US-007.1 item 4: "gray-out rules" → "hide and grey rules" (E-1106-02)
- AC-EPIC-MED-US-007.3 item 1: NC post-approval vs treatment step → optional section of the treatment step (E-1102-07)

## ECURA-268 — read and accept the required consents before I submit my questionnaire, so that 
- AC-EPIC-FUL-US-005.1 item 1: NC placement conflict → consents before "Submit questionnaire" (E-1028-10, OQ-s4-24)
- AC-EPIC-FUL-US-005.2 item 1: "I understand my clinician may adjust my treatment" labelled confirmed (E-1106-06)

## ECURA-269 — review my condition, treatment preference, pharmacy, card and price and submit m
- AC-EPIC-FUL-US-006.1 item 4: NC card capture point → after questionnaire submit + screening, before final submission (E-1028-10, E-1102-02); item 5 NC refill price → $39.99 (E-1029-02); item 6 NC review screen / go back (OQ-PB-16)
- AC-EPIC-FUL-US-006.2 item 2: adds auto-charge on approval (E-1102-02)
- AC-EPIC-FUL-US-006.3 item 3: NC review days → 7am–1am ET, 7 days (E-1028-04)

## Unchanged (13)
ECURA-150, ECURA-161, ECURA-209, ECURA-211, ECURA-217, ECURA-218, ECURA-226, ECURA-227, ECURA-228, ECURA-238, ECURA-239, ECURA-242, ECURA-245

## Conflicts (decision contradicted an existing criterion — rewritten)
- ECURA-149 / ECURA-167: Prescription Refill option and separate refill section removed (E-1102-01).
- ECURA-259: pregnancy/breastfeeding unsafe options HIDDEN, not greyed; "all unsafe → CIF hard stop" replaced by "message + cannot submit" (E-1106-02).
- ECURA-220: decision says the ACCOUNT is locked after 5 wrong OTPs; old AC said the CODE is locked — rewritten to account lock.

## Decisions not placed in these 35 stories
- E-1106-04 two-prescription options, E-1106-06 off-list formulary, E-1106-12 new Rx from a message — physician/eRx stories, not in this Jira set.
- E-1106-11 referral urgency — belongs to the red-flag referral story (EPIC-REF-US-003), not in Jira; only referenced as an NC in ECURA-263.
- E-1102-14 Stripe / no PHI in payment fields, E-1102-09 progress bar, E-1029-03 HTN label photos — their stories are not in this Jira set.
- E-1028-03 "Emergency Contraception" condition name — catalogue copy, no patient story here.
- Still open and left as NC: restricted-state list (A7), Musculoskeletal & Joints, home-address timing (ECURA-226/245), review-screen before submit, add-on count.


## Provider Portal

Sources: outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md (E-IDs, Dr. Perez emails 28-Oct–6-Nov); outputs/test-scenario-agent/2026-11-06-email-sync/oq-resolutions.md (OQ-IDs); Jira story text ECURA-110.
Item numbers refer to the posted (before) body; lists are renumbered 1..n in the new body. No AC IDs added, removed or renumbered.

## ECURA-83 — maintain which allergies (by drug and drug class), pregnancy/lactation status, age, weight
- .1 items 7–8: "each restriction set to hide or gray out" + open NC → effect fixed by restriction type (medical safety hides; patient history grays with "Allergy on file" / "Caused side effects before"); added drug-class allergy rules and the severe-penicillin → cephalosporin rule; starting rules = CIF v7 HIDES + Medication Master List v7; weight-range part stays open (E-1106-02, E-1106-05, E-1104-01).
- .2 item 1: "hidden or grayed as set on the restriction" → hidden for medical safety, grayed with label for patient history. .2 item 2: CONFLICT — "all options unsafe in pregnancy/lactation = hard stop" → "no safe option left → message, patient cannot submit" (E-1106-02).
- .2 item 4: NC "pregnancy gray-out list pending" → resolved: CIF v7 HIDES rules, pregnancy hides (E-1106-02). .2 item 5: CONFLICT — "hide only where CIF says should not appear, otherwise gray out" → health-condition flags hide (E-1106-02, OQ-s4-19). Added item 6 ordering (worked-before first) and item 7 NC (allergy + pregnancy on same option).

## ECURA-62 — add, edit, reorder and deactivate medications in a shared medication library
- .2 item 2: directions per condition → per option per condition (E-1106-01). .2 item 5: NC "which conditions derive directions from answers" → confirmed examples nicotine / ivermectin by weight / oseltamivir stop date (E-1106-01). .2 item 6: NC NDCs pending → NDC list v7 supplied (E-1104-01, E-1106-14); Look-up behaviour and missing/discontinued NDC stay open. Added items 8–11: strength rule per option (E-1106-03), medication information per option (E-1106-07), two-prescription options (E-1106-04), OTC sent as prescriptions (E-1104-01).
- .4 item 1: CONFLICT — "hide or gray as set on each restriction" → hide for medical safety, gray for patient history; restriction list aligned with ECURA-83. .4 item 2: NC pregnancy list → CIF v7 HIDES rules (E-1106-02).

## ECURA-113 — set my review hours (start and end time) and mark days as closed
- .1 item 4: NC "which days" → 7 days a week (E-1028-04); new item 5 NC boundary inclusivity (still open).
- .3 item 6: NC ETA text → "typically within 2 hours" confirmed (E-1028-02); added item 7 after-1am visits reviewed from 7am in submission order (E-1028-04); {review_eta} calculation stays open.

## ECURA-47 — set the price for each condition, so that patients see the right price before they start.
- .1 item 4: NC refill $49.99 vs $39.99 → $39.99 (E-1029-02); note add-on price stays open.

## ECURA-74 — set the state, age and sex hard-stop rules for each condition and the message shown for ea
- .1 item 3: age now stated as calculated from the date of birth on the day of submission (E-1106-09); .1 item 5 NC narrowed (DOB part answered); added .1 item 6 current-location state question wording (E-1106-10).

## ECURA-86 — maintain the restricted-state list, per-condition blocks and launch-state list, so that ha
- .3 item 3: NC launch list conflict → client list CA, CT, FL, PA, IL, IA, ME, MI, NC, WI (matches design; E-1028-06); remaining NC on other uses.

## ECURA-92 — add and edit auto-response templates (with trigger reason, type, conditions, per-course va
- .2 item 7: NC starting set → client Autoresponder Templates + corrections PDFs (E-1028-12, E-1102-12); added item 8 user can create own templates (E-1102-04). Escalation (O7) and per-course variants stay open.

## ECURA-77 — define red and yellow flag rules for a condition, with the physician note,
- .1 item 3: urgency now sourced from the CIF v7 referral-urgency column (E-1106-11); .1 item 6 NC narrowed to the final outcome and level names.

## ECURA-68 — edit a condition's questionnaire, including its questions and answer types
- .3 item 2: urgency now sourced from the CIF v7 referral-urgency column, levels not limited to two (E-1106-11).

## ECURA-65 — add, rename, and re-categorize condition categories and subcategories without a release, s
- .2 item 3 NC partly resolved: design "Refills" category → "Chronic Medication Refill" category confirmed as new item 4 (E-1102-01); "Notes" and Musculoskeletal & Joints stay open.

## ECURA-44 — add, edit and archive the conditions offered on the website, so that I control my service 
- .2 new item 4: refill conditions live in the "Chronic Medication Refill" category, no separate refill type (E-1102-01).

## ECURA-95 — edit the FAQ with preview and version history, so that patient-facing documents stay curre
- .2 item 4 NC partly resolved: review-hours and states FAQ answers supplied → new item 5 (E-1028-04, E-1028-06); other FAQ wording stays open.

## ECURA-104 — view and edit the practice profile, so that practice details on prescriptions and document
- .1 new item 3: practice legal name "Ecura Health PLLC" (E-1028-05).

## ECURA-119 — keep my licences and their expiry dates up to date and see which are expiring, so that eli
- .4 new item 3: physician self-updates the credentials page; footer link "Physician Credentials" (E-1028-07).

## ECURA-107 — invite, edit and disable Provider and Staff users and set their role, so that access match
- .4 new item 2: Team & access tab kept for future staff (E-1030-01).

## ECURA-110 — set what Super Admin, Provider and Staff users can each see and do, so that team members o
- .1 item 2: NC Staff decision rights → confirmed none (Jira story text ECURA-110). .1 item 3: NC Super Admin holds clinician rights → confirmed (E-1102-06, E-1030-01, OQ-w5-14); new item 4 NC future physicians.
- .2 new item 4: Dr. Perez (Super Admin + physician) sees analytics incl. revenue (E-1102-06). Item 3 kept for a Physician-only user.
- .3 item 2: NC Staff and questionnaire answers → confirmed hidden (Jira story text ECURA-110).

## ECURA-116 — As Staff, I should be able to update a patient's contact details and pharmacy and resend t
- .4 item 3: NC → confirmed questionnaire answers hidden from Staff (Jira story text ECURA-110).

## Unchanged (16)
ECURA-26, ECURA-29, ECURA-32, ECURA-35, ECURA-38, ECURA-41, ECURA-101, ECURA-122, ECURA-71, ECURA-50, ECURA-53, ECURA-56, ECURA-59, ECURA-80, ECURA-89, ECURA-98

## Conflicts with what was posted
- ECURA-83 .2 item 2: posted "every option unsafe in pregnancy/lactation = hard stop" vs E-1106-02 "no safe option → message, cannot submit" — rewritten to the email.
- ECURA-83 .1 item 7 / .2 item 5 and ECURA-62 .4 item 1: posted "hide only where the CIF says should not appear, otherwise gray / hide-or-gray per restriction" vs E-1106-02 "medical safety hides, patient history grays" — rewritten to the email.
- ECURA-110 .2 item 3 ("Physician: no Dashboard or ledger") kept for a Physician-only user; E-1102-06 gives Dr. Perez (Super Admin + physician) the analytics Dashboard — added as .2 item 6, no conflict for her.

## Decisions checked, not placed in Provider AC
- E-1029-03 (HTN refill label photos, 3 guided slots), E-1029-04 (BMP upload → 90-day supply), E-1029-01, E-1102-07/08/09/10, E-1106-06 (formulary off-list prescribing), E-1106-12 (new Rx from a message), E-1102-14 (Stripe, no PHI): patient intake / prescribing / payment stories, not in these 33 stories.
- E-1028-03 ("Emergency Contraception" name), E-1028-08/09, E-1102-11, E-1106-13: copy / design only.
- Lockout (5 attempts / 15 min, password and OTP, fixed): ECURA-26 .1 and ECURA-41 .2 consistent; ECURA-122 correctly does not list it as a setting — no change.

Totals: 17 stories changed, 16 unchanged; Needs Clarification 66 → 60 in changed stories.


# Part 2 — Exact new AC text for Jira

---
## ECURA-44 — As a Provider, I should be able to add, edit and archive the conditions offered on the website, so that I control my service lines without a release.

#### AC-EPIC-CFG-US-004.1 — Conditions List
1. The Conditions list shows each condition with its category, medications, intake version, status and price.
2. The list can be searched by name or synonym, filtered by category and by status (All, Live, Coming soon, Archived), and sorted.

#### AC-EPIC-CFG-US-004.2 — Add and Edit
1. The user can add a condition with a name and category, and edit an existing condition.
2. Changes are saved as a draft and appear on the website only when published, without a release.
3. [Needs Clarification — the required fields for a new condition; a new condition that needs new hard-stop / red-flag logic may need a Thinkitive code change (MOM 2026-10-26 KD 17, A23)]
4. Refill conditions are added as conditions in the "Chronic Medication Refill" category; there is no separate refill visit type. [Confirmed — E-1102-01, Dr. Perez email]

#### AC-EPIC-CFG-US-004.3 — Status and Archive
1. Each condition has one status: Live, Coming soon or Archived.
2. A Live condition is offered on the website; a Coming soon condition shows a notify-me page and cannot be started; an Archived condition is no longer shown to patients.
3. Archiving keeps the condition's history; visits already submitted are unchanged.
4. A condition with no red or yellow flags can be Live; missing flags never make a condition Coming soon.
5. [Needs Clarification — "opens a notify-me page" for Coming soon is design only; whether an archived condition can be restored]

---
## ECURA-47 — As a Provider, I should be able to set the price for each condition, so that patients see the right price before they start.

#### AC-EPIC-CFG-US-005.1 — Price per Condition
1. Each condition has a new-visit price set in the condition editor.
2. The initial price for acute conditions is $39.99.
3. The price is flat: no tiered pricing and no discounted return-visit pricing.
4. The refill bridge visit price is $39.99. [Confirmed — E-1029-02, Dr. Perez email]
5. [Needs Clarification — the work/school note add-on price and when it is charged (A21).]

#### AC-EPIC-CFG-US-005.2 — Shown Before the Patient Starts
1. The condition page and the visit flow show the configured price and that it is charged only if the physician approves.
2. A price change applies without a release.
3. [Needs Clarification — whether a price change applies to visits already submitted or only to visits started after the change]

---
## ECURA-62 — As a Provider, I should be able to add, edit, reorder and deactivate medications in a shared medication library

#### AC-EPIC-CFG-US-020.1 — Library List
1. The Medication library lists each medication with name, strength and form, NDC, default directions, quantity and refills, linked conditions and status.
2. The list can be searched by medication or generic name.

#### AC-EPIC-CFG-US-020.2 — Add and Edit
1. The user can add a medication by NDC and set its name, strength, form, default directions, quantity, refills, duration, first-line role and linked conditions.
2. Directions ("How to take it", "Quantity / refills") are set per option per condition; the same drug may have different directions for different conditions. [Confirmed — E-1106-01, Dr. Perez email]
3. Each medication is linked to the ScriptSure medication by its NDC ID.
4. Only medications from Dr. Perez's list are added; controlled medications cannot be added.
5. Where the CIF says so, directions are worked out from the patient's answers: nicotine strength, ivermectin tablets by weight (scabies), and oseltamivir stop date = 7 days after the last exposure. [Confirmed — E-1106-01, Dr. Perez email]
6. The starting NDCs are the NDC list v7 (changes marked), checked against the eRx drug database. [Confirmed — E-1104-01, E-1106-14, Dr. Perez email]
7. [Needs Clarification — what "Look up" by NDC queries (ScriptSure or another source) and what it fills in; handling of a missing or discontinued NDC (O12).]
8. Each option is set to one strength rule: the patient chooses (a required choice on the option, e.g., tretinoin form and strength, eczema cream vs ointment), the system sets it from the answers (e.g., nicotine, ivermectin), or a single strength. [Confirmed — E-1106-03, Dr. Perez email]
9. Each option holds its medication information: how to take it, common side effects, important precautions, and when to stop and seek care. It is shown to the patient in the Medication information panel and in the End of Visit Summary. [Confirmed — E-1106-07, Dr. Perez email]
10. An option can be made of two prescriptions sent together at approval (e.g., Vagifem, Varenicline starter + continuation, Intertrigo ketoconazole + hydrocortisone); the continuation prescription carries a pharmacy note to avoid a duplicate fill. [Confirmed — E-1106-04, Dr. Perez email]
11. Over-the-counter medicines in the library are still sent as prescriptions with labelled directions. [Confirmed — E-1104-01, Dr. Perez email]

#### AC-EPIC-CFG-US-020.3 — Reorder and Deactivate
1. The user can change the order of a condition's medications.
2. The user can deactivate a medication; a deactivated medication is no longer offered for new visits.
3. [Needs Clarification — whether changes apply to new visits only (story history note from SRS only); whether a deactivated medication can be reactivated]

#### AC-EPIC-CFG-US-020.4 — Restrictions
1. A medication can carry restrictions (allergy by drug or drug class, pregnancy, breastfeeding, age, weight, interacting medication, answer to a question). Medical-safety restrictions hide it; patient-history restrictions gray it out with a label (EPIC-CFG-US-011 / ECURA-83). [Confirmed — E-1106-02, Dr. Perez email]
2. Pregnancy rules per condition are the CIF v7 HIDES rules. [Confirmed — E-1106-02, Dr. Perez email]

---
## ECURA-65 — As a Provider, I should be able to add, rename, and re-categorize condition categories and subcategories without a release, so that website navigation stays current.

#### AC-EPIC-CFG-US-014.1 — Categories and Subcategories
1. The user can add a category, rename it and add subcategories under it.
2. The user can move a condition to another category or subcategory.
3. The categories list shows each category with its condition count and last change (by whom and when).

#### AC-EPIC-CFG-US-014.2 — Website Navigation
1. Category and subcategory changes appear in the website navigation without a release.
2. The initial categories are Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints; Skin, Hair & Nails has two subgroup levels.
3. [Needs Clarification — whether a category can be removed or hidden, and what happens to its conditions; whether a "Notes" category exists (design); whether Musculoskeletal & Joints stays (the design omits it, OQ-PA-02).]
4. Refills are a category, "Chronic Medication Refill", whose refill conditions are treated like any other condition; there is no separate refill section on the website or in the portal. [Confirmed — E-1102-01, Dr. Perez email]

---
## ECURA-68 — As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types

#### AC-EPIC-CFG-US-001.1 — Questions
1. The user can add, edit, reorder and remove questions in a condition's questionnaire, grouped in steps.
2. Each question has question text, optional helper text, a short review label and an answer type (single choice or multiple choice), with answer options that can be added and removed.
3. Built-in steps shared by all conditions (for example eligibility, allergies, pharmacy, payment) are shown in the step list but are not edited here.
4. [Needs Clarification — which steps are built-in and locked; the "Allergy checklist" and "Conditional" types are design only]

#### AC-EPIC-CFG-US-001.2 — Show-If Rules
1. A question can be set to show only when an earlier answer matches a chosen value.
2. [Needs Clarification — show-if rules are not described in any call or document; the design shows a "Conditional" type only. Confirm the rule format (one condition or several, AND/OR)]

#### AC-EPIC-CFG-US-001.3 — Answer Outcomes and Patient Message
1. Each answer option can carry an outcome; an option with no outcome continues the questionnaire.
2. Each hard-stop / red-flag outcome is set to a referral urgency (e.g., Urgent Care, Emergency), starting from the referral-urgency column in CIF v7; when several are triggered, the highest urgency decides the recommendation. [Confirmed — E-1106-11, Dr. Perez email]
3. A yellow-flag answer lets the patient continue and highlights the visit for the clinician.
4. Outcomes that end the visit show the configured patient message; the message never names the answer or rule that triggered it.
5. A questionnaire may have no red or yellow flags.
6. [Needs Clarification — the outcome list differs: story (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit), 10-29 call (hard stop, red, yellow, green flag) and design (Green, Hard stop, Recommended care, Urgent care, Emergency screen). Confirm the list and what advisory, redirect and exit do]
7. [Needs Clarification — whether the client can add new hard-stop / red-flag logic without a code change (MOM 2026-10-26 KD 17 vs 10-29 design; A23); client comment "Can I create my own questions and add Hard-stops?"]

#### AC-EPIC-CFG-US-001.4 — Photo Requirements
1. A questionnaire can include a photo request with its label and instructions; photo rules per condition are set in EPIC-CFG-US-022 / ECURA-56.
2. [Needs Clarification — whether photo requirements are edited in the questionnaire or in the condition's visit rules (both named in stories)]

#### AC-EPIC-CFG-US-001.5 — Access and Content
1. Only the Super Admin can edit questionnaires; a Physician and Staff cannot.
2. Clinical wording from the CIF is stored exactly as entered.
3. Edits are saved as a draft and reach patients only when published (EPIC-CFG-US-003 / ECURA-71).

---
## ECURA-74 — As a Provider, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors stop on the website.

#### AC-EPIC-CFG-US-008.1 — Hard-Stop Rules per Condition
1. For each condition, the user can see and set which hard stops apply: state, age (18+) and sex assigned at birth.
2. The state hard stop applies to every condition. Its lists are maintained in Eligibility (EPIC-CFG-US-013 / ECURA-86).
3. The age hard stop stops a visitor whose date of birth gives an age under 18. The patient enters a date of birth, and age is calculated from it on the day of submission. [Confirmed — E-1106-09, Dr. Perez email]
4. The sex hard stop is set per condition with the allowed sex at birth. It applies to UTI, yeast infection and bacterial vaginosis (female) and to erectile dysfunction (male).
5. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65, raised in Patient Portal AC-EPIC-ELIG-US-002.2): can they be set here?]
6. The state hard stop uses the visitor's current location, asked as "What state are you located in right now?", not the home address. [Confirmed — E-1106-10, Dr. Perez email]
7. [Needs Clarification — the SRS (open issue 15) says new hard-stop types beyond state, age and sex need a release; confirm.]

#### AC-EPIC-CFG-US-008.2 — Hard-Stop Message
1. Each hard stop of a condition has its own patient-facing message, and the user can edit it.
2. The website shows the message of the hard stop that fired.
3. The starting messages are the CIF texts, verbatim. For example, Age: "Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment."
4. The state message names the visitor's actual state, not a fixed state.
5. [Needs Clarification — every CIF state warning says "not currently available in Alaska" whatever the state; confirm the wording with the state inserted.]

#### AC-EPIC-CFG-US-008.3 — Publish and Apply
1. Changes are saved as a draft and take effect only when published.
2. Published rules apply to new eligibility checks on the website. A visitor stopped by a rule leaves no stored data and no case.
3. On a return visit only the state hard stop is asked again; sex and age are not.
4. [Needs Clarification — whether hard-stop rules can be edited without a release; the 2026-10-26 call said hard-stop logic needs a code change (KD 17), and the 2026-10-29 design was accepted with configurable logic (A12 open).]

#### AC-EPIC-CFG-US-008.4 — Access
1. A Super Admin can edit hard-stop rules.
2. A user with the Physician role cannot modify questionnaires, which include the hard-stop rules.
3. [Needs Clarification — whether Staff can view hard-stop rules; detailed permissions pending Erica's write-up (A9).]

---
## ECURA-77 — As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note,

#### AC-EPIC-CFG-US-009.1 — Define a Flag Rule
1. In a condition's questionnaire, the user can mark an answer option as a red flag or a yellow flag. The other per-answer outcomes are hard stop and green.
2. Each flag rule has a physician note naming what triggered it. The note is shown to the provider on the case.
3. Each red-flag rule has a referral urgency (e.g., Urgent Care, Emergency), starting from the referral-urgency column in CIF v7. [Confirmed — E-1106-11, Dr. Perez email]
4. Each flag rule can be linked to a rejection message from the Rejection Response Library (EPIC-CFG-US-015 / ECURA-89).
5. A condition can be published with no red or yellow flag rules.
6. [Needs Clarification — the 2026-11-03 design offers per-answer outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen (call 911) and has no yellow-flag option in the edit panel; confirm the final outcome list. The level names beyond Urgent Care / Emergency (e.g., "Recommended care", "OB/GYN or appropriate in-person provider") are to be read from the CIF v7 referral-urgency column (E-1106-11).]

#### AC-EPIC-CFG-US-009.2 — How the Rules Act
1. Flags are never shown to the patient during the questionnaire. The patient finishes it.
2. A submitted visit with one or more red flags is declined by the system and shows the In-Person Care Recommendation with the highest urgency of the red flags triggered (EPIC-REF-US-003). The visit stays visible to the provider.
3. A visit with a yellow flag continues and reaches the provider with a yellow highlight and the rule's physician note.
4. When a case has several flags, all are shown and the highest severity drives the highlight.
5. [Needs Clarification — how the linked rejection message is used when the system declines at submit (Questions Sheet R33, MOM 2026-11-02 §9) rather than the physician releasing a pre-filled rejection (Requirements Summary L312); digests conflict #2.]
6. [Needs Clarification — whether a provider may approve a red-flag visit after a patient's "genuine mistake" message (MOM 2026-11-02 A13, open).]

#### AC-EPIC-CFG-US-009.3 — Change Without a Release
1. Flag rules are saved as a draft and take effect only when published as a new questionnaire version.
2. A published change applies to visits started after publishing.
3. [Needs Clarification — the SRS says in-progress visits finish on the version they started; confirm. The 2026-10-26 call said red-flag logic needs a code change (KD 17); the internal check (MOM 2026-10-29 A12) is open.]

#### AC-EPIC-CFG-US-009.4 — Access
1. A Super Admin can create, edit and publish flag rules.
2. A user with the Physician role cannot modify questionnaires or their flag rules.
3. [Needs Clarification — Staff access; permissions pending A9.]

---
## ECURA-83 — As a Provider, I should be able to maintain which allergies (by drug and drug class), pregnancy/lactation status, age, weight ranges

#### AC-EPIC-CFG-US-011.1 — Restriction Types
1. The user can maintain restrictions of these types: Allergy (by drug or by drug class), Pregnant, Breastfeeding, Age, Weight range, Interacting medication, and Answer to a question.
2. An allergy restriction names the drug or the drug class and the medications it rules out (e.g., Penicillins: Amoxicillin, Amoxicillin-Clavulanate, Penicillin V).
3. An age restriction names the age range and the medications it rules out.
4. A weight-range restriction names the range and the medications it rules out.
5. An interacting-medication restriction names the medication the patient already takes and the medications it rules out.
6. An answer restriction names a question, the answer (e.g., Kidney disease: Yes) and the medications it rules out.
7. Medical-safety restrictions (pregnancy, breastfeeding, age, interacting medication, health conditions answered in the questionnaire) hide the medication. [Confirmed — E-1106-02, E-1104-01, Dr. Perez email]
8. Patient-history restrictions (an allergy on file, a medication that caused side effects before) gray the medication out with the label "Allergy on file" or "Caused side effects before". [Confirmed — E-1106-02, Dr. Perez email]
9. A drug-class allergy grays out every medication in the class ("Allergy on file"): sulfa → Bactrim; penicillin → amoxicillin-clavulanate; cephalosporin → cephalexin, cefdinir; tetracyclines → doxycycline, minocycline; azoles by name. [Confirmed — E-1106-05, Dr. Perez email]
10. A penicillin allergy also grays out cephalosporins only when the reported reaction is severe (anaphylaxis, swelling, serious skin reaction). [Confirmed — E-1106-05, Dr. Perez email]
11. The starting restrictions are the HIDES rules listed under each question in CIF v7 and the hidden/shown notes in the Medication Master List v7. [Confirmed — E-1106-02, E-1104-01, Dr. Perez email]
12. [Needs Clarification — the weight ranges (design: Under 40 kg / Over 120 kg) and whether a weight-range restriction hides or grays out are design only; Dr. Perez to confirm.]

#### AC-EPIC-CFG-US-011.2 — Effect for the Patient
1. A medication hidden by a medical-safety restriction is not shown to the patient. A medication grayed out by a patient-history restriction stays visible with its label and cannot be selected (EPIC-MED-US-005). [Confirmed — E-1106-02, Dr. Perez email]
2. When the patient's answers leave no safe option for the condition, the patient sees a message and cannot submit the visit. [Confirmed — E-1106-02, Dr. Perez email]
3. The mappings are read from configuration and not hard-coded per form.
4. The pregnancy and lactation rules per condition are the HIDES rules in CIF v7; pregnancy-unsafe options are hidden, not grayed out. [Confirmed — E-1106-02; OQ-s4-15, OQ-w2-31, Dr. Perez email]
5. Health-condition flags in the CIF hide the option (e.g., Flight Anxiety propranolol, Vaginal Dryness flags). [Confirmed — E-1106-02; OQ-s4-19, Dr. Perez email]
6. Medications that worked before for the patient are listed first; medications that did not help are listed last. [Confirmed — E-1106-02, Dr. Perez email]
7. [Needs Clarification — when an allergy and a pregnancy rule both apply to the same option, the option is assumed hidden with no gray reason (inferred, OQ-s4-17); confirm.]

#### AC-EPIC-CFG-US-011.3 — Publish and Access
1. Changes take effect only after they are saved and published.
2. [Needs Clarification — the SRS says changes apply to new visits only and open visits keep their snapshot; confirm.]
3. [Needs Clarification — which roles can edit restrictions (Super Admin only?); permissions pending A9.]

---
## ECURA-86 — As a Provider, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently.

#### AC-EPIC-CFG-US-013.1 — Restricted-State List
1. The user can add a state to or remove a state from the async-restricted list.
2. A visitor currently in a restricted state is stopped at the first eligibility step, before any clinical question or payment, and nothing is stored.
3. Removing a state allows visitors in that state to pass the state check from the next published version.
4. The starting list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV.
5. [Needs Clarification — an updated state list is pending from Dr. Perez (MOM 2026-10-26 A7).]

#### AC-EPIC-CFG-US-013.2 — Per-Condition State Blocks
1. The user can choose a condition and add states that are blocked for that condition only, on top of the restricted list (e.g., no UTI service in Alabama).
2. The user can remove a per-condition rule.
3. A visitor in a blocked state is stopped for that condition only and can still start other conditions.

#### AC-EPIC-CFG-US-013.3 — Launch-State List
1. The user can maintain the launch and marketing state list separately from the restricted list.
2. Changing the launch list never changes who can be seen.
3. The starting launch-state list is CA, CT, FL, PA, IL, IA, ME, MI, NC, WI; the website states text names them "with additional states to follow". [Confirmed — E-1028-06, Dr. Perez email]
4. [Needs Clarification — whether the launch list drives anything other than website text (e.g., the Dashboard "Launch states" switch).]

#### AC-EPIC-CFG-US-013.4 — Publish and Access
1. Changes to any list on the Eligibility tab are saved as a draft and applied only when published. One version covers every list on the tab.
2. The tab shows the published version.
3. A visitor whose current state is not one the physician is licensed in is also stopped (licences are maintained in EPIC-CFG-US-018 / ECURA-119).
4. [Needs Clarification — the SRS warns when a published list leaves no allowed state; confirm the warning and its text.]
5. [Needs Clarification — which roles can edit state lists; permissions pending A9.]

---
## ECURA-92 — As a Provider, I should be able to add and edit auto-response templates (with trigger reason, type, conditions, per-course variants

#### AC-EPIC-CFG-US-019.1 — Library List
1. Content libraries list every item with its library, type, conditions, who updated it and when.
2. The user can filter by library and condition and search by wording.
3. The libraries are: auto-response templates, rejection messages, referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and after-visit summary templates.
4. [Needs Clarification — EPIC-CFG-US-024 / ECURA-95 also covers the FAQ editor; confirm which story owns FAQs, legal pages, consents and AVS templates.]

#### AC-EPIC-CFG-US-019.2 — Auto-Response Templates
1. A template has a title, trigger reason, type, the conditions it applies to, and the message body.
2. The type is one of the response types in the Messaging System Reference, for example sent automatically (intake-routed) or sent for physician review (escalate).
3. The user can insert variables from the defined list (e.g., {patient_name}, {pharmacy_name}, {medication_name}, {rx_ref_number}).
4. A template with an unknown variable cannot be saved. A patient never sees an unfilled variable placeholder.
5. [Needs Clarification — whether an auto-sent reply is still escalated to the physician is open (MOM 2026-11-02 O7) against the "4 h: auto-reply only" routes (EPIC-MSG-US-011.3); confirm]
6. [Needs Clarification — what "per-course variants" are (one body per treatment course or length?) and how a variant is chosen.]
7. The starting template set is Dr. Perez's Autoresponder Templates with her corrections. [Confirmed — E-1028-12, E-1102-12; OQ-w5-48, Dr. Perez email]
8. The user can create new auto-response templates, not only edit the starting set. [Confirmed — E-1102-04, Dr. Perez email]

#### AC-EPIC-CFG-US-019.3 — Pharmacy Notes
1. A pharmacy note cannot exceed 210 characters. The field enforces the limit.
2. [Needs Clarification — whether the system blocks a note that names a drug, dosage or quantity, or this is a guideline only (dev-feedback 2026-11-04 on EPIC-ERX-US-008).]

#### AC-EPIC-CFG-US-019.4 — Preview, Versions and Effect
1. The user can preview an item as the patient sees it, with sample values in place of variables.
2. Each save is recorded in version history with who changed it and when, and earlier versions can be viewed.
3. A change applies to messages and pages created after it. Messages already sent are not changed.
4. [Needs Clarification — the design shows only message templates; no editor for FAQs, legal pages, consents or AVS templates exists (design gap).]
5. [Needs Clarification — when a consent text changes, must patients agree again to the new version?]
6. [Needs Clarification — which roles can edit content libraries; permissions pending A9.]

---
## ECURA-95 — As a Provider, I should be able to edit the FAQ with preview and version history, so that patient-facing documents stay current without a release.

#### AC-EPIC-CFG-US-024.1 — Edit the FAQ
1. The user can open the FAQ and see its current published version and last change.
2. The user can edit the FAQ and save it as a draft or publish it.
3. Only the published version is shown on the website.

#### AC-EPIC-CFG-US-024.2 — Preview and Version History
1. Before publishing, the user can preview the FAQ as a patient sees it.
2. Version history lists each published version with who published it and when.
3. [Needs Clarification — whether an earlier version can be restored.]
4. [Needs Clarification — not in the current design; the design audit recommends raising this as a design gap. FAQ wording other than the review-hours and states answers is still open.]
5. The starting FAQ includes the client-supplied answers on review hours (the physician reviews 7am–1am ET, 7 days a week; most visits are reviewed within about 2 hours; intake is open 24/7, and visits submitted after 1am are reviewed from 7am in submission order) and on states served (the 10 launch states, "with additional states to follow"). [Confirmed — E-1028-04, E-1028-06, Dr. Perez email]

---
## ECURA-104 — As a Provider, I should be able to view and edit the practice profile, so that practice details on prescriptions and documents stay current.

#### AC-EPIC-USR-US-002.1 — View and Edit Practice Profile
1. An authorised user can open the practice profile and edit its details.
2. Saved changes appear on prescriptions and documents generated after the change.
3. The practice legal name is "Ecura Health PLLC". [Confirmed — E-1028-05, Dr. Perez email]
4. [Needs Clarification — the practice profile fields (no source lists them; the design has no practice-profile screen)]
5. [Needs Clarification — who may edit it: the story says Provider; MOM 2026-11-02 §13 gives all configuration and settings to the Super Admin]

#### AC-EPIC-USR-US-002.2 — Practice Contact on Prescriptions
1. The prescription's pharmacy section carries the practice contact information and a fax number, taken from the practice profile.
2. [Needs Clarification — confirm the fax number and contact details are held in the practice profile rather than the physician profile]

---
## ECURA-107 — As a Super Admin, I should be able to invite, edit and disable Provider and Staff users and set their role, so that access matches the practice team.

#### AC-EPIC-USR-US-003.1 — Team List
1. The Super Admin sees the team list (Configuration → Team & access) with each member's role and status.
2. The list can be filtered to All, Providers or Staff and searched.
3. Only the Super Admin can open Team & access.

#### AC-EPIC-USR-US-003.2 — Invite a User
1. The Super Admin can add a user with first name, last name, work email and mobile, and a role: Physician or Staff.
2. Sending the invite emails the user a link to set a password.
3. A Physician user needs an NPI and licensed states before the invite is sent.
4. [Needs Clarification — the invite rules and the NPI/licence requirement are design only; invite expiry and resend not stated]

#### AC-EPIC-USR-US-003.3 — Edit and Disable
1. The Super Admin can edit a user's details and change the user's role.
2. The Super Admin can disable a user; a disabled user can no longer sign in to the provider portal.
3. Disabling keeps the user's history (visits decided, messages, audit entries) attributed to them.
4. [Needs Clarification — whether a user can be re-enabled; whether a disabled Physician's open visits move to another clinician]

#### AC-EPIC-USR-US-003.4 — Roles in Phase 1
1. The roles are Super Admin, Physician and Staff; Erica is the Super Admin.
2. Team & access stays in the provider portal so that staff can be added as states are added. [Confirmed — E-1030-01, Dr. Perez email]
3. [Needs Clarification — whether more than one Super Admin is allowed; whether a Nurse practitioner role exists (seen in design audit entries only). Adding a second Physician conflicts with Requirements Summary L41 "One physician reviews every case"; the 2-Nov call is newer]
4. [Needs Clarification — whether user invites, role changes and disables are audit-logged in the Configuration category]

---
## ECURA-110 — As a Super Admin, I should be able to set what Super Admin, Provider and Staff users can each see and do, so that team members only reach the information their role needs

#### AC-EPIC-USR-US-005.1 — Clinical Decisions
1. Only a clinician user can approve, reject, refer or request clarification on a visit and release a prescription.
2. Staff have no visit-decision or prescription actions; only the Provider (clinician) role decides visits and releases prescriptions. [Confirmed — Jira story text ECURA-110]
3. Dr. Perez's Super Admin account also holds the clinician permissions. [Confirmed — E-1102-06, E-1030-01; OQ-w5-14, Dr. Perez email]
4. [Needs Clarification — the role model for future physicians who are not Super Admin (OQ-w5-14); detailed permissions pending Erica's write-up (A9).]

#### AC-EPIC-USR-US-005.2 — Super Admin Only
1. Only the Super Admin can change questionnaires.
2. The Super Admin can see the analytics Dashboard and the ledger.
3. A Physician sees the questionnaire answers on visits and can message patients, but has no edit access to questionnaires and no Dashboard or ledger.
4. Dr. Perez, as Super Admin and physician, sees the business analytics Dashboard, including revenue. [Confirmed — E-1102-06; OQ-VA-01, OQ-w1-41, Dr. Perez email]
5. [Needs Clarification — Erica excluded only the Physician from the Dashboard and the ledger (MOM 2026-11-02 §13); confirm whether Staff can see them. Detailed permissions pending A9]
6. [Needs Clarification — refund roles: Questions Sheet R6 says refunds are approved and initiated only by an authorised administrator, while refund requests sit in the Physician's visit queue (EPIC-QUEUE-US-006, EPIC-PAY-US-002; MOM 2026-11-02 §3). Confirm which roles can see and approve refunds]

#### AC-EPIC-USR-US-005.3 — Staff Access
1. Staff can see the patient details needed to contact the pharmacy.
2. Staff cannot see questionnaire answers. [Confirmed — Jira story text ECURA-110]
3. [Needs Clarification — the exact patient fields Staff see; whether Staff see messages, payments or the condition]

#### AC-EPIC-USR-US-005.4 — Setting Permissions
1. Access is enforced on the server, not only by hiding screens: a user without a permission who requests the data or action is refused.
2. [Needs Clarification — whether permissions are fixed per role or set per user; the design shows five switches per user (Review & decide visits — always on; Message patients; View patient records; Edit catalogue & questionnaires; Manage team & billing) — design only. Detailed permissions pending Erica's write-up (A9)]
3. [Needs Clarification — EMR Dev Spec §7.1 "Physicians can only access patients assigned to them": does a Physician see every patient or only assigned ones?]

---
## ECURA-113 — As a Provider, I should be able to set my review hours (start and end time) and mark days as closed

#### AC-EPIC-CFG-US-016.1 — Review Hours
1. The user can set the review hours (from and to) and the days of the week they apply, in a stated timezone.
2. Hours may end after midnight (for example 7am to 1am ET, "next day").
3. The initial review hours are 7am to 1am ET.
4. The 7am–1am ET review hours apply 7 days a week. [Confirmed — E-1028-04, Dr. Perez email]
5. [Needs Clarification — whether 1am and 7am are inclusive ends of the review hours (OQ-w4-24).]

#### AC-EPIC-CFG-US-016.2 — Closed Days
1. The user can add a closure with a start and end date and an internal reason, and remove it.
2. A visit or message submitted on a closed day gets the "Closed day or physician away" reply (A3) with {reopen_time}.
3. The internal reason is not shown to patients.

#### AC-EPIC-CFG-US-016.3 — What Patients See
1. {review_hours} and {reopen_time} in patient templates are filled from these settings.
2. A message to the physician queue outside review hours gets the after-hours reply (A1); a visit submitted outside review hours gets the after-hours confirmation with {review_eta} (A2).
3. A visit started outside review hours shows the after-hours warning; the questionnaire stays available (EPIC-INTAKE-US-019).
4. The review hours shown on the website and in the Patient Portal are read from these settings.
5. A change to review hours or closures takes effect without a release.
6. The review-time text shown to patients is "typically within 2 hours". [Confirmed — E-1028-02, Dr. Perez email]
7. A visit submitted after 1am waits and is reviewed from 7am, in the order visits were submitted. [Confirmed — E-1028-04, Dr. Perez email]
8. [Needs Clarification — how {review_eta} is calculated.]

---
## ECURA-116 — As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic.

#### AC-EPIC-USR-US-004.1 — Update Contact Details
1. A Staff user can open a patient record and edit the patient's contact details.
2. Saved changes are shown on the patient record.
3. [Needs Clarification — which contact fields Staff may edit (mobile, email, home address); whether changing the email changes the patient's sign-in; whether the patient is notified]

#### AC-EPIC-USR-US-004.2 — Update Pharmacy
1. A Staff user can change the patient's pharmacy for a visit whose prescription has not been submitted.
2. Once the prescription is submitted, the pharmacy cannot be changed; the patient asks the pharmacy to transfer it.
3. [Needs Clarification — whether Staff pick from the same ScriptSure-registered pharmacy list the patient sees]

#### AC-EPIC-USR-US-004.3 — Resend Activation
1. A Staff user can resend the activation email to a patient who has not activated their account.
2. [Needs Clarification — whether this sends the same email and code as the patient's own Resend code (EPIC-AUTH-US-016) and makes the earlier code invalid]

#### AC-EPIC-USR-US-004.4 — Audit
1. Each change records who made it and when in the audit log.
2. Staff see only the patient details their role allows (EPIC-USR-US-005 / ECURA-110).
3. Questionnaire answers are hidden from Staff. [Confirmed — Jira story text ECURA-110]

---
## ECURA-119 — As a Provider, I should be able to keep my licences and their expiry dates up to date and see which are expiring, so that eligibility, approvals and my credentials page stay correct.

#### AC-EPIC-CFG-US-018.1 — Licence Records
1. The clinician can add a licence with state, licence number, status and expiry date, and edit or remove it.
2. The licence list is one record, shown both in Profile & licensure and in Configuration → Eligibility (physician licensed states); a change in one place shows in the other.
3. [Needs Clarification — whether the Super Admin manages licences for other Physicians]

#### AC-EPIC-CFG-US-018.2 — Expiring Licences
1. Licences close to expiry show an expiring badge with the days left, and the list shows how many are expiring.
2. [Needs Clarification — how many days before expiry a licence shows as expiring; whether an expired licence automatically stops counting as licensed]

#### AC-EPIC-CFG-US-018.3 — Effect on Eligibility and Approval
1. A visitor whose current state is not a state the physician is licensed in is stopped at the website eligibility step (hard stop).
2. The licensure check also runs before a prescription is transmitted.
3. Licence changes apply to new eligibility checks without a release.

#### AC-EPIC-CFG-US-018.4 — Credentials Page
1. The public credentials page lists the licensed states from this record (EPIC-WEB-US-011).
2. [Needs Clarification — the per-licence "Public" switch ("show on the public credentials page") is design only and has no story]
3. The physician can update the credentials page herself, without a release; the page is opened from the website footer link "Physician Credentials". [Confirmed — E-1028-07, Dr. Perez email]

---
## ECURA-128 — As a Visitor, I should be able to find my condition by search, category tiles or browsing all conditions with short descriptions, so that I reach the right care path quickly.

#### AC-EPIC-WEB-US-001.1 — Search Entry
1. The website entry asks "What brings you in today?" with a prominent search bar and suggestion chips, not a list of condition names.
2. Typing a condition name shows the matching conditions; selecting a result opens that condition page.
3. Selecting a suggestion chip shows the matching condition.
4. [Needs Clarification — whether search also matches medication names and symptoms, and which suggestion chips are shown]

#### AC-EPIC-WEB-US-001.2 — Category Tiles
1. The visitor sees category tiles for: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Chronic Medication Refill; Musculoskeletal & Joints.
2. Chronic Medication Refill is a category like any other; its conditions are the bridge refills (EPIC-WEB-US-013). [Confirmed — E-1102-01, Dr. Perez email]
3. Selecting a tile opens that category page with its sub-categories and conditions (EPIC-WEB-US-012).
4. [Needs Clarification — whether Musculoskeletal & Joints is shown (design hides it as "being finalised"); not addressed in the 2026-11-06 emails]
#### AC-EPIC-WEB-US-001.3 — Browse All Conditions
1. A "Browse all conditions" link opens a flat list of all available conditions, each with its name and short description.
2. Selecting a condition in the list opens its condition page.

#### AC-EPIC-WEB-US-001.4 — Catalogue-Driven Content
1. Categories, conditions and short descriptions shown on the website come from the admin condition catalogue; an admin change appears on the website without a code release.
2. A condition is not labelled "coming soon" only because it has no red or yellow flags.
3. [Needs Clarification — final condition list and count: Dr. Perez's medication list covers 52 conditions (E-1104-01, CIF v7 completed E-1106-08); earlier sources say 45 / 50 / 51]

---
## ECURA-132 — As a Visitor, I should be able to see the visit fee, that it does not include the medication, and that I pay only if approved, so that the cost holds no surprises.

#### AC-EPIC-WEB-US-003.1 — Price on the First Screen
1. The first screen of the website states the flat visit fee of $39.99 and that the patient is charged only if the physician approves the visit.
2. The first screen states that nothing ($0) is charged if the visit is not approved.
3. The price and the pay-on-approval policy are not shown only on a pricing page or in the footer.

#### AC-EPIC-WEB-US-003.2 — Medication Cost Not Included
1. The website states that the visit fee does not include the cost of medication, which the patient pays at the pharmacy.
2. [Needs Clarification — exact wording; confirmed only in the 2026-08-23 call]

#### AC-EPIC-WEB-US-003.3 — Consistent Price per Visit Type
1. The price shown on condition, category and eligible screens matches the visit price configured for that condition.
2. No tiered pricing and no discounted return-visit pricing is shown.
3. A bridge refill visit is priced at $39.99, the same as a new visit. [Confirmed — E-1029-02, Dr. Perez email]
4. [Needs Clarification — the work or school note add-on price]

---
## ECURA-137 — As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, date of birth and sex before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped.

#### User Story (full text)
As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, date of birth and sex (for sex-specific conditions) before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped.
The summary field is shortened because Jira caps it at 255 characters; this paragraph is the verbatim text from the User Stories Sheet (EPIC-ELIG-US-001).

#### AC-EPIC-ELIG-US-001.1 — Eligibility Form
1. Selecting Start visit on a condition page opens a short eligibility form on the website, before any account exists.
2. The form asks for contact details, the state the visitor is physically in right now, date of birth, and sex assigned at birth. The state question reads "What state are you located in right now?" [Confirmed — E-1106-10, Dr. Perez email]
3. Sex assigned at birth is asked only for the sex-specific conditions: UTI, yeast infection, bacterial vaginosis and erectile dysfunction.
4. Age is calculated from the date of birth on the day of submission; there is no "are you 18 or older" yes/no question. [Confirmed — E-1106-09, Dr. Perez email]
5. Home address is not asked in this form.
6. [Needs Clarification — exact contact fields collected before the result (design asks legal first/last name, email, mobile)]

#### AC-EPIC-ELIG-US-001.2 — Evaluation Before Account and Payment
1. State, age and sex are evaluated on the website before account creation, before any clinical question and before any payment step.
2. The state is the visitor's current physical location, not the home address.

#### AC-EPIC-ELIG-US-001.3 — Result
1. When every check passes, the account is created and the eligible screen is shown (EPIC-ELIG-US-006); the current state is recorded on the visit.
2. When any check stops the visitor, no visitor data is stored, no account or visit record is created, no email is sent, and the referral page is shown (EPIC-REF-US-001).
3. [Needs Clarification — whether a date of birth under 18 is stored (MOM 2026-11-02 O4)]

---
## ECURA-140 — As a Visitor, I should be able to be stopped on the website when my state, age or sex at birth does not fit the condition, so that I am only offered care that applies to me and is legal where I am.

#### User Story (full text)
As a Visitor, I should be able to be stopped on the website when I am physically in a restricted, blocked or unlicensed state, my date of birth shows I am under 18, or my sex at birth does not fit a sex-specific condition, so that I am only offered care that applies to me and is legal where I am.
The summary field is shortened because Jira caps it at 255 characters; this paragraph is the verbatim text from the User Stories Sheet (EPIC-ELIG-US-002).

#### AC-EPIC-ELIG-US-002.1 — Restricted or Blocked State
1. When the visitor's current state is on the configured restricted-state list, the visit stops immediately, before any clinical question or payment step.
2. The current restricted list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. [Needs Clarification — updated list pending from Dr. Perez (A7)]
3. When the condition has an additional state block configured for it, a visitor in that state is stopped for that condition only.
4. A licensed home state does not override the current state: a visitor whose home is in a served state but who is currently in a restricted state is stopped.
5. The stop message names the visitor's actual state, not a fixed state name.
6. When the visitor's current state is not one the physician is licensed in, the visit stops as a hard stop.

#### AC-EPIC-ELIG-US-002.2 — Under 18
1. When the age calculated from the date of birth on the day of submission is under 18, the visit stops. [Confirmed — E-1106-09, Dr. Perez email]
2. The message states that Ecura Health services are available to patients 18 years of age and older only and advises seeing a pediatrician or primary care physician.
3. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65); any age check uses the age calculated from the date of birth (E-1106-09)]

#### AC-EPIC-ELIG-US-002.3 — Sex Does Not Fit the Condition
1. For UTI, yeast infection, bacterial vaginosis and erectile dysfunction, when the sex assigned at birth does not fit the condition, the visit stops.

#### AC-EPIC-ELIG-US-002.4 — Stop Behaviour
1. Any hard stop ends the visit, shows the referral page, and never collects payment.
2. No case is created and nothing reaches the physician queue.
3. [Needs Clarification — whether the "Change my answer" option shown in the design is allowed, since the stop is categorical]

#### AC-EPIC-ELIG-US-002.5 — Configurable Rules
1. An admin can change the restricted-state list, per-condition state rules and physician licence states without a code release, and the website applies the change to new eligibility checks.

---
## ECURA-141 — As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or date of birth, so that I only re-answer what can change.

#### AC-EPIC-ELIG-US-003.1 — State Asked Every Visit
1. Each time a returning patient starts a new visit, the patient is asked which state they are physically in right now.
2. When that state is restricted or blocked for the chosen condition, the visit stops with the same hard-stop rules as EPIC-ELIG-US-002.
3. [Needs Clarification — what is stored when an existing patient is stopped on a return visit]

#### AC-EPIC-ELIG-US-003.2 — Sex and Age Not Repeated
1. A returning patient is not asked for date of birth or sex assigned at birth again.
2. Age eligibility (18+) is calculated from the stored date of birth on the day of submission. [Confirmed — E-1106-09, Dr. Perez email]
3. [Needs Clarification — a returning patient whose sex was never asked who now chooses a sex-specific condition]

#### AC-EPIC-ELIG-US-003.3 — No Re-entry of Stored Information
1. A new visit started from the portal does not ask again for information already stored for the patient.

---
## ECURA-143 — As a Visitor, I should be able to open the Privacy, Terms, HIPAA Notice, Physician Credentials and Contact pages from the footer, so that I understand how my information is used before I start.

#### AC-EPIC-WEB-US-008.1 — Footer Links
1. The website footer shows links to Privacy, Terms, HIPAA Notice, Physician Credentials and Contact.
2. Each link opens its own page with content; no footer link leads to an empty anchor.
3. Physician Credentials opens the credentials page (EPIC-WEB-US-011).

#### AC-EPIC-WEB-US-008.2 — Legal Content
1. Privacy, Terms and HIPAA Notice pages show the legal text supplied by the client.
2. The legal entity is shown as "Ecura Health PLLC". [Confirmed — E-1028-05, Dr. Perez email]
3. [Needs Clarification — legal text pending from Dr. Perez's lawyers (A20)]

#### AC-EPIC-WEB-US-008.3 — Contact Page
1. The Contact page shows the practice contact details.
2. [Needs Clarification — which contact details are shown]

---
## ECURA-149 — As a Visitor or Patient, I should be able to choose a new visit or a work or school note when I start, with bridge refills started like any other condition from the Chronic Medication Refill category, so that I enter the right flow for my need.

#### AC-EPIC-WEB-US-009.1 — Visit Type Choice
1. Selecting Get Treatment Now shows two options: New Visit and Work or School Note. There is no Prescription Refill option. [Confirmed — E-1102-01, Dr. Perez email]
2. New Visit lists the conditions, including the Chronic Medication Refill category. [Confirmed — E-1102-01, Dr. Perez email]
3. Bridge refills are started like any other condition from the Chronic Medication Refill category (EPIC-WEB-US-013). [Confirmed — E-1102-01, Dr. Perez email]
4. Work or School Note opens the standalone work or school note visit.
#### AC-EPIC-WEB-US-009.2 — Refill Option Name
1. No separate refill option or section is named; refills appear only as the "Chronic Medication Refill" category in the condition list. [Confirmed — E-1102-01, Dr. Perez email]
2. [Needs Clarification — the visit-type label values shown to the patient (OQ-s5-08)]

---
## ECURA-153 — As a Visitor, I should be able to read how Ecura works, how it compares with other care options and answers to common questions, so that I can decide whether it is right for me.

#### AC-EPIC-WEB-US-010.1 — How It Works
1. The website shows the steps: select a condition, complete a brief intake, a physician reviews, pay only if approved.
2. [Needs Clarification — intake time shown: 1–3 minutes (prototype, 2026-10-26 call) vs 3–5 minutes (design); design says "no account needed" although an account is created at eligibility]

#### AC-EPIC-WEB-US-010.2 — Comparison With Other Care
1. The website compares Ecura with urgent care and with typical telemedicine.
2. In the comparison table the "Leave home?" row shows "No visit needed" for Ecura. [Confirmed — E-1028-08, Dr. Perez email]
3. [Needs Clarification — client approval of the other comparison figures]

#### AC-EPIC-WEB-US-010.3 — Common Questions
1. The website shows a list of common questions; selecting a question shows its answer.
2. The FAQ states that the physician reviews visits 7am–1am ET, 7 days a week, most within about 2 hours; intake is open 24/7, and a visit submitted after 1am waits and is reviewed from 7am in the order submitted. [Confirmed — E-1028-04, Dr. Perez email]
3. "Which states are you available in?" answers: "Ecura Health plans to offer care in California, Connecticut, Florida, Pennsylvania, Illinois, Iowa, Maine, Michigan, North Carolina, and Wisconsin, with additional states to follow as we expand." [Confirmed — E-1028-06, Dr. Perez email]
4. [Needs Clarification — client approval of the remaining FAQ text]
#### AC-EPIC-WEB-US-010.4 — Copy Rules
1. The word "cure" does not appear anywhere in website copy.
2. No copy claims in the present tense a service that is not yet offered.
3. No "Ask AI" feature is shown.
4. No "24/7" review claim and no "Available across most U.S. States" text appears. [Confirmed — E-1028-04, E-1028-06, Dr. Perez email]
5. Review time is worded "typically within 2 hours", never "in under 2 hours". [Confirmed — E-1028-02, Dr. Perez email]

---
## ECURA-158 — As a Visitor, I should be able to see the physician's credentials and the states she is licensed in, so that I can trust who reviews my visit.

#### AC-EPIC-WEB-US-011.1 — Physician Profile
1. The Physician Credentials page shows the physician's name, title, specialty and bio.
2. The page opens from the footer link Physician Credentials.
3. The physician can update the credentials page content herself, without a code release. [Confirmed — E-1028-07, Dr. Perez email]

#### AC-EPIC-WEB-US-011.2 — Licensed States
1. The page lists the states the physician is licensed in, taken from the configured physician licence states; a change in that configuration appears on the page without a code release.
2. The page states: "Physician licensure does not indicate that Ecura Health currently offers services in every listed state."
3. [Needs Clarification — whether licence numbers, NPI, licence expiry dates and launch-state badges are shown]

---
## ECURA-159 — As a Visitor, I should be able to view a condition page with who it is for, the price and the medications offered, without an account, intake or payment, so that I know what Ecura can prescribe before I commit.

#### AC-EPIC-WEB-US-006.1 — Open Without Commitment
1. A visitor can open any live condition page without an account, without starting intake and without payment.

#### AC-EPIC-WEB-US-006.2 — Page Content
1. The condition page shows the condition name, description, typical symptoms, who it is for, the flat fee and that it is charged only if approved, the physician review time, and the medications available.
2. An info icon gives more information about the condition.
3. The review time reads "typically within 2 hours". [Confirmed — E-1028-02, Dr. Perez email]
4. [Needs Clarification — source of "who it is for" text (CIF scope statements)]

#### AC-EPIC-WEB-US-006.3 — Medications Shown
1. The page lists the medications configured for that condition from Dr. Perez's CIF list; no controlled medications are listed.
2. The medication list is never placed behind a sign-up, intake or payment step.

#### AC-EPIC-WEB-US-006.4 — Start Visit
1. Selecting Start visit opens the eligibility check for that condition (EPIC-ELIG-US-001).

#### AC-EPIC-WEB-US-006.5 — Content Source
1. Condition page content comes from the admin condition catalogue, and clinical content matches the CIF.

---
## ECURA-167 — As a Visitor already on a chronic medication, I should be able to find bridge refills as conditions under the Chronic Medication Refill category, so that I request a short supply the same way I start any visit.

#### User Story (full text)
As a Visitor already on a chronic medication, I should be able to find bridge refills as conditions under the Chronic Medication Refill category, with no separate refill section on the website or in the Patient Portal, so that I request a short supply the same way I start any visit.
The summary field is shortened because Jira caps it at 255 characters; this paragraph is the verbatim text from the User Stories Sheet (EPIC-WEB-US-013).

#### AC-EPIC-WEB-US-013.1 — Refill Conditions in the Category
1. Bridge refills are conditions in the Chronic Medication Refill category (Hypertension, Hyperlipidemia and Hypothyroidism), found and started like any other condition. [Confirmed — E-1102-01, Dr. Perez email]
2. There is no separate refill section or refill option on the website or in the Patient Portal. [Confirmed — E-1102-01, Dr. Perez email]
3. Selecting a refill condition opens its condition page.
#### AC-EPIC-WEB-US-013.2 — Bridge Rules Shown
1. The section states that a refill is a time-limited bridge prescription for an existing diagnosis from another licensed physician and is not a transfer of care.
2. Before the questionnaire starts, the visitor sees the exclusions: Clonidine is not available because of rebound-hypertension risk; PCSK9 inhibitors are not offered (injection, usually needs prior authorization, best managed by a specialist).
3. A bridge refill visit costs $39.99. [Confirmed — E-1029-02, Dr. Perez email]
4. For a Hypertension refill, uploading a BMP is optional; when one is uploaded, a 90-day supply option is offered. [Confirmed — E-1029-04, Dr. Perez email]
5. [Needs Clarification — the base supply options (Refill CIF offers 30, 60 or 90 days; design shows 30 and 90)]

---
## ECURA-168 — As an eligible Visitor, I should be able to see what happens next, with my review ETA and payment note, so that I know to activate my account and finish my assessment.

#### AC-EPIC-ELIG-US-006.1 — Eligible Confirmation
1. When the visitor passes every eligibility check, a screen confirms they are eligible for online care.

#### AC-EPIC-ELIG-US-006.2 — What Happens Next
1. The screen tells the visitor to check their email for the portal sign-in link and activation code.
2. The screen shows the next steps: sign in to the portal with the activation code and set a password, finish the assessment, then the physician reviews it.

#### AC-EPIC-ELIG-US-006.3 — Review Time
1. The screen shows the expected physician review time.
2. When the visit is started outside review hours, the visitor is warned that it is outside review hours and told the review time.
3. The review time reads "typically within 2 hours"; review hours are 7am–1am ET, 7 days a week. [Confirmed — E-1028-02, E-1028-04, Dr. Perez email]
4. [Needs Clarification — exact placement and wording of the after-hours warning (OQ-PA-09, OQ-s3-13)]

#### AC-EPIC-ELIG-US-006.4 — Payment Note
1. The screen states that nothing is charged now and the visit fee is charged only if the physician approves.
2. The card is captured later, after the questionnaire is submitted and passes screening and before the final submission, and is charged automatically when the physician approves. [Confirmed — E-1028-10, E-1102-02, Dr. Perez email]
3. [Needs Clarification — whether the fee shown changes by visit type (work or school note add-on amount is open)]

---
## ECURA-208 — As a Patient, I should be able to sign in to the Patient Portal and sign out when I finish, so that my health information stays protected.

#### AC-EPIC-AUTH-US-005.1 — Sign in with email and password
1. The sign-in page shows Email, Password and a Forgot password link (see EPIC-AUTH-US-006).
2. An activated patient who enters a correct email and password is taken to the page they requested, or to portal home.
3. A wrong email or password shows "Email or password is incorrect." and does not reveal which field was wrong.
4. A patient who has not activated the account sees "Activate your account using the code we emailed you." (see EPIC-WEB-US-004).
5. [Needs Clarification — the message texts "Email or password is incorrect." and "Activate your account using the code we emailed you." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-005.2 — Failed attempts and lockout
1. After 5 consecutive wrong passwords the account is locked for 15 minutes with "Too many attempts. Try again in 15 minutes or reset your password." [Confirmed — 5 attempts / 15 minutes, fixed; Tushar 2026-11-17]
2. During the lockout, sign-in with the correct password is refused.
3. After 5 consecutive wrong two-factor codes the account is locked for 15 minutes. [Confirmed — 5 attempts / 15 minutes, fixed; Tushar 2026-11-17]
#### AC-EPIC-AUTH-US-005.3 — Two-factor authentication
1. Two-factor authentication is mandatory for every patient; there is no setting to turn it off.
2. Sign-in is not completed until the correct two-factor code is entered.
3. [Needs Clarification — the two-factor method (SMS, email or app) and whether it is set up at account activation (MOM 10-29 O5, A22).]

#### AC-EPIC-AUTH-US-005.4 — Sign out
1. Log out is available from the portal account menu.
2. Signing out ends the session; pressing Back or opening a portal URL afterwards shows the sign-in page, not portal data.
3. Automatic sign-out after inactivity is covered by EPIC-AUTH-US-010.

---
## ECURA-220 — As a new Patient, I should be able to enter the code emailed to me and set a password, so that I can access my portal and go straight to my questionnaire.

#### AC-EPIC-WEB-US-004.1 — Activation email
1. After the account is created (EPIC-AUTH-US-015), the patient receives an email with a portal sign-in link and a 6-digit activation code.
2. The eligible screen tells the patient to check their email (see EPIC-ELIG-US-006).

#### AC-EPIC-WEB-US-004.2 — Verify the code
1. The code screen reads "Enter the 6-digit code we sent to your email" with Verify code and Resend code (see EPIC-AUTH-US-016).
2. A correct, unexpired code opens the password step.
3. A wrong code shows "That code isn't right. Check your email and try again."
4. After 5 consecutive wrong codes the account is locked for 15 minutes, and no code can be verified until the lock ends. [Confirmed — 5 attempts / 15 minutes, fixed; Tushar 2026-11-17]
5. [Needs Clarification — the 6-digit code and the wrong-code message come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-WEB-US-004.3 — Set password
1. The password screen has New password and Confirm password with show/hide and "Set password & continue".
2. A password must have at least 8 characters, a capital letter, a number and a symbol; otherwise "Your password must have at least 8 characters, including a capital letter, a number and a symbol." shows.
3. Mismatched entries show "Passwords don't match."
4. [Needs Clarification — the password rules come only from Thinkitive's SRS; confirm with Dr. Perez. Also confirm whether 2FA set-up happens at activation (MOM 10-29 O5, A22).]

#### AC-EPIC-WEB-US-004.4 — Straight to the questionnaire
1. After the password is set, the account status becomes Active and the patient is signed in.
2. The questionnaire for the condition chosen on the website opens in the portal without the patient selecting it again.

---
## ECURA-250 — As a Patient, I should be able to choose my medication option, including its form, from my condition's curated list according to the condition's selection rule, or let the Physician choose, so that my preference is known.

#### AC-EPIC-MED-US-002.1 — Choose own medication or let the physician choose
1. The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose".
2. Choosing "Let my physician choose" lets the patient continue without selecting a medication option.
3. The choice made is saved to the visit and shown to the Physician as the patient's treatment preference.

#### AC-EPIC-MED-US-002.2 — Curated list for the condition only
1. The option list shows only the medications configured for the selected condition in Dr. Perez's CIF list; no other catalogue medications appear.
2. No controlled medication appears as an option for any condition.
3. Each option is one drug-and-form combination (e.g. Macrobid capsule or Macrobid liquid).
4. Each option is shown as a card with name, strength, dosage instructions, duration, formulation and extra information; the selected option is highlighted, and options are not chosen from a dropdown. [Confirmed — E-1102-07, Dr. Perez email]
5. [Needs Clarification — NDCs are supplied in the NDC list v7 (E-1104-01, E-1106-14); what is shown if a listed medication's NDC is missing or discontinued in ScriptSure (11-02 O12)?]

#### AC-EPIC-MED-US-002.3 — Exactly one main option
1. Only one main option can be selected at a time; selecting another option replaces the previous one.
2. Selecting one form of a drug (e.g. liquid) deselects and hides the other form (e.g. pill).
3. Optional additional therapy is not counted as the main option (see EPIC-MED-US-007).
4. [Needs Clarification — the story allows exactly one option; the CIF allows combinations for some conditions (Angular cheilitis "one treatment or a combination"; Facial Acne "maximum of 2 treatments from different categories"; oral and topical for yeast). Which rule applies per condition?]

#### AC-EPIC-MED-US-002.4 — Preference, not a guarantee
1. Before continuing, the patient acknowledges: "I understand my physician may change the medication I selected, or decline to prescribe, if it is not clinically appropriate."
2. The Physician can change the selected medication during review without a patient confirmation step (patient notice is EPIC-NOTIF-US-005).
3. [Needs Clarification — the treatment-step acknowledgement wording comes from the Thinkitive SRS only (Questions Sheet R30 supports the rule; E-1106-06 gives only the submission consent "I understand my clinician may adjust my treatment", EPIC-FUL-US-005)]

#### AC-EPIC-MED-US-002.5 — Strength and Size Selection Rule
1. Each condition's options follow its selection rule: the patient chooses the strength or size from a required dropdown on the option (e.g. tretinoin form and strength; eczema cream vs ointment), the system sets it from the patient's answers (nicotine, ivermectin), or the option has a single strength. [Confirmed — E-1106-03, Dr. Perez email]
2. Eyelash serum 3 mL and 5 mL are separate options. [Confirmed — E-1106-03, Dr. Perez email]
3. The Physician can change strength, form and quantity at approval in every case. [Confirmed — E-1106-03, Dr. Perez email]

---
## ECURA-251 — As a Patient, I should be able to see, for each medication option, how to take it, its common side effects, important precautions and when to stop and seek care, so that I can make an informed choice.

#### AC-EPIC-MED-US-003.1 — Option summary
1. Each medication option shows its strength, form and directions (dose) on the selection screen.
2. Information is available before the patient selects the option.

#### AC-EPIC-MED-US-003.2 — Option details
1. The patient can open a Medication information panel for each option showing how to take it, common side effects, important precautions, and when to stop and seek care. [Confirmed — E-1106-07, Dr. Perez email]
2. Details can be opened for greyed-out options as well as available ones.
3. The information for every option comes from the Medication Master List v7 / CIF v7 "Medication information". [Confirmed — E-1106-07, Dr. Perez email]
4. The same information for the prescribed medication appears in the End of Visit Summary. [Confirmed — E-1106-07, Dr. Perez email]

---
## ECURA-253 — As a Patient, I should be able to declare my drug allergies and current medications or, as a returning patient, confirm or update them, so that unsafe options are ruled out.

#### AC-EPIC-MED-US-004.1 — Declare drug allergies
1. The allergy question lists the condition's platform medications as selectable options and allows other allergies to be typed.
2. A "No known drug allergies" option is available; it is not preselected and cannot be chosen together with any selected or typed allergy. [Confirmed — E-1102-08, Dr. Perez email]
3. The patient cannot continue until at least one allergy or "No known drug allergies" is chosen; the message is "Tell us about any drug allergies, or choose No known drug allergies."
4. A declared allergy, selected or typed, is matched to drug and drug-class keywords and greys out every matching option with the label "Allergy on file" (e.g. sulfa → Bactrim; penicillin → amoxicillin-clavulanate; tetracyclines → doxycycline, minocycline) (see EPIC-MED-US-005). [Confirmed — E-1106-05, E-1106-02, Dr. Perez email]
5. [Needs Clarification — the allergy prompt wording come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-MED-US-004.2 — Declare current medications
1. The patient can enter current medications or choose "No current medications".
2. Allergies and current medications are saved to the patient profile and shown to the Physician on the visit.

#### AC-EPIC-MED-US-004.3 — Returning patient confirms or updates
1. A returning patient sees the previously saved allergies and current medications pre-filled.
2. The question shows: "(For returning patients: Please review and update your previously provided allergy information as needed.)"
3. The patient can confirm the saved lists or change them; changes are saved to the profile and earlier values are kept in the history.
4. A penicillin allergy greys out cephalosporin options only when the reaction was severe (anaphylaxis, swelling, serious skin reaction). [Confirmed — E-1106-05, Dr. Perez email]
5. [Needs Clarification — how the severity of a penicillin reaction is asked, and whether the reaction type is captured for other allergies]

---
## ECURA-259 — As a Patient, I should see only the medication options that are medically safe for me, with unsafe ones greyed out with a short reason, so that I understand my choices and cannot pick an unsafe option.

#### User Story (full text)
As a Patient, I should see only the medication options that are medically safe for me, with options ruled out by my own history (an allergy on file or side effects I had before) greyed out with a short label, an option that worked for me before shown first and one that did not help shown last, so that I understand my choices and cannot pick an unsafe option.
The summary field is shortened because Jira caps it at 255 characters; this paragraph is the verbatim text from the User Stories Sheet (EPIC-MED-US-005).

#### AC-EPIC-MED-US-005.1 — Allergy rules out an option
1. Every medication option that matches an allergy on file is shown greyed out and cannot be selected.
2. The greyed option stays visible in the list; it is not hidden or removed.
3. The greyed option shows the label "Allergy on file". [Confirmed — E-1106-02, Dr. Perez email]
4. A summary line shows how many options are unavailable, e.g. "2 options are unavailable based on your answers".
5. [Needs Clarification — the summary-line wording comes from the Thinkitive SRS and prototype UI only (OQ-s4-13)]
#### AC-EPIC-MED-US-005.2 — Pregnancy or breastfeeding rules out an option
1. Options unsafe in pregnancy or breastfeeding are hidden, not greyed out; safe options stay selectable. [Confirmed — E-1106-02, Dr. Perez email]
2. When no safe option is left, the patient sees a message and cannot submit the visit (EPIC-MED-US-008). [Confirmed — E-1106-02, Dr. Perez email]
3. The hide rules per condition are the HIDES rules listed under each question in CIF v7. [Confirmed — E-1106-02, Dr. Perez email]
4. [Needs Clarification — which hide rules apply to the pregnancy answers "Possibly" and "Trying to conceive" (to be read from CIF v7, OQ-PB-23)]
#### AC-EPIC-MED-US-005.3 — Other intake answers
1. Hide and grey rules are read from configuration per medication, not hard-coded per form (rule setup is EPIC-CFG-US-011).
2. Options ruled out for medical safety — interacting medications, age and health conditions (e.g. Flight Anxiety propranolol, Vaginal Dryness flags) — are hidden. [Confirmed — E-1106-02, Dr. Perez email]
3. [Needs Clarification — when an option is both hidden for medical safety and matches an allergy, it is hidden and no grey label is shown (inferred, OQ-s4-17)]

#### AC-EPIC-MED-US-005.4 — Own history and ordering
1. An option that caused side effects for the patient before is greyed out with the label "Caused side effects before" and cannot be selected. [Confirmed — E-1106-02, Dr. Perez email]
2. An option that worked for the patient before is shown first; an option that did not help is shown last. [Confirmed — E-1106-02, Dr. Perez email]

---
## ECURA-260 — As a Patient, I should be able to add optional additional therapy where configured during treatment selection, so that I can manage symptoms while the main medication works.

#### AC-EPIC-MED-US-007.1 — Offer configured additional therapy
1. Additional therapy options appear only for conditions where they are configured (e.g. Pyridium or a yeast-infection treatment with a UTI antibiotic).
2. Each additional therapy option shows its name, purpose and directions.
3. Additional therapy is optional; the patient can continue without adding any.
4. Additional therapy follows the same hide and grey rules as main options (see EPIC-MED-US-005).

#### AC-EPIC-MED-US-007.2 — Selection and limits
1. A selected additional therapy is saved with the treatment preference and shown to the Physician as patient-selected.
2. The Physician decides whether to prescribe the additional therapy; it is a second prescription on the same visit.
3. [Needs Clarification — maximum number of add-ons: Requirements Summary "maximum one add-on"; SRS "max as configured"; EMR Dev Spec allows up to two prescriptions per visit.]

#### AC-EPIC-MED-US-007.3 — When the add-on is offered
1. Additional therapy is offered in an optional section of the treatment step during intake. [Confirmed — E-1102-07, Dr. Perez email]

---
## ECURA-263 — As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online, so that I am not charged for a visit that will be declined.

#### User Story (full text)
As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, and be able to go back and correct an answer, so that I am not charged and do not submit a visit that will be declined.
The summary field is shortened because Jira caps it at 255 characters; this paragraph is the verbatim text from the User Stories Sheet (EPIC-MED-US-008).

#### AC-EPIC-MED-US-008.1 — No Safe Option Message
1. When the patient's answers hide or grey out every medication option for the condition, the treatment step shows a message that Ecura cannot treat the condition online instead of an option list. [Confirmed — E-1106-02, Dr. Perez email]
2. The patient cannot submit the visit. [Confirmed — E-1106-02, Dr. Perez email]
3. The message appears before the ID, pharmacy and card steps; the patient is not asked for ID, pharmacy or card details.
4. No charge is made.

#### AC-EPIC-MED-US-008.2 — What Care to Seek
1. The message states what type of care the patient should seek.
2. [Needs Clarification — the message wording and the recommended level of care, and whether the CIF v7 referral-urgency column applies (E-1106-11)]

#### AC-EPIC-MED-US-008.3 — Correct an Answer
1. The patient can go back and change an answer; when an option becomes available again, the treatment step shows the option list.

#### AC-EPIC-MED-US-008.4 — Record
1. [Needs Clarification — whether the draft visit record is kept when no safe option is left (OQ-s4-22)]

---
## ECURA-268 — As a Patient, I should be able to read and accept the required consents before I submit my questionnaire, so that I understand the terms of asynchronous care.

#### AC-EPIC-FUL-US-005.1 — Placement
1. The consents come with the questions, before "Submit questionnaire"; payment and final submission follow only if screening passes. [Confirmed — E-1028-10, Dr. Perez email]
2. The submit button on the consent step is disabled until every required statement is ticked; trying to continue shows "Please agree to the required statements to continue."
3. [Needs Clarification — "Please agree to the required statements to continue." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-005.2 — Required statements
1. Under "Please confirm before submitting" the patient must tick all of: "I confirm my answers are accurate"; "I understand this is not for emergency care"; "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."; "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."; "I understand my clinician may adjust my treatment". [Confirmed — E-1106-06 for the last statement, Dr. Perez email]
2. Each legal consent (e.g. payment policy, condition forms) is a checkbox with a link that opens the form for reading.
3. [Needs Clarification — the legal consent forms are pending from Dr. Perez's lawyers (A20); placeholders are used until they arrive. Confirm the final list, wording and whether a single agree-to-all control is allowed (10-26 stepper) when the CIF says "Required to select all".]
4. [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.]

#### AC-EPIC-FUL-US-005.3 — SMS consent
1. An optional SMS consent asks whether the patient wants texts; it is unticked by default.
2. No SMS is sent to a patient who has not given SMS consent; email notices are still sent.
3. Changing SMS consent later is covered by EPIC-NOTIF-US-006.
4. [Needs Clarification — where the optional SMS consent is collected (consent step here; unknown in EPIC-NOTIF-US-006)]

#### AC-EPIC-FUL-US-005.4 — Consent record
1. Each accepted consent is stored with its document version, date and time.
2. Accepted consents appear in Account > Consents (EPIC-PORTAL-US-009).

---
## ECURA-269 — As a Patient, I should be able to review my condition, treatment preference, pharmacy, card and price and submit my visit, so that it reaches the Physician.

#### AC-EPIC-FUL-US-006.1 — Review summary
1. Before submit, the patient sees the condition, treatment preference (chosen medication or "let my physician choose"), pharmacy, card (last 4 digits only) and price.
2. The price shows the visit price for the visit type ($39.99 for a new visit), charged only if the Physician approves; when a work or school note add-on is chosen, its charge is added to the total shown (EPIC-INTAKE-US-011).
3. Health answers cannot be edited here once the questionnaire was submitted.
4. The card is captured after the questionnaire is submitted and passes screening, before the final submission. [Confirmed — E-1028-10, E-1102-02, Dr. Perez email]
5. A bridge refill visit shows $39.99. [Confirmed — E-1029-02, Dr. Perez email]
6. [Needs Clarification — whether a separate review screen is shown before final submission (design: the payment step submits the visit, OQ-PB-16), and whether the patient can go back to change pharmacy or card]

#### AC-EPIC-FUL-US-006.2 — Submit the visit
1. Submit is blocked while any earlier step is unfinished, with a message naming the unfinished step
2. On submit the visit appears in the Physician's queue straight away and the card is not charged; it is charged automatically when the Physician approves. [Confirmed — E-1102-02, Dr. Perez email]
3. The patient sees the submission confirmation (EPIC-PORTAL-US-008); its wording never says the visit is "accepted" or "approved".
4. The patient can message about the visit from submission onward (Structured Messaging stories).
5. [Needs Clarification — the blocking-message wording and the step names come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-006.3 — Submission email
1. A visit submitted during review hours triggers template B1 ("We've received your visit for {condition_name}. A board-certified physician will review it, typically within 2 hours.").
2. A visit submitted outside review hours triggers A2, and on a closed day A3 (see EPIC-INTAKE-US-019).
3. Review hours are 7am–1am ET, 7 days a week. [Confirmed — E-1028-04, Dr. Perez email]

---
## Publishing and Verification Status
Jira updated 2026-11-18: 39/39 stories PUT 204; read-back confirmed every AC ID and the last criterion present; story text above the divider kept (ECURA-62, 68, 77, 83, 92, 110, 113). Run log: replace-run.log (scratchpad). ECURA-220 posted with the account lock as drafted.
