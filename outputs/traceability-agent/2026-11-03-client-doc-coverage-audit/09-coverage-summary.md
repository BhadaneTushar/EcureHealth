# 9. Final Coverage Summary

**Audit:** Comprehensive client documentation, prototype and user-story coverage audit · **Date:** 2026-11-03 · **Stories audited:** working sheet "Deviation_Telemedicine Feature list -Erica", live snapshot 2026-11-03 evening (216 story rows with an ID: 201 live, 15 Removed; plus one Provider Portal story row with no ID) · **Requirement register:** 3,065 atomic requirements from 16 extraction groups (`.work/requirements.consolidated.json`).

The headline: **the sheet covers the product at capability level, but not at rule level.** Half of all requirements are fully covered by story text; a further 29 % are addressed by a story that omits a stated rule, field, limit, wording or role; 9 % have no story; 11 % cannot be judged because the client sources contradict each other or a later decision and the client has not ruled. No module reaches 100 % and the audit does not claim complete coverage while 282 requirements are uncovered, 323 need a client ruling and 27 cannot be verified.

## 9.1 Totals required by the brief

| Metric | Count | Notes |
|---|---|---|
| Documents identified in `project-docs/` | 84 files | Report 1 |
| Client documents reviewed | 24 of 24 | All read in full (text); embedded images not viewed |
| Thinkitive BA artefacts reviewed | 9 of 9 | PRD, SRS, Visit Flow, drawio, xlsx, call notes, deviation sheet, Q&A, README |
| Transcripts reviewed | 8 of 8 | 2-Nov transcript exported from Drive during the audit; T3 and T4 end mid-sentence (partial transcripts) |
| Recordings reviewed | 0 of 5 | Video not transcribed; transcript mapping for the 28-Aug-2025 demo call unconfirmed |
| Files excluded as not applicable | 2 | `Existing-MoM/*.docx` belong to another client project |
| Prototypes identified / reviewed in full | 21 / 21 | Plus the Visit Flow HTML (BA) and the live design build via captures |
| Requirements extracted | **3,065** | 1,668 from client documents · 437 from calls · 107 from the 2025 client vision · 627 from Thinkitive-derived documents · 226 from the application comparison |
| Fully Covered | **1,542** (50.3 %) | Story text states the behaviour; evidence quoted on every row |
| Partially Covered | **888** (29.0 %) | Story exists; a stated rule/field/path/role is missing (741 rows recommend *Update*) |
| Not Covered | **282** (9.2 %) | No live story; 140 rows (Not or Partially Covered) recommend *Add*; 80 rows are out of scope (Phase 3, off-platform: 75 Not Covered, 5 Partially Covered) and recorded with no action |
| Duplicate Coverage | **3** | Visit fee (EPIC-PAY-US-004 / EPIC-CFG-US-005) ×2; photo requirement (EPIC-CFG-US-001 / EPIC-CFG-US-022) |
| Needs Clarification | **323** (10.5 %) | Contradicted by another source or a later decision; every Discussion Point 1–61 is cited at least once |
| Not Verifiable | **27** | Listed in 9.4 |
| Duplicate requirements across sources | 31 clusters (32 extra rows) | Same requirement from several sources kept as separate rows for traceability; 7 clusters carry differing verdicts and were reviewed (report 6 §6.5) |
| Requirements with a recorded conflict | 912 | Report 7 §7.3 lists 976 rows: the 912 plus 64 Needs Clarification rows whose ambiguity is within one source |
| Requirements superseded by a later client decision | 498 | Classified against the current position, both sides recorded |
| Live stories referenced by at least one requirement | 194 of 201 (13 of the live rows are Covered pointers; 7 of those are cited, 6 are not and are not counted as orphans) | Orphan: EPIC-CASE-US-012 (provider-added allergy or medication) — no client source states it |
| Stories with an identified defect | 1 without an ID (Provider Portal row 40, "card declined at approval"); 2 broken references (EPIC-RPT-US-005 cited by EPIC-RPT-US-003 and EPIC-MSG-US-016 does not exist); 2 live stories that contradict each other (EPIC-AUTH-US-015 vs EPIC-FUL-US-008 on the home address); ~20 stale notes ("no Administrator role", "no backdating", "K12", "moment of charge unconfirmed") | Report 6, 8 |

## 9.2 Coverage by source type

| Source type | Requirements | Fully | Partially | Not Covered | Needs Clarification | Not Verifiable | Duplicate |
|---|---|---|---|---|---|---|---|
| Client documents (governing docs, specs, CIF, messaging, rejection library, toolkit, prototypes, note PDFs, feature list) | 1,668 | 694 | 627 | 165 | 163 | 17 | 2 |
| Client calls (8 transcripts) | 437 | 294 | 76 | 28 | 32 | 6 | 1 |
| Client vision 2025 (brief, drawio, pptx) | 107 | 75 | 17 | 11 | 2 | 2 | 0 |
| Thinkitive-derived (PRD, SRS, Visit Flow, call notes, deviation sheet) | 627 | 301 | 156 | 72 | 96 | 2 | 0 |
| Application (design build vs documents, prototypes and stories) | 226 | 178 | 12 | 6 | 30 | 0 | 0 |

The client-document rate is the lowest (42 % fully covered) because the CIF Library, Messaging System Reference and Dev Spec state rules at field level, and the stories were written at capability level with the detail deferred to acceptance criteria that do not yet exist.

## 9.3 Coverage by module (fully covered share)

Strong (≥ 75 %): ELIG 80 %, CASE 77 %. Mid (50–75 %): DEC 66 %, PAY 64 %, AUTH 60 %, CFG 60 %, ERX 59 %, RPT 59 %, USR 58 %, FUL 57 %, REF 57 %, AUDIT 57 %, MED 55 %, QUEUE 55 %, PORTAL 54 %, NOTIF 54 %. Weak (< 50 %): WEB 48 %, INTAKE 47 %, IDV 45 %, CLAR 43 %, RET 42 %, CDS 36 %, INT 36 %, **MSG 25 %** (237 of 417 rows partial: per-condition routing tables and template content map to two generic stories), **NFR 5 %** (31 of 38 non-functional requirements have no story), **PH3 0 %** (out of scope by design). Full table: `09-coverage-summary.generated.md`.

## 9.4 Outstanding items: not verified or not received

| Item | Why | Row |
|---|---|---|
| After-visit summary template `ecura-avs-template-generic.html` | "Supplied separately", never received (DP 36) | REQ-GOV-067, REQ-BA-075/170 |
| CIF content for Birth Control, Emergency Contraception, ED, Premature Ejaculation, Performance Anxiety, Tickbite, Work Note; Shingles placeholder | Absent from the 349-page CIF Library (DP 50) | REQ-CIF-002, REQ-CIF-126 |
| Updated condition sheet (states, pregnancy relaxation, flag classes) | Promised 26-Oct and 2-Nov, not received | REQ-CALLS-C-074 |
| Legal consent forms | Pending from Dr. Perez's lawyers; placeholders in the design | REQ-CALLS-C-035 |
| Autoresponder document with variables; work/school note sample PDF; roles and permissions write-up | Promised on the 2-Nov call | REQ-CALLS-C-148, -118, -141 |
| Rejection Response Library per-row colour category | Not recoverable from the document text | REQ-REJ-009 |
| Messaging Reference branching outcomes without template text (9 rows); ED chest-pain emergency screen text | Outcomes listed, wording not supplied | REQ-MSG-083…156 |
| Client's written comments on the 2025 feature list | Document not in the folder; only the Overview-tab comments survive | REQ-CALLS-A-146 |
| pptx slide images; prototype images; `ecura-patient-portal.html` script (does not parse); `ecura-conditions-v2.html` missing; placeholder SMS number | Text-only extraction | REQ-VISION-085/107, REQ-PROTO-PATIENT-128/129/060, REQ-PROTO-PHYS-033 |
| 3-Nov admin crawl of the design (Restrictions, Medication library, Operations, Audit log, Permissions) | Cited by story notes, no capture in `outputs/` | REQ-APP-087/118/193 |
| Five call recordings | Not transcribed; T3 and T4 transcripts end before the costing segment | Report 1 §1.5 |

## 9.5 What must happen before the stories can be called complete

1. **Client rulings** on the 23 cross-source conflicts in report 7 §7.2, above all: red-flag model and flag classes (#2, #3), messaging lock vs window (#1), referral page content and levels (#16), charge vs transmission and refunds (#17), configurability (#9), identity method (#5), refill price (#6), roles (#19).
2. **Add** the 21 new stories in report 8 §8.1, the 11 NFR and 4 architecture stories in §8.3, and the 7 gated stories once the rulings in §8.2 arrive.
3. **Update** the 45 stories in report 8 §8.4 (text changes) and fix the sheet defects: assign an ID to Provider Portal row 40, resolve EPIC-AUTH-US-015 vs EPIC-FUL-US-008, replace or create EPIC-RPT-US-005, refresh the stale notes.
4. **Write acceptance criteria** for every story (today only the 14 Website Flow stories have AC); 741 *Update* rows are rule-level details that belong there.
5. **Obtain** the outstanding client artefacts in 9.4 and re-run the matrix for the affected modules (AVS, consents, missing CIFs, updated condition sheet, autoresponder variables, note sample, roles).

**Evidence check on the Fully Covered rows:** an automated pass matched each row's quoted evidence against the cited stories' text: 1,513 of 1,542 quotes appear verbatim in the story text, 11 match on wording, and 18 cite approved acceptance-criteria text (Website Flow) or the merged-into story of a Covered/Removed row instead of a verbatim fragment. None cites a Removed story; every cited story ID exists in the sheet (validation problems: 0).

Until 1–5 are done, coverage is **50 % confirmed, 29 % partial, 9 % missing, 11 % blocked on the client, 1 % unverifiable**. No requirement was marked covered without quoted story text, and no conflict was resolved by the auditor.
