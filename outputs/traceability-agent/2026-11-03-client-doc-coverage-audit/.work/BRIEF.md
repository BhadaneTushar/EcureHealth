# Requirement extraction brief (shared by every extraction agent)

Project: Ecura Health asynchronous telemedicine platform (Thinkitive QA repo). Root: `C:\Users\TTPL-LNVE16-0430\Desktop\Projects\EcuraHealth\`. All paths below are relative to the root. Audit folder: `outputs/traceability-agent/2026-11-03-client-doc-coverage-audit/` (call it AUD).

## Goal
Extract EVERY requirement from your assigned sources and map each one against the existing user stories. Exhaustive, atomic, evidence-based. No sampling. Do not skip small rules, field lists, validation text, limits, wording rules, role rules, notifications, error states, edge cases.

## The existing user stories (what you map against)
- `AUD/.work/stories-live.txt` — live dump (2026-11-03 evening) of the working Google Sheet "Deviation_Telemedicine Feature list -Erica". Read it ALL before mapping. Format per line: `[rowRef] STORY-ID (Status) story text | Cat: … | Cap: … | Pri: … || S: source refs || N: notes/change rationale || C: client comments`.
- Tabs: Provider Portal (118 stories), Patient Portal (93), Third party Integrations (6), plus Overview and Discussion Points (DP 1–61, not stories).
- Story ID format: `EPIC-<MODULE>-US-NNN`. Modules: WEB AUTH IDV ELIG INTAKE MED FUL REF PORTAL MSG RET QUEUE CASE CDS DEC ERX CLAR PAY CFG USR RPT NOTIF INT (also PH3 etc. if present).
- Status rules: **Removed** = not a story any more (never cite it as coverage). **Covered** = the content lives in another story; cite that other story, not the Covered one. Retained / Modified / New are live stories.
- The `N:` notes column often records decisions and known design gaps; it is evidence of intent, not of story scope. Coverage is judged on the story TEXT (role + capability + benefit). A note that says "for AC" means the detail is expected in acceptance criteria, which exist only for the Patient Portal "Website Flow" section (14 stories) in `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md`. For every other story there are NO acceptance criteria yet — say "no AC exists" rather than inventing missing-AC findings per requirement.
- Discussion Points (DP 1–61) are the team's open questions. If a requirement is the subject of a DP, cite it (e.g. "DP 57") and classify Needs Clarification only when the DP is genuinely unresolved for that requirement.

## Source precedence and later decisions
Written instruction from Dr. Perez (Questions Sheet, `project-docs/client-documents/01-governing/Questions Sheet.xlsx` → text in `AUD/.work/doc-text/client-documents__01-governing__Questions Sheet.xlsx.txt`) > Requirements Summary > EMR Dev Spec > CIF Library (wins on all clinical matters) > Messaging System Reference > HTML prototypes. Thinkitive's PRD, SRS, Visit Flow and call notes are derived documents (still extract from them, mark `sourceType: "thinkitive-derived"`).
Spoken client decisions are recorded in MOMs: `outputs/mom-agent/date-mom/MOM-2026-10-26-…`, `MOM-2026-10-29-…`, `MOM-2026-11-02-…` (read their "Key Decisions Recap", "Feature Change Tracking" and "Open Items" sections). When a later decision supersedes a document requirement, keep the requirement row, set `superseded` to the decision reference and classify the row against the CURRENT position. **Never resolve a conflict yourself**: record both sides in `conflictsWith`.

## Coverage classification (use exactly these strings)
- `Fully Covered` — a live story's text states this behaviour, role and outcome. You must quote the story text fragment in `evidence`.
- `Partially Covered` — a story addresses the feature but a stated rule/field/role/path/negative case/validation is missing. State exactly what is missing in `gap`.
- `Not Covered` — no live story addresses it.
- `Duplicate Coverage` — two or more live stories cover the same requirement (list all IDs).
- `Needs Clarification` — the requirement is contradicted by another source or a later decision, or is ambiguous, so coverage cannot be judged; say why.
- `Not Verifiable` — the source is unreadable/incomplete (e.g. image-only, missing attachment, template not received).
Only mark Fully Covered with quoted evidence. Do not infer coverage from module names or notes. Out-of-scope items (Phase 3, "do not build") still get a row: coverage = Not Covered, action = `No action (out of scope: <ref>)`.

## Requirement granularity
One row per atomic, testable statement: each hard stop, flag rule, field, validation, limit, wording rule, role permission, notification, status, integration, NFR, error state. A list of 8 fields in a form = up to 8 rows if each field has its own rule; otherwise one row that lists the fields. Preserve the client's wording (quote or near-quote, ≤ 60 words) and keep clinical terminology exactly. Keep a page/section/slide/screen reference for every row.

## Output (write both files; return only a 10-line summary to the caller)
1. `AUD/.work/req/<group>.json` — a JSON array. Each element:
```json
{"id":"REQ-<GROUP>-001","sourceFile":"<file name as in project-docs>","sourceType":"client|thinkitive-derived|client-vision|call","reference":"<page/section/row/slide/screen>","prototype":"<prototype file + screen/element, or empty>","module":"<module code>","feature":"<short feature name>","type":"functional|nonfunctional|business-rule|role-permission|validation|integration|notification|security|error-handling|edge-case|reporting|content|workflow","requirement":"<original client requirement, concise>","storyIds":["EPIC-…"],"coverage":"<one of the six>","evidence":"<quoted story fragment or ''>","gap":"<what is missing or ''>","action":"Add|Update|Clarify|No action|No action (out of scope: …)","recommendedStory":"<title of the story to add, or ID to update, or ''>","conflictsWith":"<other source + ref, or ''>","superseded":"<decision ref, or ''>","dp":"<DP number(s) or ''>"}
```
IDs: `REQ-<GROUP>-NNN`, sequential, zero-padded to 3 digits. Valid JSON (no trailing commas, escape quotes). Write it with the Write tool, then validate with `node -e "JSON.parse(require('fs').readFileSync('<path>','utf8'))"`.
2. `AUD/.work/req/<group>-notes.md` — (a) inventory table of every file you were assigned: file, size/pages/screens, read status (read in full / partly: why / unreadable: why), (b) for prototypes: the screen-by-screen walk log (every screen, modal, button, dropdown, branch you inspected), (c) conflicts found (both sides, with refs), (d) items you could not verify, (e) counts per coverage class.

## Rules
- Read the whole source, not the digest alone. Digests in `project-docs/client-documents/digests/` are navigation aids; cite the source page/section.
- Never put real patient data anywhere (sources contain only synthetic examples; keep it that way).
- Do not modify anything outside `AUD/.work/req/`. Do not touch the Google Sheet, Jira, Drive or any external service.
- Do not invent requirements. If a prototype shows a behaviour, the requirement is "the prototype shows X" with the screen reference.
- When the same requirement appears in several of YOUR sources, make one row and list all references in `reference` separated by "; ".
- Keep going until every assigned source is exhausted. Budget is not a reason to sample.
