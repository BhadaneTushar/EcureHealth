# Jira AC review — ECURA-20 / 21 / 22 / 24 (2026-11-17)

Exact text that will be written to each Jira story description (below any story text already there). Local-only business logic and traceability are in the per-epic AC-ECURA-*.md files.

---
# ECURA-22 — Condition Catalogue

## ECURA-44 — As a Provider, I should be able to add, edit and archive the conditions offered on the website, so that I control my service lines without a release.
*EPIC-CFG-US-004*

#### AC-EPIC-CFG-US-004.1 — Conditions List
1. The Conditions list shows each condition with its category, medications, intake version, status and price.
2. The list can be searched by name or synonym, filtered by category and by status (All, Live, Coming soon, Archived), and sorted.

#### AC-EPIC-CFG-US-004.2 — Add and Edit
1. The user can add a condition with a name and category, and edit an existing condition.
2. Changes are saved as a draft and appear on the website only when published, without a release.
3. [Needs Clarification — the required fields for a new condition; a new condition that needs new hard-stop / red-flag logic may need a Thinkitive code change (MOM 2026-10-26 KD 17, A23)]

#### AC-EPIC-CFG-US-004.3 — Status and Archive
1. Each condition has one status: Live, Coming soon or Archived.
2. A Live condition is offered on the website; a Coming soon condition shows a notify-me page and cannot be started; an Archived condition is no longer shown to patients.
3. Archiving keeps the condition's history; visits already submitted are unchanged.
4. A condition with no red or yellow flags can be Live; missing flags never make a condition Coming soon.
5. [Needs Clarification — "opens a notify-me page" for Coming soon is design only; whether an archived condition can be restored]

## ECURA-47 — As a Provider, I should be able to set the price for each condition, so that patients see the right price before they start.
*EPIC-CFG-US-005*

#### AC-EPIC-CFG-US-005.1 — Price per Condition
1. Each condition has a new-visit price set in the condition editor.
2. The initial price for acute conditions is $39.99.
3. The price is flat: no tiered pricing and no discounted return-visit pricing.
4. [Needs Clarification — refill visit price $49.99 (Requirements Summary) vs $39.99 (Dev Spec, design); work/school note add-on price still open (A21)]

#### AC-EPIC-CFG-US-005.2 — Shown Before the Patient Starts
1. The condition page and the visit flow show the configured price and that it is charged only if the physician approves.
2. A price change applies without a release.
3. [Needs Clarification — whether a price change applies to visits already submitted or only to visits started after the change]

## ECURA-50 — As a Provider, I should be able to map each condition to its questionnaire and medication list, so that the correct workflow runs for each condition.
*EPIC-CFG-US-006*

#### AC-EPIC-CFG-US-006.1 — Questionnaire Mapping
1. Each condition is linked to one questionnaire (its CIF); the Conditions list shows the linked intake and its version.
2. A patient who starts a condition's visit gets that condition's published questionnaire.
3. [Needs Clarification — whether a Live condition must have a published questionnaire; the design shows "Standard" for some conditions — what it means]

#### AC-EPIC-CFG-US-006.2 — Medication Mapping
1. Each condition is linked to medications from the medication library; only linked medications are offered for that condition.
2. Only medications from Dr. Perez's per-condition list are linked; the ScriptSure catalogue is not used as the list.

#### AC-EPIC-CFG-US-006.3 — Return Visits
1. When the patient has a prior visit for the condition and the condition is set for a simplified return, the return questionnaire is loaded; otherwise the full intake.
2. [Needs Clarification — how the return questionnaire is mapped (one return engine with condition-specific blocks per Requirements Summary L251)]

## ECURA-53 — As a Provider, I should be able to edit a condition's patient-facing description and medication list, so that patients know what to expect before they start.
*EPIC-CFG-US-007*

#### AC-EPIC-CFG-US-007.1 — Description
1. The user can edit the condition's patient-facing description; the published text appears on the condition page without a release.
2. Clinical wording is stored exactly as supplied.
3. [Needs Clarification — the design says clinical wording changes "are proposed to Dr. Perez"; confirm whether edits need her approval before publishing]

#### AC-EPIC-CFG-US-007.2 — Medications Shown on the Website
1. The user can choose which of the condition's medications are shown on the website and set their order.
2. Each shown medication displays its name, form and strength.
3. The medication list is visible before sign-up, intake and payment.
4. Controlled (Schedule II–V) medications cannot be added.

## ECURA-56 — As a Provider, I should be able to set for each condition whether clinical photos are required and how many.
*EPIC-CFG-US-022*

#### AC-EPIC-CFG-US-022.1 — Clinical Photos
1. Each condition has a "clinical photos required" setting.
2. When required, the user sets the number of photos, the label (view) of each and the guidance shown to the patient.
3. Conditions without the setting skip the photo step (EPIC-FUL-US-007).
4. [Needs Clarification — the design has only the on/off switch; count, views and guidance editing are not shown]

#### AC-EPIC-CFG-US-022.2 — Simplified Return Period
1. The user sets the period (for example 12 months) within which a returning patient for the condition gets the shorter return questionnaire.
2. A returning patient outside the period, or for a condition without the setting, gets the full intake.

#### AC-EPIC-CFG-US-022.3 — Recurrence Limit
1. The user can set a recurrence limit as a number of visits within a window (for example 3 visits in 12 months), or leave it empty.
2. A patient who reaches the limit sees a clinical explanation and a referral to in-person care, not a system error, and is not charged.
3. [Needs Clarification — which conditions have a limit and its value (CIF gives soft flags only, e.g. UTI 3+ and yeast 4+ in 12 months); whether the count is from Ecura's prior visits or the patient's answer]

#### AC-EPIC-CFG-US-022.4 — Apply Without Release
1. Visit-rule changes apply to new visits without a release, after publishing.

## ECURA-59 — As a Provider, I should be able to add and remove the everyday words and synonyms a condition can be found by, so that patients reach the right condition when they search in their own words.
*EPIC-CFG-US-023*

#### AC-EPIC-CFG-US-023.1 — Edit Search Terms
1. The user can add and remove search terms (synonyms and symptom words) on a condition.
2. [Needs Clarification — duplicate handling, limits on term length or count, and whether the same term may point to several conditions]

#### AC-EPIC-CFG-US-023.2 — Website Search Uses the Terms
1. A website search for a saved term returns the condition.
2. A removed term no longer returns the condition.
3. Changes apply without a release once published.

## ECURA-62 — As a Provider, I should be able to add, edit, reorder and deactivate medications in a shared medication library
*EPIC-CFG-US-020* · **Changed:** Added per-condition directions / directions from answers (Jira story text ECURA-62).

#### AC-EPIC-CFG-US-020.1 — Library List
1. The Medication library lists each medication with name, strength and form, NDC, default directions, quantity and refills, linked conditions and status.
2. The list can be searched by medication or generic name.

#### AC-EPIC-CFG-US-020.2 — Add and Edit
1. The user can add a medication by NDC and set its name, strength, form, default directions, quantity, refills, duration, first-line role and linked conditions.
2. Directions are set per linked condition. Where the CIF says so, the directions are worked out from the patient's intake answers instead.
3. Each medication is linked to the ScriptSure medication by its NDC ID.
4. Only medications from Dr. Perez's list are added; controlled medications cannot be added.
5. [Needs Clarification — which conditions work out directions from the answers, and the rule for each (CIF).]
6. [Needs Clarification — what "Look up" by NDC queries (ScriptSure or another source) and what it fills in; handling of a missing or discontinued NDC (O12); NDC IDs pending from Dr. Perez (A6)]

#### AC-EPIC-CFG-US-020.3 — Reorder and Deactivate
1. The user can change the order of a condition's medications.
2. The user can deactivate a medication; a deactivated medication is no longer offered for new visits.
3. [Needs Clarification — whether changes apply to new visits only (story history note from SRS only); whether a deactivated medication can be reactivated]

#### AC-EPIC-CFG-US-020.4 — Restrictions
1. A medication can carry restrictions (allergy, pregnancy, breastfeeding, weight, answer to a question) that hide it or gray it out for the patient with a reason, as set on each restriction (EPIC-CFG-US-011 / ECURA-83).
2. [Needs Clarification — pregnancy gray-out list pending from Dr. Perez (A6)]

## ECURA-65 — As a Provider, I should be able to add, rename, and re-categorize condition categories and subcategories without a release, so that website navigation stays current.
*EPIC-CFG-US-014*

#### AC-EPIC-CFG-US-014.1 — Categories and Subcategories
1. The user can add a category, rename it and add subcategories under it.
2. The user can move a condition to another category or subcategory.
3. The categories list shows each category with its condition count and last change (by whom and when).

#### AC-EPIC-CFG-US-014.2 — Website Navigation
1. Category and subcategory changes appear in the website navigation without a release.
2. The initial categories are Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints; Skin, Hair & Nails has two subgroup levels.
3. [Needs Clarification — whether a category can be removed or hidden, and what happens to its conditions; the design adds "Refills" and "Notes" categories]

---
# ECURA-21 — Intake Form / Questionnaire Builder

## ECURA-68 — As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types
*EPIC-CFG-US-001*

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
2. Each hard-stop / red-flag outcome is set to an urgency, Urgent Care or Emergency; when several are triggered, the highest urgency decides the recommendation.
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

## ECURA-71 — As a Provider, I should be able to preview a questionnaire, publish a new version and see its version history, so that in-progress visits finish on the version they started.
*EPIC-CFG-US-003*

#### AC-EPIC-CFG-US-003.1 — Preview
1. The user can open a patient preview of the draft questionnaire, showing the questions as patients see them.
2. The preview does not create a visit or store answers.
3. [Needs Clarification — whether the preview runs the show-if rules and outcomes or only shows the questions]

#### AC-EPIC-CFG-US-003.2 — Draft and Publish
1. Saving a draft does not change what patients see.
2. Publishing creates a new version number; new visits started after publishing use the new version.
3. A visit already in progress finishes on the version it started with.
4. Each submitted visit stores the questionnaire version used, and its answers are never changed after submission.

#### AC-EPIC-CFG-US-003.3 — Version History
1. The user can see the questionnaire's versions with version number, who changed it and when.
2. Each publish is recorded in the audit log under Configuration.
3. [Needs Clarification — whether an older version can be viewed in full or restored]

---
# ECURA-24 — Rules Configurations

## ECURA-74 — As a Provider, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors stop on the website.
*EPIC-CFG-US-008*

#### AC-EPIC-CFG-US-008.1 — Hard-Stop Rules per Condition
1. For each condition, the user can see and set which hard stops apply: state, age (18+) and sex assigned at birth.
2. The state hard stop applies to every condition. Its lists are maintained in Eligibility (EPIC-CFG-US-013 / ECURA-86).
3. The age hard stop stops a visitor whose date of birth gives an age under 18.
4. The sex hard stop is set per condition with the allowed sex at birth. It applies to UTI, yeast infection and bacterial vaginosis (female) and to erectile dysfunction (male).
5. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65, raised in Patient Portal AC-EPIC-ELIG-US-002.2): can they be set here, and are they checked from the date of birth?]
6. [Needs Clarification — the SRS (open issue 15) says new hard-stop types beyond state, age and sex need a release; confirm.]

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

## ECURA-77 — As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note,
*EPIC-CFG-US-009*

#### AC-EPIC-CFG-US-009.1 — Define a Flag Rule
1. In a condition's questionnaire, the user can mark an answer option as a red flag or a yellow flag. The other per-answer outcomes are hard stop and green.
2. Each flag rule has a physician note naming what triggered it. The note is shown to the provider on the case.
3. Each red-flag rule has an urgency of Urgent Care or Emergency.
4. Each flag rule can be linked to a rejection message from the Rejection Response Library (EPIC-CFG-US-015 / ECURA-89).
5. A condition can be published with no red or yellow flag rules.
6. [Needs Clarification — the 2026-11-03 design offers per-answer outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen (call 911) and has no yellow-flag option in the edit panel; confirm the final outcome list and whether "Recommended care" is a third urgency (Dr. Perez's table also lists "OB/GYN or appropriate in-person provider").]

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

## ECURA-80 — As a Provider configuring intake rules, I should be able to define a flag that fires when the number of selected answers across one or more questions reaches a threshold, so that aggregate symptom patterns are flagged as the CIF intends.
*EPIC-CFG-US-025*

#### AC-EPIC-CFG-US-025.1 — Define a Count Rule
1. The user can create a flag rule that names a set of answer options from one or more questions of the same condition and a threshold number.
2. The rule fires when the number of those options the patient selected is equal to or greater than the threshold.
3. Answers below the threshold do not raise this flag. They are still shown in the intake.
4. The rule has a physician note naming the pattern (e.g., "multiple symptoms of undertreated hypothyroidism").
5. [Needs Clarification — can a count-based flag be a red flag, a yellow flag or an advisory, or only one type? (dev-feedback 2026-11-04)]
6. [Needs Clarification — the threshold for "multiple symptoms" (Refill CIF Form 3 §1) is not stated; Dr. Perez to give it.]

#### AC-EPIC-CFG-US-025.2 — Behaviour
1. The patient is not told that a count-based flag fired.
2. A fired count-based flag shows on the case like any other flag of its type (EPIC-CFG-US-009.2).
3. Count-based rules are saved and published with the questionnaire version (EPIC-CFG-US-009.3).

## ECURA-83 — As a Provider, I should be able to maintain which allergies (by drug and drug class), pregnancy/lactation status, age, weight ranges
*EPIC-CFG-US-011* · **Changed:** Added drug-class allergy, Age, Interacting medication and the per-rule hide / gray-out setting (Jira story text ECURA-83). Hide-vs-gray conflict resolved by the Jira story text (configurable per rule).

#### AC-EPIC-CFG-US-011.1 — Restriction Types
1. The user can maintain restrictions of these types: Allergy (by drug or by drug class), Pregnant, Breastfeeding, Age, Weight range, Interacting medication, and Answer to a question.
2. An allergy restriction names the drug or the drug class and the medications it rules out (e.g., Penicillins: Amoxicillin, Amoxicillin-Clavulanate, Penicillin V).
3. An age restriction names the age range and the medications it rules out.
4. A weight-range restriction names the range and the medications it rules out.
5. An interacting-medication restriction names the medication the patient already takes and the medications it rules out.
6. An answer restriction names a question, the answer (e.g., Kidney disease: Yes) and the medications it rules out.
7. Each restriction is set either to hide the ruled-out medications or to gray them out, and has a short reason that is shown to the patient when grayed out.
8. [Needs Clarification — the weight ranges (design: Under 40 kg / Over 120 kg) and the reason texts are design only; the age ranges and interacting-medication pairs come from the CIF per condition; Dr. Perez to confirm.]

#### AC-EPIC-CFG-US-011.2 — Effect for the Patient
1. A medication ruled out by a patient's answers is hidden or shown grayed out with its reason, as set on the restriction. A grayed-out medication stays visible and cannot be selected (EPIC-MED-US-005).
2. Where every option for a condition is unsafe in pregnancy or lactation, the finding is a hard stop, not a gray-out, as defined per condition in the CIF.
3. The mappings are read from configuration and not hard-coded per form.
4. [Needs Clarification — the pregnancy gray-out list is only in the UTI HTML; Dr. Perez is adding it to the CIF (MOM 2026-11-02 A6).]
5. Where the CIF says a ruled-out drug "should not appear" (e.g., Flight Anxiety pp. 116–117), its restriction is set to hide; otherwise it is set to gray out.

#### AC-EPIC-CFG-US-011.3 — Publish and Access
1. Changes take effect only after they are saved and published.
2. [Needs Clarification — the SRS says changes apply to new visits only and open visits keep their snapshot; confirm.]
3. [Needs Clarification — which roles can edit restrictions (Super Admin only?); permissions pending A9.]

## ECURA-86 — As a Provider, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently.
*EPIC-CFG-US-013*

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
3. [Needs Clarification — the launch list differs between the Requirements Summary (CT, FL, GA, NC, OH, PA, IL, MI, CO, WA) and the design (CA, CT, FL, IA, IL, ME, MI, NC, PA, WI); which is correct, and where is it used (website text, Dashboard "Launch states" switch)?]

#### AC-EPIC-CFG-US-013.4 — Publish and Access
1. Changes to any list on the Eligibility tab are saved as a draft and applied only when published. One version covers every list on the tab.
2. The tab shows the published version.
3. A visitor whose current state is not one the physician is licensed in is also stopped (licences are maintained in EPIC-CFG-US-018 / ECURA-119).
4. [Needs Clarification — the SRS warns when a published list leaves no allowed state; confirm the warning and its text.]
5. [Needs Clarification — which roles can edit state lists; permissions pending A9.]

## ECURA-89 — As a Provider, I should be able to maintain the Rejection Response Library messages by condition and reason, so that pre-filled rejection text stays accurate.
*EPIC-CFG-US-015*

#### AC-EPIC-CFG-US-015.1 — Library List
1. The user can list rejection messages filtered by condition and searched by wording.
2. Each message shows its condition, its rejection reason, its wording, and who last updated it and when.
3. The library is loaded from Dr. Perez's Rejection Response Library verbatim (46 condition sections, 271 rejection rows).
4. [Needs Clarification — the library header says 50 conditions but has 46 sections; Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note have none.]

#### AC-EPIC-CFG-US-015.2 — Add and Edit
1. The user can add a message for a condition and reason, and edit an existing message.
2. A saved change is used for rejections created after the change. Messages already sent are not changed.
3. The user can preview a message before saving.
4. [Needs Clarification — the story notes say the wording is read-only in the design and changes are "proposed to Dr. Perez and published as a version"; confirm who can edit and whether a publish step is needed.]
5. [Needs Clarification — the library must have attorney review before launch; confirm which version is loaded at go-live.]

#### AC-EPIC-CFG-US-015.3 — Use in a Rejection
1. When the provider rejects a visit, the message for the condition and the chosen reason is pre-filled in an editable field.
2. [Needs Clarification — every library message invites a free-text reply ("you may reply to this message"), which conflicts with the no-free-text messaging rule; confirm the wording.]

## ECURA-92 — As a Provider, I should be able to add and edit auto-response templates (with trigger reason, type, conditions, per-course variants
*EPIC-CFG-US-019*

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
7. [Needs Clarification — Dr. Perez's autoresponder template document is pending (MOM 2026-11-02 A7); confirm the starting template set.]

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

## ECURA-95 — As a Provider, I should be able to edit the FAQ with preview and version history, so that patient-facing documents stay current without a release.
*EPIC-CFG-US-024*

#### AC-EPIC-CFG-US-024.1 — Edit the FAQ
1. The user can open the FAQ and see its current published version and last change.
2. The user can edit the FAQ and save it as a draft or publish it.
3. Only the published version is shown on the website.

#### AC-EPIC-CFG-US-024.2 — Preview and Version History
1. Before publishing, the user can preview the FAQ as a patient sees it.
2. Version history lists each published version with who published it and when.
3. [Needs Clarification — whether an earlier version can be restored.]
4. [Needs Clarification — not in the current design; the design audit recommends raising this as a design gap. The FAQ content is not in any client document.]

## ECURA-98 — As a Provider, I should be able to add only non-controlled medications to a condition's medication list, so that no controlled substance is ever offered or prescribed.
*EPIC-CFG-US-017*

#### AC-EPIC-CFG-US-017.1 — Block Controlled Medications
1. A medication in DEA Schedules II–V cannot be added to the medication library or to any condition's medication list.
2. Trying to add one shows a message and the medication is not saved.
3. No controlled medication is offered to a patient or prescribed through the platform, in any phase.
4. [Needs Clarification — the SRS message "Controlled substances can't be added." comes from the Thinkitive SRS only; confirm with Dr. Perez.]
5. [Needs Clarification — how the system knows a medication is scheduled (e.g., from the ScriptSure record linked by NDC ID).]

#### AC-EPIC-CFG-US-017.2 — Source Lists
1. The starting medication lists contain no controlled substance.
2. [Needs Clarification — the Pharmacy Toolkit lists lorazepam for Flight Anxiety, and the Rejection Library mentions benzodiazepines; confirm these are removed (digests conflict #8).]

---
# ECURA-20 — Settings

## ECURA-101 — As a Provider, I should be able to view and edit my profile details, including NPI, credentials and the signature image used on notes, so that prescriptions and notes use my current credentials.
*EPIC-USR-US-001*

#### AC-EPIC-USR-US-001.1 — View and Edit Own Profile
1. A signed-in clinician can open their own profile from the header menu (Profile & licensure).
2. The profile shows and lets the clinician edit: name, credentials and NPI.
3. Save changes stores the edits; Cancel discards them.
4. [Needs Clarification — the design profile also has photo, board certification and bio, and has no NPI field (NPI appears only in Team & access); confirm the profile field list and which fields are required]
5. [Needs Clarification — whether a clinician can change their own NPI, or only the Super Admin can]

#### AC-EPIC-USR-US-001.2 — Signature Image
1. The clinician can upload a signature image to the profile.
2. The stored signature image is the one placed in the [Physician Signature Image] field of work/school notes.
3. [Needs Clarification — accepted file types and size; whether the per-approval signature pad (Draw / Type) in the design replaces or uses the stored image — see EPIC-DEC-US-019]

#### AC-EPIC-USR-US-001.3 — Credentials on Documents
1. Notes and prescriptions issued after a profile change use the updated name, credentials, NPI and signature.
2. The work/school note shows the physician NPI and the licence state and number for the patient's state.
3. [Needs Clarification — whether documents already issued keep the details they were issued with (assumed, not stated); whether profile changes are audit-logged in the Configuration category]

## ECURA-104 — As a Provider, I should be able to view and edit the practice profile, so that practice details on prescriptions and documents stay current.
*EPIC-USR-US-002*

#### AC-EPIC-USR-US-002.1 — View and Edit Practice Profile
1. An authorised user can open the practice profile and edit its details.
2. Saved changes appear on prescriptions and documents generated after the change.
3. [Needs Clarification — the practice profile fields (no source lists them; the design has no practice-profile screen)]
4. [Needs Clarification — who may edit it: the story says Provider; MOM 2026-11-02 §13 gives all configuration and settings to the Super Admin]

#### AC-EPIC-USR-US-002.2 — Practice Contact on Prescriptions
1. The prescription's pharmacy section carries the practice contact information and a fax number, taken from the practice profile.
2. [Needs Clarification — confirm the fax number and contact details are held in the practice profile rather than the physician profile]

## ECURA-107 — As a Super Admin, I should be able to invite, edit and disable Provider and Staff users and set their role, so that access matches the practice team.
*EPIC-USR-US-003*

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
2. [Needs Clarification — whether more than one Super Admin is allowed; whether a Nurse practitioner role exists (seen in design audit entries only). Adding a second Physician conflicts with Requirements Summary L41 "One physician reviews every case"; the 2-Nov call is newer]
3. [Needs Clarification — whether user invites, role changes and disables are audit-logged in the Configuration category]

## ECURA-110 — As a Super Admin, I should be able to set what Super Admin, Provider and Staff users can each see and do, so that team members only reach the information their role needs
*EPIC-USR-US-005*

#### AC-EPIC-USR-US-005.1 — Clinical Decisions
1. Only a clinician user can approve, reject, refer or request clarification on a visit and release a prescription.
2. [Needs Clarification — no source states Staff's visit-decision or prescription permissions (only the design note "Staff makes no clinical decisions", UI); confirm Staff have no visit-decision or prescription actions. Detailed permissions pending Erica's write-up (MOM 2026-11-02 §13, A9)]
3. [Needs Clarification — Erica is both Super Admin and the physician; confirm the Super Admin account also holds the clinician permissions]

#### AC-EPIC-USR-US-005.2 — Super Admin Only
1. Only the Super Admin can change questionnaires.
2. The Super Admin can see the analytics Dashboard and the ledger.
3. A Physician sees the questionnaire answers on visits and can message patients, but has no edit access to questionnaires and no Dashboard or ledger.
4. [Needs Clarification — Erica excluded only the Physician from the Dashboard and the ledger (MOM 2026-11-02 §13); confirm whether Staff can see them. Detailed permissions pending A9]
5. [Needs Clarification — refund roles: Questions Sheet R6 says refunds are approved and initiated only by an authorised administrator, while refund requests sit in the Physician's visit queue (EPIC-QUEUE-US-006, EPIC-PAY-US-002; MOM 2026-11-02 §3). Confirm which roles can see and approve refunds]

#### AC-EPIC-USR-US-005.3 — Staff Access
1. Staff can see the patient details needed to contact the pharmacy.
2. [Needs Clarification — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303); confirm Staff cannot see questionnaire answers]
3. [Needs Clarification — the exact patient fields Staff see; whether Staff see messages, payments or the condition]

#### AC-EPIC-USR-US-005.4 — Setting Permissions
1. Access is enforced on the server, not only by hiding screens: a user without a permission who requests the data or action is refused.
2. [Needs Clarification — whether permissions are fixed per role or set per user; the design shows five switches per user (Review & decide visits — always on; Message patients; View patient records; Edit catalogue & questionnaires; Manage team & billing) — design only. Detailed permissions pending Erica's write-up (A9)]
3. [Needs Clarification — EMR Dev Spec §7.1 "Physicians can only access patients assigned to them": does a Physician see every patient or only assigned ones?]

## ECURA-113 — As a Provider, I should be able to set my review hours (start and end time) and mark days as closed
*EPIC-CFG-US-016* · **Changed:** Added website / Patient Portal display of review hours (Jira story text ECURA-113).

#### AC-EPIC-CFG-US-016.1 — Review Hours
1. The user can set the review hours (from and to) and the days of the week they apply, in a stated timezone.
2. Hours may end after midnight (for example 7am to 1am ET, "next day").
3. The initial review hours are 7am to 1am ET.
4. [Needs Clarification — which days the 7am–1am ET hours apply (open item in the New Auto-Response Templates; MOM 2026-11-02 O8)]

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
6. [Needs Clarification — the "ETA shown" text ("typically within 2 hours") and how {review_eta} is calculated are design / template detail; confirm with Dr. Perez]

## ECURA-116 — As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic.
*EPIC-USR-US-004*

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
3. [Needs Clarification — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9); confirm questionnaire answers are hidden from Staff]

## ECURA-119 — As a Provider, I should be able to keep my licences and their expiry dates up to date and see which are expiring, so that eligibility, approvals and my credentials page stay correct.
*EPIC-CFG-US-018*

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

## ECURA-122 — As a Provider, I should be able to set the limits and timers that control visits and accounts, so that policy changes need no release.
*EPIC-CFG-US-021*

#### AC-EPIC-CFG-US-021.1 — Settings and Initial Values
1. The limits and timers are held as settings with these initial values: clarification closes after 72 hours with reminders at 24 and 48 hours; the refund option shows for 48 hours after approval; bridge refills are limited to two per condition in 12 months; work/school notes may be backdated up to 3 days and requested within 5 days of the visit.
2. [Needs Clarification — the full list of configurable limits and timers; also candidates: message window (7 days, start point open), unreviewed-visit expiry (not set), session timeouts (physician 4 h, patient 2 h, EMR Dev Spec)]

#### AC-EPIC-CFG-US-021.2 — Change Without Release
1. An authorised user can change a limit or timer value and save it; the new value applies without a release.
2. [Needs Clarification — whether a change applies to visits already running (for example a clarification already sent) or only to new ones; allowed ranges for each value]
3. [Needs Clarification — who may change them: the story says Provider; MOM 2026-11-02 §13 gives configuration and settings to the Super Admin]

#### AC-EPIC-CFG-US-021.3 — Audit
1. Each change is recorded in the audit log under Configuration with the user and time.
2. [Needs Clarification — whether the audit entry also holds the old and new values]
