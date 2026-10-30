# User Story Analysis — Ecura Health — Full inventory review (Phase 1)

- **Run:** 2026-10-27 · Narrator (user-stories-agent) · scope **Full** · scale **Enterprise**
- **Baseline sheet:** "Copy of Telemedicine Feature list -Erica" — https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84 (read 2026-10-27 with `gsheet.js read` → `baseline.json`; Discussion Points column C read with the gdrive MCP)
- **Status:** APPLIED 2026-10-27/28 after approval — see §7.
- **Evidence files (this folder):** `evidence-calls.md` (earlier calls), `evidence-prd-visitflow.md` (PRD + Visit Flow), `evidence-specs-prototypes.md` (specs, prototypes, live design). Their DP-row matches were made without the Discussion Points text; this analysis re-matches DP items by content (DP # = Sr.No on that tab).

## 0. Structural proposal (needed before any story edit)

The sheet has **no User Story ID, Status, Source Reference, or Notes or Change Rationale column** on any story tab.

| #   | Change                                                                                                                                                                                                                                           | Tabs                                                      | How                                                                                                                                                                                                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S1  | Add **User Story ID** as the new first column and backfill every story row with `EPIC-<MODULE>-US-NNN` (modules from project-context → Key Modules; integrations use `INT`)                                                                      | Provider Portal, Patient Portal, Third party Integrations | `addColumn storyId before srNo`, then `modify` per row                                                                                                                                              |
| S2  | Add a **Status** column after User Story; set every existing story (Retained / Modified / TBD) and every new row (New / TBD)                                                                                                                     | same                                                      | `addColumn status before required`. The script creates a plain-text column; a Status dropdown (Retained, Removed, Modified, New, TBD, Covered) needs one extra Sheets API call — approve separately |
| S3  | Add **Source Reference** and **Notes or Change Rationale** after the last column                                                                                                                                                                 | same                                                      | `addColumn sourceRef`, `addColumn notes`                                                                                                                                                            |
| S4  | Name actual roles: the Provider Portal stories all say "provider". Proposed: rewrite to **Physician**, **Administrator** (PP r65 "provider Admin"), or **Physician or Administrator** (configuration rows) — wording only, status stays Retained. **Recommended** — without it about 60 Retained/TBD rows keep the umbrella role | Provider Portal                                           | `modify userStory` per row (optional — approve separately)                                                                                                                                          |

The `#` (Sr. No) column, Required?, Priority, FE/BE and Client comments are kept unchanged. New rows leave Required?, Priority, FE and BE blank for the client and estimating team.

## 1. Source Summary

| #   | File or Resource                                                                    | Location or Link                                                                                                                                                   | Source Type               | Date or Version                                    | Analyzed                                                                                      |
| --- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 1   | Copy of Telemedicine Feature list -Erica                                            | Google Sheet 1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84                                                                                                          | Sheet (baseline)          | read 2026-10-27                                    | Yes — 5 tabs, 117 story rows + 29 Overview rows + 48 Discussion Points                        |
| 2   | MOM — Discovery / workflow confirmation                                             | outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md                                                                                       | MOM                       | 2026-10-26                                         | Yes — full (KD 1–27, A1–A14, O1–O11)                                                          |
| 3   | MOMs + transcripts — pre-discovery, phase-1 scoping, feature list/costing, kick-off | outputs/mom-agent/date-mom/ (08-18, 08-22, 08-23, 09-04, kick-off); project-docs/transcripts/01–05                                                                 | MOM + Transcript          | 2026-08-18 … 2026-10-24 (years partly unconfirmed) | Yes — via evidence agent; 3 line refs spot-checked                                            |
| 4   | Requirements Summary for Thinkitive (governing)                                     | project-docs/client-documents/01-governing/ecura-thinkitive-requirements-summary.md                                                                                | Client doc                | current                                            | Yes — full                                                                                    |
| 5   | Requirements from Dr Erica                                                          | project-docs/client-documents/01-governing/requirements-from-dr-erica.md                                                                                           | Client doc (Sheet export) | 2026-10-27                                         | Yes                                                                                           |
| 6   | Client document digests + conflicts index                                           | project-docs/client-documents/digests/ (00-index, emr-dev-spec, messaging-system-reference, pharmacy-toolkit, rejection-response-library, cif-library, prototypes) | Client doc digests        | 2026-10-27                                         | Yes — CIF platform rules only; Rejection Library rules + sample conditions                    |
| 7   | HTML prototypes (19 Phase 1)                                                        | project-docs/client-documents/03-prototypes/                                                                                                                       | HTML prototype            | client handoff                                     | Partial — via prototypes digest; `ecura-ccm-htn`, `ecura-phase3-dashboard` excluded (Phase 3) |
| 8   | PRD                                                                                 | project-docs/ba-workflows/prd-text.txt                                                                                                                             | BA doc                    | 2026-10-26                                         | Yes — full                                                                                    |
| 9   | Ecura Visit Flow (53 steps)                                                         | project-docs/ba-workflows/visit-flow-steps.txt                                                                                                                     | BA doc                    | pre-26-Oct                                         | Yes — full                                                                                    |
| 10  | Live design                                                                         | https://erica-khaki.vercel.app/                                                                                                                                    | Design (web)              | fetched 2026-10-27                                 | Partial — home page only; /conditions and /portal not fetched                                 |

**Not analyzed / excluded:** Figma (no link in sources); `project-docs/screenshots/` and `recordings/` (empty); 2025 client-vision files (background only); `Existing-MoM/`, MOM-2026-10-09 and `feature-mom/` (another client); the CIF Library per-condition clinical rules (not story-level).

## 2. Coverage Summary

**Basis:** counted by story outcome, once per capability, so the three overlapping evidence files are not double-counted.

| Classification    | Count | Meaning here                                                                                         |
| ----------------- | ----- | ---------------------------------------------------------------------------------------------------- |
| Covered           | 83    | Existing stories that remain valid (proposed Retained)                                               |
| Partially covered | 23    | Existing stories whose scope changed (proposed Modified)                                             |
| Missing           | 30    | Distinct capabilities with no story (proposed New)                                                   |
| Conflicting       | 11    | Existing stories contradicted by a source of equal or higher authority (proposed TBD)                |
| Unclear           | 10    | Missing capabilities that cannot be written as final until the client decides (new rows, status TBD) |
| Non-story gaps    | 9     | Non-functional / architectural requirements — handed to the SRS Agent (§4)                           |

| Epic (module) | Covered | Partial | Missing | Conflicting | Unclear |
|---|---|---|---|---|---|
| AUTH | 7 | 0 | 2 | 0 | 0 |
| CASE | 6 | 3 | 1 | 0 | 0 |
| CDS | 3 | 0 | 1 | 1 | 0 |
| CFG | 6 | 2 | 3 | 4 | 0 |
| CLAR | 0 | 0 | 1 | 0 | 0 |
| DEC | 11 | 5 | 0 | 1 | 2 |
| ELIG | 1 | 1 | 0 | 0 | 0 |
| ERX | 7 | 0 | 1 | 0 | 0 |
| FUL | 6 | 0 | 1 | 0 | 0 |
| IDV | 0 | 0 | 0 | 1 | 0 |
| INT | 3 | 1 | 1 | 0 | 1 |
| INTAKE | 4 | 1 | 3 | 0 | 2 |
| MED | 4 | 0 | 2 | 0 | 1 |
| MSG | 4 | 1 | 0 | 3 | 1 |
| NOTIF | 4 | 1 | 1 | 0 | 0 |
| PAY | 4 | 1 | 2 | 1 | 0 |
| PORTAL | 2 | 3 | 1 | 0 | 0 |
| QUEUE | 4 | 3 | 0 | 0 | 0 |
| REF | 0 | 0 | 2 | 0 | 0 |
| RET | 0 | 0 | 2 | 0 | 1 |
| RPT | 0 | 0 | 3 | 0 | 1 |
| USR | 1 | 1 | 0 | 0 | 1 |
| WEB | 6 | 0 | 3 | 0 | 0 |

## 3. Proposed User Story Changes

IDs: existing rows numbered in sheet order per epic; new rows take the next free number in their epic. No existing story is proposed for removal. TBD = keep the row as is, mark TBD, and record the open point in Notes.

### Counts

| Tab | Existing stories | Retained | Modified | TBD | New rows (New / TBD) |
|---|---|---|---|---|---|
| Provider Portal | 73 | 50 | 14 | 9 | 15 (11 / 4) |
| Patient Portal | 40 | 30 | 8 | 2 | 23 (18 / 5) |
| Third party Integrations | 4 | 3 | 1 | 0 | 2 (1 / 1) |
| **Total** | **117** | **83** | **23** | **11** | **40 (30 / 10)** |

### (1) New stories — sheet format

**Provider Portal**

| User Story ID | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| **Patient Chart Review** | | | | | | |
| EPIC-CASE-US-010 | Physician Brief | Physician Brief summary | As a Physician, I should be able to see a Physician Brief at the top of case review showing the patient-reported condition, the treatment selected by patient, what the rules cannot assess, and a link to each source answer, so that I can make a safe decision quickly. | New | Requirements Summary §5 (Physician Brief panel) | Placement and scope open (PRD §12.2-11) |
| EPIC-RPT-US-001 | Non-Approved Submissions | Review non-approved answers | As a Physician, I should be able to review the answers of patients who were not approved and see when a returning patient changes an earlier answer, so that I can tune my questionnaires and spot repeat attempts. | TBD | MOM 2026-10-26 (Discovery / workflow confirmation) §4 (KD 26); ecura-physician-dashboard.html (Triage Log) | Impact not yet assessed (A12). DP 34 |
| **Clinical Decision Support** | | | | | | |
| EPIC-CDS-US-005 | Refill Flags | Refill clinical flags | As a Physician, I should be able to see refill-specific flags (elevated blood pressure, abnormal TSH, overdue labs) on a refill case, so that I can judge whether a bridge prescription is safe. | New | PRD §8.3; EMR Dev Spec §4.2; MOM 2026-10-26 (Discovery / workflow confirmation) §6 |  |
| **Visit Actions** | | | | | | |
| EPIC-AUTH-US-009 | Re-Authentication | Re-authenticate before prescribing | As a Physician, I should be able to re-authenticate before I approve a prescription, so that only I can release prescriptions. | New | PRD §8.4, §11.2 (Security); EMR Dev Spec §7.1 |  |
| EPIC-DEC-US-018 | Coverage Physician | Cover during absence | As a Coverage Physician, I should be able to review and decide the cases routed to me while the primary Physician is away, so that patients still get a timely review. | TBD | Requirements Summary §7 (Coverage physician); PRD §12.1-6; ecura-physician-dashboard.html (Escalate) | Multi-physician routing at launch or deferred — client decision (DP 40) |
| EPIC-DEC-US-019 | Work Note | Issue a work or school note | As a Physician, I should be able to review a work-note request and issue a signed note to the patient's portal, so that the patient has valid documentation. | TBD | PRD §6.7 (WORK NOTE); ecura-work-note.html | No physician UI in any prototype; no CIF (PRD §12.2-6) |
| **Prescription Management** | | | | | | |
| EPIC-ERX-US-008 | Pharmacy Notes | Per-condition pharmacy notes | As a Physician or Administrator, I should be able to maintain the pharmacy note for each condition, with the state telemedicine statute and universal footer added automatically, so that every prescription carries compliant pharmacy text. | New | Requirements Summary §5 (e-Prescribing), §6 (Configuration) | 210 characters; never drug, dose or quantity; no prior authorization. Content not supplied (PRD §12.2-8). DP 37 |
| **Payments** | | | | | | |
| EPIC-PAY-US-008 | Staff Card Entry | Enter card for a patient | As Clinic staff or a Physician, I should be able to enter a patient's card details in the Provider Portal when the patient calls the clinic, so that the patient can complete the visit. | New | MOM 2026-10-26 (Discovery / workflow confirmation) §11 (KD 14) | Separate Clinic staff login is TBD (DP 12, DP 35) |
| **Rules Configurations** | | | | | | |
| EPIC-CFG-US-013 | State Lists | Maintain state lists | As an Administrator, I should be able to maintain the async-restricted state list and the launch-state list as separate configurations, so that hard stops and marketing reach are managed independently. | New | Requirements Summary §7 (Launch state list); MOM 2026-10-26 (Discovery / workflow confirmation) §13 (A7) | Updated state list pending from the client. DP 27 |
| EPIC-CFG-US-014 | Categories | Manage categories | As an Administrator, I should be able to add, rename, and re-categorize condition categories and subcategories without a release, so that website navigation stays current. | New | Requirements Summary §3 (Conditions navigation) |  |
| EPIC-CFG-US-015 | Content Libraries | Maintain rejection library | As a Physician or Administrator, I should be able to maintain the Rejection Response Library messages by condition and reason, so that pre-filled rejection text stays accurate. | New | Requirements Summary §5 (Flag rendering); PRD §9.5 |  |
| **Settings** | | | | | | |
| EPIC-USR-US-003 | Users | Manage users | As an Administrator, I should be able to add, edit, and disable Physician and Administrator users, so that access matches the practice team. | TBD | Requirements Summary §6 (Administrative backend); Transcript 2026-09-04 l.85 | 04-Sep: Thinkitive proposed Should Have; Overview row 23 in scope. DP 12 |
| **Reporting & Audit** *(new section)* | | | | | | |
| EPIC-RPT-US-002 | Reports | Visit and revenue reports | As an Administrator, I should be able to view visit volume by condition, visit type, and date range, and revenue by date range, so that I can track how the practice is performing. | New | Requirements Summary §6 (Administrative backend) | DP 38 |
| EPIC-RPT-US-003 | QA Review | QA case review | As a Physician, I should be able to review a sample of completed cases and auto-routed message threads in a QA interface, so that I can check quality over time. | New | Requirements Summary §6; Messaging System Reference §5 (Physician audit) | Monthly sample: greater of 10% or 20 threads. DP 38 |
| EPIC-RPT-US-004 | Audit Log | View the audit log | As an Administrator, I should be able to view the audit log of PHI access, decisions, prescriptions, and configuration changes, so that the practice can demonstrate HIPAA compliance. | New | Requirements Summary §6 (HIPAA infrastructure); Transcript 2026-08-23 l.632 | DP 39 |

**Patient Portal**

| User Story ID | Category | Capability | User Story | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| **Website Flow** | | | | | | |
| EPIC-WEB-US-007 | Coming Soon | Get notified at launch | As a Visitor, I should be able to see a coming-soon page for a condition that is not live yet and leave my email, so that I am told when it launches. | New | PRD §5.4; ecura-intake-placeholder.html; live design (erica-khaki.vercel.app, "Soon" conditions) | Consent and storage of the captured email to confirm |
| EPIC-WEB-US-008 | Legal Content | Read privacy and terms | As a Visitor, I should be able to read the privacy policy, terms and conditions, and HIPAA notice on the website, so that I understand how my information is used before I start. | New | Requirements from Dr Erica (Sheet) #2; live design footer | Content to come from the client |
| EPIC-WEB-US-009 | Visit Type | Choose acute or refill | As a Visitor, I should be able to choose between a new (acute) visit and a refill visit when I start, so that I enter the right flow for my need. | New | Requirements Summary §1; MOM 2026-10-26 (Discovery / workflow confirmation) §9 (KD 11); live design /conditions?type=refill | Patient-facing name for "refill" pending (A3) |
| EPIC-REF-US-001 | Hard-Stop Referral | See why I cannot be treated | As a Visitor, I should be able to see an on-screen referral page when a hard stop ends my visit, explaining why Ecura cannot help and what care to seek, so that I know where to go next. | New | Requirements Summary §2 (HARD STOP, The referral page); MOM 2026-10-26 (Discovery / workflow confirmation) §3 (KD 4) | Printable; nothing stored or emailed; no charge |
| **Condition Selection & Assessment** | | | | | | |
| EPIC-INTAKE-US-006 | Refill Visit | Request a bridging refill | As a Patient, I should be able to request a refill visit for hypertension, hyperlipidemia, or hypothyroidism by selecting my current medication, dose, and frequency, so that I can bridge my existing prescription until I see my own doctor. | New | Requirements Summary §1; MOM 2026-10-26 (Discovery / workflow confirmation) §6 (KD 9); ecura-htn-questionnaire.html, ecura-hld-questionnaire.html, ecura-thyroid-questionnaire.html; EMR Dev Spec §4 | Clonidine and PCSK9 inhibitors excluded before start. Price $49.99 (RS) vs $39.99 (Dev Spec). DP 28 |
| EPIC-INTAKE-US-007 | Refill Visit | Upload proof of current use | As a Patient, I should be able to upload photos of my prescription bottle or label, so that the Physician can confirm I already take the medication. | New | MOM 2026-10-26 (Discovery / workflow confirmation) §6 (KD 9) | About 3 photos: name, medication, dose, frequency, last-prescribed date |
| EPIC-INTAKE-US-008 | Refill Visit | Provide recent lab results | As a Patient, I should be able to upload or enter my recent lab results with their dates during a refill visit, so that the Physician can check they are current. | New | PRD §6.7 (REFILL); EMR Dev Spec §4.5, §6.4 | Labs older than 365 days raise a flag |
| EPIC-RET-US-001 | Refill Visit | Refill limit per year | As a Patient, I should be able to see how many refills remain for my condition and be directed to my own doctor when the limit is reached, so that I understand the bridging limit. | TBD | MOM 2026-10-26 (Discovery / workflow confirmation) §7; ecura-htn-questionnaire.html, ecura-hld-questionnaire.html, ecura-thyroid-questionnaire.html (refill policy) | Which visit type the twice-a-year limit applies to is open (O2) |
| EPIC-RET-US-002 | Return Visit | Shorter return questionnaire | As a Patient, I should be able to complete a shorter return questionnaire when I come back for a condition I was treated for, so that I do not repeat the full intake. | New | Requirements Summary §4 (Return visits); MOM 2026-10-26 (Discovery / workflow confirmation) §7 | Follow-up questions not yet drafted by the client (A14). DP 29 |
| EPIC-RET-US-003 | Recurrence Limits | Recurrence redirect | As a Patient, I should be able to see a clinical explanation and a referral when I reach a condition's recurrence limit, so that I know to seek in-person care and am not charged. | New | Requirements Summary §4 (Recurrence limits); ecura-yeast-questionnaire.html | Thresholds per condition from the CIF. DP 29 |
| EPIC-FUL-US-007 | Clinical Photos | Upload condition photos | As a Patient, I should be able to upload photos of my condition when the questionnaire asks for them, so that the Physician can assess it visually. | New | Transcript 2026-08-22 l.117; PRD §6.6; ecura-acne-questionnaire.html, ecura-melasma-questionnaire.html | Which conditions need photos is open (PRD §12.2-13) |
| EPIC-INTAKE-US-009 | Work Note | Request a work or school note | As a Patient, I should be able to request a work or school note through a short questionnaire, so that I can document a short absence. | TBD | PRD §6.7 (WORK NOTE); ecura-work-note.html | No CIF for Work Note (PRD §12.2-6) |
| EPIC-INTAKE-US-010 | Multiple Conditions | Two conditions in one visit | As a Patient, I should be able to include up to two conditions in one visit, so that I can get related care together at a reduced price. | TBD | MOM 2026-10-26 (Discovery / workflow confirmation) §8 | Feasibility and price pending (A4, O7, O8). Requirements Summary §1: no discounted pricing. DP 26, DP 48 |
| **Medication Management** | | | | | | |
| EPIC-MED-US-005 | Unavailable Medications | See why an option is unavailable | As a Patient, I should be able to see medications ruled out by my allergies or pregnancy/breastfeeding grayed out with a short reason, so that I understand why I cannot choose them. | New | Requirements Summary §2 (Medication availability) | Patient side of Provider Portal row 84 |
| EPIC-MED-US-006 | Physician Choice | Let the Physician choose | As a Patient, I should be able to let the Physician choose my medication instead of picking one, so that I can get treated when I am unsure which option fits. | New | PRD §6.5; CIF Library (treatment-selection routing); ecura-melasma-questionnaire.html |  |
| EPIC-MED-US-007 | Add-on Therapy | Add symptom relief | As a Patient, I should be able to add one optional symptom-relief add-on to my treatment, so that I can manage symptoms while the main medication works. | TBD | Overview row 7; Transcript 2026-08-23 l.166-168; Requirements Summary §7 (Bundles) | Phase 1 scope open; post-approval only, max one add-on (DP 8) |
| **Visit Management** | | | | | | |
| EPIC-CLAR-US-001 | Clarification | Answer a clarification | As a Patient, I should be able to answer the Physician's clarification request in my portal, so that my visit can continue to a decision. | New | Requirements Summary §5 (Clinical decision); PRD §8.7; EMR Dev Spec §3.3 | Expires after 72 h with no charge (DP 19) |
| EPIC-REF-US-002 | Portal Referral | View my referral | As a Patient, I should be able to view the referral page in my portal for a visit that was not approved or was referred, with the clinical reason and recommended level of care, so that I can print it and take it to another provider. | New | Requirements Summary §2, §4 (Referral page); MOM 2026-10-26 (Discovery / workflow confirmation) §4 | Nearby urgent care on the page (DP 30) |
| EPIC-PORTAL-US-006 | New Visit | Start a new visit | As a Patient, I should be able to start a new visit from my portal and return to the website's condition discovery, so that I can get care for another issue. | New | MOM 2026-10-26 (Discovery / workflow confirmation) §12; ecura-patient-portal.html | DP 32 |
| **Payment Processing** | | | | | | |
| EPIC-PAY-US-007 | Payment History | See $0 visits | As a Patient, I should be able to view my payment history with receipts, including declined and referred visits shown at $0, so that I can see I was charged only for approved care. | New | Requirements Summary §4 (Payments) |  |
| **Account Management** | | | | | | |
| EPIC-AUTH-US-008 | Two-Factor | Optional two-factor login | As a Patient, I should be able to turn on optional two-factor authentication, so that my account is better protected. | New | Requirements Summary §4 (Account & access) |  |
| **Communication & Notifications** | | | | | | |
| EPIC-NOTIF-US-006 | Notification Preferences | Choose how I am contacted | As a Patient, I should be able to choose my SMS and email notification preferences and opt out of SMS, so that I control how I am contacted. | New | ecura-patient-portal.html (Notifications); EMR Dev Spec §6.3; PRD §11.1 |  |
| **Structured Messaging** | | | | | | |
| EPIC-MSG-US-009 | Locked Thread | Follow up on a closed thread | As a Patient, I should be able to choose "Start a new visit" or "This didn't answer my question" on a closed thread, so that I can still get help in a structured way. | TBD | Requirements Summary §4 (No open chat box); Messaging System Reference §1 | Thread lock vs 7-day window vs "you may reply" open (digest conflict #1, O10, O11) |

**Third party Integrations**

| User Story ID | Capability | User story | Preferred Vendors | Status | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|
| EPIC-INT-US-005 | PDF generation | Generate after-visit summary PDFs from the AVS template | Puppeteer (server-side) | New | Requirements Summary §4 (After-visit summary) | DP 43 |
| EPIC-INT-US-006 | Location service | Find nearby urgent care and pharmacies and support location checks |  | TBD | MOM 2026-10-26 (Discovery / workflow confirmation) §2, §4 | Vendor and scope open (DP 42) |

### (2) Modified stories — current → proposed

| User Story ID | Tab · Row | Capability | Current User Story | Proposed User Story | Source Reference | Change Rationale |
|---|---|---|---|---|---|---|
| EPIC-QUEUE-US-002 | PP r9 | All pending cases | As a provider, I should see all pending cases sorted by wait time to prioritize appropriately | As a Physician, I should be able to see all pending cases ordered by submission time, with the visit type (acute or refill) shown on each case, so that I review cases in order and know which flow each one followed. | Requirements Summary §5 (Queue and case list); MOM 2026-10-26 (Discovery / workflow confirmation) §9 (KD 11) | Was "sorted by wait time"; refill is now a Phase 1 visit type |
| EPIC-QUEUE-US-005 | PP r12 | Urgency indicators | As a provider, I should be able to see visual priority indicators on red-flagged cases in the queue so that I can address clinically concerning visits first | As a Physician, I should be able to see red- and yellow-flagged cases highlighted in the queue, with every flag shown and the highest severity driving the highlight, so that I address clinically concerning visits first. | Requirements Summary §5 (Flag rendering); MOM 2026-10-26 (Discovery / workflow confirmation) §4 (KD 6) | Adds yellow flags and multi-flag display. Red flags in the queue vs a separate log is DP 13 |
| EPIC-QUEUE-US-006 | PP r13 | Disposition segregation | As a provider, I should be able to view the queue separated by disposition (pending review, referral issued, declined, completed) so that I can work each type efficiently | As a Physician, I should be able to view the queue separated by disposition, including a Rejected queue, so that I can work each type of case efficiently. | MOM 2026-10-26 (Discovery / workflow confirmation) §16 (KD 20) | Adds the Rejected queue. Status vocabulary differs across sources (DP 14) |
| EPIC-CASE-US-002 | PP r17 | Facesheet | As a Provider, I should be able to get an overview of patient clinical data like -Diagnoses -Allergies -Upcoming & past appointment -Medication - Result (Quetionaries) - Messages | As a Physician, I should be able to see an overview of the patient's clinical data (patient-reported conditions, allergies, medications, open and past visits, questionnaire results, messages), so that I have the clinical context in one place. | Requirements Summary §5 (Physician Brief labels); PRD §8.2 | "Diagnoses" → patient-reported conditions; "appointments" → open and past visits (DP 9). No appointments in the product |
| EPIC-CASE-US-006 | PP r21 | Prominent alerts | As a provider, I should see prominent alerts for concerning symptoms requiring immediate attention | As a Physician, I should be able to see red- and yellow-flagged answers highlighted in the case, each with the clinician note that explains the flag, so that I know what to weigh without searching for it. | Requirements Summary §2, §5; MOM 2026-10-26 (Discovery / workflow confirmation) §4 (KD 6) | Was "prominent alerts"; red flags are clinician-facing and come with a note |
| EPIC-CASE-US-009 | PP r24 | Licensure eligibility | As a provider, I should be able to see the patient's state of residence against my licensed states so that I can confirm I am permitted to treat them | As a Physician, I should be able to see a licensure alert before review when the patient's current location does not match one of my licensed states, so that I only treat patients I am permitted to treat. | Requirements Summary §5 (Licensure verification alert); MOM 2026-10-26 (Discovery / workflow confirmation) §2 (KD 3) | "State of residence" → current physical location (DP 11) |
| EPIC-DEC-US-005 | PP r30 | Auto-generated referral document | As a provider, I should be able to have a referral document automatically generated from the patient's red-flag responses so that I do not have to write one manually | As a Physician, I should be able to have the in-person referral page pre-filled with the clinical reason and recommended level of care from the Rejection Response Library, so that I do not write referrals from scratch. | Requirements Summary §2 (The referral page); PRD §6.7 | Was an auto-generated document; referrals are pages, not files |
| EPIC-DEC-US-007 | PP r32 | Referral delivery | As a provider, I should be able to send the referral to the patient through their portal and by email/SMS so that they receive the in-person care instruction | As a Physician, I should be able to release the referral to the patient's portal, with an SMS and email that only tell the patient to log in, so that the patient receives the in-person care instruction securely. | Requirements Summary §2; EMR Dev Spec §3.4; PRD §7.5 | Was "by email/SMS"; SMS and email carry no PHI |
| EPIC-DEC-US-011 | PP r37 | Decline a visit and select/enter a reason for the patient | As a provider, I should be able to decline a visit and select/enter a reason for the patient | As a Physician, I should be able to reject a visit and record the reason in the chart, so that the visit moves to the Rejected queue and the patient is told clearly that the visit was not approved. | MOM 2026-10-26 (Discovery / workflow confirmation) §16 (KD 20) | Adds chart reason, Rejected queue, no charge. Rejection SMS wording open (O4) |
| EPIC-DEC-US-013 | PP r39 | Personally reviewed the case before final approval | As a provider, I should confirm I've personally reviewed the case before final approval | As a Physician, I should be able to complete the acknowledgment checklist before any decision button (Treat, Request clarification, Refer) is enabled, so that every decision follows my own review of the case. | Requirements Summary §5 (Clinical decision and documentation); EMR Dev Spec §3.2 | Was "before final approval" only; the gate covers all decisions |
| EPIC-DEC-US-016 | PP r42 | Summary | As a provider, I should have a patient-friendly visit summary generated automatically | As a Physician, I should be able to have a condition-specific after-visit summary PDF generated when I approve a visit and attached to the approval notification, so that the patient has a clear record of care. | Requirements Summary §4 (After-visit summary) | Template ecura-avs-template-generic.html not yet received (DP 36) |
| EPIC-USR-US-001 | PP r64 | Profile | As a provider, I should be able to view and edit profile details | As a Physician, I should be able to view and edit my profile details, including NPI and licensed states, so that licensure checks and prescriptions use my current credentials. | PRD §9.6; EMR Dev Spec §2 (PHYSICIANS) | Adds licensed states, needed for the licensure alert (row 24) |
| EPIC-CFG-US-003 | PP r69 | Update and delete intake form | As a Provider, I should be able to update or delete any form created. | As a Physician or Administrator, I should be able to update or archive any intake form, so that changes never alter questionnaires that patients have already answered. | Requirements Summary §6 (Administrative backend: add, edit, archive); PRD §6.4 | Delete → archive; answers keep their form version |
| EPIC-CFG-US-011 | PP r84 | Allergy mapping | As a provider, I should be able to maintain the allergy-to-medication mapping so that contraindicated options gray out for the patient | As a Physician or Administrator, I should be able to maintain the allergy and pregnancy/lactation mappings to medications, so that unsafe options gray out for the patient with a reason. | Requirements Summary §2 (Medication availability) | Adds pregnancy/lactation mapping. Pregnancy relaxed for some conditions — awaiting client sheet (A7) |
| EPIC-ELIG-US-001 | PtP r7 | Be screened before I start | As a patient, I should be able to have my state and age checked before any clinical questions so that I am not led through a visit I cannot complete | As a Visitor, I should be able to have my current state, age, and sex (for sex-specific conditions) checked on the website before I create an account, so that I am not led through a visit I cannot complete and none of my data is stored if I am stopped. | MOM 2026-10-26 (Discovery / workflow confirmation) §2–3 (KD 2–4) | Adds the sex hard stop (UTI, yeast, BV, ED), website placement and no data on a hard stop (DP 2, 24, 25) |
| EPIC-INTAKE-US-003 | PtP r26 | Indicate emergency care | As a patient, I should receive immediate alerts if my symptoms indicate emergency care is needed to ensure my safety | As a Patient, I should be able to see an emergency (call 911) screen when an answer indicates I need emergency care, so that I seek urgent help immediately. | Requirements Summary §2; MOM 2026-10-26 (Discovery / workflow confirmation) §4 (KD 5); PRD §6.4 | Red-flag answers stay hidden from the patient; only emergency answers show a screen (DP 4) |
| EPIC-MSG-US-007 | PtP r38 | Raise an issue in a defined way | As a patient, I should be able to raise an issue only by selecting from defined reasons so that routine questions resolve automatically, urgent ones route to emergency care, and only genuine clinical issues reach the physician | As a Patient, I should be able to raise an issue about a specific visit only by choosing a topic and sub-option, with an optional short detail, so that routine questions resolve automatically, urgent ones route to emergency care, and only genuine clinical issues reach the Physician. | MOM 2026-10-26 (Discovery / workflow confirmation) §15 (KD 18); Messaging System Reference §1 | Adds visit-specific scope. 7-day window from approval (O10) — for AC once confirmed |
| EPIC-PAY-US-005 | PtP r41 | Pay via credit/debit card | As a patient, I should be able to pay via credit/debit card to complete my visit | As a Patient, I should be able to save my credit or debit card during the visit without being charged, so that I am charged only if the Physician approves my visit. | Requirements Summary constraints, §6 (Payment) | Was "pay to complete my visit". Collection point open (O9, DP 3) |
| EPIC-PORTAL-US-001 | PtP r44 | My visit status (pending review, approved, declined) | As a patient, I should be able to see my visit status (pending review, approved, declined) in real-time | As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved) in real time, so that I know where my visit stands. | PRD §7.1; EMR Dev Spec §2 (VISITS status) | Adds clarification requested and referred (DP 16) |
| EPIC-PORTAL-US-003 | PtP r46 | My past visits | As a patient, I should be able to view my past visits and prescriptions for reference | As a Patient, I should be able to view my past visits with the condition, date, visit type, and a plain-language outcome, along with my prescriptions, so that I can refer back to the care I received. | Requirements Summary §4 (Visit history, Prescriptions) | Adds visit type and plain-language outcome |
| EPIC-PORTAL-US-004 | PtP r47 | Receive a summary | As a patient, I should receive a summary of my visit including diagnosis and treatment plan | As a Patient, I should be able to view and download a condition-specific after-visit summary for each approved visit, so that I understand my treatment plan. | Requirements Summary §4 (After-visit summary) | Removes "diagnosis" wording (DP 10) |
| EPIC-NOTIF-US-005 | PtP r53 | Prescription Status | As a patient, I should be notified when my prescription has been sent to the pharmacy | As a Patient, I should be able to receive a notification when my prescription is sent to the pharmacy or my medication is changed, so that I know what to collect and where. | Patient Portal row 53 client comment; Transcript 2026-08-18 l.225-227; PRD §7.5 | Client comment "Also notified if medication was changed" folded into the story |
| EPIC-INT-US-004 | TPI r6 | Messaging | Notification and two way messages | Send SMS notifications from fixed templates with opt-out handling and no PHI | PRD §11.1 (SMS); Requirements Summary §4 (no open chat) | Was "two way messages"; messaging is structured and in-portal only |

### (3) TBD — existing stories that need a client decision

| User Story ID | Tab · Row | Capability | Current User Story | Evidence | What is unresolved |
|---|---|---|---|---|---|
| EPIC-MSG-US-001 | PP r7 | Send secure messages | As a provider, I should be able to send secure messages to patients about their care | Requirements Summary §4; PRD §7.4, §11.3 | Overlaps rows 58–59; "send secure messages" reads as free text, which is out of scope. Fold into the message center or remove — client decision |
| EPIC-DEC-US-004 | PP r29 | Referral disposition review | As a provider, I should be able to review visits that the system has flagged for referral before the referral is released to the patient so that I retain clinical oversight | Requirements Summary §2 (RED FLAG); MOM 2026-10-26 (Discovery / workflow confirmation) §4 (KD 5); CIF Library legend p3 | Requirements Summary: Physician confirms and releases. 26-Oct: generic referral shown at submit. Prototypes: Triage Log only (digest conflict #2, DP 6) |
| EPIC-CDS-US-004 | PP r48 | Recommended dosing | As a provider, I should see recommended dosing for patient's age/weight when relevant | Transcript 2026-08-18 l.223; Visit Flow [p8]; PRD §6.5 | Sources say the dose is the standard guideline for every patient; weight-based options are discrete medication choices (DP 17) |
| EPIC-MSG-US-004 | PP r60 | Thread Locking | As a provider, I should be able to permanently lock a thread after responding to prevent further replies. | Messaging System Reference §1; MOM 2026-10-26 (Discovery / workflow confirmation) §15 (KD 19) | Lock is automatic after delivery (Messaging Ref), not a Physician action; 7-day window and "you may reply" conflict (digest conflict #1, O10, O11) |
| EPIC-CFG-US-001 | PP r67 | Create Customise Intake form | As a Provider, I should be able to drag-and-drop pre-built form sections and questions, allowing me to quickly design forms without needing technical expertise. | PRD §12.1-1, §12.2-14; MOM 2026-10-26 (Discovery / workflow confirmation) §14 (KD 17); EMR Dev Spec §8.2 | Drag-and-drop builder vs CIF-driven engine; re-estimate. Client comment asks for own questions and hard stops (DP 23) |
| EPIC-CFG-US-005 | PP r72 | Set condition pricing | As a provider, I should be able to set and update the price for each condition so that patients see accurate pricing before starting a visit | Requirements Summary §1 (Pricing); EMR Dev Spec §2 | Price per condition vs flat price per visit type (row 79). DP 22 |
| EPIC-PAY-US-002 | PP r77 | Refund on decline or referral | As a provider, I should be able to issue a full or partial refund when I decline a visit or issue a referral so that patients are charged fairly | Requirements Summary §5 ("Refund capability … for denied or referred cases") vs §6 Payment; Transcript 2026-08-23 l.638-644 | Declined/referred visits are never charged; Erica wants refunds for dissatisfied patients after a charge. DP 7 |
| EPIC-CFG-US-008 | PP r81 | Hard stop criteria | As a provider, I should be able to define which responses constitute a hard stop for each condition so that categorical ineligibility ends the encounter immediately | Requirements Summary §6 (Configuration without deployment); MOM 2026-10-26 (Discovery / workflow confirmation) §14 (KD 17) | Requirements Summary: no deployment. 26-Oct: hard-stop logic needs a code change. DP 23, DP 46 (priority) |
| EPIC-CFG-US-009 | PP r82 | Red flag criteria | As a provider, I should be able to define red flag criteria and thresholds per condition without a deployment so that clinical logic evolves with real cases | Requirements Summary §5, §6; MOM 2026-10-26 (Discovery / workflow confirmation) §14 (KD 17) | Same conflict as row 81 for red-flag logic |
| EPIC-IDV-US-001 | PtP r14 | Upload a photo of my government-issued ID | As a patient, I should be able to upload a photo of my government-issued ID to verify my identity for prescription services | MOM 2026-10-26 (Discovery / workflow confirmation) §5 (KD 8); EMR Dev Spec §6.5; Overview row 4 client comment | 26-Oct: ID and selfie both mandatory (client may revise, O5). Dev Spec and prototypes: ID only. Client comment: any method (DP 1) |
| EPIC-MSG-US-008 | PtP r39 | Manage patient contact efficiently | As a provider, I should be able to work a structured message inbox with templated responses and locked threads so that a solo practice can absorb patient communication | Baseline Provider Portal rows 58–60 (same capability) | Physician story on the Patient Portal tab; duplicates Provider Portal rows 58–60. Remove or move — client decision |

### (4) Retained — with ID assignment

| User Story ID | Tab · Row | Capability | Note |
|---|---|---|---|
| EPIC-AUTH-US-001 | PP r4 | Secure Login |  |
| EPIC-QUEUE-US-001 | PP r5 | Key metrics |  |
| EPIC-NOTIF-US-001 | PP r6 | Notifications | Alert content carries no patient details (PRD §8.1) — for AC |
| EPIC-QUEUE-US-003 | PP r10 | Search patients |  |
| EPIC-QUEUE-US-004 | PP r11 | Wait Time Display |  |
| EPIC-QUEUE-US-007 | PP r14 | Visit status tracking | Status set differs: PRD §8.1 vs Visit Flow [v1] vs this row — confirm |
| EPIC-CASE-US-001 | PP r16 | (Demographics, ID verification, location) |  |
| EPIC-CASE-US-003 | PP r18 | All patient responses |  |
| EPIC-CASE-US-004 | PP r19 | View patient's medication history |  |
| EPIC-CASE-US-005 | PP r20 | Visit history |  |
| EPIC-CASE-US-007 | PP r22 | View uploaded photos |  |
| EPIC-CASE-US-008 | PP r23 | Attachments on facesheet | Overlaps row 22 (photos) — keep both unless the client merges them |
| EPIC-DEC-US-001 | PP r26 | Response library selection |  |
| EPIC-DEC-US-002 | PP r27 | Edit before release |  |
| EPIC-DEC-US-003 | PP r28 | Release to patient |  |
| EPIC-DEC-US-006 | PP r31 | Edit referral before release |  |
| EPIC-DEC-US-008 | PP r33 | Referral history |  |
| EPIC-DEC-US-009 | PP r35 | One-Click Approve |  |
| EPIC-DEC-US-010 | PP r36 | Make changes and then approve |  |
| EPIC-DEC-US-012 | PP r38 | Refer | Client comment (stop at hard stops) is now met by the website hard stops — PtP row 7 |
| EPIC-DEC-US-014 | PP r40 | Visit notes auto-generated |  |
| EPIC-DEC-US-015 | PP r41 | Digitally sign visit documentation |  |
| EPIC-DEC-US-017 | PP r43 | Note amendment |  |
| EPIC-CDS-US-001 | PP r45 | Potential drug interactions |  |
| EPIC-CDS-US-002 | PP r46 | Warnings |  |
| EPIC-CDS-US-003 | PP r47 | Contraindications (pregnancy, conditions) |  |
| EPIC-ERX-US-001 | PP r50 | Patient's selected medication |  |
| EPIC-ERX-US-002 | PP r51 | Prescription Editing |  |
| EPIC-ERX-US-003 | PP r52 | Substitute medications | Off-list substitutes and patient notice open (DP 18) |
| EPIC-ERX-US-004 | PP r53 | Patient's selected pharmacy |  |
| EPIC-ERX-US-005 | PP r54 | e-Prescribing | Charge only after successful transmission (Visit Flow [s7]) — for AC |
| EPIC-ERX-US-006 | PP r55 | Transmission status |  |
| EPIC-ERX-US-007 | PP r56 | Resend or cancel prescription |  |
| EPIC-MSG-US-002 | PP r58 | Structured Inbox |  |
| EPIC-MSG-US-003 | PP r59 | Response Templates |  |
| EPIC-MSG-US-005 | PP r61 | Clarification & Auto-Response | Clarification expires after 72 h (DP 19) — for AC |
| EPIC-MSG-US-006 | PP r62 | Emergency & Unresolved Handling |  |
| EPIC-USR-US-002 | PP r65 | Practice |  |
| EPIC-CFG-US-002 | PP r68 | Preview form |  |
| EPIC-CFG-US-004 | PP r71 | Manage conditions |  |
| EPIC-CFG-US-006 | PP r73 | Map condition to form |  |
| EPIC-CFG-US-007 | PP r74 | Manage patient-facing content |  |
| EPIC-PAY-US-001 | PP r76 | Visit payment status |  |
| EPIC-PAY-US-003 | PP r78 | Transaction history |  |
| EPIC-PAY-US-004 | PP r79 | Price configuration | Acute $39.99 / refill $49.99 (Requirements Summary §1); Dev Spec says $39.99 flat |
| EPIC-CFG-US-010 | PP r83 | Yellow flag criteria |  |
| EPIC-CFG-US-012 | PP r85 | Per-condition state blocks |  |
| EPIC-AUTH-US-002 | PP r87 | Login |  |
| EPIC-AUTH-US-003 | PP r88 | Forgot Password |  |
| EPIC-AUTH-US-004 | PP r89 | Set Password |  |
| EPIC-WEB-US-001 | PtP r4 | Find my condition |  |
| EPIC-WEB-US-002 | PtP r5 | See medications before committing |  |
| EPIC-WEB-US-003 | PtP r6 | Know the cost upfront |  |
| EPIC-WEB-US-004 | PtP r8 | Start my visit |  |
| EPIC-AUTH-US-005 | PtP r10 | View upcoming appointments | Hygiene: Capability says "View upcoming appointments" for a login story |
| EPIC-AUTH-US-006 | PtP r11 | Via email if forgotten |  |
| EPIC-AUTH-US-007 | PtP r12 | (Address, phone, email) |  |
| EPIC-ELIG-US-002 | PtP r16 | select my current state | Overlaps row 7 now that the state check is a website hard stop |
| EPIC-FUL-US-001 | PtP r17 | Search |  |
| EPIC-FUL-US-002 | PtP r18 | List of nearby pharmacies |  |
| EPIC-FUL-US-003 | PtP r19 | Save |  |
| EPIC-FUL-US-004 | PtP r20 | Change my selected pharmacy |  |
| EPIC-WEB-US-005 | PtP r22 | View all available conditions | Overlaps row 4 (browse-all) |
| EPIC-WEB-US-006 | PtP r23 | Details |  |
| EPIC-INTAKE-US-001 | PtP r24 | Condition-specific questionnaire |  |
| EPIC-INTAKE-US-002 | PtP r25 | Select symptoms |  |
| EPIC-INTAKE-US-004 | PtP r27 | Symptoms |  |
| EPIC-INTAKE-US-005 | PtP r28 | Medical History |  |
| EPIC-MED-US-001 | PtP r30 | Confirm or update my current medications |  |
| EPIC-MED-US-002 | PtP r31 | Select from pre-approved medications |  |
| EPIC-MED-US-003 | PtP r32 | View information |  |
| EPIC-MED-US-004 | PtP r33 | Medication allergies |  |
| EPIC-FUL-US-005 | PtP r35 | Review and consent to telemedicine treatment |  |
| EPIC-FUL-US-006 | PtP r36 | Information Accuracy Confirmation |  |
| EPIC-PAY-US-006 | PtP r42 | Confirmation |  |
| EPIC-PORTAL-US-002 | PtP r45 | Estimated wait time | Wait-time logic outside working hours open (DP 15) |
| EPIC-PORTAL-US-005 | PtP r48 | Care instructions |  |
| EPIC-NOTIF-US-002 | PtP r50 | SMS Notifications | No PHI; max 3 SMS per 24 h (PRD §11.1) — for AC |
| EPIC-NOTIF-US-003 | PtP r51 | Email Notifications |  |
| EPIC-NOTIF-US-004 | PtP r52 | In-App Messages |  |
| EPIC-INT-US-001 | TPI r3 | Credit card processor |  |
| EPIC-INT-US-002 | TPI r4 | E-prescriptions | Vendor open: DrFirst Rcopia vs DoseSpot (DP 41) |
| EPIC-INT-US-003 | TPI r5 | email |  |
### 3.3 Potential Duplicates

| Rows / IDs                                     | Overlap                                                                                       | Recommended Action                                |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| PP r7 (EPIC-MSG-US-001) vs PP r58–r59          | "Send secure messages to patients" vs structured inbox + templates; r7 also implies free text | TBD — fold into r58/r59 or remove (client)        |
| PtP r39 (EPIC-MSG-US-009 region) vs PP r58–r60 | Physician story ("work a structured message inbox") sitting on the Patient Portal tab         | TBD — remove from Patient Portal or move (client) |
| PtP r16 vs PtP r7                              | Selecting the current state is now part of the website hard stop                              | Keep both; note on r16                            |
| PtP r22 vs PtP r4                              | "View all conditions" vs browse-all list                                                      | Keep both; note on r22                            |
| PP r22 vs PP r23                               | Patient photos vs all uploads on the facesheet                                                | Keep both; note on r23                            |
| PP r4 vs PP r87                                | 2FA login vs onboarding login                                                                 | Keep both (different steps)                       |
| EPIC-CASE-US-010 (new Physician Brief) vs PP r17 (EPIC-CASE-US-002, Facesheet) | Both summarise the case; the Brief is the decision summary with "Rules cannot assess" and source links, the Facesheet is the clinical record overview | Keep both — distinct capabilities (Requirements Summary §5) |
| EPIC-CFG-US-015 (new, maintain Rejection Response Library) vs PP r26 (EPIC-DEC-US-001, use pre-filled message) | Maintaining the library vs using it on a case | Keep both — configuration vs decision |

### 3.4 Removed (needs separate approval)

None proposed. No source gives positive evidence that an existing capability is no longer required. Superseded statements (e.g. "no refills in Phase 1", 2026-08-23) were later reversed (KD 11), so they are not grounds for removal. The two duplicate rows above are TBD, not Removed.

### 3.5 Conflicts & Clarification Questions (for the 2026-10-29 call)

| #   | Topic                                     | Source A (date)                                                                       | Source B (date)                                                                                                     | Impact on Story                                                          | Question                                                                                 |
| --- | ----------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| Q1  | Red-flag handling                         | Requirements Summary §2: patient told "under review"; Physician confirms and releases | MOM 2026-10-26 §4 (KD 5): generic referral shown at submit; prototypes: Triage Log only                             | PP r29, PtP new "View my referral", PP new "Review non-approved answers" | Is the red-flag referral shown at submit automatically, or released by you after review? |
| Q2  | Identity verification                     | MOM 2026-10-26 §5 (KD 8): ID **and** selfie                                           | EMR Dev Spec §6.5, prototypes: ID only; Overview r4 comment: any method                                             | PtP r14                                                                  | Final method for Phase 1? (A13, O5)                                                      |
| Q3  | Configurability of hard stops / red flags | Requirements Summary §6: no deployment                                                | MOM 2026-10-26 §14 (KD 17): code change                                                                             | PP r67, r81, r82                                                         | Confirm in writing that new hard-stop/red-flag logic is a Thinkitive change              |
| Q4  | Refunds                                   | Requirements Summary §5: refunds for denied/referred cases                            | §6 and constraints: never charged on decline/referral; Transcript 2026-08-23 l.638-644: refunds for dissatisfied patients | PP r77                                                                   | When can a refund be issued, and full or partial? (DP 7)                                 |
| Q5  | Pricing                                   | Requirements Summary §1: $39.99 acute / $49.99 refill, flat                           | PP r72 price per condition; EMR Dev Spec: $39.99 flat                                                               | PP r72, r79; refill story                                                | Flat per visit type, or per condition? (DP 22)                                           |
| Q6  | Messaging lock vs window                  | Requirements Summary §4, Messaging Ref §1: threads lock permanently                   | MOM 2026-10-26 §15 (KD 19): 7-day window; Rejection Library "you may reply"                                         | PP r60, PtP r38, new "Follow up on a closed thread"                      | One ruling: lock after reply, 7-day window, or both? 7 days or 7 weeks? (O10, O11)       |
| Q7  | Dosing                                    | PP r48 age/weight dosing                                                              | Transcript 2026-08-18 l.223, Visit Flow [p8]: standard dose for all                                                       | PP r48                                                                   | Keep weight-based dosing guidance? (DP 17)                                               |
| Q8  | Refill limit                              | Prototypes: 2 refills per condition per 12 months                                     | MOM 2026-10-26 §7: limit possibly for acute repeats                                                                 | new "Refill limit per year"                                              | Which visit type does the limit apply to? (O2)                                           |
| Q9  | Multiple conditions                       | MOM 2026-10-26 §8: up to 2, reduced price                                             | Requirements Summary §1: no discounted pricing; Dev Spec: one condition per visit                                   | new "Two conditions in one visit"                                        | In for January, or later release? (DP 48, A4)                                            |
| Q10 | Users, roles, Clinic staff                | Requirements Summary §6: user management for Physician and Administrator              | Transcript 2026-09-04 l.85, Thinkitive: "should have"; KD 14 adds Clinic staff card entry                                 | PP new "Manage users", "Enter card for a patient"                        | Is there a separate Clinic staff login at launch? (DP 12)                                |
| Q11 | Coverage Physician                        | Requirements Summary §7: pre-launch requirement                                       | PRD §12.1-6: routing at launch unresolved                                                                           | new "Cover during absence"                                               | Multi-physician routing at launch or deferred? (DP 40)                                   |
| Q12 | Add-ons and work note                     | Requirements Summary §7 (bundles to confirm); PRD §6.7 (work note)                    | No CIF for Work Note (PRD §12.2-6)                                                                                  | new "Add symptom relief", work-note stories                              | Are add-ons and the work note in Phase 1? (DP 8)                                         |

## 4. Gap Analysis

| #   | Type              | Feature or Workflow           | Finding                                                                                                      | Evidence                                          | Existing Story ID            | Recommended Action                                  |
| --- | ----------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- | ---------------------------- | --------------------------------------------------- |
| G1  | Missing story     | Refill (bridging) visit       | Phase 1 visit type with no story (intake, proof, labs, limits, Physician flags)                              | Requirements Summary §1; MOM 2026-10-26 §6, §9    | — (DP 28 only)               | 4 New + 1 TBD (PtP), 1 New (PP CDS)                 |
| G2  | Missing story     | Referral page                 | Patient-facing hard-stop and portal referral pages missing                                                   | Requirements Summary §2, §4                       | PP r30, r32 (Physician side) | 2 New (REF)                                         |
| G3  | Missing story     | Physician Brief               | Core review panel not in the sheet                                                                           | Requirements Summary §5                           | —                            | 1 New                                               |
| G4  | Missing story     | Reporting, QA, audit log      | Admin backend items with no story                                                                            | Requirements Summary §6                           | — (DP 38, 39)                | 3 New (new section "Reporting & Audit")             |
| G5  | Missing story     | Return visits, recurrence     | Return engine and recurrence redirect                                                                        | Requirements Summary §4                           | — (DP 29)                    | 2 New                                               |
| G6  | Missing story     | Configuration                 | Two state lists, categories, rejection library, pharmacy notes                                               | Requirements Summary §3, §5, §6, §7               | PP r85 (partial)             | 4 New                                               |
| G7  | Non-story (→ SRS) | HIPAA infrastructure          | HIPAA-eligible hosting, BAAs with Ecura and every PHI vendor, encryption, RBAC                               | Requirements Summary §6; PRD §4, §11.2            | — (DP 44)                    | SRS Agent — NFR-SEC / NFR-COMP                      |
| G8  | Non-story (→ SRS) | Retention                     | Records 7+ years, soft delete, documents 7 years, SMS logs 1 year                                            | PRD §11.2; EMR Dev Spec §7.2                      | —                            | SRS Agent — NFR                                     |
| G9  | Non-story (→ SRS) | Phase 3 readiness             | Chronic-condition fields captured on every visit; visit type and billing separate; extensible patient record | Requirements Summary §1, Phase 3                  | — (DP 33)                    | SRS Agent — architecture constraint                 |
| G10 | Non-story (→ SRS) | Platform                      | Web, mobile-first, responsive; async only; session timeouts (patient 2 h, Physician 4 h)                     | MOM 2026-08-18, 2026-08-23; PRD §11.2             | —                            | SRS Agent — NFR                                     |
| G11 | Non-story (→ SRS) | Compliance                    | No controlled substances (Ryan Haight); "cure" never in copy; holding-out rules; SMS no PHI, max 3/24 h      | Requirements Summary constraints, §3; PRD §11.2   | —                            | SRS Agent — business rules; AC for affected stories |
| G12 | Non-story (→ SRS) | Out of scope                  | Insurance, video/audio, free-text messaging, non-physician reviewers, prior auth, Ask AI                     | Requirements Summary §6 (Explicitly out of scope) | —                            | SRS Agent — exclusions list                         |
| G13 | Non-story (→ SRS) | Record integrity              | Responses stored exactly as answered with the CIF version                                                    | PRD §6.4; EMR Dev Spec §2                         | —                            | SRS Agent — data rule; AC on intake stories         |
| G14 | Non-story (→ SRS) | CDSS accountability           | Physician notified of every auto-routed message and can override                                             | Messaging System Reference §1, §5                 | PP r61, r62                  | AC on messaging stories                             |
| G15 | Non-story (→ SRS) | eRx vendor, payment processor | Vendor choice and BAA open                                                                                   | PRD §12.3; DP 41, 44                              | TPI r3, r4                   | Track as open items                                 |

## 5. Traceability Matrix (governing-document requirements → stories)

Every New and Modified row above carries its Source Reference; this matrix covers the Requirements Summary, which governs.

| Requirement (Requirements Summary)                          | Coverage                              | Story (Row / ID)                                                           | Source(s)            |
| ----------------------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------- | -------------------- |
| One physician reviews every case; acknowledgment gate       | Partial → Modified                    | PP r39                                                                     | §5 Clinical decision |
| Medications visible before signup / intake / payment        | Covered                               | PtP r5                                                                     | constraints; §3      |
| Charge on approval only; $0 shown                           | Partial → Modified + New              | PtP r41; new "See $0 visits"                                               | constraints; §4; §6  |
| Two visit types (acute, refill)                             | Missing → New                         | new refill stories; new "Choose acute or refill"; PP r9                    | §1                   |
| Hard stop vs red flag vs yellow                             | Partial → Modified + New              | PtP r7, r26; PP r12, r21; new hard-stop referral                           | §2                   |
| Graying, not hiding                                         | Partial → Modified + New              | PP r84; new "See why an option is unavailable"                             | §2                   |
| Referral page (page, not file; printable)                   | Missing → New; Conflicting → Modified | new REF stories; PP r30, r32                                               | §2                   |
| Conditions navigation; category config                      | Covered + New                         | PtP r4; new "Manage categories"                                            | §3                   |
| State first, age 18+, per-condition blocks; two state lists | Partial → Modified + New              | PtP r7; PP r85; new "Maintain state lists"                                 | §3, §7               |
| Visit history, AVS, prescriptions, payments                 | Partial → Modified                    | PtP r46, r47; PP r42                                                       | §4                   |
| Return visits, recurrence limits                            | Missing → New                         | new RET stories                                                            | §4                   |
| Structured messaging only; locked threads; 911 bypass       | Partial / Conflicting                 | PtP r38 (Modified); PP r60 (TBD); new "Follow up on a closed thread" (TBD) | §4                   |
| Queue by submission time with visit type; licensure alert   | Partial → Modified                    | PP r9, r24                                                                 | §5                   |
| Physician Brief                                             | Missing → New                         | new "Physician Brief summary"                                              | §5                   |
| Flag rendering; flag criteria configurable                  | Partial / Conflicting                 | PP r12 (Modified); PP r81, r82 (TBD)                                       | §5, §6               |
| Treat / Clarify / Refer; refunds; clarification             | Covered / Conflicting                 | PP r35–r38, r61; PP r77 (TBD); new "Answer a clarification"                | §5                   |
| e-Prescribing; pharmacy notes                               | Covered + New                         | PP r54; new "Per-condition pharmacy notes"                                 | §5                   |
| Configuration without deployment                            | Conflicting                           | PP r67, r81, r82 (TBD)                                                     | §6                   |
| User management; reporting; QA review; audit logging        | Missing → New / TBD                   | new USR (TBD), RPT stories                                                 | §6                   |
| Coverage physician                                          | Unclear → TBD                         | new "Cover during absence"                                                 | §7                   |

## 6. Sheet Hygiene Findings (report only — not fixed unless approved)

1. No **Status** column (so no Status dropdown) on any tab — see S2.
2. No **User Story ID**, **Source Reference**, **Notes or Change Rationale** columns — see S1, S3.
3. Every Provider Portal story uses the umbrella role "provider"; PP r65 uses "provider Admin" — see S4.
4. PtP r10: Capability "View upcoming appointments" on a login/logout story (there are no appointments).
5. PtP r39 is a Physician story on the Patient Portal tab.
6. PP r87–r89 stories start with "- ".
7. Section-name typos: "Dashbaord" (PP), "Intake Form / Questionnare Builder" (PP), "Dashbord" (Overview r14).
8. Category values in several rows repeat the Capability (e.g. PP r11 "Wait Time Display", r35 "One-Click Approve").
9. Discussion Points tab: column C header "Point to discuss" is not mapped by `gsheet.js read` (tool gap — text read via MCP instead).
10. Overview descriptions still state superseded behaviour: r4 (ID + selfie), r10 (card scanning, refunds on decline), r12 (direct in-app messaging), r15 (filter by condition — client said no), r17 (provider releases rejection), r23 (roles and permissions). Not proposed for change unless approved.

## 7. Update Summary

**Approved (2026-10-27):** S1–S3 columns + Status dropdown; role names changed on Modified/New rows only (S4 not applied to Retained/TBD rows); all story changes. No removals.

| Tab | Rows before | Rows after | Retained | Modified | TBD | New |
|---|---|---|---|---|---|---|
| Provider Portal | 73 | 88 | 50 | 14 | 13 (9 existing + 4 new) | 11 |
| Patient Portal | 40 | 63 | 30 | 8 | 7 (2 existing + 5 new) | 18 |
| Third party Integrations | 4 | 6 | 3 | 1 | 1 (new) | 1 |

- **Columns added** (all three story tabs): User Story ID (column A), Status (with dropdown Retained / Removed / Modified / New / TBD / Covered), Source Reference, Notes or Change Rationale. New section "Reporting & Audit" on Provider Portal.
- **Verification:** final re-read (`final.json`) — 157 of 157 approved rows match ID, status, story, capability, source and section; 0 duplicate IDs; Status dropdown present on all three tabs. Every `gsheet.js apply` verification line OK (15 batches + first partial run).
- **Incidents (resolved):** (1) `gsheet.js` addColumn before column A failed with nothing written — tool patched with user approval (run paused and resumed). (2) Sheets API read quota hit after 26 ops — remaining 144 ops applied in 15 batches of 10. (3) The Provider Portal "#" column was deleted manually during the run (user confirmed, intentional); the 13 section names it held were restored into column A of the same rows (13/13 verified).
- **Not changed:** Overview and Discussion Points tabs; Required?, Priority, FE/BE and Client comments on every row; Retained/TBD story wording ("As a provider" remains on those rows).
- **Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84
- **Next:** Acceptance Criteria Agent for the 23 Modified and 30 New stories; TBD rows after the 2026-10-29 client call (§3.5 Q1–Q12).
