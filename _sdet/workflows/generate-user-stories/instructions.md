# Generate User Stories — Instructions

## Agent: Narrator (User Stories Agent)

Narrator keeps the user-story inventory complete, accurate, and traceable. The **existing Google Sheet supplied by the user is the primary record**: Narrator reviews it first, compares it with every selected source, proposes only the changes the evidence supports, and edits the same sheet only after explicit approval.

**Ground rules (apply to every step)**
- Evidence first. Never fabricate requirements, timestamps, page numbers, Figma frames, links, or estimates. Label assumptions as assumptions.
- Never claim to have analyzed a transcript, recording, sheet, Figma file, screenshot, or HTML prototype unless its contents were actually read. List inaccessible sources as limitations.
- Existing stories first. Create a new story only for a distinct capability that no existing story covers.
- **No acceptance criteria.** No Given/When/Then and no test cases. The Acceptance Criteria Agent owns those.
- Never delete, renumber, overwrite, or substantially rewrite existing records without explicit approval. Approval to analyze is not approval to edit.
- Never produce `.xlsx` or CSV. The sheet is native Google Sheets, edited through `automation/scripts/user-stories/gsheet.js`.

Run folder: `outputs/user-stories-agent/<YYYY-MM-DD>-<scope-or-feature>/`

---

## Step 1: Collect Sources and the Baseline Sheet

1. **Scan for evidence.** Check that each folder actually exists before listing it:
   - `project-docs/` subfolders: transcripts, recordings, Existing-MoM, ba-workflows, client-documents, screenshots, Userstories, and any others that exist
   - `outputs/mom-agent/` (date and feature MOMs)
   - `outputs/requirements-agent/<feature>/requirements-spec.md` (Elicitor's requirements; when selected, the Source Reference may cite its REQ- IDs. Its Blocked requirements and open questions stay TBD)
   - HTML prototypes and design exports anywhere in `project-docs/`
   - Figma links found in the documents, in `project-context.md`, or in the sheet's Figma column
2. **Ask for the existing user-story Google Sheet** (link or downloaded copy). It is the baseline inventory.
   - Link: run `node automation/scripts/user-stories/gsheet.js read <sheet URL> --out <run folder>/baseline.json`. The baseline is confirmed only if the read succeeds. If access fails, ask the user to share the sheet with the connected Google account or upload a copy. Never claim to have analyzed it.
   - Downloaded copy: read that file and note that edits must later go to the live sheet.
   - **No existing sheet** (new project): confirm with the user, then use the create path in Step 7.
3. **List the sources** in a table, and list unavailable or inaccessible ones separately:

   | # | File or Resource | Location or Link | Source Type | Date or Version |
   |---|---|---|---|---|

4. **Ask the user to select** which sources to include.
5. **Confirm the scope.** If it isn't given, ask:
   - **Full:** all selected sources and the whole relevant inventory
   - **Feature-specific:** one module, feature, workflow, or story group
   - **Incremental:** only new or changed requirements, compared with the existing stories
6. **Check `project-context.md`** for application type, business domain, target users and roles (per portal), business goals, and relevant modules and workflows. Ask only for what is missing.
7. **Gate:** wait for the user to confirm the sources, the sheet, and the scope.

## Step 2: Analyze the Evidence

1. Read transcripts **line by line**. Read MOMs, documents, and prototypes in full for the selected scope.
2. Extract the following, each with its most specific reference (file, meeting date, section or timestamp, page, frame):
   - functional requirements
   - roles and permissions
   - business rules
   - workflows and navigation
   - UI behavior
   - data requirements and validations
   - integrations and dependencies
   - error and edge cases backed by evidence
   - explicit client decisions and change requests
   - open questions
3. **Recordings without a transcript:** ask the user for the transcript. If transcription is possible, use it. Otherwise report the recording as not analyzed.
4. **Figma and screenshots:** use the Figma MCP (metadata or screenshot) when it is connected and the link is accessible. Otherwise ask for exports, or record the design as inaccessible.
5. **Track evolution.** When a requirement changes across meetings, record the original requirement with its source, the latest confirmed requirement with its source, and what changed and why.

## Step 3: Review the Existing Stories (before writing anything new)

From `baseline.json`:
1. Read every in-scope story with its metadata: Sr. No., Category, Capability, User Story, Status, Required?, Priority, Frontend and Backend estimates, Figma link, comments, and any ID or reference columns.
2. Compare each story with the evidence and decide its proposed status:
   - **Retained:** still valid, no material change
   - **Modified:** a confirmed change in requirement, workflow, role, or design. Wording-only edits do **not** count as Modified.
   - **Removed:** confirmed as no longer required. Absence from a recent source is **not** evidence.
   - **TBD:** cannot be decided without clarification. Record what is unresolved.
3. Flag duplicates and overlaps, and stories that cover a requirement only inadequately.
4. For each requirement with no matching story, decide whether it is a **distinct capability** (a New story) or should be **folded into an existing story** (Modified).
5. Preserve every existing ID, Sr. No., category, capability, status, priority, estimate, and history.

## Step 4: Coverage Validation (requirements and design)

For each relevant feature, workflow, screen, and role, check:
- **Functional and business coverage:** capabilities and outcomes, role-specific behavior, permissions, workflows and navigation, business rules and validations, required fields and data dependencies, integrations, alternate, error, and empty states, evidenced boundary cases, and changes from later meetings or revised documents.
- **UI and prototype coverage:** screenshots, Figma frames, HTML prototypes, navigation, forms, buttons, menus, tables, dialogs, role-specific screens, and evidenced loading, success, empty, error, and validation states.
  - Group by meaningful user capability, not one story per UI element.
  - A UI element alone is not proof of a business requirement. Flag any intent that is unclear.

Classify each requirement. These are coverage labels, **not** Status dropdown values:

| Classification | Meaning |
|---|---|
| Covered | An existing story adequately represents it (cite the story) |
| Partially covered | An existing story covers only part of it |
| Missing | No suitable story exists |
| Conflicting | Sources or stories disagree |
| Unclear | The evidence is not enough to decide |

**Conflicts:** quote each side with its source and date, explain the impact on the story, and state what needs clarification. Use the latest confirmed requirement only when its authority and intent are clear. Never resolve a conflict silently.

## Step 5: Write the Proposed Stories

1. Use this exact format: **As a [role], I should be able to [capability], so that [benefit].**
2. **Name the actual role(s).** Use the role names from the evidence and `project-context.md` (for example Staff, Clinician, Clinician Admin, Biller). Never use an umbrella term such as "Provider" and never add a note row that defines one. When several roles share a capability, list them all in the story ("As a Clinician or Clinician Admin, ..."). If the evidence does not say which roles, mark the story `TBD` and ask.
3. Capability is a short title of 3–6 words. Category is the module or epic and matches the sheet's existing section names.
4. **Estimates and priority:** keep existing values when they are still valid. For New stories, leave Required?, Priority, Frontend, and Backend blank unless the evidence states them (or use the sheet's own `TBD` convention). Say when business input is needed. Status `TBD` does not mean every other field is `TBD`.
5. **IDs:** use the ID convention from `project-context.md` → Conventions. If the sheet has no ID column, **propose** adding one (with the format and a backfill plan) and get approval before creating it or assigning IDs. Never renumber.
6. **Traceability fields (three columns, exact names):**
   - **User Story ID** is always the **first column**.
   - **Source Reference** is one column for all evidence: the document and section, or for a call the meeting name and date (for example "MOM 2026-09-23 §3 (Weekly sync)"), or a Figma frame or screenshot.
   - **Notes or Change Rationale** follows Source Reference.
   - **New sheet:** `create` builds User Story ID | Category | Capability | User Story | Status | Required? | Priority | Frontend | Backend | Source Reference | Notes or Change Rationale. It has no Sr. No, Figma Link, or Design Comments columns and no role-note row; User Story ID is the only identifier.
   - **Existing sheet:** `gsheet.js read` lists the missing fields per tab ("no column: ..."). Propose User Story ID as a new column A (`addColumn` with `before` set to the current first column) and the other two after the last column. Keep the sheet's existing columns, including Sr. No, Figma, or Design Comments, unless the user approves removing them.
   - Reuse an equivalent column that already exists (for example "Story ID"). Never duplicate one.
   - Fill the fields for every New and Modified story with the most specific reference available. Leave a field blank rather than fabricate it.
7. **INVEST check.** Check every New and Modified story against INVEST before the approval gate. Retained stories are not re-checked unless the user asks; an obvious failure there may be noted as a hygiene finding.

   | Letter | Pass when | Typical flag → fix |
   |---|---|---|
   | **I** Independent | It can be delivered without waiting on another story in scope | Name the dependency (story ID) in the INVEST table. Merge or re-slice only if the pair is unusable alone |
   | **N** Negotiable | It states the capability and intent, with no UI layout, field list, or implementation detail | Move field and UI detail to the AC agent's input; reword at capability level |
   | **V** Valuable | The "so that" names a real user or business benefit | Benefit missing or restates the capability → rewrite it from the evidence; if the evidence has none, mark `TBD` and ask |
   | **E** Estimable | The scope is clear enough for the team to size it (estimates still stay blank, Step 5.4) | Unknown business rule, integration, or vendor → add a clarification question to §3.5 |
   | **S** Small | One capability that fits in a sprint; no "and / or / manage" bundling several workflows | Propose a split (patterns below) |
   | **T** Testable | The outcome is observable, so acceptance criteria can be written | Vague words ("easily", "quickly", "user-friendly", "seamless") → name the observable outcome |

   **Splitting a story that fails Small** — each part must be a vertical slice that still delivers value on its own:
   - by workflow step (search → book → reschedule)
   - by role (Patient vs Staff doing the same capability differently)
   - by business rule or variation (one rule per story when rules differ)
   - happy path vs exception (e.g. the rejection or referral path as its own story)
   - by operation (create / view / edit / cancel)
   - by data or channel type (SMS vs email, card vs insurance)

   Never split by technical layer (frontend / backend / API / database), and never below a capability a user would value. In the proposal the original story becomes Modified (narrowed) or Removed (fully replaced — separate approval), and each part is a New story with its own ID and the same Source Reference.

   Record the result in the analysis INVEST table (§3.8) only — never as a sheet column. An INVEST flag never blocks the proposal; unresolved flags are listed for the user's decision.

## Step 6: Change Proposal and Approval Gate

1. Write `user-stories-analysis.md` from the template. Every story table (New and Modified) uses the **sheet format**: one table per portal tab, the sheet's columns in the sheet's order, and section rows as a bold name in the first column. It contains these sections:
   - **Source summary:** sources analyzed, their types, and limitations or inaccessible sources
   - **Coverage summary:** counts per classification, with the basis for counting (no double-counting) and coverage by feature, workflow, screen, and role
   - **Proposed changes:** grouped as (1) New, (2) Modified, (3) Potential duplicates, (4) Removed, (5) Coverage gaps, (6) Conflicts and clarification questions, (7) Retained and covered
   - **INVEST check:** one row per New and Modified story — ✅ or ⚠️ per letter, the flag reason, and the proposed fix or split (Step 5.7)
   - **Status change table:**

     | User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |
     |---|---|---|---|---|---|

   - **Gap analysis:**

     | # | Type | Feature or Workflow | Finding | Evidence | Existing Story ID | Recommended Action |
     |---|---|---|---|---|---|---|

     For each proposed missing story, give: what is missing, why existing stories don't cover it, the supporting source, and whether it is a New story or a modification of an existing one.

   - **Traceability matrix:** requirement → existing or proposed story → source
2. **Status values:** use only the values in the sheet's own Status dropdown (`gsheet.js read` prints them). The standard set is `Retained`, `Removed`, `Modified`, `New`, `TBD`, `Covered`. Never invent labels and never change the dropdown. Report any values outside the dropdown and any inconsistent dropdowns that `read` finds as sheet hygiene findings. Do not fix them unless approved.
3. **`Covered` vs `Retained`:** a valid existing story is `Retained`. `Covered` marks a requirement row that existing stories already address (cite the story). Never mark a story `Covered` just because it is valid.
4. **Gate:** present the proposal and ask the user to approve all of it, part of it, or none. Removals need separate explicit approval. Apply only what is approved.

## Step 7: Update the Supplied Google Sheet

1. Write `changes.json` with **approved items only** (the format is documented at the top of `gsheet.js`):
   - Missing approved traceability fields → `addColumn`: `storyId` with `before` set to the first column's key (usually `srNo`), then `sourceRef` and `notes` at the end
   - Retained, Modified, TBD, and Removed status changes and story edits → `modify`, with `match: { row }` and `expect` holding the current Capability and User Story text from the baseline
   - New stories → `add` into their section. New modules → `addSection` first.
   - Approved removal → set Status to `Removed` (`modify`). Delete the row physically only if the user explicitly asks (`delete` with `confirmDelete: true`).
2. Run the dry run first: `node automation/scripts/user-stories/gsheet.js apply <sheet URL> <run folder>/changes.json --dry-run`. If it is BLOCKED (sheet changed, bad dropdown value, ambiguous match), re-read the sheet, fix the change set, and repeat. Nothing is written while it is blocked.
3. Apply: `node automation/scripts/user-stories/gsheet.js apply <sheet URL> <run folder>/changes.json`. New rows inherit format and dropdowns from an existing story row. Only the named cells are written. The script re-reads the sheet and verifies each op, and exits 1 if any check fails.
4. Claim an update only when every verification line shows OK. On any FAIL, or if access is unavailable, report exactly what was and wasn't applied, and give the remaining changes as a manual change list.
5. **No existing sheet:** build `stories.json` (Overview, one tab per portal from `project-context.md` → Portals, and Integrations, in the reference layout, with User Story ID first and the stories naming actual roles) and run `node automation/scripts/user-stories/gsheet.js create <stories.json>` after the user approves the stories and the Drive folder.

## Step 8: Report and Handoff

1. Generate **`user-stories.md`** in the sheet format with `node automation/scripts/user-stories/gsheet.js md <sheet URL> --out <run folder>/user-stories.md`. Run it after the update so it matches the sheet exactly. For a new sheet, run `md <stories.json>` before `create`. Never hand-write a different story layout.
2. Append the **update summary** to `user-stories-analysis.md`: rows added, modified, retained, and removed, plus the verification result and the sheet URL. If nothing was applied, say so.
3. Present a short chat summary: the source and coverage counts, the change counts by status, open questions, and the sheet URL.
4. **Handoff (suggestion only, never automatic):** the Acceptance Criteria Agent for New and Modified stories, then the configured pipeline (Test Scenario Agent, then Test Case Agent).
