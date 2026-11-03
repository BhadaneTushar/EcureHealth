# User Story Analysis — Ecura Health — SRS Phase 1 alignment

**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit
**Scope:** Whole inventory against the SRS, which the user declared the final requirement on 2026-10-30.
**State:** Proposal. Nothing written. Dry run: `proposal-dry-run.log`.

## 1. Source Summary

- **Read in full:** Ecura Health SRS — Phase 1 (68 pages, 15 epics, 97 stories, 24 open issues).
- **Read:** live sheet, unchanged since the 30-Oct 15:24 run (194 stories on 3 tabs), including the notes on conflicting rows.
- **Not read:** Dr. Perez's emails of 28 and 29 Oct (not local) and the two auto-response PDFs. The SRS is the only evidence of what they say.
- **Not re-read:** earlier calls, MOMs and specs. They were analysed in earlier runs; the sheet's notes and sources carry them.
- **Overview and Discussion Points tabs:** not changed.

## 2. Coverage Summary

Basis: each of the 97 SRS stories counted once, by its state before this update.

| Classification | SRS stories |
|---|---|
| Covered | 30 |
| Partially covered | 54 |
| Missing | 13 |

Non-functional requirements (hosting, encryption, uptime, accessibility and others) are not capabilities, so they get no stories here.

## 3. Proposed User Story Changes

### 3.1 New (26)

**Provider Portal**

| User Story ID | Section | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|
| EPIC-INTAKE-US-012 | Patient Chart Review | Red Flag Detection | Silent flag capture | As a Physician, I should be able to have red and yellow flags recorded silently on every answer change, with earlier answers kept, so that patients cannot change answers to get through. | New | SRS US-4.2 |  |
| EPIC-DEC-US-020 | Visit Actions | Escalation | Escalate or flag a case | As a Physician, I should be able to flag a case for follow-up with an internal note, so that it is badged and appears in QA review. | New | SRS US-11.10 | Hand-off to a covering physician is EPIC-DEC-US-018 |
| EPIC-USR-US-004 | Settings | Patients | Update patient details | As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic. | New | SRS US-13.3 | Every change is audit-logged. Card entry is EPIC-PAY-US-008 |
| EPIC-CFG-US-018 | Settings | Licences | Manage physician licences | As a Physician, I should be able to keep my licences up to date, so that eligibility, approvals and my credentials page stay correct. | New | SRS US-14.5 | One record feeds all three |
| EPIC-CFG-US-019 | Settings | Content Libraries | Manage content libraries | As a Physician, I should be able to edit auto-response templates, FAQs, legal pages, consents and AVS templates with version history, so that patient-facing text changes without a release. | New | SRS US-14.7 | Rejection messages are EPIC-CFG-US-015; pharmacy notes are EPIC-ERX-US-008 |
| EPIC-CFG-US-020 | Settings | Physician Profile | Manage my public profile | As a Physician, I should be able to update my public profile, so that the credentials page stays current. | New | SRS US-14.8 |  |
| EPIC-CFG-US-021 | Settings | Practice Settings | Configure limits and timers | As a Physician, I should be able to set the limits and timers that control visits and accounts, so that policy changes need no release. | New | SRS US-14.10 |  |
| EPIC-PAY-US-011 | Payments | Charging | Charge on approval | As a System, I should charge the saved card once when a visit is approved, so that the patient pays only for approved care. | New | SRS US-12.3 | SRS Open Issue 2: on approval assumed |
| EPIC-PAY-US-012 | Payments | Failed Payments | View failed payments | As Staff, I should be able to view failed payments, so that I can help patients complete payment. | New | SRS US-12.4 |  |
| EPIC-RPT-US-005 | Reports | QA Review | QA of auto-sent messages | As a Physician, I should be able to review a monthly sample of auto-sent replies and mark each as appropriate or not, so that I know they were appropriate. | New | SRS US-13.2 | Greater of 10% or 20 threads. Split from EPIC-RPT-US-003 |

**Patient Portal**

| User Story ID | Section | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|
| EPIC-WEB-US-012 | Website Flow | Condition Discovery | View a category page | As a Visitor, I should be able to open a category and see its sub-categories and conditions, so that I can narrow down to the right condition. | New | SRS US-1.3 |  |
| EPIC-WEB-US-013 | Website Flow | Visit Type | Find bridge refills | As a Visitor already on a chronic medication, I should be able to find the bridge refill section, so that I can request a short supply. | New | SRS US-1.5 | SRS Open Issue 17: name is a placeholder: "Prescription refills" |
| EPIC-ELIG-US-004 | Website Flow | Eligibility Gating | Age hard stop | As a Visitor, I should be able to be stopped when I am under 18, so that I am directed to a pediatrician or primary care physician. | New | SRS US-2.3 | DOB at account creation must also give 18+ |
| EPIC-ELIG-US-005 | Website Flow | Eligibility Gating | Sex-at-birth hard stop | As a Visitor, I should be able to be stopped when a sex-specific condition does not apply to my sex at birth, so that I am told to seek in-person care. | New | SRS US-2.4 | UTI, yeast, BV: female. ED: male. Configurable per condition |
| EPIC-ELIG-US-006 | Website Flow | Eligibility Gating | See I am eligible | As an eligible Visitor, I should be able to see what happens next, with my review ETA and payment note, so that I know to activate my account and finish my assessment. | New | SRS US-2.6 |  |
| EPIC-AUTH-US-015 | Account Management | Visit Initiation | Create my account | As an eligible Visitor, I should be able to create my patient account with my date of birth and home address, so that I can continue my visit in the Patient Portal. | New | SRS US-3.1 | Replaces EPIC-FUL-US-008 and reverses the 29-Oct move; see D2 |
| EPIC-INTAKE-US-013 | Condition Selection & Assessment | Screening Outcome | Submit my questionnaire | As a Patient, I should be able to submit my questionnaire and immediately learn whether I can continue online, so that I do not give ID or a card for a visit I cannot complete. | New | SRS US-4.6 | Locks answers. Yellow flags do not stop the patient |
| EPIC-INTAKE-US-014 | Condition Selection & Assessment | Refill Visit | Confirm continuous use | As a Patient, I should be able to confirm that I still take my medication, when it was last prescribed and how much I have left, so that the Physician never restarts a stopped medication. | New | SRS US-6.3 |  |
| EPIC-INTAKE-US-015 | Condition Selection & Assessment | Refill Visit | Report refill symptoms | As a Patient, I should be able to report symptoms and side effects during a refill visit, so that dangerous situations are caught. | New | SRS US-6.6 | SRS Open Issue 9: emergency screen kept for true emergencies |
| EPIC-INTAKE-US-016 | Condition Selection & Assessment | Refill Visit | Confirm bridge terms | As a Patient, I should be able to confirm how I take my medication, choose my supply and accept that this is a short bridge, so that I understand it is not a transfer of care. | New | SRS US-6.7 | SRS Open Issue 6: 90 days only with a BMP |
| EPIC-INTAKE-US-017 | Condition Selection & Assessment | Work Note | See note limits | As a Patient, I should be able to see my note limits and what notes cannot be used for before I start, so that I do not begin a visit I cannot complete. | New | SRS US-7.1 | Limits for AC: 1 a month, 3 in 6 months, 6 a year |
| EPIC-INTAKE-US-018 | Visit Management | Work Note | Download my note | As a Patient, I should be able to download my approved note from the portal, so that I can give it to my employer or school. | New | SRS US-7.3 | Card charged when the note is issued; note cannot be changed |
| EPIC-PORTAL-US-012 | Visit Management | Portal Home | View portal home | As a Patient, I should be able to see my active or unfinished visit and recent records when I sign in, so that I see what needs my attention first. | New | SRS US-8.1 |  |
| EPIC-PORTAL-US-013 | Visit Management | Unfinished Visit | Resume an unfinished visit | As a Patient, I should be able to leave an unfinished visit and return to the exact step later, so that I do not lose my progress. | New | SRS US-4.9 | SRS Open Issue 11: drafts expire after 14 days, configurable |
| EPIC-MSG-US-015 | Structured Messaging | Emergency Routing | Emergency alert from a message | As a Patient, I should be able to see a full-screen 911 alert when I select a serious symptom in a message, so that I get emergency care without waiting for a reply. | New | SRS US-9.3 | No message is sent; the event is logged. 988 is EPIC-MSG-US-010 |

**Third party Integrations**

| User Story ID | Section | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|
| EPIC-INT-US-007 |  |  | File storage | As a System, I should store patient files in encrypted private storage, so that photos, IDs and documents are protected. | New | SRS §Surface table, NFR Encryption | Vendor open |

### 3.2 Modified (62 content, 21 role only, 8 notes only)

**Provider Portal**

| User Story ID | Row | Change | Status | Capability | User Story (proposed) | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| EPIC-QUEUE-US-002 | 6 | story | Modified → Modified | All pending cases | As a Physician, I should be able to see all pending cases ordered oldest first by submission time, with the visit type (acute, refill or note) shown on each case, so that I review cases in order and know which flow each one followed. | Was "sorted by wait time"; refill is now a Phase 1 visit type; Design: no acute/refill column and rows not in strict submission order (/physician); Adds the note visit type; oldest first stated |
| EPIC-QUEUE-US-003 | 7 | story | Retained → Modified | Search patients | As a Physician or Staff, I should be able to search for any patient by name, date of birth, email or phone, so that I can open records outside the active queue. | Rewritten to the story format (actual role + benefit); scope unchanged; Adds Staff |
| EPIC-QUEUE-US-006 | 10 | story | Modified → Modified | Disposition segregation | As a Physician, I should be able to view the queue in tabs for pending review, awaiting clarification, referred, declined and completed visits, so that I can work each type of case efficiently. | Was "Rejected queue"; SRS tab is Declined. Triage-referred visits appear only under Referred |
| EPIC-NOTIF-US-001 | 12 | story | Retained → Modified | Notifications | As a Physician, I should be able to receive an alert with no patient details during review hours when a visit or escalated message is waiting or a visit nears the review target, and a summary of after-hours items at opening time, so that I do not need to watch the screen. | Adds escalated messages, SLA warning, after-hours summary, quiet outside review hours. Channel is an alert setting (SMS, email) |
| EPIC-CASE-US-002 | 15 | story | Modified → Modified | Facesheet | As a Physician or Staff, I should be able to see a patient's facesheet with their overview, visits, prescriptions, messages and payments, so that I have the patient's context in one place. | Adds Staff; tabs per SRS. Clinical data visible to Staff to confirm |
| EPIC-CASE-US-009 | 22 | story | Modified → Modified | Licensure eligibility | As a Physician, I should be able to see a licensure alert, with approval disabled, when I hold no active licence for the patient's state, so that I only treat patients I am permitted to treat. | "State of residence" → current physical location (DP 11); Design disables approval and offers Refer or Reject; Adds approval disabled; Refer or Reject remain available |
| EPIC-IDV-US-002 | 24 | story | New → Modified | Verify patient identity | As a Physician, I should be able to compare the patient's ID and selfie with their name and date of birth and mark the identity verified or not matching, so that I only prescribe for the right person. | Approve stays disabled until Verified. Doesn't match asks for new photos through clarification. SRS Open Issue 22: re-verify after 12 months, replacing 2 years |
| EPIC-DEC-US-004 | 29 | story | TBD → Modified | Triage-referred visits | As a Physician, I should be able to see visits referred at triage in my Referred list with all their answers, so that I keep clinical oversight without delaying the patient's referral. | Was "review before release to the patient". SRS Open Issue 1: instant referral assumed |
| EPIC-DEC-US-011 | 37 | story | Modified → Modified | Decline a visit and select/enter a reason for the patient | As a Physician, I should be able to reject a visit with one or more reasons and record them in the chart, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved. | Adds chart reason, Rejected queue, no charge. Rejection SMS wording open (O4); Design: 11 reject reasons, multi-select, "No charge"; Rejected queue is now the Declined tab |
| EPIC-DEC-US-018 | 44 | story | TBD → TBD | Cover during absence | As a Covering Physician, I should be able to review and decide the cases assigned to me while the primary Physician is away, so that patients still get a timely review. | Multi-physician routing at launch or deferred — client decision (DP 40); SRS Open Issue 20: role exists, routing deferred. Stays TBD |
| EPIC-DEC-US-019 | 45 | story | TBD → Modified | Issue a work or school note | As a Physician, I should be able to review a work or school note request and issue a signed, locked PDF note to the patient's portal, so that the patient has valid documentation. | No physician UI in any prototype; no CIF (PRD §12.2-6); Design /visit/worknote shows limits (max 5 days, no backdating, 1/month, 3 per 6 months, 6/year); SRS Open Issue 13: in Phase 1 scope, note PDF allowed |
| EPIC-ERX-US-005 | 58 | notes | Retained → Retained | e-Prescribing | As a Physician, I should be able to send the prescription electronically to the selected pharmacy when I approve, so that the patient can collect it without delay. | Charge is on approval, not after transmission. SRS Open Issue 2: moment of charge unconfirmed |
| EPIC-ERX-US-007 | 60 | story | Modified → Modified | Handle a failed transmission | As a Physician, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly. | Adds change pharmacy; cancelling closes the visit with no charge. Was "left unapproved". To confirm |
| EPIC-ERX-US-009 | 62 | story | TBD → Modified | Cross-state pharmacy warning | As a Physician, I should be able to see a flag when the patient's pharmacy is in a different state from the one they declared, so that I only send prescriptions where I can prescribe. | Phase 1 confirmed by the SRS. Was "added later" (Q10) |
| EPIC-MSG-US-002 | 64 | story | Retained → Modified | Structured Inbox | As a Physician, I should be able to work physician-review and reopened threads in a structured inbox with the visit context beside them, so that no patient concern is missed. | Rewritten to the story format (actual role + benefit); scope unchanged; Only escalated and reopened threads reach this inbox |
| EPIC-MSG-US-003 | 65 | story | Retained → Modified | Response Templates | As a Physician, I should be able to reply to a thread from a template or with my own text, so that I answer common questions consistently. | Template maintenance moves to EPIC-CFG-US-019 |
| EPIC-MSG-US-004 | 66 | story | TBD → Modified | Resolve a thread | As a Physician, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window. | Was thread locking. Resolving without a reply needs a reason |
| EPIC-MSG-US-011 | 69 | story | New → Modified | Message routing | As a Physician, I should be able to have common questions answered automatically and only real concerns routed to me, so that I can manage message volume as a solo physician. | Routing order: emergency, physician review, auto-send. Topic routing is held in configuration |
| EPIC-MSG-US-012 | 71 | story | New → Modified | Emergency events flagged | As a Physician, I should be able to see every emergency event a patient reaches in intake or messaging recorded on the visit and flagged at the top of my queue, so that I can follow up at my next review. | "This is a flag, not an overnight page." The patient's immediate 911 alert is unchanged. Whether the 988 self-harm stop is also logged is open; Adds intake emergency events |
| EPIC-USR-US-001 | 73 | story | Modified → Modified | Profile | As a Physician, I should be able to view and edit my profile details, including NPI and credentials, so that prescriptions use my current credentials. | Licences move to EPIC-CFG-US-018 |
| EPIC-USR-US-003 | 75 | story | TBD → Modified | Manage team and access | As a Physician (Owner), I should be able to invite, edit and disable Physician and Staff users and their roles, so that access matches the practice team. | Only the owner changes roles. Was TBD (Should Have, 2025) |
| EPIC-CFG-US-016 | 76 | notes | New → New | Review hours and closed days | As a Physician, I should be able to set my review hours and mark days as closed, so that patients are told when their visit or message will be reviewed. | SRS Open Issue 16: 7 days; holidays through closures. Replaces the open item on days |
| EPIC-CFG-US-001 | 78 | story | TBD → Modified | Build a questionnaire | As a Physician, I should be able to edit a condition's questionnaire, including its questions, show-if rules, flag rules and photo requirements, so that intake changes need no developer. | CIF-driven builder per SRS, not drag-and-drop |
| EPIC-CFG-US-003 | 80 | story | Modified → Modified | Publish questionnaire versions | As a Physician, I should be able to publish a new version of a questionnaire and see its version history, so that in-progress visits finish on the version they started. | Delete → archive; answers keep their form version; Design versions all configuration (Save draft / Publish); Was update or archive |
| EPIC-CFG-US-004 | 83 | story | Retained → Modified | Manage conditions | As a Physician, I should be able to add, edit and archive the conditions offered on the website, so that I control my service lines without a release. | Rewritten to the story format (actual role + benefit); scope unchanged. Design statuses Live / Coming soon / Archived; Deactivate becomes archive; history kept |
| EPIC-CFG-US-005 | 84 | story | TBD → Modified | Set condition pricing | As a Physician, I should be able to set the price for each condition, so that patients see the right price before they start. | Stays per condition. Overlap with visit prices to confirm |
| EPIC-CFG-US-008 | 95 | story | TBD → Modified | Hard stop criteria | As a Physician, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors stop on the website. | SRS Open Issue 15: new hard-stop types need a release |
| EPIC-CFG-US-009 | 96 | story | TBD → Modified | Red flag criteria | As a Physician, I should be able to define red-flag rules for each condition, with the physician note and linked rejection message, without a release, so that clinical logic evolves with real cases. | Closes the deployment conflict for flags |
| EPIC-PAY-US-002 | 90 | story | TBD → Modified | Issue a refund | As a Physician, I should be able to issue a full or partial refund with a reason, so that a charge made in error or for a prescription the pharmacy cannot fill is returned. | Was dissatisfied patients. Staff refund permission to confirm |
| EPIC-PAY-US-004 | 92 | story | Retained → Modified | Price configuration | As a Physician, I should be able to set the price for each visit type, so that visit prices change without a release. | $39.99 for acute, bridge refill and work or school note; replaces $49.99 refill |
| EPIC-PAY-US-008 | 93 | story | New → Modified | Enter card for a patient | As Staff or a Physician, I should be able to enter a patient's card in secure fields in the Provider Portal when the patient calls the clinic, so that the patient can complete the visit. | Staff is a separate role (closes DP 12, DP 35); entry is logged |
| EPIC-AUTH-US-001 | 110 | story | Retained → Modified | Second-factor sign-in | As a Physician or Staff, I should be able to confirm my sign-in with a second factor, so that a stolen password alone cannot open patient records. | Mandatory for all provider users |
| EPIC-AUTH-US-011 | 107 | story | New → Modified | Sign out after inactivity | As a Physician or Staff, I should be able to be signed out automatically after a period of inactivity, so that an unattended session cannot expose patient records. | Split by role from EPIC-AUTH-US-010; 30 minutes idle; replaces 4 hours |
| EPIC-RPT-US-001 | 115 | story | TBD → Modified | Review non-approved answers | As a Physician, I should be able to review the answers of patients referred at triage and see repeat attempts with changed answers, so that I can tune my questionnaires and spot repeat attempts. | Confirmed in Phase 1 by the SRS |
| EPIC-RPT-US-002 | 113 | story | New → Modified | Visit and revenue reports | As a Physician, I should be able to view visit volume, revenue and screening statistics by condition, visit type and date range, so that I can track the practice and tune my questionnaires. | DP 38; Adds screening statistics; hard-stop counts stay anonymous |
| EPIC-RPT-US-003 | 114 | story | New → Modified | QA case review | As a Physician, I should be able to review a sample of decided cases in a QA interface and record the result, so that I can check quality over time. | Split: auto-sent message QA moves to EPIC-RPT-US-005 |
| EPIC-AUDIT-US-008 | 124 | story | New → Modified | Protect audit log | As a System, I should keep audit entries append-only for at least 6 years, block every user from editing or deleting them, and limit audit log access to permitted roles, so that the audit trail can be trusted. | Was "permanently"; minimum 6 years |
| EPIC-ERX-US-008 | 61 | role | New → Modified | Per-condition pharmacy notes | As a Physician, I should be able to maintain the pharmacy note for each condition, with the state telemedicine statute and universal footer added automatically, so that every prescription carries compliant pharmacy text. | 210 characters; never drug, dose or quantity; no prior authorization. Content not supplied (PRD §12.2-8). DP 37; Role per SRS §1.4: no Administrator role |
| EPIC-USR-US-002 | 74 | role | Retained → Modified | Practice | As a Physician, I should be able to view and edit the practice profile, so that practice details on prescriptions and documents stay current. | Rewritten to the story format (actual role + benefit); scope unchanged. Was "provider Admin"; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-002 | 79 | role | Retained → Modified | Preview form | As a Physician, I should be able to preview a questionnaire as patients will see it, so that I can check it before publishing. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-006 | 85 | role | Retained → Modified | Map condition to form | As a Physician, I should be able to map each condition to its questionnaire and medication list, so that the correct workflow runs for each condition. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-007 | 86 | role | Retained → Modified | Manage patient-facing content | As a Physician, I should be able to edit a condition's patient-facing description and medication list, so that patients know what to expect before they start. | Rewritten to the story format (actual role + benefit); scope unchanged. Design routes clinical wording changes to Dr. Perez; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-014 | 87 | role | New → Modified | Manage categories | As a Physician, I should be able to add, rename, and re-categorize condition categories and subcategories without a release, so that website navigation stays current. | Role per SRS §1.4: no Administrator role |
| EPIC-PAY-US-001 | 89 | role | Retained → Modified | Visit payment status | As a Physician, I should be able to see the payment status of each visit, so that I know which visits have been charged. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-PAY-US-003 | 91 | role | Retained → Modified | Transaction history | As a Physician, I should be able to view all transactions and refunds, so that I can reconcile revenue. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-010 | 97 | role | Modified → Modified | Yellow flag criteria | As a Physician, I should be able to define the yellow-flag answers for each condition and the clinician note shown with each, so that judgement calls reach me without stopping the visit. | Adds the clinician note shown in EPIC-CASE-US-006 (CIF Legend p3); Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-011 | 98 | role | Modified → Modified | Medication exclusion mapping | As a Physician, I should be able to maintain which allergies, pregnancy/lactation status and intake answers rule out each medication, so that unsafe options gray out for the patient with a reason. | Adds pregnancy/lactation mapping and answer-driven exclusions (CIF). Pregnancy relaxed for some conditions — awaiting client sheet (A7); Breastfeeding: grayed out vs red flag vs Physician edit (Q5). No mapping screen in the design; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-012 | 99 | role | Retained → Modified | Per-condition state blocks | As a Physician, I should be able to block additional states for an individual condition, so that condition-specific state rules are enforced. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-013 | 100 | role | New → Modified | Maintain state lists | As a Physician, I should be able to maintain the async-restricted state list and the launch-state list as separate configurations, so that hard stops and marketing reach are managed independently. | Updated state list pending from the client. DP 27; Design launch list (CA, CT, FL, IA, IL, ME, MI, NC, PA, WI) differs from the PRD list (K8); Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-015 | 101 | role | New → Modified | Maintain rejection library | As a Physician, I should be able to maintain the Rejection Response Library messages by condition and reason, so that pre-filled rejection text stays accurate. | Design: wording read-only; changes proposed to Dr. Perez and published as a version; Role per SRS §1.4: no Administrator role |
| EPIC-CFG-US-017 | 102 | role | New → Modified | Non-controlled medications only | As a Physician, I should be able to add only non-controlled medications to a condition's medication list, so that no controlled substance is ever offered or prescribed. | Pharmacy Toolkit lists lorazepam for Flight Anxiety and the Rejection Library mentions benzodiazepines — conflict C8; Role per SRS §1.4: no Administrator role |
| EPIC-AUTH-US-002 | 104 | role | Retained → Modified | Sign in | As a Physician or Staff, I should be able to sign in to the Provider Portal with my email and password, so that I can reach my work securely. | Rewritten to the story format (actual role + benefit); scope unchanged. Leading "- " removed; Role per SRS §1.4: no Administrator role |
| EPIC-AUTH-US-003 | 105 | role | Retained → Modified | Forgot Password | As a Physician or Staff, I should be able to reset my password by email when I forget it, so that I can regain access without support. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-AUTH-US-004 | 106 | role | Retained → Modified | Set Password | As a Physician or Staff, I should be able to set my password from my invitation, so that I can activate my account. | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: no Administrator role |
| EPIC-AUTH-US-013 | 109 | role | New → Modified | Log Out | As a Physician or Staff, I should be able to log out of the Provider Portal, so that no one can use my session after I finish. | Automatic sign-out after inactivity is EPIC-AUTH-US-011; Role per SRS §1.4: no Administrator role |
| EPIC-AUDIT-US-004 | 120 | role | New → Modified | View and filter audit log | As a Physician, I should be able to view the audit log and filter it by date range, action type, user, patient and module, so that I can trace who did what and when. | DP 39; Replaces EPIC-RPT-US-004; Physician access to full log open; Role per SRS §1.4: no Administrator role |
| EPIC-AUDIT-US-005 | 121 | role | New → Modified | View change details | As a Physician, I should be able to open an audit entry and see the previous and new value of each changed field, so that I can see exactly what changed. | Not in client documents; Role per SRS §1.4: no Administrator role |
| EPIC-AUDIT-US-007 | 123 | role | New → Modified | Export audit log | As a Physician, I should be able to export the filtered audit log to CSV, so that I can share it for compliance review. | Role per SRS §1.4: no Administrator role |

**Patient Portal**

| User Story ID | Row | Change | Status | Capability | User Story (proposed) | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| EPIC-WEB-US-003 | 6 | notes | Modified → Modified | Know the cost upfront | As a Visitor, I should be able to see the visit fee, that it does not include the medication, and that I pay only if approved, so that the cost holds no surprises. | $39.99 for every visit type; replaces $49.99 refill |
| EPIC-ELIG-US-001 | 7 | story | Modified → Modified | Complete the eligibility check | As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, age and sex (for sex-specific conditions) before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped. | Adds contact details held in the browser session only; split into EPIC-ELIG-US-002, -004 and -005 |
| EPIC-ELIG-US-002 | 8 | story | Retained → Modified | Current-state hard stop | As a Visitor, I should be able to be stopped when I am physically in a restricted, blocked or unlicensed state, so that I am only offered care that is legal where I am. | Check order: restricted list, condition block, active licence |
| EPIC-ELIG-US-003 | 9 | notes | New → New | Confirm state on return | As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or age, so that I only re-answer what can change. | Closes the age question: age and sex come from the profile; only state is asked. To confirm |
| EPIC-WEB-US-008 | 11 | story | New → Modified | Open footer and legal pages | As a Visitor, I should be able to open the Privacy, Terms, HIPAA Notice, Physician Credentials and Contact pages from the footer, so that I understand how my information is used before I start. | Content to come from the client; Design footer links are placeholders; Adds Physician Credentials and Contact; footer shared with the portals |
| EPIC-AUTH-US-007 | 21 | story | Retained → Modified | Manage my profile | As a Patient, I should be able to update my address, mobile and email, and change my legal name or date of birth with ID re-verification, so that my records stay current. | Adds name and DOB changes; email change verified by code |
| EPIC-AUTH-US-008 | 22 | story | Modified → Modified | Optional two-factor login | As a Patient, I should be able to turn on two-factor sign-in by SMS code, so that my health records are better protected. | Back to optional per SRS. Reverses the 30-Oct "required, always on" decision. To confirm |
| EPIC-WEB-US-004 | 25 | story | Modified → Modified | Activate my account | As a new Patient, I should be able to enter the code emailed to me and set a password, so that I can access my portal and go straight to my questionnaire. | Account creation is now EPIC-AUTH-US-015 |
| EPIC-IDV-US-001 | 27 | story | TBD → Modified | Verify my identity | As a Patient, I should be able to upload the front and back of my government ID and a selfie, so that the Physician can verify who I am before prescribing. | Both mandatory on the first visit, after screening passes. SRS Open Issue 22: re-verify after 12 months |
| EPIC-FUL-US-001 | 29 | story | Modified → Modified | Search for a pharmacy | As a Patient, I should be able to search for a pharmacy by name, ZIP or address, so that I can use the pharmacy I want. | Name and address search restored. To confirm |
| EPIC-FUL-US-002 | 30 | story | Modified → Modified | List of nearby pharmacies | As a Patient, I should be able to see a list and map of pharmacies near my home address, so that I can choose a convenient one. | Was near current device location (29-Oct). To confirm |
| EPIC-FUL-US-004 | 32 | notes | Retained → Retained | Change my selected pharmacy | As a Patient, I should be able to change my pharmacy until the Physician approves my visit, so that my prescription goes to the right place. | Self-service until approval confirmed; after that the "Change pharmacy" message topic applies |
| EPIC-INTAKE-US-006 | 41 | story | New → Modified | Select my refill medication | As a Patient, I should be able to confirm my diagnosis and pick my current medication, dose and frequency from lists during a bridge refill visit for hypertension, hyperlipidemia or hypothyroidism, so that I do not have to type them. | $39.99. Clonidine, PCSK9 inhibitors and methimazole/PTU excluded. SRS Open Issue 8: silent red flag assumed |
| EPIC-INTAKE-US-007 | 42 | story | New → Modified | Upload proof of current use | As a Patient, I should be able to upload three guided photos of my prescription label, so that the Physician can confirm I already take the medication. | Slots: patient name, dose and directions, last refill date. SRS Open Issue 7: same labels for HLD and thyroid |
| EPIC-INTAKE-US-008 | 43 | story | New → Modified | Enter readings and labs | As a Patient, I should be able to give my recent readings and lab results during a refill visit, so that the Physician can judge whether a bridge is safe. | Adds BP readings. BMP unlocks 90 days. SRS Open Issue 6: 30 days without a lab; HTN rule only |
| EPIC-RET-US-001 | 44 | story | Modified → Modified | Refill limit | As a Patient, I should be able to see when I have reached two approved bridge refills for a condition in 12 months and be directed to my own doctor, so that I understand the bridging limit and am not charged. | Per condition; only approved refills count; no visit created. SRS Open Issue 5: rolling 12 months |
| EPIC-FUL-US-007 | 47 | story | New → Modified | Upload condition photos | As a Patient, I should be able to upload photos of my condition after my questionnaire passes screening, so that the Physician can assess it visually. | Closes PRD §12.2-13: about 20 conditions, set per condition |
| EPIC-INTAKE-US-009 | 48 | story | Modified → Modified | Request a work or school note | As a Patient, I should be able to request a work or school note for an absence caused by illness, through a separate $39.99 visit, so that I can document the absence. | Illness, 2 or more symptoms, dates and format required; replaces "without proof of illness". SRS Open Issue 13: in scope. To confirm |
| EPIC-INTAKE-US-010 | 50 | notes | TBD → TBD | Two conditions in one visit | As a Patient, I should be able to include up to two conditions in one visit, so that I can get related care together at a reduced price. | Feasibility and price pending (A4, O7, O8). Requirements Summary §1: no discounted pricing. DP 26, DP 48; SRS Open Issue 19: not in the SRS; Thinkitive to propose. Stays TBD |
| EPIC-REF-US-003 | 51 | story | Modified → Modified | Referral at submit | As a Patient, I should be able to see a general in-person referral with urgent care near me and my primary care physician when I submit a questionnaire my answers flag red, without being asked for ID, pharmacy or payment, so that I know where to go and am not charged. | Trigger is Submit questionnaire. "At least two urgent cares" dropped. To confirm |
| EPIC-REF-US-002 | 84 | story | Modified → Modified | View my referral | As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, with the next step, the Physician's note and $0 charged, so that I know where to get in-person care. | Details visible only after sign-in |
| EPIC-MED-US-002 | 54 | story | Modified → Modified | Choose my medication | As a Patient, I should be able to choose exactly one medication option, including its form, from my condition's curated list, so that I get the treatment I prefer. | Replaces per-condition selection rules. Conflicts with the CIF combination rule. To confirm |
| EPIC-MED-US-007 | 59 | story | TBD → Modified | Add symptom relief | As a Patient, I should be able to add optional additional therapy where configured during treatment selection, so that I can manage symptoms while the main medication works. | SRS Open Issue 14: optional extras in the treatment step. Replaces post-approval only |
| EPIC-FUL-US-005 | 61 | story | Modified → Modified | Review and consent to telemedicine treatment | As a Patient, I should be able to read and accept the required consents before I submit my questionnaire, so that I understand the terms of asynchronous care. | Moved from before card to before Submit questionnaire (28-Oct email per SRS) |
| EPIC-FUL-US-006 | 62 | story | Modified → Modified | Review and submit my visit | As a Patient, I should be able to review my condition, treatment preference, pharmacy, card and price and submit my visit, so that it reaches the Physician. | Was edit answers; answers lock at Submit questionnaire |
| EPIC-MSG-US-007 | 64 | story | Modified → Modified | Raise an issue in a defined way | As a Patient, I should be able to send a message about a visit within its messaging window by choosing a topic and reason, with an optional short detail, so that I get the right help quickly. | Removes messaging while under review; opens on approval. To confirm |
| EPIC-MSG-US-009 | 66 | story | TBD → Modified | Resolve or reopen a thread | As a Patient, I should be able to read replies, mark a thread resolved and reopen a concern that was not solved within the messaging window, so that I can still get help in a structured way. | Replaces the permanent lock |
| EPIC-MSG-US-014 | 69 | story | New → Modified | See messaging window closed | As a Patient, I should be able to see that messaging for a visit has closed 7 days after approval, with advice to start a new visit or see someone in person, so that I know where to go for further care. | SRS Open Issue 10: 7 days from approval |
| EPIC-PAY-US-005 | 71 | notes | Modified → Modified | Pay via credit/debit card | As a Patient, I should be able to save my credit or debit card during the visit without being charged, so that I am charged only if the Physician approves my visit. | Charged on approval, no hold. SRS Open Issue 3: hold or send on failed charge |
| EPIC-PAY-US-010 | 75 | story | TBD → Modified | Update a failed card | As a Patient, I should be able to be told when my payment fails and update my card to complete my visit, so that my care is not blocked by a card problem. | SRS Open Issue 3: one retry, then ask the patient to update the card |
| EPIC-PORTAL-US-010 | 88 | status | TBD → Modified | Cancel a waiting visit | As a Patient, I should be able to cancel my visit before the Physician decides, so that I am not charged for care I no longer need. | SRS Open Issue 12: allowed before decision; template D2; $0 |

**Third party Integrations**

| User Story ID | Row | Change | Status | Capability | User Story (proposed) | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| EPIC-INT-US-002 | 4 | notes | Retained → Retained | E-prescriptions | As a Physician, I should be able to send prescriptions through a Surescripts-certified e-prescribing partner, so that pharmacies receive them electronically. | SRS Open Issue 4: vendor-neutral integration; DrFirst Rcopia or DoseSpot |
| EPIC-INT-US-006 | 7 | story | TBD → Modified | Maps and pharmacy directory | As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres by location or ZIP, so that I can choose where to go. | Phase 1 scope confirmed; vendor open |

### 3.3 Potential Duplicates

EPIC-WEB-US-001 and -005 overlap, as do EPIC-CASE-US-007 and -008. Both were flagged earlier. No change proposed.

### 3.4 Removed (needs separate approval)

| User Story ID | Why | Evidence | Caution |
|---|---|---|---|
| EPIC-INTAKE-US-011 | Work note added at the end of a visit (discounted). The SRS has only a separate $39.99 note visit | SRS §1.3 Prices, Epic 7 | Dr. Perez agreed this on the 29-Oct call (KD 14), and the SRS does not mention it |
| EPIC-FUL-US-008 | Home address before the card. The SRS collects it at account creation | SRS US-3.1 | Reverses the 29-Oct move; replaced by EPIC-AUTH-US-015 |
| EPIC-MSG-US-001 | Physician-started message. The SRS has clarification and replies only | SRS US-11.7, US-13.1 | Already flagged as fold-or-remove for the client |

Rows stay on the sheet with Status = Removed.

### 3.5 Doubts & Clarification Questions

| # | Doubt | SRS says | Other evidence | Applied in this proposal |
|---|---|---|---|---|
| D1 | Patient 2FA | Optional (US-3.5, NFR) | Required, always on: your decision, 30-Oct | SRS: optional |
| D2 | 29-Oct call is missing from the SRS source list | Pharmacies near home address; address at account creation; urgent care near the patient | 29-Oct call: current device location; address moved out of account creation; at least two urgent cares | SRS, on all three |
| D3 | Charge and failed transmission | Charge on approval (US-12.3), but cancelling a failed prescription is "no charge" (US-12.2) | 29-Oct: prescription sent only if payment succeeds | SRS wording. If charged on approval, a cancelled prescription needs a refund. Order to confirm |
| D4 | Red flags in the physician queue | Red flags are referred at submit and never reach the queue (US-4.6, 11.1) | SRS also has "Approve despite the red flag?" (US-11.6) and pre-filled rejection for red-flagged cases (US-11.9) | Story text unchanged. When can a physician see a red-flag case in Pending? |
| D5 | Identity on work notes | Approval impossible without verified identity (US-11.6) | Same SRS: no ID step for notes unless configured (US-7.2) | Story silent; to confirm |
| D6 | Messaging before approval | Opens on approval (US-9.1) | Same SRS lists a "cancel visit" topic; 29-Oct call allowed messaging during review | SRS: approval onward. Also unclear: can rejected or referred visits message? |
| D7 | One medication vs combinations | Exactly one main option (US-4.4) | CIF has combination and two-category rules; CIF wins on clinical matters by project precedence | SRS: one option. Which CIF conditions break? |
| D8 | Pregnancy greying | Glossary and grey-out rule include pregnancy and breastfeeding | US-4.4 AC: pregnancy does not grey options | No change to EPIC-MED-US-005. Which is right? |
| D9 | Price level | Condition price (US-14.1) and Visit prices (US-14.10) | Flat $39.99 everywhere | Both stories kept. Is there one price or two? |
| D10 | Staff permissions | "Messages as permitted"; refund permission to confirm | No Staff story in message handling; project-context allowed Administrator refunds | Physician only for messages and refunds. Facesheet given to Staff; clinical fields to confirm |
| D11 | Returning sex check | Age and sex from profile; only state asked (US-2.7) | Silent on a profile that fails a sex rule | Assumed the rule still applies |
| D12 | In the sheet, not in the SRS | No mention | EPIC-CDS-US-004 (dosing), CDS-006 (duplicate therapy), AUTH-009 (re-auth before prescribing), AUTH-012 (provider change password), AUDIT-009 | Left unchanged. Keep or remove? |
| D13 | Administrator role | Not in §1.4: Physician (Owner), Staff, Covering physician | project-context lists Administrator with catalogue, users and refunds | Re-roled to Physician or Staff. project-context needs updating |
| D14 | Unread emails | Top-ranked source | Not available locally | Please add them; anything resting on them is SRS-reported only |
| D15 | Physician session timeout | 30 minutes | project-context: 4 hours | SRS |

The SRS Open Issues are carried into the Notes of the stories they affect, using the SRS default. EPIC-DEC-US-018 and EPIC-INTAKE-US-010 stay TBD.

### 3.6 Retained & Covered

Stories not listed in §3.2 or §3.4 stay as they are. No row is marked Covered.

### 3.7 Status Change Table

| User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |
|---|---|---|---|---|---|
| EPIC-QUEUE-US-003 / 7 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Adds Staff | SRS Phase 1 (30-Oct-2026) US-13.3 | Update |
| EPIC-NOTIF-US-001 / 12 | Retained | Modified | Adds escalated messages, SLA warning, after-hours summary, quiet outside review hours. Cha | SRS Phase 1 (30-Oct-2026) US-10.2 | Update |
| EPIC-IDV-US-002 / 24 | New | Modified | Approve stays disabled until Verified. Doesn't match asks for new photos through clarifica | SRS Phase 1 (30-Oct-2026) US-11.4 | Update |
| EPIC-DEC-US-004 / 29 | TBD | Modified | Was "review before release to the patient". SRS Open Issue 1: instant referral assumed | SRS Phase 1 (30-Oct-2026) US-4.6, US-11.1 | Update |
| EPIC-DEC-US-019 / 45 | TBD | Modified | No physician UI in any prototype; no CIF (PRD §12.2-6); Design /visit/worknote shows limit | SRS Phase 1 (30-Oct-2026) US-7.3 | Update |
| EPIC-ERX-US-009 / 62 | TBD | Modified | Phase 1 confirmed by the SRS. Was "added later" (Q10) | SRS Phase 1 (30-Oct-2026) US-5.3, US-11.3 | Update |
| EPIC-MSG-US-002 / 64 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Only escalated and | SRS Phase 1 (30-Oct-2026) US-13.1 | Update |
| EPIC-MSG-US-003 / 65 | Retained | Modified | Template maintenance moves to EPIC-CFG-US-019 | SRS Phase 1 (30-Oct-2026) US-13.1 | Update |
| EPIC-MSG-US-004 / 66 | TBD | Modified | Was thread locking. Resolving without a reply needs a reason | SRS Phase 1 (30-Oct-2026) US-13.1, US-9.4 | Update |
| EPIC-MSG-US-011 / 69 | New | Modified | Routing order: emergency, physician review, auto-send. Topic routing is held in configurat | SRS Phase 1 (30-Oct-2026) US-9.2 | Update |
| EPIC-MSG-US-012 / 71 | New | Modified | "This is a flag, not an overnight page." The patient's immediate 911 alert is unchanged. W | SRS Phase 1 (30-Oct-2026) US-4.8, US-9.3 | Update |
| EPIC-USR-US-003 / 75 | TBD | Modified | Only the owner changes roles. Was TBD (Should Have, 2025) | SRS Phase 1 (30-Oct-2026) US-14.9 | Update |
| EPIC-CFG-US-001 / 78 | TBD | Modified | CIF-driven builder per SRS, not drag-and-drop | SRS Phase 1 (30-Oct-2026) US-14.3 | Update |
| EPIC-CFG-US-004 / 83 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged. Design statuses Li | SRS Phase 1 (30-Oct-2026) US-14.1 | Update |
| EPIC-CFG-US-005 / 84 | TBD | Modified | Stays per condition. Overlap with visit prices to confirm | SRS Phase 1 (30-Oct-2026) US-14.1 | Update |
| EPIC-CFG-US-008 / 95 | TBD | Modified | SRS Open Issue 15: new hard-stop types need a release | SRS Phase 1 (30-Oct-2026) US-2.1 to US-2.4, US-14.3 | Update |
| EPIC-CFG-US-009 / 96 | TBD | Modified | Closes the deployment conflict for flags | SRS Phase 1 (30-Oct-2026) US-14.3 | Update |
| EPIC-PAY-US-002 / 90 | TBD | Modified | Was dissatisfied patients. Staff refund permission to confirm | SRS Phase 1 (30-Oct-2026) US-12.5 | Update |
| EPIC-PAY-US-004 / 92 | Retained | Modified | $39.99 for acute, bridge refill and work or school note; replaces $49.99 refill | SRS Phase 1 (30-Oct-2026) US-14.10, §1.3 | Update |
| EPIC-PAY-US-008 / 93 | New | Modified | Staff is a separate role (closes DP 12, DP 35); entry is logged | SRS Phase 1 (30-Oct-2026) US-5.4, US-13.3 | Update |
| EPIC-AUTH-US-001 / 110 | Retained | Modified | Mandatory for all provider users | SRS Phase 1 (30-Oct-2026) US-3.6 | Update |
| EPIC-AUTH-US-011 / 107 | New | Modified | Split by role from EPIC-AUTH-US-010; 30 minutes idle; replaces 4 hours | SRS Phase 1 (30-Oct-2026) US-3.6 | Update |
| EPIC-RPT-US-001 / 115 | TBD | Modified | Confirmed in Phase 1 by the SRS | SRS Phase 1 (30-Oct-2026) US-4.2, US-11.3, US-15.1 | Update |
| EPIC-RPT-US-002 / 113 | New | Modified | DP 38; Adds screening statistics; hard-stop counts stay anonymous | SRS Phase 1 (30-Oct-2026) US-15.1 | Update |
| EPIC-RPT-US-003 / 114 | New | Modified | Split: auto-sent message QA moves to EPIC-RPT-US-005 | SRS Phase 1 (30-Oct-2026) US-15.2 | Update |
| EPIC-AUDIT-US-008 / 124 | New | Modified | Was "permanently"; minimum 6 years | SRS Phase 1 (30-Oct-2026) US-15.3 | Update |
| EPIC-ELIG-US-002 / 8 | Retained | Modified | Check order: restricted list, condition block, active licence | SRS Phase 1 (30-Oct-2026) US-2.2 | Update |
| EPIC-WEB-US-008 / 11 | New | Modified | Content to come from the client; Design footer links are placeholders; Adds Physician Cred | SRS Phase 1 (30-Oct-2026) US-1.9 | Update |
| EPIC-AUTH-US-007 / 21 | Retained | Modified | Adds name and DOB changes; email change verified by code | SRS Phase 1 (30-Oct-2026) US-8.9 | Update |
| EPIC-IDV-US-001 / 27 | TBD | Modified | Both mandatory on the first visit, after screening passes. SRS Open Issue 22: re-verify af | SRS Phase 1 (30-Oct-2026) US-5.2 | Update |
| EPIC-INTAKE-US-006 / 41 | New | Modified | $39.99. Clonidine, PCSK9 inhibitors and methimazole/PTU excluded. SRS Open Issue 8: silent | SRS Phase 1 (30-Oct-2026) US-6.2 | Update |
| EPIC-INTAKE-US-007 / 42 | New | Modified | Slots: patient name, dose and directions, last refill date. SRS Open Issue 7: same labels  | SRS Phase 1 (30-Oct-2026) US-6.4 | Update |
| EPIC-INTAKE-US-008 / 43 | New | Modified | Adds BP readings. BMP unlocks 90 days. SRS Open Issue 6: 30 days without a lab; HTN rule o | SRS Phase 1 (30-Oct-2026) US-6.5 | Update |
| EPIC-FUL-US-007 / 47 | New | Modified | Closes PRD §12.2-13: about 20 conditions, set per condition | SRS Phase 1 (30-Oct-2026) US-5.1 | Update |
| EPIC-MED-US-007 / 59 | TBD | Modified | SRS Open Issue 14: optional extras in the treatment step. Replaces post-approval only | SRS Phase 1 (30-Oct-2026) US-4.4 | Update |
| EPIC-MSG-US-009 / 66 | TBD | Modified | Replaces the permanent lock | SRS Phase 1 (30-Oct-2026) US-9.4 | Update |
| EPIC-MSG-US-014 / 69 | New | Modified | SRS Open Issue 10: 7 days from approval | SRS Phase 1 (30-Oct-2026) US-9.1 | Update |
| EPIC-PAY-US-010 / 75 | TBD | Modified | SRS Open Issue 3: one retry, then ask the patient to update the card | SRS Phase 1 (30-Oct-2026) US-12.4, US-8.8 | Update |
| EPIC-PORTAL-US-010 / 88 | TBD | Modified | SRS Open Issue 12: allowed before decision; template D2; $0 | SRS Phase 1 (30-Oct-2026) US-5.7 | Update |
| EPIC-INT-US-006 / 7 | TBD | Modified | Phase 1 scope confirmed; vendor open | SRS Phase 1 (30-Oct-2026) US-5.3, US-4.7 | Update |
| EPIC-ERX-US-008 / 61 | New | Modified | 210 characters; never drug, dose or quantity; no prior authorization. Content not supplied | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-USR-US-002 / 74 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged. Was "provider Admi | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-002 / 79 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-006 / 85 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-007 / 86 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged. Design routes clin | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-014 / 87 | New | Modified | Role per SRS §1.4: no Administrator role | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-PAY-US-001 / 89 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-PAY-US-003 / 91 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-012 / 99 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-013 / 100 | New | Modified | Updated state list pending from the client. DP 27; Design launch list (CA, CT, FL, IA, IL, | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-015 / 101 | New | Modified | Design: wording read-only; changes proposed to Dr. Perez and published as a version; Role  | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-CFG-US-017 / 102 | New | Modified | Pharmacy Toolkit lists lorazepam for Flight Anxiety and the Rejection Library mentions ben | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUTH-US-002 / 104 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged. Leading "- " remov | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUTH-US-003 / 105 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUTH-US-004 / 106 | Retained | Modified | Rewritten to the story format (actual role + benefit); scope unchanged; Role per SRS §1.4: | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUTH-US-013 / 109 | New | Modified | Automatic sign-out after inactivity is EPIC-AUTH-US-011; Role per SRS §1.4: no Administrat | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUDIT-US-004 / 120 | New | Modified | DP 39; Replaces EPIC-RPT-US-004; Physician access to full log open; Role per SRS §1.4: no  | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUDIT-US-005 / 121 | New | Modified | Not in client documents; Role per SRS §1.4: no Administrator role | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-AUDIT-US-007 / 123 | New | Modified | Role per SRS §1.4: no Administrator role | SRS Phase 1 (30-Oct-2026) §1.4 | Update |
| EPIC-INTAKE-US-011 / 49 | New | Removed | Discounted price to be set by Dr. Perez ("like $15" was an example). Dates rules for AC: b | SRS §1.3 Prices, Epic 7 | Separate approval |
| EPIC-FUL-US-008 / 33 | New | Removed | Moved out of account creation. Exact screen order is open (DP 3); Removed: Home address be | SRS US-3.1 | Separate approval |
| EPIC-MSG-US-001 / 70 | TBD | Removed | Overlaps rows 58–59; "send secure messages" reads as free text, which is out of scope. Fol | SRS US-11.7, US-13.1 | Separate approval |

### 3.8 INVEST Check

| User Story ID | I | N | V | E | S | T | Flag | Fix |
|---|---|---|---|---|---|---|---|---|
| EPIC-QUEUE-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-QUEUE-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-QUEUE-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-NOTIF-US-001 | ✅ | ✅ | ✅ | ✅ | ⚠️ | ✅ | Bundles alert triggers with a daily summary | Accept, or split the summary out |
| EPIC-CASE-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CASE-US-009 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-IDV-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-DEC-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-DEC-US-011 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-DEC-US-018 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-DEC-US-019 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ERX-US-007 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | Charge state on cancel is unclear | Doubt D3 |
| EPIC-ERX-US-009 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-011 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-012 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-USR-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-USR-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-005 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-009 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PAY-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PAY-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PAY-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-AUTH-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-AUTH-US-011 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-RPT-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-RPT-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-RPT-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-AUDIT-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ELIG-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ELIG-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-WEB-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-AUTH-US-007 | ✅ | ✅ | ✅ | ✅ | ⚠️ | ✅ | Contact edits plus name and DOB change | Accept, or split the re-verification path |
| EPIC-AUTH-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-WEB-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-IDV-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-FUL-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-FUL-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-007 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-RET-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-FUL-US-007 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-009 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | Identity step for notes is unclear | Doubt D5 |
| EPIC-REF-US-003 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-REF-US-002 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MED-US-002 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | Conflicts with CIF combination rules | Doubt D7 |
| EPIC-MED-US-007 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-FUL-US-005 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-FUL-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-007 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-009 | ✅ | ✅ | ✅ | ✅ | ⚠️ | ✅ | Read, resolve and reopen | Accept: mirrors SRS US-9.4 |
| EPIC-MSG-US-014 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PAY-US-010 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | Hold or send on failure is open | Open Issue 3 |
| EPIC-INT-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-WEB-US-012 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-WEB-US-013 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ELIG-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ELIG-US-005 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-ELIG-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-AUTH-US-015 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-012 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-013 | ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ | Follows EPIC-FUL-US-005 (consents) | Sequence only |
| EPIC-INTAKE-US-014 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-015 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-016 | ✅ | ✅ | ✅ | ✅ | ⚠️ | ✅ | Adherence, supply and terms together | Accept: mirrors SRS US-6.7 |
| EPIC-INTAKE-US-017 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INTAKE-US-018 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PORTAL-US-012 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PORTAL-US-013 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-MSG-US-015 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-DEC-US-020 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-USR-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-018 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-019 | ✅ | ✅ | ✅ | ✅ | ⚠️ | ✅ | Several libraries in one story | Accept: one shared library screen in SRS US-14.7 |
| EPIC-CFG-US-020 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-CFG-US-021 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-PAY-US-011 | ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ | Depends on the transmission order | Open Issue 2 |
| EPIC-PAY-US-012 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-RPT-US-005 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |
| EPIC-INT-US-007 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |  |  |

Role-only and notes-only rows are not re-checked. Flags do not block the proposal.

## 4. Gap Analysis

Every New row in §3.1 is a gap: the capability is in the SRS and no existing story covers it. Reverse gaps are D12.

## 5. Traceability Matrix

IDs omit the EPIC- prefix.

| SRS story | Coverage before this update | Sheet story |
|---|---|---|
| US-1.1 | Covered | WEB-010, WEB-003 |
| US-1.2 | Covered | WEB-001, WEB-005 |
| US-1.3 | Missing | WEB-US-012 |
| US-1.4 | Covered | WEB-002, WEB-006 |
| US-1.5 | Missing | WEB-US-013 |
| US-1.6 | Covered | WEB-007 |
| US-1.7 | Covered | WEB-010 |
| US-1.8 | Covered | WEB-011 |
| US-1.9 | Partially covered | WEB-US-008 |
| US-2.1 | Partially covered | CFG-US-008, ELIG-US-001 |
| US-2.2 | Partially covered | CFG-US-008, ELIG-US-002 |
| US-2.3 | Partially covered | CFG-US-008, ELIG-US-004 |
| US-2.4 | Partially covered | CFG-US-008, ELIG-US-005 |
| US-2.5 | Covered | REF-001 |
| US-2.6 | Missing | ELIG-US-006 |
| US-2.7 | Covered | ELIG-003 |
| US-3.1 | Missing | AUTH-US-015 |
| US-3.2 | Partially covered | WEB-US-004 |
| US-3.3 | Covered | AUTH-005 |
| US-3.4 | Covered | AUTH-006 |
| US-3.5 | Partially covered | AUTH-US-008 |
| US-3.6 | Partially covered | AUTH-US-001, AUTH-US-011 |
| US-4.1 | Covered | INTAKE-001, -002, -004, -005 |
| US-4.2 | Partially covered | RPT-US-001, INTAKE-US-012 |
| US-4.3 | Covered | MED-001, MED-004 |
| US-4.4 | Partially covered | MED-US-002, MED-US-007 |
| US-4.5 | Partially covered | FUL-US-005 |
| US-4.6 | Partially covered | DEC-US-004, REF-US-003, FUL-US-006, INTAKE-US-013 |
| US-4.7 | Partially covered | REF-US-003, INT-US-006 |
| US-4.8 | Partially covered | INTAKE-003, MSG-US-012 |
| US-4.9 | Missing | PORTAL-US-013 |
| US-4.10 | Covered | RET-002, RET-003 |
| US-5.1 | Partially covered | FUL-US-007 |
| US-5.2 | Partially covered | IDV-US-001 |
| US-5.3 | Partially covered | ERX-US-009, FUL-US-001, FUL-US-002, INT-US-006 |
| US-5.4 | Partially covered | PAY-005, PAY-US-008 |
| US-5.5 | Partially covered | FUL-US-006 |
| US-5.6 | Covered | FUL-004 |
| US-5.7 | Partially covered | PORTAL-US-010 |
| US-6.1 | Partially covered | RET-US-001 |
| US-6.2 | Partially covered | INTAKE-US-006 |
| US-6.3 | Missing | INTAKE-US-014 |
| US-6.4 | Partially covered | INTAKE-US-007 |
| US-6.5 | Partially covered | INTAKE-US-008 |
| US-6.6 | Missing | INTAKE-US-015 |
| US-6.7 | Missing | INTAKE-US-016 |
| US-7.1 | Missing | INTAKE-US-017 |
| US-7.2 | Partially covered | INTAKE-US-009 |
| US-7.3 | Partially covered | DEC-US-019, INTAKE-US-018 |
| US-8.1 | Missing | PORTAL-US-012 |
| US-8.2 | Covered | PORTAL-006, WEB-009 |
| US-8.3 | Covered | PORTAL-003 |
| US-8.4 | Covered | PORTAL-004, PORTAL-005, DEC-016 |
| US-8.5 | Partially covered | REF-US-002 |
| US-8.6 | Covered | CLAR-001 |
| US-8.7 | Covered | PORTAL-007 |
| US-8.8 | Partially covered | PAY-006, PAY-007, PAY-US-010 |
| US-8.9 | Partially covered | AUTH-US-007 |
| US-8.10 | Covered | PAY-009, FUL-003 |
| US-8.11 | Covered | NOTIF-006, PORTAL-009, AUTH-014 |
| US-9.1 | Partially covered | MSG-US-007, MSG-US-014 |
| US-9.2 | Partially covered | MSG-US-011 |
| US-9.3 | Partially covered | MSG-010, MSG-US-012, MSG-US-015 |
| US-9.4 | Partially covered | MSG-US-004, MSG-US-009 |
| US-10.1 | Covered | NOTIF-002 to -005 |
| US-10.2 | Partially covered | NOTIF-US-001 |
| US-11.1 | Partially covered | QUEUE-001, -004, -005, QUEUE-US-002, QUEUE-US-006, CASE-US-009, DEC-US-004 |
| US-11.2 | Covered | CASE-010 |
| US-11.3 | Partially covered | CASE-003 to -008, ERX-US-009, RPT-US-001 |
| US-11.4 | Partially covered | IDV-US-002 |
| US-11.5 | Covered | DEC-014, -015, -017 |
| US-11.6 | Partially covered | DEC-009, -010, -013, ERX-001, -002, CASE-US-009 |
| US-11.7 | Covered | MSG-005 |
| US-11.8 | Covered | DEC-005 to -008, DEC-012 |
| US-11.9 | Partially covered | DEC-US-011 |
| US-11.10 | Partially covered | DEC-US-018, DEC-US-020 |
| US-12.1 | Covered | ERX-004 to -006, ERX-008 |
| US-12.2 | Partially covered | ERX-US-007 |
| US-12.3 | Missing | PAY-US-011 |
| US-12.4 | Partially covered | PAY-US-010, PAY-US-012 |
| US-12.5 | Partially covered | PAY-US-002 |
| US-13.1 | Partially covered | MSG-US-002, MSG-US-003, MSG-US-004 |
| US-13.2 | Missing | RPT-US-005 |
| US-13.3 | Partially covered | QUEUE-US-003, CASE-US-002, PAY-US-008, USR-US-004 |
| US-14.1 | Partially covered | CFG-014, CFG-US-004, CFG-US-005 |
| US-14.2 | Covered | CFG-006, -007, -011, -017 |
| US-14.3 | Partially covered | CFG-002, CFG-US-001, CFG-US-003, CFG-US-008, CFG-US-009 |
| US-14.4 | Covered | CFG-012, -013 |
| US-14.5 | Missing | CFG-US-018 |
| US-14.6 | Covered | CFG-016 |
| US-14.7 | Partially covered | CFG-015, ERX-008, CFG-US-019 |
| US-14.8 | Partially covered | USR-US-001, CFG-US-020 |
| US-14.9 | Partially covered | DEC-US-018, USR-US-001, USR-US-003 |
| US-14.10 | Partially covered | PAY-US-004, CFG-US-021 |
| US-15.1 | Partially covered | RPT-US-001, RPT-US-002 |
| US-15.2 | Partially covered | RPT-US-003 |
| US-15.3 | Partially covered | AUDIT-001 to -007, AUDIT-US-008 |

## 6. Sheet Hygiene Findings

- New rows have blank Required?, Priority and estimates, so the totals rows exclude them.
- The Overview tab still lists the earlier module set; not changed.

## 7. Update Summary

**Approved:** 2026-10-30, "update the userstorie sheet": the 117 non-removal changes. The 3 removals were not approved and were not applied. Patient 2FA follows the SRS (optional); not separately confirmed.

**Applied:** batches 1-11, 110 ops, every apply verification line OK. Batch 12 (7 adds) was blocked at dry run and not applied.

**Final re-read:** 106 of the 110 still match. Edits not made by this run appeared on the sheet during the apply (18:50-19:18 IST). Drive revisions show only the shared account, so the editor is not identified.

| Item | State on the sheet | Effect |
|---|---|---|
| Third party Integrations columns K, L | Deleted, with all their content | EPIC-INT-US-002 and -006 lost the Source Reference and Notes from this run; EPIC-INT-US-006 keeps its other edits. Blocks EPIC-INT-US-007 |
| EPIC-ELIG-US-001 | Row deleted after this run updated it | Eligibility check story gone |
| EPIC-ELIG-US-002 | Rewritten to bundle state, age and sex | Overlaps EPIC-ELIG-US-004 and -005 |
| EPIC-NOTIF-US-004 | Status set to Removed | Not in this proposal |

**Not applied:** EPIC-CFG-US-019, -020, -021, EPIC-PAY-US-011, -012, EPIC-RPT-US-005, EPIC-INT-US-007. These edits were left in place and nothing was restored.

**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit
