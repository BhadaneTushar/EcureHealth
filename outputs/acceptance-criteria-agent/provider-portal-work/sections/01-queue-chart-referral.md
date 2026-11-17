# Section: Patient Queue Management

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — Visit queue (`/physician`, tabs Pending review / Awaiting clarification / Referral issued / Declined / Completed / Refunds) and the Patients list (`/physician/patients`).
- **Workflow:** patient submits a visit → a visit with no red flag enters Pending review; a visit with a red flag is referred at submit and goes to Referral issued → the user works Pending review oldest first → opens the case → records a decision → sees what the system did → goes to the next case or back to the queue. The visit moves to the tab for its new disposition. Records outside the active queue are found from the Patients list or header search.
- **Roles:** Super Admin (Erica) and Physician review cases. Staff see patient information (for example to contact the pharmacy) but "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13). Detailed permissions are pending Erica's write-up (A9). The sheet's "Provider" is the clinician user.
- **Confirmed business rules:**
  - Pending cases are sorted by submission time with the visit type visible (Requirements Summary §5). Phase 1 visit types are acute and refill (MOM 2026-10-26 §9); a standalone work-note visit also exists (MOM 2026-10-29 §11).
  - Hard-stopped encounters never appear in the queue; one that does is a bug (Requirements Summary §5 "Flag rendering").
  - A red flag automatically declines the visit at submit and the visit stays visible to the provider (MOM 2026-11-02 §9); the patient sees the In-Person Care Recommendation straight after submission (Questions Sheet R33).
  - Red and yellow highlighting; all flags shown; the highest severity drives the highlight (Requirements Summary §5).
  - Queue tabs pending review, awaiting clarification, referral issued, declined, completed were accepted (MOM 2026-10-29 §13); a Refund section (requested, refunded, declined) was accepted (MOM 2026-11-02 §3).
  - Clarification expires 72 hours after it is sent; the visit closes as "Closed – No Patient Response" with no prescription (Questions Sheet R24).
  - New queue badges such as "clarification received" (MOM 2026-11-02 §7).
  - On approval the card is charged first; the prescription is sent only after a successful payment (MOM 2026-11-02 §4).
  - The queue refreshes without a page reload (EMR Dev Spec §3.1).
- **Conflicts:**
  - Queue order: EMR Dev Spec §3.1 says "oldest first, with urgent flags surfaced to the top"; the Requirements Summary (higher) says "sorted by submission time". The 2026-10-29 design adds a user sort by flag.
  - Status set: Requirements Summary (pending → in review → complete or referred), EMR Dev Spec (submitted | under_review | approved | rejected | referred | clarification_requested | escalated | expired), Questions Sheet ("Closed – No Patient Response") and the design tabs all differ.
  - Red-flag routing: Requirements Summary §2 and the CIF legend (case in the queue, pre-marked ineligible, editable rejection) vs Questions Sheet R33 and MOM 2026-11-02 §9 (referred at submit). The Questions Sheet wins.
- **Dependencies / downstream:** visit actions (EPIC-DEC-US-011 reject, EPIC-DEC-US-012 refer, EPIC-DEC-US-013 acknowledgment, EPIC-DEC-US-021 red-flag override), clarification (EPIC-MSG-US-005), refunds (EPIC-PAY-US-002), failed payment (EPIC-PAY-US-012), roles (EPIC-USR-US-003), limits and timers (EPIC-CFG-US-021), flag rules (EPIC-CFG-US-009).
- **Gaps:** wait time / SLA (EPIC-QUEUE-US-004) and provider notifications (66) are Removed, so no wait-time or alert AC is written here. The header "Search patients ⌘K" fails to load on every provider page in the 2026-11-03 prototype (design bug).

## Story: EPIC-QUEUE-US-002 — All pending cases
**Summary:** As a Provider, I should be able to see all pending cases ordered oldest first by submission time, with the visit type (acute, refill or note) shown on each case, so that I review cases in order and know which flow each one followed.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-002.1 — Pending Review List
1. The Pending review tab lists every submitted visit that is waiting for a provider decision.
2. The list is ordered by submission time, oldest first.
3. A hard-stopped encounter never appears in the queue.
4. A visit referred at submit because of a red flag does not appear in Pending review; it appears in Referral issued (EPIC-DEC-US-004).
5. [Needs Clarification — EMR Dev Spec §3.1 surfaces urgent flags to the top of the oldest-first order; the Requirements Summary sorts by submission time only. Confirm whether flagged visits are pinned to the top by default or only when the user sorts by Flags]

#### AC-EPIC-QUEUE-US-002.2 — Visit Type on Each Case
1. Each row shows the visit type: Acute, Refill or Work note.
2. A standalone work-note visit shows the type Work note.
3. [Needs Clarification — whether an acute or refill visit with a work/school note added in the intake (MOM 2026-11-02 §6) shows any note indicator, or only its own visit type]

#### AC-EPIC-QUEUE-US-002.3 — Row Content, Sorting and Paging
1. Each row shows the patient name, age and sex, First visit or Returning, the patient-reported condition with a summary line (symptoms, allergies, pharmacy), state, submitted time and flag.
2. The user can sort by Patient, Patient-reported condition, Visit Type, State, Submitted and Flags.
3. The user can choose 10, 25, 50 or 100 rows per page and move between pages.
4. A search box filters the queue by patient, condition or visit ID.
5. [Needs Clarification — EMR Dev Spec §3.1 lists filters by status, condition category and urgency; the design has sort and search only. Confirm whether filters are required]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Sorted by submission time; hard stops never in queue; red flag referred at submit | Requirements Summary §5 "Queue and case list" L280, "Flag rendering" L309; MOM 2026-11-02 §9 [00:25:00]; Questions Sheet R33; conflict EMR Dev Spec §3.1 (emr-dev-spec digest L61) |
| .2 | Visit type acute / refill / work note | Requirements Summary §5 L280; MOM 2026-10-26 §9 [00:45:00]; MOM 2026-10-29 §11 [00:35:00–00:40:00]; MOM 2026-11-02 §6 [00:15:00]; design capture 2026-11-03 /physician (UI) |
| .3 | Row fields, sort, paging, search | Design only — design capture 2026-11-03 /physician; 05-matrix-provider "Visit queue" rows; filters EMR Dev Spec §3.1 (digest L63) |

## Story: EPIC-QUEUE-US-003 — Search patients
**Summary:** As a Provider or Staff, I should be able to view a list of all patients, search for any patient by name, date of birth, email or phone, and open a patient's case, so that I can open records outside the active queue.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-003.1 — Patients List
1. The Patients tab in the provider portal navigation lists every patient.
2. Each row shows the patient (name, age and sex, email and phone), date of birth, state, latest visit (condition, date and number of earlier visits) and status.
3. The user can sort by Patient, Date of birth, State, Latest visit and Status.
4. The user can choose 10, 25, 50 or 100 rows per page and move between pages.

#### AC-EPIC-QUEUE-US-003.2 — Search
1. The user can search patients by name, date of birth, email or phone from the Patients page.
2. A "Search patients" control in the header (shortcut ⌘K) is available on every provider page and searches by the same fields.
3. Search returns patients whether or not they have a visit in the active queue.
4. [Needs Clarification — partial-match rules and the date-of-birth format accepted in search]

#### AC-EPIC-QUEUE-US-003.3 — Open a Patient's Case
1. Selecting a patient opens that patient's latest case.
2. [Needs Clarification — the design has no separate patient page; confirm how the user opens an earlier visit (for example from the Visit History tab)]

#### AC-EPIC-QUEUE-US-003.4 — Role Access
1. Super Admin and Physician users can view the Patients list, search and open cases.
2. Staff users can view the Patients list and search to find patient information.
3. [Needs Clarification — Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13); confirm what a Staff user sees when opening a case. Detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patients list and columns | MOM 2026-10-29 §13 "Patient listing is also available" [00:55:00]; transcript 2026-10-29 L555; design capture 2026-11-03 /physician/patients (UI) |
| .2 | Search by name, DOB, email, phone; header search | Story text; design capture 2026-11-03 /physician/patients and header "Search by name, date of birth, email or phone" (UI); ⌘K prototype bug in 05-matrix-provider |
| .3 | Row opens latest case | Design only — 05-matrix-provider "Patients"; 08-duplicates (EPIC-CASE-US-002 note) |
| .4 | Physician and Staff access | MOM 2026-11-02 §13 [00:45:00–01:00:00], O9, A9; transcript 2026-11-02 L303 |

## Story: EPIC-QUEUE-US-004 — Wait time and SLA [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-QUEUE-US-005 — Urgency indicators
**Summary:** As a Provider, I should be able to see red- and yellow-flagged cases highlighted in the queue, with every flag shown and the highest severity driving the highlight, so that I address clinically concerning visits first.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-005.1 — Flag Highlighting
1. A red-flagged case is shown with red highlighting.
2. A yellow-flagged case is shown with yellow highlighting.
3. A case with no flag (green) has no highlighting.
4. Each queue row shows a flag marker: Green flag, Yellow flag or Red flag.

#### AC-EPIC-QUEUE-US-005.2 — Multiple Flags
1. When a case carries several flags, all of them are shown; no flag is collapsed or hidden behind another.
2. The highest severity flag drives the case highlighting (red over yellow over green).
3. [Needs Clarification — the design shows one flag marker per queue row; confirm how several flags are shown in the row (each flag, or a count)]

#### AC-EPIC-QUEUE-US-005.3 — Sort by Flag
1. The user can sort the queue by flag so that red- and yellow-flagged cases are grouped together.

#### AC-EPIC-QUEUE-US-005.4 — Where Red-Flagged Cases Appear
1. A visit with a red flag is declined at submit and is shown under Referral issued with its red flag marker, not in Pending review.
2. [Needs Clarification — whether a red-flagged case can appear in Pending review at all (only if a red-flag visit is reopened under the pending override, EPIC-DEC-US-021, MOM 2026-11-02 A13)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red / yellow highlighting; green normal | Requirements Summary §2 outcome table L110–112, §5 "Flag rendering" L312–315; MOM 2026-10-26 §4 [00:15:00] KD 6; flag markers design capture 2026-11-03 /physician (UI) |
| .2 | All flags shown; highest severity governs | Requirements Summary §5 "Flag rendering" L318; project-context Critical Rules (Yellow flag) |
| .3 | Sort by red / yellow flag | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L547 |
| .4 | Red flag auto-declines at submit; visit stays visible | MOM 2026-11-02 §9 [00:25:00], O2, A13; transcript 2026-11-02 L157; Questions Sheet R33; design capture 2026-11-03 /physician "Referral issued" tab (UI) |

## Story: EPIC-QUEUE-US-006 — Disposition segregation
**Summary:** As a Provider, I should be able to view the queue in tabs for pending review, awaiting clarification, referred, declined and completed visits and refund requests, so that I can work each type of case efficiently.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-006.1 — Queue Tabs
1. The Visit queue has the tabs Pending review, Awaiting clarification, Referral issued, Declined, Completed and Refunds.
2. Each tab lists only the visits (or refund requests) in that disposition.
3. When a visit's disposition changes, it leaves its old tab and appears in the new one.

#### AC-EPIC-QUEUE-US-006.2 — Awaiting Clarification
1. A visit is listed here after the provider sends a clarification request.
2. Each row shows the time left before the request expires and the question sent.
3. A request expires 72 hours after it was sent; an unanswered visit closes as "Closed – No Patient Response", with no prescription and no charge.
4. [Needs Clarification — which tab lists visits closed as "Closed – No Patient Response"]

#### AC-EPIC-QUEUE-US-006.3 — Referral Issued and Declined
1. Referral issued lists referred visits with the decision time and the level of care referred to; visits referred at intake are marked "Screened at intake".
2. Declined lists declined visits with the decision time and the reason.
3. Visits in Referral issued and Declined were not charged.

#### AC-EPIC-QUEUE-US-006.4 — Completed
1. Completed lists decided visits with the decision time, outcome and prescription status (for example "$39.99 charged", "Received by pharmacy").
2. A visit whose payment failed shows "Payment failed · Waiting for approval".

#### AC-EPIC-QUEUE-US-006.5 — Refunds
1. The Refunds tab lists refund requests with request ID, patient, visit, amount charged, reason, time and status.
2. Approving or declining a refund is covered by EPIC-PAY-US-002.
3. [Needs Clarification — the call agreed requested, refunded and declined views (MOM 2026-11-02 §3); the design shows Requested, Refunded and All. Confirm the filters]
4. [Needs Clarification — which tab lists escalated or flagged visits; Escalate / Flag "does not automatically resolve the visit" (EMR Dev Spec §3.3)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Five queue tabs + Refund section | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L517; MOM 2026-11-02 §3 [00:05:00]; design capture 2026-11-03 /physician tabs (UI) |
| .2 | 72-hour expiry, "Closed – No Patient Response" | Questions Sheet R24; EMR Dev Spec §2 `expires_at`, §3.3; columns design only (/physician "Awaiting clarification") |
| .3 | Referred / declined, no charge | MOM 2026-10-26 §16 [01:35:00] KD 20 ("Rejected queue", renamed Declined); Questions Sheet R33; columns design only (/physician "Referral issued", "Declined") |
| .4 | Completed outcome and payment state | MOM 2026-11-02 §4 [00:15:00]; columns design only (/physician "Completed") |
| .5 | Refund section; escalate does not resolve | MOM 2026-11-02 §3 [00:05:00]; design capture 2026-11-03 /physician?tab=refunds (UI); EMR Dev Spec §3.3 (digest L80) |

## Story: EPIC-QUEUE-US-007 — Visit status tracking
**Summary:** As a Provider, I should be able to see the current status of each visit, so that I can pick up the cases that need my action next.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-007.1 — Current Status Shown
1. Each visit shows its current status in the queue, on its case and in the Patients list.
2. The status changes as soon as an action changes it (for example, sending a clarification shows "Clarification requested").
3. [Needs Clarification — the status sets differ: Requirements Summary "pending → in review → complete or referred"; EMR Dev Spec "submitted | under_review | approved | rejected | referred | clarification_requested | escalated | expired"; Questions Sheet "Closed – No Patient Response"; design tab names. Confirm the final status list and labels]

#### AC-EPIC-QUEUE-US-007.2 — Action Badges
1. A visit whose patient answered a clarification shows a "Clarification received" badge; opening the badge shows the questions and answers with the reply time.
2. A visit whose patient updated their card after a failed payment shows a "Card details updated" badge with the card and amount.
3. A visit where the patient reported an emergency shows an "Emergency reported" badge with the time.

#### AC-EPIC-QUEUE-US-007.3 — Concurrent Review
1. [Needs Clarification — with more than one Physician now in Phase 1 (MOM 2026-11-02 §13), whether a case opened by one user shows as "in review" to others, and whether two users can decide the same case]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Status tracking; status sets in conflict | Requirements Summary §5 L282; EMR Dev Spec §2 VISITS `status` (digest L34); Questions Sheet R24; user-stories 2026-11-03 notes (EPIC-QUEUE-US-007) |
| .2 | "Clarification received" badge | MOM 2026-11-02 §7 [00:15:00]; transcript 2026-11-02 L118; "Card details updated" and "Emergency reported" design only (/physician badges, Completed tab) |
| .3 | Multiple Physician users | MOM 2026-11-02 §13 [00:45:00–01:00:00]; no source for concurrency |

## Story: EPIC-QUEUE-US-008 — Confirm the outcome and move to the next case
**Summary:** As a Provider, I should see a confirmation of what the system did after each decision (prescription sent, charge taken, messages sent) and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-008.1 — Approval Confirmation
1. After "Approve & transmit prescription", the system shows each step as it happens: card charged (with amount), prescription queued, sent to the named pharmacy, received by pharmacy, chart note signed and locked, after-visit summary generated, patient notified by text (no health details).
2. The card is charged before the prescription is sent.
3. If the payment fails, the confirmation shows that the prescription was not sent; the patient is alerted to update their payment method.
4. [Needs Clarification — the exact failure messages; and transmission failure handling: EMR Dev Spec says the patient is not charged and the system retries once, but the charge now happens first (MOM 2026-11-02 §4) and Questions Sheet R5 refunds unresolved transmission failures]

#### AC-EPIC-QUEUE-US-008.2 — Other Decision Confirmations
1. After a rejection the system shows "Visit rejected. Patient notified without health details." and "No charge was made."
2. After a referral the system shows "Patient referred for in-person care." and "No charge was made."
3. After a clarification request the system shows "Question sent to the patient." and that the visit "Expires in about 72 hours. No charge if it expires."

#### AC-EPIC-QUEUE-US-008.3 — Next Case
1. After a decision the user can choose Back to queue or Next case.
2. Next case opens the next visit without returning to the queue.
3. [Needs Clarification — which visit is "next" (the next oldest in Pending review, or the next row in the user's current sort)]

#### AC-EPIC-QUEUE-US-008.4 — Live Queue
1. The queue updates without a page reload when visits are added or decided.
2. A decided visit leaves Pending review and appears in its new tab.
3. [Needs Clarification — refresh method and interval; EMR Dev Spec: "websocket or polling at 30-second intervals"]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Approve sequence; charge before send; failed payment alert | MOM 2026-11-02 §4 [00:10:00–00:15:00]; EMR Dev Spec §3.3 Approve & Prescribe (digest L75), transmission failure (digest L162); Questions Sheet R5; step list design only (case-actions EH-Q-1002 "Sending prescription") |
| .2 | Reject / refer / clarification confirmations | Design only — case-actions log (Reject, Refer, Request Clarification); no charge MOM 2026-10-26 §16; 72 h Questions Sheet R24 |
| .3 | Back to queue or open the next visit | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L525; design capture 2026-11-03 case "Back to queue / Next case" (UI) |
| .4 | Refresh without page reload | EMR Dev Spec §3.1 (digest L64); story text |

## Story: 66 — Notifications [Removed]
AC not written — sheet cell left blank.

---

# Section: Patient Chart Review

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal case view (`/physician/cases/<visit ID>`) — case header, tabs Intake Form / Visit History / Photos / Chart Note, side panel (pharmacy, patient contact) and the decision panel behind the acknowledgment checkbox.
- **Workflow:** open a case from the queue or the Patients list → read the header (who, where, ID state) → read the intake answers and flags → check medications, allergies and previous visits → view photos and the ID → check consents → acknowledge → decide (Visit Actions).
- **Roles:** Super Admin and Physician (the same clinical access, including questionnaire and messaging). Staff see patient information but should not access questionnaires (MOM 2026-11-02 §13); detailed permissions pending A9.
- **Confirmed business rules:**
  - The full intake appears in the visit queue / patient chart with red-flag answers highlighted in red (MOM 2026-10-26 §4, KD 6).
  - Yellow-flagged answers carry a clinician note naming what triggered the flag (Requirements Summary §2, §5; CIF legend p3). The CIF legend also puts a pre-written note for each red flag in "Internal Physician Notes".
  - Intake responses are never altered after submission (EMR Dev Spec §2 `cif_responses`).
  - The Intake Form shows drug allergy flags, state eligibility badge and identity verification status (EMR Dev Spec §3.2).
  - State = the patient's current physical location (MOM 2026-10-26 §2). Identity verification = government ID and selfie (MOM 2026-10-26 §5).
  - Physician Brief labels "Patient-reported condition" and "Treatment selected by patient"; a "Rules cannot assess" row; every line jumps to its source (Requirements Summary §5).
  - Consents are checkboxes with links before payment; one consent asks whether the patient wants texts (MOM 2026-10-29 §8, §10); `sms_consent` defaults to FALSE and must be TRUE before any SMS (EMR Dev Spec §2).
- **Conflicts:**
  - Flag notes: the CIF legend requires a clinician note per flag; the 2026-11-03 design shows the rule title and urgency only; most CIF rules have no classification or note yet (digests conflict #3; CIF update A6 open).
  - Physician Brief: not in the design (sheet K1); two placement decisions open in the Requirements Summary.
  - Facesheet: the design has no separate patient page and no payments view; a Physician "cannot… see… the ledger" (MOM 2026-11-02 §13).
  - Staff see "patient information" but not questionnaires, while the facesheet and case show intake answers.
- **Dependencies / downstream:** visit actions and acknowledgment (EPIC-DEC-US-013), CDS alerts (EPIC-CDS-US-001), visit audit trail (EPIC-AUDIT-US-006), flag rules (EPIC-CFG-US-009), Patient Portal consents (EPIC-FUL-US-005, EPIC-PORTAL-US-009) and uploads (EPIC-FUL-US-007, EPIC-INTAKE-US-007).
- **Gaps:** licensure alert (EPIC-CASE-US-009) is Removed — an unlicensed current state is a website hard stop (project decision 2026-11-03), so no licensure AC here. Silent flag capture (EPIC-INTAKE-US-012) is Removed; Erica's request to see answers changed on a retry (MOM 2026-10-26 §4, KD 26, pending) has no story in this section.

## Story: EPIC-CASE-US-001 — Case header
**Summary:** As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who and where the patient is before I decide.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-001.1 — Demographics
1. The case header shows the case ID, patient name and initials, First visit or Returning, date of birth, age, sex and city with state.
2. The header is shown on every tab of the case.

#### AC-EPIC-CASE-US-001.2 — Identity Verification State
1. The header shows "ID verified" when the patient's identity has been verified, otherwise "ID pending verification".
2. Identity verification covers both the government ID and the selfie.

#### AC-EPIC-CASE-US-001.3 — Current State
1. The header shows the state the patient declared for this visit with its eligibility (for example "CT — Eligible").
2. The state is the patient's current physical location at the time of the visit, not the home address.

#### AC-EPIC-CASE-US-001.4 — Visit Details and Alerts
1. The header shows the visit ID.
2. The header shows a chip for each known drug allergy.
3. When the patient reported an emergency, the header shows "Emergency reported" with the time.
4. [Needs Clarification — the 2026-10-29 visit detail listed time in queue and pharmacy; the 2026-11-03 header has neither (pharmacy is in the side panel) and the wait-time story EPIC-QUEUE-US-004 is Removed. Confirm whether time in queue is shown]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Profile, first visit, DOB / age | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L521; design capture 2026-11-03 /physician/cases (UI); "every tab" design only |
| .2 | ID verified state; ID + selfie | EMR Dev Spec §2 `identity_verified`, §3.2 (digest L28, L67); MOM 2026-10-26 §5 [00:15:00] KD 8; transcript 2026-10-26 L108–109 |
| .3 | State eligible; current physical location | MOM 2026-10-29 §13 [00:50:00]; MOM 2026-10-26 §2 [00:05:00] KD 3; EMR Dev Spec §3.2 state eligibility badge |
| .4 | Allergy chips; emergency badge; time in queue | EMR Dev Spec §3.2 drug allergy flags; MOM 2026-10-29 §13; "Emergency reported" design only (05-matrix-provider "Case header") |

## Story: EPIC-CASE-US-002 — Facesheet
**Summary:** As a Provider or Staff, I should be able to see a patient's facesheet with their overview, visits, prescriptions, messages and payments, so that I have the patient's context in one place.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-002.1 — Overview
1. The facesheet shows the patient's overview: name, date of birth, age, sex, address, phone, email and preferred pharmacy.
2. [Needs Clarification — the design has no separate facesheet page; a Patients row opens the latest case and the Visit History tab plays this role. Confirm the facesheet location]

#### AC-EPIC-CASE-US-002.2 — Visits, Prescriptions and Messages
1. The facesheet lists the patient's visits (EPIC-CASE-US-005).
2. It lists the medications prescribed via Ecura.
3. It lists the patient's message history with date, type, subject and resolution.

#### AC-EPIC-CASE-US-002.3 — Payments
1. [Needs Clarification — the design has no payments view on the case, and a Physician cannot see the ledger (MOM 2026-11-02 §13). Confirm whether per-patient payments are shown and to which roles]

#### AC-EPIC-CASE-US-002.4 — Staff Access
1. A Staff user can see the patient information needed to act for the patient, for example to contact the pharmacy.
2. A Staff user does not see the patient's questionnaire answers.
3. [Needs Clarification — the exact facesheet fields Staff can see; detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Overview fields | Design only — design capture 2026-11-03 /physician/cases side panel (UI); 08-duplicates (EPIC-CASE-US-002) |
| .2 | Visits, Ecura prescriptions, message history | Design only — case "Visit History" tab (05-matrix-provider); EMR Dev Spec §3.2 Visit History tab |
| .3 | Payments; no ledger for Physician | MOM 2026-11-02 §13 [00:45:00–01:00:00], O9; 08-duplicates "no payments view" |
| .4 | Staff: patient info, not questionnaires | MOM 2026-11-02 §13, O9, A9; transcript 2026-11-02 L303 |

## Story: EPIC-CASE-US-003 — Intake answers
**Summary:** As a Provider, I should be able to read all of the patient's intake answers in one formatted view, so that I can review the questionnaire quickly.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-003.1 — All Answers in One View
1. The Intake Form tab shows every question the patient answered for the visit with the patient's answer.
2. The answers are shown exactly as submitted; they are never altered after submission.

#### AC-EPIC-CASE-US-003.2 — Formatted Groups
1. Answers are grouped under Chief complaint & symptoms, Medical history & safety, Medication & pharmacy, and Identity & consents.
2. Each answer shows its status chip: Cleared, Eligible, Red flag or Yellow flag.

#### AC-EPIC-CASE-US-003.3 — Clarification Replies
1. When the patient has answered a clarification request, "View clarification" shows each question and answer with the reply time.

#### AC-EPIC-CASE-US-003.4 — Role Access
1. [Needs Clarification — Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13); confirm the Intake Form tab is hidden from Staff. Detailed permissions pending A9]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Full intake visible to the provider; never altered | MOM 2026-10-26 §4 [00:15:00]; transcript 2026-10-26 L116–117; EMR Dev Spec §2 `cif_responses` (digest L35) |
| .2 | Groups and status chips | Design only — design capture 2026-11-03 /physician/cases "Intake Form" (05-matrix-provider) |
| .3 | View clarification | MOM 2026-11-02 §2 [00:05:00]; dialog design only (/physician/cases/EH-Q-1009) |
| .4 | Staff and questionnaires | MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303 |

## Story: EPIC-CASE-US-004 — View patient's medication history
**Summary:** As a Provider, I should be able to see the patient's medication history and allergies, so that I prescribe safely.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-004.1 — Allergies
1. The case shows the drug allergies the patient reported, under Medical history & safety, and as allergy chips in the header.
2. When none are reported, the case shows "No known drug allergies".

#### AC-EPIC-CASE-US-004.2 — Medications
1. The case shows the current medications the patient reported, or "No current medications".
2. For a refill visit, the current medication is shown with its dose and frequency.
3. The Visit History tab shows the patient's allergy and medication record and the medications prescribed via Ecura.

#### AC-EPIC-CASE-US-004.3 — History Scope
1. [Needs Clarification — whether the record carries allergies and medications forward from earlier visits or shows only this visit's answers; the EMR Dev Spec stores them as free text on the patient]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Drug allergy flags on the Intake Form | EMR Dev Spec §3.2 (digest L67); MOM 2026-11-02 §1 [00:00:00] (drug/allergy card layout); wording design only (/physician/cases) |
| .2 | Current medications; refill medication | EMR Dev Spec §2 `drug_allergies` / `current_medications` (digest L30); MOM 2026-11-02 §1 (medication history card layout, A1); refill dose and Visit History record design only |
| .3 | History scope | EMR Dev Spec §2 PATIENTS (digest L30); no source |

## Story: EPIC-CASE-US-005 — Visit history
**Summary:** As a Provider, I should be able to see the patient's previous Ecura visits, so that I keep continuity of care.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-005.1 — Visit List
1. The Visit History tab lists every Ecura visit of the patient with the total count.
2. Each visit shows its date, condition, prescription issued, outcome and notes (including follow-up messages).
3. The current visit is marked "Current visit".

#### AC-EPIC-CASE-US-005.2 — Outcomes
1. Referred and declined visits are listed as well as treated ones.
2. [Needs Clarification — the final outcome labels; the Requirements Summary uses plain-language outcomes (treated / clarification requested / referred) for the patient's history, the design shows "Referred" and "In queue"]

#### AC-EPIC-CASE-US-005.3 — Open a Previous Visit
1. [Needs Clarification — whether the user can open a previous visit's full case from the list; the design has no link]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Visit history in the visit detail | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L521; EMR Dev Spec §3.2 Visit History tab; columns design only (/physician/cases "Visit History") |
| .2 | Outcome labels | Requirements Summary §4 Patient portal "Visit history" L246; design capture 2026-11-03 (UI) |
| .3 | Open earlier visit | No source |

## Story: EPIC-CASE-US-006 — Prominent alerts
**Summary:** As a Provider, I should be able to see red- and yellow-flagged answers highlighted in the case, each with the clinician note that explains the flag, so that I know what to weigh without searching for it.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-006.1 — Red-Flag Answers
1. Each red-flag answer is highlighted in red in the Intake Form.
2. Each red-flag answer shows the rule that triggered it and its urgency (Urgent Care or Emergency).
3. A pre-written clinical note explains why the patient was rejected.

#### AC-EPIC-CASE-US-006.2 — Yellow-Flag Answers
1. Each yellow-flag answer is highlighted in yellow in the Intake Form.
2. Each yellow-flag answer shows the clinician note that names what triggered it.

#### AC-EPIC-CASE-US-006.3 — All Flags Visible
1. Every flag on the visit is shown; none is hidden.
2. The Intake Form tab label shows the number of flags on the visit.
3. Flags and clinician notes are shown only in the provider portal, never to the patient.

#### AC-EPIC-CASE-US-006.4 — Note Source
1. [Needs Clarification — the 2026-11-03 design shows the rule title and urgency but no clinician note; most CIF rules have no flag class or clinician note yet (CIF update A6 open). Confirm the note text source for each flag]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red answers highlighted; urgency per red flag; pre-written note | MOM 2026-10-26 §4 [00:15:00] KD 6; Questions Sheet R33 (urgency per red flag); CIF legend p3 (cif-library digest L124) |
| .2 | Yellow highlight with clinician note | Requirements Summary §2 L111, §5 "Flag rendering" L315; CIF legend p3 (cif-library digest L128) |
| .3 | No flag hidden; clinician-facing only | Requirements Summary §5 L318, §2 L110–111; MOM 2026-10-26 §4 KD 5; tab count design only (/physician/cases/EH-Q-1034 "Intake Form 2") |
| .4 | Design shows no note; CIF classification incomplete | 05-matrix-provider "Case: Intake Form tab"; 08-duplicates (EPIC-CASE-US-006); digests 00-index conflict #3; MOM 2026-11-02 A6 |

## Story: EPIC-CASE-US-007 — View uploaded photos and files
**Summary:** As a Provider, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-007.1 — Photos Tab
1. The Photos tab shows every clinical photo the patient uploaded for the visit, each with its label (for example Affected area, Close-up; Front, Left profile, Right profile).
2. The Photos tab also shows the identity document and selfie.
3. The Photos tab label shows the number of clinical photos.

#### AC-EPIC-CASE-US-007.2 — Zoom
1. The user can open each photo in a zoomed view.

#### AC-EPIC-CASE-US-007.3 — Media Kept with the Visit
1. Uploaded photos stay on the visit record and are viewable whenever the case is opened.
2. [Needs Clarification — where refill proof-of-use label photos (EPIC-INTAKE-US-007) are shown; not observed in the design]
3. [Needs Clarification — no source names a non-image document upload; confirm whether "documents" (for example PDF) are accepted and how they open]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Clinical photos; ID with verification detail | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L521; EMR Dev Spec §3.2 Photos tab; labels and count design only (/physician/cases "Photos") |
| .2 | Zoom | Design only — design capture 2026-11-03 /physician/cases "Photos" Zoom |
| .3 | Media kept with chart; refill labels; documents | Story text; Patient Portal AC EPIC-FUL-US-007.4, EPIC-INTAKE-US-007; no source for documents |

## Story: EPIC-CASE-US-008 — Attachments on facesheet [Removed]
AC not written — sheet cell left blank. Covered by EPIC-CASE-US-007 (merged).

## Story: EPIC-CASE-US-009 — Licensure eligibility [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-CASE-US-010 — Physician Brief summary
**Summary:** As a Provider, I should be able to see a Physician Brief at the top of case review showing the patient-reported condition, the treatment selected by patient, what the rules cannot assess, and a link to each source answer, so that I can make a safe decision quickly.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-010.1 — Placement
1. The Physician Brief is a summary panel at the top of case review, above the full intake.
2. [Needs Clarification — open decisions: (1) shown on all cases or only on zero-flag cases; (2) pinned above all tabs or inside the Intake tab. Ecura asked for Thinkitive's recommendation. The 2026-11-03 design has no brief]

#### AC-EPIC-CASE-US-010.2 — Labels
1. The patient's condition is labelled "Patient-reported condition", never "Diagnosis".
2. The medication is labelled "Treatment selected by patient", never "Recommendation".

#### AC-EPIC-CASE-US-010.3 — Rules Cannot Assess
1. The brief includes a "Rules cannot assess" row listing what the automated screening cannot assess (for example recurrence patterns, clinical gestalt, anything the structured intake cannot capture).
2. A constraint already screened (for example an allergy checked against the selected medication) reads as resolved, not as an open warning; only a genuinely unresolved element (for example an unknown reaction type) stays flagged.
3. [Needs Clarification — who writes the "Rules cannot assess" content for each condition, and where it is configured]

#### AC-EPIC-CASE-US-010.4 — Source Links
1. Every line in the brief links to its source answer in the full intake.
2. Selecting a line scrolls to that answer and flashes it.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Summary panel at top; open placement decisions | Requirements Summary §5 "Physician Brief panel" L288–305; 05-matrix-provider (NC); 08-duplicates K1 |
| .2 | Label rules | Requirements Summary §5 L290–293; project-context Critical Rules (Physician Brief labels) |
| .3 | "Rules cannot assess"; resolved constraints | Requirements Summary §5 L296–299 |
| .4 | Jump to source with scroll-and-flash | Requirements Summary §5 L302 |

## Story: EPIC-INTAKE-US-012 — Silent flag capture [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-CASE-US-011 — See the patient's consent record
**Summary:** As a Provider, I should be able to see which consents the patient has given and when, including whether they agreed to text messages, so that I can confirm the visit is properly consented before I prescribe.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-011.1 — Consent List
1. The Identity & consents group of the Intake Form lists each consent with its status and the date and time it was given (for example HIPAA consent "Agreed <date> · <time>").
2. The group also shows the legal name, date of birth with "18+ confirmed", the state at time of visit with "Async permitted", and the government ID status.

#### AC-EPIC-CASE-US-011.2 — Text Message Consent
1. The SMS notification consent shows whether the patient agreed to texts; a patient who did not agree is shown as "Not consented".
2. No SMS is sent to a patient whose SMS consent is not given.

#### AC-EPIC-CASE-US-011.3 — Consent Before Prescribing
1. [Needs Clarification — the final consent list is pending the client's legal forms (MOM 2026-10-29 A6, carried as 2026-11-02 A20); the design shows HIPAA, Telemedicine and SMS notification consent]
2. [Needs Clarification — whether approval is blocked when a required consent is missing; no source states it]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Consent checkboxes with links, captured before payment | MOM 2026-10-29 §8 [00:20:00], O11; consent block design only (/physician/cases "Identity & consents"); Patient Portal AC EPIC-FUL-US-005.4, EPIC-PORTAL-US-009 |
| .2 | Text consent question; `sms_consent` default FALSE | MOM 2026-10-29 §10 [00:30:00]; EMR Dev Spec §2 PATIENTS (digest L27) |
| .3 | Legal forms pending; approval gate | MOM 2026-10-29 A6; MOM 2026-11-02 A20; no source for gating |

---

# Section: Rejection and Referral Workflow

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — Referral issued tab, the case view of a referred visit, and the referral record across patients.
- **Workflow:** patient submits a questionnaire with one or more red flags → the system declines it at submit and shows the patient the In-Person Care Recommendation at once, with no ID, payment or charge → the visit appears in Referral issued marked "Screened at intake" with all answers, triggered red flags and disposition → the provider keeps oversight without acting. If the patient messages a genuine mistake, the pending override applies (EPIC-DEC-US-021). Provider-decided rejections and referrals are in Visit Actions (EPIC-DEC-US-011, EPIC-DEC-US-012).
- **Roles:** Super Admin and Physician. Staff access not stated (permissions pending A9).
- **Confirmed business rules:**
  - One standardized referral document for all conditions; fields: logo and business name, title "In-Person Care Recommendation", patient name, date of submission, condition selected, standardized message, recommended level of care (Urgent Care or Emergency), no-fee statement (Questions Sheet R33).
  - The document never discloses the red flag, answer or exclusion criteria; each red flag has an urgency; the highest urgency wins; non-urgent eligibility exclusions do not generate an urgent-care referral (Questions Sheet R33).
  - Shown immediately after submission and downloadable as a PDF in the portal; the original answers, triggered red flags and disposition are kept internally; no prescription and no charge (Questions Sheet R33).
  - Red flags are hidden from the patient; referred submissions are retained to prevent repeat attempts; red-flag answers are shown in red to the provider (MOM 2026-10-26 §4, KD 5, 6, 27).
  - A red flag automatically declines the visit; the visit stays visible to the provider (MOM 2026-11-02 §9).
- **Conflicts:**
  - Requirements Summary §2 / §5 and the CIF legend: the red-flag case sits in the physician queue pre-marked ineligible with an editable rejection message that the physician releases. Questions Sheet R33 and MOM 2026-11-02 §9 (higher) make it automatic at submit.
  - The client prototype keeps red-flag visits in a separate Triage Log, not the physician queue (lower precedence; the 2026-11-03 design lists them under Referral issued).
  - Erica says the system "declines" the visit (MOM 2026-11-02 §9) while the Questions Sheet calls it a referral; the design lists it under Referral issued.
  - Requirements Summary: "referrals are pages, not files"; Questions Sheet R33 (higher): downloadable PDF.
  - Levels of care: Questions Sheet (Urgent Care, Emergency) vs MOM 2026-10-29 §12 (primary care plus at least two urgent cares) vs design (Urgent Care, Emergency, Emergency — call 911, OB/GYN; queue data also shows Primary care, Specialist).
- **Dependencies / downstream:** Patient Portal referral (EPIC-REF-US-003), red-flag override (EPIC-DEC-US-021), reject and refer actions (EPIC-DEC-US-011, EPIC-DEC-US-012), flag rules with urgency (EPIC-CFG-US-009), visit audit trail (EPIC-AUDIT-US-006).
- **Removed in this section:** EPIC-DEC-US-001, -002, -003 merged into EPIC-DEC-US-011; EPIC-DEC-US-005, -006, -007 merged into EPIC-DEC-US-012.

## Story: EPIC-DEC-US-001 — Response library selection [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-011 (merged).

## Story: EPIC-DEC-US-002 — Edit before release [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-011 (merged).

## Story: EPIC-DEC-US-003 — Release to patient [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-011 (merged).

## Story: EPIC-DEC-US-004 — Triage-referred visits
**Summary:** As a Provider, I should be able to see visits referred at triage in my Referred list with all their answers, so that I keep clinical oversight without delaying the patient's referral.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-004.1 — Listed in Referral Issued
1. Every visit referred at submit because of a red flag appears in the Referral issued tab.
2. Each such visit is marked "Screened at intake" and shows the decision time and the recommended level of care.
3. A triage-referred visit does not appear in Pending review.

#### AC-EPIC-DEC-US-004.2 — No Delay to the Patient
1. The patient's In-Person Care Recommendation is shown immediately after submission, without waiting for provider review.
2. No provider action is needed to complete a triage referral.
3. No ID, pharmacy or payment is requested, no prescription is issued and the patient is not charged.

#### AC-EPIC-DEC-US-004.3 — All Answers Kept and Visible
1. Opening the visit shows the full intake with every red-flag answer highlighted in red, each with its urgency.
2. The case shows the decision "Referred for in-person care", "Screened at intake", the care level, payment "No charge" and the chart "Signed and locked · addenda only".
3. The original answers, triggered red flags and disposition are kept on the visit and never shown to the patient.

#### AC-EPIC-DEC-US-004.4 — Patient Reopen Request
1. When the patient asks to reopen the visit, the case shows the patient's reopen text.
2. [Needs Clarification — a provider override after a "genuine mistake" message is a "very limited option" still to be decided (MOM 2026-11-02 O2, A13); the design offers Reopen visit and Decline. Covered by EPIC-DEC-US-021 once decided]

#### AC-EPIC-DEC-US-004.5 — Recurrence-Limit Visits
1. [Needs Clarification — the design lists a recurrence-limit visit under Declined with a red flag; the Requirements Summary says a recurrence limit redirects to in-person care with a referral. Confirm which tab]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red flag auto-declines; visit stays visible; Referred list | MOM 2026-11-02 §9 [00:25:00] KD 13; transcript 2026-11-02 L157; Questions Sheet R33; "Screened at intake" design only (/physician "Referral issued") |
| .2 | Referral immediately after submit; no ID / payment / charge | Questions Sheet R33 ("displayed immediately after the submission"; "should not be charged"); MOM 2026-10-26 §5 [00:15:00] KD 7; Patient Portal AC EPIC-REF-US-003.1 |
| .3 | Answers, red flags, disposition retained; hidden from patient | Questions Sheet R33 ("retain the original questionnaire responses…"); MOM 2026-10-26 §4 [00:10:00–00:15:00] KD 5, 6, 27; case detail design only (/physician/cases/EH-Q-1034) |
| .4 | Override pending | MOM 2026-11-02 §9 [00:25:00], O2, A13; design capture 2026-11-03 /physician/cases/EH-Q-1034 "Reopen requested" (UI) |
| .5 | Recurrence limit → referral | Requirements Summary §4 "Recurrence limits" L252; design capture 2026-11-03 /physician "Declined" (UI) |

## Story: EPIC-DEC-US-005 — Auto-generated referral document [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-006 — Edit referral before release [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-007 — Referral delivery [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-008 — Referral history
**Summary:** As a Provider, I should be able to see every referral issued to a patient, so that I have a record of care routed outside Ecura.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-008.1 — All Referrals
1. The Referral issued tab lists every referral: those screened at intake and those decided by a provider.
2. Each row shows the patient, visit ID, First visit or Returning, state, decision time, level of care referred to and flag.

#### AC-EPIC-DEC-US-008.2 — Referrals for One Patient
1. The patient's Visit History tab lists each referred visit with the outcome "Referred".
2. [Needs Clarification — whether a per-patient list or filter of referrals is needed beyond the Visit History tab]

#### AC-EPIC-DEC-US-008.3 — Referral Detail
1. Each referral shows the recommended level of care and that no charge was made.
2. [Needs Clarification — whether the provider can open the patient-facing In-Person Care Recommendation (PDF) from the case]
3. [Needs Clarification — the final list of care levels: Questions Sheet (Urgent Care, Emergency, plus OB/GYN in its examples) vs design (Urgent Care, Emergency, Emergency — call 911, OB/GYN; Primary care and Specialist in queue data) vs MOM 2026-10-29 (primary care plus at least two urgent cares)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Referral issued tab, both sources of referral | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L517; columns design only (/physician "Referral issued") |
| .2 | Referred outcome in visit history | Requirements Summary §4 "Visit history" L246; design capture 2026-11-03 /physician/cases "Visit History" (UI) |
| .3 | Level of care; no charge; PDF; level list | Questions Sheet R33 (fields 7–8, urgency table, PDF); Requirements Summary §2 L162; MOM 2026-10-29 §12 [00:40:00]; design "Refer — In-Person" dialog (05-matrix-provider) |
