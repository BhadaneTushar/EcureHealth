# GOV — governing documents: extraction notes

Group: GOV. Output: `GOV.json` (158 rows, REQ-GOV-001 … REQ-GOV-158). Mapped against `stories-live.txt` (read in full: Overview, Provider Portal 118, Patient Portal 93, Third party Integrations 6, Discussion Points 1–61). Later decisions taken from MOM 2026-10-26, 2026-10-29 and 2026-11-02 (Feature Change Tracking, Key Decisions Recap, Open Items) and the Questions Sheet (highest precedence).

## (a) Source inventory

| File | Size | Read status |
|---|---|---|
| `project-docs/client-documents/01-governing/ecura-thinkitive-requirements-summary.md` | 424 lines / 28.6 KB (Purpose, §1–§7) | Read in full |
| `outputs/design-review/doc-text/platform-requirements-summary.txt` (PDF text, 15 pages) | 570 lines / 28.1 KB | Read in full; compared with the MD (see below) |
| `project-docs/client-documents/01-governing/requirements-from-dr-erica.md` | 8 lines, 2 rows | Read in full |
| `project-docs/client-documents/01-governing/Questions Sheet.xlsx` → `.work/doc-text/client-documents__01-governing__Questions Sheet.xlsx.txt` | 1 sheet, A1:F34, 19 non-empty rows | Read in full |
| `project-docs/client-documents/01-governing/00-START-HERE.md` | 203 lines / 14.4 KB (Orientation, §1–§5) | Read in full |
| `outputs/mom-agent/date-mom/MOM-2026-10-26 / 10-29 / 11-02` | — | Decision sections read (Feature Change Tracking, Key Decisions Recap, Open Items; 10-29 §12 and 11-02 §9 read in full for referral and red-flag decisions) |
| `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md` | — | Headings and section rules checked (Website Flow AC only) |

**MD vs PDF of the Requirements Summary:** normalised word-set diff shows no content difference. Differences are extraction artefacts only: the PDF text breaks hyphenated words across lines (`chronic-condition`, `allergy-driven`, `breastfeeding-driven`, `red-flagged`, `yellow-flagged`, `post-approval`, `decision-making`, `ecura-uti-questionnaire.html`, `ecura-avs-template-generic.html`, `"auto-approve"`) and spaces the section banners (`P U R P O S E`, `S E C T I O N`). Every bullet, table row and open question in the MD is present in the PDF and vice versa. Rows cite the MD section and the PDF page.

## (b) Prototype walk log

No prototypes were assigned to this group. The `prototype` column names the prototype a governing-document statement points to (e.g. `ecura-uti-questionnaire.html` for allergy graying) so the PROTO groups can cross-check; none were opened here.

## (c) Conflicts found (both sides recorded in `conflictsWith`)

1. **Referral is a page, not a file** (RS §2, §4: "nothing generated, stored, or emailed"; "the AVS is the only PDF") vs **Questions Sheet** Referral Flow Clarification: "downloadable as a PDF in the portal". Questions Sheet wins (written instruction). Rows REQ-GOV-036, 068, 144. DP 6, 43.
2. **Red-flag handling**: RS §2/§5 (patient told "under review"; case in queue with pre-filled rejection; physician confirms and releases; physician can override) vs Questions Sheet (referral displayed immediately after submission) and MOM 2026-11-02 KD 13 (red flag auto-declines; visit stays visible). Rows 024, 025, 027. Provider override still pending (MOM 11-02 O2). DP 4, 5, 6, 13.
3. **Referral text source**: RS §2 (Rejection Response Library message per condition and reason) vs Questions Sheet (one standardized document; wording never varies by condition; trigger never disclosed) vs RS §2/§4 "clinical reason" on the page and EPIC-REF-US-002 "the Physician's note". Rows 038, 040, 068, 136, 140. DP 57.
4. **Level of care set**: RS §2 four levels (urgent care, ED, primary care, specialist) vs Questions Sheet two (Urgent Care, Emergency) vs the Sheet's own table ("OB/GYN or appropriate in-person provider", "emergency/ophthalmology") vs MOM 2026-10-29 KD 16 (primary care default + ≥2 urgent cares near device location). Rows 037, 139, 147. DP 30, 58.
5. **Refill price**: RS §1 $49.99 refill vs EPIC-PAY-US-004 note / SRS §1.3 $39.99 for all visit types (Thinkitive-derived, no client confirmation). Row 007. DP 22, 28.
6. **No tiered / discounted pricing** (RS §1) vs two-condition reduced price (MOM 10-26 KD 22 pending) and work-note add-on discount (MOM 10-29 KD 14; price open 11-02 O6). Row 008. DP 26.
7. **Refunds**: RS §5 "for denied or referred cases" vs RS §6 / Questions Sheet §1 (never charged → nothing to refund; refunds for charged visits) vs Questions Sheet §1 Q2 (customer support; administrator approves) vs MOM 2026-11-02 KD 3–6 (portal request; provider approves; 48 h; duplicate visit / not received). Rows 094, 121, 122. DP 7, 52, 53, 54.
8. **Patient 2FA**: RS §4 "optional two-factor" vs MOM 2026-10-29 KD 26 "2FA mandatory, toggle removed" (client did not respond, O5). Row 063.
9. **Thread locking**: RS §4 "lock permanently after a response" vs 7-day messaging window with reopen (MOM 10-26 KD 19; 10-29 KD 5–6); window start point open (10-29 O2). Row 076. DP 20, 31.
10. **Bundles**: RS §7 "post-approval only, maximum one add-on, never during clinical questions" vs EPIC-MED-US-007 "during treatment selection". Row 116. DP 8.
11. **Configurable flag logic**: RS §5/§6 and 00-START-HERE §5 (configuration, never code) vs MOM 2026-10-26 KD 17 (hard-stop/red-flag logic needs a code change) vs MOM 10-29 design (configurable; O9 pending Thinkitive confirmation); sheet priority Should Have on EPIC-CFG-US-008/009/011 vs "single most important instruction". Rows 020, 090, 107. DP 23, 46.
12. **Hard stop creates no case / nothing stored** (RS §2, MOM 10-26 KD 4) vs Dr. Perez's request to see non-approved answers and answer changes (MOM 10-26 KD 26, A12 pending) and drop-off capture (10-26 O3); DOB now stored (11-02 O4). Rows 022, 023, 053. DP 25, 34.
13. **Launch state list**: RS §3 (CT, FL, GA, NC, OH, PA, IL, MI, CO, WA) vs design launch list (CA, CT, FL, IA, IL, ME, MI, NC, PA, WI; sheet K8); updated list pending (A7). Row 051. DP 27.
14. **Pharmacy note**: RS §5 "hard-coded per condition" vs RS §6 "pharmacy note text per condition" editable by Ecura. Row 097. DP 37.
15. **Decision outcomes**: RS §5 three outcomes vs sheet's fourth outcome Reject with reason (EPIC-DEC-US-011; MOM 10-26 KD 20). Row 091.
16. **Clarification**: RS §5 "structured-messaging constraints" vs custom free-text clarification questions accepted (MOM 11-02 KD 2). Row 095. DP 19.
17. **"Coming soon"**: Questions Sheet §2 Q2 (do not label) vs ecura-intake-placeholder.html (00-START-HERE) and design condition status "Coming soon". Rows 124, 150.
18. **Preserve exact wording** (00-START-HERE §5) vs stories that let the Provider edit rejection/clinical text and customizable replies (MOM 10-26 O11). Row 157.
19. **Licensure alert** (RS §5) vs licensure as a website hard stop (MOM 10-26 KD 3, DP 11) — alert now a safety net. Row 080.
20. **e-Rx vendor**: RS DrFirst/Rcopia vs Dev Spec DoseSpot vs MOM 10-29 ScriptSure (conditional). Row 096. DP 41.
21. **Work note**: standalone visit (ecura-work-note.html) vs add-on in intake (MOM 10-29 KD 14, 11-02 KD 10). Row 151.
22. **Controlled substances** (RS: none) vs Pharmacy Toolkit lorazepam / Rejection Library benzodiazepines (sheet C8). Row 004.

Questions Sheet oddities: section numbering skips "3." (sections are 1, 2, 4, 5, 6, 7); row r20 (§5 Referral page Q1) answers "(Response is below)" — the answer is the r33 note; the examples table includes "Headache, if offered", a condition not confirmed in scope.

## (d) Items that could not be verified

- REQ-GOV-067 — `ecura-avs-template-generic.html` (AVS template, variable list, Puppeteer/Letter/zero-margin parameters) has not been received (DP 36). Marked Not Verifiable.
- Final condition count (~51) and the CIF content for seven conditions (DP 50) — content gap, recorded as Partially Covered on REQ-GOV-012.
- Open questions the Requirements Summary asks of Thinkitive, with no recorded answer: schema extension-point cost (REQ-GOV-018), Physician Brief on all vs zero-flag cases (087), Brief pinned above tabs (088), bundles in launch scope (116), multi-physician routing at launch (117). All Needs Clarification.
- Acceptance criteria exist only for the Patient Portal Website Flow section; where a wording rule lives in that AC (entry question, price on first screen) the row says so rather than reporting a missing-AC finding. For every other story "no AC exists" applies.

## (e) Counts per coverage class

| Coverage | Rows |
|---|---|
| Fully Covered | 71 |
| Partially Covered | 47 |
| Not Covered | 25 (of which 6 are out-of-scope / process rows with "No action") |
| Needs Clarification | 14 |
| Not Verifiable | 1 |
| Duplicate Coverage | 0 |
| **Total** | **158** |

Rows per source: Requirements Summary 117 · Questions Sheet 28 · 00-START-HERE 11 · requirements-from-dr-erica 2.

Validation: `GOV.json` parses (`node -e "JSON.parse(...)"`); every `storyIds` entry is a live (Retained / Modified / New) story — no Removed or Covered-status IDs are cited; every Fully Covered row quotes story text; every Partially Covered row states a gap; all `requirement` texts ≤ 60 words.
