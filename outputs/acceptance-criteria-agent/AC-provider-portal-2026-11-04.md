# Acceptance Criteria — Provider Portal (Deviation_Telemedicine Feature list -Erica)

## A. Run Summary
**Date:** 2026-11-04 · **Author:** Definer (Acceptance Criteria Agent) · **Epic:** none in Jira (Jira project key TBD); stories identified by sheet User Story ID
**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84 — tab "Provider Portal"
**Destination:** User Stories Sheet, new "Acceptance Criteria" column on both tabs (Provider Portal and Third party Integrations) · **Mode:** whole tab in one batch (user request 2026-11-05) · **Status:** approved 2026-11-06 — published to the sheet and verified (see H)
**Scope:** 17 sections (16 Provider Portal + Third party Integrations tab), 134 stories: 113 with AC (108 Provider Portal + 5 Third party Integrations), 21 Removed left blank

**Evidence precedence:** Questions Sheet (Dr. Perez) > latest dated call (MOM/transcript) > Requirements Summary / PRD / Dev Spec > prototypes and design (UI only).

---

# Section: Dashboard

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — visit-queue KPI tiles and the separate analytics Dashboard (`/physician/dashboard`).
- **Workflow:** user signs in to the provider portal → Dashboard tab → chooses a period → reads headline KPIs with the trend chart and the previous-period comparison → reads the breakdowns (outcomes, revenue by visit type, top conditions, states, messages) → opens Open messages from the Dashboard. The visit queue shows its own KPI tiles above the queue tabs.
- **Roles:** Super Admin (Erica). Physicians cannot see analytics or the ledger (MOM 2026-11-02 §13). Staff access not stated. The sheet stories say "Provider".
- **Confirmed business rules (MOM 2026-11-02 §7, accepted "as shown"):** date range today / 7 days / 90 days; KPIs visits submitted, total revenue, approval rate, outcome percentages (approved, referred at intake, referred by physician, declined, cancelled); revenue by visit type (acute, chronic, work or school note); top conditions with a revenue / visit-count switch; visits by state; message stats (auto-sent replies, sent for physician review, needing a reply, patient messages).
- **Design-only detail (design capture 2026-11-03, UI evidence):** 30 days and "Current" periods; previous-period comparison and trend chart; outcomes "Clarification requested" and "Closed – No Patient Response"; refunds; Launch states / Other switch; five layouts (KPI grid, Operations, Revenue, Bento, Report); operations metrics (median review time, reviewed within 2 h, submitted after hours, review-time histogram).
- **Conflict:** the visit-queue KPIs were to be removed (MOM 2026-10-29 A11, carried forward as 2026-11-02 A22, still open), but the 2026-11-03 design still shows them.
- **Dependencies / downstream:** visit outcomes (queue, rejection/referral), payments and refunds (Stripe ledger), condition catalogue, eligibility states, messaging auto-replies, user roles (EPIC-USR-US-003).
- **Gap:** the operations metrics in the design (median review time, reviewed within 2 h, after hours, histogram) have no story. The design audit maps them to EPIC-RPT-US-006, which is not in the sheet. They are not covered below.

## Story: EPIC-QUEUE-US-001 — Key metrics
**Summary:** As a Provider, I should be able to see key queue metrics at the top of the Visit queue, so that I can see my workload at a glance.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-001.1 — Queue KPI Tiles
1. The Visit queue shows KPI tiles above the queue tabs: Pending, Flagged, Approved today, Rejected today, Revenue today.
2. Each tile shows the current count (or amount for Revenue today) for the signed-in user's practice.
3. [Needs Clarification — the 2026-10-29 call decided to remove the queue KPIs (A11, carried as 2026-11-02 A22, open); the 2026-11-03 design still shows them. Confirm whether the tiles stay or this story becomes Covered by EPIC-RPT-US-002]

#### AC-EPIC-QUEUE-US-001.2 — Tile Values
1. Pending shows the number of visits in the Pending review tab.
2. Approved today, Rejected today and Revenue today cover the current day only.
3. [Needs Clarification — which flags count as Flagged (red only, or red and yellow); whether "Rejected" includes referrals and declines; which time zone defines "today"; whether Revenue today is net of refunds]
4. [Needs Clarification — Role Visibility: Physicians cannot see analytics or the ledger (MOM 2026-11-02 §13). Confirm whether a Physician sees the Revenue today tile; detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Five queue KPI tiles | Design capture 2026-11-03 /physician (UI); removal decision MOM 2026-10-29 §Provider portal L241, A11; MOM 2026-11-02 A22 (carried) |
| .2 | Tile meaning | Design capture 2026-11-03 (UI); definitions not in any source |
| .2 | Physician cannot see analytics/ledger | MOM 2026-11-02 §13 [00:45:00–01:00:00], O9 |

## Story: EPIC-RPT-US-002 — See my headline numbers and trend
**Summary:** As a Provider, I should be able to see how many visits came in, how much money was taken and how many I approved, for today, the last week, month or three months, with each figure and the trend chart compared against the same period before, so that I can tell at a glance whether things are improving.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-RPT-US-002.1 — Access
1. The Dashboard is a tab in the provider portal navigation, alongside Visit queue, Messages, Patients and Configuration.
2. A Super Admin can open the Dashboard.
3. A user with the Physician role cannot see the Dashboard or its figures.
4. [Needs Clarification — whether Staff can see the Dashboard; detailed permissions pending Erica's write-up (A9). The story actor "Provider" conflicts with the Physician restriction]

#### AC-EPIC-RPT-US-002.2 — Period Selector
1. The user can choose the period: Today, 7 days, 30 days, 90 days.
2. Choosing a period refreshes every figure, chart and breakdown on the Dashboard for that period.
3. Today shows the trend by hour; longer periods show it by day.
4. [Needs Clarification — 30 days and "Current" are in the design but not in the call (today, 7, 90 days); what "Current" means; which time zone defines a day]

#### AC-EPIC-RPT-US-002.3 — Headline KPIs
1. The Dashboard shows three headline KPIs for the chosen period: Visits submitted, Revenue, Approval rate.
2. Visits submitted counts visits submitted in the period.
3. Revenue is the total charged in the period.
4. Approval rate is shown as a percentage.
5. [Needs Clarification — approval rate denominator (all submitted, or decided visits only); whether Revenue is net of refunds; whether visits referred at intake count as submitted]

#### AC-EPIC-RPT-US-002.4 — Previous-Period Comparison
1. Each headline KPI shows its change against the previous period of the same length: percentage change for counts and amounts, percentage points for the approval rate.
2. The trend chart shows the selected KPI for this period and the previous period together, labelled "This period" and "Previous period".
3. Selecting a headline KPI switches the trend chart to that KPI.
4. The Report layout lists each metric with This period, Previous period, Change and Trend.
5. [Needs Clarification — the design offers five layouts (KPI grid, Operations, Revenue, Bento, Report); confirm whether all ship or one is chosen]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Super Admin sees analytics; Physician does not | MOM 2026-11-02 §13 [00:45:00–01:00:00], O9, A9; design capture 2026-11-03 nav (UI) |
| .2 | Date range today / 7 / 90 days | MOM 2026-11-02 §7 [00:15:00–00:20:00]; transcript 2026-11-02 L122; 30 days / Current design only |
| .3 | Visits submitted, total revenue, approval rate | MOM 2026-11-02 §7; transcript L122 |
| .4 | Previous-period comparison, trend chart, layouts | Story text; design capture 2026-11-03 /physician/dashboard (UI) |

## Story: EPIC-RPT-US-003 — See the breakdowns below my headline numbers
**Summary:** As a Provider, I should be able to see how my visits ended, where the money came from, which conditions and which states bring me the most work, and how much of the messaging the system handled on its own, so that I can understand what sits behind the headline numbers without running a report.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-RPT-US-003.1 — Outcomes
1. For the chosen period, the Dashboard shows each visit outcome with its count and percentage: Approved, Referred at intake, Referred by physician, Declined, Cancelled.
2. The outcome percentages are of visits in the period.
3. [Needs Clarification — the design adds "Clarification requested" and "Closed – No Patient Response"; confirm they are outcomes on the Dashboard]

#### AC-EPIC-RPT-US-003.2 — Revenue by Visit Type
1. Revenue for the period is broken down by visit type: Acute, Chronic medication refill, Work or school note, each with its amount and share.
2. Refunds for the period are shown.
3. [Needs Clarification — whether refunds are deducted from revenue by visit type]

#### AC-EPIC-RPT-US-003.3 — Top Conditions
1. The Dashboard lists the top conditions for the period, ranked by volume.
2. A switch changes the ranking between visit count and revenue.
3. Each condition shows its visits and approval rate.
4. [Needs Clarification — how many conditions are listed]

#### AC-EPIC-RPT-US-003.4 — Visits by State
1. The Dashboard lists visits by patient state for the period, highest first.
2. A switch shows Launch states or Other states.
3. [Needs Clarification — Launch states list pending from the client (A7); whether the state is the eligibility state given at visit start]

#### AC-EPIC-RPT-US-003.5 — Message Stats
1. The Dashboard shows message stats for the period: Patient messages, Auto-sent replies, Sent for physician review, Needing a reply.
2. The share of patient messages answered by an auto-sent reply is shown as a percentage.
3. Selecting Open messages opens the Messages screen.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Outcome percentages (approved, referred at intake, by physician, declined, cancelled) | MOM 2026-11-02 §7; transcript 2026-11-02 L122; extra outcomes design only |
| .2 | Revenue by visit type acute / chronic / work or school note | MOM 2026-11-02 §7; transcript L122; refunds design only |
| .3 | Top conditions with revenue / visit-count switch | MOM 2026-11-02 §7; transcript L123 |
| .4 | Visits by state | MOM 2026-11-02 §7; transcript L123; Launch / Other design only; launch states project-context Critical Rules |
| .5 | Message stats | MOM 2026-11-02 §7; transcript L124; auto-sent % and link design only |

---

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
3. [Needs Clarification — refund roles: Questions Sheet R6 says refunds are approved and initiated only by an authorised administrator, while this Refunds tab sits in the Physician's visit queue (MOM 2026-11-02 §3; user decision 2026-11-03). Confirm which roles see the Refunds tab and can approve refunds]
4. [Needs Clarification — the call agreed requested, refunded and declined views (MOM 2026-11-02 §3); the design shows Requested, Refunded and All. Confirm the filters]
5. [Needs Clarification — which tab lists escalated or flagged visits; Escalate / Flag "does not automatically resolve the visit" (EMR Dev Spec §3.3)]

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-QUEUE-US-007.1 — Current Status Shown
1. Each visit shows its current status in the queue, on its case and in the Patients list.
2. The status changes as soon as an action changes it (for example, sending a clarification shows "Clarification requested").
3. [Needs Clarification — the status sets differ: Requirements Summary "pending → in review → complete or referred"; EMR Dev Spec "submitted | under_review | approved | rejected | referred | clarification_requested | escalated | expired"; Questions Sheet "Closed – No Patient Response"; design tab names. Confirm the final status list and labels]

#### AC-EPIC-QUEUE-US-007.2 — Action Badges
1. A visit whose patient answered a clarification shows a "Clarification received" badge; opening the badge shows the questions and answers with the reply time.
2. A visit whose patient updated their card after a failed payment shows a "Card details updated" badge with the card and amount.
3. A visit where the patient reported an emergency shows an "Emergency reported" badge with the time.
4. [Needs Clarification — Concurrent Review: with more than one Physician now in Phase 1 (MOM 2026-11-02 §13), whether a case opened by one user shows as "in review" to others, and whether two users can decide the same case]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Status tracking; status sets in conflict | Requirements Summary §5 L282; EMR Dev Spec §2 VISITS `status` (digest L34); Questions Sheet R24; user-stories 2026-11-03 notes (EPIC-QUEUE-US-007) |
| .2 | "Clarification received" badge | MOM 2026-11-02 §7 [00:15:00]; transcript 2026-11-02 L118; "Card details updated" and "Emergency reported" design only (/physician badges, Completed tab) |
| .2 | Multiple Physician users | MOM 2026-11-02 §13 [00:45:00–01:00:00]; no source for concurrency |

## Story: EPIC-QUEUE-US-008 — Confirm the outcome and move to the next case
**Summary:** As a Provider, I should see a confirmation of what the system did after each decision (prescription sent, charge taken, messages sent) and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place.
**AC status:** Approved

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

## Story: 66 — Notifications (sheet User Story ID cell reads '66' — likely a data error) [Removed]
AC not written — sheet cell left blank.

---

# Section: Patient Chart Review

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal case view (`/physician/cases/<visit ID>`) — case header, tabs Intake Form / Visit History / Photos / Chart Note, side panel (pharmacy, patient contact) and the decision panel behind the acknowledgment checkbox.
- **Workflow:** open a case from the queue or the Patients list → read the header (who, where, ID state) → read the intake answers and flags → check medications, allergies and previous visits → view photos and the ID → check consents → acknowledge → decide (Visit Actions).
- **Roles:** Super Admin and Physician (the same clinical access, including questionnaire and messaging). Staff see patient information; Erica said Staff "probably shouldn't have access to… questioners" — not confirmed (MOM 2026-11-02 §13); detailed permissions pending A9.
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
  - Staff see "patient information" but "probably" not questionnaires (unconfirmed, A9), while the facesheet and case show intake answers.
- **Dependencies / downstream:** visit actions and acknowledgment (EPIC-DEC-US-013), CDS alerts (EPIC-CDS-US-001), visit audit trail (EPIC-AUDIT-US-006), flag rules (EPIC-CFG-US-009), Patient Portal consents (EPIC-FUL-US-005, EPIC-PORTAL-US-009) and uploads (EPIC-FUL-US-007, EPIC-INTAKE-US-007).
- **Gaps:** licensure alert (EPIC-CASE-US-009) is Removed — an unlicensed current state is a website hard stop (project decision 2026-11-03), so no licensure AC here. Silent flag capture (EPIC-INTAKE-US-012) is Removed; Erica's request to see answers changed on a retry (MOM 2026-10-26 §4, KD 26, pending) has no story in this section.

## Story: EPIC-CASE-US-001 — Case header
**Summary:** As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who and where the patient is before I decide.
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-002.1 — Overview
1. The facesheet shows the patient's overview: name, date of birth, age, sex, address, phone, email and preferred pharmacy.
2. [Needs Clarification — the design has no separate facesheet page; a Patients row opens the latest case and the Visit History tab plays this role. Confirm the facesheet location]

#### AC-EPIC-CASE-US-002.2 — Visits, Prescriptions and Messages
1. The facesheet lists the patient's visits (EPIC-CASE-US-005).
2. It lists the medications prescribed via Ecura.
3. It lists the patient's message history with date, type, subject and resolution.
4. [Needs Clarification — Payments: the design has no payments view on the case, and a Physician cannot see the ledger (MOM 2026-11-02 §13). Confirm whether per-patient payments are shown and to which roles]

#### AC-EPIC-CASE-US-002.4 — Staff Access
1. A Staff user can see the patient information needed to act for the patient, for example to contact the pharmacy.
2. [Needs Clarification — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303); confirm that a Staff user does not see the patient's questionnaire answers, and the exact facesheet fields Staff can see; detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Overview fields | Design only — design capture 2026-11-03 /physician/cases side panel (UI); 08-duplicates (EPIC-CASE-US-002) |
| .2 | Visits, Ecura prescriptions, message history | Design only — case "Visit History" tab (05-matrix-provider); EMR Dev Spec §3.2 Visit History tab |
| .2 | Payments; no ledger for Physician | MOM 2026-11-02 §13 [00:45:00–01:00:00], O9; 08-duplicates "no payments view" |
| .4 | Staff: patient info; questionnaire access open ("probably") | MOM 2026-11-02 §13, O9, A9; transcript 2026-11-02 L303 |

## Story: EPIC-CASE-US-003 — Intake answers
**Summary:** As a Provider, I should be able to read all of the patient's intake answers in one formatted view, so that I can review the questionnaire quickly.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-003.1 — All Answers in One View
1. The Intake Form tab shows every question the patient answered for the visit with the patient's answer.
2. The answers are shown exactly as submitted; they are never altered after submission.

#### AC-EPIC-CASE-US-003.2 — Formatted Groups
1. Answers are grouped under Chief complaint & symptoms, Medical history & safety, Medication & pharmacy, and Identity & consents.
2. Each answer shows its status chip: Cleared, Eligible, Red flag or Yellow flag.

#### AC-EPIC-CASE-US-003.3 — Clarification Replies
1. When the patient has answered a clarification request, "View clarification" shows each question and answer with the reply time.
2. [Needs Clarification — Role Access: Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13); confirm the Intake Form tab is hidden from Staff. Detailed permissions pending A9]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Full intake visible to the provider; never altered | MOM 2026-10-26 §4 [00:15:00]; transcript 2026-10-26 L116–117; EMR Dev Spec §2 `cif_responses` (digest L35) |
| .2 | Groups and status chips | Design only — design capture 2026-11-03 /physician/cases "Intake Form" (05-matrix-provider) |
| .3 | View clarification | MOM 2026-11-02 §2 [00:05:00]; dialog design only (/physician/cases/EH-Q-1009) |
| .3 | Staff and questionnaires | MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303 |

## Story: EPIC-CASE-US-004 — View patient's medication history
**Summary:** As a Provider, I should be able to see the patient's medication history and allergies, so that I prescribe safely.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-004.1 — Allergies
1. The case shows the drug allergies the patient reported, under Medical history & safety, and as allergy chips in the header.
2. When none are reported, the case shows "No known drug allergies".

#### AC-EPIC-CASE-US-004.2 — Medications
1. The case shows the current medications the patient reported, or "No current medications".
2. For a refill visit, the current medication is shown with its dose and frequency.
3. The Visit History tab shows the patient's allergy and medication record and the medications prescribed via Ecura.
4. [Needs Clarification — History Scope: whether the record carries allergies and medications forward from earlier visits or shows only this visit's answers; the EMR Dev Spec stores them as free text on the patient]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Drug allergy flags on the Intake Form | EMR Dev Spec §3.2 (digest L67); MOM 2026-11-02 §1 [00:00:00] (drug/allergy card layout); wording design only (/physician/cases) |
| .2 | Current medications; refill medication | EMR Dev Spec §2 `drug_allergies` / `current_medications` (digest L30); MOM 2026-11-02 §1 (medication history card layout, A1); refill dose and Visit History record design only |
| .2 | History scope | EMR Dev Spec §2 PATIENTS (digest L30); no source |

## Story: EPIC-CASE-US-005 — Visit history
**Summary:** As a Provider, I should be able to see the patient's previous Ecura visits, so that I keep continuity of care.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-005.1 — Visit List
1. The Visit History tab lists every Ecura visit of the patient with the total count.
2. Each visit shows its date, condition, prescription issued, outcome and notes (including follow-up messages).
3. The current visit is marked "Current visit".

#### AC-EPIC-CASE-US-005.2 — Outcomes
1. Referred and declined visits are listed as well as treated ones.
2. [Needs Clarification — the final outcome labels; the Requirements Summary uses plain-language outcomes (treated / clarification requested / referred) for the patient's history, the design shows "Referred" and "In queue"]
3. [Needs Clarification — Open a Previous Visit: whether the user can open a previous visit's full case from the list; the design has no link]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Visit history in the visit detail | MOM 2026-10-29 §13 [00:50:00]; transcript 2026-10-29 L521; EMR Dev Spec §3.2 Visit History tab; columns design only (/physician/cases "Visit History") |
| .2 | Outcome labels | Requirements Summary §4 Patient portal "Visit history" L246; design capture 2026-11-03 (UI) |
| .2 | Open earlier visit | No source |

## Story: EPIC-CASE-US-006 — Prominent alerts
**Summary:** As a Provider, I should be able to see red- and yellow-flagged answers highlighted in the case, each with the clinician note that explains the flag, so that I know what to weigh without searching for it.
**AC status:** Approved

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
4. [Needs Clarification — Note Source: the 2026-11-03 design shows the rule title and urgency but no clinician note; most CIF rules have no flag class or clinician note yet (CIF update A6 open). Confirm the note text source for each flag]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red answers highlighted; urgency per red flag; pre-written note | MOM 2026-10-26 §4 [00:15:00] KD 6; Questions Sheet R33 (urgency per red flag); CIF legend p3 (cif-library digest L124) |
| .2 | Yellow highlight with clinician note | Requirements Summary §2 L111, §5 "Flag rendering" L315; CIF legend p3 (cif-library digest L128) |
| .3 | No flag hidden; clinician-facing only | Requirements Summary §5 L318, §2 L110–111; MOM 2026-10-26 §4 KD 5; tab count design only (/physician/cases/EH-Q-1034 "Intake Form 2") |
| .3 | Design shows no note; CIF classification incomplete | 05-matrix-provider "Case: Intake Form tab"; 08-duplicates (EPIC-CASE-US-006); digests 00-index conflict #3; MOM 2026-11-02 A6 |

## Story: EPIC-CASE-US-007 — View uploaded photos and files
**Summary:** As a Provider, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart.
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CASE-US-011.1 — Consent List
1. The Identity & consents group of the Intake Form lists each consent with its status and the date and time it was given (for example HIPAA consent "Agreed <date> · <time>").
2. The group also shows the legal name, date of birth with "18+ confirmed", the state at time of visit with "Async permitted", and the government ID status.

#### AC-EPIC-CASE-US-011.2 — Text Message Consent
1. The SMS notification consent shows whether the patient agreed to texts; a patient who did not agree is shown as "Not consented".
2. No SMS is sent to a patient whose SMS consent is not given.
3. [Needs Clarification — Consent Before Prescribing: the final consent list is pending the client's legal forms (MOM 2026-10-29 A6, carried as 2026-11-02 A20); the design shows HIPAA, Telemedicine and SMS notification consent]
4. [Needs Clarification — Consent Before Prescribing: whether approval is blocked when a required consent is missing; no source states it]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Consent checkboxes with links, captured before payment | MOM 2026-10-29 §8 [00:20:00], O11; consent block design only (/physician/cases "Identity & consents"); Patient Portal AC EPIC-FUL-US-005.4, EPIC-PORTAL-US-009 |
| .2 | Text consent question; `sms_consent` default FALSE | MOM 2026-10-29 §10 [00:30:00]; EMR Dev Spec §2 PATIENTS (digest L27) |
| .2 | Legal forms pending; approval gate | MOM 2026-10-29 A6; MOM 2026-11-02 A20; no source for gating |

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
**AC status:** Approved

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
3. [Needs Clarification — Recurrence-Limit Visits: the design lists a recurrence-limit visit under Declined with a red flag; the Requirements Summary says a recurrence limit redirects to in-person care with a referral. Confirm which tab]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red flag auto-declines; visit stays visible; Referred list | MOM 2026-11-02 §9 [00:25:00] KD 13; transcript 2026-11-02 L157; Questions Sheet R33; "Screened at intake" design only (/physician "Referral issued") |
| .2 | Referral immediately after submit; no ID / payment / charge | Questions Sheet R33 ("displayed immediately after the submission"; "should not be charged"); MOM 2026-10-26 §5 [00:15:00] KD 7; Patient Portal AC EPIC-REF-US-003.1 |
| .3 | Answers, red flags, disposition retained; hidden from patient | Questions Sheet R33 ("retain the original questionnaire responses…"); MOM 2026-10-26 §4 [00:10:00–00:15:00] KD 5, 6, 27; case detail design only (/physician/cases/EH-Q-1034) |
| .4 | Override pending | MOM 2026-11-02 §9 [00:25:00], O2, A13; design capture 2026-11-03 /physician/cases/EH-Q-1034 "Reopen requested" (UI) |
| .4 | Recurrence limit → referral | Requirements Summary §4 "Recurrence limits" L252; design capture 2026-11-03 /physician "Declined" (UI) |

## Story: EPIC-DEC-US-005 — Auto-generated referral document [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-006 — Edit referral before release [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-007 — Referral delivery [Removed]
AC not written — sheet cell left blank. Covered by EPIC-DEC-US-012 (merged).

## Story: EPIC-DEC-US-008 — Referral history
**Summary:** As a Provider, I should be able to see every referral issued to a patient, so that I have a record of care routed outside Ecura.
**AC status:** Approved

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

---

# Section: Visit Actions

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — case review decision panel (`/physician/cases/<id>`): acknowledgment, Approve & Prescribe, Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag, Reject Visit, Approve & Issue Note; Chart Note tab; post-decision states (payment failed, clarification expiry, reopen request).
- **Workflow:** Provider opens a case from the Visit queue → reviews Intake Form, Visit History, Photos, Chart Note → ticks the acknowledgment → chooses one decision → confirms → system runs the outcome (charge, prescription, chart lock, patient notice) → back to queue or Next case. Tabs the case can land in: Pending review, Awaiting clarification, Referral issued, Declined, Completed (MOM 2026-10-29 §13).
- **Roles:** Super Admin (Erica) and Physician (another clinician with "the same" clinical access, questionnaire and messaging) take decisions. Staff "probably shouldn't have access to… questioners" — not confirmed (MOM 2026-11-02 §13). Detailed permissions pending Erica's write-up (A9). The sheet's "Provider" means the clinician user.
- **Confirmed business rules:**
  - One physician reviews every case; no unattended approval; "pre-cleared" means pre-checked, never auto-released (Req Summary L41, L328).
  - Charge on approval only; $0 on decline, referral, red-flag decline or clarification expiry (Req Summary L47; Questions Sheet R5, R24). Prices: acute $39.99 (Req Summary §1); refill price open — $49.99 (Req Summary L67) vs $39.99 (Dev Spec, design).
  - Card is charged at approval; the prescription is sent only after the payment succeeds; if the payment fails nothing is sent (MOM 2026-10-29 §14; MOM 2026-11-02 §4).
  - Rejection: reason recorded in chart, no charge, logged, visit moves to the Rejected (now Declined) list, patient told specifically in the portal (MOM 2026-10-26 §16).
  - Clarification: 72 h from the request; reminders at 24 h and 48 h; then "Closed – No Patient Response", no prescription (Questions Sheet R24, R25).
  - A red flag automatically declines the visit; the visit stays visible to the provider (MOM 2026-11-02 §9).
  - SMS never carries PHI — status + portal URL only (EMR Dev Spec §3.4).
- **Conflicts:**
  - Red-flag handling: Req Summary L110 (case lands in queue pre-marked, physician confirms the pre-filled rejection) vs MOM 2026-10-26 §4 (referral at submit) vs MOM 2026-11-02 §9 (system auto-declines). Latest call wins: auto-decline; digests conflict #2 still listed as open in project-context.
  - Approve sequence: EMR Dev Spec §3.3 lists e-Rx before the charge; the calls (higher) put the charge first. Design follows the calls.
  - Acknowledgment wording: Dev Spec "exact wording required" includes "pregnancy status"; design and client prototype omit it.
  - Red-flag override: built in the design but only "to be considered" by the client (MOM 2026-11-02 O2, A13).
- **Dependencies / downstream:** payments (EPIC-PAY-US-010 patient recovery, refunds), e-prescribing (EPIC-ERX-US-002 edit), notifications (EPIC-NOTIF-US-002, New Auto-Response Templates B2–B7), patient referral page (EPIC-REF-US-002, EPIC-REF-US-004), patient clarification (EPIC-CLAR-US-001), work note intake (EPIC-INTAKE-US-009, -011, -018), audit log, user roles (EPIC-USR-US-003).
- **Gaps:**
  - EPIC-DEC-US-016 (AVS PDF) is Removed in the sheet, but the design still shows "After-visit summary generated" on approval and the dev-feedback check (2026-11-04 evidence §C) found the Req Summary L247 requires it. Not covered below.
  - Per-decision electronic signature (Draw / Type) appears in the design for note approvals only; no story covers signing the prescription approval itself (design audit gap C-7).

## Story: EPIC-DEC-US-009 — Approve and send
**Summary:** As a Provider, I should be able to approve a visit and send its prescription in one action, so that straightforward cases close quickly.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-009.1 — Approve Confirmation
1. Approve & Prescribe is enabled only after the acknowledgment is ticked (EPIC-DEC-US-013).
2. Selecting Approve & Prescribe opens a Confirm & approve dialog showing the prescription(s), the pharmacy and the amount that will be charged.
3. The Provider can cancel the dialog without any charge, prescription or status change.
4. One confirmation (Approve & transmit prescription) runs the whole approval; the Provider does not re-enter the prescription.

#### AC-EPIC-DEC-US-009.2 — Charge First, Then Transmit
1. On confirmation the patient's card on file is charged first.
2. Only when the charge succeeds is the e-prescription sent to the patient's selected pharmacy.
3. If the charge fails, no prescription is sent (EPIC-PAY-US-014).
4. The amount charged is the configured visit price for the visit type; an acute visit is charged $39.99.
5. [Needs Clarification — refill visit price: $39.99 (Dev Spec; design charges $39.99 on a refill case, Lisinopril) vs $49.99 (Requirements Summary L67); confirm the refill price, and the add-on note amount (see EPIC-DEC-US-019)]

#### AC-EPIC-DEC-US-009.3 — Outcome of Approval
1. After a successful charge and transmission the visit moves to Completed and shows the prescription status (sent, received by pharmacy).
2. The chart note is saved, signed and locked ("Signed and locked · addenda only") (EPIC-DEC-US-014).
3. A visit receipt is issued to the patient.
4. The patient is notified that the prescription was sent; the SMS reads "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal" and contains no condition, medication or clinical detail.
5. The patient's portal shows the final prescribed medication, dosage, instructions and relevant precautions.
6. After approval the Provider can go back to the queue or open the next case.

#### AC-EPIC-DEC-US-009.4 — Approval Guards
1. A visit that carries a red flag cannot be approved without the override confirmation (EPIC-DEC-US-021).
2. [Needs Clarification — whether Staff users can see or use Approve & Prescribe; detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Decision buttons gated by acknowledgment; confirm dialog | Req Summary L328; EMR Dev Spec §3.2 (digest L71–72); design capture 2026-11-03 case-actions "Confirm & approve" (UI) |
| .1 | Prescription not re-typed by the provider | MOM 2025-08-28 §6 [00:09:01] |
| .2 | Charge at approval; Rx only after successful payment | MOM 2026-10-29 §14 [01:05:00], transcript 2026-10-29 L637; MOM 2026-11-02 §4 [00:10:00–00:15:00], transcript 2026-11-02 L100–107; Dev Spec §3.3 order (e-Rx first) overridden |
| .2 | $39.99 acute; refill price open ($49.99 vs $39.99) | Req Summary §1 (Pricing), L67; project-context Critical Rules; design $39.99 on refill (UI) |
| .3 | Receipt, chart note save, status, SMS text | EMR Dev Spec §3.3, §3.4 (digest L75, L82); prototypes digest ecura-physician-dashboard Approve steps; design "Sending prescription" sequence (UI) |
| .3 | Patient told final medication, dosage, instructions, precautions | Questions Sheet R30 |
| .3 | Back to queue / next visit | MOM 2026-10-29 §13 [00:45:00–01:00:00] |
| .4 | Red-flag override confirm | Design capture 2026-11-03 EH-Q-1001 "Approve despite the red flag?" (design only); MOM 2026-11-02 O2 |
| .4 | Roles | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9, O9 |

## Story: EPIC-DEC-US-010 — Make changes and then approve [Removed]
AC not written — sheet cell left blank. Merged into EPIC-ERX-US-002.

## Story: EPIC-PAY-US-014 — Handle a declined card at approval
**Summary:** As a Provider, I should be able to see clearly when a patient's card is declined at approval, with no prescription sent and the visit left open to me, so that I can let the patient fix their payment without losing the review I have already done.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-014.1 — Declined Charge Stops the Prescription
1. When the charge at approval is declined, no e-prescription is sent to the pharmacy and none is shown to the patient as sent.
2. The approval result tells the Provider that the payment failed and the prescription was not sent.
3. The patient receives an alert that the prescription was not sent because the payment failed and asking them to update the payment method (EPIC-PAY-US-010).

#### AC-EPIC-PAY-US-014.2 — Visit Stays Open With the Review Kept
1. The visit is not closed; it stays available to the Provider with the review already done (intake, chart note, selected prescription and pharmacy).
2. The case shows a clear payment-failed state (design: "Payment failed · Waiting for approval").
3. The failed charge is recorded in the audit log under Billing & refunds.
4. [Needs Clarification — which queue tab holds the visit while payment is pending (the design lists it under Completed), and how long it stays open before it closes]

#### AC-EPIC-PAY-US-014.3 — Recover and Send
1. When the patient adds a new card in the portal, the Provider is shown that card details were updated and can run the payment from the provider portal.
2. When the patient changes the payment method and pays from the patient portal, the Provider is notified and then proceeds with the prescription.
3. Once the payment succeeds, the prescription is sent and the visit completes as in EPIC-DEC-US-009.
4. [Needs Clarification — whether the failed charge is retried automatically, and whether the acknowledgment must be ticked again before the payment is re-run]
5. [Needs Clarification — the design has a "Card details updated" queue badge but no control on the case to charge the updated card]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | No Rx on failed payment; patient alert | MOM 2026-11-02 §4 [00:10:00–00:15:00], KD 7; transcript 2026-11-02 L104–107; MOM 2026-10-29 §14 [01:05:00] |
| .2 | Visit left open; payment-failed state; audit entry | Story text; design capture 2026-11-03 /physician Completed tab "Payment failed · Waiting for approval", audit log "Payment failed · Billing & refunds" (design only) |
| .3 | Two recovery paths | MOM 2026-11-02 §4 [00:15:00], KD 8; transcript 2026-11-02 L108–110; design "Card details updated" badge (UI); design audit 05-matrix-provider (no charge control) |

## Story: EPIC-DEC-US-011 — Reject a visit
**Summary:** As a Provider, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-011.1 — Select Rejection Reasons
1. Reject Visit opens "Select rejection reason(s)" with multi-select reasons: Drug interaction identified, Contraindication to requested Rx, Requires in-person evaluation, Poor photo quality, Incomplete or inconsistent intake, Red flag symptoms present, Suspected misuse or diversion, Outside scope of async care, Pregnancy — Rx not safe, State licensing issue.
2. The Provider can select one or more reasons.
3. An "Internal chart note (not visible to patient)" field is available.
4. [Needs Clarification — whether at least one reason is mandatory (the client prototype allows none and records "No reason specified")]

#### AC-EPIC-DEC-US-011.2 — Pre-filled Patient Message
1. The patient message is pre-filled from the Rejection Response Library for the visit's condition and the selected reason.
2. The Provider can edit the message before releasing it.
3. [Needs Clarification — the 2026-11-03 design has no editable message in the Reject dialog; confirm where the Provider sees and edits it]
4. [Needs Clarification — the library reasons are per condition (e.g. "Duplicate therapy", "Drug-drug interaction — no substitution") and differ from the 10 generic reasons; confirm how a generic reason maps to a library message, and what is used when several reasons are selected]
5. [Needs Clarification — every library message ends "you may reply to this message", which conflicts with structured-only messaging (Rejection Response Library digest obs. 1)]

#### AC-EPIC-DEC-US-011.3 — Outcome of Rejection
1. Confirm rejection — no charge to patient closes the review; the patient is not charged.
2. The visit moves to the Declined tab and shows the reasons, "Message released to the patient" and "No charge was made".
3. The rejection and its reason(s) are recorded in the chart and the audit log; the chart is signed and locked.
4. The patient's portal states that the visit was reviewed and not approved, with the released message and the referral page (EPIC-REF-US-002).
5. Notifications carry no reason or clinical detail; the SMS directs the patient to the portal.
6. [Needs Clarification — rejection SMS wording (MOM 2026-10-26 O4): Dev Spec "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." vs a generic "log in for details" text]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 10 multi-select reasons; internal chart note | Prototypes digest ecura-physician-dashboard Reject (L541–552); design capture 2026-11-03 case-actions EH-Q-1001 Reject Visit (UI); EMR Dev Spec §3.3 "preset grid" |
| .2 | Pre-filled, editable library message | Req Summary L153, L312; Rejection Response Library digest "How to use"; design gap (08-duplicates EPIC-DEC-US-011 NCL) |
| .3 | Reason in chart, no charge, logged, Rejected/Declined list, specific portal message | MOM 2026-10-26 §16 [01:35:00], KD 20; MOM 2026-10-29 §13 (Declined tab); EMR Dev Spec §3.3–3.4; New Auto-Response Templates B4 p5 (via coverage audit REQ-MSG-205); design "Not approved — rejection released" (UI) |
| .3 | SMS wording open | MOM 2026-10-26 O4; project-context Critical Rules |

## Story: EPIC-DEC-US-012 — Refer to in-person care
**Summary:** As a Provider, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, so that the patient gets the right next step securely.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-012.1 — Choose the Level of Care
1. Refer — In-Person opens "Refer for in-person care" with a required choice of recommended level of care.
2. The dialog shows the patient charge as "$0.00 — no charge" and the resulting status "Referred — closed".
3. [Needs Clarification — allowed levels: Questions Sheet R33 gives Urgent Care and Emergency; the design offers Urgent Care / Emergency / Emergency — call 911 / OB/GYN; the Req Summary lists urgent care, emergency department, primary care or specialist]

#### AC-EPIC-DEC-US-012.2 — Pre-filled Message and Note
1. The patient message is pre-filled for the chosen level of care and can be edited by the Provider.
2. The Provider can add an optional clarifying note that the patient sees on the portal referral page.
3. The message and page never name the answer, red flag or exclusion criteria that led to the referral.
4. [Needs Clarification — the design has no pre-filled or editable message in the Refer dialog; confirm the source text (New Auto-Response Templates B5 or the standard In-Person Care Recommendation)]

#### AC-EPIC-DEC-US-012.3 — Outcome of Referral
1. On confirmation no prescription is issued and the patient is not charged.
2. The visit moves to the Referral issued tab with the level of care; the chart is signed and locked.
3. The patient sees the referral page in the portal, stating no charge was made (EPIC-REF-US-002).
4. The patient gets an SMS reading "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details." and an email notification; neither carries clinical detail.
5. [Needs Clarification — the referral email text; and whether the physician referral also produces the downloadable In-Person Care Recommendation PDF (EPIC-REF-US-004)]

#### AC-EPIC-DEC-US-012.4 — Scope
1. This action applies to physician decisions during review only; referrals at hard stops and red flags at submit are handled by the intake (EPIC-ELIG-US-001, EPIC-REF-US-003), so stopped patients do not complete a visit.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Level of care; $0; Referred — closed | Questions Sheet R33 (Urgent Care / Emergency); Req Summary L150; design capture 2026-11-03 "Refer for in-person care" dialog (UI); prototypes digest Refer card (L994) |
| .2 | Physician's own note on the same portal page; no trigger disclosure | Req Summary L156; Questions Sheet R33; MOM 2026-10-26 §4 [00:10:00]; design gap (08-duplicates EPIC-DEC-US-012 NCL) |
| .3 | No Rx, no charge, portal message, SMS text, email | EMR Dev Spec §3.3, §3.4 (digest L79, L85); 2026-11-04 dev-feedback evidence §M (transcript 2026-10-29 L17–25 "both"); New Auto-Response Templates B5 p5–6 (via coverage audit REQ-MSG-206) |
| .4 | Client comment met by intake hard stops | Sheet comment row 43; story notes (work-school-notes user-stories.md row EPIC-DEC-US-012) |

## Story: EPIC-DEC-US-013 — Personally reviewed the case before final approval
**Summary:** As a Provider, I should be able to complete the acknowledgment checklist before I can record any decision, so that every decision follows my own review of the case.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-013.1 — Acknowledgment Gate
1. The case shows a "Physician Chart Review Acknowledgment" checkbox above the decision buttons.
2. Until it is ticked, every decision button is disabled: Approve & Prescribe (or Approve & Issue Note), Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag, Reject Visit.
3. Ticking it enables the decision buttons; unticking disables them again.
4. [Needs Clarification — the requirement says "checklist"; the design and prototype use one checkbox. Confirm one statement or several items]

#### AC-EPIC-DEC-US-013.2 — Wording
1. The checkbox text reads: "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment."
2. [Needs Clarification — the Dev Spec requires this exact wording including "pregnancy status"; the design and client prototype omit "pregnancy status". Confirm the final text]

#### AC-EPIC-DEC-US-013.3 — Reset and Logging
1. The acknowledgment resets when the Provider opens another case.
2. Ticking is logged as `visit.acknowledged` and a reset as `visit.acknowledgment_reset`.
3. Where a case is pre-cleared, the system may pre-check items from structured intake data, but the Provider still ticks the acknowledgment before any decision.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Decisions gated behind acknowledgment | Req Summary L328; EMR Dev Spec §3.2 (digest L71–72, "five" buttons); design capture 2026-11-03 /physician/cases/EH-Q-1016 (six buttons disabled, UI) |
| .2 | Exact wording | EMR Dev Spec §3.2 (digest L71); prototypes digest ecura-physician-dashboard L116–127 and design inventory L1017 (no "pregnancy status") |
| .3 | Reset on new visit; audit events; pre-check never unattended | Prototypes digest `resetAck` L909–923; EMR Dev Spec §3.2 (digest L73); Req Summary L41, L328 |

## Story: EPIC-DEC-US-014 — Complete the chart note
**Summary:** As a Provider, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-014.1 — Drafted Chart Note
1. The Chart Note tab shows a note auto-populated from the intake answers: date, visit type (Asynchronous telemedicine), platform (Ecura Health), patient age, sex and state, chief complaint as "Patient-reported <condition>", and history of present illness from the answers.
2. The note has editable fields for clinical assessment, decision-making rationale and treatment plan.
3. The Provider can edit the note (Edit note) and save it (Save to chart → "Chart note saved") before deciding.
4. The condition is labelled "Patient-reported", never "Diagnosis".

#### AC-EPIC-DEC-US-014.2 — Red-Flag Internal Note
1. For each red-flag answer, the pre-written clinical note from the CIF is added to "Internal Physician Notes" to document why the patient was not eligible.
2. Internal notes are not visible to the patient.
3. [Needs Clarification — the CIF Library classifies very few answers as red flags and the data model has no field for these notes (CIF digest obs. 1; Dev Spec digest L43); confirm the list of red-flag notes per condition]

#### AC-EPIC-DEC-US-014.3 — Decision Recorded and Note Signed
1. When the Provider records a decision (approve, reject, refer), the decision is added to the note and the note is signed.
2. A signed note shows "Signed and locked · addenda only" with the date and time and can no longer be edited (changes go through EPIC-DEC-US-017).
3. [Needs Clarification — how the note is signed: stored signature image (EPIC-USR-US-001) or a per-decision Draw / Type signature (design shows it only for note approvals)]
4. [Needs Clarification — whether a clarification request or an escalation saves the note without locking it]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Auto-populated note; editable assessment, rationale, plan | Req Summary L331; EMR Dev Spec §3.2 "auto SOAP note" (digest L70); MOM 2026-10-29 §13 [00:50:00]; design capture 2026-11-03 Chart Note tab (UI) |
| .1 | "Patient-reported condition", never "Diagnosis" | Req Summary L290–293; project-context Critical Rules |
| .2 | CIF pre-written note into "Internal Physician Notes" | CIF Library Legend p3 (cif-library digest L124) |
| .3 | Signed and locked at decision | Story text; design capture 2026-11-03 "Signed and locked · addenda only" (UI); Req Summary L41 (signature on each case) |

## Story: EPIC-DEC-US-015 — Digitally sign visit documentation [Removed]
AC not written — sheet cell left blank. Merged into EPIC-DEC-US-014.

## Story: EPIC-DEC-US-016 — Summary [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-DEC-US-017 — Note
**Summary:** As a Provider, I should be able to add to a signed chart note as a free text
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-017.1 — Add an Addendum
1. A signed and locked chart note offers an option to add an addendum.
2. The addendum is free text entered by the Provider.
3. Saving adds the addendum to the chart below the original note; the original signed note is unchanged.
4. [Needs Clarification — Addendum Record: whether each addendum shows its author and time, whether addenda are signed, whether they can be edited or deleted once saved, any length limit, and whether they appear in the audit log; no source states these]
5. [Needs Clarification — Addendum Record: whether Staff can add addenda; detailed permissions pending (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Free-text addendum to a signed note | Original sheet Provider Portal row 43; design capture 2026-11-03 "Signed and locked · addenda only" (label only, no addendum UI — 08-duplicates) |
| .1 | Addendum fields not defined | No source; MOM 2026-11-02 A9 |

## Story: EPIC-DEC-US-019 — Issue a work or school note
**Summary:** As a Provider, I should be able to review a work or school note request and issue a signed, locked PDF note built from the standard Ecura note template to the patient's portal, so that the patient has valid documentation.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-019.1 — Review the Request
1. A standalone note visit shows Approve & Issue Note in place of Approve & Prescribe.
2. The Provider sees a note preview with the note type (work or school), employer or school and ATTN when given, the absence dates, and for a Clinical note the condition, symptoms and symptom status.
3. When a note was added to an acute visit, the Approve & Prescribe confirmation shows the note preview with the prescription.
4. [Needs Clarification — the provider note flow has not been shown to the client (MOM 2026-11-02 A2); confirm whether the Provider can change the dates or content before issuing]

#### AC-EPIC-DEC-US-019.2 — Sign and Issue
1. Issuing requires the Provider's signature; approve stays disabled until the note is signed.
2. On approval the card is charged, the chart note is signed, the note PDF is issued and the patient is notified.
3. A standalone note visit is charged $39.99.
4. [Needs Clarification — the add-on note price is not set (design +$15.00 / $54.99 total are examples; MOM 2026-11-02 O6, A21), and whether the add-on is charged when the prescription is approved but the note is not]

#### AC-EPIC-DEC-US-019.3 — Note Content
1. The PDF follows the standard Ecura note template: title "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "— SCHOOL ABSENCE", Note ID, Issued date (the approval date), patient full legal name and date of birth, submission date and absence dates.
2. A General note omits Condition, Symptoms and Symptom Status; a Clinical note shows them.
3. The note shows the fixed Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" text, the physician signature image, name, NPI and the licence for the patient's state.
4. Employer/School and ATTN rows are hidden when blank.

#### AC-EPIC-DEC-US-019.4 — Delivery and Lock
1. The issued note is placed on the visit in the patient's portal as a downloadable PDF (EPIC-INTAKE-US-018).
2. The issued note is locked and cannot be edited.
3. Notifications say only that the note is ready and to log in.
4. [Needs Clarification — whether an issued note can be corrected or reissued]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Approve & Issue Note; note preview; add-on preview | Design capture 2026-11-03 /physician/cases EH-Q-1038 and 05-matrix-provider "Approve with note add-on" (design only); MOM 2026-11-02 §6 [00:15:00–00:30:00], A2 |
| .2 | Signature before approval; charge → chart signed → PDF → notify; $39.99 | Deviation sheet (coverage audit REQ-BA-286); design "Issuing note" sequence (UI); MOM 2026-10-29 §11 [00:35:00], O6; MOM 2026-11-02 O6, A21 |
| .3 | Template fields, General vs Clinical | Ecura-Work-School-Note-Template-Fields.pdf and sample notes (as cited in AC-EPIC-INTAKE-US-018.2); story notes EPIC-DEC-US-019 ("For AC: template fields") |
| .4 | PDF in portal; locked | Story text; prototypes digest ecura-work-note.html "Pricing / delivery"; AC-EPIC-INTAKE-US-018 |

## Story: EPIC-DEC-US-022 — Decline a note request
**Summary:** As a Provider, I should be able to decline a work or school note request with a reason and an editable message, so that the patient is told the note was not issued and is not charged.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-022.1 — Decline the Request
1. On a work or school note request the Provider can decline the request instead of issuing the note.
2. Declining requires a reason.
3. The patient message is pre-filled and can be edited before it is released.
4. [Needs Clarification — the decline reasons and message text: the Rejection Response Library has no Work Note section and no prototype or design shows a note-decline screen]

#### AC-EPIC-DEC-US-022.2 — Outcome
1. No note is issued and nothing is placed in the patient's portal as a note.
2. A standalone note visit that is declined is not charged.
3. The patient is told in the portal that the note was not issued; notifications carry no health details.
4. [Needs Clarification — for a note added to an acute visit, whether the Provider can decline the note while approving the prescription, and whether the add-on charge is then dropped]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Physician approves or declines the note request | Deviation sheet (coverage audit REQ-BA-286); transcript 04-04-sep [00:02:52–00:03:03] (approve / decline, via coverage audit REQ-CALLS-A-148); no library section (coverage audit REQ-REJ-025) |
| .2 | No charge unless approved | Questions Sheet R5; Req Summary L47; MOM 2026-11-02 A2 (provider flow not shown) |

## Story: EPIC-CLAR-US-002 — Automatic close after 72 hours
**Summary:** As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient has not answered my clarification request within 72 hours of it being sent, after reminders at 24 and 48 hours, so that no prescription is issued and the patient is not charged.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CLAR-US-002.1 — Timer
1. The 72-hour timer starts when the clarification request is sent.
2. After sending, the case shows "Clarification requested" and "Expires in about 72 hours. No charge if it expires."
3. The Awaiting clarification tab shows the time left and when the question was sent for each visit.
4. A patient reply before 72 hours stops the timer and returns the visit to the Provider with a "Clarification received" badge.

#### AC-EPIC-CLAR-US-002.2 — Reminders
1. If there is no reply, the patient gets a reminder 24 hours after the request and a final reminder at 48 hours, stating the visit will close after 72 hours.
2. Reminders carry no clinical detail and direct the patient to the portal.

#### AC-EPIC-CLAR-US-002.3 — Automatic Close
1. With no reply at 72 hours, the system closes the visit as "Closed – No Patient Response" without Provider action.
2. No prescription is issued and the patient is not charged.
3. The patient receives the visit-expired message (New Auto-Response Templates B7) with a link to start a new visit.
4. The closed visit leaves the Awaiting clarification tab and keeps its outcome "Closed – No Patient Response" in the visit record.
5. [Needs Clarification — which queue tab shows closed visits (the design lists the outcome on the Dashboard only); and whether a reply arriving after closure is blocked or starts a new visit]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Timer from request; expiry text; time-left column; badge | Questions Sheet R24; EMR Dev Spec §3.3 (digest L78, `expires_at` L42); MOM 2026-11-02 §2, §7 [00:05:00, 00:15:00]; design capture 2026-11-03 Awaiting clarification tab and case-actions "Expires in about 72 hours" (UI) |
| .2 | Reminders 24 h and 48 h | Questions Sheet R25; New Auto-Response Templates B6 p6 (via coverage audit REQ-MSG-207) |
| .3 | Closed – No Patient Response, no Rx, $0, B7 | Questions Sheet R24; Req Summary L47; New Auto-Response Templates B7 p6–7 (via coverage audit REQ-MSG-208); AC-EPIC-CLAR-US-001.3; design Dashboard outcome (UI) |

## Story: EPIC-DEC-US-021 — Override a red flag after review
**Summary:** As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, confirming the override and having it recorded in the audit log, so that patients are not wrongly turned away.
**AC status:** Approved (published) — client decision still pending (MOM 2026-11-02 O2, A13)

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-021.1 — Reopen Request
1. A red-flag visit that the system declined stays visible to the Provider with the reason it was declined.
2. When the patient messages that they made a genuine mistake, the case shows the reopen request with the patient's message and two actions: Reopen visit and Decline.
3. [Needs Clarification — no source states whether the Provider must review red-flag visits that have no reopen request; confirm]
4. [Needs Clarification — the client has not confirmed the override ("very limited option… to be considered"); confirm it is in scope, which red flags may be overridden, and that the patient message is the only route]

#### AC-EPIC-DEC-US-021.2 — Decline the Reopen
1. Decline opens "Decline reopen request" with a required message to the patient.
2. Declining keeps the original decision; the patient is not charged.

#### AC-EPIC-DEC-US-021.3 — Override and Approve
1. Reopen visit returns the case to review with the decision panel behind the acknowledgment (EPIC-DEC-US-013).
2. Approving a red-flag case first shows "Approve despite the red flag?" naming the flagged rule, with Keep reviewing and Override and continue.
3. Keep reviewing returns to the case without any change.
4. Override and continue proceeds with the normal approval (EPIC-DEC-US-009).
5. The override is recorded in the audit log.
6. [Needs Clarification — whether Staff can see reopen requests; whether the Physician role may override or only the Super Admin (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red flag auto-declines; visit stays visible; genuine-mistake message route; review of red-flag visits without a reopen request open (no source) | MOM 2026-11-02 §9 [00:25:00], KD 13, Feature row 4, O2, A13; transcript 2026-11-02 L155–162 |
| .2 | Decline reopen with required message | Design capture 2026-11-03 inventory "Decline reopen request ¦ Message to patient *" (design only) |
| .3 | Override confirm; audit log | Design capture 2026-11-03 case-actions EH-Q-1001 "Approve despite the red flag?" (design only); design audit 07-missing-stories C-6; Req Summary L122 (physician can override a red flag) |

---

# Section: Clinical Decision Support

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — safety signals during case review and prescribing: drug interaction, allergy and contraindication graying, dosing, refill clinical flags, repeat-prescription limit, patient-reported labs.
- **Workflow:** patient intake captures allergies, current medications, pregnancy/breastfeeding, readings and labs → rules run against the CIF mappings → the case shows chips, flags and grayed options → Provider reviews, uses Edit Rx alternatives, approves, clarifies, refers or rejects.
- **Roles:** Super Admin and Physician (clinical review). Staff "probably shouldn't have access to… questioners" — not confirmed (MOM 2026-11-02 §13); detailed permissions pending (A9).
- **Confirmed business rules:**
  - Allergy- and pregnancy/lactation-ruled-out medications are grayed out and unselectable, stay visible with a short reason; where every option is unsafe the finding is a hard stop instead; mappings live in the CIF Library and are configurable (Req Summary L133–141).
  - The medication list and dose per condition come from Erica's CIF list only, not the ScriptSure catalogue; pregnancy gray-out list to be added by Erica (MOM 2026-11-02 §12, A6). Pregnancy flags are being relaxed for some conditions (MOM 2026-10-26 §13).
  - Intake shows drug allergy flags and "All potential contraindications are surfaced with colored pills" (EMR Dev Spec §3.2).
  - Refill system flags are "informational, not blocking"; the physician can override (EMR Dev Spec §4.2). Lab age limit 365 days for BMP, LIPID_PANEL, TSH (§4.4).
  - Bridge refills up to two times a year; acute conditions have no refill (MOM 2026-10-29 §9).
  - Resolved constraints must read as resolved in the Physician Brief (Req Summary L296).
- **Conflicts:**
  - Refill flags: Dev Spec "informational, not blocking" vs MOM 2026-10-26 §6 (last fill too long ago, very high BP, chest pain are red flags with a referral at the end) and MOM 2026-11-02 §9 (red flag auto-declines). BP thresholds: Dev Spec >150/>95 amber, >180/>110 red vs call example 200/150.
  - Provider-side graying: the client prototype Edit Rx only labels contraindicated alternatives ("Sulfa allergy", "PCN allergy") and does not block them.
  - Duplicate therapy: the sheet story limits prescriptions to twice a year "for a similar condition"; the calls set the twice-a-year limit for bridge refills only, and acute patients "could come back as many times as they want" (MOM 2026-10-26 §7, O2; resolved for refills by MOM 2026-10-29 §9).
- **Dependencies / downstream:** CIF Library mappings (EPIC-CFG rules), Edit Rx (EPIC-ERX-US-002), medication selection on the patient side (EPIC-MED-US-002, EPIC-MED-US-005), refill intake (EPIC-INTAKE-US-008, -015), refill limit (EPIC-RET-US-001), red-flag handling (EPIC-DEC-US-011, -021).
- **Gaps:**
  - No source names an automated drug-interaction checking service or data source.
  - The design shows no interaction, dose or duplicate-Rx alert (design audit: BLK — not observable in a static prototype).

## Story: EPIC-CDS-US-001 — Potential drug interactions
**Summary:** As a Provider, I should be able to see an alert when a medication I am prescribing interacts with the patient's current medications, so that I avoid harmful combinations.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-001.1 — Current Medications Visible
1. The case shows the patient's reported current medications next to the medication being prescribed.
2. Where the CIF has a physician note for current medications (e.g. "Review medication list for interactions…"), that note is shown with the answer.

#### AC-EPIC-CDS-US-001.2 — Interaction Alert
1. When the medication being prescribed, or an Edit Rx alternative, interacts with a reported current medication, an alert is shown before the Provider approves.
2. The Provider can reject the visit with the reason "Drug interaction identified".
3. On a refill visit, a newly reported interaction-risk medication raises the NEW_INTERACTION_MED flag (amber) (EPIC-CDS-US-005).
4. [Needs Clarification — the source of interaction checking (a drug-interaction database, the e-prescribing vendor, or only the CIF rules) and which severities are shown; no source states it]
5. [Needs Clarification — whether a severe interaction blocks approval or only warns]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Current medications and CIF interaction notes shown | Prototypes digest L666, L670, L1295 (CIF physician notes); EMR Dev Spec §3.2 (digest L67) |
| .2 | Interaction alert; reject reason; refill flag | Original sheet Provider Portal row 45; prototypes digest Reject reasons L2091; EMR Dev Spec §4.2 NEW_INTERACTION_MED (digest L114); Rejection Response Library "Drug-drug interaction — no substitution" rows; design audit 05-matrix-provider "CDS alerts" BLK |

## Story: EPIC-CDS-US-002 — Medicine Greyed Out (allergy conflict)
**Summary:** As a Provider, I should be able to see a medicine greyed out when a medication conflicts with the patient's reported allergies, so that I do not prescribe an unsafe option.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-002.1 — Allergy Chips
1. The case header and Intake Form show the patient's reported drug allergies as chips (e.g. "Sulfa allergy").
2. An allergy already screened against the selected medication reads as resolved, not as an open warning; only an unresolved element (e.g. unknown reaction type) stays flagged.

#### AC-EPIC-CDS-US-002.2 — Grayed Medications
1. In the medication options the Provider can choose from (including Edit Rx alternatives), every medication contraindicated by a reported allergy is grayed out and cannot be selected.
2. A grayed medication stays visible with a short reason (e.g. "Sulfa allergy", "PCN allergy").
3. Allergy-to-medication mappings come from the CIF Library and are configurable, not hard-coded per form.
4. [Needs Clarification — the client prototype only labels contraindicated alternatives and lets the physician pick them; confirm whether the Provider can override a grayed option]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Allergy chips; resolved constraints read as resolved | EMR Dev Spec §3.2 (digest L67); Req Summary L296; design capture 2026-11-03 case header allergy chips (UI) |
| .2 | Gray out, unselectable, visible with reason; CIF-configurable | Req Summary L133, L139–141; prototypes digest Edit Rx alternatives (labelled, not blocked); MOM 2026-11-02 §1 (drug/allergy cards) |

## Story: EPIC-CDS-US-003 — Medicine Greyed Out (pregnancy or conflicting condition)
**Summary:** As a Provider, I should be able to see greyed out medicines in case of pregnancy or a conflicting condition, so that I do not prescribe an unsafe option.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-003.1 — Pregnancy and Breastfeeding
1. When the patient reports pregnancy or breastfeeding, every medication unsafe in pregnancy or lactation for that condition is grayed out and cannot be selected; safe options stay available.
2. A grayed medication stays visible with a short reason.
3. The case shows the patient's pregnancy answer with a contraindication pill where it applies.
4. [Needs Clarification — the pregnancy gray-out list per condition is pending from Erica (MOM 2026-11-02 A6), and some conditions are being relaxed (MOM 2026-10-26 §13)]

#### AC-EPIC-CDS-US-003.2 — Conflicting Conditions
1. When a reported condition or history contraindicates a medication, that medication is grayed out with a short reason and a contraindication pill is shown on the answer.
2. [Needs Clarification — which conditions contraindicate which medications; only the CIF Library can define this, and it must not be inferred across conditions]

#### AC-EPIC-CDS-US-003.3 — Source of Rules
1. The pregnancy, lactation and condition mappings come from the CIF Library and are configurable.
2. When every option for the condition is unsafe, the case does not reach the Provider: the finding is a hard stop at intake.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Pregnancy / lactation gray-out; safe options stay | Req Summary L136, L139–141; MOM 2026-11-02 §12 [00:35:00–00:45:00], A6; MOM 2026-10-26 §13 [01:10:00–01:15:00] |
| .2 | Contraindications surfaced with colored pills | EMR Dev Spec §3.2 (digest L67); prototypes digest "BACTRIM CONTRAINDICATED" pill; project-context Critical Rules ("Never infer a clinical rule") |
| .3 | CIF-configurable; all unsafe → hard stop | Req Summary L136, L141 |

## Story: EPIC-CDS-US-004 — Recommended dosing
**Summary:** As a Provider, I should be able to see the recommended dose for the patient's age when it applies, so that I prescribe the right amount.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-004.1 — Standard Dose Shown
1. The prescription in the case shows the medication with the dose listed for that condition in the CIF medication list.
2. The Provider does not type the dose; it is pre-filled from the list.
3. [Needs Clarification — Age-Specific Dose: sources say the dose is "the same for all the patients… a standard guideline" and weight-based options are separate medication choices; no source gives an age-based dose. All patients are 18+. Confirm whether any condition needs an age-specific dose, and the rule]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Standard dose from Erica's per-condition list | MOM 2025-08-28 §6 [00:09:09–00:09:22]; MOM 2026-11-02 §12 [00:40:00] (CIF list: medication and dose) |
| .1 | Age dosing not defined | Story notes EPIC-CDS-US-004 (DP 17); Req Summary §3 (age 18+) |

## Story: EPIC-CDS-US-005 — Refill clinical flags
**Summary:** As a Provider, I should be able to see refill-specific flags (elevated blood pressure, abnormal TSH, overdue labs, a last fill too long ago, and reported symptoms such as chest pain) on a refill case, so that I can judge whether a bridge prescription is safe.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-005.1 — Flags on a Refill Case
1. A refill case shows each triggered flag as a chip with its colour and label.
2. Blood pressure: BP_ELEVATED (amber) when either reading is above 150/95; BP_CRITICAL (red, "BP critical — review urgently") when above 180/110.
3. TSH: TSH_HIGH (red) when TSH is above 4.5; TSH_LOW (red) when below 0.3 mIU/L.
4. Labs: LAB_OVERDUE (amber, "Labs 12+ months old") when the lab is older than 365 days; LAB_MISSING (red) when no lab is given.
5. Symptoms and history: STATIN_MUSCLE_SX (red), STATIN_DARK_URINE (red, "Dark urine — refer in-person"), CARDIAC_EVENT (red, cardiac event in 12 months), PREGNANCY_DISCLOSED (amber), NEW_INTERACTION_MED (amber).
6. All triggered flags are shown; none is hidden behind another.

#### AC-EPIC-CDS-US-005.2 — Last Fill
1. A refill case shows the last-prescribed date from the patient's proof of current use.
2. [Needs Clarification — how long is "a last fill too long ago": the 26-Oct call gives about 6 months (no restart) and "e.g. a year" (red flag); no number is confirmed]
3. [Needs Clarification — Flag Behaviour: the Dev Spec makes these flags informational and overridable by the physician; the 26-Oct call makes very high BP, a last fill too long ago and chest pain or shortness of breath red flags with a referral at submit, and red flags now auto-decline (MOM 2026-11-02 §9). Confirm which refill flags reach the Provider and which decline the visit]
4. [Needs Clarification — Flag Behaviour: the call example 200/150 differs from the Dev Spec thresholds 150/95 and 180/110]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Flag codes, triggers, chips | EMR Dev Spec §4.2 (digest L100–116), §4.4 (L122–123); multiple flags all shown — Req Summary L318 |
| .2 | Last fill / proof of current use | MOM 2026-10-26 §6 [00:20:00]; dev-feedback review.md question (EPIC-CDS-US-005) |
| .2 | Informational vs red flag; thresholds | EMR Dev Spec §4.2 vs MOM 2026-10-26 §6 [00:20:00] and MOM 2026-11-02 §9 [00:25:00]; AC-EPIC-INTAKE-US-015.2 |

## Story: EPIC-CDS-US-006 — Duplicate therapy
**Summary:** As a Provider, I can issue prescription only twice in a year for a similar condition
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-006.1 — Prior Ecura Prescriptions Visible
1. The case shows the patient's Ecura prescriptions for the same condition, with dates, in Visit History ("Medications prescribed via Ecura").
2. The case shows how many bridge refills for that condition were approved in the last 12 months.

#### AC-EPIC-CDS-US-006.2 — Twice-a-Year Limit
1. For a bridge refill condition (hypertension, hyperlipidemia, hypothyroidism), at most two refills for the same condition are issued in a year; a third is not issued.
2. [Needs Clarification — whether the limit is enforced by the system before the visit (EPIC-RET-US-001), blocked at approval, or left to the Provider (New Auto-Response Templates C3 is physician-triggered)]
3. [Needs Clarification — the calls set the twice-a-year limit for bridge refills only; acute patients "could come back as many times as they want". Confirm whether the limit also applies to acute conditions, and what "similar condition" means]
4. [Needs Clarification — rolling 12 months or calendar year; whether only approved prescriptions count (see EPIC-RET-US-001)]

#### AC-EPIC-CDS-US-006.3 — Duplicate Therapy Alert
1. When the patient has a recent Ecura prescription for the same condition, the case shows a duplicate-therapy alert, and the Provider can reject with the library's "Duplicate therapy" message for that condition.
2. [Needs Clarification — the "too soon" interval is not defined (per condition, global, or physician judgement)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Prescription history on the case | Design capture 2026-11-03 Visit History tab "Medications prescribed via Ecura" (UI) |
| .2 | Bridge refills up to two times a year; acute unlimited | MOM 2026-10-29 §9 [00:20:00–00:25:00]; MOM 2026-10-26 §7 [00:30:00–00:35:00], O2; AC-EPIC-RET-US-001 |
| .3 | Duplicate-therapy reason, "too soon" | Rejection Response Library digest (e.g. L65, L76, L110); story notes EPIC-CDS-US-006 |

## Story: EPIC-CDS-US-007 — Review patient-entered labs
**Summary:** As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-007.1 — See Reported Labs
1. A refill case shows the lab answers the patient gave: lab type, date of the most recent test and whether results were described as normal (e.g. BMP for hypertension, lipid panel for hyperlipidemia, TSH for hypothyroidism).
2. Labs older than 365 days are flagged LAB_OVERDUE; a missing lab is flagged LAB_MISSING (EPIC-CDS-US-005).
3. "Not done" or "I don't know" answers are shown to the Provider and do not stop the visit.

#### AC-EPIC-CDS-US-007.2 — Review, Note and Confirm
1. The Provider can add a note to a lab result.
2. The Provider can mark a lab result as confirmed.
3. [Needs Clarification — the Refill CIF asks only for self-reported lab dates and status with no upload; the Dev Spec lists "Lab upload". Confirm whether Phase 1 refills include a lab upload]
4. [Needs Clarification — "mark older results superseded" and the confirmed/verified status have no source; confirm they are wanted]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Self-reported lab date and status; 365-day currency | Refill CIF Form 1 §4, Form 2 §3, Form 3 §4 (as cited in AC-EPIC-INTAKE-US-008.2); EMR Dev Spec §4.2, §4.4 (digest L104–105, L122–123) |
| .2 | Upload, confirm, supersede | EMR Dev Spec §2 PATIENT_LABS (digest L44), §4.5 "Lab upload" (L126); 2026-11-04 dev-feedback evidence §B (no source for supersede; client question) |

---

# Section: Prescription Management

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — the order (prescription) and pharmacy blocks on the case review screen (`/physician/cases/<id>`), the approve-and-transmit flow, transmission status and failure handling, post-transmission correction, and the per-condition pharmacy note (Configuration).
- **Workflow:** clinician opens a case → sees the patient's selected medication pre-filled and the patient's selected pharmacy → may edit the order, substitute the medication, change the pharmacy or request clarification → confirms the chart-review acknowledgment → Approve & Prescribe → the card is charged the configured visit price → only when the charge succeeds is the prescription sent electronically (ScriptSure) to the selected pharmacy → transmission status and time are shown → a failed transmission is retried once automatically (EMR Dev Spec §6.1; pending charge-first confirmation), then the clinician resends, changes the pharmacy or cancels → after transmission, a correction is a cancel-and-replace with pharmacy notification and documentation.
- **Roles:** Super Admin (Erica) and Physician hold the clinical role; a Physician has "the same thing… that I have" without questionnaire editing, analytics or the ledger. Staff need patient information "in case they need to… contact the pharmacy" but "probably shouldn't have access to… questioners". Whether Staff can see or act on prescriptions is not stated; detailed permissions pending Erica's write-up (MOM 2026-11-02 §13, A9). The sheet's "Provider" actor means the clinician user. All configuration (incl. the pharmacy note) sits with the Super Admin (§13 "Super Admin (all configuration and settings)").
- **Confirmed business rules:**
  - The patient's medication choice is "a preference, not a guarantee"; the clinician has final authority and may change it without patient confirmation; clarification may be requested first when the change materially differs or needs further consent; the patient is notified of the final medication after transmission (Questions Sheet R30).
  - Prescriptions are directly editable before transmission; after transmission a correction is cancel-original + issue-replacement with pharmacy notification and documentation; the original is preserved and every change is audit-trailed; never permanently locked (Questions Sheet R29).
  - Charge on approval, prescription sent only after the payment succeeds; failed payment → nothing sent, patient alerted to update the payment method; recovery by the provider charging the updated card or the patient paying from the portal (MOM 2026-11-02 §4; MOM 2026-10-29 §14).
  - Pharmacy change: honoured before Erica submits the prescription; afterwards it is a pharmacy transfer the patient arranges. Patients can never print or download the prescription (MOM 2026-11-02 §5).
  - Pharmacies are ScriptSure-registered pharmacies near the patient (≈5–10 miles), mail order regardless of location; medications only from Erica's per-condition CIF list, linked by NDC ID; no controlled medications (MOM 2026-11-02 §11, §12).
  - Full refund for unresolved prescription transmission failures; only an authorized Ecura administrator approves and initiates refunds (Questions Sheet R5, R6).
  - Pharmacy note ≤210 characters, never a drug name, dose or quantity; state telemedicine statute auto-injected by patient state; universal footer on every prescription; outbound pharmacy text states Ecura does not complete prior authorization (Requirements Summary L344–356).
- **Conflicts:**
  1. **Charge vs transmission order.** The 2026-11-02 call, the 2026-10-29 call and the design charge first, then transmit. The EMR Dev Spec §3.3 lists e-Rx before the Stripe charge, and §6.1 says a failed transmission leaves the visit not approved and not charged. The latest call wins: charge first. A transmission failure therefore happens on a charged visit (refund per Questions Sheet R5).
  2. **Edit scope.** The story (ERX-002) allows changing strength, directions, quantity or duration. The design and the client prototype only allow choosing a different medication from a predefined list; the 2026-11-02 call limits medications to Erica's CIF list; a 2025-08-28 note says dose is a standard guideline.
  3. **Pharmacy note configurability.** Requirements Summary L344 says pharmacy notes are "hard-coded per condition"; L365 and 00-START-HERE L192 require pharmacy note text per condition to be editable without a release. The Pharmacy Toolkit's substitution note template names drugs ("If [drug name] is not in stock, may substitute with [alternative]"), which the 210-character rule forbids.
  4. **Change of pharmacy after transmission.** Questions Sheet R29 allows correction after transmission; the 2026-11-02 call makes a post-submission pharmacy change a pharmacy transfer. Whether the correction flow may be used to move a sent prescription to another pharmacy is not stated.
- **Dependencies / downstream:** payments (charge on approval, decline recovery, refunds — EPIC-PAY stories), ScriptSure e-prescribing (TPI), patient notifications (EPIC-NOTIF-US-005, B2 template), patient pharmacy change (EPIC-FUL-US-004), cross-state pharmacy flag (EPIC-ERX-US-009), request clarification (EPIC-MSG-US-005), audit log, condition catalogue (medications per condition, NDC IDs — A6).
- **Gaps:** retry/resend after a failed transmission is not demonstrable in the design (design audit 08-duplicates L52); the pharmacy note and statute footer are not configurable anywhere in the design (06-matrix-config L19); the design holds a prescription after an emergency report ("Emergency reported" badge, Send prescription) with no story; the statute texts and footer wording are not supplied.

## Story: EPIC-ERX-US-001 — Patient's selected medication
**Summary:** As a Provider, I should be able to see the patient's selected medication pre-filled in the order, so that I do not re-enter it.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-001.1 — Pre-filled Order
1. When the clinician opens a case, the order shows the medication the patient selected in intake, with its strength, directions and quantity/duration as listed for that medication in the condition's medication list.
2. The pre-filled order is shown under the label "Treatment selected by patient" (never "Recommendation").
3. The clinician does not have to re-enter any part of the selected medication to approve it.
4. The confirm-and-approve dialog repeats the prescription (medication, directions, quantity · duration) before transmission (design only).

#### AC-EPIC-ERX-US-001.2 — Source of the Order
1. Only medications from Erica's per-condition CIF list can be pre-filled; no controlled medication can appear.
2. Each pre-filled medication is linked to its ScriptSure medication by NDC ID.
3. Where the patient also chose an add-on medication, it is pre-filled as a second prescription on the same visit.
4. [Needs Clarification — what the order shows when the patient chose "Let my physician choose" (no pre-fill, or a default medication)?]
5. [Needs Clarification — NDC IDs are still to be supplied by Erica (MOM 2026-11-02 A6); what is shown if a listed medication has no NDC or is discontinued in ScriptSure (O12)?]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Selected medication pre-filled; label | Story text; Critical Rules "Physician Brief labels" (project-context L163); design capture 2026-11-03 case EH-Q-1002 and "Confirm & approve" dialog (case-actions.json) (UI) |
| .2 | CIF list only, NDC link, no controlled meds; up to two prescriptions per visit | MOM 2026-11-02 §12 [00:35:00–00:45:00]; EMR Dev Spec §2 VISITS (digest L38); client prototype ecura-physician-dashboard Rx 1 / Rx 2 (prototypes digest L2053–2056); patient choice "Let my physician choose" AC-EPIC-MED-US-002.1 |

## Story: EPIC-ERX-US-002 — Prescription Editing
**Summary:** As a Provider, I should be able to change the medication, strength, directions, quantity or duration before the prescription is transmitted, so that the prescription fits the patient.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-002.1 — Edit Before Transmission
1. Until the prescription is transmitted, the clinician can open Edit Rx on the case and change the order directly.
2. Edit Rx lists the alternative medications for the condition, each with its directions and quantity, the patient's original choice marked "Original selection" (design only).
3. The confirm button stays disabled until a replacement is chosen (design only).
4. Once a prescription has been transmitted, direct editing is no longer offered; changes go through Correct prescription (EPIC-ERX-US-010).

#### AC-EPIC-ERX-US-002.2 — Edit Scope
1. A changed medication can only be one from Erica's per-condition medication list; no controlled medication can be chosen.
2. [Needs Clarification — the story allows editing strength, directions, quantity and duration; the design and the client prototype only allow choosing another listed medication (no free-text dose or sig), and a 2025-08-28 note says dose is a standard guideline. Confirm which fields are editable and any limits.]
3. [Needs Clarification — can the clinician prescribe a medication that is not on the condition's list (off-list substitute)?]

#### AC-EPIC-ERX-US-002.3 — Record of the Change
1. The original order is preserved and every change is recorded in the audit trail (who, what, when).
2. The change and its reason are recorded in the chart note.
3. [Needs Clarification — in the design, "Confirm & send updated prescription" approves and transmits in one step; confirm whether editing should return to the order for a separate Approve & Prescribe.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Directly editable before transmission | Questions Sheet R29; design capture 2026-11-03 "Select alternative medication" (case-actions.json) (UI); 05-matrix-provider row "Decision: Edit Rx" |
| .2 | CIF list only; edit-scope conflict | MOM 2026-11-02 §12 [00:40:00]; client prototype Edit Rx "no free-text dose or sig editing" (prototypes digest L2068–2080); story history user-stories.md L101 (2025-08-28 OI 4); design audit 08-duplicates L50 |
| .3 | Preserve original, audit trail, chart note reason | Questions Sheet R29; EMR Dev Spec §2 AUDIT_LOG (digest L56); client prototype Edit Rx completion steps (prototypes digest L2075–2078); one-step confirm design only |

## Story: EPIC-ERX-US-003 — Substitute medications
**Summary:** As a Provider, I should be able to change the patient's selected medication during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-003.1 — Change Without Patient Confirmation
1. The clinician can replace the patient's selected medication during review and approve it without any patient confirmation step.
2. No confirmation is requested from the patient for routine, clinically appropriate changes to medication, dosage or treatment duration.
3. The patient's selection is treated as a preference; the clinician's choice is what is transmitted.

#### AC-EPIC-ERX-US-003.2 — Clarification Before a Material Change
1. When a proposed change materially differs from the patient's stated preference or needs further informed consent, the clinician can choose Request Clarification before approving (EPIC-MSG-US-005).
2. While clarification is requested, nothing is transmitted and the patient is not charged.
3. [Needs Clarification — is requesting clarification required or optional for a material change? Questions Sheet R30 words it as an ability ("should be able to request clarification"); confirm the system does not enforce it.]

#### AC-EPIC-ERX-US-003.3 — Patient Told the Final Prescription
1. After approval and transmission, the patient is notified of the final prescribed medication, dosage, instructions and relevant precautions (EPIC-NOTIF-US-005).
2. The patient portal shows the final prescribed medication, not the patient's original choice.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Preference not guarantee; no confirmation for routine changes | Questions Sheet R30 |
| .2 | Clarification for material difference / consent; no Rx or charge while pending | Questions Sheet R30; MOM 2026-11-02 §4 (Rx sent only after approval and payment); dev-feedback review.md L11 (open question) |
| .3 | Notify final medication after transmission | Questions Sheet R30; AC-EPIC-NOTIF-US-005.1–.2 (Patient Portal AC 2026-11-03) |

## Story: EPIC-ERX-US-004 — Patient's selected pharmacy
**Summary:** As a Provider, I should be able to see the patient's selected pharmacy with its address and contact details, so that the prescription goes to the right place.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-004.1 — Pharmacy on the Case
1. The case shows the pharmacy the patient selected: name, street address and phone number.
2. The pharmacy card also shows opening hours (design only).
3. The pharmacy shown is a ScriptSure-registered pharmacy or a mail-order pharmacy chosen by the patient.
4. The confirm-and-approve dialog shows the pharmacy name, address and phone that the prescription will be sent to.

#### AC-EPIC-ERX-US-004.2 — Pharmacy Data
1. The pharmacy stored on the visit includes its name, address and NCPDP identifier.
2. A pharmacy in a different state from the patient's declared state is flagged (EPIC-ERX-US-009).
3. [Needs Clarification — whether the pharmacy's fax number is shown to the clinician (the 2026-10-29 call relies on pharmacy faxes for stock-out/rejection, A24 open).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Name, address, contact; ScriptSure-registered or mail order | MOM 2026-11-02 §11 [00:30:00–00:40:00]; design capture 2026-11-03 case EH-Q-1002 pharmacy card and "Confirm & approve" dialog (case-actions.json) (UI; hours design only) |
| .2 | Stored name, address, NCPDP; state mismatch flag; fax open | EMR Dev Spec §2 PATIENTS (digest L29); 05-matrix-provider row "Pharmacy state mismatch"; MOM 2026-10-29 §14 [01:05:00], O8 |

## Story: EPIC-ERX-US-005 — e-Prescribing
**Summary:** As a Provider, I should be able to send the prescription electronically to the selected pharmacy when I approve and the visit fee is charged successfully, so that the patient can collect it without delay.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-005.1 — Approve and Transmit
1. Approve & Prescribe opens a confirmation showing the prescription(s) and the pharmacy; confirming ("Approve & transmit prescription") starts the send.
2. The card on file is charged the configured visit price first (acute $39.99; refill price open — see EPIC-DEC-US-009.2); the prescription is sent electronically to the selected pharmacy only after the charge succeeds.
3. The prescription is transmitted through the e-prescribing service (ScriptSure) to the patient-selected pharmacy.
4. Approve & Prescribe stays disabled until the chart-review acknowledgment is confirmed (see Visit Actions).

#### AC-EPIC-ERX-US-005.2 — Payment Fails
1. If the charge fails, no prescription is sent to the pharmacy or shown to the patient.
2. The patient gets an alert that the prescription was not sent because the payment failed, asking them to update the payment method.
3. Recovery is either: the patient adds a new card and the clinician runs the payment from the provider portal, or the patient pays from the patient portal and the clinician is notified; the prescription is then sent.

#### AC-EPIC-ERX-US-005.3 — After a Successful Send
1. The patient receives the approval message (B2); any SMS carries no health details.
2. The patient cannot print or download the prescription.
3. [Needs Clarification — the EMR Dev Spec requires re-authentication before approving a prescription and a licensure check before transmission (§7.1, §7.4); confirm both apply in Phase 1.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Charge first, then transmit; ScriptSure | MOM 2026-11-02 §4 [00:10:00–00:15:00]; transcript 2026-11-02 L104–108; MOM 2026-10-29 §14 [01:05:00], §1 [00:00:00]; transcript 2026-10-29 L637; design "Sending prescription — The card is charged first, then the prescription is sent" (case-actions.json) (UI); conflict EMR Dev Spec §3.3, §6.1 (digest L75, L162) |
| .2 | Failed payment → nothing sent, alert, two recovery paths | MOM 2026-11-02 §4 decisions [00:15:00]; transcript 2026-11-02 L104–108 |
| .3 | B2 notice; SMS no PHI; no print; re-auth / licensure | New Auto-Response Templates B2 p4; EMR Dev Spec §3.4, §7.1, §7.4 (digest L81, L184, L197); MOM 2026-11-02 §5 [00:15:00] |

## Story: EPIC-ERX-US-006 — Transmission status
**Summary:** As a Provider, I should be able to see each prescription's transmission status and time, so that I can confirm the pharmacy received it.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-006.1 — Status per Prescription
1. Each prescription on a visit shows its current transmission status and the date and time of that status.
2. The send progress shows the steps: Card charged → Prescription queued → Sent to <pharmacy> → Received by pharmacy (design only).
3. A received prescription shows its prescription (RX) number (design only).
4. [Needs Clarification — the full status list (e.g. failed, cancelled, replaced) and the wording; which statuses the e-prescribing vendor returns.]
5. [Needs Clarification — Pickup Tracking: Erica asked for delivery/pickup tracking ("that would be great"); it depends on what the eRx vendor provides (DP 41). Confirm whether Phase 1 shows a picked-up status.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Status and time; status steps | Story text; design capture 2026-11-03 "Sending prescription" dialog (case-actions.json), 05-matrix-provider row "Transmission status / failure retry" (UI) |
| .1 | Pickup tracking | MOM 2026-08-26 §19 [00:34:16–00:34:40]; story history user-stories.md L105 (DP 41) |

## Story: EPIC-ERX-US-007 — Handle a failed transmission
**Summary:** As a Provider, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-007.1 — Automatic Retry
1. [Needs Clarification — EMR Dev Spec §6.1 says a failed transmission is retried once automatically; §6.1 assumes transmit-then-charge, which the calls override (charge first). Confirm the automatic retry applies under charge-first.]
2. If transmission fails (after any automatic retry), the prescription shows a failed status on the case and the clinician is shown the failure.
3. No approval notice saying the prescription was sent goes to the patient until a transmission succeeds.

#### AC-EPIC-ERX-US-007.2 — Clinician Actions After Failure
1. On a failed prescription the clinician can Resend, Change pharmacy or Cancel the prescription.
2. Change pharmacy lets the clinician choose another pharmacy and send the prescription there.
3. Each action is recorded in the audit trail.
4. [Needs Clarification — how the clinician is alerted to a failure (queue badge, notification), and whether the patient is told about the failure.]

#### AC-EPIC-ERX-US-007.3 — Cancel and Refund
1. Because the card is charged before transmission, a visit whose prescription is cancelled after an unresolved transmission failure qualifies for a full refund of the amount charged (the configured visit price).
2. [Needs Clarification — does cancelling refund automatically, or does it create a refund for an authorized administrator to approve (Questions Sheet R6)? What visit status/outcome is recorded after cancel ("closes cleanly")?]
3. [Needs Clarification — EMR Dev Spec §6.1 says a failed transmission leaves the visit not approved and not charged; this conflicts with charge-before-transmit (MOM 2026-11-02). Confirm the latest call governs.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Retry once automatically (pending charge-first confirmation) | EMR Dev Spec §6.1 (digest L162); AC-EPIC-NOTIF-US-005.1 (no "sent" notice before success) |
| .2 | Resend / change pharmacy / cancel | Story text; story history user-stories.md L106; design audit 08-duplicates L52 (retry/resend not demonstrable) |
| .3 | Full refund for unresolved transmission failure; admin approves refunds | Questions Sheet R5, R6; MOM 2026-11-02 §4 (charge first); conflict EMR Dev Spec §6.1 |

## Story: EPIC-ERX-US-008 — Per-condition pharmacy notes
**Summary:** As a Provider, I should be able to maintain the pharmacy note for each condition within 210 characters, never naming a drug, dose or quantity with the state telemedicine statute and universal footer added automatically, so that every prescription carries compliant pharmacy text.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-008.1 — Maintain the Note per Condition
1. Each condition has one pharmacy note that can be set and edited in Configuration without a Thinkitive release.
2. The saved note is added to every prescription sent for that condition.
3. [Needs Clarification — Requirements Summary L344 says notes are "hard-coded per condition"; L365 requires pharmacy note text per condition to be editable by Ecura. Confirm editable in Configuration.]
4. [Needs Clarification — who can edit it: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot; detailed permissions pending (A9).]

#### AC-EPIC-ERX-US-008.2 — Note Rules
1. The note field enforces a maximum of 210 characters; input beyond the limit is not accepted.
2. The note must never contain a drug name, dosage or quantity.
3. [Needs Clarification — does the 210-character limit include the auto-added statute and universal footer?]
4. [Needs Clarification — should the system block a note that names a drug, dose or quantity, or is this a guideline for the editor? The Pharmacy Toolkit's substitution note template names drugs, which conflicts with this rule.]

#### AC-EPIC-ERX-US-008.3 — Statute and Universal Footer
1. The state telemedicine statute for the patient's state is added to the note automatically, based on the patient's state.
2. A universal footer is added to every prescription stating that the encounter is asynchronous, that no phone clarifications are accepted, and giving the fax and platform contact route.
3. Outbound pharmacy-facing text states that Ecura does not complete prior authorization requests.
4. [Needs Clarification — the statute text per state and the exact footer wording have not been supplied.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Per condition, editable without release; who edits | Requirements Summary L344, L365; 00-START-HERE L192; MOM 2026-11-02 §13 [00:45:00–01:00:00], A9; design: not configurable (06-matrix-config L19) |
| .2 | 210 chars at field level; no drug/dose/quantity | Requirements Summary L344–347; project-context Critical Rules L164; Pharmacy Toolkit Doc 3 note template (digest L24); dev-feedback review.md L12–13 |
| .3 | Statute by geofence; universal footer; no prior authorization | Requirements Summary L350–356; MOM 2026-10-29 §14 [01:05:00] (contact info and fax on the prescription); story history user-stories.md L107 (content not supplied) |

## Story: EPIC-ERX-US-010 — Correct a sent prescription
**Summary:** As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-010.1 — Cancel and Replace
1. A transmitted prescription offers Correct prescription; it is never locked against correction.
2. The clinician chooses the replacement medication and enters a reason, then confirms "Cancel & send replacement" (design only for the labels).
3. Confirming cancels the original prescription with the pharmacy and transmits the replacement.
4. The pharmacy is notified of the cancellation and the replacement.

#### AC-EPIC-ERX-US-010.2 — Documentation
1. The original prescription is preserved and remains visible on the visit as cancelled/replaced.
2. Every change is recorded in the audit trail with the reason.
3. [Needs Clarification — chart notes are locked after approval (EMR Dev Spec §7.4); how is the correction documented on the chart (addendum or note update) (DP 56)?]
4. [Needs Clarification — Open Points: whether the eRx vendor supports cancellation messages; whether any extra charge or refund applies to a correction (DP 56).]
5. [Needs Clarification — Open Points: is the patient notified of the correction, and with what wording (AC-EPIC-NOTIF-US-005.3)? The client prototype uses the SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."]
6. [Needs Clarification — Open Points: can a correction send the replacement to a different pharmacy? The 2026-11-02 call makes a post-submission pharmacy change a pharmacy transfer.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Cancel original, issue replacement, pharmacy notified, never locked | Questions Sheet R29; design 05-matrix-provider row "Post-decision: Correct prescription" (UI) |
| .2 | Preserve original, audit trail; chart note lock | Questions Sheet R29; EMR Dev Spec §7.4 (digest L198); story history user-stories.md L109 (DP 56) |
| .2 | Vendor, charge, patient notice, pharmacy change | Story history L109 (DP 56); client prototype Edit Rx SMS (prototypes digest L2074); AC-EPIC-NOTIF-US-005.3; MOM 2026-11-02 §5 [00:15:00] |

## Story: EPIC-ERX-US-011 — Change the pharmacy before sending
**Summary:** As a Provider, I should be able to change the patient's pharmacy during review, up until the prescription is transmitted, so that I can act on a patient's request without delaying their visit.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-011.1 — Change During Review
1. While the prescription has not been transmitted, the pharmacy card on the case offers Change.
2. Change lists pharmacies near the patient, closest first, each with name, address, phone, hours and distance, and marks the current pharmacy (design only).
3. Selecting a pharmacy replaces the pharmacy on the visit; the new pharmacy is the one shown in the approve confirmation and used for transmission.
4. The list contains ScriptSure-registered pharmacies; mail-order pharmacies are available regardless of location.

#### AC-EPIC-ERX-US-011.2 — After Transmission
1. Once the prescription is transmitted, Change is no longer offered; the patient asks the pharmacy to transfer the prescription.
2. The change is recorded in the visit activity and the audit trail.
3. [Needs Clarification — the patient's request reaches the clinician as a "change pharmacy" message (no auto-reply); the SRS and design also let the patient change it self-service until approval (AC-EPIC-FUL-US-004.1). Confirm request vs self-service.]
4. [Needs Clarification — the search area for the clinician's list: patient's current location, home address or a typed address (the patient-side rule is current location, ≈5–10 miles, home-address fallback).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Change before submission; ScriptSure list; mail order | MOM 2026-11-02 §5 [00:15:00], §11 [00:35:00–00:40:00]; transcript 2026-11-02 L94–95; design "Change pharmacy — Pharmacies near the patient, closest first" (case-actions.json) (UI) |
| .2 | After submission → pharmacy transfer; logged; request vs self-service | EMR Dev Spec §2 AUDIT_LOG (digest L56); MOM 2026-11-02 §5 decision 9; transcript 2026-10-29 L215; MOM 2026-10-26 §15 [01:20:00] (change pharmacy topic, no auto-reply); AC-EPIC-FUL-US-004.1–.2 (Patient Portal AC 2026-11-03) |

---

# Section: Messaging

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal Messages (`/physician/messages`: tabs All / Needs reply / Reopen requests / Intake-routed, thread view, Templates), message routing (emergency / physician review / auto-send), clarification requests, emergency-event flags, automatic visit-status messages and template variables. Routing and template content are configuration.
- **Workflow:** patient picks a visit → topic → sub-option → optional detail (≤300 characters) → system checks emergency first (emergency screen, no message, event logged and flagged), then physician-review triggers (thread to the clinician's queue with category tag, ESC- reference and a holding message), then auto-send education templates (variable-filled reply) → clinician works Needs reply and Reopen requests with the visit context → replies from a template or own text, or resolves → patient can reopen an unresolved concern within the messaging window. Separately, the system messages the patient at each visit stage (received, approved, more information needed, not approved, referred, about to expire, expired).
- **Roles:** Physician has access to messaging (MOM 2026-11-02 §13). Super Admin (Erica) holds all configuration, so routing and template configuration sit with her. Staff messaging access is not stated; detailed permissions pending (A9). The sheet's "Provider" actor means the clinician user.
- **Confirmed business rules:**
  - Messaging is visit-specific and asynchronous; no live chat; no free-text patient-to-physician box; topic + sub-option + optional detail ≤300 characters (MOM 2026-10-26 §15; Requirements Summary L255–266).
  - Patients can message from submission while under review and for 7 days (start point open — 10-29 O2); after that the new-message option is disabled with an in-person disclaimer (MOM 2026-10-29 §7).
  - Three response types: AUTO-SEND (education only), PHYSICIAN REVIEW (message sent and added to the physician queue), EMERGENCY (patient told to call 911 or go to the ER) (Corrections p1 #1). Routing order: emergency, then physician-review triggers, then education templates; an automatic clinical response sends only when condition, actual medication and formulation, treatment start date and absence of warning symptoms all match; missing or conflicting answers go to physician review (Corrections p1 #3).
  - Emergency hard stop: keep the immediate 911 alert; record the event on the visit and flag it for the next review — "a flag, not an overnight page" (Corrections p1 #2).
  - A holding message does not resolve a physician-review item; the patient must be able to reopen an unresolved concern (Corrections p1 #4).
  - No fixed time promises in escalation templates; use {review_eta} from review hours 7am–1am ET; follow-up message timing "[to be decided]" (Corrections p1 #5).
  - No unfilled variable placeholder ever appears in patient-facing UI (Messaging System Reference §2).
  - Auto-replies per Erica: prescription not at pharmacy < 4 hours → auto-reply (name, pharmacy, approval time, reference number); > 4 hours → to Erica; not feeling better < 24 hours → auto-reply (name, medication); side effects → no auto-reply, Erica answers (MOM 2026-11-02 §14).
  - Prohibited wording anywhere: "Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician" (Messaging System Reference §5).
  - Notifications carry no PHI; SMS max 3 per patient per 24 h (EMR Dev Spec §3.4, §6.3).
- **Conflicts:**
  1. **Does every auto-replied message reach the physician?** 2026-11-02: "although they get an auto response, it still gets escalated to the physician" vs "< 4 hours… autoresponse… more than 4 hours… sent to me" (O7). Messaging System Reference §1: "Physician notified and accountable" for every intake-routed reply. New Auto-Response Templates: AUTO-SEND = "No physician action needed".
  2. **Thread lock vs reopen.** Messaging System Reference §1 and Requirements Summary L263 lock threads permanently after delivery; Erica's later written Corrections (27-Oct, p1 #4) require that the patient can reopen an unresolved concern. The Corrections are the newer client instruction; the design has a Reopen requests tab.
  3. **Orange/red urine (Pyridium).** Messaging System Reference §1 routes it INTAKE-ROUTED (auto-reply); on 2026-11-02 Erica said "side effects does not have auto response" (transcript L275). The latest call wins.
  4. **Response-type labels.** Messaging System Reference uses INTAKE-ROUTED / ESCALATE / URGENT HARD STOP; the Corrections replace them with AUTO-SEND / PHYSICIAN REVIEW / EMERGENCY. The design uses "Auto-send / Physician review" and an "Intake-routed" tab.
  5. **Time promises.** The design's holding messages say "typically within 2 hours"; Corrections p1 #5 remove fixed time promises in favour of {review_eta}.
  6. **Intake emergency events vs hard stops.** EPIC-MSG-US-012 records intake emergency events on the visit, but a condition hard stop creates no visit and stores nothing (project-context Critical Rules L158); red-flag submissions are retained internally (Questions Sheet R33).
- **Dependencies / downstream:** patient messaging (EPIC-MSG-US-007, -009, -010), clarification on the patient side (EPIC-CLAR-US-001), content libraries / template maintenance (EPIC-CFG-US-019), review hours and timers (EPIC-CFG-US-021), visit queue flags, notifications (SMS/email, EPIC-NOTIF stories), e-prescribing data for variables (pharmacy, approval time, reference number), Dashboard message stats, audit log.
- **Gaps:** the four "This did not answer my question" reason options are not listed in any source; the final topic/sub-option list is "to be shortlisted" (10-29); Erica's autoresponder document from the 2026-11-02 call is still pending (A7); no per-condition sub-option/outcome editor is visible in the design (Content libraries only); "correct" an auto-reply is unbuilt in the design (08-duplicates L11); physician-started messages are out (EPIC-MSG-US-001 Removed, DP 61).

## Story: EPIC-MSG-US-002 — Structured Inbox
**Summary:** As a Provider, I should be able to work physician-review and reopened threads in a structured inbox with search, quick filters, unread markers, category tags and reference numbers, with the visit context beside them, so that no patient concern is missed.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-002.1 — What Reaches the Inbox
1. Every message routed to physician review appears in the clinician's inbox as a thread, tagged with its category and an ESC- reference number.
2. Every concern a patient reopens ("This did not answer my question") appears in the inbox with an ESC- reference number.
3. Emergency selections never create a thread; they are flagged on the visit instead (EPIC-MSG-US-012).
4. Only patient-initiated threads appear; there is no physician "new message" action.

#### AC-EPIC-MSG-US-002.2 — Filters, Search and Markers
1. Messages opens on Needs reply.
2. Quick filters: All, Needs reply, Reopen requests, Intake-routed (design only for the names).
3. Search matches patient, ESC- reference or topic (design only).
4. Each thread card shows the patient, topic, priority (where set), age of the message and an unread marker until opened.
5. [Needs Clarification — sort order of the inbox (oldest first, priority first) and which topics are marked Priority (Messaging System Reference marks rash "ESCALATE (PRIORITY)").]

#### AC-EPIC-MSG-US-002.3 — Thread and Visit Context
1. Opening a thread shows the ESC- reference, the patient summary (age, sex, state, topic), the patient's message with its topic, sub-option and optional detail, and the holding or automatic message the patient received, with dates and times.
2. Beside the thread, the visit context shows the visit (condition, visit ID, decision date), drug allergies, the prescription with its transmission status, and the pharmacy.
3. Open case opens the visit's case review.
4. [Needs Clarification — whether Staff can see the inbox; detailed permissions pending Erica's write-up (A9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Escalations to queue with category tag; ESC- reference; reopen; emergency no message; no physician-started messages | Messaging System Reference §1 (digest L11–21); Corrections p1 #2, #4; story history user-stories.md L111, L117 (DP 61) |
| .2 | Opens on Needs reply; tabs; search; markers | MOM 2026-10-29 §13 [00:55:00]; transcript 2026-10-29 L549; design capture 2026-11-03 /physician/messages (inventory L444–455) (UI); unread marker story text |
| .3 | Thread content and visit context panel | Design capture 2026-11-03 /physician/messages (inventory L445) (UI); client prototype ecura-message-center patient sidebar (prototypes digest L2690–2696); MOM 2026-11-02 §13 (Physician has messaging), A9 |

## Story: EPIC-MSG-US-003 — Response Templates
**Summary:** As a Provider, I should be able to reply to a thread from a template or with my own text, so that I answer common questions consistently.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-003.1 — Reply From a Template
1. In a thread, "Reply from template" lists the clinician's own reply templates and the universal library.
2. Choosing a template fills the reply with its text, with variables filled from the visit record.
3. The filled text stays editable before sending.
4. A reply that still contains an unfilled variable cannot be sent.

#### AC-EPIC-MSG-US-003.2 — Reply With Own Text
1. The clinician can type a reply without a template, or edit a template's text.
2. An empty reply cannot be sent.
3. [Needs Clarification — any length limit on a clinician reply (the 300-character limit is stated for the patient's detail field only).]

#### AC-EPIC-MSG-US-003.3 — Sending
1. Send reply delivers the reply to the patient's secure portal thread and logs it in the chart.
2. The patient is notified by SMS that contains no health details.
3. Sending a reply resolves the thread (EPIC-MSG-US-004).
4. Reply text never uses the prohibited wording ("Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician").
5. Template maintenance is out of scope here (EPIC-CFG-US-019).

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Template list, variables filled, unfilled variable blocks send | Design capture 2026-11-03 /physician/messages "Reply from template", Templates dialog "a reply with an unfilled variable can't be sent" (inventory L450, L456) (UI); Messaging System Reference §2 (digest L52) |
| .2 | Own text, editable templates, empty blocked | MOM 2026-10-26 §15 [01:20:00–01:25:00]; transcript 2026-10-26 L397–403 ("if I have the option to make it customizable"); client prototype ecura-message-center (prototypes digest L2662–2664, L2680) |
| .3 | Portal + chart log; SMS no PHI; reply resolves; prohibited wording | Client prototype ecura-message-center sendReply (prototypes digest L2680–2681); design "Reply sent… Resolved. The patient was notified by SMS (no health details)" (inventory L458) (UI); EMR Dev Spec §3.4 (digest L81); Messaging System Reference §5 (digest L122); story history user-stories.md L112 |

## Story: EPIC-MSG-US-004 — Resolve a thread
**Summary:** As a Provider, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-004.1 — Resolve
1. The clinician can resolve a thread by sending a reply, or with Resolve without a reply.
2. A resolved thread leaves Needs reply and is shown as Resolved under All.
3. A holding message sent to the patient does not resolve a physician-review thread; it stays in Needs reply until the clinician resolves it.
4. [Needs Clarification — the story notes say resolving without a reply needs a reason; no client source states it and the design shows only "Resolved without a reply". Confirm whether a reason is required and its options.]

#### AC-EPIC-MSG-US-004.2 — Patient Can Reopen
1. Within the visit's messaging window, the patient can reopen a resolved concern through "This did not answer my question" (structured reasons, no free text).
2. A reopened concern returns to the clinician under Reopen requests with an ESC- reference number.
3. After the messaging window closes, the patient cannot reopen the thread.
4. [Needs Clarification — the 7-day window start: visit approval (2026-10-26) or submission (2026-10-29, O2).]

#### AC-EPIC-MSG-US-004.3 — Record
1. Resolving a thread updates the chart.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Resolve by reply or without reply; holding message does not resolve | Corrections p1 #4; design "Resolve" → "Resolved without a reply" (inventory L457) (UI); client prototype "Mark resolved" (prototypes digest L2677); story history user-stories.md L113 |
| .2 | Reopen within window; replaces permanent lock | Corrections p1 #4; Messaging System Reference §1 Thread Locking Policy (digest L16–21); MOM 2026-10-26 §15 [01:30:00]; MOM 2026-10-29 §7, O2; design "Reopen requests" tab (UI); AC-EPIC-MSG-US-009.4 |
| .3 | Logged in chart | Client prototype "Mark resolved… update the chart" (prototypes digest L2677) |

## Story: EPIC-MSG-US-005 — Request clarification
**Summary:** As a Provider, I should be able to send the patient a structured clarification request, so that I get the missing information before I decide.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-005.1 — Compose the Request
1. From the case, Request Clarification lets the clinician pick preset questions or write custom ones ("Your own questions", Add question).
2. The design offers five template questions with preset answer sets (design only).
3. Send ("Send question to patient") sends the request and shows "Question sent".
4. [Needs Clarification — what a "structured" request contains (preset question types, free text, photo request), the maximum number of questions, and how many clarification rounds a visit allows (DP 19).]

#### AC-EPIC-MSG-US-005.2 — Visit State and Timer
1. Sending the request sets the visit to "Clarification requested", shown at the top right of the case and in the queue.
2. The 72-hour timer starts when the request is sent; the case shows that it expires in about 72 hours and that there is no charge if it expires.
3. Reminders go to the patient at 24 hours and a final reminder at 48 hours, stating the visit will close after 72 hours.
4. With no reply by 72 hours, the visit closes automatically as "Closed – No Patient Response"; no prescription is issued and the patient is not charged.

#### AC-EPIC-MSG-US-005.3 — Patient Notice and Reply
1. The patient receives the B3 message containing the clinician's question ({physician_question}) and a link to reply in the portal.
2. Any SMS reads only "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond." with no clinical detail.
3. The patient answers in a new stepper step ("question one of three"); when the replies arrive, the visit returns to the queue with a "clarification received" badge and the clinician can open View clarification to read the questions and answers.
4. [Needs Clarification — channel: SMS vs portal for the request (Q9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Preset or custom questions | MOM 2026-11-02 §2 [00:05:00]; transcript 2026-11-02 L53–56; design 05-matrix-provider row "Decision: Request Clarification" (UI); story history user-stories.md L114 (DP 19, Q9); dev-feedback review.md L14 |
| .2 | Clarification requested; 72 h from send; reminders 24/48 h; Closed – No Patient Response, no Rx, $0 | Questions Sheet R24, R25; EMR Dev Spec §3.3 (digest L78); MOM 2026-11-02 §2; design "Expires in about 72 hours. No charge if it expires" (UI) |
| .3 | B3; SMS wording; stepper step; clarification received badge | New Auto-Response Templates B3 p4; EMR Dev Spec §3.4 (digest L84); MOM 2026-11-02 §2, §7 [00:15:00]; design "View clarification" (05-matrix-provider) (UI); AC-EPIC-CLAR-US-001 |

## Story: EPIC-MSG-US-006 — Unresolved messages [Removed]
AC not written — sheet cell left blank. Merged into EPIC-MSG-US-002.

## Story: EPIC-MSG-US-011 — Message routing
**Summary:** As a Provider, I should be able to have each patient message checked first for an emergency, then answered automatically when a matching auto-send template exists, and otherwise routed to me for review, so that I can manage message volume as a solo physician.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-011.1 — Routing Order
1. Each patient message is checked in this order: emergency symptoms first, then physician-review triggers, then education (auto-send) templates.
2. Each combination of condition + topic + sub-option maps to one response type: AUTO-SEND, PHYSICIAN REVIEW or EMERGENCY.
3. EMERGENCY: no message is sent; the patient sees the emergency screen immediately (EPIC-MSG-US-010) and the event is logged (EPIC-MSG-US-012).
4. PHYSICIAN REVIEW: the message goes to the clinician's queue with its category tag and an ESC- reference, and the patient receives a holding message using {review_eta} (or the after-hours / closed-day message outside review hours).

#### AC-EPIC-MSG-US-011.2 — Auto-Send Conditions
1. An automatic clinical reply is sent only when the condition, actual medication and formulation, treatment start date and absence of warning symptoms all match the template's trigger.
2. Missing or conflicting answers go to physician review.
3. Auto-sent replies are filled with the patient's variables and never show an unfilled placeholder (EPIC-MSG-US-021).

#### AC-EPIC-MSG-US-011.3 — Confirmed Routes
1. Prescription has not arrived at the pharmacy, under 4 hours → auto-reply with the patient's name, the selected pharmacy, the approval time and the reference number if there is one.
2. Prescription has not arrived, 4 hours or more → physician review.
3. Not feeling better, under 24 hours → auto-reply with the patient's name and medication.
4. Side effects → no auto-reply; physician review.
5. Breathing / swelling / jaundice side effects → emergency; thoughts of self-harm → 988 crisis screen.
6. [Needs Clarification — "4 hours" counted from visit submission (2026-11-02 call) or from prescription sent time (Messaging System Reference U-1)? Not improving: "< 24 hours" (call) vs "Day 1–2" (Messaging System Reference).]
7. [Needs Clarification — orange/red urine with Pyridium: auto-reply per Messaging System Reference §1, or physician review per the 2026-11-02 call ("side effects does not have auto response")?]
8. [Needs Clarification — Physician Accountability: does every auto-replied message also reach the clinician's queue ("it still gets escalated to the physician", 2026-11-02) or only a notification (Messaging System Reference "Physician notified"), given the New Auto-Response Templates say AUTO-SEND needs "No physician action" (O7)?]
9. [Needs Clarification — Physician Accountability: Erica's autoresponder document from the 2026-11-02 call is still pending (A7); confirm it matches the Messaging System Reference, Corrections and New Auto-Response Templates.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Order emergency → review → education; three types; holding message; {review_eta} | Corrections p1 #1, #3, #5; Messaging System Reference §1 (digest L11–15); New Auto-Response Templates A1, A3 p2–3 |
| .2 | Auto-send only on full match; missing → review | Corrections p1 #3; Messaging System Reference §2 |
| .3 | < 4 h / > 4 h; < 24 h; side effects; emergencies | MOM 2026-11-02 §14 [00:45:00–00:55:00]; transcript 2026-11-02 L272–276; Messaging System Reference §1 routing table (digest L26–40), U-1 |
| .3 | Escalation of auto-replied messages | MOM 2026-11-02 §14, O7, A7; transcript 2026-11-02 L279; Messaging System Reference §1, §5 (digest L11, L121); New Auto-Response Templates p1 |

## Story: EPIC-MSG-US-018 — Configure per-condition message routing
**Summary:** As a Provider, I should be able to configure, per condition, the sub-options a patient can pick under each message topic and the outcome each answer leads to (automatic reply, physician review or emergency screen), so that messages are routed exactly as the Messaging System Reference defines.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-018.1 — Sub-Options per Condition
1. For each condition, the authorized user can set the sub-options a patient can pick under each message topic.
2. The patient's compose flow shows only the sub-options configured for that visit's condition and topic.
3. Changes take effect without a Thinkitive release.
4. [Needs Clarification — the topic list is not final (EMR Dev Spec names 5 topics; the 10-29 call said "to be shortlisted").]

#### AC-EPIC-MSG-US-018.2 — Outcome per Answer
1. For each sub-option (and any follow-up answer, e.g. days on treatment), the user sets one outcome: automatic reply (with its template), physician review, or emergency screen.
2. The initial configuration reproduces the Messaging System Reference routing for every condition, with the client's later corrections applied.
3. An automatic-reply outcome can only point to an existing template; emergency screens use their exact wording from the Messaging System Reference.
4. [Needs Clarification — the design shows template type, Auto-send switch, applies-to conditions and trigger in Content libraries, but no per-condition sub-option/outcome editor. Confirm the editor.]
5. [Needs Clarification — Control of Changes: who can configure routing: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot (A9).]
6. [Needs Clarification — Control of Changes: on 2026-10-26 Thinkitive said new hard-stop/red-flag logic needs a code change (KD 17); confirm whether emergency outcomes are configurable, and whether routing changes are versioned and audit-logged (the Messaging System Reference requires an annual review of routing logic).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Condition + topic + sub-option; no release | Messaging System Reference §1 (digest L11), §4; MOM 2026-10-26 §15 [01:20:00]; transcript 2026-10-26 L386; story history user-stories.md L116 ("Topic routing is held in configuration"); EMR Dev Spec §2 MESSAGES topics (digest L48); MOM 2026-10-29 §6 |
| .2 | Outcome types; exact emergency wording | Corrections p1 #1, #3; Messaging System Reference §1, §4 (digest L84–110); project-context Critical Rules L167; design Content libraries "New template" (06-matrix-config L12) (UI) |
| .2 | Who configures; configurability of emergency logic; annual review | MOM 2026-11-02 §13, A9; project-context Critical Rules L166 (conflict #9); Messaging System Reference §5 (digest L125) |

## Story: EPIC-MSG-US-001 — Send secure messages [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-MSG-US-012 — Emergency events flagged
**Summary:** As a Provider, I should be able to see every emergency event a patient reaches in intake or messaging recorded on the visit and flagged at the top of my queue, so that I can follow up at my next review.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-012.1 — Record the Event
1. When a patient reaches an emergency hard stop in messaging, the patient's immediate 911 alert is shown unchanged and the event is recorded on the visit with its date and time.
2. When a submitted intake carries an emergency-level red flag, the event is recorded on the visit.
3. [Needs Clarification — condition hard stops in intake create no visit and store nothing (Critical Rules); confirm that only submitted (red-flag) visits record intake emergency events.]
4. [Needs Clarification — is the 988 self-harm stop also recorded and flagged?]

#### AC-EPIC-MSG-US-012.2 — Flag for Next Review
1. A visit with an emergency event is flagged and shown at the top of the clinician's queue for the next review.
2. The case shows an "Emergency reported" badge with the time (design only).
3. The flag does not page or alert the clinician out of hours.
4. [Needs Clarification — the design holds the prescription on an emergency-reported case (Issue refund / Send prescription); no source or story states this. Confirm.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Log the event, keep 911 alert; intake events; hard stop stores nothing; 988 open | Corrections p1 #2 and table "Emergency hard stop" (corrections L228–231); Questions Sheet R33 (red flags retained internally; urgency Emergency); project-context Critical Rules L158; story history user-stories.md L118 |
| .2 | Flag for next review, not a page; badge | Corrections p1 #2; design 05-matrix-provider row "Post-decision: emergency-reported case" (UI) |

## Story: EPIC-MSG-US-016 — Review automatic replies sent on my behalf
**Summary:** As a Provider, I should be able to see every automatic reply the system sent on my behalf and follow up on or correct any of them, so that I remain accountable for every clinical message that leaves the platform.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-016.1 — See Every Auto-Reply
1. Every automatic reply sent to a patient is listed for the clinician (Intake-routed tab, each marked Auto-send with its template ID).
2. Each entry shows the patient, topic, the patient's selection and the exact reply text sent, with date and time (design only).
3. [Needs Clarification — the Messaging System Reference says the clinician is notified of every automatic determination, but whether an auto-sent reply is also escalated to the physician is open (MOM 2026-11-02 O7) against the "4 h: auto-reply only" routes (EPIC-MSG-US-011.3); confirm]
4. No auto-reply view uses the prohibited wording ("Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician").

#### AC-EPIC-MSG-US-016.2 — Follow Up or Correct
1. The clinician can override any routing determination at any time.
2. The clinician can follow up on an auto-replied thread by sending a reply (EPIC-MSG-US-003).
3. [Needs Clarification — how a sent auto-reply is "corrected": a follow-up correction message, or editing the stored reply? The design has no correct action yet.]

#### AC-EPIC-MSG-US-016.3 — Monthly Audit
1. The clinician can review a monthly sample of auto-replied threads of at least 10% of volume or 20 threads, whichever is greater, with progress shown (e.g. "0 of 20 reviewed").
2. [Needs Clarification — how the sample is drawn and how a review is recorded.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Physician notified of every determination (open vs MOM 2026-11-02 O7); prohibited wording | Messaging System Reference §1, §5 (digest L11, L121–122); MOM 2026-11-02 O7; design capture 2026-11-03 Intake-routed tab (inventory L452) (UI); design audit 08-duplicates L11 |
| .2 | Override any determination; correct mechanism open | Messaging System Reference §1, §5 (criterion 4); dev-feedback review.md L15; 08-duplicates L11 (correct half unbuilt) |
| .3 | Monthly sample ≥10% or 20 threads | Messaging System Reference §5 (digest L125); design "Monthly CDS audit · 0 of 20 reviewed" (inventory L452) (UI) |

## Story: EPIC-MSG-US-020 — Automatic message at each stage of a visit
**Summary:** As a Provider, I should be able to have the system message the patient on its own at each stage of their visit received, approved, more information needed, not approved, referred, about to expire and expired so that patients always know where things stand without me writing to them.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-020.1 — Stage Messages
1. Visit received: on intake completion the patient receives B1 (during review hours) or A2 (outside review hours, with {review_eta}); on a day marked closed, A3.
2. Approved: when the clinician approves and the prescription is transmitted, the patient receives B2.
3. More information needed: when the clinician sends a clarification question, the patient receives B3 with the question.
4. Not approved: when the clinician declines without referral, the patient receives B4 (the clinician may add a note).
5. Referred: when the clinician refers for in-person care, the patient receives B5 with the urgency the clinician selects (urgent care today, or emergency room right away).
6. About to expire: when the patient has not answered a clarification question and the visit is close to expiring, the patient receives B6; reminders go at 24 and 48 hours after the request.
7. Expired: when the visit closes without a decision, the patient receives B7 with a link to start a new visit.

#### AC-EPIC-MSG-US-020.2 — Sending Rules
1. Each message is sent by the system with no clinician action.
2. Message text is the client's template wording, with variables filled (EPIC-MSG-US-021).
3. Any SMS carries no health details, only the visit status and the portal link, and a patient gets no more than 3 SMS in 24 hours.
4. [Needs Clarification — channel per stage (the templates say "We'll email you"; the EMR Dev Spec defines SMS texts); and whether Thinkitive's own status emails replace these (template open item).]
5. [Needs Clarification — B6 is one template; confirm it is used for both the 24-hour and 48-hour reminders. How long an unreviewed visit waits before it expires (template open item).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Stage templates B1–B7, A2, A3; reminders 24/48 h | New Auto-Response Templates A2–A3 p2–3, B1–B7 p3–7; Questions Sheet R24, R25 |
| .2 | System-sent; template wording; SMS no PHI, max 3/24 h; open items | New Auto-Response Templates p1 (types), p2 (open items); EMR Dev Spec §3.4, §6.3 (digest L81–85, L169); project-context Critical Rules L167, L170 |

## Story: EPIC-MSG-US-021 — Times and links filled in automatically
**Summary:** As a Provider, I should be able to have each automatic message fill in its own details the patient's name, their condition, their medication and pharmacy, when we reopen, when they can expect a decision, and the link to their visit worked out from the review hours I have set, so that the right message is sent whether it is midday or 3am and no patient ever sees a blank gap in a message.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-021.1 — Variables
1. Automatic messages fill their variables server-side from the visit record and settings, including {patient_name}, {condition_name}, {medication_name}, {pharmacy_name}, {rx_sent_time}, {rx_ref_number}, {review_eta}, {reopen_time}, {review_hours}, {expiry_time}, {physician_question}, {visit_link}, {refill_link} and {conditions_link}.
2. {visit_link} links to the visit in the patient portal; {conditions_link} to the conditions page; {refill_link} to start a refill visit.

#### AC-EPIC-MSG-US-021.2 — Times From Review Hours
1. {review_eta} is calculated from the submission time and the review hours set in settings (e.g. "by about 9:00am ET").
2. {reopen_time} is the next opening time from the review-hours settings; {review_hours} shows the configured hours (e.g. "7am to 1am ET").
3. A visit or message sent between 1am and 7am ET receives the after-hours template; on a day marked closed it receives the closed-day template.
4. [Needs Clarification — which days the 7am–1am ET review hours apply, and Erica's actual hours (template open item; MOM 2026-11-02 O8).]

#### AC-EPIC-MSG-US-021.3 — No Blank Gaps
1. No patient-facing message ever shows an unfilled variable placeholder.
2. [Needs Clarification — what is sent when a value is missing (e.g. no reference number — "if there is one"): drop the sentence, use alternative text, or route to physician review?]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Variable list; server-side fill | Messaging System Reference §2 (digest L50); New Auto-Response Templates p1 "New variables"; design Templates dialog variable list (inventory L453) (UI) |
| .2 | {review_eta} from review hours; 7am–1am ET; after-hours and closed-day | New Auto-Response Templates p1–3 (A1–A3); Corrections p1 #5; MOM 2026-11-02 O8; MOM 2026-10-29 O10 |
| .3 | No unfilled placeholders; missing values | Messaging System Reference §2 (digest L52); MOM 2026-11-02 §14 [00:50:00] ("if there's a reference number"); transcript 2026-11-02 L273 |

---

# Section: Settings

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — own profile and licences (`/physician/profile`), practice profile, team and role access (`/admin#team`), review hours (`/admin#hours`), Staff patient support, and limits and timers.
- **Workflow:** Super Admin (Erica) signs in → Configuration → Team & access invites a Physician or Staff user and sets the role → the invited user sets a password from the email → each clinician keeps their profile, signature and licences current → review hours and closed days drive the patient after-hours notice and the after-hours / closed-day templates → Staff update patient contact details and pharmacy for patients who call.
- **Roles:** Super Admin (Erica: all configuration and settings), Physician (same clinical access as Erica, with questionnaire and messaging access; cannot modify questionnaires or see analytics or the ledger), Staff (patient information needed to contact the pharmacy; "probably shouldn't have access to… questioners" — not confirmed) (MOM 2026-11-02 §13). Detailed permissions are pending Erica's write-up (A9). The sheet's "Provider" means the clinician user.
- **Confirmed business rules:** user management with three roles is in Phase 1 (MOM 2026-11-02 §13, reverses MOM 2026-10-29 §2 and §13 "no roles and permissions in this version"); Erica can update her own details in the portal (MOM 2026-10-29 §2); review hours are 7am to 1am ET and feed {review_hours} / {reopen_time} (New Auto-Response Templates p1); a visit started outside review hours shows a warning and the questionnaire stays available (MOM 2026-11-02 §8); the patient's current state must be one the physician is licensed in, otherwise a website hard stop (user decision 2026-11-03); the licensure check is required before transmission (EMR Dev Spec §7.3–7.4); clarification closes at 72 h with reminders at 24 h and 48 h (Questions Sheet R24–R25); the refund option shows for 48 h after approval (MOM 2026-11-02 §3).
- **Design-only detail (design capture 2026-11-03, UI evidence):** Profile & licensure (photo, name, credentials, board certification, signature upload, bio, licences table with expiring badges and a "Public" switch); Team & access (Provider / Staff filters, invite with five permission switches); Review hours (30-minute steps, day toggles, timezone, "Hours shown", "ETA shown", closures with dates and internal reason). No practice-profile screen, no Staff patient-edit screen and no limits-and-timers screen exist in the design.
- **Conflicts:** (1) a second Physician user conflicts with "One physician reviews every case. No delegation to NPs or PAs" (Requirements Summary L41); the 2-Nov call is newer and wins, noted for the client. (2) Several settings stories name "Provider", while the 2-Nov call gives all configuration and settings to the Super Admin. (3) EMR Dev Spec §7.1 "Physicians can only access patients assigned to them" vs a shared practice queue — not discussed.
- **Dependencies / downstream:** eligibility (licensed states), public credentials page (EPIC-WEB-US-011), after-hours notice (EPIC-INTAKE-US-019), auto-response templates, work/school note template (signature, NPI, licence), prescriptions (practice contact and fax), audit log, sign-in (EPIC-AUTH-US-004 invite).
- **Gaps:** the per-licence "Show on the public credentials page" switch and the per-approval signature pad are in the design with no story (design audit C-7, C-10); the practice profile has no source listing its fields.

## Story: EPIC-USR-US-001 — Profile
**Summary:** As a Provider, I should be able to view and edit my profile details, including NPI, credentials and the signature image used on notes, so that prescriptions and notes use my current credentials.
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Prescription needs the physician's decision | Requirements Summary L41; story text; design "Staff makes no clinical decisions" (UI) |
| .2 | Physician cannot modify questionnaires or see analytics/ledger | MOM 2026-11-02 §13 [00:45:00–01:00:00]; transcript 2026-11-02 L303 |
| .3 | Staff: patient info for the pharmacy; questionnaire access open ("probably") | MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303 |
| .4 | Role-based access; RBAC at the API layer | Requirements Summary L363; EMR Dev Spec §7.1; design /admin#team permissions (design only); MOM 2026-11-02 A9, O9 |

## Story: EPIC-CFG-US-016 — Review hours and closed days
**Summary:** As a Provider, I should be able to set my review hours and mark days as closed, so that patients are told when their visit or message will be reviewed.
**AC status:** Approved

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
**AC status:** Approved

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
2. Staff see only the patient details their role allows (EPIC-USR-US-005).
3. [Needs Clarification — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9); confirm questionnaire answers are hidden from Staff]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Staff hold patient info to help with the pharmacy | MOM 2026-11-02 §13; transcript 2026-11-02 L303; no design screen (05-matrix-provider L46) |
| .2 | Pharmacy change only before submission | MOM 2026-11-02 §5 [00:15:00]; MOM 2026-11-02 §11 (ScriptSure list) |
| .3 | Resend activation | Story text; Patient AC EPIC-AUTH-US-016.3 (open question) |
| .4 | Changes audit-logged | Story history user-stories.md L124 (SRS US-13.3); EMR Dev Spec §2 AUDIT_LOG, §7.1 |

## Story: EPIC-CFG-US-018 — Manage physician licences
**Summary:** As a Provider, I should be able to keep my licences and their expiry dates up to date and see which are expiring, so that eligibility, approvals and my credentials page stay correct.
**AC status:** Approved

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
**AC status:** Approved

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
- **Roles:** only the Super Admin can change questionnaires; a Physician cannot modify them; Staff "probably shouldn't have access to… questioners" — not confirmed, A9 (MOM 2026-11-02 §13). The stories say "Provider".
- **Confirmed business rules:** questions and new conditions are configurable by the client in the provider portal (MOM 2026-10-26 §14); per-answer logic hard stop / red flag / yellow flag / green flag shown and accepted (MOM 2026-10-29 §13 [01:00:00]); draft / publish with versioning (MOM 2026-10-29 §13); the client's condition sheet (CIF) is the production content (MOM 2026-10-26 §13; 2026-10-29 §13); each red-flag hard stop has an urgency (Urgent Care or Emergency), the highest wins, and the patient is never told which answer triggered it (Questions Sheet R33); some conditions have no red or yellow flags (Questions Sheet R10); clinical text is reproduced verbatim from the CIF (project-context Critical Rules); stored responses are never altered after submission and carry the CIF version (EMR Dev Spec §2).
- **Conflict:** MOM 2026-10-26 §14 (KD 17): new hard-stop / red-flag logic needs a Thinkitive code change; MOM 2026-10-29 design: per-answer flags editable and publishable. Still open (MOM 2026-11-02 A23; digests conflict #9). Client comment on EPIC-CFG-US-001: "Can I create my own questions and add Hard-stops?"
- **Design-only detail:** 18-step list with built-in steps (eligibility, allergies, medication history, treatment preference, review, identity, pharmacy, work/school note, pay); question types Single / Multiple choice, Built-in step, Allergy checklist, Conditional; answer outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen (call 911) each with patient-facing title and message; "Patient preview"; "Published v1.4".
- **Dependencies:** condition catalogue (EPIC-CFG-US-004/006), referral page (In-Person Care Recommendation), queue flags, photos (EPIC-CFG-US-022), eligibility hard stops (EPIC-CFG-US-008).

## Story: EPIC-CFG-US-001 — Build a questionnaire
**Summary:** As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types, show-if rules, answer outcomes (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit) with the message the patient sees, and photo requirements, so that intake changes need no developer.
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
- **Confirmed business rules:** charged the configured visit price (acute $39.99; refill price open — $49.99 Requirements Summary L67 vs $39.99 Dev Spec/design) only when the clinician approves and issues a prescription; not approved = not charged (Questions Sheet R5); prescription transmitted only after a successful payment (MOM 2026-10-29 §14; 2026-11-02 §4); refunds full amount for now; option visible 48 h after approval; reasons duplicate visit and prescription not received at the pharmacy; dissatisfaction is not a reason (MOM 2026-11-02 §3); no automatic refunds (Questions Sheet R6); the receipt shows refund information when applicable (Questions Sheet R15).
- **Conflicts:** Questions Sheet R6 (refunds via customer support, approved and initiated only by an authorised administrator) vs MOM 2026-11-02 §3 (patient requests in the portal, provider approves). The user decided on 2026-11-03 for the portal request and provider decision. The Questions Sheet "administrator" also overlaps with the Super Admin-only ledger.
- **Design-only detail:** Refunds tab, Issue refund dialog (search charged visits, amount, reason, internal note), "Card details updated" badge with card and amount, "Payment failed · Waiting for approval", case "Payment $39.99 charged · Issue refund", audit entries "Card charged" with transaction IDs.
- **Dependencies:** payment vendor (Stripe first choice, pending A3), patient Payments and receipts (EPIC-PAY-US-007/010/011), notifications, audit log Billing & refunds, Dashboard revenue.
- **Gap:** no transaction history screen and no provider card-entry or charge-updated-card control in the design (design audit 05-matrix-provider L32, L46).

## Story: EPIC-PAY-US-001 — Visit payment status
**Summary:** As a Provider, I should be able to see the payment status of each visit, so that I know which visits have been charged.
**AC status:** Approved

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

## Story: EPIC-PAY-US-002 — Issue a refund (review patient refund requests)
**Summary:** As a Provider, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive.
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-003.1 — Access
1. The Super Admin can open the transaction history (ledger); a Physician cannot.
2. [Needs Clarification — Erica excluded only the Physician from the ledger (MOM 2026-11-02 §13); confirm whether Staff can open it. Detailed permissions pending A9]
3. [Needs Clarification — the story actor "Provider" conflicts with the Physician ledger restriction (MOM 2026-11-02 §13)]

#### AC-EPIC-PAY-US-003.2 — Transactions and Refunds
1. The history lists every charge and refund, each with its transaction ID.
2. The list can be filtered by date range.
3. [Needs Clarification — the columns (date, visit, amount, card, status), whether failed charges are listed, and any export are not stated; the design has no transaction history screen]
4. [Needs Clarification — reconciliation: whether totals (charged, refunded, net) are shown for the selected range and must match the Dashboard revenue figures]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Ledger: Super Admin yes, Physician no; Staff open | MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303 |
| .2 | Revenue reporting by date range; transaction IDs | Requirements Summary L386; design audit log "Card charged … transaction ID" (UI); Questions Sheet R15 (transaction ID) |
| .2 | Reconcile revenue (totals open) | Story text; no source for totals |

## Story: EPIC-PAY-US-004 — Price configuration [Removed]
AC not written — sheet cell left blank. Price per condition is in EPIC-CFG-US-005 (design audit 08-duplicates).

## Story: EPIC-PAY-US-008 — Enter card for a patient
**Summary:** As Staff or a Provider, I should be able to enter a patient's card in secure fields in the Provider Portal when the patient calls the clinic, so that the patient can complete the visit.
**AC status:** Approved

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
**AC status:** Approved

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

## Story: EPIC-PAY-US-013 — Issue a refund (provider-initiated)
**Summary:** As a Provider, I should be able to refund a charged visit myself with a reason and internal note, so that a known error is corrected without waiting for the patient.
**AC status:** Approved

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

---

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Libraries; list, filter, search | SRS US-14.7; design /admin#libraries (06-matrix-config row "Content libraries", UI); MOM 2026-10-29 §13 ("content libraries"); design audit 08-duplicates L60 |
| .2 | Template fields, types, variables; auto-reply escalation open | MOM 2026-11-02 §14 [00:45:00–00:55:00], A7, O7; Messaging System Reference digest §1, §2 (17 variables; "No patient-facing UI should ever display unfilled variable placeholders"); SRS US-14.7 validation (unknown variable); design "New template" (UI) |
| .3 | Pharmacy note ≤210 characters | project-context Critical Rules ("Pharmacy note"); Requirements Summary L365; SRS US-14.7 validation |
| .4 | Preview, version history, new items only | Story text; SRS US-14.7 AC; design audit 08-duplicates L60 (no FAQ/legal/consent/AVS editing) |

## Story: EPIC-CFG-US-024 — Edit patient-facing documents
**Summary:** As a Provider, I should be able to edit the FAQ with preview and version history, so that patient-facing documents stay current without a release.
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-002.1 — Sign In
1. The Provider Portal sign-in page shows Email, Password and a Forgot password link (EPIC-AUTH-US-003).
2. An active user who enters a correct email and password continues to the second-factor step (EPIC-AUTH-US-001).
3. A wrong email or password does not sign the user in.
4. A disabled user cannot sign in.
5. Every sign-in is recorded in the audit log.
6. [Needs Clarification — SRS proposes (US-3.3, applied to providers by US-3.6) the error text "Email or password is incorrect." without revealing which field was wrong, and landing on the page requested or the portal home after sign-in; confirm for provider users with Dr. Perez.]
7. [Needs Clarification — failed attempts: SRS proposes locking the account for 15 minutes after 5 failed attempts with "Too many attempts. Try again in 15 minutes or reset your password." (Thinkitive SRS only); confirm for provider users.]

#### AC-EPIC-AUTH-US-002.3 — Sign Out
1. Sign out is available from the header menu.
2. Signing out ends the session. Pressing Back or opening a portal URL afterwards shows the sign-in page, not portal data.
3. Sign-out is recorded in the audit log.
4. Automatic sign-out after inactivity is EPIC-AUTH-US-011.

#### AC-EPIC-AUTH-US-002.4 — Role-Based Access After Sign-In
1. After sign-in the user sees only what the role allows. A Physician cannot see analytics or the ledger.
2. [Needs Clarification — full permissions per role pending Erica's write-up (A9), including whether Staff can see prescribing actions (no source states it; MOM 2026-11-02 §13).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Email/password, mandatory 2FA, disabled users, sign-ins audited | SRS US-3.6 (FR, AC); SRS US-3.3 validations (labelled SRS); story notes (user-stories.md L156) |
| .1 | 5 attempts / 15-minute lock (proposed, open) | SRS US-3.3 validations (Thinkitive only, no client source) |
| .3 | Sign out; audit entry | SRS US-3.3 AC; design header menu "Sign out → Signed out of the physician portal" (05-matrix-provider L43, UI); design audit log "Signed out" entry (06-matrix-config row "Audit coverage", UI); merged EPIC-AUTH-US-013 |
| .4 | Role limits | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9; SRS US-3.6 AC |

## Story: EPIC-AUTH-US-003 — Forgot Password
**Summary:** As a Provider or Staff, I should be able to reset my password by email when I forget it, so that I can regain access without support.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-003.1 — Request a Reset Link
1. Forgot password on the sign-in page asks for the user's email address.
2. After submit, the same confirmation message shows whether or not a provider-portal account exists for that email.
3. A reset link is emailed only when an active account exists for that email.
4. [Needs Clarification — the confirmation message text; no source gives it.]

#### AC-EPIC-AUTH-US-003.2 — Set a New Password
1. The link opens a screen with new and confirm password fields.
2. The new password and its confirmation must match and meet the password rule; otherwise the password is not changed.
3. After a reset the user signs in with the new password, and the old password no longer works. The second factor is still required.
4. [Needs Clarification — SRS proposes (patient stories US-3.2, US-3.4 only) a password of at least 8 characters including a capital letter, a number and a symbol; the mismatch message "Passwords don't match."; a reset link valid for 60 minutes that works once; and the expired-link message "This link has expired. Request a new one." Confirm for provider users.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Same message whether or not the email exists | SRS US-3.4 (patient; labelled SRS); Patient AC-EPIC-AUTH-US-006.1 |
| .2 | Password rules, 60-minute single-use link (proposed, open) | SRS US-3.2, US-3.4 (patient); Patient AC-EPIC-AUTH-US-006.2–.3; 2FA SRS US-3.6 |

## Story: EPIC-AUTH-US-004 — Set Password
**Summary:** As a Provider or Staff, I should be able to set my password from my invitation, so that I can activate my account.
**AC status:** Approved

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
1. An expired invitation cannot be used to set a password.
2. The Super Admin can resend an invitation.
3. [Needs Clarification — how long an invitation stays valid; SRS proposes the message "This invite has expired. Ask the practice owner to resend it." (Thinkitive SRS only); confirm for provider users.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Invite from Team & access | SRS US-3.6, US-14.9; design /admin#team "Send invite — They get an email invite to set a password" (06-matrix-config row "Team & access", UI); MOM 2026-11-02 §13 (user management in Phase 1) |
| .2 | Invited → Active | SRS US-3.6 entity (status Invited, Active, Disabled) |
| .3 | Expired invite text; resend | SRS US-3.6 validations; SRS US-14.9 FR (resend) |

## Story: EPIC-AUTH-US-011 — Sign out after inactivity
**Summary:** As a Provider or Staff, I should be able to be signed out automatically after a period of inactivity, so that an unattended session cannot expose patient records.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-011.1 — Idle Timeout
1. A provider-portal session with no activity for the set idle period ends automatically.
2. After the timeout, any portal action or page refresh shows the sign-in page and no patient data.
3. [Needs Clarification — the idle period: the EMR Dev Spec §7.1 says 4 hours for physicians, while the SRS and the story notes say 30 minutes; confirm the value and whether it is set in Configure limits and timers (EPIC-CFG-US-021).]
4. [Needs Clarification — unsaved work: whether a warning is shown before the timeout, whether the user can extend the session, and what happens to an unsaved chart note or prescription edit.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Idle sign-out; value conflict | EMR Dev Spec §7.1 (digests/emr-dev-spec.md L183, "physician 4 hours"); SRS US-3.6 FR and NFR ("30 min provider"); story notes (user-stories.md L159); dev-feedback review.md L20; SRS US-3.6 ("all sign-ins audited") |
| .1 | Warning / unsaved work | No source |

## Story: EPIC-AUTH-US-012 — Change Password
**Summary:** As a Provider or Staff, I should be able to change my password from within the Provider Portal, so that I can keep my account secure.
**AC status:** Approved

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-AUTH-US-001.1 — Mandatory Second Factor
1. Every provider-portal user (Super Admin, Physician, Staff) must complete a second factor after a correct email and password.
2. There is no setting to turn the second factor off.
3. Sign-in is not completed and no portal data is shown until the correct code is entered.
4. [Needs Clarification — the second-factor method (SMS code, email code or authenticator app) (dev-feedback 2026-11-04).]

#### AC-EPIC-AUTH-US-001.2 — Wrong or Expired Code
1. A wrong code does not complete sign-in and the user can try again.
2. [Needs Clarification — SRS proposes (patient 2FA story US-3.5 only) the message "That code isn't right." and a 10-minute code expiry; confirm for provider users. The number of wrong codes allowed is not stated.]
3. [Needs Clarification — re-authentication: the EMR Dev Spec §7.1 requires re-authentication before approving a prescription; confirm whether this is a second-factor prompt and which story owns it.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 2FA mandatory for provider users, no toggle | SRS US-3.6 ("Two-factor is mandatory") and NFR ("provider 2FA mandatory"); MOM 2026-10-29 §10 [00:30:00], A9 (2FA not optional); transcript 2026-10-29 L367; story notes "Mandatory for all provider users"; EMR Dev Spec §7.1 ("MFA recommended", conflict) |
| .2 | Wrong code text, 10-minute expiry (proposed, open) | SRS US-3.5 validations (patient; Thinkitive only) |
| .2 | Re-authentication before approving | EMR Dev Spec §7.1 (digests/emr-dev-spec.md L184) |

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
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-AUDIT-US-001.1 — Events Recorded
1. An audit entry is written for every view of patient data (record access), including opening a case or a patient record.
2. An audit entry is written for every change of patient data.
3. An audit entry is written for every clinical decision: approve, reject, refer, request clarification, escalate, chart signed.
4. An audit entry is written for every prescription sent, changed or cancelled. The original prescription is kept.
5. An audit entry is written for every charge (successful or failed), every refund request and decision, and every refund.
6. An audit entry is written for every sign-in and sign-out.
7. An audit entry is written for every configuration change and publish.
8. Actions by patients and by the system (e.g., automatic decline, card charged by the system) are recorded as well as provider actions.
9. [Needs Clarification — whether failed sign-in attempts are also recorded.]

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
**AC status:** Approved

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
**AC status:** Approved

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
**AC status:** Approved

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

---

# Section: Platform & Non-Functional

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** platform-wide security, storage, retention, device and browser requirements. They apply to the website, Patient Portal and provider portal, not to one screen.
- **Workflow:** every request travels over TLS → the server checks the user's role and record access → PHI is read from encrypted storage (database, file storage) → documents are served through short-lived signed links → card data goes only to the payment processor → records are kept for the retention period and are never hard-deleted from the UI.
- **Roles:** Patient, Super Admin (Erica), Physician, Staff (MOM 2026-11-02 §13). Physician cannot modify questionnaires or see analytics or the ledger; Staff "probably shouldn't have access to… questioners" (not confirmed); detailed permissions pending Erica's write-up (A9, O9).
- **Confirmed business rules:**
  - HIPAA-eligible hosting with an executed BAA before launch; encryption in transit and at rest; role-based access separating patient, physician and administrator; audit logging of all PHI access (Requirements Summary §6 Cross-cutting).
  - TLS 1.2 minimum, no HTTP in production, HSTS, SSL database connections; database and S3 encryption at rest (EMR Dev Spec §7.1).
  - RBAC enforced at the API layer, not just the UI; patients reach only their own records; admin access logged (EMR Dev Spec §7.1).
  - Uploaded documents in S3 with server-side encryption, signed URLs expiring after 15 minutes, never public URLs (EMR Dev Spec §8.4 File storage).
  - Retention: medical records 7 years minimum from last patient contact, soft delete; ID and lab uploads 7 years, S3 versioning, no direct deletion from the UI; SMS logs 1 year minimum with content and delivery status (EMR Dev Spec §7.2).
  - Card details never stored by Ecura; tokenised by the processor (EMR Dev Spec §6.2; Requirements Summary §6 Payment).
  - Nothing is stored for a visitor who hits a hard stop (MOM 2026-10-26 §3).
  - Mobile-friendly / mobile-first (Dr. Perez: transcript 01-18-aug L335; client vision doc L75, L192; EMR Dev Spec §8.4 Frontend).
- **Thinkitive-only values (SRS Phase 1 NFR p66, not stated by Dr. Perez):** AES-256 at rest; 375 px minimum width; WCAG 2.1 AA; latest two versions of Chrome, Safari, Edge, Firefox plus iOS Safari and Android Chrome; PCI SAQ A.
- **Conflicts:**
  - Access scope: EMR Dev Spec §7.1 "Physicians can only access patients assigned to them" vs MOM 2026-11-02 §13, where a second Physician has "the same as Erica" clinical access (questionnaire and messaging).
  - Payment hold: EMR Dev Spec §6.2 creates a PaymentIntent at CIF submission (requires_capture, an authorization hold) vs project-context Critical Rules "no pre-authorisation hold that reads as a charge" (already open in Patient Portal AC-EPIC-PAY-US-005.1).
  - Document deletion: Patient Portal AC (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007) lets the patient "retake or delete" a photo while uploading; EPIC-NFR-US-003 says documents are "never deletable from the user interface".
  - Audit log retention: EMR Dev Spec §7.2 "Permanent — never purged" vs EPIC-AUDIT-US-008 "at least 6 years" (Audit Logs section; noted here, not resolved here).
  - Provider session timeout: EMR Dev Spec §7.1 4 hours vs SRS NFR p66 30 minutes (belongs to EPIC-AUTH-US-011; noted only).
- **Dependencies / downstream:** user roles (EPIC-USR-US-003, EPIC-USR-US-005), audit log (EPIC-AUDIT-US-001, -008), payments (EPIC-PAY-US-005, -008, -012), identity verification and photo uploads (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007), SMS (EPIC-NOTIF-US-002, EPIC-INT-US-004), chart notes (locked after approval, EMR Dev Spec §7.4).
- **Gaps:** these SRS NFRs have no story in this section: HIPAA hosting and BAA register, availability (99.5% monthly uptime, intake open 24/7), performance (pages under 3 s on 4G, queue updates within 10 s), PHI in payment descriptions and email subject lines, Phase 3 readiness, versioned JSON API (EMR Dev Spec §8.4 Backend). Not covered below.

## Story: EPIC-NFR-US-002 — Encryption
**Summary:** As a Patient, I should have all my health information encrypted in transit (TLS 1.2 or higher with HSTS) and at rest in the database and file storage, so that my data cannot be read if intercepted or stolen.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-002.1 — Encryption in Transit
1. Every website, Patient Portal, provider portal and API endpoint is served over HTTPS with TLS 1.2 or higher; connections offering only TLS 1.1 or lower are refused.
2. No endpoint in production serves content over plain HTTP.
3. Every HTTPS response carries a Strict-Transport-Security (HSTS) header.
4. Connections from the application to the database use SSL.
5. [Needs Clarification — whether a plain-HTTP request is redirected to HTTPS or refused; the HSTS max-age and whether subdomains are included]

#### AC-EPIC-NFR-US-002.2 — Encryption at Rest
1. All PHI stored in the database is encrypted at rest (database or storage-level encryption enabled).
2. All uploaded files (ID, selfie, clinical photos, prescription bottle photos, lab documents) are stored with server-side encryption enabled.
3. Database backups and the read replica are encrypted.
4. [Needs Clarification — the encryption standard: SRS states AES-256 (design footer also shows "256-bit encryption"); EMR Dev Spec allows SSE-S3 or SSE-KMS. Confirm the required algorithm and key management (provider-managed or customer-managed keys)]
5. [Needs Clarification — the platform must run on HIPAA-eligible infrastructure with an executed BAA before launch (Requirements Summary §6); confirm whether that is verified under this story or a separate story]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | TLS 1.2 minimum, no HTTP in production, HSTS, SSL DB connections | EMR Dev Spec §7.1 (doc-text L405); Requirements Summary §6 Cross-cutting (L363); SRS NFR p66 (srs-text L2097) |
| .2 | DB and S3 encrypted at rest; backups / replica | EMR Dev Spec §7.1 (doc-text L404), §8.4 Database and File storage (L455–L456); AES-256 SRS NFR p66 only; "256-bit encryption" design capture 2026-11-03 activation screen (inventory L92, design only) |

## Story: EPIC-NFR-US-003 — Document Storage
**Summary:** As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored encrypted, served only through links that expire within 15 minutes, never deletable from the user interface and kept for at least 7 years, so that my documents stay private and available.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-003.1 — Private Encrypted Storage
1. Uploaded ID (front and back), selfie, clinical photos, prescription bottle photos and lab documents are stored in private file storage with server-side encryption.
2. No uploaded document is reachable through a public URL; a request for a stored file without a valid signed link is refused.

#### AC-EPIC-NFR-US-003.2 — Expiring Links
1. A document is shown or downloaded only through a signed link generated for the signed-in user who is allowed to see it.
2. A signed link stops working 15 minutes after it is generated; opening it after that returns an access error, not the file.
3. Each view or download of an ID document or lab document is logged in the audit log (see EPIC-AUDIT-US-001).

#### AC-EPIC-NFR-US-003.3 — No Deletion from the UI
1. No screen in the Patient Portal or provider portal offers a delete action for a stored document.
2. File storage keeps earlier versions of each document (versioning enabled), so an overwritten file can be recovered.
3. [Needs Clarification — the Patient Portal AC let the patient "retake or delete" a photo during upload (AC-EPIC-IDV-US-001.2, AC-EPIC-INTAKE-US-007.2, AC-EPIC-FUL-US-007.3). Confirm that removing a photo before the visit is submitted is allowed and that the rule applies once the document is saved to the record]
4. [Needs Clarification — when a patient replaces ID or selfie at re-verification (after 2 years), whether the earlier ID is kept as a prior version]

#### AC-EPIC-NFR-US-003.4 — Retention
1. Stored documents are kept for at least 7 years.
2. [Needs Clarification — whether the 7 years run from upload or from the last patient contact (as for medical records); the EMR Dev Spec names only ID documents and lab uploads — confirm selfie, clinical and bottle photos follow the same rule; what happens after the period]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | S3, server-side encryption, never public URLs | EMR Dev Spec §8.4 File storage (doc-text L456), §6.5 (encrypted S3 URL); SRS NFR p66 "files in private storage" |
| .2 | Signed URLs expire after 15 minutes; document views logged | EMR Dev Spec §8.4 File storage (L456); SRS NFR p66; EMR Dev Spec §7.1 Audit logging (L407) |
| .3 | No direct deletion from UI; S3 versioning | EMR Dev Spec §7.2 Uploaded documents (L414); re-verification after 2 years §6.5; delete-before-submit conflict: Patient Portal AC EPIC-IDV-US-001 (L671), EPIC-INTAKE-US-007.2 (L1017), EPIC-FUL-US-007 (L1132) |
| .4 | 7 years minimum | EMR Dev Spec §7.2 (L414); PRD p20 §11.2 (via coverage audit REQ-BA-154) |

## Story: EPIC-NFR-US-004 — Card Data
**Summary:** As a Patient, I should have my card details handled only by the payment processor as a token, never stored by Ecura, so that my payment data is never exposed.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-004.1 — Card Entry Through the Processor
1. Card number, expiry and CVC are entered only in the payment processor's secure fields, in the Patient Portal and when a provider enters a card for a patient (EPIC-PAY-US-008).
2. Card number and CVC are never sent to or through Ecura servers.
3. The payment screen states that Ecura Health does not store the card number.
4. [Needs Clarification — the exact copy; the client prototypes use "Encrypted and processed securely. Ecura Health does not store your card number."]

#### AC-EPIC-NFR-US-004.2 — What Ecura Stores
1. Ecura stores only the processor token for a card, with card brand, last 4 digits and expiry (and billing ZIP if collected).
2. No Ecura database table, log, audit entry or export contains a full card number or CVC.
3. Screens that show a saved card show only brand, last 4 digits and expiry.

#### AC-EPIC-NFR-US-004.3 — Charges Use the Token
1. Charges and refunds are made by the processor against the stored token; Ecura keeps its own record of each charge amount and processor payment reference.
2. [Needs Clarification — PCI scope: SRS states PCI SAQ A (processor-hosted fields only); confirm with the chosen processor (vendor pending, MOM 2026-11-02 O1)]
3. [Needs Clarification — EMR Dev Spec creates a PaymentIntent with status requires_capture at CIF submission (an authorization hold); project-context and the calls say no hold that reads as a charge. Hold or no hold? (open in Patient Portal AC-EPIC-PAY-US-005.1)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Processor secure fields; card data never touches Ecura servers; staff can add a card | SRS US-5.4 p28–29 (srs-text L940–L955, Thinkitive SRS); EMR Dev Spec §6.2 (doc-text L376); prototypes digest L740 (client prototype copy) |
| .2 | Token, brand, last 4, expiry only | SRS US-5.4 entity Payment Method; Requirements Summary §6 Payment; PRD L372 "Tokenised; card numbers never stored" |
| .3 | Own charge records; SAQ A; hold conflict | EMR Dev Spec §6.2 Revenue reporting (doc-text L380); SRS NFR p66 Payments; MOM 2026-11-02 §10, O1; project-context Critical Rules |

## Story: EPIC-NFR-US-005 — Access Control
**Summary:** As a Patient, I should be able to reach only my own records, with every permission enforced on the server and admin access logged, so that no other user can read my data through the interface or the API.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-005.1 — Patients Reach Only Their Own Records
1. A signed-in patient can open only their own visits, messages, documents, prescriptions, payments and account.
2. Changing a record ID in a portal URL or API request to another patient's record returns an access error and no data.
3. A patient account cannot call any provider portal or admin API.

#### AC-EPIC-NFR-US-005.2 — Server-Side Enforcement
1. Every API request is checked on the server for the user's role and their right to the requested record; hiding a button or menu in the UI is not the only control.
2. A request without a valid session returns an authentication error and no data.
3. A provider portal user calling an API outside their role's permissions gets an access error and no data.
4. [Needs Clarification — role permissions: Physician cannot modify questionnaires or see analytics or the ledger; Staff "probably shouldn't have access to… questioners" (not confirmed); the full list is pending Erica's write-up (MOM 2026-11-02 A9, O9; see EPIC-USR-US-005)]

#### AC-EPIC-NFR-US-005.3 — Access Is Logged
1. Every access to PHI is logged in the audit log, including reading a visit, viewing a patient record, downloading a lab document and viewing an ID document (see EPIC-AUDIT-US-001).
2. Every action taken by an admin (Super Admin) account is logged.
3. [Needs Clarification — Physician Scope: EMR Dev Spec: "Physicians can only access patients assigned to them"; MOM 2026-11-02 §13: a second Physician has the same clinical access as Erica. Confirm whether Physicians see all patients or only assigned ones, and how a patient is assigned]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patients access only their own records | EMR Dev Spec §7.1 Access controls (doc-text L406); Requirements Summary §6 Cross-cutting |
| .2 | RBAC at the API layer; role limits | EMR Dev Spec §7.1 (L406); MOM 2026-11-02 §13 [00:45:00–01:00:00], A9, O9 |
| .3 | PHI read access logged; admin access logged | EMR Dev Spec §7.1 Audit logging (L407), Access controls (L406); Requirements Summary §6 |
| .3 | Assigned-patient rule vs same access as Erica | EMR Dev Spec §7.1 (L406); MOM 2026-11-02 §13 |

## Story: EPIC-NFR-US-006 — Record Retention
**Summary:** As a Super Admin, I should have medical records and chart notes kept for at least 7 years from the last patient contact with soft delete only, and SMS content and delivery logs kept for at least 1 year, so that Ecura meets record-keeping law.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-006.1 — Medical Records and Chart Notes
1. Medical records (patient record, visits, questionnaire responses, chart notes, prescriptions) are kept for at least 7 years from the patient's last contact.
2. A patient's last-contact date is recorded so the retention period can be calculated.
3. Signed chart notes stay locked; retention does not allow them to be edited.
4. [Needs Clarification — some states require longer than 7 years (EMR Dev Spec §7.2); which states and periods apply, and whether the longest period is used for all patients]
5. [Needs Clarification — what happens when the period ends (kept, archived or purged) and who approves it]

#### AC-EPIC-NFR-US-006.2 — Soft Delete Only
1. No user, including the Super Admin, can permanently delete a patient record from the UI.
2. Removing a patient sets the record inactive; the medical record stays stored and readable by permitted roles.
3. [Needs Clarification — whether an inactive patient can still sign in or be found in patient search]

#### AC-EPIC-NFR-US-006.3 — SMS Logs
1. The exact content and delivery status of every SMS sent are stored.
2. SMS logs are kept for at least 1 year.
3. [Needs Clarification — EMR Dev Spec notes that TCPA may require longer than 1 year; confirm the period]

#### AC-EPIC-NFR-US-006.4 — Hard-Stopped Visitors
1. No record is created for a visitor who hits a hard stop, so nothing is retained for them.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 7 years from last contact; state variation; chart notes locked | EMR Dev Spec §7.2 Medical records (doc-text L412), §7.4 chart notes locked; SRS Open Issues p67 "kept per state law" |
| .2 | Soft delete (is_active = FALSE), not hard delete | EMR Dev Spec §7.2 (L412); SRS p67 "deleted accounts keep the medical record" |
| .3 | SMS content and delivery status, 1 year minimum | EMR Dev Spec §7.2 SMS logs (L415), §6.3 Delivery (L384) |
| .4 | No data stored on hard stop | MOM 2026-10-26 §3 [00:05:00–00:10:00] |

## Story: EPIC-NFR-US-007 — Responsive Design
**Summary:** As a Patient, I should be able to use the website and Patient Portal on a phone from 375 px wide, with camera capture for ID, selfie, bottle and clinical photos, and as a Provider use the key review screens on a phone, so that visits can be completed anywhere.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-007.1 — Website and Patient Portal on a Phone
1. Every website and Patient Portal screen renders correctly and every action can be completed at a viewport width of 375 px, as well as on tablet and desktop.
2. A patient can complete the whole visit on a phone: eligibility, account creation, questionnaire, uploads, pharmacy, card, submit, messages and payments.
3. [Needs Clarification — 375 px is from the Thinkitive SRS; Dr. Perez asked for "mobile friendly" / "mobile-first" without a width. Confirm 375 px as the minimum and the tablet and desktop widths to test]

#### AC-EPIC-NFR-US-007.2 — Camera Capture
1. On a phone, each upload for ID front, ID back, selfie, prescription bottle photos and clinical photos offers the device camera as well as choosing a file.
2. A photo taken with the camera goes through the same preview and retake steps as an uploaded file (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007).

#### AC-EPIC-NFR-US-007.3 — Provider Screens on a Phone
1. A provider can sign in to the provider portal on a phone.
2. [Needs Clarification — which provider portal screens are the "key review screens" that must work on a phone (dev feedback 2026-11-04); Dr. Perez's vision says "patients and I" use it on phones or tablets]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Mobile friendly; 375 px | Transcript 01-18-aug L335 (Dr. Perez "mobile friendly"); client vision doc L75, L192; EMR Dev Spec §8.4 Frontend (doc-text L457); SRS NFR p66 and US-1.1 AC4 (375 px, Thinkitive SRS) |
| .2 | Camera capture for ID, selfie, bottle, clinical photos | SRS NFR p66 Mobile; Patient Portal AC EPIC-IDV-US-001 (L671), EPIC-INTAKE-US-007 (L1017), EPIC-FUL-US-007 (L1132) |
| .3 | Key provider screens usable on phone | SRS NFR p66; PRD §11.2 (via coverage audit REQ-BA-149); dev feedback review.md L22 |

## Story: EPIC-NFR-US-008 — Accessibility & Browsers
**Summary:** As a Patient, I should be able to use the website and portal to WCAG 2.1 AA on the latest two versions of Chrome, Safari, Edge and Firefox and on iOS Safari and Android Chrome, so that the service is usable by everyone.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-008.1 — WCAG 2.1 AA
1. Website and Patient Portal screens meet the WCAG 2.1 Level A and AA success criteria.
2. Every flow (eligibility, account, questionnaire, uploads, pharmacy, payment, messages) can be completed with a keyboard only and with a screen reader.
3. Form fields have labels, errors are announced in text, and images that carry meaning have text alternatives.
4. [Needs Clarification — WCAG 2.1 AA is from the Thinkitive SRS only; confirm with Dr. Perez, whether the provider portal is in scope, and whether an accessibility audit report is a deliverable]

#### AC-EPIC-NFR-US-008.2 — Supported Browsers
1. The website and portals work on the latest two versions of Chrome, Safari, Edge and Firefox on desktop.
2. The website and Patient Portal work on iOS Safari and Android Chrome.
3. [Needs Clarification — the browser list is from the Thinkitive SRS only; which iOS and Android versions; what an unsupported browser shows]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | WCAG 2.1 AA | SRS NFR p66 Accessibility (srs-text L2114, Thinkitive SRS); no client source found |
| .2 | Latest two Chrome, Safari, Edge, Firefox; iOS Safari, Android Chrome | SRS NFR p66 Browsers (srs-text L2115–L2116); no client source found |

---

# Section: Third party Integrations

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** external services — payment processor, e-prescribing partner, transactional email, SMS, maps / pharmacy directory.
- **Workflow:** patient picks a pharmacy (ScriptSure directory, located with Google Maps) → saves a card with the processor → submits → Physician approves → card charged through the processor → prescription sent through ScriptSure → patient told by SMS (Twilio) and email (AWS SES). Referred patients see nearby urgent cares.
- **Roles:** Patient (receives messages, chooses pharmacy, pays); Physician (sends prescriptions); Super Admin (Erica — vendor choice, ledger). Staff role in these flows not stated.
- **Confirmed business rules:**
  - SMS via Twilio and email via AWS SES (MOM 2026-10-29 §1 decision 1).
  - ScriptSure accepted for e-prescribing if it fits the workflow (MOM 2026-10-29 §1 decision 2; research and demo still open, MOM 2026-11-02 A17).
  - Stripe is the client's first choice; final payment vendor with Erica (MOM 2026-11-02 §10, A3, O1); alternatives Square, CardConnect, Stax.
  - Prescription is sent only after a successful payment; failed payment sends nothing and alerts the patient (MOM 2026-11-02 §4).
  - Pharmacies = ScriptSure-registered pharmacies near the patient's current location (Google Maps), different-address option, home-address fallback, about 5–10 miles, mail order regardless of location, no partner pharmacies (MOM 2026-11-02 §11).
  - Medication list = Erica's CIF list, linked to ScriptSure by NDC ID; no controlled medications, no EPCS (MOM 2026-11-02 §12).
  - Patients cannot print the prescription; e-prescription only (MOM 2026-11-02 §5).
  - Referral page: primary care plus at least two urgent cares near the patient's current device location (MOM 2026-10-29 §12).
  - SMS: no PHI, fixed templates, max 3 per patient per 24 h, STOP honoured immediately (EMR Dev Spec §6.3; project-context Critical Rules).
- **Conflicts:**
  - Email vendor: AWS SES (MOM 2026-10-29) vs SendGrid (project-context Tech Stack; PRD L374; original sheet vendor). The newer call wins; project-context is out of date.
  - Order of charge and transmission: EMR Dev Spec §6.1 "If e-prescription transmission fails… Patient is NOT charged" (transmit, then charge) vs MOM 2026-11-02 §4 "prescription sent only after a successful payment" (charge, then transmit).
  - e-Prescribing vendor: EMR Dev Spec §6.1 recommends Dosespot or DrFirst; project-context says DoseSpot or DrFirst [TBD]; the call chose ScriptSure (newer wins).
- **Dependencies / downstream:** EPIC-PAY-US-005/-008/-012/-013, EPIC-ERX-US-004/-005/-006/-007/-011, EPIC-FUL-US-001/-009, EPIC-NOTIF-US-002/-003/-006, EPIC-REF-US-002/-004, EPIC-NFR-US-004, EPIC-NFR-US-006 (SMS logs). BAAs with every vendor handling PHI (EMR Dev Spec §7.1).
- **Gaps:** urgent-care data source and denied-location fallback not discussed (MOM 2026-11-02 O10); missing or discontinued NDC in ScriptSure (O12); EPIC-INT-US-005 (PDF generation) is not in this section's input file and is not covered here.

## Story: EPIC-INT-US-001 — Credit card processor
**Summary:** As a Patient, I should be able to have my saved card charged securely by a payment processor, so that I pay only for approved care.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-INT-US-001.1 — Processor
1. Card saving, charges and refunds run through one payment processor that is Stripe or a HIPAA-eligible equivalent approved by Ecura.
2. [Needs Clarification — final vendor: Stripe is Erica's first choice; Square, CardConnect and Stax are backups; decision pending with Erica (MOM 2026-11-02 A3, O1). Payments development depends on it]

#### AC-EPIC-INT-US-001.2 — Charge Only on Approval
1. Saving a card at intake does not charge it.
2. The saved card is charged through the processor only when the Physician approves the visit.
3. No charge is made for a hard stop, red-flag referral, rejection, referral or expired visit.
4. The prescription is sent only after the charge succeeds.
5. [Needs Clarification — authorization hold at submission (EMR Dev Spec PaymentIntent requires_capture) or no hold (project-context); see AC-EPIC-NFR-US-004.3]

#### AC-EPIC-INT-US-001.3 — Failures, Refunds and Records
1. When a charge fails, no prescription is sent and the patient gets an alert explaining that the prescription was not sent and asking them to update the payment method.
2. After a failed charge, either the provider charges the updated card (EPIC-PAY-US-012) or the patient pays from the portal and the provider is notified.
3. Refunds are issued through the processor for the full amount (EPIC-PAY-US-002, EPIC-PAY-US-013).
4. Every charge and refund is stored in Ecura's own records with the amount and processor reference; processor webhook events are logged in the audit log.
5. Card data is handled only as a processor token (EPIC-NFR-US-004).

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Stripe or HIPAA-eligible equivalent; vendor pending | Requirements Summary §6 Payment (L367–L368); MOM 2026-10-29 §1 [00:00:00], O1; MOM 2026-11-02 §10 [00:30:00], A3, O1; transcript 2026-11-02 L180–L187 |
| .2 | Charge on approval only; no charge on decline; Rx after payment | Requirements Summary §6 Payment; MOM 2026-11-02 §4 [00:10:00–00:15:00]; project-context Critical Rules |
| .3 | Failed payment alert and recovery; full refund; own records; webhooks logged | MOM 2026-11-02 §4 [00:15:00], §3 [00:05:00–00:10:00]; EMR Dev Spec §6.2 (doc-text L376–L380) |

## Story: EPIC-INT-US-002 — E-prescriptions
**Summary:** As a Physician, I should be able to send prescriptions through a Surescripts-certified e-prescribing partner, so that pharmacies receive them electronically.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-INT-US-002.1 — Partner
1. Prescriptions are sent through ScriptSure, a Surescripts-certified e-prescribing partner.
2. [Needs Clarification — ScriptSure was accepted "as long as it works with the flow"; Thinkitive's research and demo are still open (MOM 2026-10-29 A1, carried as 2026-11-02 A17)]

#### AC-EPIC-INT-US-002.2 — Transmission
1. On approval, the system sends the prescription to the partner with patient demographics, prescriber NPI, medication name, sig, quantity, refills and the pharmacy NCPDP ID.
2. Prescriptions can be routed to retail and mail-order pharmacies.
3. The partner's transmission confirmation and reference number are stored on the visit.
4. Prescriptions are sent only electronically; the patient cannot print or download the prescription itself.
5. Only non-controlled medications are prescribed; no EPCS or identity proofing for controlled substances is set up.

#### AC-EPIC-INT-US-002.3 — Transmission Failure
1. [Needs Clarification — EMR Dev Spec §6.1 says that on a failed transmission the system retries once automatically and the Physician is notified; §6.1 assumes transmit-then-charge. Confirm the retry and the notification under charge-first (EPIC-ERX-US-007)]
2. A failed transmission is not shown to the patient as sent.
3. [Needs Clarification — EMR Dev Spec: a failed transmission leaves the visit not approved and the patient not charged (transmit, then charge); MOM 2026-11-02 §4: the prescription is sent only after a successful payment (charge, then transmit). Confirm the order and whether a charged patient is refunded if transmission then fails]

#### AC-EPIC-INT-US-002.4 — Medications and Pharmacies from the Partner
1. Each medication in Erica's per-condition list is linked to the partner's medication by NDC ID; the live partner catalogue is not shown.
2. The pharmacy list shown to the patient contains only pharmacies registered with ScriptSure (EPIC-INT-US-006).
3. [Needs Clarification — what happens when an NDC is missing or discontinued in ScriptSure (MOM 2026-11-02 O12); NDC IDs pending from Erica (A6)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | ScriptSure, conditional; Surescripts-certified partner | MOM 2026-10-29 §1 decision 2 [00:00:00]; transcript 2026-10-29 L39–L49; MOM 2026-11-02 A17; EMR Dev Spec §6.1 (doc-text L368); sheet vendor column |
| .2 | Payload, NCPDP, mail order, reference stored; e-Rx only; no controlled meds | EMR Dev Spec §6.1 (L369–L370); MOM 2026-11-02 §5 [00:15:00], §12 [00:45:00]; transcript 2026-11-02 L241; EMR Dev Spec §7.4 Ryan Haight |
| .3 | Retry once and physician notification pending charge-first confirmation; order conflict | EMR Dev Spec §6.1 Failure handling (L371); MOM 2026-11-02 §4 [00:15:00] |
| .4 | Erica's list linked by NDC; ScriptSure-registered pharmacies | MOM 2026-11-02 §12 [00:40:00–00:45:00], §11 [00:35:00], O12; transcript 2026-11-02 L195–L197, L227 |

## Story: EPIC-INT-US-003 — email
**Summary:** As a Patient, I should be able to receive account and visit emails from a transactional email service, so that confirmations reach me reliably.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-INT-US-003.1 — Email Service
1. Account emails (activation code, password reset) and visit emails are sent through AWS SES.
2. Emails are sent from the server on trigger events, not from the browser.
3. Each email send is logged with its delivery status.
4. [Needs Clarification — the sender address and domain; whether a BAA is in place for the email service (EMR Dev Spec BAA list names Twilio, S3 and the e-prescribing vendor, not email)]

#### AC-EPIC-INT-US-003.2 — Content
1. Visit emails use the fixed templates in the auto-response template library (A2, A3, B1–B7), with every variable filled (EPIC-NOTIF-US-003).
2. Required account and visit emails are still sent when the patient turns SMS off.
3. [Needs Clarification — whether emails may name the condition, medication or pharmacy (open in Patient Portal AC-EPIC-NOTIF-US-003.2); what happens when an email bounces]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | AWS SES; server-side sends | MOM 2026-10-29 §1 decision 1 [00:00:00]; transcript 2026-10-29 L29; sheet vendor column; SendGrid conflict: project-context Tech Stack L60, PRD L374; delivery logging and BAA EMR Dev Spec §6.3 (L384, by analogy), §7.1 (L409) |
| .2 | Template emails; email kept when SMS off | Patient Portal AC EPIC-NOTIF-US-003 (New Auto-Response Templates); SRS US-8.11 AC p43 |

## Story: EPIC-INT-US-004 — Messaging
**Summary:** As a Patient, I should be able to receive SMS updates from fixed templates with no health details, and opt out, so that I stay informed without exposing PHI.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-INT-US-004.1 — Twilio and Fixed Templates
1. SMS are sent through Twilio from a registered 10-DLC number, with Ecura Health registered as the brand.
2. SMS are sent from the server on trigger events, never from the browser.
3. Every SMS uses a fixed template that contains only a visit status notice and the portal link; no condition, medication, pharmacy or other health detail.
4. [Needs Clarification — rejection SMS wording open (project-context O4; Patient Portal AC-EPIC-NOTIF-US-002.2)]

#### AC-EPIC-INT-US-004.2 — Consent and Opt-Out
1. No SMS is sent unless the patient has given SMS consent; consent is checked before every send.
2. A STOP reply is honoured immediately: SMS consent is set off, the change is logged in the audit log and no further SMS is sent.
3. The patient can also turn text updates off in account settings (EPIC-NOTIF-US-006).

#### AC-EPIC-INT-US-004.3 — Limits and Logs
1. No more than 3 SMS are sent to a patient in any 24-hour period across all triggers; the limit is checked before each send.
2. The exact message content and delivery status of each SMS are stored and kept at least 1 year (EPIC-NFR-US-006).
3. [Needs Clarification — what happens to an SMS blocked by the 3-per-24-hour limit (dropped, queued, or sent by email instead)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Twilio, 10-DLC, server-side, no PHI, fixed templates | MOM 2026-10-29 §1 decision 1 [00:00:00]; transcript 2026-10-29 L27; EMR Dev Spec §6.3 (doc-text L383–L384); PRD L598–L601; project-context Critical Rules; design capture 2026-11-03 /portal/account#notifications (inventory L289, UI) |
| .2 | Consent before send; STOP immediately, logged | EMR Dev Spec §6.3 Opt-out (L385); Patient Portal AC EPIC-NOTIF-US-002.3, EPIC-NOTIF-US-006.2 |
| .3 | 3 per 24 h; SMS logs 1 year | EMR Dev Spec §6.3 Rate limiting (L386), §7.2 SMS logs (L415) |

## Story: EPIC-INT-US-006 — Maps and pharmacy directory
**Summary:** As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres by location or ZIP, so that I can choose where to go.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-INT-US-006.1 — Patient Location
1. The patient's current location is taken from the device (with the browser's permission) using Google Maps APIs.
2. The patient can enter a different address, and the results refresh for that address.
3. If geolocation is not available, the pharmacy search falls back to the patient's home address.
4. [Needs Clarification — the SRS and the Deviation sheet (Thinkitive) offer a ZIP search box when location is denied ("Enter your ZIP code to find care near you."); Dr. Perez gave home address as the fallback for pharmacies. Confirm the fallback for urgent cares]

#### AC-EPIC-INT-US-006.2 — Pharmacies from the e-Prescribing Network
1. The pharmacy list shows only pharmacies registered with ScriptSure, near the patient's location, as a list and on a map.
2. There are no partner pharmacies and no other filtering; the patient chooses.
3. Mail-order pharmacies are offered regardless of location.
4. [Needs Clarification — exact radius ("within like… 5 10 mile radius"), sort order and maximum results (open in Patient Portal AC-EPIC-FUL-US-001.1)]

#### AC-EPIC-INT-US-006.3 — Urgent Cares near the Patient
1. When the referral page is shown, it lists the patient's primary care and at least two urgent cares near the patient's current device location (EPIC-REF-US-002, EPIC-REF-US-004).
2. Location is where the patient is now, not the address on the ID.
3. [Needs Clarification — the data source for urgent cares (Google Maps / Places or another) and the denied-location fallback were not discussed (MOM 2026-11-02 O10)]
4. [Needs Clarification — Questions Sheet R33: non-urgent eligibility exclusions should not automatically generate an urgent-care referral; confirm which referral pages show urgent cares]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Current location via Google Maps; other address; home-address fallback | MOM 2026-11-02 §11 [00:35:00]; transcript 2026-11-02 L200–L202; ZIP fallback SRS US-4.7 p25 (srs-text L812) and Deviation sheet "Maps / Places Service" L66 (Thinkitive) |
| .2 | ScriptSure-registered pharmacies, list and map, no partners, 5–10 miles, mail order | MOM 2026-11-02 §11 [00:35:00–00:40:00]; transcript 2026-11-02 L195–L197, L235; MOM 2026-10-29 §12 [01:05:00]; SRS US-5.3 p29; design capture 2026-11-03 provider Change pharmacy "Pharmacies near the patient, closest first" (inventory L1048, UI) |
| .3 | Primary care + ≥2 urgent cares at device location; source open | MOM 2026-10-29 §12 [00:40:00]; transcript 2026-10-29 L469; MOM 2026-11-02 O10; Questions Sheet R33 |

---

## H. Publishing and Verification Status

**Approved:** 2026-11-06 (content + destination: User Stories Sheet). Jira: Not selected (project key TBD).

| Tab | Column | Cells with AC | Written in this run | Already present (identical, from an earlier partial run) | Read-back verification |
|-----|--------|---------------|---------------------|-----------------------------------------------------------|------------------------|
| Provider Portal | M "Acceptance Criteria" (existing) | 108 | 50 | 58 | 109/109 OK (column + 108 cells) |
| Third party Integrations | M "Acceptance Criteria" (added 2026-11-06) | 5 | 5 | 0 | 6/6 OK (column + 5 cells) |

- Jira: Not selected · User Stories Sheet: Updated (verified) · Local Markdown: Saved
- 21 Removed stories: AC cells left blank.
- Outstanding: ~290 [Needs Clarification] bullets (see open-questions-provider-portal-2026-11-05.md); review items 11 ("declined" vs Declined tab) and 13 ([Removed] vs [Covered] wording) not fixed.
- Applied with `apply-batched.js` (one read before, one write, one read-back per tab) because the shared gsheet.js apply exceeded the Sheets read quota on 5 and 6 Nov.
