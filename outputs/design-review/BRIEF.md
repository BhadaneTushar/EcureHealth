# CIF Library vs live design — reviewer brief

Goal: compare the live Ecura Health design (https://erica-khaki.vercel.app) against the client's **CIF Library** (`project-docs/client-documents/02-specifications/Updated CIF_Library.docx.pdf`, 349 pp). Report every discrepancy, with a page reference for each. Do not invent requirements.

## Sources (all under `outputs/design-review/` unless noted)

| What | File |
|---|---|
| CIF text, page-delimited (`=== PAGE n ===`), the primary source | `cif-pages.txt` |
| CIF digest with page ranges per condition. A **navigation aid only**: verify every quote in `cif-pages.txt`. Its "Reviewer notes" and "Legend (p3)" sections explain the colour coding (red font = Hard Stop; red highlight = Red Flag; yellow highlight = Yellow Flag). Plain-text extraction loses colour, so when classification depends on colour, cite the digest's reading and mark it "colour per digest" | `project-docs/client-documents/digests/cif-library.md` |
| App condition catalogue, exactly as shipped in the JS bundle: name, tag, summary, details (intro text), medications (name/form/strength), photoRequired, eligibility, status, visitType | `app-catalog.json` |
| App questionnaire definitions (UTI, HTN refill, Work Note bespoke; every other condition uses the generic `b()` skeleton) | `app-questionnaires.txt` |
| Rendered condition detail pages (collapsed sections expanded): visible text, including "Who it's for", "What you'll need", "Medications your physician can prescribe", "When to get in-person care" | `capture-conditions/conditions_<id>.txt` |
| Other rendered pages (visit intake first screen, portal, physician) + screenshots | `capture/*.txt`, `capture/*.png` |

Shared, already-known facts. Do **not** re-report these per condition; the lead reports them once:
- Every condition except UTI, HTN refill and Work Note runs the generic "Standard skeleton (prototype)" intake: state, age 18+, sex, "Do your symptoms match…" (yes / unsure → yellow), allergies, current meds, pregnancy step, treatment preference, photos (if photoRequired), consents. Its medication rows say "Standard dose" / "Physician-curated option for this condition." So no CIF questions, hard stops or flags are implemented for those conditions.
- Sex-gate hard stops exist only for uti, bv, yeast (female) and ed (male).
- Global state block: AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV; per-condition: ed → SC.

## What to check per condition

1. **Name / title**: app `name`/`title`/`tag` vs the CIF condition heading and index name (p2).
2. **Introduction**: app `summary` + `details` vs the CIF Introduction text, word-for-word where the app clearly copies it. Flag changed wording, dropped sentences and clinical-meaning changes. Ignore pure marketing lines the CIF doesn't address (e.g. "{price}, charged only if approved"). Note them only if they contradict the CIF.
3. **Medications**: app medication list (catalogue + rendered page, incl. add-ons) vs the CIF Medication Information / medication list. Check missing, extra and misspelled drugs, brand/generic mismatch, strength/form if shown. CIF-ordered "first-line" vs app order only if the CIF states an order.
4. **Eligibility shown on the page** ("Who it's for": age, sex, state) vs CIF eligibility rules: age limits other than 18, sex restrictions, state exclusions written in the CIF (e.g. "not currently available in Alaska" or a condition-specific state), pregnancy rules.
5. **Photo requirement**: app `photoRequired` vs whether the CIF questionnaire asks for photos.
6. **"When to get in-person care" / seek-care text** vs CIF seek-care / red-flag guidance, where both exist.
7. **Missing CIF-driven intake content**: for this condition, list (concisely) the CIF **patient-facing Hard Stops** and the count of CIF questions that the generic skeleton doesn't implement. One finding row per condition, page-referenced. Don't list every question.
8. Spelling and grammar errors in app text for this condition, and inconsistent terminology vs the CIF (preserve clinical terms exactly).

If the CIF itself is internally inconsistent (e.g. index name ≠ section heading, an empty section, a med listed in one place but not another), raise it as **Needs Clarification** and quote both places.

## Rules

- Every finding must quote the CIF text with its page (`CIF p.NNN`) and the app text/data with its source (`app-catalog.json:<id>.medications`, `capture-conditions/conditions_<id>.txt`, etc.).
- Status values: **Fail** (CIF clearly says X, app clearly shows not-X) · **Needs Clarification** (CIF ambiguous/contradictory, or later client decisions may supersede) · **Not Verified** (couldn't check, with the reason) · **Pass** (one summary row per condition listing what matched).
- Severity: **Critical** (patient safety or clinical eligibility: a missing hard stop, wrong sex/age gate, a contraindicated or wrong drug) · **High** (wrong or missing medication, wrong clinical text) · **Medium** (intro text deviates, photo requirement mismatch) · **Low** (spelling, naming, cosmetic).
- Known later client decision (26-Oct-2026 call, verbal): Dr. Perez said in-portal clinical stops should become red flags (patient finishes, then referral); only state/age/sex are hard stops on the website. So where the CIF says Hard Stop and the app uses a red flag, mark it **Needs Clarification** (not Fail) and say so.
- Use synthetic data only. Don't contact any external service except fetching the public design URL if you need it. Read files by line range; `cif-pages.txt` is 26k lines, so grep for `=== PAGE NNN ===` and read only your pages.

## Output

Write `outputs/design-review/findings-<your-part>.md`. One markdown table, sorted by condition, then severity:

| ID | Module / Screen | Condition | Check | CIF requirement (quote + page) | App actual (quote + source) | Discrepancy | Severity | Status | Recommendation / clarification needed |

IDs: `CIF-<PART>-NNN`. After the table: a short "Not verified / limitations" list. Then return a ≤15-line summary: counts by status and severity, plus the 5 most serious findings.
