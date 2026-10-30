# All-documents design review — reviewer brief

Goal: verify the live Ecura Health design (https://erica-khaki.vercel.app, updated build captured 29-Oct-2026) against **your assigned client/project documents**. Report every discrepancy, missing element, inconsistency and needed clarification, with traceable evidence. Do not invent requirements; do not flag personal design preferences.

All paths are relative to `C:\Users\TTPL-LNVE16-0430\Desktop\Projects\EcuraHealth\`.

## Design evidence (already captured — use these first)

| What | Where |
|---|---|
| Visible text + screenshot of every route (website, condition pages, visit intake first screen, patient portal, physician portal, admin, sign-in) | `outputs/design-review/capture/*.txt` / `*.png` (index: `capture/_index.tsv`) |
| Condition pages with collapsed sections expanded | `outputs/design-review/capture-conditions/` |
| Admin tabs (Conditions, Questionnaires, Eligibility, Review hours, Content libraries, Team & access), physician profile, extra portal/sign-in states, more physician cases | `outputs/design-review/capture-extra/` |
| Physician case review tabs + reject/approve dialogs (v2) | `outputs/design-review/capture-v2-physician/` |
| UTI intake walk-through step by step, AVS, more cases | `outputs/design-review/capture-uti/` |
| Condition catalogue data (names, intros, meds, photo flags, eligibility, prices, status) | `outputs/design-review/app-catalog.json` |
| Questionnaire definitions incl. triage actions (UTI, HTN refill, Work Note bespoke; all others use a generic "Standard skeleton") | `outputs/design-review/app-questionnaires.txt` |
| Full JS bundle (seed data, rejection messages, message templates, UI strings) — grep it for exact strings | `outputs/design-review/bundle2/*.js` |

You may drive the live site for states the captures don't show, with a Node Playwright script: put it in `outputs/design-review/probes/<your-part>/`, run with `NODE_PATH=C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth/automation/node_modules node <script>`. **Read-only:** never click a final Submit / Pay / Send / Confirm rejection / Override / Approve / Save action. Synthetic data only (e.g. "Maria Delgado", maria.delgado@example.com, (203) 555-0164, Connecticut). Demo mode exists (e.g. `?demo=patient`).

## Source precedence (00-START-HERE §2) and later decisions

Dr. Perez written instruction > Requirements Summary > EMR Dev Spec > CIF Library (wins on clinical) > Messaging System Reference > HTML prototypes. The Thinkitive PRD and Visit Flow are BA documents derived from these. **Later verbal client decisions** are in `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md` (KD 1–27, open items O1–O11) and `MOM-2026-10-24-kick-off-call.md`. If the design follows a later decision that contradicts a document, mark it **Needs Clarification** (cite both), not Fail. `project-docs/client-documents/digests/00-index.md` lists known document conflicts — use it, cite it, don't re-litigate it.

**Not to re-report:** the CIF Library comparison is done (`outputs/design-review/findings-*.md`). Don't repeat CIF-based findings; you may cite them (e.g. "see CIF-GLB-002") where your document says the same thing.

Digests in `project-docs/client-documents/digests/` are navigation aids; **quote from the source text** (`outputs/design-review/doc-text/*.txt`, `project-docs/.../*.md`, `prd-text.txt`, prototypes `.html`) and give a section/heading/page.

## What to check (where your document specifies it)

Page titles, headings, labels, text, spelling, terminology · buttons, actions, tooltips, placeholders, helper text · fields, field types, mandatory indicators, validation messages, defaults · dropdown/radio/checkbox options, tabs, menus, modals, confirmations · layout, colours, icons, placement (only where the document specifies) · date/time/number/price formats and their consistency · navigation, empty/error/success states · role-specific screens, permissions, visibility · missing functionality the document requires · features present in the design that the document excludes.

## Rules

- Status: **Fail** (document clearly requires X; design clearly differs or lacks it) · **Needs Clarification** (document ambiguous/contradictory, superseded by a later decision, or the design screen is a prototype stand-in) · **Not Verified** (screen not reachable / needs a backend action you mustn't trigger — say why) · **Pass** (one summary row per screen/module listing what matched).
- Severity: **Critical** (patient safety, clinical eligibility, compliance/HIPAA, payment correctness) · **High** (required feature/screen missing or wrong behaviour) · **Medium** (wrong/missing text, label, state, flow detail) · **Low** (spelling, cosmetic, naming).
- Design is a **front-end prototype**: backend-only requirements (encryption at rest, BAAs, hosting) are **out of scope** — list them once under limitations, not as findings. Only flag what a design should show (e.g. an MFA screen, a consent checkbox, a status label).
- Keep rows tight: quotes ≤ ~30 words, trimmed with "…".

## Output (you cannot write report files — return text)

Return, as your final message:
1. A one-paragraph summary + counts by status and severity + your top 5.
2. One markdown table, sorted by module then severity, IDs `<PART>-NNN`:

| ID | Module / Screen | Requirement (quote + doc + section/page) | Design actual (quote + evidence file or URL) | Discrepancy | Severity | Status | Recommendation / clarification |

3. "Not verified / limitations" bullets, and "Documents/sections reviewed" bullets (so coverage is auditable).

Cap at ~70 rows; merge repeated instances of one defect into one row listing all occurrences.
