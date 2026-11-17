# Section: Rules Configurations

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal Configuration (`/admin`): Questionnaires (per-answer outcomes), Eligibility (state lists), Content libraries, Medication library, Restrictions.
- **Workflow:** the user opens Configuration → edits a condition's hard-stop rules, flag rules, medication exclusions, state lists or library text → saves a draft → previews → publishes a new version → the website, intake and visit queue use the published version.
- **Roles:** Super Admin (Erica) holds "all configuration and settings". A Physician cannot modify questionnaires. Staff "probably shouldn't have access to" questionnaires (MOM 2026-11-02 §13). Detailed permissions are pending Erica's write-up (A9). The sheet stories say "Provider".
- **Confirmed business rules:**
  - The admin edits these without a Thinkitive release: the condition list, the per-condition state block lists, red/yellow flag criteria and thresholds, medication lists per condition, and pharmacy note text (Requirements Summary L364–365).
  - Hard stops are state, age and sex. They run on the website before account creation, and nothing is stored (MOM 2026-10-26 §2, §3).
  - Age is checked from the date of birth. Only the state question is asked again on return visits (MOM 2026-11-02 §9; MOM 2026-10-29 §10).
  - A red flag declines the visit automatically. The visit stays visible to the provider (MOM 2026-11-02 §9).
  - Each red flag has an urgency of Urgent Care or Emergency, and the highest urgency wins (Questions Sheet R33).
  - Some minor conditions have no red or yellow flags, and they must not be labelled "coming soon" (Questions Sheet R10–R11).
  - The medication list is Erica's per-condition list from the CIF, not the ScriptSure catalogue. No controlled medications are prescribed (MOM 2026-11-02 §12).
  - Ruled-out options are grayed, stay visible and show a reason (Requirements Summary L136–142).
  - The restricted-state list and the launch-state list are independent (Requirements Summary L416).
  - On 2026-10-29 the client accepted Configuration "as shown". That covers per-answer logic (hard stop / red / yellow / green flag) and eligibility: restricted states, per-condition state rules and licence states (MOM 2026-10-29 §13).
- **Conflicts:**
  - **(1) Configurability.** On 2026-10-26 Thinkitive said new hard-stop and red-flag logic needs a code change, and Erica accepted (MOM 2026-10-26 §14, KD 17; transcript 2026-10-26 L372–379). Against that: the 2026-10-29 builder was accepted with per-answer flag logic (MOM 2026-10-29 §13), and the Requirements Summary (L321, L365) also makes flags configurable. The internal check (MOM 2026-10-29 A12) is still open. The AC below follow the newer call and the story text ("without a release"). The SRS (open issue 15) says state, age and sex are configurable and new hard-stop types need a release.
  - **(2) Red-flag handling (digests conflict #2).** In the Questions Sheet (R33) and the 2026-11-02 call (§9), the system declines at submit. The Requirements Summary (L312) instead pre-fills a Rejection Response Library message for the physician to release. This decides what a flag's "linked rejection message" is used for.
  - **(3) Controlled substances (digests conflict #8).** The Pharmacy Toolkit lists lorazepam for Flight Anxiety.
  - **(4) Launch states.** The Requirements Summary (L210) proposes CT, FL, GA, NC, OH, PA, IL, MI, CO, WA. The design shows CA, CT, FL, IA, IL, ME, MI, NC, PA, WI.
  - **(5) Gray out or hide** for some CIF exclusions (CIF Flight Anxiety pp. 116–117).
- **Dependencies / downstream:** questionnaire builder (EPIC-CFG-US-001), draft/publish (EPIC-CFG-US-003), licences (EPIC-CFG-US-018), medication options (EPIC-CFG-US-020), eligibility hard stops (EPIC-ELIG-US-002), referral at submit (EPIC-REF-US-003), gray-out for the patient (EPIC-MED-US-005), message templates (EPIC-MSG-US-003 / -011), user roles (EPIC-USR-US-003).
- **Gaps:**
  - The CIF flag classes are not usable as written: most stops are unclassified, and "soft flag" is undefined (digests conflict #3). Every rule needs classifying before the build.
  - Still pending from the client: the pregnancy gray-out list and NDC IDs (MOM 2026-11-02 A6), and the updated state list (MOM 2026-10-26 A7).
  - The Rejection Library needs attorney review before launch.
  - The design has no FAQ, legal, consent or AVS editor (design audit 08-duplicates).

## Story: EPIC-CFG-US-008 — Hard stop criteria
**Summary:** As a Provider, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors stop on the website.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-008.1 — Hard-Stop Rules per Condition
1. For each condition, the user can see and set which hard stops apply: state, age (18+) and sex assigned at birth.
2. The state hard stop applies to every condition. Its lists are maintained in Eligibility (EPIC-CFG-US-013).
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | State, age, sex hard stops; sex stop for 4 conditions; age from DOB | MOM 2026-10-26 §2 [00:00:00–00:10:00]; MOM 2026-11-02 §9 [00:30:00]; Requirements Summary L207, L213; SRS US-2.4 (allowed sex per condition); SRS open issue 15 |
| .2 | Message per hard stop; verbatim CIF text; state named | CIF digest L143–144, L227–229; project-context Critical Rules ("Exact wording"); Patient AC-EPIC-ELIG-US-002.1 item 5; digests conflict #11 |
| .3 | Draft/publish; no data stored; only state re-asked | MOM 2026-10-26 §3 [00:10:00]; MOM 2026-10-29 §10 [00:30:00], §13 [01:00:00]; MOM 2026-11-02 §9; conflict MOM 2026-10-26 §14 KD 17 vs MOM 2026-10-29 A12 |
| .4 | Super Admin configures; Physician cannot modify questionnaires | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9 |

## Story: EPIC-CFG-US-009 — Red and yellow flag rules
**Summary:** As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note, linked rejection message and, for each red flag, an urgency of Urgent Care or Emergency, without a release, so that clinical logic evolves with real cases.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-009.1 — Define a Flag Rule
1. In a condition's questionnaire, the user can mark an answer option as a red flag or a yellow flag. The other per-answer outcomes are hard stop and green.
2. Each flag rule has a physician note naming what triggered it. The note is shown to the provider on the case.
3. Each red-flag rule has an urgency of Urgent Care or Emergency.
4. Each flag rule can be linked to a rejection message from the Rejection Response Library (EPIC-CFG-US-015).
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Per-answer hard stop / red / yellow / green; physician note; rejection link; urgency; no-flag conditions allowed | MOM 2026-10-29 §13 [01:00:00]; transcript 2026-10-29 L573; Requirements Summary L315; Questions Sheet R10, R33; SRS US-14.3; design /admin#questionnaires (06-matrix-config row "Questionnaire editor", UI) |
| .2 | Silent flags; system declines red flag; highest urgency; yellow continues; all flags shown | MOM 2026-10-26 §4 [00:10:00–00:15:00]; MOM 2026-11-02 §9 [00:25:00], A13; Questions Sheet R33; Requirements Summary L312–318; digests conflict #2 |
| .3 | Configurable without release; versioned | Requirements Summary L321, L365; MOM 2026-10-29 §13; SRS US-14.3; conflict MOM 2026-10-26 §14 KD 17, MOM 2026-10-29 A12 |
| .4 | Roles | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9 |

## Story: EPIC-CFG-US-025 — Count-based flag rules
**Summary:** As a Provider configuring intake rules, I should be able to define a flag that fires when the number of selected answers across one or more questions reaches a threshold, so that aggregate symptom patterns are flagged as the CIF intends.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Count across questions; threshold | Refill CIF Form 3 §1 p9: "Physician review is required before approving a refill if multiple symptoms are present"; traceability REQ-CIF-175, NS-21 (08-recommended-user-stories.md L122–125); dev-feedback review.md L19 |
| .2 | Silent; same display; versioned with questionnaire | MOM 2026-10-26 §4 [00:10:00]; NS-21 AC ("silent to the patient"); SRS US-14.3 |

## Story: EPIC-CFG-US-010 — Yellow flag criteria [Removed]
AC not written — sheet cell left blank. Merged into EPIC-CFG-US-009 (story notes).

## Story: EPIC-CFG-US-011 — Medication exclusion mapping
**Summary:** As a Provider, I should be able to maintain which allergies, pregnancy/lactation status, weight ranges and intake answers rule out each medication, so that unsafe options gray out for the patient with a reason.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-011.1 — Restriction Types
1. The user can maintain restrictions of these types: Allergy, Breastfeeding, Pregnant, Weight range, and Answer to a question.
2. An allergy restriction names the allergy group and the medications it rules out (e.g., Penicillins: Amoxicillin, Amoxicillin-Clavulanate, Penicillin V).
3. A weight-range restriction names the range and the medications it rules out.
4. An answer restriction names a question, the answer (e.g., Kidney disease: Yes) and the medications it rules out.
5. Each restriction has a short reason that is shown to the patient.
6. [Needs Clarification — the weight ranges (design: Under 40 kg / Over 120 kg) and the reason texts are design only; Dr. Perez to confirm.]

#### AC-EPIC-CFG-US-011.2 — Effect for the Patient
1. A medication ruled out by a patient's answers is shown grayed out with its reason. It stays visible and cannot be selected (EPIC-MED-US-005).
2. Where every option for a condition is unsafe in pregnancy or lactation, the finding is a hard stop, not a gray-out, as defined per condition in the CIF.
3. The mappings are read from configuration and not hard-coded per form.
4. [Needs Clarification — the pregnancy gray-out list is only in the UTI HTML; Dr. Perez is adding it to the CIF (MOM 2026-11-02 A6).]
5. [Needs Clarification — the CIF hides some ruled-out drugs (e.g., Flight Anxiety pp. 116–117, "should not appear"); the Requirements Summary says never hide. Gray out or hide?]

#### AC-EPIC-CFG-US-011.3 — Publish and Access
1. Changes take effect only after they are saved and published.
2. [Needs Clarification — the SRS says changes apply to new visits only and open visits keep their snapshot; confirm.]
3. [Needs Clarification — which roles can edit restrictions (Super Admin only?); permissions pending A9.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Restriction types and examples | Story text; design /admin#restrictions (inventory.md L682–709; 06-matrix-config row "Restrictions"), design only for weight values and reasons; SRS US-14.2 (grey-out rule triggers) |
| .2 | Gray, visible, reason; all unsafe = hard stop; configurable | Requirements Summary L136, L139, L142; MOM 2026-11-02 §12 [00:35:00–00:45:00], A6; Patient AC-EPIC-MED-US-005; CIF Flight Anxiety pp. 116–117 (conflict) |
| .3 | Publish; snapshot; roles | SRS US-14.2 AC; MOM 2026-11-02 §13, A9 |

## Story: EPIC-CFG-US-012 — Per-condition state blocks [Removed]
AC not written — sheet cell left blank. Merged into EPIC-CFG-US-013 (story notes).

## Story: EPIC-CFG-US-013 — Manage state lists
**Summary:** As a Provider, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently.
**AC status:** Draft

### C. Acceptance Criteria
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
3. A visitor whose current state is not one the physician is licensed in is also stopped (licences are maintained in EPIC-CFG-US-018).
4. [Needs Clarification — the SRS warns when a published list leaves no allowed state; confirm the warning and its text.]
5. [Needs Clarification — which roles can edit state lists; permissions pending A9.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Restricted list hard stop, nothing stored; 15 states | Requirements Summary L207, L416; MOM 2026-10-26 §2, §3, §13 (A7); MOM 2026-10-29 §13 [01:00:00]; transcript 2026-10-29 L581; EMR Dev Spec §7.3 (15 states); design /admin#eligibility (inventory.md L711, UI) |
| .2 | Per-condition blocks | Requirements Summary L210, L365; MOM 2026-10-29 §13 ("no UTI service in Alabama"); transcript 2026-10-29 L581–583; design /admin#eligibility (UI) |
| .3 | Launch list independent, marketing only | Requirements Summary L210, L416; SRS US-14.4 AC; design /admin#eligibility "Never changes who can be seen" (UI); launch list conflict K8 (story notes) |
| .4 | Draft/publish, one version per tab; unlicensed state = hard stop | Transcript 2026-10-29 L591 ("published audit locked"); design "One version covers every list on this tab" (UI); user decision 2026-11-03 (unlicensed state = hard stop); SRS US-14.4 validation; MOM 2026-11-02 A9 |

## Story: EPIC-CFG-US-015 — Maintain rejection library
**Summary:** As a Provider, I should be able to maintain the Rejection Response Library messages by condition and reason, so that pre-filled rejection text stays accurate.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | By condition and reason; counts | Rejection Response Library digest (L1–20); design /admin#libraries (inventory.md L820; 06-matrix-config row "Content libraries", UI) |
| .2 | Edit; new messages only; review | SRS US-14.7 AC ("Edits apply to new messages only"); story notes (user-stories.md L152); Rejection Library closing note (attorney review) |
| .3 | Pre-filled, editable | Requirements Summary L312; Rejection Library "How to use"; digest observation 1 (free-text reply conflict); project-context Critical Rules (no free-text messaging) |

## Story: EPIC-CFG-US-019 — Maintain content libraries
**Summary:** As a Provider, I should be able to add and edit auto-response templates (with trigger reason, type, conditions, per-course variants and variables), rejection and referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and after-visit summary templates, with preview and version history, so that patient-facing text stays current without a release.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-019.1 — Library List
1. Content libraries list every item with its library, type, conditions, who updated it and when.
2. The user can filter by library and condition and search by wording.
3. The libraries are: auto-response templates, rejection messages, referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and after-visit summary templates.
4. [Needs Clarification — EPIC-CFG-US-024 also covers the FAQ editor; confirm which story owns FAQs, legal pages, consents and AVS templates.]

#### AC-EPIC-CFG-US-019.2 — Auto-Response Templates
1. A template has a title, trigger reason, type, the conditions it applies to, and the message body.
2. The type is one of the response types in the Messaging System Reference, for example sent automatically (intake-routed) or sent for physician review (escalate).
3. The user can insert variables from the defined list (e.g., {patient_name}, {pharmacy_name}, {medication_name}, {rx_ref_number}).
4. A template with an unknown variable cannot be saved. A patient never sees an unfilled variable placeholder.
5. An auto-sent reply is still escalated to the physician.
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Libraries; list, filter, search | SRS US-14.7; design /admin#libraries (06-matrix-config row "Content libraries", UI); MOM 2026-10-29 §13 ("content libraries"); design audit 08-duplicates L60 |
| .2 | Template fields, types, variables; auto-reply still escalated | MOM 2026-11-02 §14 [00:45:00–00:55:00], A7; Messaging System Reference digest §1, §2 (17 variables; "No patient-facing UI should ever display unfilled variable placeholders"); SRS US-14.7 validation (unknown variable); design "New template" (UI) |
| .3 | Pharmacy note ≤210 characters | project-context Critical Rules ("Pharmacy note"); Requirements Summary L365; SRS US-14.7 validation |
| .4 | Preview, version history, new items only | Story text; SRS US-14.7 AC; design audit 08-duplicates L60 (no FAQ/legal/consent/AVS editing) |

## Story: EPIC-CFG-US-024 — Edit patient-facing documents
**Summary:** As a Provider, I should be able to edit the FAQ with preview and version history, so that patient-facing documents stay current without a release.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-024.1 — Edit the FAQ
1. The user can open the FAQ and see its current published version and last change.
2. The user can edit the FAQ and save it as a draft or publish it.
3. Only the published version is shown on the website.

#### AC-EPIC-CFG-US-024.2 — Preview and Version History
1. Before publishing, the user can preview the FAQ as a patient sees it.
2. Version history lists each published version with who published it and when.
3. [Needs Clarification — whether an earlier version can be restored.]
4. [Needs Clarification — not in the current design; the design audit recommends raising this as a design gap. The FAQ content is not in any client document.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Edit, draft/publish | Story text; design audit 07-missing-stories L60–65 (candidate AC); SRS US-14.7 (FAQ library) |
| .2 | Preview, version history; design gap | Story text; design audit 07-missing-stories L63–64; 08-duplicates L60 |

## Story: EPIC-CFG-US-017 — Non-controlled medications only
**Summary:** As a Provider, I should be able to add only non-controlled medications to a condition's medication list, so that no controlled substance is ever offered or prescribed.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-017.1 — Block Controlled Medications
1. A medication in DEA Schedules II–V cannot be added to the medication library or to any condition's medication list.
2. Trying to add one shows a message and the medication is not saved.
3. No controlled medication is offered to a patient or prescribed through the platform, in any phase.
4. [Needs Clarification — the SRS message "Controlled substances can't be added." comes from the Thinkitive SRS only; confirm with Dr. Perez.]
5. [Needs Clarification — how the system knows a medication is scheduled (e.g., from the ScriptSure record linked by NDC ID).]

#### AC-EPIC-CFG-US-017.2 — Source Lists
1. The starting medication lists contain no controlled substance.
2. [Needs Clarification — the Pharmacy Toolkit lists lorazepam for Flight Anxiety, and the Rejection Library mentions benzodiazepines; confirm these are removed (digests conflict #8).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | No controlled substances; Schedules II–V | MOM 2026-11-02 §12 [00:45:00]; transcript 2026-11-02 L237–240; Requirements Summary L50, L399; EMR Dev Spec §7.4 (Ryan Haight Act); SRS US-14.2 validation; design condition editor "Scheduled drugs (Schedules II–V) are blocked in every phase" (UI) |
| .2 | Conflicting source lists | digests 00-index conflict #8; story notes C8 (user-stories.md L154) |

---

# Section: Provider Onboarding

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal sign-in, invitation and password set-up, password reset and change, second factor, and idle sign-out.
- **Workflow:** a Super Admin invites a user → the user sets a password from the invitation → signs in with email, password and a second factor → works → signs out, or is signed out after inactivity. Forgot password resets by email.
- **Roles:** Super Admin (Erica), Physician, Staff, all Phase 1 (MOM 2026-11-02 §13). This replaces the 2026-10-29 "one physician user only" decision (MOM 2026-10-29 §2). Permissions are pending (A9).
- **Confirmed business rules:**
  - Two-factor authentication is mandatory, with no toggle (MOM 2026-10-29 §10, about patients; SRS US-3.6 for providers).
  - Invitations come from Team & access, and the email "invite to set a password" (design, UI).
  - All sign-ins are audited (SRS US-3.6).
  - Disabled users cannot sign in (SRS US-3.6).
- **Conflicts:**
  - Idle timeout: the EMR Dev Spec §7.1 says physician 4 hours of inactivity. The SRS says provider 30 minutes. The story notes chose 30 minutes.
  - The EMR Dev Spec says MFA is "recommended" for physicians. The SRS and the story notes say mandatory.
- **Dependencies / downstream:** user management and roles (EPIC-USR-US-003 / -005), audit log (EPIC-AUDIT-US-001), limits and timers (EPIC-CFG-US-021), patient equivalents (EPIC-AUTH-US-005, -006, -010, -014).
- **Gap:** the design has no provider sign-in, invitation, 2FA or password screens. "Sign out" only shows a toast (05-matrix-provider row "Provider sign-in / 2FA / reset / idle sign-out", BLK). Error texts and limits come only from the Thinkitive SRS, written for patients.

## Story: EPIC-AUTH-US-002 — Sign in and sign out
**Summary:** As a Provider or Staff, I should be able to sign in to the Provider Portal with my email and password and log out when I finish, so that I can reach my work securely.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-002.1 — Sign In
1. The Provider Portal sign-in page shows Email, Password and a Forgot password link (EPIC-AUTH-US-003).
2. An active user who enters a correct email and password continues to the second-factor step (EPIC-AUTH-US-001). After it, the user lands on the page requested or the portal home.
3. A wrong email or password shows "Email or password is incorrect." and does not reveal which field was wrong.
4. A disabled user cannot sign in.
5. Every sign-in is recorded in the audit log.
6. [Needs Clarification — the error text and the landing page come from the Thinkitive SRS only (US-3.3, applied to providers by US-3.6); confirm with Dr. Perez.]

#### AC-EPIC-AUTH-US-002.2 — Failed Attempts
1. After 5 failed attempts the account is locked for 15 minutes with "Too many attempts. Try again in 15 minutes or reset your password."
2. [Needs Clarification — the 5-attempt / 15-minute lockout comes only from the Thinkitive SRS; confirm for provider users.]

#### AC-EPIC-AUTH-US-002.3 — Sign Out
1. Sign out is available from the header menu.
2. Signing out ends the session. Pressing Back or opening a portal URL afterwards shows the sign-in page, not portal data.
3. Sign-out is recorded in the audit log.
4. Automatic sign-out after inactivity is EPIC-AUTH-US-011.

#### AC-EPIC-AUTH-US-002.4 — Role-Based Access After Sign-In
1. After sign-in the user sees only what the role allows. Staff cannot see prescribing actions. A Physician cannot see analytics or the ledger.
2. [Needs Clarification — full permissions per role pending Erica's write-up (A9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Email/password, mandatory 2FA, disabled users, sign-ins audited | SRS US-3.6 (FR, AC); SRS US-3.3 validations (labelled SRS); story notes (user-stories.md L156) |
| .2 | 5 attempts / 15-minute lock | SRS US-3.3 validations (Thinkitive only, no client source) |
| .3 | Sign out; audit entry | SRS US-3.3 AC; design header menu "Sign out → Signed out of the physician portal" (05-matrix-provider L43, UI); design audit log "Signed out" entry (06-matrix-config row "Audit coverage", UI); merged EPIC-AUTH-US-013 |
| .4 | Role limits | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9; SRS US-3.6 AC |

## Story: EPIC-AUTH-US-003 — Forgot Password
**Summary:** As a Provider or Staff, I should be able to reset my password by email when I forget it, so that I can regain access without support.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-003.1 — Request a Reset Link
1. Forgot password on the sign-in page asks for the user's email address.
2. After submit, the same confirmation message shows whether or not a provider-portal account exists for that email.
3. A reset link is emailed only when an active account exists for that email.
4. [Needs Clarification — the confirmation message text; no source gives it.]

#### AC-EPIC-AUTH-US-003.2 — Set a New Password
1. The link opens a screen with new and confirm password fields.
2. The new password must have at least 8 characters, including a capital letter, a number and a symbol. A mismatch shows "Passwords don't match."
3. After a reset the user signs in with the new password, and the old password no longer works. The second factor is still required.
4. The reset link is valid for 60 minutes and works once. An expired link shows "This link has expired. Request a new one."
5. [Needs Clarification — the password rule, link validity and messages come from the Thinkitive SRS patient stories (US-3.2, US-3.4) only; confirm they apply to provider users.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Same message whether or not the email exists | SRS US-3.4 (patient; labelled SRS); Patient AC-EPIC-AUTH-US-006.1 |
| .2 | Password rules, 60-minute single-use link | SRS US-3.2, US-3.4 (patient); Patient AC-EPIC-AUTH-US-006.2–.3; 2FA SRS US-3.6 |

## Story: EPIC-AUTH-US-004 — Set Password
**Summary:** As a Provider or Staff, I should be able to set my password from my invitation, so that I can activate my account.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-004.1 — Invitation Email
1. When a Super Admin invites a user from Team & access, the user gets an email invitation to set a password.
2. The invitation link opens a set-password screen for that user's account.
3. [Needs Clarification — invitation email wording and sender; no source gives them.]

#### AC-EPIC-AUTH-US-004.2 — Set Password and Activate
1. The user enters a new password and confirms it. The password rules are as in EPIC-AUTH-US-003.2.
2. After the password is set, the account status changes from Invited to Active.
3. [Needs Clarification — whether the second factor is set up at this step, and with which method (see EPIC-AUTH-US-001).]

#### AC-EPIC-AUTH-US-004.3 — Expired or Used Invitation
1. An expired invitation shows "This invite has expired. Ask the practice owner to resend it."
2. The Super Admin can resend an invitation.
3. [Needs Clarification — how long an invitation stays valid; the message comes from the Thinkitive SRS only.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Invite from Team & access | SRS US-3.6, US-14.9; design /admin#team "Send invite — They get an email invite to set a password" (06-matrix-config row "Team & access", UI); MOM 2026-11-02 §13 (user management in Phase 1) |
| .2 | Invited → Active | SRS US-3.6 entity (status Invited, Active, Disabled) |
| .3 | Expired invite text; resend | SRS US-3.6 validations; SRS US-14.9 FR (resend) |

## Story: EPIC-AUTH-US-011 — Sign out after inactivity
**Summary:** As a Provider or Staff, I should be able to be signed out automatically after a period of inactivity, so that an unattended session cannot expose patient records.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-011.1 — Idle Timeout
1. A provider-portal session with no activity for the set idle period ends automatically.
2. After the timeout, any portal action or page refresh shows the sign-in page and no patient data.
3. [Needs Clarification — the idle period: the EMR Dev Spec §7.1 says 4 hours for physicians, while the SRS and the story notes say 30 minutes; confirm the value and whether it is set in Configure limits and timers (EPIC-CFG-US-021).]

#### AC-EPIC-AUTH-US-011.2 — Unsaved Work
1. [Needs Clarification — whether a warning is shown before the timeout, whether the user can extend the session, and what happens to an unsaved chart note or prescription edit.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Idle sign-out; value conflict | EMR Dev Spec §7.1 (digests/emr-dev-spec.md L183, "physician 4 hours"); SRS US-3.6 FR and NFR ("30 min provider"); story notes (user-stories.md L159); dev-feedback review.md L20; SRS US-3.6 ("all sign-ins audited") |
| .2 | Warning / unsaved work | No source |

## Story: EPIC-AUTH-US-012 — Change Password
**Summary:** As a Provider or Staff, I should be able to change my password from within the Provider Portal, so that I can keep my account secure.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-012.1 — Change Password
1. A signed-in user can change the password from the Provider Portal account area.
2. The new password must meet the rules in EPIC-AUTH-US-003.2. A mismatch between new and confirm password shows "Passwords don't match."
3. After a successful change the user can sign in only with the new password.
4. The change is recorded in the audit log.
5. [Needs Clarification — where the option sits (the design has no provider account screen; the header menu has "Profile & licensure"), whether the current password or a second-factor code is required first, and whether other sessions are ended.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Change password in portal; rules; audit | Story text; story notes "Not in the design (no provider account screen)" (user-stories.md L160); 05-matrix-provider L43–44 (UI); SRS US-3.2 rules; SRS US-15.3 (sign-ins and changes audited); Patient AC-EPIC-AUTH-US-014 |

## Story: EPIC-AUTH-US-013 — Log Out [Removed]
AC not written — sheet cell left blank. Merged into EPIC-AUTH-US-002 (story notes).

## Story: EPIC-AUTH-US-001 — Second-factor sign-in
**Summary:** As a Provider or Staff, I should be able to confirm my sign-in with a second factor, so that a stolen password alone cannot open patient records.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-001.1 — Mandatory Second Factor
1. Every provider-portal user (Super Admin, Physician, Staff) must complete a second factor after a correct email and password.
2. There is no setting to turn the second factor off.
3. Sign-in is not completed and no portal data is shown until the correct code is entered.
4. [Needs Clarification — the second-factor method (SMS code, email code or authenticator app) (dev-feedback 2026-11-04).]

#### AC-EPIC-AUTH-US-001.2 — Wrong or Expired Code
1. A wrong code shows "That code isn't right." and the user can try again.
2. A code expires after 10 minutes.
3. [Needs Clarification — the message and the 10-minute expiry come from the Thinkitive SRS patient 2FA story (US-3.5) only; the number of wrong codes allowed is not stated.]

#### AC-EPIC-AUTH-US-001.3 — Re-Authentication
1. [Needs Clarification — the EMR Dev Spec §7.1 requires re-authentication before approving a prescription; confirm whether this is a second-factor prompt and which story owns it.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 2FA mandatory for provider users, no toggle | SRS US-3.6 ("Two-factor is mandatory") and NFR ("provider 2FA mandatory"); MOM 2026-10-29 §10 [00:30:00], A9 (2FA not optional); transcript 2026-10-29 L367; story notes "Mandatory for all provider users"; EMR Dev Spec §7.1 ("MFA recommended", conflict) |
| .2 | Wrong code text, 10-minute expiry | SRS US-3.5 validations (patient; Thinkitive only) |
| .3 | Re-authentication before approving | EMR Dev Spec §7.1 (digests/emr-dev-spec.md L184) |

---

# Section: Audit Logs

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** system-wide audit logging, the Configuration → Audit log screen (`/admin#audit`), and the per-visit audit trail.
- **Workflow:** every user or system action on patient data, cases, billing, configuration or sign-in writes an audit entry → a permitted user opens the Audit log → filters by date range, category or search → opens an entry → exports for compliance review. On a visit, the provider sees that visit's trail.
- **Roles:** "System" writes entries. Who may view the log is not stated. A Physician cannot see analytics or the ledger (MOM 2026-11-02 §13), and the story notes say "Physician access to full log open". Permissions are pending (A9).
- **Confirmed business rules:**
  - The audit log categories All, Case actions, Billing and refunds, Configuration and Record access were accepted. The data is still under internal verification (MOM 2026-11-02 §7).
  - All PHI access is logged (Requirements Summary L363; EMR Dev Spec §7.1).
  - The log is append-only: no row is ever updated or deleted. It uses server time and records IP and user agent for physician actions (EMR Dev Spec §2 AUDIT_LOG).
  - Prescription changes keep the original prescription and an audit trail of all changes (Questions Sheet R29).
  - The visit trail covers patient input, system auto-population and provider approval or changes (ERICA - Asynchronous Telemedicine §7).
- **Conflict:** retention. The EMR Dev Spec §7.2 says audit logs are permanent. The SRS US-15.3 and the story say at least 6 years. "Permanent" meets "at least 6 years", but the policy must be confirmed.
- **Dependencies / downstream:** every module that writes entries (queue and decisions, e-prescribing, payments and refunds, configuration, sign-in), user roles (EPIC-USR-US-003).
- **Gap:** the design has no export and no previous/new values (08-duplicates L62), and no provider-side visit audit trail. The patient portal has an Activity tab.

## Story: EPIC-AUDIT-US-001 — Record all audit events
**Summary:** As a System, I should record an audit entry for every view or change of patient data, clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUDIT-US-001.1 — Events Recorded
1. An audit entry is written for every view of patient data (record access), including opening a case or a patient record.
2. An audit entry is written for every change of patient data.
3. An audit entry is written for every clinical decision: approve, reject, refer, request clarification, escalate, chart signed.
4. An audit entry is written for every prescription sent, changed or cancelled. The original prescription is kept.
5. An audit entry is written for every charge (successful or failed), every refund request and decision, and every refund.
6. An audit entry is written for every sign-in and sign-out. [Needs Clarification — whether failed sign-in attempts are also recorded.]
7. An audit entry is written for every configuration change and publish.
8. Actions by patients and by the system (e.g., automatic decline, card charged by the system) are recorded as well as provider actions.

#### AC-EPIC-AUDIT-US-001.2 — Entry Content
1. Each entry records the time (server time), the user and role (or Patient / System), the action, the category, the record (patient, case or configuration item), and details.
2. For a change, the entry records the previous and the new value.
3. For provider actions, the entry records IP address and device / user agent.
4. Each entry has a unique entry ID.
5. Card details appear only as brand and last four digits (e.g., "Visa •••• 4242").
6. [Needs Clarification — whether the previous/new values of a PHI field are stored in full in the audit log.]

#### AC-EPIC-AUDIT-US-001.3 — Categories
1. Each entry belongs to one category: Case actions, Billing and refunds, Configuration, or Record access.
2. [Needs Clarification — the category of sign-in events (the design files "Signed out" under Record access) and of patient-data changes.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Views, changes, decisions, Rx, charges, refunds, sign-ins, configuration | Requirements Summary L363 ("audit logging of all PHI access"); EMR Dev Spec §2 AUDIT_LOG, §7.1 ("Read access to PHI must be logged"); SRS US-15.3, US-3.6 ("all sign-ins audited"); Questions Sheet R29 (Rx changes, original preserved); design audit coverage (06-matrix-config row "Audit coverage", UI) |
| .2 | Entry fields; server time; IP and user agent | EMR Dev Spec §2 AUDIT_LOG (digests/emr-dev-spec.md L56); SRS US-15.3 entity; design entry drawer "Entry ID AU-…" (UI); card last four per design "Visa •••• 4242" (UI); PCI rule SRS NFR |
| .3 | Categories | MOM 2026-11-02 §7 [00:15:00–00:20:00]; transcript 2026-11-02 L128–129; design /admin#audit (inventory.md L970, UI) |

## Story: EPIC-AUDIT-US-004 — View and export audit log
**Summary:** As a Provider, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUDIT-US-004.1 — View the Log
1. Configuration → Audit log lists entries newest first, with time, user and role, action, category, record and details.
2. The record links to the patient, case or configuration item.
3. Selecting an entry opens its details, including the entry ID.
4. The list is paginated with a rows-per-page choice.

#### AC-EPIC-AUDIT-US-004.2 — Filter and Search
1. The user can choose a date range (e.g., Last 30 days).
2. Category chips All, Case actions, Billing and refunds, Configuration and Record access filter the list, and each shows its count for the range.
3. The user can search by user, patient, case ID or action.
4. [Needs Clarification — the date-range options other than "Last 30 days"; design only.]

#### AC-EPIC-AUDIT-US-004.3 — Previous and New Values
1. For a change entry, the details show the previous value and the new value of each changed field.
2. [Needs Clarification — not in the 2026-11-03 design (design gap).]

#### AC-EPIC-AUDIT-US-004.4 — Export
1. The user can export the entries of the current filter for compliance review.
2. [Needs Clarification — the export format (CSV per PRD §9.7 for reports); export is not in the 2026-11-03 design.]

#### AC-EPIC-AUDIT-US-004.5 — Access
1. A Super Admin can view and export the audit log.
2. [Needs Clarification — whether a Physician or Staff can view the full log or only their own entries; permissions pending A9.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Table columns; record link; entry drawer; pagination | Design /admin#audit (inventory.md L969–1014; 06-matrix-config row "Audit log", UI); MOM 2026-11-02 §7 [00:20:00] |
| .2 | Date range, category chips with counts, search | MOM 2026-11-02 §7 (categories accepted); SRS US-15.3 ("Searchable by patient, user, date"); design (UI) |
| .3 | Previous/new values | Story text; SRS US-15.3 entity (before/after values); design gap 08-duplicates L62 |
| .4 | Export | Story text; SRS US-15.3 ("export for compliance"); story sourceRef PRD §9.7 (CSV); design gap 08-duplicates L62 |
| .5 | Access | MOM 2026-11-02 §13, A9; story notes "Physician access to full log open" (user-stories.md L170) |

## Story: EPIC-AUDIT-US-006 — Visit audit trail
**Summary:** As a Provider, I should be able to see a visit's audit trail of patient input, system auto-populated items and my acknowledgment, changes and decision, so that I can confirm how the visit was handled.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUDIT-US-006.1 — Trail on the Visit
1. From a visit, the provider can open that visit's audit trail.
2. The trail shows the patient's submission and any later patient input (e.g., clarification answers).
3. The trail shows items the system filled in automatically (e.g., the chart note from the answers, the pre-filled prescription and pharmacy).
4. The trail shows the provider's chart-review acknowledgment, each change (e.g., prescription edited), and the decision, each with the user and time.
5. The trail shows system outcomes on the visit (e.g., declined at submit for a red flag, card charged, prescription sent).
6. [Needs Clarification — not in the 2026-11-03 provider design; where the trail is shown on the case, and whether it is the audit log filtered to the visit.]

#### AC-EPIC-AUDIT-US-006.2 — Read-Only
1. The visit trail cannot be edited from the visit.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patient input, auto-population, provider approval/changes | ERICA - Asynchronous Telemedicine §7 (04-client-vision, L153–159); acknowledgment gate prototypes digest L2039–2045 and design case acknowledgment (05-matrix-provider L19, UI); chart note auto-populated MOM 2026-10-29 §13; red-flag decline MOM 2026-11-02 §9 |
| .2 | Read-only | EMR Dev Spec §2 AUDIT_LOG (append-only) |

## Story: EPIC-AUDIT-US-008 — Protect audit log
**Summary:** As a System, I should keep audit entries append-only for at least 6 years, block every user from editing or deleting them, and limit audit log access to permitted roles, so that the audit trail can be trusted.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-AUDIT-US-008.1 — Append-Only
1. Audit entries can only be added. No entry is ever updated or deleted.
2. No user, Super Admin included, has an edit or delete action for audit entries in the portal.
3. An attempt to change or delete an entry through the API is refused.

#### AC-EPIC-AUDIT-US-008.2 — Retention
1. Audit entries are kept for at least 6 years.
2. [Needs Clarification — the EMR Dev Spec §7.2 says audit logs are kept permanently; confirm the retention policy (at least 6 years, or permanent).]

#### AC-EPIC-AUDIT-US-008.3 — Restricted Access
1. Only roles permitted to view the audit log can open Configuration → Audit log or export it. Other roles do not see the tab.
2. A user without permission who opens the audit log URL directly is refused, and no entries are shown.
3. [Needs Clarification — which roles are permitted; permissions pending Erica's write-up (A9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Append-only; no edit/delete | EMR Dev Spec §2 AUDIT_LOG ("append-only. No row is ever updated or deleted"); SRS US-15.3 AC ("Logs can't be edited or deleted by any user") |
| .2 | At least 6 years vs permanent | SRS US-15.3 AC ("minimum 6 years"); story notes "Was 'permanently'; minimum 6 years" (user-stories.md L172); EMR Dev Spec §7.2 ("Audit logs: permanent") |
| .3 | Access limited to permitted roles | Story text; Requirements Summary L363 (role-based access); MOM 2026-11-02 §13, A9 |
