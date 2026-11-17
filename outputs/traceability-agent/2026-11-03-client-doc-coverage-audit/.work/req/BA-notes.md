# Group BA — Thinkitive BA artefacts (`project-docs/ba-workflows/`)

Output: `BA.json` — 311 rows, `REQ-BA-001` … `REQ-BA-311`. All rows `sourceType: thinkitive-derived`. Mapped against `.work/stories-live.txt` (read in full). Cross-checked against `ba-workflows/README.md` (PRD vs 26-Oct reconciliation table), `MOM-2026-10-26`, `MOM-2026-10-29`, `MOM-2026-11-02` (Feature Change Tracking, Key Decisions Recap, Open Items) and the Questions Sheet (Dr. Perez answers) for superseding decisions.

## (a) Inventory

| File | Size / extent | Read status | Rows (primary source) |
|---|---|---|---|
| `Ecura Health - Product Requirements Document.pdf` (`prd-text.txt`, 832 lines; layout text `.work/doc-text/ba-workflows__…PRD.pdf.txt`) | 23 pp, 26-Oct-2026, 32 modules, §12 open items | Read in full (`prd-text.txt`; layout text used for the §6.4 outcome table and §12 tables) | 184 |
| `Ecura Visit Flow.html` + `visit-flow-steps.txt` | 53 swimlane steps + header/legend (Money, Hard stop vs red flag) | Read in full; HTML stripped of tags to confirm the legend text and that `ECURA_DETAILS` holds exactly 53 steps | 26 (plus ~60 PRD rows carry `Visit Flow [id]` refs) |
| `New Workflow.drawio` (`.work/doc-text/ba-workflows__New Workflow.drawio.txt`) | Patient Journey, 65 nodes / 87 edges | Read in full | 9 (decision nodes/branches; linear nodes merged into PRD rows by reference) |
| `Erica Telemedicine Workflows.xlsx` (`…xlsx.txt`) | Sheet1 (2 cells of content) + Questions tab (15 questions, 4 eRx vendor links) | Read in full | 8 |
| `Call notes.docx` (`…Call notes.docx.txt`) | 26-Oct discovery notes §1–§13, contradictions, action items, confirmed sequence table (13 steps) | Read in full | 49 (most rows also cite the matching Q/A in `Questions asked in the call.docx`) |
| `Questions asked in the call.docx` (`…Questions asked….txt`) | Q/A record of the 26-Oct call, "Items to confirm on Thursday" | Read in full | 4 standalone + merged into the Call-notes rows |
| `Deviation sheet.docx` (`…Deviation sheet.docx.txt`) | 7 sections: work note standalone, add-on, photo upload, auto-response engine, refill/visit configuration, audit log, maps service | Read in full | 31 |
| `README.md` | Reconciliation table | Read in full (used for superseding decisions, no rows of its own) | 0 |

No prototypes were assigned to this group; `prototype` is empty on every row.

## (b) Prototype walk log

Not applicable (no prototypes assigned).

## (c) Conflicts found (both sides recorded in `conflictsWith`)

1. **Account vs hard stops** — PRD §1 steps 3–4 and drawio (sign in → eligibility) vs MOM 2026-10-26 KD 2/15 (hard stops on the website before the account). Superseded; rows classified against the current position (REQ-BA-012).
2. **Identity method** — PRD §6.2 / Visit Flow [p10] "any reliable method" vs MOM 2026-10-26 KD 8 (ID **and** selfie). Superseded (REQ-BA-033, REQ-BA-243).
3. **ID re-verification** — PRD 2 years vs SRS Open Issue 22 (12 months); no story states an interval (REQ-BA-034, Needs Clarification).
4. **Red flag at submit** — PRD §6.4/§8.6 and Visit Flow [tr],[v5] (told "under review", physician confirms the pre-filled rejection) vs Questions Sheet Referral Flow Clarification and MOM 2026-11-02 KD 13 (referral shown at submit, red flag auto-declines). Provider override pending (MOM 2026-11-02 O2). (REQ-BA-044, REQ-BA-122, REQ-BA-200)
5. **Hard stops inside the questionnaire** — PRD §6.4 / Visit Flow [p7] (categorical answers end the form) vs Call notes §3 (no hard stops once in the portal). Whether other CIF "stop" answers become red flags is still listed as a contradiction (REQ-BA-043, REQ-BA-191).
6. **Charge moment** — PRD §8.5 / Visit Flow [s7] (charge after approval **and** successful transmission; failed transmission never charges) vs MOM 2026-10-29 KD 23 (charge at approval, Rx sent only after payment). EPIC-ERX-US-007 note and SRS Open Issue 2 confirm this is unresolved (REQ-BA-119).
7. **Refill price** — PRD $49.99 (Requirements Summary) vs SRS §1.3 / EPIC-PAY-US-004 note $39.99; no written client confirmation in the assigned sources (REQ-BA-003, REQ-BA-164). Related: price per condition (PRD §9.1, EPIC-CFG-US-005) vs per visit type (EPIC-PAY-US-004) — DP 22.
8. **Hypertensive emergency** — PRD §6.7 (911 screen >180/110) vs Call notes §5 (BP 200/150 = red flag → referral at end); Thinkitive's own "Contradictions" list (REQ-BA-065, REQ-BA-247).
9. **Work-note backdating** — PRD "no backdating" vs Deviation sheet / MOM 2026-10-29 KD 14 "backdating up to 3 days" (REQ-BA-071).
10. **Thread locking** — PRD §7.4/§8.8 permanent lock after reply vs MOM 2026-10-26 KD 19 and Corrections 27-Oct #4 (resolve; patient may reopen within 7 days). Superseded (REQ-BA-080, REQ-BA-125).
11. **Messaging window anchor** — 26-Oct from approval vs 29-Oct from submission with messaging while under review (MOM 2026-10-29 O2) (REQ-BA-225, REQ-BA-263).
12. **Roles** — PRD §3 (Patient, Physician, Administrator, Coverage physician) vs SRS §1.4 (no Administrator) vs MOM 2026-10-29 KD 22 (no roles) vs MOM 2026-11-02 KD 18 (Super Admin, Physician, Staff). Permissions write-up pending (REQ-BA-015).
13. **Physician session** — PRD 4 h vs SRS US-3.6 30 min idle (REQ-BA-114).
14. **Audit retention** — PRD "kept permanently" vs EPIC-AUDIT-US-008 "at least 6 years" (REQ-BA-153).
15. **Configurability of flag logic** — Call notes §9 (code deployment needed) vs Requirements Summary / stories "without a release" / 29-Oct design; Thinkitive internal confirmation still open (MOM 2026-11-02 A23) (REQ-BA-009, REQ-BA-258).
16. **Referral page content** — Call notes / MOM 2026-10-29 KD 16 (nearby urgent cares + primary care) vs Questions Sheet field list (8 fields, no urgent-care search) — DP 30/57 (REQ-BA-240, REQ-BA-309). Levels of care: PRD 4 levels vs Dr. Perez 2 (DP 58) (REQ-BA-062).
17. **Home address timing** — EPIC-AUTH-US-015 (at account creation) vs MOM 2026-10-29 KD 4 / EPIC-FUL-US-008 (before payment) — two live stories collect the same field at different points (REQ-BA-273).
18. **"Start a new visit"** — Call notes §2 (returns to the website) vs EPIC-PORTAL-US-006 (start from the portal) — DP 32 (REQ-BA-237).
19. **Under-18 data** — MOM 2026-10-26 KD 4 (nothing stored) vs MOM 2026-11-02 KD 14 (DOB stored) — O4 (REQ-BA-235).
20. **Medication selection** — PRD §6.5 independent selections (oral + topical) vs EPIC-MED-US-002 "exactly one option" / MOM 2026-11-02 KD 1 single choice (REQ-BA-051).
21. **Vendors** — PRD DoseSpot/DrFirst and SendGrid vs MOM 2026-10-29 KD 1–2 (ScriptSure conditional; Twilio + AWS SES). Superseded; contract/decision still open (REQ-BA-145, REQ-BA-146, REQ-BA-147).
22. **Deviation sheet routing order** — emergency → auto-send → physician review vs EPIC-MSG-US-011 note (emergency → physician review → auto-send) (REQ-BA-296).
23. **Refill limit basis** — Deviation sheet "per patient per year" vs EPIC-RET-US-001 "per condition in 12 months" (REQ-BA-301).
24. **Audit log origin** — Deviation sheet states it was raised by Thinkitive, not asked for by the client; tagged `conflictsWith: "Thinkitive proposal, not client-stated (Deviation sheet)"` on REQ-BA-305..307 (note: MOM 2026-11-02 KD 11 records the audit log design as accepted). Same tag on the draft-expiry timer (REQ-BA-303) and the maps vendor (REQ-BA-311).

## (d) Items not verifiable / not closable

- AVS template `ecura-avs-template-generic.html` not received (DP 36) — REQ-BA-075, REQ-BA-170 marked Not Verifiable.
- PRD §12.2 items still open after the three calls: refill price, final condition list, flag-class mapping (DP 49), missing CIFs (DP 50), pharmacy-note content (DP 37), selector labels, rejection-thread reply (DP 20), Brief placement, bundles (DP 8), photo list; §12.3 vendor contracts, licensed states, legal entity, commercial model, timeline, attorney review — all Needs Clarification.
- `EPIC-RPT-US-005` (monthly 10 % / 20-thread auto-reply audit) is referenced in story notes but does not exist in the live dump → the 10 %/20 audit rule is Not Covered (REQ-BA-128).
- Patient-facing clonidine / PCSK9 exclusion notice (DP 28), re-authentication before prescribing, SMS cap 3/24 h, 7-year retention, "Automatically resolved" wording ban, coming-soon notify-me page, responsive/API NFRs — Not Covered.
- Acceptance criteria exist only for the Patient Portal Website Flow stories; for all other stories "no AC exists" and detail-level gaps are recorded as Partially Covered with an Update action rather than as missing-AC findings.
- Two-condition visits (DP 26), concurrent open visits, return-visit follow-up questions (DP 29), per-condition message sets — client deliverables outstanding.

## (e) Counts per coverage class

| Coverage | Rows |
|---|---|
| Fully Covered | 148 |
| Partially Covered | 81 |
| Needs Clarification | 59 |
| Not Covered | 21 |
| Not Verifiable | 2 |
| Duplicate Coverage | 0 |
| **Total** | **311** |

Rows by primary source: PRD 184 · Visit Flow 26 · New Workflow.drawio 9 · Erica Telemedicine Workflows.xlsx 8 · Call notes 49 · Questions asked 4 · Deviation sheet 31.

Validation: `node -e "JSON.parse(...)"` passes; every cited story ID exists in the live dump and none has status Removed or Covered (three Covered citations — EPIC-PAY-US-006, EPIC-WEB-US-002 — were replaced by the live story that holds the content).
