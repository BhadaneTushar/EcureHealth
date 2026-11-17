const fs = require('fs');
const path = require('path');
const w = require('../w1.json');
const cov = require('./cov.json');
const st = (t) => w.tabs.find((x) => x.tab === t).stats;
const fin = (t) => w.tabs.find((x) => x.tab === t).rows.filter((r) => r.scenarioId).length;
const flow = (t) => { const s = st(t); return `Existing: ${s.existing} · kept ${s.kept} · updated ${s.updated} · retired ${s.retired} · new ${s.new} · final ${fin(t)}`; };

// AC rows with open sub-items (from [Needs Clarification]) → OQ references
const openSub = {
  'AC-EPIC-QUEUE-US-001.1': 'OQ-w1-01', 'AC-EPIC-QUEUE-US-001.2': 'OQ-w1-02, OQ-w1-41', 'AC-EPIC-RPT-US-002.1': 'OQ-w1-03', 'AC-EPIC-RPT-US-002.2': 'OQ-w1-04',
  'AC-EPIC-RPT-US-002.3': 'OQ-w1-05', 'AC-EPIC-RPT-US-002.4': 'OQ-w1-07', 'AC-EPIC-RPT-US-003.1': 'OQ-w1-08', 'AC-EPIC-RPT-US-003.2': 'OQ-w1-09',
  'AC-EPIC-RPT-US-003.3': 'OQ-w1-10', 'AC-EPIC-RPT-US-003.4': 'OQ-w1-11', 'AC-EPIC-QUEUE-US-002.1': 'OQ-w1-12', 'AC-EPIC-QUEUE-US-002.2': 'OQ-w1-13',
  'AC-EPIC-QUEUE-US-002.3': 'OQ-w1-42', 'AC-EPIC-QUEUE-US-003.2': 'OQ-w1-15', 'AC-EPIC-QUEUE-US-003.3': 'OQ-w1-16', 'AC-EPIC-QUEUE-US-003.4': 'OQ-w1-17',
  'AC-EPIC-QUEUE-US-005.2': 'OQ-w1-18', 'AC-EPIC-QUEUE-US-005.4': 'OQ-w1-20', 'AC-EPIC-QUEUE-US-006.2': 'OQ-w1-19', 'AC-EPIC-QUEUE-US-006.5': 'OQ-w1-21, OQ-w1-43',
  'AC-EPIC-QUEUE-US-007.1': 'OQ-w1-22', 'AC-EPIC-QUEUE-US-007.2': 'OQ-w1-23', 'AC-EPIC-QUEUE-US-008.1': 'OQ-w1-24', 'AC-EPIC-QUEUE-US-008.3': 'OQ-w1-25',
  'AC-EPIC-QUEUE-US-008.4': 'OQ-w1-26', 'AC-EPIC-CASE-US-001.4': 'OQ-w1-27', 'AC-EPIC-CASE-US-002.1': 'OQ-w1-28', 'AC-EPIC-CASE-US-002.2': 'OQ-w1-29',
  'AC-EPIC-CASE-US-002.4': 'OQ-w1-17', 'AC-EPIC-CASE-US-003.3': 'OQ-w1-17', 'AC-EPIC-CASE-US-004.2': 'OQ-w1-30', 'AC-EPIC-CASE-US-005.2': 'OQ-w1-31, OQ-w1-16',
  'AC-EPIC-CASE-US-006.3': 'OQ-w1-32', 'AC-EPIC-CASE-US-007.3': 'OQ-w1-33, OQ-w1-34', 'AC-EPIC-CASE-US-010.1': 'OQ-w1-35', 'AC-EPIC-CASE-US-010.3': 'OQ-w1-36',
  'AC-EPIC-CASE-US-011.2': 'OQ-w1-37', 'AC-EPIC-DEC-US-004.4': 'OQ-w1-38, OQ-w1-44', 'AC-EPIC-DEC-US-008.2': 'OQ-w1-45', 'AC-EPIC-DEC-US-008.3': 'OQ-w1-39, OQ-w1-40',
};
const audit = cov.acs.map((a) => `| ${a} | Covered | ${cov.cited[a].join(', ')} | ${openSub[a] ? 'Clarification sub-items Open: ' + openSub[a] : '—'} |`).join('\n');
const retired = w.tabs.flatMap((t) => t.retired.map((r) => `| ${t.tab} | ${r.id} | ${r.title} | ${r.reason} |`)).join('\n');

const md = `## Provider Portal — w1: 01 Dashboard · 02 Patient Queue Management · 03 Patient Chart Review · 04 Rejection and Referral

AC source: all stories in these sections have **published sheet AC** (acSource "sheet"). Removed stories with no new scenarios: EPIC-QUEUE-US-004, EPIC-CASE-US-008, EPIC-CASE-US-009, EPIC-INTAKE-US-012, EPIC-DEC-US-001/002/003/005/006/007.

**Flow per tab**
- 01 Dashboard — ${flow('01 Dashboard')}
- 02 Patient Queue Management — ${flow('02 Patient Queue Management')}
- 03 Patient Chart Review — ${flow('03 Patient Chart Review')}
- 04 Rejection and Referral — ${flow('04 Rejection and Referral')}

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
${retired}

Merges: TS-QUE-020 → TS-QUE-019 (logged above). No other merges; similar titles were kept apart when they differed in role, tab or data condition (e.g. QUE-031 vs QUE-030; CHT-042 vs REF-013, which test different visit types).

### Final Coverage Audit

| AC | Status | Scenarios | Notes |
|---|---|---|---|
${audit}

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
`;
fs.writeFileSync(path.join(__dirname, '..', 'w1.md'), md);
console.log('w1.md written', md.length);
