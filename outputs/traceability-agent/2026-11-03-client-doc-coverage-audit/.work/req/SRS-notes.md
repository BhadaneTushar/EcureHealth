# SRS extraction notes (group SRS, sourceType thinkitive-derived)

Output: `.work/req/SRS.json` — 316 rows, REQ-SRS-001 … REQ-SRS-316. Written 2026-11-03.

## (a) Inventory

| File | Size | Read status |
|---|---|---|
| `project-docs/ba-workflows/Ecura Health SRS — Phase 1.pdf` (30-Oct-2026, Thinkitive, author tag @Anita) | 68 pages; text `.work/doc-text/ba-workflows__Ecura Health SRS — Phase 1.pdf.txt`, 3,131 lines; §1 Introduction (scope, precedence, 1.3 decisions, 1.4 roles, 1.5 glossary), Epics 1–15 with 97 user stories (US-1.1 … US-15.3), NFR table (p66–67), 24 Open Issues (p67–68) | Read in full, all 3,131 lines. Page tables are column-scrambled in the text extract (e.g. §1.3, §1.4, validation tables); re-read line by line and re-assembled by position; no content lost. |

Supporting reads (for mapping and supersession only): `stories-live.txt` (all 346 lines), MOM 2026-10-29 and 2026-11-02 (Feature Change Tracking, Key Decisions Recap, Open Items), Questions Sheet text (19 lines), `AC-patient-portal-2026-11-03.md` lines 26–420 (the 14 Website Flow stories with approved AC).

## (b) Prototype walk log

Not applicable — no prototype assigned to this group. `prototype` is empty on every row.

## Row construction

- One row per atomic SRS statement: 97 stories expanded into functional requirements, acceptance criteria, validation/error tables and entity rules; plus §1.1–§1.6, epic intros, the NFR table (10 rows) and all 24 Open Issues (REQ-SRS-293 … 316).
- SRS references kept in `reference` as "§page US-x.y FRn/ACn/Validations" and "Open Issue N".
- For the 14 Website Flow stories, approved AC text (`AC-EPIC-…`) is quoted as evidence where the story text alone would not show the detail. For every other story no AC exists and the gap column says "for AC" where a value or message belongs there.
- Open Issues: Needs Clarification unless a later decision closes them. Closed and marked `superseded`: OI 1 (Questions Sheet referral flow; DEC-004 note), OI 2 (MOM 29-Oct KD23 charge at approval), OI 3 (MOM 2-Nov KD7–8), OI 13 (MOM 29-Oct KD14 / 2-Nov KD10). Still open: OI 4–12, 14–24 (OI 11 only partly closed: 72 h confirmed, unreviewed-visit expiry open).

## (c) Conflicts found (both sides recorded in `conflictsWith`)

1. **Home address step** — SRS US-3.1 and live story EPIC-AUTH-US-015 collect it at account creation; MOM 2026-10-29 KD4 and live story EPIC-FUL-US-008 collect it before the card step. Two live stories disagree (REQ-SRS-085).
2. **Consent placement** — SRS §1.3 (after card), SRS US-4.5 / EPIC-FUL-US-005 (before Submit questionnaire), MOM 29-Oct KD8 (before payment); card-capture point itself open (MOM 2-Nov O3) (REQ-SRS-007, 123).
3. **Pregnancy greying** — SRS US-4.4 AC3 says pregnancy/red-flag answers never grey options; SRS US-4.4 FR4, §1.5 glossary and EPIC-MED-US-005 grey for pregnancy/breastfeeding; CIF update pending (A6/A7) (REQ-SRS-116).
4. **Queue KPIs** — SRS US-11.1 and Retained EPIC-QUEUE-US-001 keep KPIs on the queue; MOM 29-Oct A11 / 2-Nov A22 remove them (analytics moved to a separate dashboard) (REQ-SRS-224).
5. **Get treatment now target** — SRS US-1.1 AC3 opens the conditions page; AC-EPIC-WEB-US-009.1 / MOM 29-Oct §3 opens the visit-type picker (REQ-SRS-036).
6. **Condition page symptoms** — SRS US-1.4 AC2 forbids a separate symptoms list; AC-EPIC-WEB-US-006.2.1 shows "typical symptoms" (REQ-SRS-054).
7. **Referral levels** — SRS four levels (Urgent care, Emergency, Primary care, Specialist) vs Questions Sheet two (Urgent Care, Emergency) — DP 58 (REQ-SRS-131, 243).
8. **Nearby urgent care on the referral page** — SRS US-4.7 / MOM 29-Oct KD16 (live search, ≥2 urgent cares) vs Questions Sheet field list (no search) — DP 30/57; data source and denied-location fallback open (MOM 2-Nov O10) (REQ-SRS-129).
9. **Hard-stop referral care level** — SRS US-2.5 / MOM 29-Oct KD16 (urgent care) vs Questions Sheet (nonurgent exclusions should not auto-generate an urgent-care referral) (REQ-SRS-080).
10. **Change my answer on hard stop** — SRS US-2.5 FR5 forbids it; design shows it (AC-EPIC-ELIG-US-002.4.3) (REQ-SRS-081).
11. **Clarification close** — SRS one reminder (B6) + "Expired" vs Questions Sheet two reminders (24 h, 48 h) + "Closed – No Patient Response" — DP 55 (REQ-SRS-195).
12. **Visit status set** — SRS US-4.6 (11 statuses) vs EPIC-PORTAL-US-001 (7 patient statuses) vs QUEUE-007 note (PRD §8.1 / Visit Flow differ) — DP 16/55 (REQ-SRS-126).
13. **Work-note backdating** — SRS US-7.1 / MOM 29-Oct KD14 allow 3 days; design `/visit/worknote` says no backdating (EPIC-DEC-US-019 note) (REQ-SRS-176).
14. **Failed-transmission cancel "no charge"** — SRS US-12.2 assumes charge after transmission; charge now at approval (OI 2 closed), so cancellation after a charge needs a refund path (REQ-SRS-251).
15. **Messaging window anchor** — SRS from approval vs MOM 29-Oct KD5/O2 from submission (REQ-SRS-205, 302).
16. **Patient 2FA** — SRS optional vs Thinkitive "mandatory, toggle removed" (MOM 29-Oct A9/O5, no client response) (REQ-SRS-094).
17. **Red-flag override** — SRS US-11.6 FR4 "Approve despite the red flag?" vs MOM 2-Nov KD13 (red flag auto-declines) and O2 (override "very limited", undecided) (REQ-SRS-239).
18. **Roles** — SRS §1.4 has no Administrator role; MOM 2-Nov KD18 adds Super Admin; about a dozen Provider Portal notes still carry "Role per SRS §1.4: no Administrator role" (REQ-SRS-018).
19. **Refund approver** — SRS US-12.5 physician vs Questions Sheet "authorized Ecura administrator" — DP 52; superseded by MOM 2-Nov KD3 (provider review) (REQ-SRS-254).
20. **Legal entity** — SRS "Ecura Health PLLC" vs AC-EPIC-WEB-US-008.2 "LLC vs PLLC" unresolved (REQ-SRS-013).
21. **Shared medication library** — SRS US-14.2 per condition vs design one shared library (CFG-020 note) (REQ-SRS-267).
22. **Rejection library editing** — SRS US-14.7 editable vs design read-only, proposals to Dr. Perez (CFG-015 note) (REQ-SRS-276).
23. **E-prescribing vendor** — Requirements Summary DrFirst vs Dev Spec DoseSpot vs MOM 29-Oct ScriptSure (conditional) — DP 41 (REQ-SRS-296).
24. **Queue filters** — SRS US-11.1 filters by condition; Overview client comment "does not need to be filtered by conditions" (REQ-SRS-226).

## SRS requirements with no live story (Add recommended)

- US-1.6 Notify-me form for Coming soon conditions (REQ-SRS-060).
- US-4.10 Shorter return questionnaire for a repeat condition — only the config look-back exists (CFG-022); no patient story (REQ-SRS-134).
- US-13.2 Monthly QA sample of auto-sent replies (REQ-SRS-258) — see broken reference below.
- US-3.5 Patient optional 2FA (REQ-SRS-094, Needs Clarification).
- US-11.6 FR4 Approve despite red flag with reason (REQ-SRS-239, Needs Clarification).
- US-4.2 FR3 / §14.10 Linking repeat attempts with changed answers and the "cooling-off after red flag" period (REQ-SRS-108).
- US-10.1 Validations Notification retry/bounce handling (REQ-SRS-220).
- US-4.4 AC4 All-options-unsafe path (REQ-SRS-120).
- NFRs: HIPAA hosting/BAA, encryption and signed URLs, uptime/performance, WCAG/browsers, medical-record retention, responsive/camera (REQ-SRS-283–292). File storage integration (REQ-SRS-003).
- Visit-flow details with no home: queue filters/pagination/live refresh, Coming soon page routing, draft expiry at $0, visit "Draft" creation, email change by code, card removal block on open visits, D2/B-series template mapping (all Partially or Not Covered rows with action Update).

## Broken references in the sheet

- **EPIC-RPT-US-005** — cited in EPIC-RPT-US-003 ("auto-sent message QA moves to EPIC-RPT-US-005") and EPIC-MSG-US-016 ("row 121 (EPIC-RPT-US-005) covers the monthly 10% sample") but no such story exists in the live dump. SRS US-13.2 is therefore uncovered (REQ-SRS-258).
- EPIC-AUDIT-US-002/003/005/007 and EPIC-RPT-US-004 are referenced only as "combined into / replaced by" in notes and are not defined — consistent with merges, no action.
- All SRS IDs cited by stories exist in the SRS (44 distinct US-x.y, Open Issues 1, 2, 3, 13, 15, 16, 20, 22, §1.3, §1.4). No stale SRS citations found.
- 53 of 97 SRS stories are never cited by any sheet story (all of Epics 1–3 and 6, most of 5, 7, 8); their content is nonetheless largely covered by the New Patient Portal stories, so this is a sourceRef hygiene gap, not a coverage gap.

## (d) Items not verifiable

- None unreadable. Table columns in the PDF text extract are interleaved (e.g. §1.3, §1.4, US-2.1 and US-3.2 validation tables); values were re-paired by reading order. Where a message could not be paired with certainty it is quoted with its visible text only.
- The SRS's own "to confirm" items are carried as Needs Clarification rather than guessed.

## (e) Counts per coverage class (316 rows)

| Class | Rows |
|---|---|
| Fully Covered | 153 |
| Partially Covered | 75 |
| Not Covered | 51 |
| Needs Clarification | 37 |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 |

Actions: No action 160 (incl. 2 out of scope), Update 101, Add 14, Clarify 39. Rows with no story ID: 19.
