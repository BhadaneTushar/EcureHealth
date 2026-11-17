# Test Scenarios — Provider Portal

**Agent:** Strategist (test-scenario-agent) · **Mode:** [FS] Feature Scenarios, update of an existing set · **Scale:** Enterprise · **Date:** 2026-11-06
**Google Sheet:** https://docs.google.com/spreadsheets/d/1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw/edit (16 module tabs, plus Summary and QA Dashboard rewired to them)
**Status:** Draft, not finalized.

## 1. Executive Summary

| Metric | Value |
|---|---|
| Final scenarios | **754** |
| Reconciliation of the 385 existing rows | kept 52 · updated 292 · retired 41 (IDs never reused) |
| New scenarios | 410 |
| Priority | P1 495 · P2 209 · P3 50 |
| Test Type (sheet) | Functional 423 · Security 173 · Integration 140 · UI 18 |
| Category (JSON) | Positive 302 · Integration 122 · Edge Case 113 · Permission 29 · Security 96 · Negative 92 |
| Automation | Automatable 401 · Partially Automatable 271 · Manual 82 |
| Stories | 128 in sheet: 108 active, all with scenarios; 20 Removed (no scenarios) |
| AC coverage | 313 / 313 Provider ACs cited (the 7 other AC IDs in the AC text are Patient Portal cross-references) |
| AC source | Sections 1–8: published sheet AC (58 stories). Sections 9–16: **local draft AC 2026-11-04, not yet published or approved** (50 stories; 351 scenario rows depend on them) |
| Open Questions | 260 (OQ-w1..w6, per tab below) |
| Accessibility | Open: no AC states the criteria |
| White-box | Not assessed (no code) |

Sheet layout, the same as the Patient Portal workbook: A Scenario ID · B Sub-Module · C Test Type · D Test Scenario · E Pre-Conditions · F Test Steps · G Test Data · H Expected Result · I Priority · J Automation Feasibility · K Status · L JIRA Link · M Comments · N User Story. The Automation Notes column was removed. The story reference that sat in Comments moved to User Story.

## 2. Scenarios per tab

| Tab | Scenarios |
|---|---|
| 01 Dashboard | 25 |
| 02 Patient Queue Management | 50 |
| 03 Patient Chart Review | 41 |
| 04 Rejection and Referral | 13 |
| 05 Visit Actions | 88 |
| 06 Clinical Decision Support | 38 |
| 07 Prescription Management | 53 |
| 08 Messaging | 105 |
| 09 Settings | 61 |
| 10 Intake Form Builder | 23 |
| 11 Condition Catalogue | 66 |
| 12 Payments | 32 |
| 13 Rules Configurations | 55 |
| 14 Provider Onboarding | 36 |
| 15 Audit Logs | 29 |
| 16 Platform & Non-Functional | 39 |

## 3. Retired existing scenarios

| Tab | ID | Reason |
|---|---|---|
| 01 Dashboard | TS-DSH-013 | Duplicate: "readable without a separate report" has no condition beyond TS-DSH-009–012 and TS-DSH-025 |
| 02 Patient Queue Management | TS-QUE-010 | No source describes more than one organisation; single-practice scope (multi-tenant isolation unsupported by AC) |
| 02 Patient Queue Management | TS-QUE-020 | Merged into TS-QUE-019 (same check: status consistent across queue, case and Patients list) |
| 03 Patient Chart Review | TS-CHT-008 | Unsupported: no AC states skipped/unanswered questions; AC-EPIC-CASE-US-003.1 shows every answered question |
| 03 Patient Chart Review | TS-CHT-013 | Unsupported: opening a previous visit is [Needs Clarification] (AC-EPIC-CASE-US-005.2 item 3, OQ-w1-16) |
| 03 Patient Chart Review | TS-CHT-028 | Unsupported: blocking approval on a missing consent is [Needs Clarification] (AC-EPIC-CASE-US-011.2 item 4, OQ-w1-37); consent visibility covered by TS-CHT-026 |
| 03 Patient Chart Review | TS-CHT-029 | No source describes more than one organisation; single-practice scope |
| 04 Rejection and Referral | TS-REF-005 | Unsupported: AC-EPIC-DEC-US-004.2 states no provider action is needed for a triage referral; no review-acknowledgment rule exists |
| 04 Rejection and Referral | TS-REF-008 | Unsupported: opening the In-Person Care Recommendation PDF from the case is [Needs Clarification] (AC-EPIC-DEC-US-008.3 item 2, OQ-w1-40) |
| 04 Rejection and Referral | TS-REF-009 | Duplicate of TS-REF-006 (same list, no distinct condition) |
| 05 Visit Actions | TS-VIS-002 | Vague ("closes quickly without extra steps"); the testable part (one confirmation, no re-entry) is in TS-VIS-001 |
| 05 Visit Actions | TS-VIS-038 | EPIC-DEC-US-016 (after-visit summary) is Removed in the sheet |
| 05 Visit Actions | TS-VIS-039 | EPIC-DEC-US-016 (after-visit summary) is Removed in the sheet |
| 05 Visit Actions | TS-VIS-040 | No AC states whether a visit awaiting clarification can be declined or what happens to the clarification — OQ-w2-22 |
| 05 Visit Actions | TS-VIS-043 | Asserts a warning for out-of-range note dates; no AC in this section supports it (EPIC-INTAKE-US-023 has no AC) — OQ-w2-23 |
| 05 Visit Actions | TS-VIS-045 | Asserts handling for a deactivated patient; no AC supports it — OQ-w2-24 |
| 05 Visit Actions | TS-VIS-046 | Approval confirmation steps belong to EPIC-QUEUE-US-008 (tab 02); the patient-message check is now TS-VIS-054/057/065 |
| 05 Visit Actions | TS-VIS-047 | Next-case queue order belongs to EPIC-QUEUE-US-008 / QUEUE-US-002 (tab 02); next case after approval is TS-VIS-055 |
| 05 Visit Actions | TS-VIS-048 | Empty-queue state belongs to tab 02 (EPIC-QUEUE-US-008); not a Visit Actions rule |
| 06 Clinical Decision Support | TS-CDS-010 | Age-banded dosing has no source; CDS-US-004 says the dose is a standard guideline and age-specific dose is a Needs Clarification — OQ-w2-33 |
| 06 Clinical Decision Support | TS-CDS-020 | "Mark superseded" has no source (AC-EPIC-CDS-US-007.2 item 4 is Needs Clarification) — OQ-w2-39 |
| 06 Clinical Decision Support | TS-CDS-021 | Audit of confirmed lab changes has no source; duplicate of TS-CDS-033 — OQ-w2-39 |
| 06 Clinical Decision Support | TS-CDS-024 | A required reason for proceeding past an interaction alert has no source; block-or-warn is Needs Clarification — OQ-w2-29 |
| 06 Clinical Decision Support | TS-CDS-025 | Audit of an interaction override has no source — OQ-w2-29 |
| 06 Clinical Decision Support | TS-CDS-026 | Interaction severity display is Needs Clarification (AC-EPIC-CDS-US-001.2 item 4) — OQ-w2-28 |
| 06 Clinical Decision Support | TS-CDS-030 | Weight-based dosing guidance contradicts the source (weight-based options are separate medication choices, CDS-US-004) — OQ-w2-33 |
| 06 Clinical Decision Support | TS-CDS-031 | Duplicate therapy across different conditions contradicts AC-EPIC-CDS-US-006.3 (same condition) — OQ-w2-36 |
| 06 Clinical Decision Support | TS-CDS-032 | Which prescriptions count toward the limit is Needs Clarification (AC-EPIC-CDS-US-006.2 item 4) — OQ-w2-36 |
| 06 Clinical Decision Support | TS-CDS-033 | Audit of confirmed lab changes has no source — OQ-w2-39 |
| 06 Clinical Decision Support | TS-CDS-034 | "Superseded" lab status has no source — OQ-w2-39 |
| 07 Prescription Management | TS-ERX-004 | Asserted that an invalid quantity or duration is refused; no AC states quantity/duration limits, and whether these fields are editable at all is open (AC-EPIC-ERX-US-002.2 → OQ-w3-03). |
| 10 Intake Form Builder | TS-FRM-007 | Asserted that a question cannot be saved without required detail; no AC states required fields or validation messages for the builder (logged OQ-w3-26). |
| 12 Payments | TS-PAY-009 | Asserted reconciliation totals; whether totals are shown and must match Dashboard revenue is open (AC-EPIC-PAY-US-003.2 item 4 → OQ-w3-31). |
| 12 Payments | TS-PAY-013 | Asserted an invalid card is refused with a validation rule; no AC states card validation (payment vendor pending A3) — OQ-w3-33. |
| 12 Payments | TS-PAY-020 | Asserted a role restriction for issuing refunds; which roles may issue is open (AC-EPIC-PAY-US-013.3 item 4, Questions Sheet R6) — OQ-w3-30. Re-add once roles are confirmed. |
| 08 Messaging | TS-MSG-013 | Asserts a rule no AC states (blocking approval/prescribing while clarification is pending). EPIC-MSG-US-005 and EPIC-CLAR-US-002 state the timer and auto-close only. Logged as OQ-w4-26. |
| 08 Messaging | TS-MSG-022 | Story EPIC-MSG-US-001 is Removed, and AC-EPIC-MSG-US-002.1 says there is no physician "new message" action. Replaced by TS-MSG-033. |
| 08 Messaging | TS-MSG-030 | Assumes several organisations. Ecura is a single practice, so no multi-organisation tenancy is stated. Replaced by TS-MSG-040 (staff access), TS-MSG-041 (signed-out direct link) and TS-MSG-042 (physician scope). |
| 14 Provider Onboarding | TS-AUT-014 | Asserts the provider lands back on the queue after re-sign-in; not in any AC (landing after sign-in is [Needs Clarification] in AC-EPIC-AUTH-US-002.1, unsaved work in AC-EPIC-AUTH-US-011.1). Replaced by TS-AUT-035 + OQ-w6-01/12. |
| 14 Provider Onboarding | TS-AUT-020 | Asserts a 5-attempt lock on wrong codes; AC-EPIC-AUTH-US-001.2 says the number of wrong codes allowed is not stated. Logged as OQ-w6-15; TS-AUT-019 covers the stated retry rule. |
| 14 Provider Onboarding | TS-AUT-021 | Resend-code behaviour is not in any AC (second-factor method itself is open). Logged as OQ-w6-14. |

## 4. Per-tab detail

Each worker section below contains the Test Surface Maps, Dependency rows, Technique Design, 12-dimension Coverage Evaluation, Optimization Log, Final Coverage Audit and Open Questions.

---

## Provider Portal — w1: 01 Dashboard · 02 Patient Queue Management · 03 Patient Chart Review · 04 Rejection and Referral

AC source: all stories in these sections have **published sheet AC** (acSource "sheet"). Removed stories with no new scenarios: EPIC-QUEUE-US-004, EPIC-CASE-US-008, EPIC-CASE-US-009, EPIC-INTAKE-US-012, EPIC-DEC-US-001/002/003/005/006/007.

**Flow per tab**
- 01 Dashboard — Existing: 15 · kept 1 · updated 13 · retired 1 · new 11 · final 25
- 02 Patient Queue Management — Existing: 24 · kept 8 · updated 14 · retired 2 · new 28 · final 50
- 03 Patient Chart Review — Existing: 30 · kept 7 · updated 19 · retired 4 · new 15 · final 41
- 04 Rejection and Referral — Existing: 10 · kept 1 · updated 6 · retired 3 · new 6 · final 13

Black-box only; API Endpoint unknown (no contract). Rows that must hold when the UI is bypassed say "endpoint TBD" in their steps.

### Test Surface Maps (compact)

| Story | Elements (fields / actions / states / rules / roles) | Layer | Covered By |
|---|---|---|---|
| QUEUE-001 Key metrics | 5 KPI tiles; Pending = Pending tab; "today" boundary; practice scope; tile retention (A11/A22) | UI | DSH-001, 002, 003, 016 |
| RPT-002 Headline numbers | Nav tab; Super Admin allow / Physician deny / Staff TBD; signed-out; period Today/7/30/90; hour vs day; 3 KPIs; % change & pp; zero / zero-previous; trend this vs previous; KPI switch; Report layout | UI + API | DSH-004–008, 014, 017–024 |
| RPT-003 Breakdowns | 5 outcomes + %; revenue by 3 visit types + refunds; top conditions count/revenue switch; states Launch/Other switch; 4 message stats + auto-reply %; Open messages link; aggregate-only privacy | UI | DSH-009–012, 015, 025, 026 |
| QUEUE-002 Pending cases | Oldest-first; hard stop never queued; red-flag at submit → Referral issued; visit type ×3; row fields; 6 sort columns; page sizes 10/25/50/100; search ×3; empty list; injection text | UI + API | QUE-001, 002, 004, 025–031, 036 |
| QUEUE-003 Patients | List columns; 5 sorts; paging; search ×4 fields; ⌘K header on every page; non-queue patient; no match; open latest case; role access SA/Phys/Staff; signed-out | UI + API | QUE-005–009, 031–036 |
| QUEUE-005 Urgency | Red/yellow/green highlight + marker; multiple flags all shown; highest severity drives; sort by flag; red at submit location | UI | QUE-011–014, 026 |
| QUEUE-006 Tabs | 6 tabs; tab membership; transitions; awaiting clarification row; 72 h expiry; referral/declined rows; no charge; completed row; payment failed label; refunds row; decided cannot be re-decided | UI + API | QUE-003, 015–018, 037–044 |
| QUEUE-007 Status | Status in queue/case/Patients; immediate change; 3 badges; concurrent review | UI | QUE-019, 045–048 |
| QUEUE-008 Confirmation | Approval steps in order; charge before send; payment failure; SMS no PHI; reject/refer/clarify confirmations; Back/Next; live queue; double submit | UI + API | QUE-021–024, 049–052 |
| CASE-001 Header | Demographics; on every tab; ID verified DT (ID × selfie); state chip vs home; visit ID + allergy chips (0/1/2); emergency; unknown visit ID | UI | CHT-001–003, 031–034 |
| CASE-002 Facesheet | Overview fields; visits/meds/messages; Staff access | UI | CHT-004–006 |
| CASE-003 Intake answers | All answers; unaltered after submit; 4 groups; 4 status chips; clarification view | UI | CHT-007, 035–038 |
| CASE-004 Medications | Allergies; none states; refill dose/frequency; Visit History record | UI | CHT-009–011, 039 |
| CASE-005 Visit history | List + count + fields; current marker; first visit (count 1); referred/declined listed | UI | CHT-012, 014, 040 |
| CASE-006 Alerts | Red (rule, urgency, note); yellow (note); flag count 0/1/3; queue↔case consistency; never to patient | UI + API | CHT-015–017, 041, 042 |
| CASE-007 Photos | Labelled photos + ID + selfie; count 0/1/3; zoom; kept after decision; session-protected files | UI + API | CHT-018–021, 043 |
| CASE-010 Brief | Placement; labels; Rules cannot assess; resolved vs unresolved; source links scroll+flash | UI | CHT-022–025, 044 |
| CASE-011 Consents | Consent list + identity rows; SMS consent display; no SMS without consent | UI + integration | CHT-026, 027, 045 |
| DEC-004 Triage referrals | Listed + marker; not pending; immediate patient referral; no ID/pharmacy/payment/charge/action; red-flag view; case values; chart locked; hidden from patient; reopen text | UI + API | REF-001–004, 011–014 |
| DEC-008 Referral history | All referrals + row fields; both sources; Visit History "Referred"; level + no charge; role visibility | UI | REF-006, 007, 010, 015, 016 |

### Shared Data and Dependency rows

| # | Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|---|
| D1 | Submitted visit + answers | Patient Portal intake | Pending review, case, Dashboard counts | One-way, on submit | Confirmed | QUEUE-002.1, CASE-003.1, RPT-002.3 | QUE-023, CHT-035, DSH-021 |
| D2 | Red-flag triage disposition | Patient Portal triage | Referral issued, case, Dashboard outcome | One-way, on submit | Confirmed | QUEUE-002.1, DEC-004.1 | QUE-026, REF-001 |
| D3 | Hard-stop encounter | Website eligibility | Nothing (no queue, no record) | None | Confirmed | QUEUE-002.1 | QUE-025 |
| D4 | Clarification answers | Patient Portal | Badge, View clarification | One-way, on reply | Confirmed | QUEUE-007.2, CASE-003.3 | QUE-045, CHT-038 |
| D5 | Updated card after failure | Patient Portal payments | "Card details updated" badge | One-way | Confirmed | QUEUE-007.2 | QUE-046 |
| D6 | Emergency report | Patient Portal intake | Badge + header | One-way | Confirmed | QUEUE-007.2, CASE-001.4 | QUE-047, CHT-033 |
| D7 | Charge result (Stripe) | Payment service | Completed row, confirmation, Revenue KPIs | One-way, charge before eRx | Confirmed | QUEUE-008.1, QUEUE-006.4, RPT-002.3 | QUE-021, 024, 044, 049, DSH-008, 021 |
| D8 | eRx transmission (ScriptSure) | Prescription service | Confirmation steps, Completed status | One-way | Confirmed | QUEUE-008.1 | QUE-021 |
| D9 | Patient SMS (Twilio) | Decision events | Patient phone | One-way; consent-gated; no PHI | Confirmed | QUEUE-008.1, CASE-011.2 | QUE-050, CHT-045 |
| D10 | ID + selfie verification | Patient Portal IDV | Header chip, Photos tab | One-way | Confirmed | CASE-001.2, CASE-007.1 | CHT-003, 018 |
| D11 | Flags / clinician notes | Triage rules (CIF) | Queue, case — never Patient Portal | One-way, provider-only | Confirmed | CASE-006.3 | CHT-017, 042, REF-013 |
| D12 | Patient profile allergies | Patient Portal profile | Intake answers (must NOT change) | Snapshot at submit | Inferred | CASE-003.1 | CHT-035 |
| D13 | Allergy/med record carry-forward | Earlier visits | Visit History record | Unknown | Unresolved (OQ-w1-30) | CASE-004.2 | — (no scenario asserts it) |
| D14 | Refund request | Patient Portal | Refunds tab | One-way | Confirmed | QUEUE-006.5 | QUE-018 |
| D15 | Reopen request text | Patient Portal | Triage-referred case | One-way | Confirmed | DEC-004.4 | REF-014 |
| D16 | Audit entry on case open | Case view | Audit log | One-way | Confirmed (draft AC) | AUDIT-001.1 | CHT-030 |

### Category Applicability (N/A reasons)
- **API contract checks** (schema, status codes): N/A for every story — no API contract exists. Server-side enforcement is covered by "endpoint TBD" steps in QUE-036/038, DSH-014, REF-012.
- **Input validation**: N/A for display-only stories (CASE-001/002/004/005/006/007/010/011, DEC-004/008, RPT-003), which have no input fields. Search fields: EP + injection (QUE-030, 031, 033).
- **Accessibility**: Open — no AC or NFR states criteria (OQ-w1-46).
- **Multi-organisation isolation**: N/A — single practice; existing rows QUE-010 and CHT-029 retired.

### Technique Design

| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Role × screen access | RPT-002.1, QUEUE-003.4, DEC-008.1 | DT | SA allow, Phys deny/allow, Staff TBD, signed-out deny | DSH-014, 017–019, QUE-009, 035, 036, REF-010 |
| Period / day boundaries | QUEUE-001.2, RPT-002.2 | BVA | 23:58/23:59 vs 00:01; Today hour vs days | DSH-016, 020 |
| Clarification expiry | QUEUE-006.2 | BVA | 71:59 / 72:00 / 72:01 | QUE-040 |
| Paging | QUEUE-002.3, 003.1 | BVA | 10/11 rows at 10; 26 at 25/50 | QUE-029, 032 |
| Counts in labels | CASE-006.3, 007.1, 001.4 | BVA | 0 / 1 / several | CHT-032, 041, 043 |
| Visit disposition | QUEUE-006, DEC-004.3 | ST | 5 valid transitions; re-decide invalid; locked chart | QUE-037, 038, REF-012, CHT-020 |
| Identity state | CASE-001.2 | DT | ID×selfie: both / ID only / none | CHT-003 |
| Flag severity | QUEUE-005, CASE-006 | EP + DT | red / yellow / green; mixed → highest | QUE-011–014, CHT-015–016 |
| Answer chips, visit types, tabs | CASE-003.2, QUEUE-002.2, 006.1 | EP | one per value | CHT-037, QUE-002, 015 |
| Confirmation outcomes | QUEUE-008.1/.2 | DT | approve ok / payment fail / reject / refer / clarify | QUE-021, 024, 051 |
| End-to-end patient→provider | D1–D8 | UC | submit → queue → decide → dashboard | DSH-021, QUE-023, 045–047, REF-014 |
| Free text search | QUEUE-002.3, 003.2 | EG | script, SQL meta, no-match | QUE-030, 031 |
| Double submit, PHI leakage, zero data | EG checklist | EG | double click, SMS PHI, patient-side leakage, 0/0 | QUE-050, 052, CHT-042, REF-013, DSH-022, 023 |
| Concurrent review | QUEUE-007.2 (open) | EX | charter: two physicians, same case | QUE-048 |

No pairwise or sampled reduction was used; all derived conditions have scenarios.

### Coverage Evaluation (12 dimensions)

| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 66 AC | 66 | 0 | 0 (39 have clarification sub-items Open) | Existing rows missed 33 AC sub-rules (e.g. 72 h, badges, chips, labels) | New rows added |
| 2 | Functional & rules | 92 stated rules | 92 | 0 | 0 | Hard stop/red flag not in queue, charge-before-send | QUE-025, 026, 049 |
| 3 | Pos/Neg/Edge/Boundary | — | Pos/Neg/Edge per story | — | — | Few boundaries in existing set | DSH-016, 022, 023, QUE-029, 032, 040, CHT-041, 043 |
| 4 | API & service | 6 server-enforced rules | 6 (endpoint TBD) | Contract checks | 0 | Direct-request bypass untested | DSH-014, QUE-036, 038, REF-012 |
| 5 | Security & permission | 13 | 13 | Multi-org | Staff rules (A9) | No signed-out, injection, PHI-to-patient checks | DSH-019, QUE-031, 036, 050, CHT-042, REF-013 |
| 6 | Cross-portal/module | 16 dependency rows | 15 | 0 | 1 (D13) | Badges, reopen text, SMS consent | QUE-045–047, REF-014, CHT-045 |
| 7 | Data mapping & persistence | 5 | 5 | 0 | 0 | Answers immutable, photos kept | CHT-035, 020 |
| 8 | State & workflow | 2 models | 2 | 0 | Closed-tab location | Transitions only implied | QUE-037, 038 |
| 9 | Errors/recovery/concurrency | 4 | 3 | 0 | 1 (concurrent rule) | Double submit, payment fail | QUE-024, 052, 048 (EX) |
| 10 | Technique conditions | 14 rows | 14 | 0 | 0 | — | — |
| 11 | Regression | Shared tiles/tabs/statuses | Covered via D1–D16 rows | — | — | — | — |
| 12 | Surface map & traceability | 20 maps / 129 rows | All rows trace to story + AC | — | — | Existing rows had story only in Comments | userStory now carries AC IDs |

### Optimization Log

Retired existing rows:

| Tab | ID | Title | Reason |
|---|---|---|---|
| 01 Dashboard | TS-DSH-013 | Verify that the breakdowns can be read without running a separate report | Duplicate: "readable without a separate report" has no condition beyond TS-DSH-009–012 and TS-DSH-025 |
| 02 Patient Queue Management | TS-QUE-010 | Verify that a provider cannot open a patient belonging to another organisation | No source describes more than one organisation; single-practice scope (multi-tenant isolation unsupported by AC) |
| 02 Patient Queue Management | TS-QUE-020 | Verify that the status wording is plain and consistent across the queue and the case | Merged into TS-QUE-019 (same check: status consistent across queue, case and Patients list) |
| 03 Patient Chart Review | TS-CHT-008 | Verify that unanswered or skipped questions are clear rather than blank | Unsupported: no AC states skipped/unanswered questions; AC-EPIC-CASE-US-003.1 shows every answered question |
| 03 Patient Chart Review | TS-CHT-013 | Verify that the physician can open a previous visit from the current case | Unsupported: opening a previous visit is [Needs Clarification] (AC-EPIC-CASE-US-005.2 item 3, OQ-w1-16) |
| 03 Patient Chart Review | TS-CHT-028 | Verify that a visit missing a required consent is visible to the physician before prescribing | Unsupported: blocking approval on a missing consent is [Needs Clarification] (AC-EPIC-CASE-US-011.2 item 4, OQ-w1-37); consent visibility covered by TS-CHT-026 |
| 03 Patient Chart Review | TS-CHT-029 | Verify that a physician cannot open a case belonging to another organisation | No source describes more than one organisation; single-practice scope |
| 04 Rejection and Referral | TS-REF-005 | Verify that the physician can record that they have reviewed a triage-referred visit | Unsupported: AC-EPIC-DEC-US-004.2 states no provider action is needed for a triage referral; no review-acknowledgment rule exists |
| 04 Rejection and Referral | TS-REF-008 | Verify that the physician can open the referral document from the history | Unsupported: opening the In-Person Care Recommendation PDF from the case is [Needs Clarification] (AC-EPIC-DEC-US-008.3 item 2, OQ-w1-40) |
| 04 Rejection and Referral | TS-REF-009 | Verify that the history gives a record of care routed outside Ecura | Duplicate of TS-REF-006 (same list, no distinct condition) |

Merges: TS-QUE-020 → TS-QUE-019 (logged above). No other merges; similar titles were kept apart when they differed in role, tab or data condition (e.g. QUE-031 vs QUE-030; CHT-042 vs REF-013, which test different visit types).

### Final Coverage Audit

| AC | Status | Scenarios | Notes |
|---|---|---|---|
| AC-EPIC-QUEUE-US-001.1 | Covered | TS-DSH-001, TS-DSH-002 | Clarification sub-items Open: OQ-w1-01 |
| AC-EPIC-QUEUE-US-001.2 | Covered | TS-DSH-002, TS-DSH-003, TS-DSH-016 | Clarification sub-items Open: OQ-w1-02, OQ-w1-41 |
| AC-EPIC-RPT-US-002.1 | Covered | TS-DSH-017, TS-DSH-014, TS-DSH-018, TS-DSH-019 | Clarification sub-items Open: OQ-w1-03 |
| AC-EPIC-RPT-US-002.2 | Covered | TS-DSH-005, TS-DSH-020 | Clarification sub-items Open: OQ-w1-04 |
| AC-EPIC-RPT-US-002.3 | Covered | TS-DSH-004, TS-DSH-008, TS-DSH-021, TS-DSH-022 | Clarification sub-items Open: OQ-w1-05 |
| AC-EPIC-RPT-US-002.4 | Covered | TS-DSH-022, TS-DSH-006, TS-DSH-023, TS-DSH-007, TS-DSH-024 | Clarification sub-items Open: OQ-w1-07 |
| AC-EPIC-RPT-US-003.1 | Covered | TS-DSH-009, TS-DSH-015 | Clarification sub-items Open: OQ-w1-08 |
| AC-EPIC-RPT-US-003.2 | Covered | TS-DSH-010 | Clarification sub-items Open: OQ-w1-09 |
| AC-EPIC-RPT-US-003.3 | Covered | TS-DSH-011, TS-DSH-015 | Clarification sub-items Open: OQ-w1-10 |
| AC-EPIC-RPT-US-003.4 | Covered | TS-DSH-025, TS-DSH-015 | Clarification sub-items Open: OQ-w1-11 |
| AC-EPIC-RPT-US-003.5 | Covered | TS-DSH-012, TS-DSH-026, TS-DSH-015 | — |
| AC-EPIC-QUEUE-US-002.1 | Covered | TS-QUE-001, TS-QUE-025, TS-QUE-026, TS-QUE-004, TS-QUE-036, TS-QUE-003 | Clarification sub-items Open: OQ-w1-12 |
| AC-EPIC-QUEUE-US-002.2 | Covered | TS-QUE-002 | Clarification sub-items Open: OQ-w1-13 |
| AC-EPIC-QUEUE-US-002.3 | Covered | TS-QUE-027, TS-QUE-028, TS-QUE-029, TS-QUE-030, TS-QUE-031 | Clarification sub-items Open: OQ-w1-42 |
| AC-EPIC-QUEUE-US-003.1 | Covered | TS-QUE-005, TS-QUE-032 | — |
| AC-EPIC-QUEUE-US-003.2 | Covered | TS-QUE-031, TS-QUE-006, TS-QUE-033, TS-QUE-034, TS-QUE-007 | Clarification sub-items Open: OQ-w1-15 |
| AC-EPIC-QUEUE-US-003.3 | Covered | TS-QUE-008 | Clarification sub-items Open: OQ-w1-16 |
| AC-EPIC-QUEUE-US-003.4 | Covered | TS-QUE-035, TS-QUE-009, TS-QUE-036 | Clarification sub-items Open: OQ-w1-17 |
| AC-EPIC-QUEUE-US-005.1 | Covered | TS-QUE-011 | — |
| AC-EPIC-QUEUE-US-005.2 | Covered | TS-QUE-012, TS-QUE-013, TS-CHT-017 | Clarification sub-items Open: OQ-w1-18 |
| AC-EPIC-QUEUE-US-005.3 | Covered | TS-QUE-014 | — |
| AC-EPIC-QUEUE-US-005.4 | Covered | TS-QUE-026 | Clarification sub-items Open: OQ-w1-20 |
| AC-EPIC-QUEUE-US-006.1 | Covered | TS-QUE-015, TS-QUE-016, TS-QUE-017, TS-QUE-003, TS-QUE-037, TS-QUE-038 | — |
| AC-EPIC-QUEUE-US-006.2 | Covered | TS-QUE-037, TS-QUE-039, TS-QUE-040 | Clarification sub-items Open: OQ-w1-19 |
| AC-EPIC-QUEUE-US-006.3 | Covered | TS-QUE-041, TS-QUE-042, TS-QUE-043 | — |
| AC-EPIC-QUEUE-US-006.4 | Covered | TS-QUE-044 | — |
| AC-EPIC-QUEUE-US-006.5 | Covered | TS-QUE-018 | Clarification sub-items Open: OQ-w1-21, OQ-w1-43 |
| AC-EPIC-QUEUE-US-007.1 | Covered | TS-QUE-019 | Clarification sub-items Open: OQ-w1-22 |
| AC-EPIC-QUEUE-US-007.2 | Covered | TS-QUE-037, TS-QUE-045, TS-QUE-046, TS-QUE-047, TS-QUE-048 | Clarification sub-items Open: OQ-w1-23 |
| AC-EPIC-QUEUE-US-008.1 | Covered | TS-QUE-021, TS-QUE-049, TS-QUE-024, TS-QUE-050, TS-QUE-052 | Clarification sub-items Open: OQ-w1-24 |
| AC-EPIC-QUEUE-US-008.2 | Covered | TS-QUE-051 | — |
| AC-EPIC-QUEUE-US-008.3 | Covered | TS-QUE-022 | Clarification sub-items Open: OQ-w1-25 |
| AC-EPIC-QUEUE-US-008.4 | Covered | TS-DSH-003, TS-QUE-003, TS-QUE-023 | Clarification sub-items Open: OQ-w1-26 |
| AC-EPIC-CASE-US-001.1 | Covered | TS-CHT-001, TS-CHT-002 | — |
| AC-EPIC-CASE-US-001.2 | Covered | TS-CHT-003 | — |
| AC-EPIC-CASE-US-001.3 | Covered | TS-CHT-031 | — |
| AC-EPIC-CASE-US-001.4 | Covered | TS-CHT-032, TS-CHT-033, TS-CHT-034 | Clarification sub-items Open: OQ-w1-27 |
| AC-EPIC-CASE-US-002.1 | Covered | TS-CHT-004, TS-CHT-030 | Clarification sub-items Open: OQ-w1-28 |
| AC-EPIC-CASE-US-002.2 | Covered | TS-CHT-005 | Clarification sub-items Open: OQ-w1-29 |
| AC-EPIC-CASE-US-002.4 | Covered | TS-CHT-006 | Clarification sub-items Open: OQ-w1-17 |
| AC-EPIC-CASE-US-003.1 | Covered | TS-CHT-007, TS-CHT-035 | — |
| AC-EPIC-CASE-US-003.2 | Covered | TS-CHT-036, TS-CHT-037 | — |
| AC-EPIC-CASE-US-003.3 | Covered | TS-CHT-038 | Clarification sub-items Open: OQ-w1-17 |
| AC-EPIC-CASE-US-004.1 | Covered | TS-CHT-009, TS-CHT-010 | — |
| AC-EPIC-CASE-US-004.2 | Covered | TS-CHT-009, TS-CHT-010, TS-CHT-039, TS-CHT-011 | Clarification sub-items Open: OQ-w1-30 |
| AC-EPIC-CASE-US-005.1 | Covered | TS-CHT-012, TS-CHT-014 | — |
| AC-EPIC-CASE-US-005.2 | Covered | TS-CHT-040 | Clarification sub-items Open: OQ-w1-31, OQ-w1-16 |
| AC-EPIC-CASE-US-006.1 | Covered | TS-CHT-015 | — |
| AC-EPIC-CASE-US-006.2 | Covered | TS-CHT-016 | — |
| AC-EPIC-CASE-US-006.3 | Covered | TS-CHT-041, TS-CHT-017, TS-CHT-042 | Clarification sub-items Open: OQ-w1-32 |
| AC-EPIC-CASE-US-007.1 | Covered | TS-CHT-018, TS-CHT-043 | — |
| AC-EPIC-CASE-US-007.2 | Covered | TS-CHT-019 | — |
| AC-EPIC-CASE-US-007.3 | Covered | TS-CHT-020, TS-CHT-021 | Clarification sub-items Open: OQ-w1-33, OQ-w1-34 |
| AC-EPIC-CASE-US-010.1 | Covered | TS-CHT-022 | Clarification sub-items Open: OQ-w1-35 |
| AC-EPIC-CASE-US-010.2 | Covered | TS-CHT-023 | — |
| AC-EPIC-CASE-US-010.3 | Covered | TS-CHT-044, TS-CHT-025 | Clarification sub-items Open: OQ-w1-36 |
| AC-EPIC-CASE-US-010.4 | Covered | TS-CHT-024 | — |
| AC-EPIC-CASE-US-011.1 | Covered | TS-CHT-026 | — |
| AC-EPIC-CASE-US-011.2 | Covered | TS-CHT-027, TS-CHT-045 | Clarification sub-items Open: OQ-w1-37 |
| AC-EPIC-DEC-US-004.1 | Covered | TS-REF-001, TS-REF-007 | — |
| AC-EPIC-DEC-US-004.2 | Covered | TS-REF-003, TS-REF-004 | — |
| AC-EPIC-DEC-US-004.3 | Covered | TS-QUE-038, TS-REF-002, TS-REF-011, TS-REF-012, TS-REF-013 | — |
| AC-EPIC-DEC-US-004.4 | Covered | TS-REF-014 | Clarification sub-items Open: OQ-w1-38, OQ-w1-44 |
| AC-EPIC-DEC-US-008.1 | Covered | TS-REF-006, TS-REF-007, TS-REF-010 | — |
| AC-EPIC-DEC-US-008.2 | Covered | TS-REF-015 | Clarification sub-items Open: OQ-w1-45 |
| AC-EPIC-DEC-US-008.3 | Covered | TS-REF-016 | Clarification sub-items Open: OQ-w1-39, OQ-w1-40 |

### Open Questions

| ID | AC | Question | Blocks |
|---|---|---|---|
| OQ-w1-01 | AC-EPIC-QUEUE-US-001.1 | Do the queue KPI tiles stay (2026-10-29 removed them, A11/A22; 2026-11-03 design still shows them)? | DSH-001 expected set |
| OQ-w1-02 | AC-EPIC-QUEUE-US-001.2 | Which time zone defines "today"? | DSH-016 boundary |
| OQ-w1-03 | AC-EPIC-RPT-US-002.1 | Can Staff see the Dashboard (A9)? | DSH-018 |
| OQ-w1-04 | AC-EPIC-RPT-US-002.2 | Are 30 days and "Current" periods in scope; what is "Current"? | DSH-005 |
| OQ-w1-05 | AC-EPIC-RPT-US-002.3 | Approval rate denominator; is Revenue net of refunds; do intake referrals count as submitted? | DSH-004, 008 |
| OQ-w1-06 | AC-EPIC-RPT-US-002.4 | How is approval rate or change shown when the period or previous period has 0 visits? | DSH-022, 023 |
| OQ-w1-07 | AC-EPIC-RPT-US-002.4 | Which of the 5 layouts ship? | DSH-024 |
| OQ-w1-08 | AC-EPIC-RPT-US-003.1 | Are "Clarification requested" and "Closed – No Patient Response" Dashboard outcomes? | DSH-009 |
| OQ-w1-09 | AC-EPIC-RPT-US-003.2 | Are refunds deducted from revenue by visit type? | DSH-010 |
| OQ-w1-10 | AC-EPIC-RPT-US-003.3 | How many top conditions are listed? | DSH-011 |
| OQ-w1-11 | AC-EPIC-RPT-US-003.4 | Launch states list (A7); is the state the eligibility state? | DSH-025 |
| OQ-w1-12 | AC-EPIC-QUEUE-US-002.1 | Are flagged visits pinned to the top by default? | QUE-001 |
| OQ-w1-13 | AC-EPIC-QUEUE-US-002.2 | Does an acute/refill visit with a note add-on show a note indicator? | QUE-002 |
| OQ-w1-14 | AC-EPIC-QUEUE-US-002.3 / 003.2 | Empty-state and no-match wording | QUE-004, 007, 030 |
| OQ-w1-15 | AC-EPIC-QUEUE-US-003.2 | Partial-match rules and accepted DOB format | QUE-006 |
| OQ-w1-16 | AC-EPIC-QUEUE-US-003.3 / CASE-005.2 | How does the user open an earlier visit? | QUE-008; retired CHT-013 |
| OQ-w1-17 | AC-EPIC-QUEUE-US-003.4 / CASE-002.4 / CASE-003.3 / DEC-008 | What can Staff see in a case (questionnaire, clarification, referrals)? A9 | QUE-009, CHT-006, 038, REF-010 |
| OQ-w1-18 | AC-EPIC-QUEUE-US-005.2 | How are several flags shown in one queue row? | QUE-012 |
| OQ-w1-19 | AC-EPIC-QUEUE-US-006.2 | Which tab lists "Closed – No Patient Response" visits? | QUE-037, 040 |
| OQ-w1-20 | AC-EPIC-QUEUE-US-005.4 | Can a red-flag visit return to Pending review under the override (DEC-021)? | QUE-038 |
| OQ-w1-21 | AC-EPIC-QUEUE-US-006.5 | Which roles see Refunds and approve refunds? | QUE-018 |
| OQ-w1-22 | AC-EPIC-QUEUE-US-007.1 | Final status list and labels | QUE-019 |
| OQ-w1-23 | AC-EPIC-QUEUE-US-007.2 | Concurrent review: "in review" lock; can two users decide the same case? | QUE-048 |
| OQ-w1-24 | AC-EPIC-QUEUE-US-008.1 | Exact failure messages; transmission failure handling after charge | QUE-024 |
| OQ-w1-25 | AC-EPIC-QUEUE-US-008.3 | Which visit is "Next case"? | QUE-022 |
| OQ-w1-26 | AC-EPIC-QUEUE-US-008.4 | Live refresh method and interval | QUE-023 |
| OQ-w1-27 | AC-EPIC-CASE-US-001.4 | Is time in queue shown in the header? | CHT-033 |
| OQ-w1-28 | AC-EPIC-CASE-US-002.1 | Where is the facesheet? | CHT-004 |
| OQ-w1-29 | AC-EPIC-CASE-US-002.2 | Are per-patient payments shown, and to which roles? | CHT-005 |
| OQ-w1-30 | AC-EPIC-CASE-US-004.2 | Do allergies/meds carry forward from earlier visits? | CHT-011 (D13) |
| OQ-w1-31 | AC-EPIC-CASE-US-005.2 | Final outcome labels in Visit History | CHT-040 |
| OQ-w1-32 | AC-EPIC-CASE-US-006.3 | Source of the clinician note text per flag (CIF A6) | CHT-015, 016 |
| OQ-w1-33 | AC-EPIC-CASE-US-007.3 | Where are refill label photos shown? | CHT-018 |
| OQ-w1-34 | AC-EPIC-CASE-US-007.3 | Are non-image documents (PDF) accepted and how do they open? | CHT-021 |
| OQ-w1-35 | AC-EPIC-CASE-US-010.1 | Brief on all cases or zero-flag only; pinned or inside Intake tab? | CHT-022 |
| OQ-w1-36 | AC-EPIC-CASE-US-010.3 | Who writes "Rules cannot assess" content, and where is it configured? | CHT-044 |
| OQ-w1-37 | AC-EPIC-CASE-US-011.2 | Final consent list; is approval blocked when a consent is missing? | CHT-026; retired CHT-028 |
| OQ-w1-38 | AC-EPIC-DEC-US-004.4 | Provider override after a "genuine mistake" (A13): Reopen visit / Decline | REF-014 |
| OQ-w1-39 | AC-EPIC-DEC-US-008.3 | Final list of care levels | REF-016 |
| OQ-w1-40 | AC-EPIC-DEC-US-008.3 | Can the provider open the patient-facing In-Person Care Recommendation PDF? | retired REF-008 |
| OQ-w1-41 | AC-EPIC-QUEUE-US-001.2 | Which flags count as Flagged; does Rejected include referrals; can a Physician see Revenue today? | DSH-001 |
| OQ-w1-42 | AC-EPIC-QUEUE-US-002.3 | Are status / category / urgency filters required (Dev Spec §3.1)? | QUE-028 |
| OQ-w1-43 | AC-EPIC-QUEUE-US-006.5 | Refund filters (requested/refunded/declined vs design); tab for escalated visits | QUE-018 |
| OQ-w1-44 | AC-EPIC-DEC-US-004.4 | Which tab lists recurrence-limit visits? | REF-001 |
| OQ-w1-45 | AC-EPIC-DEC-US-008.2 | Is a per-patient referral list needed beyond Visit History? | REF-015 |
| OQ-w1-46 | — | Accessibility criteria for provider screens | Accessibility dimension |


---

# w2 — Provider Portal tabs "05 Visit Actions" and "06 Clinical Decision Support"

Strategist [FS], Enterprise, UPDATE mode · 2026-11-06 · AC source: published sheet AC for both sections (acSource "sheet"); 3 removed stories (DEC-US-010, DEC-US-015, DEC-US-016) get no scenarios.
Cross-tab citations used for context only: EPIC-QUEUE-US-007/008, EPIC-CASE-US-001/003, EPIC-ERX-US-001/005 (sheet AC); EPIC-AUTH-US-011 and EPIC-NFR-US-007 (local draft AC, noted on the rows).

**05 Visit Actions — Existing: 49 · kept 2 · updated 38 · retired 9 · new 48 · final 88**
P1 72 · P2 14 · P3 2 · Test Type: Functional 49 · Security 19 · Integration 14 · UI 6

**06 Clinical Decision Support — Existing: 36 · kept 7 · updated 18 · retired 11 · new 13 · final 38**
P1 29 · P2 9 · Test Type: Functional 30 · UI 3 · Security 3 · Integration 2

Validation: JSON parses; every row has a User Story; every AC is cited with its parent story; unique IDs per tab; no retired ID reused; `gsheet.js check` on a wrapped copy: OK (126 scenarios). All 48 AC sections in scope are cited.

## 05 Visit Actions

### Test Surface Map
| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Approve & Prescribe → Confirm & approve dialog (Rx, pharmacy, amount) | Action | One confirmation; cancel = no change | UI | DEC-009.1 | TS-VIS-001, 050 |
| Charge then transmit | Rule / integration (Stripe, ScriptSure) | Charge first; Rx only after success | UI + API | DEC-009.2, ERX-005.1 | TS-VIS-003, 005 |
| Visit price | Rule | Acute $39.99; refill price open | UI + API | DEC-009.2 | TS-VIS-051 (refill: OQ-w2-01) |
| Outcome of approval | State / notification | Completed + Rx status; receipt; SMS text; portal Rx details; next case | UI + integration | DEC-009.3 | TS-VIS-052, 053, 054, 055 |
| Red-flag approval guard | Rule | Override confirmation required | UI | DEC-009.4, DEC-021.3 | TS-VIS-031, 094 |
| Declined card | State / integration | No Rx; payment-failed state; patient alert; audit; recovery A/B | UI + API | PAY-014.1–3 | TS-VIS-004, 005, 006, 007, 057, 058, 059, 060 |
| Reject dialog (10 reasons, multi-select, internal note) | Fields | Reason mandatory? (OQ) | UI | DEC-011.1 | TS-VIS-008, 061, 062, 063, 066 |
| Rejection message (library pre-fill, editable) | Field | Library per condition + reason | UI | DEC-011.2 | TS-VIS-009 |
| Rejection outcome | State / notification | Declined tab; $0; portal message + referral page; chart + audit; no PHI in SMS | UI + integration | DEC-011.3 | TS-VIS-010, 011, 064, 065 |
| Refer dialog (level required, $0.00, "Referred — closed") | Fields | Level list open | UI | DEC-012.1 | TS-VIS-012, 067 |
| Referral message + optional note | Field | Never names answer/flag | UI | DEC-012.2 | TS-VIS-013, 068 |
| Referral outcome | State / notification | Referral issued tab; signed; SMS text; email; no charge | UI + integration | DEC-012.3 | TS-VIS-014, 041, 069 |
| Referral scope | Rule | Review-time only | UI | DEC-012.4 | TS-VIS-070 |
| Acknowledgment checkbox | Gate | All decision buttons disabled until ticked; untick disables; wording; logged; reset per case; pre-cleared | UI + API | DEC-013.1–3 | TS-VIS-015, 016, 017, 049, 071, 072, 073 |
| Chart note draft | Fields | Listed fields; "Patient-reported"; edit + save | UI | DEC-014.1 | TS-VIS-018, 074, 075 |
| Internal Physician Notes | Field | CIF note per red flag; not visible to patient | UI | DEC-014.2 | TS-VIS-019, 076 |
| Decision recorded + signed and locked | State | "Signed and locked · addenda only" | UI + API | DEC-014.3 | TS-VIS-020, 077, 078 |
| Addendum | Field | Below original; original unchanged | UI | DEC-017.1 | TS-VIS-021, 079 |
| Note visit review / sign / issue / PDF | Action / document | Approve & Issue Note; sign before approve; $39.99; template; General vs Clinical; hidden blank rows; locked; notifications | UI + integration | DEC-019.1–4 | TS-VIS-022, 023, 044, 071, 080–085 |
| Decline note request | Action | Reason required; no note; no charge | UI | DEC-022.1–2 | TS-VIS-024, 025, 086 |
| Clarification timer | Timer | 72 h; reminders 24 h / 48 h; auto close; B7 | UI + scheduler | CLAR-002.1–3 | TS-VIS-026, 027, 028, 087–091 |
| Red-flag reopen / override | State / action | Reopen visit / Decline (message required); override dialog; audit | UI | DEC-021.1–3 | TS-VIS-029, 030, 031, 092, 093, 094 |
| Final states | State | No further decision on Declined / Referred / Closed / Completed | UI + API | DEC-011.3, 012.3, 014.3, CLAR-002.3 | TS-VIS-037, 095, 096, 097 |

### Shared Data and Dependency rows
| Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|
| Visit decision status | Provider decision | Provider queue tabs, Patient Portal visit status | One-way, on decision | Confirmed | DEC-009.3, 011.3, 012.3, CLAR-002.3 | TS-VIS-010, 052, 069, 026 |
| Charge | Approval (Stripe) | Payment record, patient receipt, audit log | On confirmation, before Rx | Confirmed | DEC-009.2–3, PAY-014.2 | TS-VIS-003, 051, 053, 058 |
| e-Prescription | Approval (ScriptSure) | Pharmacy, Patient Portal prescriptions | After successful charge | Confirmed | DEC-009.2, ERX-005 | TS-VIS-003, 005, 053 |
| Card updated after failure | Patient Portal | Provider case badge | On patient update | Confirmed | PAY-014.3, QUEUE-007.2 | TS-VIS-007, 059 |
| Rejection / referral message | Provider (library pre-fill) | Patient Portal message + referral page | On release | Confirmed | DEC-011.2–3, DEC-012.2–3 | TS-VIS-009, 010, 013, 014 |
| Internal notes | Provider / CIF | Chart only (never patient) | — | Confirmed | DEC-011.1, DEC-014.2 | TS-VIS-062, 076 |
| Note PDF | Approval | Patient Portal visit (download) | On approval | Confirmed | DEC-019.2–4 | TS-VIS-023, 082, 083 |
| SMS / email | Decision events (Twilio / email) | Patient phone / inbox | On decision | Confirmed (approve, refer text); rejection SMS text Unresolved | DEC-009.3, 011.3, 012.3, 019.4, 022.2, CLAR-002.2 | TS-VIS-054, 065, 014, 085, 025, 027 |
| Acknowledgment / override events | Provider | Audit log | On tick / reset / override | Confirmed | DEC-013.3, DEC-021.3 | TS-VIS-016, 049, 030 |
| Reply after closure | Patient | Closed visit / new visit | — | Unresolved (OQ-w2-19) | CLAR-002.3 | TS-VIS-091 (observes only) |

### Category Applicability (05)
| Story | Pos | Neg | Edge/BVA | Security | Permission | Integration | API | N/A reason |
|---|---|---|---|---|---|---|---|---|
| DEC-009 | ✓ | ✓ | ✓ | ✓ | Open (Staff — OQ-w2-02) | ✓ | ✓ (UI + API, endpoint TBD) | — |
| PAY-014 | ✓ | ✓ | ✓ | ✓ | — | ✓ | ✓ | Permission: no role rule stated |
| DEC-011 | ✓ | ✓ | ✓ | ✓ | — | ✓ | — | Permission: no role rule stated (A9) |
| DEC-012 | ✓ | ✓ | ✓ | ✓ | — | ✓ | — | as above |
| DEC-013 | ✓ | ✓ | ✓ | ✓ | — | — | ✓ | Integration: none |
| DEC-014 | ✓ | ✓ | — | ✓ | — | — | ✓ | Edge: no limits stated |
| DEC-017 | ✓ | — | — | ✓ | Open (OQ-w2-02) | — | — | Negative: no rule stated (OQ-w2-14) |
| DEC-019 | ✓ | ✓ | ✓ | ✓ | — | ✓ | — | — |
| DEC-022 | ✓ | ✓ | — | ✓ | — | ✓ | — | Edge: no limits stated |
| CLAR-002 | ✓ | — | ✓ (BVA) | — | — | ✓ | — | Security: notifications covered by reminder content check |
| DEC-021 | ✓ | ✓ | — | ✓ | Open (OQ-w2-02) | ✓ | — | — |
| DEC-010, 015, 016 | — | — | — | — | — | — | — | Removed in sheet |

Accessibility: no AC or NFR in scope states criteria for these screens — Open (OQ-w2-40).

### Technique Design (05)
| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| Visit decision lifecycle | DEC-009.3, 011.3, 012.3, PAY-014.2, CLAR-002, DEC-021 | ST | Valid: Pending → Completed; Pending → Payment failed → Completed; Pending → Declined; Pending → Referral issued; Pending → Awaiting clarification → Clarification received → Pending; Awaiting → Closed – No Patient Response; Red-flag declined → Reopened → Completed; Red-flag declined → reopen declined (stays). Invalid: Completed / Declined / Referred / Closed → any decision; ack-reset on case change | TS-VIS-006, 010, 026, 028, 029, 037, 049, 052, 069, 087, 089, 091, 093, 094, 095, 096, 097 |
| Charge outcome × Rx send | DEC-009.2, PAY-014.1 | DT | R1 charge ok → Rx sent; R2 charge declined → no Rx, alert, open; R3 recovery path A; R4 path B; R5 second decline | TS-VIS-003, 005, 007, 059, 060 |
| Acknowledgment gate | DEC-013.1 | DT | ticked/unticked × each of 6 buttons (+ Approve & Issue Note) | TS-VIS-015, 071, 017 |
| Reason / level fields | DEC-011.1, 012.1, 022.1, 021.2 | EP | 1 reason; several; none; level chosen / none; note-decline reason none; reopen-decline message empty | TS-VIS-008, 061, 012, 067, 086, 093 |
| Note format | DEC-019.3 | DT | General vs Clinical × Employer/ATTN given vs blank | TS-VIS-082, 084, 083 |
| 72-hour timer | CLAR-002 | BVA | 71:59 reply / 72:00 / 72:01 no reply; reminders 23:59 / 24:00 / 48:00; reply at 30 h | TS-VIS-088, 027, 089 |
| Notification text | DEC-009.3, 011.3, 012.3, 019.4, 022.2 | EG (PHI) | No clinical detail in SMS/email per decision | TS-VIS-054, 065, 014, 085, 025 |
| Free-text fields | DEC-011.1–2, 017.1 | EG | Script/HTML in message, internal note, addendum | TS-VIS-063, 079 |
| Interruptions | DEC-009 | EG | Double submit, concurrent decision, session expiry, Back after decision, signed-out replay, cancel dialogs | TS-VIS-032, 035, 036, 037, 056, 050, 066 |
| End-to-end decisions | DEC-009, 019, 021 | UC | Approve → patient sees result; note approve → PDF; override → approve | TS-VIS-001, 053, 023, 094 |

## 06 Clinical Decision Support

### Test Surface Map
| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Current medications + CIF note | Display | Next to prescribed med | UI | CDS-001.1 | TS-CDS-037 |
| Interaction alert | Rule | Before approve; Edit Rx alternatives; reject reason | UI | CDS-001.2 | TS-CDS-001, 002, 003, 022, 027, 028, 036 |
| NEW_INTERACTION_MED | Flag | Amber, refill | UI | CDS-001.2, 005.1 | TS-CDS-038, 023 |
| Allergy chips + resolved state | Display | Header + Intake Form | UI | CDS-002.1 | TS-CDS-039, 040 |
| Allergy gray-out | Rule | Grayed, not selectable, reason; Edit Rx too; configurable | UI + API | CDS-002.2 | TS-CDS-004, 005, 008, 029, 041, 042 |
| Pregnancy / lactation gray-out | Rule | Grayed + pill; safe stay | UI | CDS-003.1 | TS-CDS-006, 043 |
| Condition contraindication | Rule | Grayed + pill | UI | CDS-003.2 | TS-CDS-007 |
| All options unsafe → hard stop at intake | Rule | Never reaches provider | Integration | CDS-003.3 | TS-CDS-044 |
| Standard dose pre-filled | Field | From CIF list | UI | CDS-004.1 | TS-CDS-009 |
| BP flags | Flag | >150/95 amber; >180/110 red | UI | CDS-005.1 | TS-CDS-011, 045 |
| TSH flags | Flag | >4.5 red; <0.3 red | UI | CDS-005.1 | TS-CDS-012 |
| Lab flags | Flag | >365 d amber; missing red | UI | CDS-005.1, 007.1 | TS-CDS-013 |
| Symptom / history flags | Flag | 5 named flags | UI | CDS-005.1 | TS-CDS-014, 038 |
| All flags shown | Rule | None hidden | UI | CDS-005.1 | TS-CDS-023 |
| Last-prescribed date | Display | From proof | UI | CDS-005.2 | TS-CDS-046 |
| Prior Ecura Rx + refill count | Display | Same condition, 12 months | UI | CDS-006.1 | TS-CDS-047, 017 |
| Twice-a-year refill limit | Rule | ≤ 2, third not issued | UI + API | CDS-006.2 | TS-CDS-016, 017 |
| Duplicate-therapy alert + library message | Rule | Same condition | UI | CDS-006.3 | TS-CDS-015 |
| Lab answers | Display | Type, date, normal; Not done / I don't know | UI | CDS-007.1 | TS-CDS-018, 048 |
| Lab note + confirm | Action | — | UI | CDS-007.2 | TS-CDS-019, 049 |
| Narrow-window readability | NFR | — | UI | NFR-007 (draft) | TS-CDS-035 |

### Shared Data and Dependency rows
| Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|
| Allergies, current meds, pregnancy/lactation answers | Patient intake | Provider case header, Intake Form, gray-out | On submit | Confirmed | CDS-001.1, 002.1, 003.1 | TS-CDS-037, 039, 006, 043 |
| CIF allergy / pregnancy / condition mappings | Admin CIF config | Provider medication options; intake hard stop | On config change, new cases | Confirmed (configurable); mapping content Unresolved (OQ-w2-31, 32) | CDS-002.2, 003.3 | TS-CDS-042, 044 |
| Refill readings / labs / proof of use | Patient refill intake | Provider flags, lab section, last-prescribed date | On submit | Confirmed | CDS-005, 007 | TS-CDS-011–014, 018, 046 |
| Prior Ecura prescriptions | Prescription history | Provider Visit History + count | On case open | Confirmed | CDS-006.1 | TS-CDS-047 |
| Interaction source | Unknown (DB / vendor / CIF) | Alert | — | Unresolved (OQ-w2-28) | CDS-001.2 | TS-CDS-001 (observes alert only) |

### Category Applicability (06)
| Story | Pos | Neg | Edge/BVA | Security | Permission | Integration | N/A reason |
|---|---|---|---|---|---|---|---|
| CDS-001 | ✓ | ✓ | ✓ | ✓ (bypass by fast submit) | — | — | Permission: no role rule stated; Integration: source unresolved |
| CDS-002 | ✓ | ✓ | ✓ | ✓ | — | ✓ | — |
| CDS-003 | — | ✓ | ✓ | ✓ (via CDS-008) | — | ✓ | — |
| CDS-004 | ✓ | — | — | — | — | — | Negative/Edge: single pre-filled value, age rule unresolved |
| CDS-005 | ✓ | — | ✓ (BVA) | — | — | — | Security: display only |
| CDS-006 | ✓ | — | ✓ (BVA) | — | — | — | Security/Integration: none stated |
| CDS-007 | ✓ | — | ✓ | ✓ (XSS) | — | — | — |

### Technique Design (06)
| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| BP thresholds (above 150/95, above 180/110, either reading) | CDS-005.1 | BVA + EP | 150/95, 151/95, 150/96, 180/110, 181/110, 180/111; one of two readings high | TS-CDS-011, 045 |
| TSH thresholds | CDS-005.1 | BVA | 0.29, 0.30, 4.50, 4.51 | TS-CDS-012 |
| Lab age | CDS-005.1 | BVA + EP | 364, 365, 366 days; missing | TS-CDS-013 |
| Named flags | CDS-005.1 | EP | one per flag; all at once | TS-CDS-014, 038, 023 |
| Gray-out rules (allergy / pregnancy / lactation / condition × prescribed / Edit Rx) | CDS-002.2, 003 | DT | grayed + reason + not selectable; safe stays; Edit Rx; all unsafe → hard stop; bypass refused | TS-CDS-004–008, 029, 041, 043, 044 |
| Interaction presence × medication choice | CDS-001.2 | DT | interacting / none / no meds / Edit Rx alternative / change back | TS-CDS-001, 002, 027, 028, 036 |
| Refill count per condition | CDS-006.2 | BVA + EP | 0, 1, 2 prior; per condition | TS-CDS-016, 017 |
| Lab answers | CDS-007.1 | EP | normal answer, Not done, I don't know | TS-CDS-018, 048 |

## Coverage Evaluation (both tabs; black-box only)
| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 48 AC | 48 | 3 removed stories | Clarification items in 33 AC → OQs | Existing rows cited stories only, no AC | Every row now cites AC |
| 2 | Functional & rules | 61 rules | 61 | 0 | 0 | Charge amount, decision outcomes, note template, flag thresholds missing | TS-VIS-051–055, 082–084; TS-CDS-011–013 |
| 3 | Pos/Neg/Edge/Boundary | 44/26/26 | all AC with inputs | — | — | No BVA on timer, BP, TSH, labs, refill count | TS-VIS-088, 027; TS-CDS-011, 012, 013, 016 |
| 4 | API & service | 9 server-enforced rules | 9 (endpoint TBD) | Contract checks N/A (no contract) | 0 | Gate and lock only UI-checked | TS-VIS-017, 056, 078; TS-CDS-008 |
| 5 | Security & permission | 21 | 21 | — | Staff permissions (OQ-w2-02) | No PHI checks on SMS/email, no XSS | TS-VIS-054, 065, 068, 076, 085, 063, 079; TS-CDS-049 |
| 6 | Cross-portal/module | 15 dependency rows | 13 | 0 | 2 Unresolved | Patient-side results unchecked | TS-VIS-053, 057, 059, 090; TS-CDS-042, 044 |
| 7 | Data mapping & persistence | 8 | 8 | 0 | 0 | Review kept after decline, saved note | TS-VIS-006, 074 |
| 8 | State & workflow | 1 lifecycle (11 valid, 5 invalid transitions) | all | 0 | Final-state rule to confirm (OQ-w2-21) | Invalid transitions missing | TS-VIS-095, 096, 097 |
| 9 | Errors/recovery/concurrency | 8 | 8 | 0 | 0 | Second decline, cancel dialogs | TS-VIS-060, 050, 066 |
| 10 | Technique conditions | 18 technique rows | 18 | 0 | 0 | — | — |
| 11 | Regression | Config-driven: library messages, CIF mappings, price | 3 | 0 | 0 | — | TS-VIS-009, TS-CDS-042, TS-VIS-051 |
| 12 | Surface map & traceability | 45 map rows | 45 | 0 | 0 | — | — |
| — | Accessibility | — | — | — | Open (OQ-w2-40) | — | — |

## Optimization Log (including retired rows)
| Item | Action | Survivor / reason |
|---|---|---|
| TS-VIS-002 | Retired | Vague; testable part in TS-VIS-001 |
| TS-VIS-038, 039 | Retired | EPIC-DEC-US-016 Removed |
| TS-VIS-040 | Retired | No AC — OQ-w2-22 |
| TS-VIS-043 | Retired | No AC — OQ-w2-23 |
| TS-VIS-045 | Retired | No AC — OQ-w2-24 |
| TS-VIS-046, 047, 048 | Retired | Belong to EPIC-QUEUE-US-008 / tab 02; replaced here by TS-VIS-054/055/057/065 |
| TS-CDS-010, 030 | Retired | Age / weight dosing contradicts source — OQ-w2-33 |
| TS-CDS-020, 021, 033, 034 | Retired | Superseded / lab-change audit has no source; 021 and 033 were duplicates — OQ-w2-39 |
| TS-CDS-024, 025, 026 | Retired | Override reason, override audit, severity have no source — OQ-w2-28/29 |
| TS-CDS-031, 032 | Retired | Contradict / unresolved refill-limit rules — OQ-w2-36 |
| TS-VIS-016 + reset logging | Kept separate from TS-VIS-049 | Different events (acknowledged vs reset) |
| TS-CDS-021 vs 033 | Duplicate pair | Both retired (no source) |
| Security test type | Re-typed | TS-VIS-005 and 011 moved from Security to Functional (money/clinical rule, not a security control) |
Affected dimensions 1, 5, 12 re-run after retiring: no AC lost coverage.

## Final Coverage Audit (per AC)
| AC | Status | Covering scenarios | Open items |
|---|---|---|---|
| AC-EPIC-DEC-US-009.1 — Approve Confirmation | Covered | TS-VIS-001, TS-VIS-050, TS-VIS-042, TS-VIS-032, TS-VIS-033, TS-VIS-056 | — |
| AC-EPIC-DEC-US-009.2 — Charge First, Then Transmit | Covered | TS-VIS-003, TS-VIS-051, TS-VIS-032, TS-VIS-035, TS-VIS-036, TS-VIS-056, TS-VIS-005, TS-VIS-094 | OQ-w2-01 |
| AC-EPIC-DEC-US-009.3 — Outcome of Approval | Covered | TS-VIS-052, TS-VIS-053, TS-VIS-054, TS-VIS-055, TS-VIS-037, TS-VIS-094 | — |
| AC-EPIC-DEC-US-009.4 — Approval Guards | Covered | TS-VIS-031 | OQ-w2-02 |
| EPIC-DEC-US-010 (story) | Not Applicable | — | Story Removed in the sheet |
| AC-EPIC-PAY-US-014.1 — Declined Charge Stops the Prescription | Covered | TS-VIS-004, TS-VIS-005, TS-VIS-057, TS-VIS-060 | — |
| AC-EPIC-PAY-US-014.2 — Visit Stays Open With the Review Kept | Covered | TS-VIS-004, TS-VIS-006, TS-VIS-058 | OQ-w2-03 |
| AC-EPIC-PAY-US-014.3 — Recover and Send | Covered | TS-VIS-007, TS-VIS-059, TS-VIS-060 | OQ-w2-04, OQ-w2-05 |
| AC-EPIC-DEC-US-011.1 — Select Rejection Reasons | Covered | TS-VIS-008, TS-VIS-061, TS-VIS-062, TS-VIS-063, TS-VIS-066, TS-CDS-003 | OQ-w2-06 |
| AC-EPIC-DEC-US-011.2 — Pre-filled Patient Message | Covered | TS-VIS-009, TS-VIS-063 | OQ-w2-07 |
| AC-EPIC-DEC-US-011.3 — Outcome of Rejection | Covered | TS-VIS-010, TS-VIS-064, TS-VIS-065, TS-VIS-011, TS-VIS-066, TS-VIS-095 | OQ-w2-08 |
| AC-EPIC-DEC-US-012.1 — Choose the Level of Care | Covered | TS-VIS-012, TS-VIS-067, TS-VIS-096 | OQ-w2-09 |
| AC-EPIC-DEC-US-012.2 — Pre-filled Message and Note | Covered | TS-VIS-013, TS-VIS-068 | OQ-w2-10 |
| AC-EPIC-DEC-US-012.3 — Outcome of Referral | Covered | TS-VIS-014, TS-VIS-069, TS-VIS-041, TS-VIS-096 | OQ-w2-10 |
| AC-EPIC-DEC-US-012.4 — Scope | Covered | TS-VIS-070 | — |
| AC-EPIC-DEC-US-013.1 — Acknowledgment Gate | Covered | TS-VIS-015, TS-VIS-071, TS-VIS-017 | OQ-w2-11 |
| AC-EPIC-DEC-US-013.2 — Wording | Covered | TS-VIS-072 | OQ-w2-11 |
| AC-EPIC-DEC-US-013.3 — Reset and Logging | Covered | TS-VIS-016, TS-VIS-049, TS-VIS-073 | — |
| AC-EPIC-DEC-US-014.1 — Drafted Chart Note | Covered | TS-VIS-034, TS-VIS-018, TS-VIS-074, TS-VIS-075 | — |
| AC-EPIC-DEC-US-014.2 — Red-Flag Internal Note | Covered | TS-VIS-062, TS-VIS-019, TS-VIS-076 | OQ-w2-12 |
| AC-EPIC-DEC-US-014.3 — Decision Recorded and Note Signed | Covered | TS-VIS-052, TS-VIS-064, TS-VIS-020, TS-VIS-077, TS-VIS-078, TS-VIS-095 | OQ-w2-13 |
| EPIC-DEC-US-015 (story) | Not Applicable | — | Story Removed in the sheet |
| EPIC-DEC-US-016 (story) | Not Applicable | — | Story Removed in the sheet |
| AC-EPIC-DEC-US-017.1 — Add an Addendum | Covered | TS-VIS-021, TS-VIS-079 | OQ-w2-02, OQ-w2-14 |
| AC-EPIC-DEC-US-019.1 — Review the Request | Covered | TS-VIS-071, TS-VIS-022, TS-VIS-080 | OQ-w2-15 |
| AC-EPIC-DEC-US-019.2 — Sign and Issue | Covered | TS-VIS-081, TS-VIS-023 | OQ-w2-01 |
| AC-EPIC-DEC-US-019.3 — Note Content | Covered | TS-VIS-082, TS-VIS-083, TS-VIS-044, TS-VIS-084 | — |
| AC-EPIC-DEC-US-019.4 — Delivery and Lock | Covered | TS-VIS-023, TS-VIS-085 | OQ-w2-16 |
| AC-EPIC-DEC-US-022.1 — Decline the Request | Covered | TS-VIS-024, TS-VIS-086 | OQ-w2-17 |
| AC-EPIC-DEC-US-022.2 — Outcome | Covered | TS-VIS-025 | OQ-w2-18 |
| AC-EPIC-CLAR-US-002.1 — Timer | Covered | TS-VIS-087, TS-VIS-028, TS-VIS-088, TS-VIS-089 | — |
| AC-EPIC-CLAR-US-002.2 — Reminders | Covered | TS-VIS-027, TS-VIS-089 | — |
| AC-EPIC-CLAR-US-002.3 — Automatic Close | Covered | TS-VIS-088, TS-VIS-026, TS-VIS-090, TS-VIS-091, TS-VIS-097 | OQ-w2-19 |
| AC-EPIC-DEC-US-021.1 — Reopen Request | Covered | TS-VIS-092, TS-VIS-029 | OQ-w2-20 |
| AC-EPIC-DEC-US-021.2 — Decline the Reopen | Covered | TS-VIS-093 | — |
| AC-EPIC-DEC-US-021.3 — Override and Approve | Covered | TS-VIS-029, TS-VIS-031, TS-VIS-094, TS-VIS-030 | OQ-w2-02 |
| AC-EPIC-CDS-US-001.1 — Current Medications Visible | Covered | TS-CDS-037 | — |
| AC-EPIC-CDS-US-001.2 — Interaction Alert | Covered | TS-CDS-001, TS-CDS-002, TS-CDS-027, TS-CDS-028, TS-CDS-003, TS-CDS-038, TS-CDS-022, TS-CDS-036 | OQ-w2-28, OQ-w2-29 |
| AC-EPIC-CDS-US-002.1 — Allergy Chips | Covered | TS-CDS-039, TS-CDS-040 | — |
| AC-EPIC-CDS-US-002.2 — Grayed Medications | Covered | TS-CDS-004, TS-CDS-005, TS-CDS-041, TS-CDS-029, TS-CDS-042, TS-CDS-008 | OQ-w2-30 |
| AC-EPIC-CDS-US-003.1 — Pregnancy and Breastfeeding | Covered | TS-CDS-006, TS-CDS-043, TS-CDS-008 | OQ-w2-31 |
| AC-EPIC-CDS-US-003.2 — Conflicting Conditions | Covered | TS-CDS-007 | OQ-w2-32 |
| AC-EPIC-CDS-US-003.3 — Source of Rules | Covered | TS-CDS-042, TS-CDS-044 | — |
| AC-EPIC-CDS-US-004.1 — Standard Dose Shown | Covered | TS-CDS-009 | OQ-w2-33 |
| AC-EPIC-CDS-US-005.1 — Flags on a Refill Case | Covered | TS-CDS-038, TS-CDS-011, TS-CDS-045, TS-CDS-012, TS-CDS-013, TS-CDS-014, TS-CDS-023, TS-CDS-035 | — |
| AC-EPIC-CDS-US-005.2 — Last Fill | Covered | TS-CDS-046 | OQ-w2-34, OQ-w2-35 |
| AC-EPIC-CDS-US-006.1 — Prior Ecura Prescriptions Visible | Covered | TS-CDS-047, TS-CDS-017 | — |
| AC-EPIC-CDS-US-006.2 — Twice-a-Year Limit | Covered | TS-CDS-016, TS-CDS-017 | OQ-w2-36 |
| AC-EPIC-CDS-US-006.3 — Duplicate Therapy Alert | Covered | TS-CDS-015 | OQ-w2-37 |
| AC-EPIC-CDS-US-007.1 — See Reported Labs | Covered | TS-CDS-013, TS-CDS-018, TS-CDS-048, TS-CDS-035 | — |
| AC-EPIC-CDS-US-007.2 — Review, Note and Confirm | Covered | TS-CDS-019, TS-CDS-049 | OQ-w2-38, OQ-w2-39 |

Every AC row above is Covered for its testable bullets. The OQ column lists the [Needs Clarification] items in that AC that still block a full expected result. Coverage is not complete while those stay open.

## Open Questions
| ID | AC | Question | Blocks |
|---|---|---|---|
| OQ-w2-01 | DEC-009.2, DEC-019.2 | Refill visit price ($39.99 vs $49.99), and the add-on note amount, including whether it is charged when the Rx is approved but the note is not | Refill price check in TS-VIS-051; add-on charge |
| OQ-w2-02 | DEC-009.4, DEC-017.1, DEC-021.3 | Staff access to Approve & Prescribe, addenda and reopen requests; whether only Super Admin may override (A9) | Permission scenarios |
| OQ-w2-03 | PAY-014.2 | Queue tab holding a payment-failed visit, and how long it stays open | TS-VIS-006 |
| OQ-w2-04 | PAY-014.3 | Is a failed charge retried automatically; must the acknowledgment be ticked again before re-running payment | TS-VIS-006, 007 |
| OQ-w2-05 | PAY-014.3 | Control on the case to charge the updated card (design has only the badge) | TS-VIS-007 |
| OQ-w2-06 | DEC-011.1 | Is at least one rejection reason mandatory ("No reason specified" in the prototype) | TS-VIS-061 |
| OQ-w2-07 | DEC-011.2 | Where the message is edited; how generic reasons map to library messages; message for several reasons; "you may reply" conflict | TS-VIS-009 |
| OQ-w2-08 | DEC-011.3 | Rejection SMS wording | TS-VIS-065 |
| OQ-w2-09 | DEC-012.1 | Allowed levels of care | TS-VIS-012 |
| OQ-w2-10 | DEC-012.2–3 | Source of the pre-filled referral text; referral email text; whether an In-Person Care Recommendation PDF is produced | TS-VIS-013, 014 |
| OQ-w2-11 | DEC-013.1–2 | One checkbox or a checklist; final wording incl. "pregnancy status" | TS-VIS-072 |
| OQ-w2-12 | DEC-014.2 | List of red-flag internal notes per condition; data field | TS-VIS-019 |
| OQ-w2-13 | DEC-014.3 | How the note is signed; does clarification/escalation save without locking | TS-VIS-020 |
| OQ-w2-14 | DEC-017.1 | Addendum author/time, signing, edit/delete, length limit, audit | TS-VIS-021 |
| OQ-w2-15 | DEC-019.1 | Can the physician change note dates/content before issuing | TS-VIS-022 |
| OQ-w2-16 | DEC-019.4 | Can an issued note be corrected or reissued | — |
| OQ-w2-17 | DEC-022.1 | Note-decline reasons and message text | TS-VIS-024 |
| OQ-w2-18 | DEC-022.2 | Declining the note while approving the Rx on an acute visit; add-on charge | — |
| OQ-w2-19 | CLAR-002.3 | Which tab shows closed visits; reply after closure blocked or new visit | TS-VIS-026, 091 |
| OQ-w2-20 | DEC-021.1 | Must red-flag visits without a reopen request be reviewed; override scope and which red flags | TS-VIS-092 |
| OQ-w2-21 | DEC-011.3, 012.3, CLAR-002.3 | Confirm that Declined / Referred / Closed visits are final (no further decision) | TS-VIS-095–097 |
| OQ-w2-22 | — (retired TS-VIS-040) | Can a visit awaiting clarification be declined, and what happens to the open clarification | — |
| OQ-w2-23 | — (retired TS-VIS-043) | Physician view of note requests with out-of-range absence dates (EPIC-INTAKE-US-023 has no AC) | — |
| OQ-w2-24 | — (retired TS-VIS-045) | Decision on a pending visit whose patient account was deactivated | — |
| OQ-w2-25 | QUEUE-007.2 | Concurrent review: in-review lock and the message to the second user | TS-VIS-035 |
| OQ-w2-26 | AUTH-011 (draft) | Idle period; warning before timeout; unsaved work | TS-VIS-036 |
| OQ-w2-27 | ERX-001.2 | Order behaviour for "Let my physician choose" | TS-VIS-042 |
| OQ-w2-28 | CDS-001.2 | Interaction source and severities shown (retired TS-CDS-026) | TS-CDS-001 |
| OQ-w2-29 | CDS-001.2 | Does a severe interaction block or warn; reason and audit when proceeding (retired TS-CDS-024, 025) | TS-CDS-022 |
| OQ-w2-30 | CDS-002.2 | Can the physician override a grayed option | TS-CDS-041 |
| OQ-w2-31 | CDS-003.1 | Pregnancy/lactation gray-out list per condition (A6) | TS-CDS-006, 043 |
| OQ-w2-32 | CDS-003.2 | Condition-to-medication contraindication mapping | TS-CDS-007 |
| OQ-w2-33 | CDS-004.1 | Any age-specific dose (retired TS-CDS-010, 030) | TS-CDS-009 |
| OQ-w2-34 | CDS-005.2 | Period for "last fill too long ago" | TS-CDS-046 |
| OQ-w2-35 | CDS-005.2 | Which refill flags reach the provider vs auto-decline; chest pain; 200/150 vs 150/95 and 180/110 | TS-CDS-011, 014 |
| OQ-w2-36 | CDS-006.2 | Where the twice-a-year limit is enforced; acute applicability; "similar condition"; rolling vs calendar; approved-only count (retired TS-CDS-031, 032) | TS-CDS-016 |
| OQ-w2-37 | CDS-006.3 | "Too soon" interval for duplicate therapy | TS-CDS-015 |
| OQ-w2-38 | CDS-007.2 | Lab upload in Phase 1 refills | TS-CDS-018 |
| OQ-w2-39 | CDS-007.2 | "Superseded" and confirmed/verified lab status; audit of lab changes (retired TS-CDS-020, 021, 033, 034) | — |
| OQ-w2-40 | — | Accessibility criteria for Visit Actions and CDS screens | Accessibility dimension |
| OQ-w2-41 | DEC-013.1 | The "Escalate / Flag" action has no story in this section; confirm its owner | — |


---

## Provider Portal — worker w3 (07 Prescription Management · 10 Intake Form Builder · 12 Payments)

Run 2026-11-06 · Strategist [FS] Enterprise, UPDATE mode. Tab 07 uses published sheet AC. Tabs 10 and 12 use **local draft AC (2026-11-04), pending approval**; every row there carries that note. Black-box only. API Endpoint blank (no contract); "(API, endpoint TBD)" in steps marks server-enforced checks.

### 07 Prescription Management

Existing: 26 · kept 8 · updated 17 · retired 1 · new 28 · final 53

Priority {"P1":37,"P2":15,"P3":1} · Test Type {"Functional":26,"Security":15,"Integration":11,"UI":1} · Category {"Positive":21,"Edge Case":7,"Negative":9,"Integration":10,"Security":6}

#### Test Surface Map

| Story | AC / element | Layer | Covered By |
|---|---|---|---|
| EPIC-ERX-US-001 | AC-EPIC-ERX-US-001.1 Pre-filled Order | UI | TS-ERX-001, TS-ERX-027 |
| EPIC-ERX-US-001 | AC-EPIC-ERX-US-001.2 Source of the Order | UI | TS-ERX-002, TS-ERX-028, TS-ERX-029, TS-ERX-030 |
| EPIC-ERX-US-002 | AC-EPIC-ERX-US-002.1 Edit Before Transmission | UI | TS-ERX-003, TS-ERX-005, TS-ERX-031 |
| EPIC-ERX-US-002 | AC-EPIC-ERX-US-002.2 Edit Scope | UI + API | TS-ERX-003, TS-ERX-032 |
| EPIC-ERX-US-002 | AC-EPIC-ERX-US-002.3 Record of the Change | UI | TS-ERX-033, TS-ERX-034, TS-ERX-035 |
| EPIC-ERX-US-003 | AC-EPIC-ERX-US-003.1 Change Without Patient Confirmation | UI | TS-ERX-006 |
| EPIC-ERX-US-003 | AC-EPIC-ERX-US-003.2 Clarification Before a Material Change | UI | TS-ERX-007, TS-ERX-036 |
| EPIC-ERX-US-003 | AC-EPIC-ERX-US-003.3 Patient Told the Final Prescription | UI | TS-ERX-008, TS-ERX-026 |
| EPIC-ERX-US-004 | AC-EPIC-ERX-US-004.1 Pharmacy on the Case | UI | TS-ERX-009, TS-ERX-037 |
| EPIC-ERX-US-004 | AC-EPIC-ERX-US-004.2 Pharmacy Data | UI + API | TS-ERX-038, TS-ERX-039 |
| EPIC-ERX-US-005 | AC-EPIC-ERX-US-005.1 Approve and Transmit | UI + API | TS-ERX-012, TS-ERX-043, TS-ERX-013, TS-ERX-047 |
| EPIC-ERX-US-005 | AC-EPIC-ERX-US-005.2 Payment Fails | UI | TS-ERX-013, TS-ERX-044 |
| EPIC-ERX-US-005 | AC-EPIC-ERX-US-005.3 After a Successful Send | UI | TS-ERX-045, TS-ERX-046, TS-ERX-048 |
| EPIC-ERX-US-006 | AC-EPIC-ERX-US-006.1 Status per Prescription | UI | TS-ERX-014, TS-ERX-015 |
| EPIC-ERX-US-007 | AC-EPIC-ERX-US-007.1 Automatic Retry | UI | TS-ERX-016, TS-ERX-049 |
| EPIC-ERX-US-007 | AC-EPIC-ERX-US-007.2 Clinician Actions After Failure | UI | TS-ERX-017, TS-ERX-018, TS-ERX-019, TS-ERX-050 |
| EPIC-ERX-US-007 | AC-EPIC-ERX-US-007.3 Cancel and Refund | UI | TS-ERX-019 |
| EPIC-ERX-US-008 | AC-EPIC-ERX-US-008.1 Maintain the Note per Condition | UI | TS-ERX-020, TS-ERX-053 |
| EPIC-ERX-US-008 | AC-EPIC-ERX-US-008.2 Note Rules | UI | TS-ERX-051, TS-ERX-021 |
| EPIC-ERX-US-008 | AC-EPIC-ERX-US-008.3 Statute and Universal Footer | UI | TS-ERX-022, TS-ERX-052 |
| EPIC-ERX-US-010 | AC-EPIC-ERX-US-010.1 Cancel and Replace | UI | TS-ERX-005, TS-ERX-023, TS-ERX-024, TS-ERX-054 |
| EPIC-ERX-US-010 | AC-EPIC-ERX-US-010.2 Documentation | UI | TS-ERX-025, TS-ERX-026 |
| EPIC-ERX-US-011 | AC-EPIC-ERX-US-011.1 Change During Review | UI | TS-ERX-010, TS-ERX-040 |
| EPIC-ERX-US-011 | AC-EPIC-ERX-US-011.2 After Transmission | UI + API | TS-ERX-011, TS-ERX-041, TS-ERX-042 |

### 10 Intake Form Builder

Existing: 14 · kept 4 · updated 9 · retired 1 · new 10 · final 23

Priority {"P1":15,"P2":8} · Test Type {"Functional":12,"Integration":5,"Security":6} · Category {"Positive":9,"Negative":2,"Integration":5,"Security":3,"Edge Case":3,"Permission":1}

#### Test Surface Map

| Story | AC / element | Layer | Covered By |
|---|---|---|---|
| EPIC-CFG-US-001 | AC-EPIC-CFG-US-001.1 Questions | UI | TS-FRM-001, TS-FRM-002, TS-FRM-015 |
| EPIC-CFG-US-001 | AC-EPIC-CFG-US-001.2 Show-If Rules | UI | TS-FRM-003 |
| EPIC-CFG-US-001 | AC-EPIC-CFG-US-001.3 Answer Outcomes and Patient Message | UI | TS-FRM-004, TS-FRM-016, TS-FRM-017, TS-FRM-005, TS-FRM-018 |
| EPIC-CFG-US-001 | AC-EPIC-CFG-US-001.4 Photo Requirements | UI | TS-FRM-006 |
| EPIC-CFG-US-001 | AC-EPIC-CFG-US-001.5 Access and Content | UI + API | TS-FRM-008, TS-FRM-019, TS-FRM-020, TS-FRM-021, TS-FRM-022 |
| EPIC-CFG-US-002 | Story Removed in sheet | — | N/A |
| EPIC-CFG-US-003 | AC-EPIC-CFG-US-003.1 Preview | UI + API | TS-FRM-009, TS-FRM-010 |
| EPIC-CFG-US-003 | AC-EPIC-CFG-US-003.2 Draft and Publish | UI | TS-FRM-022, TS-FRM-011, TS-FRM-013, TS-FRM-023, TS-FRM-024 |
| EPIC-CFG-US-003 | AC-EPIC-CFG-US-003.3 Version History | UI | TS-FRM-012, TS-FRM-014 |

### 12 Payments

Existing: 20 · kept 3 · updated 14 · retired 3 · new 15 · final 32

Priority {"P1":29,"P2":3} · Test Type {"Functional":10,"Integration":8,"Security":14} · Category {"Positive":11,"Negative":6,"Integration":6,"Edge Case":4,"Security":4,"Permission":1}

#### Test Surface Map

| Story | AC / element | Layer | Covered By |
|---|---|---|---|
| EPIC-PAY-US-001 | AC-EPIC-PAY-US-001.1 Status on the Visit | UI | TS-PAY-001, TS-PAY-003, TS-PAY-002 |
| EPIC-PAY-US-001 | AC-EPIC-PAY-US-001.2 Failed Payment | UI | TS-PAY-021, TS-PAY-022 |
| EPIC-PAY-US-002 | AC-EPIC-PAY-US-002.1 Refund Section | UI | TS-PAY-004, TS-PAY-023 |
| EPIC-PAY-US-002 | AC-EPIC-PAY-US-002.2 Approve | UI | TS-PAY-005, TS-PAY-007 |
| EPIC-PAY-US-002 | AC-EPIC-PAY-US-002.3 Decline with a Message | UI | TS-PAY-006, TS-PAY-026 |
| EPIC-PAY-US-002 | AC-EPIC-PAY-US-002.4 Qualifying Requests | UI | TS-PAY-024 |
| EPIC-PAY-US-002 | AC-EPIC-PAY-US-002.5 Who Decides and Audit | UI | TS-PAY-025 |
| EPIC-PAY-US-003 | AC-EPIC-PAY-US-003.1 Access | UI + API | TS-PAY-010 |
| EPIC-PAY-US-003 | AC-EPIC-PAY-US-003.2 Transactions and Refunds | UI | TS-PAY-008 |
| EPIC-PAY-US-004 | Story Removed in sheet | — | N/A |
| EPIC-PAY-US-008 | AC-EPIC-PAY-US-008.1 Enter the Card | UI | TS-PAY-011, TS-PAY-012 |
| EPIC-PAY-US-008 | AC-EPIC-PAY-US-008.2 No Charge on Entry | UI | TS-PAY-027 |
| EPIC-PAY-US-008 | AC-EPIC-PAY-US-008.3 Audit | UI | TS-PAY-028 |
| EPIC-PAY-US-012 | AC-EPIC-PAY-US-012.1 Updated Card Notice | UI | TS-PAY-022, TS-PAY-029 |
| EPIC-PAY-US-012 | AC-EPIC-PAY-US-012.2 Charge and Send | UI | TS-PAY-014, TS-PAY-015, TS-PAY-030 |
| EPIC-PAY-US-013 | AC-EPIC-PAY-US-013.1 Start a Refund | UI | TS-PAY-016, TS-PAY-031, TS-PAY-032, TS-PAY-017, TS-PAY-034, TS-PAY-035 |
| EPIC-PAY-US-013 | AC-EPIC-PAY-US-013.2 Amount | UI | TS-PAY-033 |
| EPIC-PAY-US-013 | AC-EPIC-PAY-US-013.3 Result | UI | TS-PAY-018, TS-PAY-019 |

#### Shared Data and Dependency rows

| # | Entity / field | Source | Destinations | Direction / timing | Status | AC | Covered By |
|---|---|---|---|---|---|---|---|
| D1 | Selected medication + add-on | Patient intake | Provider order, ScriptSure | Patient → provider at submit; provider → ScriptSure at transmit | Confirmed | ERX-001.1, .2 | TS-ERX-001, 027, 029, 030 |
| D2 | Final prescribed medication | Order / Edit Rx / Correct | Patient portal, patient notification | After transmit | Confirmed | ERX-003.3, ERX-010.2 | TS-ERX-008, 026 |
| D3 | Pharmacy (name, address, phone, NCPDP) | Patient pharmacy step | Case card, approve dialog, ScriptSure | Patient → provider; provider change wins until transmit | Confirmed | ERX-004, ERX-011 | TS-ERX-009, 010, 037, 038, 042 |
| D4 | Patient self-service vs provider pharmacy change | Both portals | Visit pharmacy | Before transmit (conflict) | Unresolved | ERX-011.2 | OQ-w3-08 |
| D5 | Charge before transmission | Approve & Prescribe | Payment processor, ScriptSure, patient alert | Charge first; transmit on success | Confirmed | ERX-005.1, .2; PAY-012 | TS-ERX-012, 013, 044; TS-PAY-014, 015, 021 |
| D6 | Pharmacy note + statute + footer | Configuration per condition | Every outbound prescription | Config → each transmit | Confirmed (wording Unresolved) | ERX-008 | TS-ERX-020, 022, 052 |
| D7 | Questionnaire version | Builder | Patient intake, submitted visit, physician case | Publish → new visits only | Confirmed | CFG-001.5, CFG-003.2 | TS-FRM-011, 013, 022, 023 |
| D8 | Yellow / hard-stop / red-flag outcomes | Builder | Patient intake, physician queue highlight | Publish → intake | Confirmed (outcome list Unresolved) | CFG-001.3 | TS-FRM-005, 016, 017 |
| D9 | Payment status | Payment processor | Queue, case, patient Payments/receipt | On charge/refund | Confirmed | PAY-001, PAY-002.2, PAY-013.3 | TS-PAY-001, 002, 003, 005, 018 |
| D10 | Refund request | Patient Portal (EPIC-PAY-US-011) | Refund section | Patient → provider; decision → patient | Confirmed | PAY-002 | TS-PAY-004, 005, 006, 024 |
| D11 | Card entered by staff/physician | Provider Portal | Patient saved cards; charge on approval | Provider → patient record | Confirmed | PAY-008 | TS-PAY-011, 027 |
| D12 | Updated card / patient pays from portal | Patient Portal | Provider visit notice | Patient → provider | Confirmed | PAY-012.1 | TS-PAY-022, 029 |
| D13 | Audit events | Each action | Audit log | On action | Confirmed | ERX-002.3, 007.2, 010.2, 011.2; CFG-003.3; PAY-002.5, 008.3, 013.3 | TS-ERX-025, 033, 041, 050; TS-FRM-014; TS-PAY-019, 025, 028 |

#### Category Applicability

| Category | 07 | 10 | 12 |
|---|---|---|---|
| Functional/business rules | Applied | Applied | Applied |
| Input validation (EP/BVA) | Note 210 chars BVA; edit fields Open (OQ-w3-03) | Wording/special characters; required fields Open (OQ-w3-26) | Reason required; 48 h BVA; card validation Open (OQ-w3-33) |
| Actions & interruptions | Double approve | Double publish | Double approve / refund / run payment |
| States | Pending → transmitted → failed / cancelled / replaced | Draft → published → version | Requested → refunded / declined; failed → paid |
| Lists/search/filter | Pharmacy list | N/A — no list/filter in AC | Refund section; ledger date filter |
| API/service | Request-level checks (endpoint TBD) | Role bypass by request | Ledger access by request |
| Security/authZ | XSS; no print/download; editor role Open (OQ-w3-13) | Super Admin only; XSS | Ledger role; internal note hidden; XSS |
| Integration | ScriptSure, patient portal, notifications | Patient intake, physician queue | Payment processor, patient portal |
| Data integrity | Original order preserved | Version stored; answers unchanged | One refund per action |
| Accessibility | Open (OQ-w3-38) | Open | Open |

#### Technique Design

| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Prescription lifecycle | ERX-002.1, 006, 007, 010, 011.2 | ST | Valid: pending→transmitted, transmitted→replaced, failed→resent/changed/cancelled. Invalid: edit/change after transmit, correct before transmit | TS-ERX-005, 011, 016–019, 023, 042, 054 |
| Charge result × transmission | ERX-005.1–.2, PAY-012.2 | DT | Charge OK → send; fail → no send + alert; retry fail → alert again | TS-ERX-012, 013, 044; TS-PAY-014, 015 |
| Pharmacy note length | ERX-008.2 | BVA | 209 / 210 / 211 | TS-ERX-051 |
| Statute per patient state | ERX-008.3 | EP | Two state classes | TS-ERX-022 |
| Out-of-state pharmacy | ERX-004.2 | DT | Same / different state | TS-ERX-039 |
| Several urgency outcomes | CFG-001.3 | DT | Urgent; Urgent+Urgent; Urgent+Emergency | TS-FRM-016 |
| Show-if | CFG-001.2 | DT | Match / no match | TS-FRM-003 |
| Role × builder / ledger | CFG-001.5, PAY-003.1 | DT | Super Admin / Physician / Staff (Staff ledger Open) | TS-FRM-008, 019; TS-PAY-010 |
| Questionnaire versions | CFG-003.2 | ST | Draft hidden → publish → new visits; in-progress stays on old | TS-FRM-011, 013, 022, 023 |
| Not-approved outcomes → $0 | PAY-001.1 | EP | declined, referred, closed no response, expired | TS-PAY-003 |
| Refund window | PAY-002.4 | BVA | 47:59 / 48:00 / 48:01 | TS-PAY-024 |
| Refund selection | PAY-013.1 | EP | charged / refunded / $0 | TS-PAY-032 |
| Double actions, script text | Flow patterns | EG | Double approve, publish, refund, run payment; script in reason, note, question, message | TS-ERX-035, 047, 053; TS-FRM-021, 024; TS-PAY-007, 026, 030, 034, 035 |
| Secure card fields (vendor unknown) | PAY-008.1 | EX | Charter: inspect fields once vendor is fixed | TS-PAY-012 |

No sampling or pairwise reduction used.

#### Coverage Evaluation (black-box; white-box not assessed)

| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 49 AC | 49 | 0 | 0 (clarifications as OQs) | ACs with no existing scenario | 53 new scenarios |
| 2 | Functional & rules | 49 | 49 | 0 | 0 | Add-on, NDC, CIF-only list, prior-auth text | TS-ERX-028–030, 052 |
| 3 | Pos/Neg/Edge/Boundary | All AC | All | — | — | No BVA on note or refund window | TS-ERX-051, TS-PAY-024 |
| 4 | API & service | Server-enforced rules | UI + request checks | Contract-level | Endpoints TBD | Role bypass, off-list med, post-transmit change | TS-ERX-032, 042, 043; TS-FRM-019; TS-PAY-010 |
| 5 | Security & permission | Roles, XSS, money | Covered | — | Roles OQ-w3-13, 30, 32 | XSS, double actions | 9 added |
| 6 | Cross-portal/module | D1–D13 | 12 | 0 | 1 (D4) | Patient alert, B2 message, yellow highlight | TS-ERX-044, 045, 049; TS-FRM-017 |
| 7 | Data mapping & persistence | Version, original order, NCPDP | Covered | — | — | Version on visit | TS-FRM-023, TS-ERX-038 |
| 8 | State & workflow | 3 models | 3 | — | Status list OQ-w3-10 | Invalid transitions | TS-ERX-042, 054; TS-PAY-023 |
| 9 | Errors/recovery/concurrency | Failures, double actions | Covered | — | — | Double actions | 5 added |
| 10 | Technique conditions | 14 rows | 14 | — | — | — | — |
| 11 | Regression | Config → outbound / intake | D6–D8 | — | — | — | — |
| 12 | Surface map & traceability | All rows | All | — | — | Story only in Comments | User Story with AC IDs on every row |

#### Optimization Log

| Action | ID | Detail |
|---|---|---|
| Retired | TS-ERX-004 | Asserted that an invalid quantity or duration is refused; no AC states quantity/duration limits, and whether these fields are editable at all is open (AC-EPIC-ERX-US-002.2 → OQ-w3-03). |
| Retired | TS-FRM-007 | Asserted that a question cannot be saved without required detail; no AC states required fields or validation messages for the builder (logged OQ-w3-26). |
| Retired | TS-PAY-009 | Asserted reconciliation totals; whether totals are shown and must match Dashboard revenue is open (AC-EPIC-PAY-US-003.2 item 4 → OQ-w3-31). |
| Retired | TS-PAY-013 | Asserted an invalid card is refused with a validation rule; no AC states card validation (payment vendor pending A3) — OQ-w3-33. |
| Retired | TS-PAY-020 | Asserted a role restriction for issuing refunds; which roles may issue is open (AC-EPIC-PAY-US-013.3 item 4, Questions Sheet R6) — OQ-w3-30. Re-add once roles are confirmed. |
| Reference fix | TS-FRM-010 | Dropped citation of EPIC-CFG-US-002 (Removed); now cites CFG-003.1 |
| Merged | — | No duplicates within these tabs; patient-side refund/payment scenarios stay distinct (different portal and role) |

#### Final Coverage Audit

| AC | Status | Covered By |
|---|---|---|
| AC-EPIC-ERX-US-001.1 | Covered | TS-ERX-001, TS-ERX-027 |
| AC-EPIC-ERX-US-001.2 | Covered (clarifications: OQ-w3-01, OQ-w3-02) | TS-ERX-002, TS-ERX-028, TS-ERX-029, TS-ERX-030 |
| AC-EPIC-ERX-US-002.1 | Covered | TS-ERX-003, TS-ERX-005, TS-ERX-031 |
| AC-EPIC-ERX-US-002.2 | Covered (clarifications: OQ-w3-03, OQ-w3-04) | TS-ERX-003, TS-ERX-032 |
| AC-EPIC-ERX-US-002.3 | Covered (clarifications: OQ-w3-05) | TS-ERX-033, TS-ERX-034, TS-ERX-035 |
| AC-EPIC-ERX-US-003.1 | Covered | TS-ERX-006 |
| AC-EPIC-ERX-US-003.2 | Covered (clarifications: OQ-w3-06) | TS-ERX-007, TS-ERX-036 |
| AC-EPIC-ERX-US-003.3 | Covered | TS-ERX-008, TS-ERX-026 |
| AC-EPIC-ERX-US-004.1 | Covered | TS-ERX-009, TS-ERX-037 |
| AC-EPIC-ERX-US-004.2 | Covered (clarifications: OQ-w3-07) | TS-ERX-038, TS-ERX-039 |
| AC-EPIC-ERX-US-005.1 | Covered | TS-ERX-012, TS-ERX-043, TS-ERX-013, TS-ERX-047 |
| AC-EPIC-ERX-US-005.2 | Covered | TS-ERX-013, TS-ERX-044 |
| AC-EPIC-ERX-US-005.3 | Covered (clarifications: OQ-w3-09) | TS-ERX-045, TS-ERX-046, TS-ERX-048 |
| AC-EPIC-ERX-US-006.1 | Covered (clarifications: OQ-w3-10) | TS-ERX-014, TS-ERX-015 |
| AC-EPIC-ERX-US-007.1 | Covered (clarifications: OQ-w3-11) | TS-ERX-016, TS-ERX-049 |
| AC-EPIC-ERX-US-007.2 | Covered | TS-ERX-017, TS-ERX-018, TS-ERX-019, TS-ERX-050 |
| AC-EPIC-ERX-US-007.3 | Covered (clarifications: OQ-w3-12) | TS-ERX-019 |
| AC-EPIC-ERX-US-008.1 | Covered (clarifications: OQ-w3-13) | TS-ERX-020, TS-ERX-053 |
| AC-EPIC-ERX-US-008.2 | Covered (clarifications: OQ-w3-14, OQ-w3-15) | TS-ERX-051, TS-ERX-021 |
| AC-EPIC-ERX-US-008.3 | Covered (clarifications: OQ-w3-16) | TS-ERX-022, TS-ERX-052 |
| AC-EPIC-ERX-US-010.1 | Covered | TS-ERX-005, TS-ERX-023, TS-ERX-024, TS-ERX-054 |
| AC-EPIC-ERX-US-010.2 | Covered (clarifications: OQ-w3-17, OQ-w3-18, OQ-w3-19) | TS-ERX-025, TS-ERX-026 |
| AC-EPIC-ERX-US-011.1 | Covered | TS-ERX-010, TS-ERX-040 |
| AC-EPIC-ERX-US-011.2 | Covered (clarifications: OQ-w3-08) | TS-ERX-011, TS-ERX-041, TS-ERX-042 |
| AC-EPIC-CFG-US-001.1 | Covered (clarifications: OQ-w3-20, OQ-w3-26) | TS-FRM-001, TS-FRM-002, TS-FRM-015 |
| AC-EPIC-CFG-US-001.2 | Covered (clarifications: OQ-w3-21) | TS-FRM-003 |
| AC-EPIC-CFG-US-001.3 | Covered (clarifications: OQ-w3-22) | TS-FRM-004, TS-FRM-016, TS-FRM-017, TS-FRM-005, TS-FRM-018 |
| AC-EPIC-CFG-US-001.4 | Covered (clarifications: OQ-w3-23) | TS-FRM-006 |
| AC-EPIC-CFG-US-001.5 | Covered | TS-FRM-008, TS-FRM-019, TS-FRM-020, TS-FRM-021, TS-FRM-022 |
| EPIC-CFG-US-002 (story) | Not Applicable — Removed in sheet | — |
| AC-EPIC-CFG-US-003.1 | Covered (clarifications: OQ-w3-24) | TS-FRM-009, TS-FRM-010 |
| AC-EPIC-CFG-US-003.2 | Covered | TS-FRM-022, TS-FRM-011, TS-FRM-013, TS-FRM-023, TS-FRM-024 |
| AC-EPIC-CFG-US-003.3 | Covered (clarifications: OQ-w3-25) | TS-FRM-012, TS-FRM-014 |
| AC-EPIC-PAY-US-001.1 | Covered (clarifications: OQ-w3-27) | TS-PAY-001, TS-PAY-003, TS-PAY-002 |
| AC-EPIC-PAY-US-001.2 | Covered | TS-PAY-021, TS-PAY-022 |
| AC-EPIC-PAY-US-002.1 | Covered | TS-PAY-004, TS-PAY-023 |
| AC-EPIC-PAY-US-002.2 | Covered (clarifications: OQ-w3-28) | TS-PAY-005, TS-PAY-007 |
| AC-EPIC-PAY-US-002.3 | Covered | TS-PAY-006, TS-PAY-026 |
| AC-EPIC-PAY-US-002.4 | Covered (clarifications: OQ-w3-29) | TS-PAY-024 |
| AC-EPIC-PAY-US-002.5 | Covered (clarifications: OQ-w3-30) | TS-PAY-025 |
| AC-EPIC-PAY-US-003.1 | Covered (clarifications: OQ-w3-32) | TS-PAY-010 |
| AC-EPIC-PAY-US-003.2 | Covered (clarifications: OQ-w3-31) | TS-PAY-008 |
| EPIC-PAY-US-004 (story) | Not Applicable — Removed in sheet | — |
| AC-EPIC-PAY-US-008.1 | Covered (clarifications: OQ-w3-33) | TS-PAY-011, TS-PAY-012 |
| AC-EPIC-PAY-US-008.2 | Covered (clarifications: OQ-w3-34) | TS-PAY-027 |
| AC-EPIC-PAY-US-008.3 | Covered | TS-PAY-028 |
| AC-EPIC-PAY-US-012.1 | Covered | TS-PAY-022, TS-PAY-029 |
| AC-EPIC-PAY-US-012.2 | Covered (clarifications: OQ-w3-35) | TS-PAY-014, TS-PAY-015, TS-PAY-030 |
| AC-EPIC-PAY-US-013.1 | Covered (clarifications: OQ-w3-36) | TS-PAY-016, TS-PAY-031, TS-PAY-032, TS-PAY-017, TS-PAY-034, TS-PAY-035 |
| AC-EPIC-PAY-US-013.2 | Covered | TS-PAY-033 |
| AC-EPIC-PAY-US-013.3 | Covered (clarifications: OQ-w3-37) | TS-PAY-018, TS-PAY-019 |

Every AC is Covered as written. The clarification items stay Open as questions, not as covered rules.

#### Open Questions

| OQ | AC | Question |
|---|---|---|
| OQ-w3-10 | AC-EPIC-ERX-US-006.1 | Full transmission status list and wording; pickup tracking in Phase 1 (DP 41) |
| OQ-w3-11 | AC-EPIC-ERX-US-007.1 | Whether one automatic retry applies under charge-first |
| OQ-w3-12 | AC-EPIC-ERX-US-007.3 | Cancel after failure: automatic refund or approval; visit outcome recorded; Dev Spec conflict |
| OQ-w3-13 | AC-EPIC-ERX-US-008.1 | Who can edit the pharmacy note (Super Admin only?) (A9); editable vs hard-coded per condition |
| OQ-w3-14 | AC-EPIC-ERX-US-008.2 | Whether the 210-character limit includes the statute and universal footer |
| OQ-w3-15 | AC-EPIC-ERX-US-008.2 | Block or guideline for a note naming a drug, dose or quantity |
| OQ-w3-16 | AC-EPIC-ERX-US-008.3 | Statute text per state and universal footer wording |
| OQ-w3-17 | AC-EPIC-ERX-US-010.2 | Whether the eRx vendor supports cancellation messages; any charge or refund on correction (DP 56) |
| OQ-w3-18 | AC-EPIC-ERX-US-010.2 | How the locked chart note documents a correction (addendum?) |
| OQ-w3-19 | AC-EPIC-ERX-US-010.2 | Whether and how the patient is notified of a correction; can a correction go to a different pharmacy |
| OQ-w3-20 | AC-EPIC-CFG-US-001.1 | Which steps are built-in and locked; "Allergy checklist" and "Conditional" types |
| OQ-w3-21 | AC-EPIC-CFG-US-001.2 | Show-if rule format (several conditions, AND/OR) |
| OQ-w3-22 | AC-EPIC-CFG-US-001.3 | Final outcome list and what advisory, redirect and exit do; can the client add hard-stop logic without code (A23) |
| OQ-w3-23 | AC-EPIC-CFG-US-001.4 | Photo requirements edited in the questionnaire or in the condition's visit rules |
| OQ-w3-24 | AC-EPIC-CFG-US-003.1 | Whether the preview runs show-if rules and outcomes |
| OQ-w3-25 | AC-EPIC-CFG-US-003.3 | Whether an older version can be viewed in full or restored |
| OQ-w3-26 | AC-EPIC-CFG-US-001.1 | Required fields and validation messages in the builder (retired TS-FRM-007) |
| OQ-w3-27 | AC-EPIC-PAY-US-001.1 | Full provider-side payment status list |
| OQ-w3-28 | AC-EPIC-PAY-US-002.2 | Partial refunds (A11) |
| OQ-w3-29 | AC-EPIC-PAY-US-002.4 | Inclusive 48 h boundary; other qualifying reasons; duplicate-visit 48 h limit (O5) |
| OQ-w3-30 | AC-EPIC-PAY-US-002.5 | Which roles can decide and issue refunds (R6, A9) (retired TS-PAY-020) |
| OQ-w3-31 | AC-EPIC-PAY-US-003.2 | Ledger columns, failed charges, export, totals and reconciliation with Dashboard (retired TS-PAY-009) |
| OQ-w3-32 | AC-EPIC-PAY-US-003.1 | Whether Staff can open the ledger |
| OQ-w3-33 | AC-EPIC-PAY-US-008.1 | Payment vendor (A3); what the portal user sees after saving a card; card validation (retired TS-PAY-013) |
| OQ-w3-34 | AC-EPIC-PAY-US-008.2 | Whether a staff-entered card becomes default; is the patient notified |
| OQ-w3-35 | AC-EPIC-PAY-US-012.2 | How long a failed-payment visit stays open; is the charge the original amount |
| OQ-w3-36 | AC-EPIC-PAY-US-013.1 | Refund reason list |
| OQ-w3-37 | AC-EPIC-PAY-US-013.3 | Whether the patient is notified of a refund without a request |
| OQ-w3-38 | All | Accessibility criteria for the Provider Portal (none stated; no WCAG level assumed) |
| OQ-w3-01 | AC-EPIC-ERX-US-001.2 | What the order shows when the patient chose "Let my physician choose" (no pre-fill or a default medication) |
| OQ-w3-02 | AC-EPIC-ERX-US-001.2 | NDC IDs pending (A6); handling of a listed medication with no NDC or discontinued in ScriptSure (O12) |
| OQ-w3-03 | AC-EPIC-ERX-US-002.2 | Which fields are editable in Edit Rx (strength, directions, quantity, duration) and their limits |
| OQ-w3-04 | AC-EPIC-ERX-US-002.2 | Whether an off-list substitute medication can ever be prescribed |
| OQ-w3-05 | AC-EPIC-ERX-US-002.3 | Whether "Confirm & send updated prescription" approves and transmits in one step or returns to the order |
| OQ-w3-06 | AC-EPIC-ERX-US-003.2 | Whether Request Clarification is required or optional for a material change |
| OQ-w3-07 | AC-EPIC-ERX-US-004.2 | Whether the pharmacy fax number is shown to the physician (A24) |
| OQ-w3-08 | AC-EPIC-ERX-US-011.2 | Search area for the physician's pharmacy list; request vs self-service patient pharmacy change |
| OQ-w3-09 | AC-EPIC-ERX-US-005.3 | Re-authentication before approval and licensure check before transmission in Phase 1 (Dev Spec §7.1, §7.4) |


---

## w4 — 08 Messaging · 11 Condition Catalogue

Inputs: Messaging uses the published sheet AC. Condition Catalogue uses the local draft AC of 2026-11-04 (not yet published or approved), so every Catalogue row carries the note "AC draft — pending approval". Cross-cites to CFG-016, USR-005, NFR-005 and AUDIT-001 are draft AC as well. No API contract exists, so no endpoint is named.

### 08 Messaging

Existing: 30 · kept 2 · updated 25 · retired 3 · new 78 · final 105

Priority: P1 60 · P2 35 · P3 10 · Test Type: Functional 83 · Integration 12 · Security 10 · Category: Positive 46 · Negative 14 · Integration 12 · Edge Case 23 · Security 7 · Permission 3

### 11 Condition Catalogue

Existing: 24 · kept 4 · updated 20 · retired 0 · new 42 · final 66

Priority: P1 30 · P3 10 · P2 26 · Test Type: Functional 44 · Integration 18 · Security 4 · Category: Positive 25 · Integration 18 · Edge Case 13 · Negative 6 · Security 3 · Permission 1

### Test Surface Maps (compact)

| Story | Elements (type) | Layer | Covered By |
|---|---|---|---|
| EPIC-MSG-US-002 | Thread intake (rule), ESC- ref (field), quick filters ×4 (list), search (field), thread card fields (list), unread marker (state), thread view + visit context (detail), Open case (action), Staff/physician scope (role) | UI; server-enforced rows marked in scenario | TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-031, TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036, TS-MSG-037, TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-042 |
| EPIC-MSG-US-003 | Template picker (list), variable fill (rule), reply text (field: empty/whitespace/length), Send (action: double, failure), SMS (notification, no PHI), chart log (integration), prohibited wording (rule) | UI; server-enforced rows marked in scenario | TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-043, TS-MSG-044, TS-MSG-045, TS-MSG-046, TS-MSG-047, TS-MSG-048, TS-MSG-049, TS-MSG-050, TS-MSG-051, TS-MSG-052 |
| EPIC-MSG-US-004 | Resolve by reply / without reply (action), Needs reply ↔ Resolved ↔ Reopen requests (state), 7-day window (BVA), reason prompt (OQ), chart update (integration) | UI; server-enforced rows marked in scenario | TS-MSG-048, TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-053, TS-MSG-054, TS-MSG-055, TS-MSG-056, TS-MSG-057, TS-MSG-058 |
| EPIC-MSG-US-005 | Preset/own questions (field), Send (action), "Clarification requested" (state), 72 h timer + 24/48 h reminders (BVA), auto-close (state), B3 + SMS text (notification), reply stepper + badge (integration) | UI; server-enforced rows marked in scenario | TS-MSG-011, TS-MSG-012, TS-MSG-059, TS-MSG-060, TS-MSG-061, TS-MSG-062, TS-MSG-063, TS-MSG-064, TS-MSG-065, TS-MSG-066, TS-MSG-067 |
| EPIC-MSG-US-011 | Routing order (DT), 4 auto-send triggers (DT), missing/conflicting answers (EP), EMERGENCY/REVIEW/AUTO (EP), holding/after-hours/closed (DT), confirmed routes (BVA 4 h, 24 h) | UI; server-enforced rows marked in scenario | TS-MSG-014, TS-MSG-015, TS-MSG-016, TS-MSG-068, TS-MSG-069, TS-MSG-070, TS-MSG-071, TS-MSG-072, TS-MSG-073, TS-MSG-074, TS-MSG-075, TS-MSG-076, TS-MSG-077, TS-MSG-078 |
| EPIC-MSG-US-018 | Sub-options per condition+topic (config), outcome per answer (config), template must exist (rule), emergency wording (rule), initial routing = MSR (data), release-free change, role (permission), audit | UI; server-enforced rows marked in scenario | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-079, TS-MSG-080, TS-MSG-081, TS-MSG-082, TS-MSG-083, TS-MSG-084 |
| EPIC-MSG-US-012 | Messaging emergency event (event), intake red-flag event (event), queue flag + top position (state/list), badge (UI), no out-of-hours paging (rule), 988 (OQ) | UI; server-enforced rows marked in scenario | TS-MSG-032, TS-MSG-070, TS-MSG-020, TS-MSG-021, TS-MSG-085, TS-MSG-086, TS-MSG-087, TS-MSG-088, TS-MSG-089 |
| EPIC-MSG-US-016 | Intake-routed list (list), entry detail (detail), override (action), follow-up (action), prohibited wording (rule), monthly sample (BVA 10%/20) | UI; server-enforced rows marked in scenario | TS-MSG-023, TS-MSG-024, TS-MSG-090, TS-MSG-091, TS-MSG-092, TS-MSG-093 |
| EPIC-MSG-US-020 | B1/A2/A3/B2/B3/B4/B5/B6/B7 (DT by stage × hours), no clinician action (rule), template wording (rule), SMS no PHI + 3/24 h cap (BVA) | UI; server-enforced rows marked in scenario | TS-MSG-012, TS-MSG-025, TS-MSG-094, TS-MSG-095, TS-MSG-096, TS-MSG-097, TS-MSG-098, TS-MSG-099, TS-MSG-026, TS-MSG-100, TS-MSG-101, TS-MSG-102 |
| EPIC-MSG-US-021 | 14 variables (EP), review_eta / reopen_time / review_hours (calc), 1am/7am boundaries (BVA), closed day (EP), missing value (EG), link targets + access (security), DST (EG) | UI; server-enforced rows marked in scenario | TS-MSG-007, TS-MSG-071, TS-MSG-027, TS-MSG-028, TS-MSG-029, TS-MSG-103, TS-MSG-104, TS-MSG-105, TS-MSG-106, TS-MSG-107, TS-MSG-108 |
| EPIC-CFG-US-004 | Conditions list + search/filter/sort (list), add/edit (action, draft→publish state), name field (EP/EG), status Live/Coming soon/Archived (ST), archive history (persistence), concurrency, roles | UI; server-enforced rows marked in scenario | TS-CAT-001, TS-CAT-002, TS-CAT-003, TS-CAT-025, TS-CAT-026, TS-CAT-027, TS-CAT-028, TS-CAT-029, TS-CAT-030, TS-CAT-031, TS-CAT-032, TS-CAT-033, TS-CAT-034, TS-CAT-023, TS-CAT-066 |
| EPIC-CFG-US-005 | Price field (BVA/EP), $39.99 default, flat pricing (rule), website + flow display (integration), release-free change, submitted-visit price (OQ), refill/note price (OQ), audit | UI; server-enforced rows marked in scenario | TS-CAT-004, TS-CAT-005, TS-CAT-006, TS-CAT-035, TS-CAT-036, TS-CAT-037, TS-CAT-038, TS-CAT-024 |
| EPIC-CFG-US-006 | Questionnaire link (1:1) + version, published CIF served (integration), medication links (integration), Dr. Perez list only (rule), return questionnaire DT | UI; server-enforced rows marked in scenario | TS-CAT-007, TS-CAT-008, TS-CAT-039, TS-CAT-040, TS-CAT-041, TS-CAT-042, TS-CAT-018 |
| EPIC-CFG-US-007 | Description (field, stored exactly, XSS), shown medications + order (list), name/form/strength (display), visible before sign-up (rule), controlled meds blocked (rule) | UI; server-enforced rows marked in scenario | TS-CAT-009, TS-CAT-010, TS-CAT-043, TS-CAT-044, TS-CAT-045, TS-CAT-046, TS-CAT-047 |
| EPIC-CFG-US-022 | Photos required + count/labels/guidance (config), return period (BVA), recurrence limit (BVA, empty), referral at limit, apply after publish (ST) | UI; server-enforced rows marked in scenario | TS-CAT-041, TS-CAT-011, TS-CAT-012, TS-CAT-013, TS-CAT-048, TS-CAT-049, TS-CAT-050, TS-CAT-051, TS-CAT-052, TS-CAT-053, TS-CAT-054 |
| EPIC-CFG-US-023 | Term add/remove (action), search returns condition (integration), publish gating (ST), duplicates/length (OQ), XSS | UI; server-enforced rows marked in scenario | TS-CAT-014, TS-CAT-015, TS-CAT-055, TS-CAT-056, TS-CAT-057 |
| EPIC-CFG-US-020 | Library list + search, add by NDC (integration ScriptSure), numeric fields (BVA), reorder, deactivate (ST), restrictions ×5 (EP), controlled meds blocked | UI; server-enforced rows marked in scenario | TS-CAT-010, TS-CAT-016, TS-CAT-017, TS-CAT-018, TS-CAT-019, TS-CAT-058, TS-CAT-059, TS-CAT-060, TS-CAT-061, TS-CAT-062, TS-CAT-063 |
| EPIC-CFG-US-014 | Category add/rename (action), subcategories 2 levels, condition count + last change (list), move condition (integration), initial 7 categories (data), removal (OQ) | UI; server-enforced rows marked in scenario | TS-CAT-020, TS-CAT-021, TS-CAT-022, TS-CAT-064, TS-CAT-065 |

Removed stories EPIC-MSG-US-001 and EPIC-MSG-US-006 have no surface: Not Applicable.

### Shared Data and Dependency rows

| # | Entity / flow | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|---|
| D1 | Patient message (topic, sub-option, detail) | Patient Portal compose | Provider inbox thread | one-way, on send | Confirmed | MSG-002.1, MSG-011.1 | TS-MSG-001, 004, 016, 034 |
| D2 | Physician reply | Provider thread | Patient portal thread, chart, SMS | one-way, on send | Confirmed | MSG-003.3 | TS-MSG-046, 047 |
| D3 | Reopen request | Patient Portal | Provider Reopen requests | one-way, within window | Confirmed | MSG-004.2 | TS-MSG-009, 054, 055 |
| D4 | Clarification request / reply | Provider case | Patient portal stepper; queue badge | two-way, 72 h timer | Confirmed | MSG-005.2/.3, CLAR-002 | TS-MSG-012, 059–063 |
| D5 | Emergency event | Patient messaging / intake | Visit record, queue flag | one-way, immediate | Confirmed | MSG-012.1/.2 | TS-MSG-020, 021, 070, 085, 089 |
| D6 | 988 self-harm event | Patient messaging | Visit record? queue? | — | Unresolved | MSG-012.1 | TS-MSG-088 (OQ-w4-17) |
| D7 | Routing configuration | Admin routing config | Patient compose flow, routing engine | one-way, on publish | Confirmed | MSG-018.1/.2 | TS-MSG-017, 018, 082, 083 |
| D8 | Review hours / closed days | Settings (CFG-016) | Holding/stage messages, variables | one-way, on save | Confirmed (draft AC) | MSG-021.2, CFG-016.3 | TS-MSG-028, 071, 103, 104, 108 |
| D9 | Stage messages B1–B7, A2, A3 | Visit state changes | Patient email/SMS | one-way, on event | Confirmed; channel Unresolved | MSG-020.1/.2 | TS-MSG-025, 094–102 |
| D10 | Auto-reply → physician visibility | Routing engine | Intake-routed list; queue? | — | Inferred (list Confirmed; queue Unresolved) | MSG-016.1, MSG-011.3 | TS-MSG-023, 015 (OQ-w4-11) |
| D11 | Condition catalogue (name, category, status, description) | Admin catalogue | Website listings, search, condition page | one-way, on publish | Confirmed (draft AC) | CFG-004, CFG-007, CFG-014 | TS-CAT-001, 002, 027–029, 009, 064 |
| D12 | Condition price | Condition editor | Condition page, visit flow, charge | one-way, on publish; charge timing Unresolved | Confirmed / Unresolved (OQ-w4-29) | CFG-005.2 | TS-CAT-035, 036, 005 |
| D13 | Questionnaire link | Condition editor | Patient intake | one-way, new visits | Confirmed (draft AC) | CFG-006.1/.3 | TS-CAT-007, 008, 041 |
| D14 | Medication library + links + restrictions | Medication library | Patient medication step, physician pre-filled order, ScriptSure (NDC) | one-way, new visits | Confirmed (draft AC); ScriptSure look-up Unresolved | CFG-020, CFG-006.2 | TS-CAT-016–019, 039, 058, 061, 060 (OQ-w4-39) |
| D15 | Visit rules (photos, return period, recurrence) | Condition editor | Patient intake flow | one-way, after publish | Confirmed (draft AC) | CFG-022 | TS-CAT-048–051, 053 |
| D16 | Search terms | Condition editor | Website search | one-way, on publish | Confirmed (draft AC) | CFG-023 | TS-CAT-014, 015, 055 |
| D17 | Configuration change audit | Catalogue / routing edits | Audit log | one-way, on save/publish | Confirmed (draft AC) | AUDIT-001.1/.2 | TS-CAT-024, TS-MSG-084 |

### Category Applicability (N/A reasons)

- **API & service:** no API contract exists, so server enforcement is tested through direct-request steps in the Permission/Security rows. Contract-level checks are N/A until a contract exists.
- **Lists/search:** N/A for MSG-005, 011, 012, 020 and 021 (no list surface). Applicable to MSG-002, MSG-016, CFG-004, CFG-020 and CFG-014.
- **Permission:** physician/staff/Super Admin rules are mostly [Needs Clarification] (A9). The scenarios assert only the confirmed parts (Super Admin can configure; a denied save changes nothing) and point to OQs.
- **Accessibility:** no AC or NFR states criteria for these screens, so no scenario was written (OQ carried at workbook level).

### Technique Design

| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Routing order with 3 outcomes | MSG-011.1 | DT | Emergency > review > auto; tie cases | TS-MSG-014, 070, 078 |
| 4 auto-send trigger conditions | MSG-011.2 | DT (collapsed: all-match vs any-one-mismatch ×4) | 5 rules | TS-MSG-015, 068, 069 |
| Time thresholds 4 h / 24 h | MSG-011.3 | BVA | 3:59/4:00; 23:59/24:00 | TS-MSG-072, 073 |
| Thread lifecycle | MSG-004.1/.2 | ST | Needs reply→Resolved→Reopen→Resolved; invalid: reopen after window; holding ≠ resolve | TS-MSG-048, 053, 054, 058 |
| Clarification timer | MSG-005.2, CLAR-002 | BVA + ST | 24/48/72 h at -1 min and exact | TS-MSG-059–063, 098 |
| Stage × review hours | MSG-020.1, MSG-021.2 | DT + BVA | B1/A2/A3 by time and day; 12:59/1:00/6:59/7:00 | TS-MSG-025, 103, 104 |
| SMS cap 3/24 h | MSG-020.2 | BVA | 3rd vs 4th SMS | TS-MSG-101 |
| Monthly sample max(10%, 20) | MSG-016.3 | BVA | 150, 200, 250 volumes | TS-MSG-092 |
| Free-text inputs | MSG-002.3, 003, 005.1; CFG-007, 023 | EP + EG | empty, whitespace, long, script | TS-MSG-039, 044, 045, 051, 064, 067; TS-CAT-046, 057 |
| Condition status | CFG-004.3 | ST | Live/Coming soon/Archived; draft→published | TS-CAT-027–031 |
| Return period / recurrence limit | CFG-022.2/.3 | BVA + DT | period ±1 day; limit-1/limit/limit+1; empty | TS-CAT-041, 049, 050, 051 |
| Medication restrictions ×5 | CFG-020.4 | EP | one class per restriction type | TS-CAT-061 |
| Numeric config fields | CFG-005.1, 020.2, 022 | EP + BVA | 0, negative, non-numeric, decimals | TS-CAT-006, 052, 062 |
| Role × configuration action | USR-005.2, MSG-018.2 | DT | Super Admin / physician / staff × UI / direct request | TS-MSG-019, 040; TS-CAT-023 |
| Thin or conflicting specs | Needs Clarification items | EX | charter per OQ | TS-MSG-037, 042, 057, 065, 077, 088, 093, 102; TS-CAT-005, 022, 038, 042, 047, 054, 060, 063 |

Combinatorial Reduction Log: TS-MSG-081 checks the initial routing per condition (every topic and sub-option) against the Messaging System Reference. It is a full comparison, not a sample. TS-MSG-092 uses 3 representative volumes (sampled; residual risk: volumes under 20, OQ-w4-19). No pairwise was used.

### Coverage Evaluation (black-box only)

| Dimension | 08 Messaging | 11 Condition Catalogue |
|---|---|---|
| 1 Requirements & AC | 27 AC: 27 Covered (clarification items carry OQs) | 22 AC: 22 Covered (draft AC) |
| 2 Functional & rules | All stated rules covered; gap fixed: emergency never creates a thread, holding ≠ resolve | All stated rules covered; gap fixed: Coming soon cannot start, no-flag Live |
| 3 Pos/Neg/Edge/Boundary | Positive 46 · Negative 14 · Edge Case 23 (boundaries per Technique table) | Positive 25 · Negative 6 · Edge Case 13 (boundaries per Technique table) |
| 4 API & service | Direct-request checks in TS-MSG-019, 041; contract N/A | TS-CAT-023, 028; contract N/A |
| 5 Security & permission | XSS ×3, signed-out link, SMS no PHI ×2, staff/physician scope (OQ) | XSS ×2, controlled meds, role access (OQ) |
| 6 Cross-portal/module | D1–D10 | D11–D17 |
| 7 Data mapping & persistence | chart log, event record, auto-reply history | archive history, audit previous/new value |
| 8 State & workflow | thread ST, clarification ST, stage DT | condition status ST, publish gating |
| 9 Errors/recovery/concurrency | double send ×2, send failure, transmission failure | concurrent edit, session expiry |
| 10 Technique conditions | All derived conditions in the Technique table covered | same |
| 11 Regression | Template/routing/review-hours changes → messages (TS-MSG-082, 108) | Catalogue changes → website (TS-CAT-002, 036, 055, 064) |
| 12 Surface map & traceability | Every row has User Story; every AC cited | same |

### Optimization Log

| Existing ID | Action | Reason |
|---|---|---|
| TS-MSG-013 | Retired | Asserts a rule no AC states (blocking approval/prescribing while clarification is pending). EPIC-MSG-US-005 and EPIC-CLAR-US-002 state the timer and auto-close only. Logged as OQ-w4-26. |
| TS-MSG-022 | Retired | Story EPIC-MSG-US-001 is Removed, and AC-EPIC-MSG-US-002.1 says there is no physician "new message" action. Replaced by TS-MSG-033. |
| TS-MSG-030 | Retired | Assumes several organisations. Ecura is a single practice, so no multi-organisation tenancy is stated. Replaced by TS-MSG-040 (staff access), TS-MSG-041 (signed-out direct link) and TS-MSG-042 (physician scope). |
| TS-MSG-009 | Updated | Dropped the cross-cite to Patient Portal story EPIC-MSG-US-009. The provider-side behaviour is AC-EPIC-MSG-US-004.2. |
| TS-MSG-026 | Updated | Changed from "no clinical answer" (not stated) to "exact client template wording" (AC-EPIC-MSG-US-020.2). |
| TS-CAT-005, 006, 022 | Updated | They asserted unstated rules (price at submission, price validation, no deletion while conditions exist). Rewritten against observable behaviour, with OQs. |
| TS-CAT-010 | Kept | Re-cited to CFG-007.2 and CFG-020.2. Dropped the cross-tab EPIC-CFG-US-017 cite. |

No new scenarios were merged. Retired IDs are not reused.

### Final Coverage Audit

| AC | Status | Scenarios / reason |
|---|---|---|
| AC-EPIC-MSG-US-002.1 | Covered | TS-MSG-001, TS-MSG-004, TS-MSG-032, TS-MSG-033, TS-MSG-042 |
| AC-EPIC-MSG-US-002.2 | Covered | TS-MSG-002, TS-MSG-003, TS-MSG-031, TS-MSG-037, TS-MSG-038 · open items: OQ-w4-01, OQ-w4-02 |
| AC-EPIC-MSG-US-002.3 | Covered | TS-MSG-034, TS-MSG-035, TS-MSG-036, TS-MSG-039, TS-MSG-040, TS-MSG-041 · open items: OQ-w4-03 |
| AC-EPIC-MSG-US-003.1 | Covered | TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-043 · open items: OQ-w4-05 |
| AC-EPIC-MSG-US-003.2 | Covered | TS-MSG-006, TS-MSG-044, TS-MSG-045 · open items: OQ-w4-06 |
| AC-EPIC-MSG-US-003.3 | Covered | TS-MSG-046, TS-MSG-047, TS-MSG-048, TS-MSG-049, TS-MSG-050, TS-MSG-051, TS-MSG-052 · open items: OQ-w4-07 |
| AC-EPIC-MSG-US-004.1 | Covered | TS-MSG-048, TS-MSG-008, TS-MSG-010, TS-MSG-053, TS-MSG-057, TS-MSG-058 · open items: OQ-w4-09 |
| AC-EPIC-MSG-US-004.2 | Covered | TS-MSG-009, TS-MSG-054, TS-MSG-055, TS-MSG-058 · open items: OQ-w4-08 |
| AC-EPIC-MSG-US-004.3 | Covered | TS-MSG-056 |
| AC-EPIC-MSG-US-005.1 | Covered | TS-MSG-011, TS-MSG-064, TS-MSG-065, TS-MSG-066, TS-MSG-067 · open items: OQ-w4-10 |
| AC-EPIC-MSG-US-005.2 | Covered | TS-MSG-059, TS-MSG-060, TS-MSG-061, TS-MSG-062, TS-MSG-066 |
| AC-EPIC-MSG-US-005.3 | Covered | TS-MSG-012, TS-MSG-063 |
| EPIC-MSG-US-006 (story) | Not Applicable | Story Removed in the sheet |
| AC-EPIC-MSG-US-011.1 | Covered | TS-MSG-014, TS-MSG-016, TS-MSG-070, TS-MSG-071, TS-MSG-078 |
| AC-EPIC-MSG-US-011.2 | Covered | TS-MSG-015, TS-MSG-068, TS-MSG-069 |
| AC-EPIC-MSG-US-011.3 | Covered | TS-MSG-072, TS-MSG-073, TS-MSG-074, TS-MSG-075, TS-MSG-076, TS-MSG-077 · open items: OQ-w4-11, OQ-w4-12, OQ-w4-13, OQ-w4-14 |
| AC-EPIC-MSG-US-018.1 | Covered | TS-MSG-017, TS-MSG-082 |
| AC-EPIC-MSG-US-018.2 | Covered | TS-MSG-018, TS-MSG-019, TS-MSG-079, TS-MSG-080, TS-MSG-081, TS-MSG-083, TS-MSG-084 · open items: OQ-w4-15, OQ-w4-16 |
| EPIC-MSG-US-001 (story) | Not Applicable | Story Removed in the sheet |
| AC-EPIC-MSG-US-012.1 | Covered | TS-MSG-032, TS-MSG-070, TS-MSG-020, TS-MSG-085, TS-MSG-088, TS-MSG-089 · open items: OQ-w4-17 |
| AC-EPIC-MSG-US-012.2 | Covered | TS-MSG-021, TS-MSG-086, TS-MSG-087 |
| AC-EPIC-MSG-US-016.1 | Covered | TS-MSG-023, TS-MSG-091 · open items: OQ-w4-11 |
| AC-EPIC-MSG-US-016.2 | Covered | TS-MSG-024, TS-MSG-090 · open items: OQ-w4-18 |
| AC-EPIC-MSG-US-016.3 | Covered | TS-MSG-092, TS-MSG-093 · open items: OQ-w4-19, OQ-w4-20 |
| AC-EPIC-MSG-US-020.1 | Covered | TS-MSG-012, TS-MSG-025, TS-MSG-094, TS-MSG-095, TS-MSG-096, TS-MSG-097, TS-MSG-098, TS-MSG-099 |
| AC-EPIC-MSG-US-020.2 | Covered | TS-MSG-025, TS-MSG-026, TS-MSG-100, TS-MSG-101, TS-MSG-102 · open items: OQ-w4-21, OQ-w4-22, OQ-w4-23 |
| AC-EPIC-MSG-US-021.1 | Covered | TS-MSG-007, TS-MSG-027, TS-MSG-029, TS-MSG-106 |
| AC-EPIC-MSG-US-021.2 | Covered | TS-MSG-071, TS-MSG-028, TS-MSG-103, TS-MSG-104, TS-MSG-107, TS-MSG-108 · open items: OQ-w4-24 |
| AC-EPIC-MSG-US-021.3 | Covered | TS-MSG-027, TS-MSG-105 · open items: OQ-w4-25 |
| AC-EPIC-CFG-US-004.1 | Covered | TS-CAT-025, TS-CAT-026 · draft AC |
| AC-EPIC-CFG-US-004.2 | Covered | TS-CAT-001, TS-CAT-002, TS-CAT-032, TS-CAT-033, TS-CAT-034, TS-CAT-023, TS-CAT-066 · open items: OQ-w4-28, OQ-w4-43 · draft AC |
| AC-EPIC-CFG-US-004.3 | Covered | TS-CAT-003, TS-CAT-027, TS-CAT-028, TS-CAT-029, TS-CAT-030, TS-CAT-031 · open items: OQ-w4-27 · draft AC |
| AC-EPIC-CFG-US-005.1 | Covered | TS-CAT-004, TS-CAT-006, TS-CAT-037, TS-CAT-038, TS-CAT-024 · open items: OQ-w4-30, OQ-w4-31 · draft AC |
| AC-EPIC-CFG-US-005.2 | Covered | TS-CAT-005, TS-CAT-035, TS-CAT-036 · open items: OQ-w4-29 · draft AC |
| AC-EPIC-CFG-US-006.1 | Covered | TS-CAT-007, TS-CAT-008, TS-CAT-042 · open items: OQ-w4-32 · draft AC |
| AC-EPIC-CFG-US-006.2 | Covered | TS-CAT-039, TS-CAT-040, TS-CAT-018 · draft AC |
| AC-EPIC-CFG-US-006.3 | Covered | TS-CAT-041 · draft AC |
| AC-EPIC-CFG-US-007.1 | Covered | TS-CAT-009, TS-CAT-046, TS-CAT-047 · open items: OQ-w4-33 · draft AC |
| AC-EPIC-CFG-US-007.2 | Covered | TS-CAT-010, TS-CAT-043, TS-CAT-044, TS-CAT-045 · draft AC |
| AC-EPIC-CFG-US-022.1 | Covered | TS-CAT-011, TS-CAT-048, TS-CAT-052 · open items: OQ-w4-34, OQ-w4-36 · draft AC |
| AC-EPIC-CFG-US-022.2 | Covered | TS-CAT-041, TS-CAT-012, TS-CAT-049, TS-CAT-052 · open items: OQ-w4-35 · draft AC |
| AC-EPIC-CFG-US-022.3 | Covered | TS-CAT-013, TS-CAT-050, TS-CAT-051, TS-CAT-052, TS-CAT-054 · open items: OQ-w4-37 · draft AC |
| AC-EPIC-CFG-US-022.4 | Covered | TS-CAT-053 · draft AC |
| AC-EPIC-CFG-US-023.1 | Covered | TS-CAT-014, TS-CAT-015, TS-CAT-056, TS-CAT-057 · open items: OQ-w4-38 · draft AC |
| AC-EPIC-CFG-US-023.2 | Covered | TS-CAT-014, TS-CAT-015, TS-CAT-055 · draft AC |
| AC-EPIC-CFG-US-020.1 | Covered | TS-CAT-059 · draft AC |
| AC-EPIC-CFG-US-020.2 | Covered | TS-CAT-010, TS-CAT-016, TS-CAT-017, TS-CAT-018, TS-CAT-019, TS-CAT-060, TS-CAT-062 · open items: OQ-w4-39, OQ-w4-40 · draft AC |
| AC-EPIC-CFG-US-020.3 | Covered | TS-CAT-017, TS-CAT-019, TS-CAT-058, TS-CAT-063 · open items: OQ-w4-41 · draft AC |
| AC-EPIC-CFG-US-020.4 | Covered | TS-CAT-061 · draft AC |
| AC-EPIC-CFG-US-014.1 | Covered | TS-CAT-020, TS-CAT-021, TS-CAT-064 · draft AC |
| AC-EPIC-CFG-US-014.2 | Covered | TS-CAT-021, TS-CAT-022, TS-CAT-064, TS-CAT-065 · open items: OQ-w4-42 · draft AC |

All 49 ACs are Covered. Clarification items inside covered ACs remain Open through their OQs, so coverage is not complete while those OQs are open.

### Open Questions

| OQ | AC | Question |
|---|---|---|
| OQ-w4-10 | AC-EPIC-MSG-US-005.1 | Content of a structured request, maximum questions per request, and clarification rounds per visit (DP 19). |
| OQ-w4-11 | AC-EPIC-MSG-US-011.3 / AC-EPIC-MSG-US-016.1 | Whether every auto-replied message also reaches the physician queue or only a notification (O7). |
| OQ-w4-12 | AC-EPIC-MSG-US-011.3 | "4 hours" counted from submission or from prescription sent time. |
| OQ-w4-13 | AC-EPIC-MSG-US-011.3 | "Not improving" threshold: < 24 hours (call) vs Day 1–2 (Messaging System Reference); route at 24 h or more. |
| OQ-w4-14 | AC-EPIC-MSG-US-011.3 | Orange/red urine with Pyridium: auto-reply or physician review. |
| OQ-w4-15 | AC-EPIC-MSG-US-018.2 | Which roles can configure routing; confirm a Physician cannot (A9). |
| OQ-w4-16 | AC-EPIC-MSG-US-018.2 | Whether emergency outcomes are configurable, and whether routing changes are versioned (annual review). |
| OQ-w4-17 | AC-EPIC-MSG-US-012.1 | Whether the 988 self-harm stop is recorded and flagged. |
| OQ-w4-18 | AC-EPIC-MSG-US-016.2 | How a sent auto-reply is "corrected": a follow-up message or editing the stored reply. |
| OQ-w4-19 | AC-EPIC-MSG-US-016.3 | Sample size when a month has fewer than 20 auto-replied threads. |
| OQ-w4-20 | AC-EPIC-MSG-US-016.3 | How the monthly sample is drawn and how a review is recorded. |
| OQ-w4-21 | AC-EPIC-MSG-US-020.2 | B6 used for both the 24 h and 48 h reminders; how long an unreviewed visit waits before it expires. |
| OQ-w4-22 | AC-EPIC-MSG-US-020.2 | What happens to a 4th SMS within 24 hours (held, sent by email, or dropped). |
| OQ-w4-23 | AC-EPIC-MSG-US-020.2 | Channel per stage (email vs SMS); whether Thinkitive status emails replace the templates. |
| OQ-w4-24 | AC-EPIC-MSG-US-021.2 | Whether 1am and 7am are inclusive ends of the review hours, and which days the hours apply (O8). |
| OQ-w4-25 | AC-EPIC-MSG-US-021.3 | What is sent when a variable has no value (drop the sentence, alternative text, or physician review). |
| OQ-w4-26 | — (retired TS-MSG-013) | Is approval or prescribing blocked while a clarification request is pending? No AC states it. |
| OQ-w4-27 | AC-EPIC-CFG-US-004.3 | Whether an archived condition can be restored; which status moves are allowed. |
| OQ-w4-28 | AC-EPIC-CFG-US-004.2 | Required fields for a new condition, name rules (length, characters, duplicates), and validation messages. |
| OQ-w4-29 | AC-EPIC-CFG-US-005.2 | Whether a price change applies to visits already submitted or only to new visits. |
| OQ-w4-30 | AC-EPIC-CFG-US-005.1 | Price validation: minimum, maximum, decimals, zero. |
| OQ-w4-31 | AC-EPIC-CFG-US-005.1 | Refill visit price ($49.99 vs $39.99) and work/school note add-on price (A21). |
| OQ-w4-32 | AC-EPIC-CFG-US-006.1 | Whether a Live condition must have a published questionnaire; meaning of "Standard". |
| OQ-w4-33 | AC-EPIC-CFG-US-007.1 | Whether clinical wording edits need Dr. Perez's approval before publishing. |
| OQ-w4-34 | AC-EPIC-CFG-US-022.1 | Editor for photo count, views and guidance (the design has only the on/off switch). |
| OQ-w4-35 | AC-EPIC-CFG-US-022.2 | Whether the simplified return period boundary is inclusive. |
| OQ-w4-36 | AC-EPIC-CFG-US-022.1/.2/.3 | Validation for photo count, return period and recurrence limit values. |
| OQ-w4-37 | AC-EPIC-CFG-US-022.3 | Which conditions have a recurrence limit and its value; counted from Ecura visits or the patient's answer. |
| OQ-w4-38 | AC-EPIC-CFG-US-023.1 | Duplicate search terms, term length/count limits, and terms shared by several conditions. |
| OQ-w4-39 | AC-EPIC-CFG-US-020.2 | What NDC look-up queries and fills in; handling of a missing or discontinued NDC (O12, A6). |
| OQ-w4-40 | AC-EPIC-CFG-US-020.2 | Validation for quantity, refills and duration. |
| OQ-w4-41 | AC-EPIC-CFG-US-020.3 | Effect of deactivation on submitted visits; whether a deactivated medication can be reactivated. |
| OQ-w4-42 | AC-EPIC-CFG-US-014.2 | Whether a category can be removed or hidden, and what happens to its conditions. |
| OQ-w4-43 | AC-EPIC-CFG-US-004.2 / AC-EPIC-USR-US-005.2 | Which roles can edit the condition catalogue (permissions pending A9). |
| OQ-w4-01 | AC-EPIC-MSG-US-002.2 | Inbox sort order (oldest first or priority first) and which topics are marked Priority. |
| OQ-w4-02 | AC-EPIC-MSG-US-002.2 | Empty-state text for an inbox search with no match. |
| OQ-w4-03 | AC-EPIC-MSG-US-002.3 / AC-EPIC-USR-US-005.3 | Whether Staff can see the Messages inbox (permissions pending A9). |
| OQ-w4-04 | AC-EPIC-NFR-US-005.3 | Physician scope: all patients or only assigned ones (affects which threads a second physician sees). |
| OQ-w4-05 | AC-EPIC-MSG-US-003.1 | Message shown when a reply still has an unfilled variable. |
| OQ-w4-06 | AC-EPIC-MSG-US-003.2 | Length limit on a clinician reply (300 characters is stated for the patient detail only). |
| OQ-w4-07 | AC-EPIC-MSG-US-003.3 | Whether prohibited wording typed into an own reply is blocked or only avoided in templates. |
| OQ-w4-08 | AC-EPIC-MSG-US-004.2 | Start of the 7-day messaging window: visit approval or submission (O2). |
| OQ-w4-09 | AC-EPIC-MSG-US-004.1 | Whether Resolve without a reply needs a reason, and its options. |


---

## Provider Portal — w5 (09 Settings · 13 Rules Configurations)

AC source: **local draft 2026-11-04 (not yet published to the sheet or approved)** for every story in both tabs. Every scenario JSON row carries note "AC draft — pending approval". Black-box only; no API contract (endpoints TBD).

### 09 Settings

Existing: 28 · kept 0 · updated 28 · retired 0 · new 33 · final 61

Priority {"P2":27,"P1":26,"P3":8} · Test Type {"Functional":27,"Integration":17,"Security":17} · Category {"Positive":17,"Integration":14,"Negative":10,"Security":9,"Permission":8,"Edge Case":3}

#### Test Surface Map

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Profile name / credentials / NPI | Field | NPI rule TBD | UI + API | USR-001.1 | TS-SET-001, 004, 029, 032, 033, 034 |
| Signature image upload | File | types/size TBD | UI | USR-001.2 | TS-SET-003, 031 |
| Documents use current credentials / NPI + licence on note | Integration | — | UI + integration | USR-001.3 | TS-SET-002, 030 |
| Practice profile + fax on Rx | Entity / Integration | fields TBD | UI + integration | USR-002.1–.2 | TS-SET-005, 006, 035, 036 |
| Team list, filter, search | List | All / Providers / Staff | UI | USR-003.1 | TS-SET-037 |
| Team & access gate | Permission | Super Admin only | UI + API | USR-003.1 | TS-SET-038, 010 |
| Invite (Physician / Staff) | Action + fields | Physician needs NPI + states | UI + email | USR-003.2 | TS-SET-007, 039, 040, 041, 043 |
| Edit / role change / disable | State | Active → Disabled | UI + API | USR-003.3 | TS-SET-008, 009, 042 |
| Role matrix | Permission | Super Admin / Physician / Staff | UI + API | USR-005.1–.4 | TS-SET-011, 012, 013, 014, 044 |
| Review hours (from/to/days/tz) | Config | 7am–1am ET initial; past midnight | UI + integration | CFG-016.1 | TS-SET-015, 045, 046 |
| Closures (dates, reason) | Config | reason internal | UI + integration | CFG-016.2 | TS-SET-016, 047, 048, 049 |
| A1 / A2 / A3 replies, {review_hours}, {reopen_time}, {review_eta} | Notification | — | Integration | CFG-016.2–.3 | TS-SET-016, 017, 050, 051, 052 |
| Staff: patient contact, pharmacy, resend activation | Action | pharmacy locked after Rx submit | UI + API | USR-004.1–.3 | TS-SET-018, 019, 053, 054, 055, 056 |
| Audit of Staff changes | Audit | who + when (+ old/new per AUDIT-001) | DB | USR-004.4 | TS-SET-020 |
| Licences (state, number, status, expiry) | Entity | expiring threshold TBD | UI + integration | CFG-018.1–.4 | TS-SET-021, 022, 023, 024, 057, 058 |
| Limits & timers | Config | 72 h / 24-48 h / 48 h refund / 2 per 12 mo / 3-day backdate / 5-day request | UI + integration | CFG-021.1–.3 | TS-SET-025, 026, 027, 028, 059, 060, 061 |

#### Shared Data and Dependency rows

| Entity / field | Source | Destinations | Direction / timing | Status | Covered By |
|---|---|---|---|---|---|
| Physician name / credentials / NPI / signature | Profile & licensure | Prescription, work/school note | On issue, after save | Confirmed (USR-001.3) | TS-SET-002, 003, 030 |
| Practice contact + fax | Practice profile | Prescription pharmacy section, documents | On generation, after save | Inferred (OQ-w5-06) | TS-SET-006, 035 |
| Licence list | Profile & licensure ⇄ Configuration → Eligibility | Website eligibility, pre-transmit check, credentials page (WEB-011) | Two-way, immediate; new checks | Confirmed (CFG-018.1, .3, .4) | TS-SET-023, 024, 057; TS-RUL-043 |
| Review hours / closures | Settings | Patient templates A1/A2/A3, intake warning (INTAKE-019) | Next message/visit | Confirmed (CFG-016.2–.3) | TS-SET-016, 017, 050, 051, 052 |
| Limits & timers | Settings | Clarification (CLAR-002), refund window, refills, notes | Without release; running items TBD | Confirmed / Unresolved for running items (OQ-w5-28) | TS-SET-026, 059, 060 |
| Patient contact / pharmacy (Staff edit) | Provider Portal patient record | Patient portal profile, eRx destination | On save | Inferred (OQ-w5-22, 23) | TS-SET-018, 053 |
| User role / status | Team & access | Sign-in, all permission checks, history attribution | Next sign-in | Confirmed (USR-003.3) | TS-SET-008, 009, 042 |
| Audit entries | All Settings changes | Audit log (AUDIT-001) | On change | Confirmed for Staff patient changes and limits; Unresolved for profile/team (OQ-w5-03, 11) | TS-SET-020, 061 |

#### Technique Design

| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Role × action matrix (3 roles) | USR-003.1, USR-005 | DT | Rules per role for Team & access, decisions, questionnaire, Dashboard/ledger, limits, practice profile | TS-SET-010–014, 028, 036, 038 / added 036, 038 |
| Invite rule (role × NPI × states) | USR-003.2.3 | DT | 4 collapsed rules | TS-SET-039 (new) |
| Review-hours window | CFG-016.1 | BVA + EP | 6:59 / 7:00 / 12:59 / 1:00 ET; PT patient | TS-SET-045, 046 (new) |
| User status | USR-003.3 | ST | Active → Disabled; sign-in refused | TS-SET-009 |
| Pharmacy editability | USR-004.2 | ST | Before / after Rx submit | TS-SET-053, 054 (new) |
| Timer values | CFG-021 | BVA | Refund window 23h59/24h00/24h01; backdate 3/4 days | TS-SET-059, 060 (new) |
| Free-text inputs | USR-001, 003, 004 | EG | Script/HTML text; session expiry on save | TS-SET-032, 034, 043, 056 (new) |
| Malformed inputs | USR-001, 003, CFG-016, 018, 021 | EP + EG | Invalid NPI, file, email, dates, timer values (rules TBD) | TS-SET-004, 027, 031, 040, 049, 058 |

Combinatorial Reduction Log: none. Role × action rows are exhaustive for the 3 Phase 1 roles; no pairwise sampling used.

#### Coverage Evaluation (black-box)

| Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|
| 1 Requirements & AC | 27 AC | 27 | 0 | 0 | Existing rows cited stories only, not ACs | Every row now cites AC IDs |
| 2 Functional & rules | 16 surface rows | 16 | 0 | 0 | Several AC rules had no row (see new IDs) | Added |
| 3 Pos/Neg/Edge/Boundary | {"Positive":17,"Integration":14,"Negative":10,"Security":9,"Permission":8,"Edge Case":3} | all ACs with inputs | — | rules TBD logged as OQ | Few negatives/boundaries | BVA/EP rows added |
| 4 API & service | server-enforced rules | covered as "refused by the server" | contract checks N/A (no contract) | endpoints TBD | Bypass checks missing | Added direct-request scenarios |
| 5 Security & permission | 17 rows | 17 | — | role matrix pending A9 | XSS on free text missing | Added |
| 6 Cross-portal/module | 8 dependency rows | 8 | 0 | 0 | — | — |
| 7 Data mapping & persistence | config → destination rows | covered | 0 | running-item effect TBD | — | — |
| 8 State & workflow | draft/publish, status, editability | covered | 0 | 0 | Draft-not-applied missing | Added |
| 9 Errors/recovery/concurrency | save failures, invalid values | covered where meaningful | — | validation rules TBD | — | — |
| 10 Technique conditions | 8 rows | 8 | 0 | 0 | — | — |
| 11 Regression | config-driven destinations | 17 integration rows | 0 | 0 | — | — |
| 12 Surface map & traceability | 16 rows | 16 | 0 | 0 | — | — |
| — Accessibility | — | — | — | Open | No AC/NFR states criteria for these screens | Not invented |

#### Optimization Log

- No existing row retired: every existing row maps to a live AC (rows tied to Removed stories were re-traced to the story that now owns the rule).
- TS-SET-018 previously combined contact and pharmacy edits; split so pharmacy editability (before/after Rx submit) has its own scenarios (TS-SET-053, 054).
- TS-SET-024 relied on EPIC-CASE-US-009 (Removed, licensure queue alert); re-written to AC-EPIC-CFG-US-018.3.2 (licensure check before transmit).
- Unstated rules removed from existing expected results (e.g., "never issued with a blank signature", "session ends", "clear message without revealing why") and logged as OQs.
- No duplicates merged.

#### Final Coverage Audit

| AC | Status | Scenarios / reason |
|---|---|---|
| AC-EPIC-USR-US-001.1 | Covered | TS-SET-001, TS-SET-002, TS-SET-004, TS-SET-029, TS-SET-032, TS-SET-033, TS-SET-034 |
| AC-EPIC-USR-US-001.2 | Covered | TS-SET-003, TS-SET-031 |
| AC-EPIC-USR-US-001.3 | Covered | TS-SET-002, TS-SET-003, TS-SET-030, TS-SET-032 |
| AC-EPIC-USR-US-002.1 | Covered | TS-SET-005, TS-SET-006, TS-SET-036 |
| AC-EPIC-USR-US-002.2 | Covered | TS-SET-035 |
| AC-EPIC-USR-US-003.1 | Covered | TS-SET-037, TS-SET-038, TS-SET-010, TS-SET-043 |
| AC-EPIC-USR-US-003.2 | Covered | TS-SET-007, TS-SET-039, TS-SET-040, TS-SET-041, TS-SET-043 |
| AC-EPIC-USR-US-003.3 | Covered | TS-SET-008, TS-SET-009, TS-SET-042, TS-SET-010 |
| AC-EPIC-USR-US-003.4 | Covered | TS-SET-041 |
| AC-EPIC-USR-US-005.1 | Covered | TS-SET-011 |
| AC-EPIC-USR-US-005.2 | Covered | TS-SET-012, TS-SET-044, TS-RUL-024 |
| AC-EPIC-USR-US-005.3 | Covered | TS-SET-013 |
| AC-EPIC-USR-US-005.4 | Covered | TS-SET-033, TS-SET-036, TS-SET-038, TS-SET-010, TS-SET-011, TS-SET-012, TS-SET-014, TS-SET-028, TS-RUL-024, TS-RUL-044 |
| AC-EPIC-CFG-US-016.1 | Covered | TS-SET-015, TS-SET-045, TS-SET-046 |
| AC-EPIC-CFG-US-016.2 | Covered | TS-SET-016, TS-SET-047, TS-SET-048, TS-SET-049 |
| AC-EPIC-CFG-US-016.3 | Covered | TS-SET-045, TS-SET-046, TS-SET-017, TS-SET-050, TS-SET-051, TS-SET-052 |
| AC-EPIC-USR-US-004.1 | Covered | TS-SET-018, TS-SET-056 |
| AC-EPIC-USR-US-004.2 | Covered | TS-SET-053, TS-SET-054 |
| AC-EPIC-USR-US-004.3 | Covered | TS-SET-019, TS-SET-055 |
| AC-EPIC-USR-US-004.4 | Covered | TS-SET-020 |
| AC-EPIC-CFG-US-018.1 | Covered | TS-SET-021, TS-SET-057, TS-SET-058 |
| AC-EPIC-CFG-US-018.2 | Covered | TS-SET-022, TS-SET-024, TS-SET-058 |
| AC-EPIC-CFG-US-018.3 | Covered | TS-SET-023, TS-SET-024, TS-RUL-043 |
| AC-EPIC-CFG-US-018.4 | Covered | TS-SET-023 |
| AC-EPIC-CFG-US-021.1 | Covered | TS-SET-025, TS-SET-059, TS-SET-060 |
| AC-EPIC-CFG-US-021.2 | Covered | TS-SET-026, TS-SET-059, TS-SET-060, TS-SET-027, TS-SET-028 |
| AC-EPIC-CFG-US-021.3 | Covered | TS-SET-061 |

All 27 AC sections are Covered. Clarification bullets inside them remain Open as the OQs below; coverage is not complete while those are open.

### 13 Rules Configurations

Existing: 24 · kept 0 · updated 24 · retired 0 · new 31 · final 55

Priority {"P1":36,"P2":15,"P3":4} · Test Type {"Functional":14,"Integration":32,"Security":9} · Category {"Positive":17,"Integration":16,"Edge Case":9,"Security":7,"Permission":2,"Negative":4}

#### Test Surface Map

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Hard stops per condition (state / age 18+ / sex) | Rule | sex: UTI, yeast, BV female; ED male | UI + integration | CFG-008.1 | TS-RUL-001, 025, 026 |
| Hard-stop messages | Content | CIF verbatim; actual state named | UI + integration | CFG-008.2 | TS-RUL-002, 027, 030 |
| Draft → publish; nothing stored; return visit asks state only | State | — | Integration + DB | CFG-008.3 | TS-RUL-003, 028, 029 |
| Rules access | Permission | Super Admin edits; Physician cannot | UI + API | CFG-008.4, 009.4 | TS-RUL-024 |
| Red / yellow flag definition | Rule | urgency Urgent Care | Emergency | UI | CFG-009.1 | TS-RUL-004, 005, 032 |
| Flag behaviour (hidden from patient, decline, highlight, severity) | Rule / Integration | — | Integration | CFG-009.2 | TS-RUL-005, 006, 008, 031 |
| Flag versioning | State | new visits after publish | Integration | CFG-009.3 | TS-RUL-033 |
| Count-based flag | Rule | fires at ≥ threshold | Integration | CFG-025.1–.2 | TS-RUL-007, 034, 035, 036, 037 |
| Medication restrictions (5 types) | Rule | weight ranges TBD | Integration | CFG-011.1–.3 | TS-RUL-009, 010, 011, 038, 039, 040 |
| Restricted list / per-condition blocks / launch list | Config | 15 starting states | Integration | CFG-013.1–.4 | TS-RUL-012, 013, 014, 041, 042, 043, 044 |
| Rejection library | Content | 46 sections / 271 rows | UI + integration | CFG-015.1–.3 | TS-RUL-015, 016, 045, 046, 047, 048 |
| Content libraries (9), templates, variables, pharmacy note | Content | 210 chars; unknown variable blocked | UI + integration | CFG-019.1–.4 | TS-RUL-017, 018, 019, 021, 049, 050, 051, 052, 053 |
| FAQ editor | Content | draft / publish / history | UI + integration | CFG-024.1–.2 | TS-RUL-020, 054 |
| Controlled-substance block | Rule | DEA II–V | UI + API | CFG-017.1–.2 | TS-RUL-022, 023, 055 |

#### Shared Data and Dependency rows

| Entity / field | Source | Destinations | Direction / timing | Status | Covered By |
|---|---|---|---|---|---|
| Hard-stop rules + messages | Rules → Hard stops | Website eligibility (ELIG) | On publish; new checks | Confirmed (CFG-008.3) | TS-RUL-002, 003, 025–029 |
| Flag rules (red/yellow/count) | Questionnaire version | Patient submit outcome, In-Person Care Recommendation (REF-003/004), physician case | On publish; visits started after | Confirmed; in-progress visits Unresolved (OQ-w5-37) | TS-RUL-005, 006, 008, 033, 035, 037 |
| Medication restrictions | Rules → Restrictions | Patient medication step (MED-005), Physician options (CDS-002) | On publish | Confirmed | TS-RUL-009, 010, 011, 040 |
| State lists | Configuration → Eligibility | Website eligibility | On publish (one version) | Confirmed | TS-RUL-012, 013, 042 |
| Launch list | Configuration → Eligibility | Website text / Dashboard switch | TBD | Unresolved (OQ-w5-43) | TS-RUL-014 (asserts only independence) |
| Rejection library | Rules → Library | Provider rejection pre-fill → patient message | New rejections after save | Confirmed | TS-RUL-015, 016, 048 |
| Content templates / variables | Content libraries | Patient auto-replies, prescription pharmacy note | New messages after save | Confirmed | TS-RUL-017, 051, 052, 053 |
| FAQ | FAQ editor | Public website FAQ | On publish | Confirmed | TS-RUL-020 |
| Controlled-substance block | Medication library | Patient medication step, Physician order | Always | Confirmed | TS-RUL-022, 023, 055 |

#### Technique Design

| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Sex × condition | CFG-008.1 | DT | 4 conditions × 2 sexes → 3 collapsed rules | TS-RUL-025 (new) |
| Age via DOB | CFG-008.1 | BVA | 17 / 18 today / 18 + 1 day | TS-RUL-026 (new) |
| Draft → published versions | CFG-008.3, 009.3, 011.3, 013.4, 025.2, 024.1 | ST | Draft not applied; publish applies | TS-RUL-003, 020, 033, 037, 040, 042 |
| Flag outcome | CFG-009.2 | DT | none / yellow / red / multiple red | TS-RUL-005, 006, 008, 032 |
| Count threshold | CFG-025.1 | BVA | threshold-1 / threshold / threshold+1; cross-question | TS-RUL-007, 034 |
| Restriction types | CFG-011.1 | EP | 5 types + none; weight edges | TS-RUL-010, 038 |
| State lists | CFG-013 | EP + DT | listed / not listed / per-condition / unlicensed | TS-RUL-012, 013, 041, 043 |
| Pharmacy note length | CFG-019.3 | BVA | 209 / 210 / 211 | TS-RUL-051 (new) |
| Template variables | CFG-019.2 | SY | known / unknown / wrong-case variable | TS-RUL-017, 050 |
| DEA schedule | CFG-017.1 | EP | II / III / IV / V / non-controlled | TS-RUL-022 |
| Free text into patient-facing content | CFG-008.2, 015, 019 | EG | Script/HTML text rendered to patient | TS-RUL-030, 048, 053 (new) |

Combinatorial Reduction Log: none. Role × action rows are exhaustive for the 3 Phase 1 roles; no pairwise sampling used.

#### Coverage Evaluation (black-box)

| Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|
| 1 Requirements & AC | 28 AC | 28 | 0 | 0 | Existing rows cited stories only, not ACs | Every row now cites AC IDs |
| 2 Functional & rules | 14 surface rows | 14 | 0 | 0 | Several AC rules had no row (see new IDs) | Added |
| 3 Pos/Neg/Edge/Boundary | {"Positive":17,"Integration":16,"Edge Case":9,"Security":7,"Permission":2,"Negative":4} | all ACs with inputs | — | rules TBD logged as OQ | Few negatives/boundaries | BVA/EP rows added |
| 4 API & service | server-enforced rules | covered as "refused by the server" | contract checks N/A (no contract) | endpoints TBD | Bypass checks missing | Added direct-request scenarios |
| 5 Security & permission | 9 rows | 9 | — | role matrix pending A9 | XSS on free text missing | Added |
| 6 Cross-portal/module | 9 dependency rows | 8 | 0 | 1 | — | — |
| 7 Data mapping & persistence | config → destination rows | covered | 0 | running-item effect TBD | — | — |
| 8 State & workflow | draft/publish, status, editability | covered | 0 | 0 | Draft-not-applied missing | Added |
| 9 Errors/recovery/concurrency | save failures, invalid values | covered where meaningful | — | validation rules TBD | — | — |
| 10 Technique conditions | 11 rows | 11 | 0 | 0 | — | — |
| 11 Regression | config-driven destinations | 32 integration rows | 0 | 0 | — | — |
| 12 Surface map & traceability | 14 rows | 14 | 0 | 0 | — | — |
| — Accessibility | — | — | — | Open | No AC/NFR states criteria for these screens | Not invented |

#### Optimization Log

- No existing row retired: every existing row maps to a live AC (rows tied to Removed stories were re-traced to the story that now owns the rule).
- TS-RUL-005 and TS-RUL-006 were traced to EPIC-CFG-US-010 (Removed); yellow flags are now owned by EPIC-CFG-US-009 → re-traced.
- TS-RUL-013 was traced to EPIC-CFG-US-012 (Removed); per-condition blocks are now AC-EPIC-CFG-US-013.2 → re-traced.
- TS-RUL-023 overlapped TS-RUL-022 (same screen check) → repurposed to the server-bypass condition so each keeps a distinct failure mode.
- TS-RUL-011 kept: supported by AC-EPIC-CDS-US-002.2 (Physician options gray out).
- TS-RUL-021 kept: supported by AC-EPIC-AUDIT-US-001.1/.2.

#### Final Coverage Audit

| AC | Status | Scenarios / reason |
|---|---|---|
| AC-EPIC-CFG-US-008.1 | Covered | TS-RUL-001, TS-RUL-025, TS-RUL-026 |
| AC-EPIC-CFG-US-008.2 | Covered | TS-RUL-002, TS-RUL-027, TS-RUL-030 |
| AC-EPIC-CFG-US-008.3 | Covered | TS-RUL-003, TS-RUL-028, TS-RUL-029 |
| AC-EPIC-CFG-US-008.4 | Covered | TS-RUL-024 |
| AC-EPIC-CFG-US-009.1 | Covered | TS-RUL-004, TS-RUL-005, TS-RUL-032 |
| AC-EPIC-CFG-US-009.2 | Covered | TS-RUL-005, TS-RUL-006, TS-RUL-008, TS-RUL-031 |
| AC-EPIC-CFG-US-009.3 | Covered | TS-RUL-033 |
| AC-EPIC-CFG-US-009.4 | Covered | TS-RUL-024 |
| AC-EPIC-CFG-US-025.1 | Covered | TS-RUL-007, TS-RUL-034, TS-RUL-036 |
| AC-EPIC-CFG-US-025.2 | Covered | TS-RUL-035, TS-RUL-037 |
| AC-EPIC-CFG-US-011.1 | Covered | TS-RUL-009, TS-RUL-010, TS-RUL-038 |
| AC-EPIC-CFG-US-011.2 | Covered | TS-RUL-009, TS-RUL-010, TS-RUL-039, TS-RUL-011, TS-RUL-040 |
| AC-EPIC-CFG-US-011.3 | Covered | TS-RUL-040 |
| AC-EPIC-CFG-US-013.1 | Covered | TS-RUL-012, TS-RUL-041 |
| AC-EPIC-CFG-US-013.2 | Covered | TS-RUL-013 |
| AC-EPIC-CFG-US-013.3 | Covered | TS-RUL-014 |
| AC-EPIC-CFG-US-013.4 | Covered | TS-RUL-042, TS-RUL-043, TS-RUL-044 |
| AC-EPIC-CFG-US-015.1 | Covered | TS-RUL-045, TS-RUL-046 |
| AC-EPIC-CFG-US-015.2 | Covered | TS-RUL-015, TS-RUL-016, TS-RUL-047, TS-RUL-048 |
| AC-EPIC-CFG-US-015.3 | Covered | TS-RUL-015, TS-RUL-048 |
| AC-EPIC-CFG-US-019.1 | Covered | TS-RUL-049, TS-RUL-018 |
| AC-EPIC-CFG-US-019.2 | Covered | TS-RUL-017, TS-RUL-050, TS-RUL-053 |
| AC-EPIC-CFG-US-019.3 | Covered | TS-RUL-051 |
| AC-EPIC-CFG-US-019.4 | Covered | TS-RUL-018, TS-RUL-019, TS-RUL-052, TS-RUL-021 |
| AC-EPIC-CFG-US-024.1 | Covered | TS-RUL-020 |
| AC-EPIC-CFG-US-024.2 | Covered | TS-RUL-054 |
| AC-EPIC-CFG-US-017.1 | Covered | TS-RUL-022, TS-RUL-023, TS-RUL-055 |
| AC-EPIC-CFG-US-017.2 | Covered | TS-RUL-055 |
| EPIC-CFG-US-010 | Not Applicable | Story Removed in the sheet |
| EPIC-CFG-US-012 | Not Applicable | Story Removed in the sheet |

All 28 AC sections are Covered. Clarification bullets inside them remain Open as the OQs below; coverage is not complete while those are open.

### Open Questions (w5)

| OQ | AC | Question / why it blocks a scenario |
|---|---|---|
| OQ-w5-10 | AC-EPIC-USR-US-003.4 | More than one Super Admin? Nurse practitioner role? Second Physician vs "one physician reviews every case". |
| OQ-w5-11 | AC-EPIC-USR-US-003.4 | Are invites, role changes and disables audit-logged under Configuration? |
| OQ-w5-12 | AC-EPIC-USR-US-003.3 | Can a disabled user be re-enabled? Do a disabled Physician's open visits move? Does disabling end an open session? |
| OQ-w5-13 | AC-EPIC-USR-US-005.1 | Confirm Staff have no visit-decision or prescription actions (permissions pending A9). |
| OQ-w5-14 | AC-EPIC-USR-US-005.1 | Does the Super Admin account also hold clinician permissions (Erica is both)? |
| OQ-w5-15 | AC-EPIC-USR-US-005.2 | Can Staff see the Dashboard and ledger? Which roles see and approve refunds? |
| OQ-w5-16 | AC-EPIC-USR-US-005.3 | Are questionnaire answers hidden from Staff; which patient fields, messages, payments Staff see. |
| OQ-w5-17 | AC-EPIC-USR-US-005.4 | Permissions per role or per user (design shows five switches per user); does a Physician see all patients or only assigned (EMR Dev Spec §7.1)? |
| OQ-w5-18 | AC-EPIC-CFG-US-016.1 | Which days the 7am–1am ET hours apply to (MOM 2026-11-02 O8). |
| OQ-w5-19 | AC-EPIC-CFG-US-016.1 | Are the from/to times inclusive or exclusive at the boundary minute? |
| OQ-w5-20 | AC-EPIC-CFG-US-016.2 | Validation of closure dates (end before start, past dates, overlaps) not stated. |
| OQ-w5-21 | AC-EPIC-CFG-US-016.3 | ETA text ("typically within 2 hours") and how {review_eta} is calculated. |
| OQ-w5-22 | AC-EPIC-USR-US-004.1 | Which contact fields Staff may edit; does changing email change the sign-in; is the patient notified? |
| OQ-w5-23 | AC-EPIC-USR-US-004.2 | Do Staff pick from the same ScriptSure-registered pharmacy list the patient sees? |
| OQ-w5-24 | AC-EPIC-USR-US-004.3 | Is Staff resend the same email/code as the patient Resend code (EPIC-AUTH-US-016), and does it invalidate the earlier code? |
| OQ-w5-25 | AC-EPIC-CFG-US-018.1 | Does the Super Admin manage licences for other Physicians? |
| OQ-w5-26 | AC-EPIC-CFG-US-018.2 | Expiring threshold in days; does an expired licence automatically stop counting; licence field validation. |
| OQ-w5-27 | AC-EPIC-CFG-US-021.1 | Full list of configurable limits and timers (message window, unreviewed-visit expiry, session timeouts). |
| OQ-w5-28 | AC-EPIC-CFG-US-021.2 | Do changes apply to running items (e.g., clarification already sent)? Allowed range per value; boundary inclusivity. |
| OQ-w5-29 | AC-EPIC-CFG-US-021.2 | Who may change limits and timers: Provider (story) or Super Admin (MOM 2026-11-02 §13)? |
| OQ-w5-30 | AC-EPIC-CFG-US-021.3 | Does the audit entry hold old and new values (AUDIT-US-001.2 says yes for changes — confirm for settings)? |
| OQ-w5-31 | AC-EPIC-CFG-US-008.1 | Condition-specific age bands (ED 30–65): configurable here and checked from DOB? New hard-stop types need a release (SRS issue 15)? |
| OQ-w5-32 | AC-EPIC-CFG-US-008.2 | CIF state warnings all say "Alaska"; confirm wording with the visitor's state inserted. |
| OQ-w5-33 | AC-EPIC-CFG-US-008.3 | Can hard-stop rules be edited without a release (KD 17 vs A12)? |
| OQ-w5-34 | AC-EPIC-CFG-US-008.4 | Staff access to hard-stop, flag, state-list, restriction and content-library configuration (permissions pending A9). |
| OQ-w5-35 | AC-EPIC-CFG-US-009.1 | Final per-answer outcome list (design: Green / Hard stop / Recommended care / Urgent care / Emergency; no yellow option in edit panel). |
| OQ-w5-36 | AC-EPIC-CFG-US-009.2 | How the linked rejection message is used when the system declines at submit; can a provider approve a red-flag visit after a "genuine mistake" message (A13)? |
| OQ-w5-37 | AC-EPIC-CFG-US-009.3 | Do in-progress visits finish on the version they started (SRS)? Flag logic without a release (KD 17 vs A12). |
| OQ-w5-38 | AC-EPIC-CFG-US-025.1 | Clinical threshold for "multiple symptoms" (Refill CIF Form 3 §1); threshold validation (0, negative, above option count). |
| OQ-w5-39 | AC-EPIC-CFG-US-025.1 | Can a count-based flag be red, yellow or advisory, or only one type? |
| OQ-w5-40 | AC-EPIC-CFG-US-011.1 | Weight ranges (design: Under 40 kg / Over 120 kg) and reason texts; edge inclusivity. |
| OQ-w5-41 | AC-EPIC-CFG-US-011.3 | Do changes apply to new visits only (open visits keep their snapshot)? Roles that can edit restrictions. Gray out vs hide (CIF "should not appear"). |
| OQ-w5-42 | AC-EPIC-CFG-US-013.1 | Updated restricted-state list pending from Dr. Perez (A7). |
| OQ-w5-43 | AC-EPIC-CFG-US-013.3 | Launch list values (Req Summary vs design) and where the list is used. |
| OQ-w5-44 | AC-EPIC-CFG-US-013.4 | Warning when a published list leaves no allowed state, and its text. |
| OQ-w5-45 | AC-EPIC-CFG-US-015.1 | Header says 50 conditions but 46 sections; which library version (attorney-reviewed) loads at go-live. |
| OQ-w5-46 | AC-EPIC-CFG-US-015.2 | Who can edit library wording and is a publish step needed (design shows read-only)? Free-text reply invitation vs no-free-text rule. |
| OQ-w5-47 | AC-EPIC-CFG-US-019.4 | No editor for FAQs, legal pages, consents or AVS templates in the design; which story owns them (019 vs 024)? Re-consent on consent change? |
| OQ-w5-48 | AC-EPIC-CFG-US-019.2 | Is an auto-sent reply still escalated (O7)? What are per-course variants? Starting template set (A7). |
| OQ-w5-49 | AC-EPIC-CFG-US-019.3 | Does the system block a pharmacy note naming a drug, dose or quantity, or is it guidance only? |
| OQ-w5-50 | AC-EPIC-CFG-US-024.2 | Can an earlier FAQ version be restored? FAQ editor not in design; FAQ content not in any client document. |
| OQ-w5-51 | AC-EPIC-CFG-US-017.1 | Message text "Controlled substances can't be added." (SRS only); how the schedule is known (ScriptSure/NDC). |
| OQ-w5-52 | AC-EPIC-CFG-US-017.2 | Lorazepam (Pharmacy Toolkit, Flight Anxiety) and benzodiazepines (Rejection Library) to be removed. |
| OQ-w5-01 | AC-EPIC-USR-US-001.1 | Final profile field list (design adds photo, board certification, bio; NPI only in Team & access) and which fields are required; NPI format/validation rule. |
| OQ-w5-02 | AC-EPIC-USR-US-001.2 | Signature file types and size; whether the per-approval signature pad replaces or uses the stored image (EPIC-DEC-US-019). |
| OQ-w5-03 | AC-EPIC-USR-US-001.3 | Do documents already issued keep the details they were issued with? Are profile changes audit-logged (Configuration)? |
| OQ-w5-04 | AC-EPIC-USR-US-001.1 | Can a clinician change their own NPI, or only the Super Admin? |
| OQ-w5-05 | AC-EPIC-USR-US-002.1 | Practice profile fields (no source lists them; no design screen). |
| OQ-w5-06 | AC-EPIC-USR-US-002.2 | Are the fax number and contact details held in the practice profile rather than the physician profile? |
| OQ-w5-07 | AC-EPIC-USR-US-002.1 | Who may edit the practice profile: Provider (story) or Super Admin (MOM 2026-11-02 §13)? |
| OQ-w5-08 | AC-EPIC-USR-US-003.2 | Invite rules incl. NPI/licence requirement are design only; invite expiry and resend not stated. |
| OQ-w5-09 | AC-EPIC-USR-US-003.2 | Invite field validation (required fields, email/mobile format, duplicate email) not stated. |


---

## w6 — Provider Onboarding · Audit Logs · Platform & Non-Functional

Mode: [FS] UPDATE, Enterprise. Every AC in these three tabs is a **local draft (2026-11-04), not yet approved or published to the sheet**. Every row carries "AC draft — pending approval" in its JSON note. Black-box only; no source code, so white-box is not assessed. API Endpoint is unknown everywhere.

### Flow
| Tab | Existing | Kept | Updated | Retired | New | Final |
|---|---|---|---|---|---|---|
| 14 Provider Onboarding | 21 | 3 | 15 | 3 | 18 | 36 |
| 15 Audit Logs | 14 | 2 | 12 | 0 | 15 | 29 |
| 16 Platform & Non-Functional | 20 | 0 | 20 | 0 | 19 | 39 |
| **Total** | **55** | **5** | **47** | **3** | **52** | **104** |

Priority: 14 → P1 31 · P2 4 · P3 1. 15 → P1 22 · P2 6 · P3 1. 16 → P1 27 · P2 10 · P3 2.

**Common reasons for "updated":**
- Expected results asserted values the AC leaves open. These are now "TBD (OQ)" instead of invented numbers: lock after 5 attempts, 60-minute link, landing page, redirect vs refuse.
- Missing AC conditions were added: audit categories, chip counts, the role list for 2FA, TLS version, backups and replica.
- Throwaway-mailbox addresses were replaced with synthetic example.com data.
- NFR responsive and browser rows dropped from P1 to P2, because they are not PHI or auth risks.

### Test Surface Maps (compact)

**14 Provider Onboarding**
| Element | Type | Rule / limit | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Sign-in page: Email, Password, Forgot password | Fields/link | Present | UI | AUTH-002.1.1 | TS-AUT-022 |
| Credentials check → second factor | Action/state | Active + correct → 2FA step | UI + API | AUTH-002.1.2 | TS-AUT-001, 003, 023, 024 |
| Disabled user | State | Cannot sign in | UI + API | AUTH-002.1.4 | TS-AUT-004 |
| Lockout after failed attempts | Rule | SRS proposal only | UI + API | AUTH-002.1.7 (NC) | TS-AUT-026 (OQ-w6-05) |
| Sign-out (header menu, Back, URL) | Action | Session ends | UI | AUTH-002.3 | TS-AUT-027, 005 |
| Audit of sign-in, sign-out, password change | Integration | Entry written | API/DB | AUTH-002.1.5, .3.3, 012.1.4 | TS-AUT-025, 036 |
| Role visibility | Permission | Physician: no analytics/ledger | UI + API | AUTH-002.4.1 | TS-AUT-002, TS-NFR-010 |
| Reset request | Action | Same confirmation; email only for active | UI + email | AUTH-003.1 | TS-AUT-006, 007, 028 |
| New/confirm password | Fields | Match + rule (rule TBD) | UI | AUTH-003.2, 004.2, 012.1 | TS-AUT-029, 031, 010, 017 |
| Reset link single use / expiry | State | TBD | UI + API | AUTH-003.2.4 (NC) | TS-AUT-008 |
| Invitation → Invited→Active | State | Status change | UI + API | AUTH-004.1, .2 | TS-AUT-009 |
| Expired / used / resent invitation | State | Expired refused; resend | UI | AUTH-004.3 | TS-AUT-011, 032, 033 |
| Idle timeout | Rule | Period TBD | UI | AUTH-011.1 | TS-AUT-012, 013, 034, 035 |
| Change password | Action | Rule + "Passwords don't match." | UI | AUTH-012.1 | TS-AUT-015, 016, 017 |
| Second factor for all roles, no off switch | Rule | Mandatory | UI + API | AUTH-001.1 | TS-AUT-018, 037, 038 |
| Wrong / expired code | Rule | Retry allowed; expiry TBD | UI | AUTH-001.2 | TS-AUT-019, 039 |

**15 Audit Logs**
| Element | Type | Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Event types (view, change, decision, Rx, charge/refund, sign-in, config, patient/system) | Rule | Entry per event | API/DB | AUDIT-001.1 | TS-AUD-001, 002, 003, 004, 015, 016 |
| Entry fields + IP/UA + unique ID | Data | Required fields | DB/UI | AUDIT-001.2 | TS-AUD-017, 018 |
| Card masking in entries | Security | Brand + last 4 | DB/UI | AUDIT-001.2.5 | TS-AUD-019 |
| Category (4 values) | Enum | Exactly one | UI | AUDIT-001.3 | TS-AUD-020 |
| List order, columns, link, details, pagination | List | Newest first | UI | AUDIT-004.1 | TS-AUD-021, 022, 023 |
| Date range, chips + counts, search | Filter | Last 30 days; 5 chips | UI | AUDIT-004.2 | TS-AUD-005, 024, 025 |
| Previous/new values | Data | Shown | UI | AUDIT-004.3 | TS-AUD-006, 015 |
| Export current filter | Action | Format TBD | UI/file | AUDIT-004.4 | TS-AUD-007 |
| Access (Super Admin; others TBD) | Permission | — | UI + API | AUDIT-004.5, 008.3 | TS-AUD-026, 013 |
| Visit trail content and read-only | View | — | UI | AUDIT-006 | TS-AUD-008, 009, 010, 027, 028 |
| Append-only (UI + API) | Rule | No edit/delete | UI + API | AUDIT-008.1 | TS-AUD-011, 012, 029 |
| Retention | Rule | ≥ 6 years (vs permanent) | DB | AUDIT-008.2 | TS-AUD-014 |

**16 Platform & Non-Functional**
| Element | Type | Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| HTTPS only; TLS ≥ 1.2; HSTS; DB over SSL | Security | Stated | Infra | NFR-002.1 | TS-NFR-001, 021, 002, 022 |
| At-rest encryption (DB, files, backups, replica) | Security | Stated | Infra | NFR-002.2 | TS-NFR-003, 023 |
| Private storage; signed link 15 min; per-user link; audit of ID/lab views | Security | 15 min | Infra/API | NFR-003.1, .2 | TS-NFR-024, 004, 025, 026 |
| No UI delete; versioning; ≥ 7 years | Rule | Stated | UI/Infra | NFR-003.3, .4 | TS-NFR-005, 027, 006 |
| Processor fields (patient + provider entry); copy | Integration | Stated | UI | NFR-004.1 | TS-NFR-008, 028, 029 |
| Stored card data only token/brand/last4/expiry | Data | Stated | UI/DB | NFR-004.2 | TS-NFR-007, 030 |
| Charge/refund via token; amount + reference | Integration | Stated | API/DB | NFR-004.3 | TS-NFR-031 |
| Patient own records only; no provider/admin API | Permission | Stated | API | NFR-005.1 | TS-NFR-009, 032 |
| Server-side authN/authZ | Security | Stated | API | NFR-005.2 | TS-NFR-033, 010 |
| PHI access + admin action logged | Integration | Stated | DB | NFR-005.3 | TS-NFR-011 |
| 7-yr retention, last contact, locked notes | Rule | Stated | DB | NFR-006.1 | TS-NFR-034, 035 |
| Soft delete | State | Inactive only | UI/DB | NFR-006.2 | TS-NFR-012 |
| SMS content + status ≥ 1 year | Rule | Stated | DB | NFR-006.3 | TS-NFR-013 |
| Hard-stopped visitor: nothing stored | Rule | Stated | DB | NFR-006.4 | TS-NFR-036 |
| 375 px / tablet / desktop; camera; provider phone sign-in | UI | 375 px (to confirm) | UI | NFR-007 | TS-NFR-014, 037, 015, 016 |
| WCAG 2.1 AA, keyboard, screen reader, labels | Accessibility | Stated (SRS only) | UI | NFR-008.1 | TS-NFR-018, 017, 038, 039 |
| Browsers | Compatibility | Latest 2 × 4 desktop + iOS/Android | UI | NFR-008.2 | TS-NFR-019, 020 |

### Shared Data and Dependency rows
| # | Entity / flow | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|---|
| W6-D1 | Auth events → audit log | Provider Portal auth | Audit log (Record access?) | On event | Confirmed (category Unresolved) | AUTH-002.1.5, .3.3; AUDIT-001.1 | TS-AUT-025, 036 (OQ-w6-17) |
| W6-D2 | Team & access invite → invitation email → account status | Super Admin (USR) | Email, account status | On invite / set password | Confirmed | AUTH-004 | TS-AUT-009, 032 |
| W6-D3 | Decisions / Rx / charges → audit log & visit trail | Case, eRx, Stripe | Audit log, visit trail | On event | Confirmed | AUDIT-001, 006 | TS-AUD-002, 003, 008, 027 |
| W6-D4 | Config change → audit (prev/new) | Configuration | Audit log | On save / publish | Confirmed | AUDIT-001.1.7, 004.3 | TS-AUD-004, 006 |
| W6-D5 | Patient & system actions → audit | Patient Portal, system jobs | Audit log | On event | Confirmed | AUDIT-001.1.8 | TS-AUD-016 |
| W6-D6 | Card entry (patient + provider) → processor token | Processor fields | Ecura stores token only | On save | Confirmed (vendor pending) | NFR-004 | TS-NFR-008, 028, 030, 031 |
| W6-D7 | ID / lab document view → audit | Document storage | Audit log | On view/download | Confirmed | NFR-003.2.3 | TS-NFR-026 |
| W6-D8 | Hard-stop eligibility → no record | Website eligibility | DB (none) | — | Confirmed | NFR-006.4 | TS-NFR-036 |
| W6-D9 | Idle period → Configure limits and timers (CFG-US-021) | Settings | Session | On config | Unresolved | AUTH-011.1 | OQ-w6-11 (no scenario asserts it) |
| W6-D10 | Physician patient scope (all vs assigned) | USR / assignment | Queue, records | — | Unresolved | NFR-005.3.3 | OQ-w6-33 |

### Category Applicability (N/A reasons only)
- Lists/search do not apply to Provider Onboarding, which has no list.
- Concurrency (two users editing the same record) does not apply to audit entries, which are append-only. TS-AUD-029 covers the API attempt.
- Business-rule decision tables are N/A for NFR encryption and TLS, which are single-condition checks covered by EP/BVA.
- Every other category is applicable and covered.

### Technique Design
| Trait | Evidence | Technique | Conditions derived | Scenarios |
|---|---|---|---|---|
| Account state (Invited → Active → Disabled) | AUTH-004.2, 002.1.4 | ST | Invited→Active; Active→Disabled (sign-in refused); Invited (no reset email) | TS-AUT-009, 004, 028 |
| Sign-in → 2FA → session → sign-out / timeout | AUTH-002, 001, 011 | ST | valid path; skip 2FA via URL; Back after sign-out; refresh after timeout | TS-AUT-001, 018, 005, 013 |
| Credential input classes | AUTH-002.1 | EP | valid; wrong password; unknown email; blank; whitespace; injection-shaped | TS-AUT-001, 003, 023, 024 |
| Password rule (once confirmed) | AUTH-003.2.4 (NC) | EP + BVA | 7 / 8 chars; missing capital / number / symbol; mismatch | TS-AUT-031, 029, 010, 017 |
| Idle timeout | AUTH-011.1 | BVA | P−1 min, P, P+1 min | TS-AUT-034 |
| Role × capability | AUTH-002.4, AUDIT-004.5, 008.3, NFR-005 | DT | Physician × analytics/ledger = deny; Super Admin × audit = allow; others = Open | TS-AUT-002, TS-AUD-026, 013, TS-NFR-010 |
| 2FA × role | AUTH-001.1.1 | EP | Super Admin, Physician, Staff | TS-AUT-037 |
| Audit event classes | AUDIT-001.1 | EP | 8 event classes, plus patient and system actors | TS-AUD-001–004, 015, 016 |
| Category chips | AUDIT-004.2 | EP | All + 4 categories | TS-AUD-005, 020 |
| Pagination | AUDIT-004.1.4 | BVA | rows-per-page options; page edges | TS-AUD-023 |
| Signed link expiry | NFR-003.2.2 | BVA | 14:00, 15:00, 15:01 | TS-NFR-004 |
| TLS version | NFR-002.1.1 | BVA | 1.0, 1.1 (refuse) / 1.2, 1.3 (accept) | TS-NFR-021 |
| Browser × version | NFR-008.2 | PW (sampled) | 4 browsers × 2 versions × 2 flows | TS-NFR-019, 020 |
| Infra-only controls | NFR-002, 003, 004, 006 | EG | review with the development team; search for card data | TS-NFR-003, 022, 023, 027, 030, 034 |

### Combinatorial Reduction Log
- TS-NFR-019: the 4 browsers × 2 versions × 3 flows are run as one scenario, with each browser and version run once per flow (8 runs per flow, 24 in total). This is **sampled**. Device and OS combinations beyond those listed are not covered. Residual risk: OS-specific rendering.

### Coverage Evaluation (12 dimensions)
| Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|
| 1 Requirements & AC | 50 AC sections | 50 | 0 | 0 (several AC carry OQs on unstated values) | AC sections with no existing scenario (e.g. AUDIT-001.2/.3, 004.1, 006.2, 008.1.3 API; NFR-002.1 TLS/DB SSL, 003.1, 003.3 versioning, 004.3, 005.2.2, 006.1/.4) | All added |
| 2 Functional & rules | 64 stated rules | 64 | 0 | 0 | — | — |
| 3 Pos/Neg/Edge/Boundary | 104 | Positive 35 · Negative 10 · Edge Case 12 · Security 31 · Permission 7 · Integration 9 | — | — | No blank/injection sign-in, no expired-code and timeout boundary | TS-AUT-023, 024, 034, 039 |
| 4 API & service | 12 server-enforced rules | 12 (endpoint TBD) | Contract checks | 0 | No API checks for append-only and session | TS-AUD-029, TS-NFR-032, 033 |
| 5 Security & permission | 38 (31 Security + 7 Permission) | 38 | 0 | Role matrix beyond Physician/Super Admin (OQ-w6-06, 21) | Disabled 2FA switch; all roles 2FA | TS-AUT-037, 038 |
| 6 Cross-portal/module | 10 dependency rows | 8 | 0 | 2 (D9, D10) | Audit for auth events; provider card entry | TS-AUT-025, 036, TS-NFR-028 |
| 7 Data mapping & persistence | 9 | 9 | 0 | 0 | Card masking in audit; last-contact date | TS-AUD-019, TS-NFR-034 |
| 8 State & workflow | 4 state models | 4 | 0 | 0 | Resend invitation; used invitation | TS-AUT-032, 033 |
| 9 Errors/recovery/concurrency | 6 | 5 | 0 | 1 (unsaved work on timeout, OQ-w6-12) | — | TS-AUT-035 |
| 10 Technique conditions | 14 technique rows | 14 | 0 | 0 | — | — |
| 11 Regression | Config-driven idle period; password rule shared by 3 screens | 2 | 0 | 0 | — | TS-AUT-031 groups the shared rule |
| 12 Surface map & traceability | 46 map rows | 45 | 0 | 1 (W6-D9) | — | — |

### Optimization Log
| Action | IDs | Reason |
|---|---|---|
| Retired | TS-AUT-014 | Asserted a post-timeout landing page that no AC states (landing and unsaved work are [Needs Clarification]). Replaced by TS-AUT-035 and OQ-w6-01/12 |
| Retired | TS-AUT-020 | Asserted a 5-attempt lock on wrong codes. AC-EPIC-AUTH-US-001.2 says the limit is not stated (OQ-w6-15) |
| Retired | TS-AUT-021 | Resend-code behaviour is in no AC; the second-factor method itself is open (OQ-w6-14) |
| Re-scoped | TS-AUT-002 | Was "staff landing page" (invented). Now the stated Physician analytics/ledger restriction |
| Re-scoped | TS-AUT-011 | Was "used invitation". Now the stated "expired invitation"; the used-link case moved to TS-AUT-033 with an OQ |
| Re-scoped | TS-NFR-010 | Was staff questionnaire access (unconfirmed). Now the confirmed Physician analytics/ledger API denial |
| Re-scoped | TS-NFR-016 | Was a full physician decision on a phone (unconfirmed). Now the stated phone sign-in; key screens are OQ-w6-38 |
| Grouped | TS-AUT-031 | One password-rule boundary scenario for 3 screens, so the boundary set is not repeated 3× (screen-specific mismatch checks stay separate: TS-AUT-029, 010, 017) |
| No merges | — | No duplicates found across the 3 tabs. TS-NFR-011 and TS-AUD-001 differ: the actor (Super Admin) and the scope (all admin actions) differ |

Dimensions 1, 5 and 12 were re-checked after the retirements: no AC lost coverage.

#### Final Coverage Audit — 14 Provider Onboarding

| AC | Status | Scenarios | Open items |
|---|---|---|---|
| AC-EPIC-AUTH-US-002.1 | Covered | TS-AUT-022, TS-AUT-001, TS-AUT-003, TS-AUT-023, TS-AUT-004, TS-AUT-024, TS-AUT-025, TS-AUT-026 | OQ-w6-01, OQ-w6-02, OQ-w6-03, OQ-w6-04, OQ-w6-05 |
| AC-EPIC-AUTH-US-002.3 | Covered | TS-AUT-025, TS-AUT-027, TS-AUT-005 | OQ-w6-04 |
| AC-EPIC-AUTH-US-002.4 | Covered | TS-AUT-002 | OQ-w6-06 |
| AC-EPIC-AUTH-US-003.1 | Covered | TS-AUT-006, TS-AUT-007, TS-AUT-028 | OQ-w6-07 |
| AC-EPIC-AUTH-US-003.2 | Covered | TS-AUT-029, TS-AUT-030, TS-AUT-008, TS-AUT-031, TS-AUT-010 | OQ-w6-08 |
| AC-EPIC-AUTH-US-004.1 | Covered | TS-AUT-009 | OQ-w6-09 |
| AC-EPIC-AUTH-US-004.2 | Covered | TS-AUT-031, TS-AUT-009, TS-AUT-010 | OQ-w6-08, OQ-w6-09 |
| AC-EPIC-AUTH-US-004.3 | Covered | TS-AUT-011, TS-AUT-032, TS-AUT-033 | OQ-w6-10 |
| AC-EPIC-AUTH-US-011.1 | Covered | TS-AUT-012, TS-AUT-013, TS-AUT-034, TS-AUT-035 | OQ-w6-11, OQ-w6-12 |
| AC-EPIC-AUTH-US-012.1 | Covered | TS-AUT-031, TS-AUT-015, TS-AUT-017, TS-AUT-016, TS-AUT-036 | OQ-w6-08, OQ-w6-13 |
| EPIC-AUTH-US-013 (story) | Not Applicable | — | Story Removed in sheet |
| AC-EPIC-AUTH-US-001.1 | Covered | TS-AUT-001, TS-AUT-030, TS-AUT-018, TS-AUT-037, TS-AUT-038 | OQ-w6-01, OQ-w6-14 |
| AC-EPIC-AUTH-US-001.2 | Covered | TS-AUT-019, TS-AUT-039 | OQ-w6-15 |

#### Final Coverage Audit — 15 Audit Logs

| AC | Status | Scenarios | Open items |
|---|---|---|---|
| AC-EPIC-AUDIT-US-001.1 | Covered | TS-AUD-001, TS-AUD-015, TS-AUD-002, TS-AUD-003, TS-AUD-004, TS-AUD-016 | OQ-w6-16, OQ-w6-17 |
| AC-EPIC-AUDIT-US-001.2 | Covered | TS-AUD-015, TS-AUD-003, TS-AUD-004, TS-AUD-016, TS-AUD-017, TS-AUD-018, TS-AUD-019, TS-AUD-006 | OQ-w6-16, OQ-w6-17, OQ-w6-19 |
| AC-EPIC-AUDIT-US-001.3 | Covered | TS-AUD-001, TS-AUD-002, TS-AUD-003, TS-AUD-004, TS-AUD-020 | OQ-w6-17 |
| AC-EPIC-AUDIT-US-004.1 | Covered | TS-AUD-021, TS-AUD-022, TS-AUD-023 | — |
| AC-EPIC-AUDIT-US-004.2 | Covered | TS-AUD-005, TS-AUD-024, TS-AUD-025 | OQ-w6-18 |
| AC-EPIC-AUDIT-US-004.3 | Covered | TS-AUD-006 | OQ-w6-19 |
| AC-EPIC-AUDIT-US-004.4 | Covered | TS-AUD-007 | OQ-w6-20 |
| AC-EPIC-AUDIT-US-004.5 | Covered | TS-AUD-026 | OQ-w6-21 |
| AC-EPIC-AUDIT-US-006.1 | Covered | TS-AUD-008, TS-AUD-009, TS-AUD-010, TS-AUD-027 | OQ-w6-22 |
| AC-EPIC-AUDIT-US-006.2 | Covered | TS-AUD-028 | — |
| AC-EPIC-AUDIT-US-008.1 | Covered | TS-AUD-011, TS-AUD-012, TS-AUD-029 | — |
| AC-EPIC-AUDIT-US-008.2 | Covered | TS-AUD-014 | OQ-w6-23 |
| AC-EPIC-AUDIT-US-008.3 | Covered | TS-AUD-013 | OQ-w6-21 |

#### Final Coverage Audit — 16 Platform & Non-Functional

| AC | Status | Scenarios | Open items |
|---|---|---|---|
| AC-EPIC-NFR-US-002.1 | Covered | TS-NFR-001, TS-NFR-021, TS-NFR-002, TS-NFR-022 | OQ-w6-24 |
| AC-EPIC-NFR-US-002.2 | Covered | TS-NFR-003, TS-NFR-023 | OQ-w6-25, OQ-w6-26 |
| AC-EPIC-NFR-US-003.1 | Covered | TS-NFR-024 | — |
| AC-EPIC-NFR-US-003.2 | Covered | TS-NFR-004, TS-NFR-025, TS-NFR-026 | OQ-w6-27 |
| AC-EPIC-NFR-US-003.3 | Covered | TS-NFR-005, TS-NFR-027 | OQ-w6-28, OQ-w6-29 |
| AC-EPIC-NFR-US-003.4 | Covered | TS-NFR-006 | OQ-w6-30 |
| AC-EPIC-NFR-US-004.1 | Covered | TS-NFR-008, TS-NFR-028, TS-NFR-029 | OQ-w6-31 |
| AC-EPIC-NFR-US-004.2 | Covered | TS-NFR-007, TS-NFR-030 | — |
| AC-EPIC-NFR-US-004.3 | Covered | TS-NFR-031 | OQ-w6-32 |
| AC-EPIC-NFR-US-005.1 | Covered | TS-NFR-025, TS-NFR-009, TS-NFR-032 | — |
| AC-EPIC-NFR-US-005.2 | Covered | TS-NFR-033, TS-NFR-010 | OQ-w6-06 |
| AC-EPIC-NFR-US-005.3 | Covered | TS-NFR-011 | OQ-w6-33 |
| AC-EPIC-NFR-US-006.1 | Covered | TS-NFR-034, TS-NFR-035 | OQ-w6-34 |
| AC-EPIC-NFR-US-006.2 | Covered | TS-NFR-012 | OQ-w6-35 |
| AC-EPIC-NFR-US-006.3 | Covered | TS-NFR-013 | OQ-w6-36 |
| AC-EPIC-NFR-US-006.4 | Covered | TS-NFR-036 | — |
| AC-EPIC-NFR-US-007.1 | Covered | TS-NFR-014, TS-NFR-037 | OQ-w6-37 |
| AC-EPIC-NFR-US-007.2 | Covered | TS-NFR-015 | — |
| AC-EPIC-NFR-US-007.3 | Covered | TS-NFR-016 | OQ-w6-38 |
| AC-EPIC-NFR-US-008.1 | Covered | TS-NFR-018, TS-NFR-017, TS-NFR-038, TS-NFR-039 | OQ-w6-39 |
| AC-EPIC-NFR-US-008.2 | Covered | TS-NFR-019, TS-NFR-020 | OQ-w6-40 |

### Open Questions
| ID | AC | Question | Blocks |
|---|---|---|---|
| OQ-w6-01 | AC-EPIC-AUTH-US-002.1 | Landing page after sign-in (page requested vs portal home) | TS-AUT-001 expected landing |
| OQ-w6-02 | AC-EPIC-AUTH-US-002.1 | Error text for wrong email/password and whether it hides which field is wrong ("Email or password is incorrect." SRS proposal) | TS-AUT-003, 023 message |
| OQ-w6-03 | AC-EPIC-AUTH-US-002.1 | Whether disabling a user ends that user's open sessions | TS-AUT-004 |
| OQ-w6-04 | AC-EPIC-AUDIT-US-001.1 | Whether failed sign-in attempts are recorded in the audit log | TS-AUT-025 |
| OQ-w6-05 | AC-EPIC-AUTH-US-002.1 | Lockout rule for failed sign-ins (SRS: 15 min after 5) | TS-AUT-026 |
| OQ-w6-06 | AC-EPIC-AUTH-US-002.4, AC-EPIC-NFR-US-005.2 | Full role permissions (A9), incl. Staff prescribing and questionnaire access | Role matrix for Staff |
| OQ-w6-07 | AC-EPIC-AUTH-US-003.1 | Reset confirmation message text | TS-AUT-006, 007 |
| OQ-w6-08 | AC-EPIC-AUTH-US-003.2 | Password rule, mismatch text, reset link validity and single use, expired-link text for provider users | TS-AUT-008, 010, 017, 029, 031 |
| OQ-w6-09 | AC-EPIC-AUTH-US-004.1 | Invitation email wording and sender | TS-AUT-009 |
| OQ-w6-10 | AC-EPIC-AUTH-US-004.3 | Invitation validity period, expired message, used-link behaviour, old link after resend | TS-AUT-011, 032, 033 |
| OQ-w6-11 | AC-EPIC-AUTH-US-011.1 | Idle period (30 min vs 4 h) and whether set in Configure limits and timers (CFG-US-021) | TS-AUT-012, 034 |
| OQ-w6-12 | AC-EPIC-AUTH-US-011.1 | Timeout warning, extend option, unsaved chart note / prescription edit handling | TS-AUT-035 |
| OQ-w6-13 | AC-EPIC-AUTH-US-012.1 | Location of change password; current password / 2FA required; other sessions ended | TS-AUT-015, 016 |
| OQ-w6-14 | AC-EPIC-AUTH-US-001.1 | Second-factor method (SMS, email, authenticator) and resend-code behaviour | TS-AUT-018 (retired TS-AUT-021) |
| OQ-w6-15 | AC-EPIC-AUTH-US-001.2 | Wrong-code message, code expiry, number of wrong codes allowed; re-auth before approving a prescription | TS-AUT-019, 039 (retired TS-AUT-020) |
| OQ-w6-16 | AC-EPIC-AUDIT-US-001.2 | Whether previous/new values of PHI fields are stored in full | TS-AUD-015 |
| OQ-w6-17 | AC-EPIC-AUDIT-US-001.3 | Category of sign-in events and patient-data changes | TS-AUD-004, 015, 020 |
| OQ-w6-18 | AC-EPIC-AUDIT-US-004.2 | Date-range options other than Last 30 days | TS-AUD-005 |
| OQ-w6-19 | AC-EPIC-AUDIT-US-004.3 | Previous/new value display (design gap) | TS-AUD-006 |
| OQ-w6-20 | AC-EPIC-AUDIT-US-004.4 | Export format (CSV?) and design | TS-AUD-007 |
| OQ-w6-21 | AC-EPIC-AUDIT-US-004.5, AC-EPIC-AUDIT-US-008.3 | Which roles may view/export the audit log (Physician, Staff) | TS-AUD-013, 026 |
| OQ-w6-22 | AC-EPIC-AUDIT-US-006.1 | Where the visit trail is shown; is it the audit log filtered to the visit | TS-AUD-008 |
| OQ-w6-23 | AC-EPIC-AUDIT-US-008.2 | Audit retention: ≥ 6 years or permanent | TS-AUD-014 |
| OQ-w6-24 | AC-EPIC-NFR-US-002.1 | Plain HTTP redirected or refused; HSTS max-age and subdomains | TS-NFR-001, 002 |
| OQ-w6-25 | AC-EPIC-NFR-US-002.2 | Encryption algorithm (AES-256 vs SSE-S3/KMS) and key management | TS-NFR-003 |
| OQ-w6-26 | AC-EPIC-NFR-US-002.2 | HIPAA-eligible hosting + BAA verification ownership | TS-NFR-023 |
| OQ-w6-27 | AC-EPIC-NFR-US-003.2 | Signed-link behaviour at exactly 15:00 | TS-NFR-004 |
| OQ-w6-28 | AC-EPIC-NFR-US-003.3 | Removing a photo before submit vs no-delete rule | TS-NFR-005 |
| OQ-w6-29 | AC-EPIC-NFR-US-003.3 | Earlier ID kept as prior version on re-verification | TS-NFR-027 |
| OQ-w6-30 | AC-EPIC-NFR-US-003.4 | 7-year start point, file types covered, end-of-period handling | TS-NFR-006 |
| OQ-w6-31 | AC-EPIC-NFR-US-004.1 | Exact "does not store your card number" copy | TS-NFR-029 |
| OQ-w6-32 | AC-EPIC-NFR-US-004.3 | PCI scope (SAQ A) and authorization hold vs no hold | TS-NFR-031 |
| OQ-w6-33 | AC-EPIC-NFR-US-005.3 | Physician patient scope (all vs assigned) and assignment | TS-NFR-011; W6-D10 |
| OQ-w6-34 | AC-EPIC-NFR-US-006.1 | State-specific longer retention; end-of-period action and approver | TS-NFR-034 |
| OQ-w6-35 | AC-EPIC-NFR-US-006.2 | Whether an inactive patient can sign in or be found in search | TS-NFR-012 |
| OQ-w6-36 | AC-EPIC-NFR-US-006.3 | SMS log retention beyond 1 year under TCPA | TS-NFR-013 |
| OQ-w6-37 | AC-EPIC-NFR-US-007.1 | Minimum width 375 px and tablet/desktop widths to test | TS-NFR-014, 037 |
| OQ-w6-38 | AC-EPIC-NFR-US-007.3 | Which provider screens must work on a phone | TS-NFR-016 |
| OQ-w6-39 | AC-EPIC-NFR-US-008.1 | WCAG 2.1 AA confirmation; Provider Portal in scope; audit report deliverable | TS-NFR-018 |
| OQ-w6-40 | AC-EPIC-NFR-US-008.2 | iOS/Android versions; unsupported-browser behaviour | TS-NFR-019, 020 |

Removed stories in scope: EPIC-AUTH-US-013 (Log Out). It has no scenarios; sign-out is covered under EPIC-AUTH-US-002.3.
