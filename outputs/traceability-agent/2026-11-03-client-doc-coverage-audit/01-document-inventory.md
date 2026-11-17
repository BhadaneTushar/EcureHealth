# 1. Project Document Inventory

**Audit date:** 2026-11-03 · **Folder audited:** `project-docs/` (every file and subfolder, including Thinkitive BA artefacts kept there) · **Prototypes:** 21 client HTML prototypes + the Thinkitive Visit Flow HTML · **Application:** live design build https://erica-khaki.vercel.app (via the 30-Oct-2026 design-review captures) · **User stories audited against:** working Google Sheet "Deviation_Telemedicine Feature list -Erica" (ID 1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84), live snapshot taken 2026-11-03 evening (`.work/sheet-snapshot.json`, 217 stories: Provider Portal 118, Patient Portal 93, Third party Integrations 6; plus Overview and 61 Discussion Points).

Read status key: **Full** = whole content read and extracted · **Full (text)** = binary converted to text and read in full (images not viewed) · **N/A** = not a project document · **Not reviewed** = recorded as an outstanding item (reason given).

## 1.1 Client documents (`project-docs/client-documents/`)

| # | File | Type | Size / extent | Extraction group | Read status |
|---|---|---|---|---|---|
| 1 | `01-governing/00-START-HERE.md` | Client orientation doc (Google Doc export) | 14 KB | GOV | Full |
| 2 | `01-governing/ecura-thinkitive-requirements-summary.md` | **Governing** Requirements Summary (Google Doc export) | 29 KB | GOV | Full; compared with the PDF text `outputs/design-review/doc-text/platform-requirements-summary.txt` |
| 3 | `01-governing/requirements-from-dr-erica.md` | Sheet note | 343 B | GOV | Full |
| 4 | `01-governing/Questions Sheet.xlsx` | **Dr. Perez's written answers** (highest precedence) | 1 sheet, 34 rows | GOV | Full (text) |
| 5 | `02-specifications/Ecura_EMR_Dev_Spec.docx` | Contractual scope of work | 44 KB, 463 text lines | SPEC | Full (text) |
| 6 | `02-specifications/Ecura_Pharmacy_Toolkit.docx` | Pharmacy operations toolkit | 21 KB | SPEC | Full (text) |
| 7 | `02-specifications/Ecura_Messaging_System_Reference.docx` | Messaging governance | 60 KB, 1,762 text lines | MSG | Full (text) |
| 8 | `02-specifications/Ecura_Autoresponder_Templates.docx.pdf` | Autoresponder template library | 29 pp | MSG | Full (text) |
| 9 | `Ecura Health — New Auto-Response Templates.pdf` | New templates (29-Oct-2026) | 12 pp | MSG | Full (text) |
| 10 | `Corrections to the Auto-Response Template Library (1).pdf` | Corrections (29-Oct-2026) | 7 pp | MSG | Full (text) |
| 11 | `02-specifications/Ecura_Rejection_Response_Library.docx` | Rejection message catalogue (271 rows) | 55 KB, 176 KB text | REJ | Full (text); per-row colour coding not recoverable from text |
| 12 | `02-specifications/Updated CIF_Library.docx.pdf` | **Clinical Intake Form library** (clinical source of truth) | 349 pp, 15,678 text lines | CIF | Full (text) via digest + source verification; embedded images not viewed |
| 13 | `02-specifications/Ecura_Refill_CIF.docx.pdf` | Refill / bridge CIF (received 3-Nov-2026) | 14 pp | CIF | Full (text) |
| 14 | `Ecura-Work-School-Note-Template-Fields.pdf` | Note template field list | 1 p | PROTO-QB | Full (text) |
| 15 | `Ecura-Sample-Work-Note-General.pdf` | Sample note | 1 p | PROTO-QB | Full (text) |
| 16 | `Ecura-Sample-Work-Note-Clinical.pdf` | Sample note | 1 p | PROTO-QB | Full (text) |
| 17 | `Ecura-Sample-School-Note-General.pdf` | Sample note | 1 p | PROTO-QB | Full (text) |
| 18 | `Ecura-Sample-School-Note-Clinical.pdf` | Sample note | 1 p | PROTO-QB | Full (text) |
| 19 | `03-prototypes/000 READ FIRST.txt` | Client note (one line) | 209 B | — | Full (quoted in `digests/00-index.md`) |
| 20 | `03-prototypes/INDEX.md` | Thinkitive index of the prototypes | 2.6 KB | — | Full |
| 21 | `04-client-vision/ERICA - Asynchronous Telemedicine.md` | Original client brief (2025) | 10 KB | VISION | Full |
| 22 | `04-client-vision/ERICA Telemeds .drawio` (+ `erica-telemeds-drawio-nodes.txt`) | Patient Journey flowchart, 36 nodes | 27 KB | VISION | Full (nodes and edges extracted) |
| 23 | `04-client-vision/Telemedicine Idea questionnaire.pptx` (+ `telemedicine-idea-questionnaire.md`) | "Quickselect Care" click-through mockup | 63 slides, 8 images | VISION | Full (slide text); images not readable |
| 24 | `04-client-vision/Telemedicine Feature list -Erica.xlsx` | **Original client feature list** with client comments (baseline of the story sheet) | 5 sheets (Overview, Provider Portal, Patient Portal, Third party Integrations, Questions), 247 text lines; no Milestones or Data Migration sheet exists in the workbook | VISION | Full (text); every original line traced to a live or merged story except Provider "Send secure messages" (EPIC-MSG-US-001 Removed, DP 61) |
| 25 | `04-client-vision/README.md`, `README.md`, `digests/*.md` (7 files) | Thinkitive navigation aids | — | all | Full; used as navigation aids only, sources were read directly |

## 1.2 Client prototypes (`project-docs/client-documents/03-prototypes/`, 21 HTML files)

| # | Prototype | Purpose (per 00-START-HERE §3) | Size | Group | Read status |
|---|---|---|---|---|---|
| P1 | `ecura-slate.html` | Landing / hero page | 2.7 MB (10 embedded base64 images) | PROTO-PATIENT | Full markup + script; images not viewed |
| P2 | `ecura-conditions.html` | Primary conditions navigation | 104 KB | PROTO-PATIENT | Full |
| P3 | `ecura-all-conditions.html` | Browse-all fallback | 128 KB | PROTO-PATIENT | Full |
| P4 | `ecura-intake-placeholder.html` | Coming-soon / notify-me | 10 KB | PROTO-PATIENT | Full |
| P5 | `ecura-patient-portal.html` | Patient dashboard | 100 KB | PROTO-PATIENT | Full (script has JS syntax errors) |
| P6 | `ecura-patient-messaging.html` | Patient structured messaging | 42 KB | PROTO-PATIENT | Full |
| P7 | `ecura-uti-questionnaire.html` | Reference intake implementation | 235 KB | PROTO-QA | Full |
| P8 | `ecura-acne-questionnaire.html` | Photo upload, multi-medication | 172 KB | PROTO-QA | Full |
| P9 | `ecura-bv-questionnaire.html` | Pregnancy hard stop pattern | 153 KB | PROTO-QA | Full |
| P10 | `ecura-yeast-questionnaire.html` | Dual oral/topical path, graying | 140 KB | PROTO-QA | Full |
| P11 | `ecura-ed-questionnaire.html` | Drug interaction, extra state restrictions, age 30–65 | 136 KB | PROTO-QA | Full |
| P12 | `ecura-melasma-questionnaire.html` | Photo requirement, reassessment | 154 KB | PROTO-QB | Full |
| P13 | `ecura-work-note.html` | Work / school note visit type | 72 KB | PROTO-QB | Full |
| P14 | `ecura-htn-questionnaire.html` | Hypertension refill | 60 KB | PROTO-QB | Full |
| P15 | `ecura-hld-questionnaire.html` | Hyperlipidemia refill | 65 KB | PROTO-QB | Full |
| P16 | `ecura-thyroid-questionnaire.html` | Hypothyroidism refill | 75 KB | PROTO-QB | Full |
| P17 | `ecura-ccm-htn.html` | **Phase 3** chronic care (context only, do not build) | 74 KB | PROTO-QB | Full; rows classified out of scope |
| P18 | `ecura-phase3-dashboard.html` | **Phase 3** panel view (context only) | 69 KB | PROTO-QB | Full; rows classified out of scope |
| P19 | `ecura-physician-dashboard.html` | Case review interface | 137 KB | PROTO-PHYS | Full |
| P20 | `ecura-message-center.html` | Physician message handling | 38 KB | PROTO-PHYS | Full |
| P21 | `ecura-enhanced-messaging.html` | Structured messaging intake | 63 KB | PROTO-PHYS | Full |

Per-prototype screen-by-screen walk logs: `.work/req/PROTO-*-notes.md`. Summary: `03-prototype-coverage-report.md`. Caveats: all behaviour was read from the static code (the browser could not open `file://` pages in this session); `ecura-conditions-v2.html`, the "Return to conditions" target in every questionnaire, is not in the folder; `ecura-patient-portal.html`'s script does not parse; embedded images were not viewed.

## 1.2b Application (existing screens)

| Evidence | Extent | Read status |
|---|---|---|
| Live design build https://erica-khaki.vercel.app, captured 29/30-Oct-2026 in `outputs/design-review/` (route index, visible-text captures, admin/portal/UTI/physician extra states, condition catalogue, questionnaire definitions, 611 compliance findings) and the 28-Oct evidence walk | 123 captured states + 48 inventoried screens | Read in full by group APP; the site was not re-crawled. The 3-Nov admin crawl cited in some story notes has no capture in `outputs/` and is recorded as not verifiable |

## 1.3 Thinkitive BA artefacts kept in the folder (`project-docs/ba-workflows/`)

These are not client-authored, but they record client-confirmed behaviour and were audited as `thinkitive-derived` sources.

| # | File | Type | Extent | Group | Read status |
|---|---|---|---|---|---|
| B1 | `Ecura Health - Product Requirements Document.pdf` (+ `prd-text.txt`) | PRD, Discovery baseline, 26-Oct-2026 | 23 pp | BA | Full (text) |
| B2 | `Ecura Health SRS — Phase 1.pdf` | SRS, 30-Oct-2026 | 68 pp, 3,131 text lines | SRS | Full (text) |
| B3 | `Ecura Visit Flow.html` (+ `visit-flow-steps.txt`) | Interactive Phase 1 swimlane, 53 steps | 42 KB | BA | Full |
| B4 | `New Workflow.drawio` | Patient Journey diagram, 65 nodes / 87 edges | 83 KB | BA | Full (nodes and edges extracted) |
| B5 | `Erica Telemedicine Workflows.xlsx` | Demo-prep question list (mostly empty grid) | 2 sheets, 22 text lines | BA | Full (text) |
| B6 | `Call notes.docx` | BA notes of the 26-Oct-2026 call + confirmed sequence table | 163 lines | BA | Full (text) |
| B7 | `Deviation sheet.docx` | BA deviations: work/school note, photo upload, auto-response engine, refill config, audit log, maps | 68 lines | BA | Full (text) |
| B8 | `Questions asked in the call.docx` | Q&A record of the 26-Oct-2026 call | 92 lines | BA | Full (text) |
| B9 | `README.md` | Folder guide with PRD-vs-call reconciliation table | — | BA | Full |

## 1.4 Call transcripts (`project-docs/transcripts/`)

| # | File | Call | Size | Group | Read status |
|---|---|---|---|---|---|
| T1 | `01-18-aug-pre-discovery-erica-perez.txt` | Pre-discovery (dated "18 Aug" on Drive; year unconfirmed) | 14 KB | CALLS-A | Full |
| T2 | `02-22-aug-pre-discovery-erica-perez.txt` | Pre-discovery 22-Aug-2026 | 16 KB | CALLS-A | Full |
| T3 | `03-23-aug-phase1-scoping-erica-perez.txt` | Phase 1 scoping (23 or 26 Aug 2026) | 60 KB | CALLS-A | Full; **partial transcript** — ends mid-sentence before the costing/timeline segment |
| T4 | `04-04-sep-feature-list-costing-erica-perez.txt` | Feature list and costing, 4-Sep-2025 | 6 KB | CALLS-A | Full; **partial transcript** — ends mid-sentence; Dr. Perez's written comments on the feature list are not in the folder |
| T5 | `05-kick-off-call-ecura-thinkitive.txt` | Kick-off 24-Oct-2026 | 7 KB | CALLS-A | Full |
| T6 | `2026-10-26-discovery-call.txt` | Discovery / workflow confirmation 26-Oct-2026 | 85 KB | CALLS-B | Full |
| T7 | `2026-10-29 Discovery Call.txt` | Integrations and design flow review 29-Oct-2026 | 57 KB | CALLS-C | Full |
| T8 | `2026-11-02 Discovery Call.txt` | Design updates and discovery closure 2-Nov-2026 (exported from Drive Doc 1g9MzfpqybS7qf3MQU1Qywm3YSBAQ2AGHq14XNq63PQ4 on 2026-11-03 during this audit, at the user's request) | 52 KB | CALLS-C | Full; cross-checked against `outputs/mom-agent/date-mom/MOM-2026-11-02-…md` |

## 1.5 Recordings (`project-docs/recordings/`) — not reviewed

| # | File | Size | Status |
|---|---|---|---|
| R1 | `2025-08-28 Erica Perez Demo call.wmv` | 227 MB | **Not reviewed** (video; not transcribed in this audit). Likely corresponds to T1 per `outputs/mom-agent/date-mom/MOM-2025-08-28-pre-discovery.md`; the project memory says this demo call has no transcript — unconfirmed |
| R2 | `2025-09-04 Erica Perez 2nd call.mp4` | 169 MB | **Not reviewed** (video). Transcript T4 corresponds |
| R3 | `2026-08-22 Erica follow up.wmv` | 201 MB | **Not reviewed** (video). Transcript T2 corresponds |
| R4 | `2026-08-26 Follow-Up Call.mp4` | 574 MB | **Not reviewed** (video). Transcript T3 corresponds (its Drive title says 23 Aug) |
| R5 | `2026-10-24 Kick-Off Call.mp4` | 15 MB | **Not reviewed** (video). Transcript T5 corresponds |

Outstanding item: if any recording carries content absent from its transcript, it is not in this audit. R1 is the only recording whose transcript mapping is uncertain.

## 1.6 Other folders

| Folder / file | Status |
|---|---|
| `project-docs/Existing-MoM/2025-10-27 MOM.docx`, `2025-11-11 MoM.docx` | **N/A — wrong project.** Both files are minutes for a different client (Dr. Aston / "Clinic Logic": prior authorizations, DOL tracking, MVA insurance fields, PT progress notes). They contain no Ecura content and were excluded. Both files were deleted from the working tree during this audit (git shows them as deleted, not yet committed); their text was extracted before deletion to confirm the content. |
| `project-docs/screenshots/` | Empty (only `.gitkeep`) — no screenshots or reference images were shared in the folder |
| `project-docs/README.md` | Folder guide, not a source |
| Drive-only items not in the folder | `ecura-avs-template-generic.html` (AVS template, "supplied separately" per 00-START-HERE §4) — **not received** (Discussion Point 36); HTML renderings of the two governing Google Docs — identical content to the `.md` exports |
| Git status shows two PDFs deleted from `client-documents/` root (`Ecura Health – Product Requirements Document (1).pdf`, `Platform Requirements Summary — Ecura Health _ Thinkitive.pdf`) | Duplicates of B1 and #2; the PDF text of the Requirements Summary survives in `outputs/design-review/doc-text/platform-requirements-summary.txt` and was compared with #2 |

## 1.7 Totals

| Metric | Count |
|---|---|
| Files found under `project-docs/` (excluding `.gitkeep`) | 84 (client-documents 56, ba-workflows 11, transcripts 9 incl. the 2-Nov transcript added during the audit, recordings 5, Existing-MoM 2, root README 1) |
| Client documents reviewed (1.1, excluding navigation aids) | 24 |
| Client prototypes reviewed in full (1.2) | 21 of 21 |
| Thinkitive BA artefacts reviewed (1.3) | 9 |
| Transcripts reviewed (1.4) | 8 of 8 (2-Nov transcript exported from Drive during the audit) |
| Recordings | 5, none reviewed (video) |
| Files excluded as not applicable | 2 (wrong-project MoMs) |
| Files unreadable or corrupted | 0 |
| Outstanding items | AVS template not received; R1 recording/transcript mapping unconfirmed; wrong-project MoMs to remove; embedded images (CIF photos, prototype images, pptx images) not viewed |
