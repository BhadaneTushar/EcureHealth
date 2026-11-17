# Section: Settings

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — own profile and licences (`/physician/profile`), practice profile, team and role access (`/admin#team`), review hours (`/admin#hours`), Staff patient support, and limits and timers.
- **Workflow:** Super Admin (Erica) signs in → Configuration → Team & access invites a Physician or Staff user and sets the role → the invited user sets a password from the email → each clinician keeps their profile, signature and licences current → review hours and closed days drive the patient after-hours notice and the after-hours / closed-day templates → Staff update patient contact details and pharmacy for patients who call.
- **Roles:** Super Admin (Erica: all configuration and settings), Physician (same clinical access as Erica, with questionnaire and messaging access; cannot modify questionnaires or see analytics or the ledger), Staff (patient information needed to contact the pharmacy; no questionnaire access) (MOM 2026-11-02 §13). Detailed permissions are pending Erica's write-up (A9). The sheet's "Provider" means the clinician user.
- **Confirmed business rules:** user management with three roles is in Phase 1 (MOM 2026-11-02 §13, reverses MOM 2026-10-29 §2 and §13 "no roles and permissions in this version"); Erica can update her own details in the portal (MOM 2026-10-29 §2); review hours are 7am to 1am ET and feed {review_hours} / {reopen_time} (New Auto-Response Templates p1); a visit started outside review hours shows a warning and the questionnaire stays available (MOM 2026-11-02 §8); the patient's current state must be one the physician is licensed in, otherwise a website hard stop (user decision 2026-11-03); the licensure check is required before transmission (EMR Dev Spec §7.3–7.4); clarification closes at 72 h with reminders at 24 h and 48 h (Questions Sheet R24–R25); the refund option shows for 48 h after approval (MOM 2026-11-02 §3).
- **Design-only detail (design capture 2026-11-03, UI evidence):** Profile & licensure (photo, name, credentials, board certification, signature upload, bio, licences table with expiring badges and a "Public" switch); Team & access (Provider / Staff filters, invite with five permission switches); Review hours (30-minute steps, day toggles, timezone, "Hours shown", "ETA shown", closures with dates and internal reason). No practice-profile screen, no Staff patient-edit screen and no limits-and-timers screen exist in the design.
- **Conflicts:** (1) a second Physician user conflicts with "One physician reviews every case. No delegation to NPs or PAs" (Requirements Summary L41); the 2-Nov call is newer and wins, noted for the client. (2) Several settings stories name "Provider", while the 2-Nov call gives all configuration and settings to the Super Admin. (3) EMR Dev Spec §7.1 "Physicians can only access patients assigned to them" vs a shared practice queue — not discussed.
- **Dependencies / downstream:** eligibility (licensed states), public credentials page (EPIC-WEB-US-011), after-hours notice (EPIC-INTAKE-US-019), auto-response templates, work/school note template (signature, NPI, licence), prescriptions (practice contact and fax), audit log, sign-in (EPIC-AUTH-US-004 invite).
- **Gaps:** the per-licence "Show on the public credentials page" switch and the per-approval signature pad are in the design with no story (design audit C-7, C-10); the practice profile has no source listing its fields.

## Story: EPIC-USR-US-001 — Profile
**Summary:** As a Provider, I should be able to view and edit my profile details, including NPI, credentials and the signature image used on notes, so that prescriptions and notes use my current credentials.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Erica can update her own details in the portal | MOM 2026-10-29 §2 [00:00:00]; design capture 2026-11-03 /physician/profile and header menu (UI) |
| .2 | Signature image on notes | Ecura-Work-School-Note-Template-Fields.pdf ([Physician Signature Image]); design /physician/profile "Upload signature" (UI); design audit C-7 (signature pad) |
| .3 | NPI and licence on the note | Ecura-Work-School-Note-Template-Fields.pdf (NPI, License State + Number); story history user-stories.md L120 |

## Story: EPIC-USR-US-002 — Practice
**Summary:** As a Provider, I should be able to view and edit the practice profile, so that practice details on prescriptions and documents stay current.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-USR-US-002.1 — View and Edit Practice Profile
1. An authorised user can open the practice profile and edit its details.
2. Saved changes appear on prescriptions and documents generated after the change.
3. [Needs Clarification — the practice profile fields (no source lists them; the design has no practice-profile screen)]
4. [Needs Clarification — who may edit it: the story says Provider; MOM 2026-11-02 §13 gives all configuration and settings to the Super Admin]

#### AC-EPIC-USR-US-002.2 — Practice Contact on Prescriptions
1. The prescription's pharmacy section carries the practice contact information and a fax number, taken from the practice profile.
2. [Needs Clarification — confirm the fax number and contact details are held in the practice profile rather than the physician profile]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Practice profile editable | Story text; design audit 05-matrix-provider L45 (no screen, NC) |
| .2 | Contact info and fax on the prescription | MOM 2026-10-29 §14 [01:05:00] |

## Story: EPIC-USR-US-003 — Manage team and access
**Summary:** As a Super Admin, I should be able to invite, edit and disable Provider and Staff users and set their role, so that access matches the practice team.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Team list; Super Admin controls access | MOM 2026-11-02 §13 [00:45:00–01:00:00]; transcript 2026-11-02 L318–319; design /admin#team (UI) |
| .2 | Invite by email to set a password; NPI + licences | Design /admin#team Add user (design only) |
| .3 | Edit, disable | Story text; audit log append-only EMR Dev Spec §2 AUDIT_LOG |
| .4 | Three roles in Phase 1; one-physician rule | MOM 2026-11-02 §13, A9, A10, O9; MOM 2026-10-29 §2 (superseded); Requirements Summary L41 |

## Story: EPIC-USR-US-005 — Control what each role can access
**Summary:** As a Super Admin, I should be able to set what Super Admin, Provider and Staff users can each see and do, so that team members only reach the information their role needs. Only the Provider role can decide visits and release prescriptions. Only the Super Admin can change questionnaires and see analytics and the ledger. Staff never sees questionnaire answers but can see the patient details needed to contact the pharmacy.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-USR-US-005.1 — Clinical Decisions
1. Only a clinician user can approve, reject, refer or request clarification on a visit and release a prescription.
2. Staff have no visit-decision or prescription actions.
3. [Needs Clarification — Erica is both Super Admin and the physician; confirm the Super Admin account also holds the clinician permissions]

#### AC-EPIC-USR-US-005.2 — Super Admin Only
1. Only the Super Admin can change questionnaires.
2. Only the Super Admin can see the analytics Dashboard and the ledger (transactions and refunds).
3. A Physician sees the questionnaire answers on visits and can message patients, but has no edit access to questionnaires and no Dashboard or ledger.

#### AC-EPIC-USR-US-005.3 — Staff Access
1. Staff can see the patient details needed to contact the pharmacy.
2. Staff cannot see questionnaire answers.
3. [Needs Clarification — the exact patient fields Staff see; whether Staff see messages, payments or the condition]

#### AC-EPIC-USR-US-005.4 — Setting Permissions
1. Access is enforced on the server, not only by hiding screens: a user without a permission who requests the data or action is refused.
2. [Needs Clarification — whether permissions are fixed per role or set per user; the design shows five switches per user (Review & decide visits — always on; Message patients; View patient records; Edit catalogue & questionnaires; Manage team & billing) — design only. Detailed permissions pending Erica's write-up (A9)]
3. [Needs Clarification — EMR Dev Spec §7.1 "Physicians can only access patients assigned to them": does a Physician see every patient or only assigned ones?]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Prescription needs the physician's decision | Requirements Summary L41; story text; design "Staff makes no clinical decisions" (UI) |
| .2 | Physician cannot modify questionnaires or see analytics/ledger | MOM 2026-11-02 §13 [00:45:00–01:00:00]; transcript 2026-11-02 L303 |
| .3 | Staff: patient info for the pharmacy, no questionnaire access | MOM 2026-11-02 §13; transcript 2026-11-02 L303 |
| .4 | Role-based access; RBAC at the API layer | Requirements Summary L363; EMR Dev Spec §7.1; design /admin#team permissions (design only); MOM 2026-11-02 A9, O9 |

## Story: EPIC-CFG-US-016 — Review hours and closed days
**Summary:** As a Provider, I should be able to set my review hours and mark days as closed, so that patients are told when their visit or message will be reviewed.
**AC status:** Draft

### C. Acceptance Criteria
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
4. A change to review hours or closures takes effect without a release.
5. [Needs Clarification — the "ETA shown" text ("typically within 2 hours") and how {review_eta} is calculated are design / template detail; confirm with Dr. Perez]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 7am–1am ET; days open | New Auto-Response Templates (27-Oct-2026) p1 "How to use", p2 open items; MOM 2026-10-29 §13 [01:00:00]; transcript 2026-10-29 L591; MOM 2026-11-02 O8; design /admin#hours (UI) |
| .2 | Closed day reply | New Auto-Response Templates A3 p3; design /admin#hours closures (UI) |
| .3 | Variables from review hours settings; after-hours warning | New Auto-Response Templates p1 variables, A1, A2; MOM 2026-11-02 §8 [00:20:00–00:25:00] |

## Story: EPIC-USR-US-004 — Update patient details
**Summary:** As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic.
**AC status:** Draft

### C. Acceptance Criteria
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
2. Staff see only the patient details their role allows (EPIC-USR-US-005); questionnaire answers are not shown.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Staff hold patient info to help with the pharmacy | MOM 2026-11-02 §13; transcript 2026-11-02 L303; no design screen (05-matrix-provider L46) |
| .2 | Pharmacy change only before submission | MOM 2026-11-02 §5 [00:15:00]; MOM 2026-11-02 §11 (ScriptSure list) |
| .3 | Resend activation | Story text; Patient AC EPIC-AUTH-US-016.3 (open question) |
| .4 | Changes audit-logged | Story history user-stories.md L124 (SRS US-13.3); EMR Dev Spec §2 AUDIT_LOG, §7.1 |

## Story: EPIC-CFG-US-018 — Manage physician licences
**Summary:** As a Provider, I should be able to keep my licences and their expiry dates up to date and see which are expiring, so that eligibility, approvals and my credentials page stay correct.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Licence table; one record | Design /physician/profile and /admin#eligibility (UI); design audit 08-duplicates L9; MOM 2026-10-29 §13 (physician license states) |
| .2 | Expiring badge | Design /physician/profile "2 expiring", "117 days" (UI); dev-feedback review.md L16 (open question) |
| .3 | Unlicensed state = hard stop; check before transmission | User decision 2026-11-03 (supersedes Requirements Summary L285 queue alert); EMR Dev Spec §7.3–7.4; Patient AC EPIC-ELIG (L128, L144) |
| .4 | Credentials page | Patient AC EPIC-WEB-US-011.2; design audit C-10 |

## Story: EPIC-CFG-US-021 — Configure limits and timers
**Summary:** As a Provider, I should be able to set the limits and timers that control visits and accounts, so that policy changes need no release.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 72 h, 24/48 h reminders; 48 h refund; 2 refills/12 months; note limits | Questions Sheet R24–R25; MOM 2026-11-02 §3 [00:10:00]; MOM 2026-10-29 §9 [00:25:00], §11 [00:35:00]; user decision 2026-11-03 (backdate 3 days); EMR Dev Spec §7.1; MOM 2026-10-29 O2 |
| .2 | No release for policy changes | Story text; Requirements Summary L365; no design screen (06-matrix-config "Visit limits & timers —") |
| .3 | Configuration audit category | MOM 2026-11-02 §7 / Feature #14 (audit log categories) |

---

# Section: Intake Form / Questionnaire Builder

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** Configuration → Questionnaires (`/admin#questionnaires`): category → condition → questionnaire editor with draft, preview, publish and versions.
- **Workflow:** open a category → open a condition's questionnaire → edit steps and questions (text, helper text, short review label, answer type, options, per-answer outcome and patient message) → preview as the patient → save draft → publish a new version → new visits use the new version; visits in progress finish on theirs.
- **Roles:** only the Super Admin can change questionnaires; a Physician cannot modify them; Staff have no questionnaire access (MOM 2026-11-02 §13). The stories say "Provider".
- **Confirmed business rules:** questions and new conditions are configurable by the client in the provider portal (MOM 2026-10-26 §14); per-answer logic hard stop / red flag / yellow flag / green flag shown and accepted (MOM 2026-10-29 §13 [01:00:00]); draft / publish with versioning (MOM 2026-10-29 §13); the client's condition sheet (CIF) is the production content (MOM 2026-10-26 §13; 2026-10-29 §13); each red-flag hard stop has an urgency (Urgent Care or Emergency), the highest wins, and the patient is never told which answer triggered it (Questions Sheet R33); some conditions have no red or yellow flags (Questions Sheet R10); clinical text is reproduced verbatim from the CIF (project-context Critical Rules); stored responses are never altered after submission and carry the CIF version (EMR Dev Spec §2).
- **Conflict:** MOM 2026-10-26 §14 (KD 17): new hard-stop / red-flag logic needs a Thinkitive code change; MOM 2026-10-29 design: per-answer flags editable and publishable. Still open (MOM 2026-11-02 A23; digests conflict #9). Client comment on EPIC-CFG-US-001: "Can I create my own questions and add Hard-stops?"
- **Design-only detail:** 18-step list with built-in steps (eligibility, allergies, medication history, treatment preference, review, identity, pharmacy, work/school note, pay); question types Single / Multiple choice, Built-in step, Allergy checklist, Conditional; answer outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen (call 911) each with patient-facing title and message; "Patient preview"; "Published v1.4".
- **Dependencies:** condition catalogue (EPIC-CFG-US-004/006), referral page (In-Person Care Recommendation), queue flags, photos (EPIC-CFG-US-022), eligibility hard stops (EPIC-CFG-US-008).

## Story: EPIC-CFG-US-001 — Build a questionnaire
**Summary:** As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types, show-if rules, answer outcomes (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit) with the message the patient sees, and photo requirements, so that intake changes need no developer.
**AC status:** Draft

### C. Acceptance Criteria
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
1. A questionnaire can include a photo request with its label and instructions; photo rules per condition are set in EPIC-CFG-US-022.
2. [Needs Clarification — whether photo requirements are edited in the questionnaire or in the condition's visit rules (both named in stories)]

#### AC-EPIC-CFG-US-001.5 — Access and Content
1. Only the Super Admin can edit questionnaires; a Physician and Staff cannot.
2. Clinical wording from the CIF is stored exactly as entered.
3. Edits are saved as a draft and reach patients only when published (EPIC-CFG-US-003).

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Question text, helper text, short review label, single/multiple, options | MOM 2026-10-29 §13 [00:55:00–01:00:00]; transcript 2026-10-29 L571–573; design /admin#questionnaires (UI) |
| .2 | Show-if | Story text; design "Conditional" type (design only) |
| .3 | Per-answer hard stop / red / yellow / green; urgency, highest wins, trigger not disclosed; no-flag conditions | MOM 2026-10-29 §13; Questions Sheet R33, R10; project-context Critical Rules (yellow flag); MOM 2026-10-26 §14 [01:15:00], transcript 2026-10-26 L362–379; MOM 2026-11-02 A23; digests 00-index conflict #9 |
| .4 | Photo request | Story text; CIF Library (photo questions); design audit 06-matrix-config |
| .5 | Physician cannot modify questionnaires; verbatim wording; draft/publish | MOM 2026-11-02 §13; project-context Critical Rules "Exact wording"; MOM 2026-10-29 §13 |

## Story: EPIC-CFG-US-002 — Preview form [Removed]
AC not written — sheet cell left blank. Merged into EPIC-CFG-US-003.

## Story: EPIC-CFG-US-003 — Preview and publish questionnaires
**Summary:** As a Provider, I should be able to preview a questionnaire, publish a new version and see its version history, so that in-progress visits finish on the version they started.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patient preview | Design /admin#questionnaires "Patient preview" (UI); story history user-stories.md L129 (merged CFG-US-002) |
| .2 | Draft/publish with versioning; responses keep their version | MOM 2026-10-29 §13 [00:55:00]; transcript 2026-10-29 L569; EMR Dev Spec §2 VISITS (cif_version, cif_responses never altered); story text |
| .3 | Versions, last change by whom; audit | Design questionnaire list "version, last change" (UI); MOM 2026-11-02 §7 audit categories |

---

# Section: Condition Catalogue

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** Configuration → Conditions (`/admin#conditions`), condition editor, Medication library (`/admin#medications`), categories (`/admin#questionnaires` categories).
- **Workflow:** add or edit a condition → set name, category, price, status, visit rules, description, search synonyms and the medications shown on the website → map its questionnaire → save draft / publish → the website and intake use it without a release. Medications live in one shared library linked to conditions by NDC.
- **Roles:** configuration belongs to the Super Admin (MOM 2026-11-02 §13). The stories say "Provider".
- **Confirmed business rules:** condition list, metadata, category assignment and naming, medication lists per condition are editable without a release (Requirements Summary L203, L365); conditions can be added, edited and archived (Requirements Summary L383); statuses Live / Coming soon / Archived (MOM 2026-10-29 §13); a condition without red or yellow flags is not labelled "coming soon" (Questions Sheet R11); flat $39.99 acute price, charged on approval only, no tiered or discounted return-visit pricing (Requirements Summary L67); seven specific patient-facing categories, Skin, Hair & Nails with two levels (Requirements Summary L191–197); medication list = Dr. Perez's per-condition CIF list, linked to ScriptSure by NDC, no controlled medications (MOM 2026-11-02 §12); medications visible before signup, intake or payment (Requirements Summary L44); return visits load the simplified questionnaire only when the condition is set for it; recurrence limits redirect to in-person care with no charge (Requirements Summary L251–252).
- **Conflicts:** refill price $49.99 (Requirements Summary L67) vs $39.99 (Dev Spec, design); new hard-stop / red-flag logic for a new condition needs a code change (MOM 2026-10-26 §14) vs configurable (10-29 design) — A23.
- **Design-only detail:** conditions list (search by name or synonym, category filter, status tabs, sortable columns incl. intake version and price); editor fields "New visit price — Charged only if the physician approves", "Clinical photos required" switch, "Simplified return visit within", "Recurrence limit", description note "Clinical wording is stored exactly as supplied; changes are proposed to Dr. Perez", synonym chips, website medications with move up/down and "Scheduled drugs (Schedules II–V) are blocked"; Medication library with NDC Look up, strength, unit, form, directions, quantity, refills, duration, Role First-line, Conditions, Restrictions, Edit / Deactivate.
- **Overlap:** the medication list appears in EPIC-CFG-US-006 (mapping), EPIC-CFG-US-007 (patient-facing list) and EPIC-CFG-US-020 (library). AC below split it: library = what exists; 006 = which apply to the condition; 007 = order and display on the website.
- **Dependencies:** website and condition pages (EPIC-WEB-US-001/006/012), questionnaires (EPIC-CFG-US-001/003), eligibility, ScriptSure e-prescribing, restrictions (EPIC-CFG-US-011), controlled block (EPIC-CFG-US-017), return and recurrence (EPIC-RET-US-003).
- **Gaps:** missing or discontinued NDC handling (MOM 2026-11-02 O12); pregnancy gray-out list pending (A6).

## Story: EPIC-CFG-US-004 — Manage conditions
**Summary:** As a Provider, I should be able to add, edit and archive the conditions offered on the website, so that I control my service lines without a release.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Conditions list | Design /admin#conditions (UI) |
| .2 | Add/edit without release; draft/publish | Requirements Summary L203, L365, L383; MOM 2026-10-26 §14 [01:15:00]; MOM 2026-10-29 §13 [00:55:00]; transcript 2026-10-29 L555, L569 |
| .3 | Live / Coming soon / Archived; no "coming soon" for no-flag conditions | MOM 2026-10-29 §13; transcript 2026-10-29 L555; Questions Sheet R10–R11; design condition editor (UI) |

## Story: EPIC-CFG-US-005 — Set condition pricing
**Summary:** As a Provider, I should be able to set the price for each condition, so that patients see the right price before they start.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-005.1 — Price per Condition
1. Each condition has a new-visit price set in the condition editor.
2. The initial price for acute conditions is $39.99.
3. The price is flat: no tiered pricing and no discounted return-visit pricing.
4. [Needs Clarification — refill visit price $49.99 (Requirements Summary) vs $39.99 (Dev Spec, design); work/school note add-on price still open (A21)]

#### AC-EPIC-CFG-US-005.2 — Shown Before the Patient Starts
1. The condition page and the visit flow show the configured price and that it is charged only if the physician approves.
2. A price change applies without a release.
3. [Needs Clarification — whether a price change applies to visits already submitted or only to visits started after the change]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | $39.99 acute; $49.99 refill; flat | Requirements Summary L67; digests 00-index conflict #6; MOM 2026-10-29 §13 (visit price); design condition editor "New visit price" (UI); MOM 2026-11-02 A21 |
| .2 | Price stated on the first screen; charged on approval | Requirements Summary L220, L67; Patient AC EPIC-WEB-US-006.2 |

## Story: EPIC-CFG-US-006 — Map condition to form
**Summary:** As a Provider, I should be able to map each condition to its questionnaire and medication list, so that the correct workflow runs for each condition.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Each condition has its own CIF | Requirements Summary L76; design /admin#conditions "Intake UTI-CIF v1.4" (UI) |
| .2 | Erica's CIF list only | MOM 2026-11-02 §12 [00:35:00–00:45:00]; transcript 2026-11-02 L244–253 |
| .3 | Return routing | Requirements Summary L251; MOM 2026-10-29 §13 (simplified return visit) |

## Story: EPIC-CFG-US-007 — Manage patient-facing content
**Summary:** As a Provider, I should be able to edit a condition's patient-facing description and medication list, so that patients know what to expect before they start.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-007.1 — Description
1. The user can edit the condition's patient-facing description; the published text appears on the condition page without a release.
2. Clinical wording is stored exactly as supplied.
3. [Needs Clarification — the design says clinical wording changes "are proposed to Dr. Perez"; confirm whether edits need her approval before publishing]

#### AC-EPIC-CFG-US-007.2 — Medications Shown on the Website
1. The user can choose which of the condition's medications are shown on the website and set their order.
2. Each shown medication displays its name, form and strength.
3. The medication list is visible before sign-up, intake and payment.
4. Controlled (Schedule II–V) medications cannot be added.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patient-facing content; exact wording | MOM 2026-10-29 §13; transcript 2026-10-29 L557; project-context Critical Rules "Exact wording"; design condition editor (UI) |
| .2 | Medications on the website; visible before signup; no controlled | MOM 2026-10-29 §13; transcript 2026-10-29 L559–563; Requirements Summary L44; MOM 2026-11-02 §12 [00:45:00]; design "Scheduled drugs blocked" (UI) |

## Story: EPIC-CFG-US-022 — Set a condition's visit rules
**Summary:** As a Provider, I should be able to set for each condition whether clinical photos are required and how many, which views and what guidance the patient sees, the period within which a returning patient gets the shorter questionnaire, and the recurrence limit, so that each condition's visit flow follows its clinical rules without a release.
**AC status:** Draft

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Clinical photos required | MOM 2026-10-29 §13; transcript 2026-10-29 L555; Patient AC EPIC-FUL-US-007.1; design condition editor switch (UI) |
| .2 | Simplified return within a period | MOM 2026-10-29 §13; transcript 2026-10-29 L557; Requirements Summary L251; design "Simplified return visit within" (UI) |
| .3 | Recurrence limit → explanation, referral, no charge | Requirements Summary L252; Patient AC EPIC-RET-US-003; design "Recurrence limit" (UI) |
| .4 | No release | Requirements Summary L365 |

## Story: EPIC-CFG-US-023 — Maintain condition search terms
**Summary:** As a Provider, I should be able to add and remove the everyday words and synonyms a condition can be found by, so that patients reach the right condition when they search in their own words.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-023.1 — Edit Search Terms
1. The user can add and remove search terms (synonyms and symptom words) on a condition.
2. [Needs Clarification — duplicate handling, limits on term length or count, and whether the same term may point to several conditions]

#### AC-EPIC-CFG-US-023.2 — Website Search Uses the Terms
1. A website search for a saved term returns the condition.
2. A removed term no longer returns the condition.
3. Changes apply without a release once published.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Search symptoms on the condition | MOM 2026-10-29 §13 ("search symptoms"); transcript 2026-10-29 L557; design synonym chips (UI) |
| .2 | Search entry on the website | Requirements Summary L188; Patient AC EPIC-WEB-US-001.1 (open: symptom matching) |

## Story: EPIC-CFG-US-020 — Manage medication options
**Summary:** As a Provider, I should be able to add, edit, reorder and deactivate medications in a shared medication library, looking each up by NDC and setting its strength, form, default directions, quantity, refills, duration and first-line role, and link it to its conditions, so that patients and I work from the current list.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-020.1 — Library List
1. The Medication library lists each medication with name, strength and form, NDC, default directions, quantity and refills, linked conditions and status.
2. The list can be searched by medication or generic name.

#### AC-EPIC-CFG-US-020.2 — Add and Edit
1. The user can add a medication by NDC and set its name, strength, form, default directions, quantity, refills, duration, first-line role and linked conditions.
2. Each medication is linked to the ScriptSure medication by its NDC ID.
3. Only medications from Dr. Perez's list are added; controlled medications cannot be added.
4. [Needs Clarification — what "Look up" by NDC queries (ScriptSure or another source) and what it fills in; handling of a missing or discontinued NDC (O12); NDC IDs pending from Dr. Perez (A6)]

#### AC-EPIC-CFG-US-020.3 — Reorder and Deactivate
1. The user can change the order of a condition's medications.
2. The user can deactivate a medication; a deactivated medication is no longer offered for new visits.
3. [Needs Clarification — whether changes apply to new visits only (story history note from SRS only); whether a deactivated medication can be reactivated]

#### AC-EPIC-CFG-US-020.4 — Restrictions
1. A medication can carry restrictions (allergy, pregnancy, breastfeeding, weight, answer to a question) that gray it out for the patient with a reason, not hide it (EPIC-CFG-US-011).
2. [Needs Clarification — pregnancy gray-out list pending from Dr. Perez (A6)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Library fields | Design /admin#medications (UI) |
| .2 | Erica's list; NDC link; no controlled | MOM 2026-11-02 §12 [00:35:00–00:45:00], A6, O12; transcript 2026-11-02 L244–253; MOM 2026-10-29 §13 [00:55:00] (Erica can add medications) |
| .3 | Reorder, deactivate | Story text; design Edit / Deactivate (UI); story history user-stories.md L136 |
| .4 | Gray, not hide | project-context Critical Rules; design /admin#restrictions (UI) |

## Story: EPIC-CFG-US-014 — Manage categories
**Summary:** As a Provider, I should be able to add, rename, and re-categorize condition categories and subcategories without a release, so that website navigation stays current.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CFG-US-014.1 — Categories and Subcategories
1. The user can add a category, rename it and add subcategories under it.
2. The user can move a condition to another category or subcategory.
3. The categories list shows each category with its condition count and last change (by whom and when).

#### AC-EPIC-CFG-US-014.2 — Website Navigation
1. Category and subcategory changes appear in the website navigation without a release.
2. The initial categories are Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints; Skin, Hair & Nails has two subgroup levels.
3. [Needs Clarification — whether a category can be removed or hidden, and what happens to its conditions; the design adds "Refills" and "Notes" categories]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Add, rename, re-categorize | Requirements Summary L203, L365; MOM 2026-10-29 §13; transcript 2026-10-29 L569; design categories list, Add category (UI) |
| .2 | Seven categories; two-level Skin | Requirements Summary L191–197; MOM 2026-10-26 §1 [00:00:00]; design category filter (UI) |

---

# Section: Payments

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** visit payment status in the queue and case, Refunds tab of the visit queue (Requested / Refunded / All), Issue refund dialog, transaction history (ledger), card entry and charge of an updated card from the provider portal.
- **Workflow:** patient saves a card during the visit → clinician approves → card charged → on success the prescription is sent; on failure nothing is sent and the patient is alerted → recovery: patient adds a new card and the provider runs the payment, or the patient pays in the portal and the provider is notified → within 48 h of approval the patient may request a refund → the provider approves (full refund) or declines with a message.
- **Roles:** clinician decides refunds (MOM 2026-11-02 §3; user decision 2026-11-03); Staff and provider can enter a card (MOM 2026-10-26 §11); the ledger is Super Admin only (MOM 2026-11-02 §13). Billing permissions per role pending (A9).
- **Confirmed business rules:** charged $39.99 only when the clinician approves and issues a prescription; not approved = not charged (Questions Sheet R5); prescription transmitted only after a successful payment (MOM 2026-10-29 §14; 2026-11-02 §4); refunds full amount for now; option visible 48 h after approval; reasons duplicate visit and prescription not received at the pharmacy; dissatisfaction is not a reason (MOM 2026-11-02 §3); no automatic refunds (Questions Sheet R6); the receipt shows refund information when applicable (Questions Sheet R15).
- **Conflicts:** Questions Sheet R6 (refunds via customer support, approved and initiated only by an authorised administrator) vs MOM 2026-11-02 §3 (patient requests in the portal, provider approves). The user decided on 2026-11-03 for the portal request and provider decision. The Questions Sheet "administrator" also overlaps with the Super Admin-only ledger.
- **Design-only detail:** Refunds tab, Issue refund dialog (search charged visits, amount, reason, internal note), "Card details updated" badge with card and amount, "Payment failed · Waiting for approval", case "Payment $39.99 charged · Issue refund", audit entries "Card charged" with transaction IDs.
- **Dependencies:** payment vendor (Stripe first choice, pending A3), patient Payments and receipts (EPIC-PAY-US-007/010/011), notifications, audit log Billing & refunds, Dashboard revenue.
- **Gap:** no transaction history screen and no provider card-entry or charge-updated-card control in the design (design audit 05-matrix-provider L32, L46).

## Story: EPIC-PAY-US-001 — Visit payment status
**Summary:** As a Provider, I should be able to see the payment status of each visit, so that I know which visits have been charged.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-001.1 — Status on the Visit
1. Each visit in the queue and in the case shows its payment status and amount.
2. A visit not approved (declined, referred, closed with no response, expired) shows no charge ($0).
3. An approved visit shows charged with the amount, or payment failed.
4. A refunded visit shows refunded.
5. [Needs Clarification — the full list of payment status values on the provider side (patient side uses Charged, Not charged yet, No charge, Payment failed, Refunded, Refund declined)]

#### AC-EPIC-PAY-US-001.2 — Failed Payment
1. A visit whose charge failed shows payment failed and that the prescription was not sent.
2. When the patient updates the card, the visit shows that the card details were updated.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Charged on approval only; $0 otherwise | Questions Sheet R5; Requirements Summary L67, L250; MOM 2026-10-29 §14 [01:05:00]; design case "Payment $39.99 charged" (UI); Patient AC EPIC-PAY-US-007.1 |
| .2 | Failed payment → no Rx; card updated | MOM 2026-11-02 §4 [00:15:00]; design "Payment failed · Waiting for approval", "Card details updated" badge (UI) |

## Story: EPIC-PAY-US-002 — Issue a refund
**Summary:** As a Provider, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-002.1 — Refund Section
1. The visit queue has a Refund section listing refund requests as requested, refunded and declined.
2. Each request shows the patient, visit, amount charged, reason and the patient's details.
3. Requests are never refunded automatically; each waits for a decision.

#### AC-EPIC-PAY-US-002.2 — Approve
1. The reviewer can approve a request; the full amount charged is refunded to the patient's card.
2. The request moves to refunded, and the patient's Payments and receipt show the refund.
3. [Needs Clarification — partial refunds are pending Dr. Perez (A11); refunds are full amount for now]

#### AC-EPIC-PAY-US-002.3 — Decline with a Message
1. The reviewer can decline a request and send the patient a message.
2. The request moves to declined, and the patient sees that the refund was declined with the message.

#### AC-EPIC-PAY-US-002.4 — Qualifying Requests
1. Requests come only from charged visits within 48 hours of approval, for a duplicate visit or a prescription not received at the pharmacy.
2. [Needs Clarification — other qualifying reasons (Questions Sheet R5 also names unresolved transmission failures and other delivery errors); whether a duplicate-visit refund is also limited to 48 hours (O5)]

#### AC-EPIC-PAY-US-002.5 — Who Decides and Audit
1. Each approval and decline is recorded in the audit log under Billing & refunds with the user and time.
2. [Needs Clarification — which roles can decide refunds: Questions Sheet R6 says an authorised administrator; the ledger is Super Admin only; billing permissions pending (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Refund section; no automatic refunds | MOM 2026-11-02 §3 [00:05:00]; transcript 2026-11-02 L57–58; Questions Sheet R6; design /physician?tab=refunds (UI) |
| .2 | Full amount; refund on receipt | MOM 2026-11-02 §3 [00:10:00], A11; transcript L60–63; Questions Sheet R5, R15 |
| .3 | Decline with message | MOM 2026-11-02 §3; transcript L58 |
| .4 | 48 h; reasons | MOM 2026-11-02 §3, O5; transcript L65–77; Patient AC EPIC-PAY-US-011 |
| .5 | Audit category; role | MOM 2026-11-02 §7 (Billing & refunds), §13; Questions Sheet R6 vs user decision 2026-11-03 |

## Story: EPIC-PAY-US-003 — Transaction history
**Summary:** As a Provider, I should be able to view all transactions and refunds, so that I can reconcile revenue.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-003.1 — Access
1. Only the Super Admin can open the transaction history (ledger); a Physician and Staff cannot.
2. [Needs Clarification — the story actor "Provider" conflicts with the Physician ledger restriction (MOM 2026-11-02 §13)]

#### AC-EPIC-PAY-US-003.2 — Transactions and Refunds
1. The history lists every charge and refund, each with its transaction ID.
2. The list can be filtered by date range.
3. [Needs Clarification — the columns (date, visit, amount, card, status), whether failed charges are listed, and any export are not stated; the design has no transaction history screen]

#### AC-EPIC-PAY-US-003.3 — Reconciliation
1. [Needs Clarification — whether totals (charged, refunded, net) are shown for the selected range and must match the Dashboard revenue figures]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Ledger is Super Admin only | MOM 2026-11-02 §13; transcript 2026-11-02 L303 |
| .2 | Revenue reporting by date range; transaction IDs | Requirements Summary L386; design audit log "Card charged … transaction ID" (UI); Questions Sheet R15 (transaction ID) |
| .3 | Reconcile revenue | Story text; no source for totals |

## Story: EPIC-PAY-US-004 — Price configuration [Removed]
AC not written — sheet cell left blank. Price per condition is in EPIC-CFG-US-005 (design audit 08-duplicates).

## Story: EPIC-PAY-US-008 — Enter card for a patient
**Summary:** As Staff or a Provider, I should be able to enter a patient's card in secure fields in the Provider Portal when the patient calls the clinic, so that the patient can complete the visit.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-008.1 — Enter the Card
1. A Staff or clinician user can enter a card for a patient from the provider portal.
2. Card details are entered in secure fields.
3. The saved card appears in the patient's saved cards.
4. [Needs Clarification — payment vendor pending (A3); provider-side card entry prototype in progress (A26); what the portal user sees of the card after saving (patient side shows brand, last 4 and expiry, SRS only)]

#### AC-EPIC-PAY-US-008.2 — No Charge on Entry
1. Entering the card does not charge it; the charge happens only when the clinician approves the visit.
2. [Needs Clarification — whether the entered card becomes the default card, and whether the patient is notified]

#### AC-EPIC-PAY-US-008.3 — Audit
1. Each card entry is recorded in the audit log with the user, patient and time.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Provider/staff enter card from the provider portal | MOM 2026-10-26 §11 [01:00:00] (KD 14); transcript 2026-10-26 L312–315; MOM 2026-11-02 A26; no design screen (05-matrix-provider L46) |
| .2 | Charge on approval only | Questions Sheet R5; Requirements Summary §6 Payment; MOM 2026-10-29 §14 |
| .3 | Entry logged | Story history user-stories.md L143 (SRS US-13.3); EMR Dev Spec §2 AUDIT_LOG |

## Story: EPIC-PAY-US-012 — Charge an updated card
**Summary:** As a Provider, I should be able to charge a patient's updated card after a failed payment and then send the prescription, so that the visit completes without the patient starting again.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-012.1 — Updated Card Notice
1. When a patient with a failed payment adds a new card, the visit shows that the card details were updated.
2. When the patient pays from the patient portal instead, the clinician is notified and the visit shows it is paid.

#### AC-EPIC-PAY-US-012.2 — Charge and Send
1. On a visit with a failed payment and an updated card, the clinician can run the payment from the provider portal.
2. On success, the prescription is sent to the pharmacy and shown to the patient; the visit completes without a new visit.
3. On another failure, nothing is sent and the patient is alerted again to update the payment method.
4. [Needs Clarification — how long a visit with a failed payment stays open; whether the charge is the original amount]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Two recovery paths; provider notified | MOM 2026-11-02 §4 [00:15:00]; transcript 2026-11-02 L108–112; design "Card details updated" badge (UI) |
| .2 | Rx only after successful payment; failure alert | MOM 2026-11-02 §4; MOM 2026-10-29 §14 [01:05:00]; Patient AC EPIC-PAY-US-010 |

## Story: EPIC-PAY-US-013 — Issue a refund
**Summary:** As a Provider, I should be able to refund a charged visit myself with a reason and internal note, so that a known error is corrected without waiting for the patient.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-013.1 — Start a Refund
1. From a charged case or the Refunds tab, the user can issue a refund without a patient request.
2. Only charged visits that have not been refunded can be selected.
3. A reason is required; an internal note is optional and is not shown to the patient.
4. [Needs Clarification — the reason list (design shows a list including Duplicate charge; Questions Sheet R5 names duplicate charges, unresolved transmission failures and errors preventing delivery)]

#### AC-EPIC-PAY-US-013.2 — Amount
1. The refund is the full amount charged.
2. [Needs Clarification — the design dialog has an amount field; MOM 2026-11-02 says full amount for now; partial refunds pending (A11)]

#### AC-EPIC-PAY-US-013.3 — Result
1. The refund appears in the Refunds tab as refunded, marked as started by staff, with who issued it and when.
2. The patient's Payments and receipt show the refund.
3. The refund is recorded in the audit log under Billing & refunds.
4. [Needs Clarification — whether the patient is notified, and which roles may issue it (Questions Sheet R6: authorised administrator)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Provider-initiated refund for errors | MOM 2026-10-29 §14 [01:10:00]; transcript 2026-10-29 L669–673; Questions Sheet R5, R6; design Issue refund dialog (design only); design audit C-8 |
| .2 | Full amount | MOM 2026-11-02 §3 [00:10:00], A11; Questions Sheet R5 |
| .3 | Refunds tab; receipt; audit | Design Refunds tab "Staff-initiated" (UI); Questions Sheet R15; MOM 2026-11-02 §7 |
