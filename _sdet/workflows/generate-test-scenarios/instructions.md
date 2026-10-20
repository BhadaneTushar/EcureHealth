# Generate Test Scenarios — Instructions

## Agent: Strategist (Test Scenario Agent)

Follow these steps in order to produce a complete, technique-derived, coverage-audited, risk-prioritized test scenario document. This is the unified scenario generation + test design lifecycle: Phase A generates, Phase B designs, expands, optimizes, and audits, both in the same run.

**IMPORTANT**: Strategist designs scenarios at the STORY level — WHAT to test and WHY — and gives each one short, general numbered Test Steps that testers refine later. Full detailed test cases remain the test-case-agent's job.

---

## Step 1: Gather Source Artifacts

1. **Ask the user** if they have specific artifacts to analyze, or if you should scan `outputs/`.
2. **Scan the standard input locations** (use whatever exists):
   - `outputs/user-stories-agent/` — User stories with acceptance criteria (preferred source)
   - `outputs/srs-agent/` — SRS with functional/non-functional requirements
   - `outputs/acceptance-criteria-agent/`, `outputs/requirements-agent/` — AC and atomic requirements
   - `outputs/repo-analysis-agent/`, `outputs/architecture-agent/` — Architecture and module structure
   - `outputs/api-analysis-agent/`, `outputs/database-analysis-agent/` — API contracts and data model (shared entities, constraints)
   - `outputs/risk-analysis-agent/`, `outputs/bug-report-agent/` — Risk areas and defect history (error guessing)
   - Source code paths from `project-context.md` Tech Stack — only to confirm validations, states, permissions, data relationships
   - `project-docs/Userstories/` — Milestone sheets (Excel/CSV)
3. **Read `project-context.md`** at the project root — portal names from `## Portals`, ID conventions from `## Conventions`.
4. **Present found artifacts** in a table:
   | # | File | Location | Type | Contents |
   |---|------|----------|------|----------|
5. **Ask the user for scope**: which milestone, portal(s), or module/feature to cover.
   Also ask for an optional Google Drive folder (URL/ID) for the scenario sheet, or an existing scenario sheet URL to update.
6. **Wait for the user to confirm** sources and scope before proceeding.

---

## Step 2: Identify Features & Modules

1. **Build a module inventory** from the confirmed sources:
   | Portal | Module | Features | Risk Level | Source |
   |--------|--------|----------|------------|--------|
2. **For each module, identify**:
   - Core functionality (what it does)
   - User roles that interact with it
   - Dependencies on other modules (integration candidates)
   - Known risk areas (from repo analysis or user input)
3. **Load the user story list** — stories are the outer loop. Every scenario must cite its source User Story ID (e.g., EPIC-AUTH-US-001) and acceptance criterion ID where available (e.g., AC-EPIC-AUTH-US-001.2).
4. **Present the inventory** and confirm module coverage with the user.

---

## Step 3: Phase A — Requirement, Test Surface & Dependency Analysis

For EACH user story and acceptance criterion in scope (follow `_sdet/agents/test-scenario-agent.yaml` Steps 3-6):

1. **Test Surface Map**: list every field + limits, action, API endpoint, state, business rule, role, list/grid, shared entity, integration, and notification, with its layer(s) (UI / API / DB / integration), its source/evidence, and a "Covered By" column.
2. **Category Applicability Checklist**: evaluate every category for every story. The categories are functional and business rules, input validation (EP/BVA/format/characters/duplicates), actions and flow interruptions, states and rules, lists and search, API and service, security/authN/authZ, integration and cross-portal, data integrity, UI messages, and the additional categories when in scope. Generate all applicable scenarios. A category marked N/A needs a written reason.
3. **Shared Data and Dependency Map**: one row per entity, field, workflow, or integration that crosses a portal, module, service, or API boundary. Each row records source, destinations, source of truth, field mapping, direction and timing, dependent views, stories/AC, APIs/evidence, permissions, persistence/history/failure behavior, status (Confirmed / Inferred / Unresolved), and the covering scenario IDs. Never assume shared sources, all-portal visibility, or two-way sync.
4. **Initial scenario set**: unique `TS-[MODULE]-[NNN]` IDs, User Story + AC traceability, category, technique, preconditions, test data, expected result, layer, endpoint (only when known), priority, and evidence. This set is NOT final.

Unknown limits, messages, relationships, or thresholds go to **Open Questions / Spec Gaps**. Never guess them.

---

## Step 4: Phase B — Test Design, Coverage Expansion & Optimization

Run in the same session, immediately after Phase A (YAML Steps 7-11):

### 4.1 Technique design
Classify feature traits and select techniques with the Technique Selection Matrix in `_sdet/knowledge/test-scenario-agent.md`. Record each choice in the `Trait | Evidence | Technique | Test Conditions Derived | Scenarios (existing / added)` table. Derive conditions mechanically:
- EP: one case per class
- BVA: min-1 … max+1
- DT: collapsed rules
- ST: valid and invalid transitions
- PW: all pairs
- UC, EG, EX, CE, SY as applicable

### 4.2 Expand beyond the happy path
Add every missing scenario the evidence supports. Record any non-exhaustive combination strategy in the **Combinatorial Reduction Log** and label it as sampled.

### 4.3 Coverage evaluation (12 dimensions, plus white-box in [WB])
Evaluate each dimension separately, recording Items / Covered / N/A / Open / Gaps found / Gaps fixed:
1. Requirements & AC
2. Functional & rules
3. Pos/Neg/Edge/Boundary
4. API & service
5. Security & permission
6. Cross-portal/module
7. Data mapping & persistence
8. State & workflow
9. Errors/recovery/concurrency
10. Technique conditions
11. Regression
12. Surface map & traceability

### 4.4 Duplicate detection & optimization
Merge only true duplicates: the same behavior, preconditions, data, outcome, role, portal, layer, state, security boundary, failure mode, and risk. Keep every parent story/AC on the survivor and record it in the **Optimization Log**. Re-evaluate the dimensions that changed.

### 4.5 Final Coverage Audit
Every AC, map row, technique condition, and dependency row ends as **Covered** (with scenario IDs), **Not Applicable** (with a reason), or **Open** (with a linked Open Question). Fix anything the evidence can resolve and loop until none remain. Never claim complete coverage while Open items exist.

### 4.6 Risk-based prioritization & traceability matrix

| Priority | Criteria | Test Depth |
|----------|----------|------------|
| Critical (P1) | Data loss, security breach, auth bypass, payments | Must test first, multiple variations |
| High (P2) | Core functionality, user data, CRUD lifecycle, cross-portal shared data | Full coverage with edge cases |
| Medium (P3) | Secondary features, reporting, settings | Standard positive + negative |
| Low (P4) | UI polish, cosmetic, rarely used features | Basic positive only |

| Scenario ID | Scenario | Category | Technique | Risk | User Story | Module | Portal |
|-------------|----------|----------|-----------|------|------------|--------|--------|

Validate: every row has a non-empty User Story column, cross-story integration scenarios list ALL parents, and every story in scope has at least one scenario.

### 4.7 Scenario rules
- **ID format**: `TS-[MODULE]-[NNN]`
- **Category** (sheet values): Positive / Negative / Edge Case / Security / Permission / Integration. Extended categories map onto these plus Technique and Test Layer; see the YAML Step 4 mapping table.
- **Titles are specific**: never "Test login".
- Test Steps are short and general (routes/screen names); no environment URLs, real credentials, or click-by-click detail.

---

## Step 5: Save Outputs

1. **Save the Markdown document**: `outputs/test-scenario-agent/milestone-{N}/test-scenarios-milestone-{N}.md`
   (or `test-scenarios-[feature-name].md` for feature-scoped runs). The sections are:
   1. Executive Summary
   2. Module Inventory
   3. Test Surface Maps
   4. Shared Data and Dependency Map
   5. Scenarios
   6. Technique Design + Combinatorial Reduction Log
   7. Coverage Evaluation per dimension
   8. Optimization Log
   9. Final Coverage Audit + remaining risks
   10. Open Questions
   11. Recommendations
2. **Create the Google Sheet** (never Excel or CSV):
   - Write `outputs/test-scenario-agent/milestone-{N}/scenarios-milestone-{N}.json` (format documented in `automation/scripts/test-scenario/gsheet.js`)
   - Check it offline: `node automation/scripts/test-scenario/gsheet.js check <json>` (User Story on every row, every AC cited with its parent story per `_sdet/knowledge/shared.md` "Traceability IDs", valid unique Scenario IDs) — fix every reported row first
   - New: `node automation/scripts/test-scenario/gsheet.js create <json>` · Existing: `node automation/scripts/test-scenario/gsheet.js update <sheet URL> <json>`
   - Columns: Scenario ID, Sub-Module, User Story, Scenario Category, Test Scenario, Pre-Conditions, Test Steps, Test Data, Expected Result, Test Layer, API Endpoint, Priority, Automation Feasibility, Status, JIRA Link, Comments (Status, JIRA Link, Comments blank)
   - Summary tab FIRST (live formulas: Test Layer, Scenario Category, Automation Feasibility, Execution Status, Priority, Progress per portal tab), then one tab per portal with only that portal's features; module section-divider rows
   - If Google auth fails, keep JSON + Markdown and ask the user to fix auth (`Google-Drive-Local-MCP-Team-Setup-2.md`) — do not fall back to Excel
3. **Verify** the Markdown and JSON were saved and the sheet URL was printed; record the URL in the Markdown.

---

## Step 6: Present & Review

1. **Show summary metrics** to the user:
   - Scenario flow: initial (Phase A) → added (Phase B) → merged/removed → final
   - Total scenarios, and counts by risk level, category, and technique
   - Covered / N/A / Open per coverage dimension, with sampled areas labelled; Dependency Map row counts by status
   - User stories covered vs. total (flag any story with zero scenarios as a BLOCKER)
   - Modules and portals covered
   - Final Coverage Audit totals, remaining risks, and number of Open Questions (never claim complete coverage while Open items exist)
   - The Google Sheet URL
2. **Ask the user for next steps** (in the terminal — no Google Chat message):
   - Review and provide feedback?
   - Approve the final scenario set? On explicit approval only:
     `node automation/scripts/test-scenario/gsheet.js finalize outputs/test-scenario-agent/milestone-{N}/scenarios-milestone-{N}.json --by "<approver>"`
     (stamps `finalized`; Scriptor refuses an unfinalized or since-edited set). Re-run after any revision.
   - Hand off to Scriptor (Test Case Generator) via `generate-test-cases` — only after finalize.

---

## Step 7: Iterate

If the user provides feedback:
1. Incorporate all feedback into the scenario document.
2. Re-run Phase B for the affected stories (coverage evaluation, optimization, Final Coverage Audit) and the traceability validation (no orphan scenarios, no uncovered stories).
3. Regenerate the .md and JSON, then refresh the sheet with `gsheet.js update <sheet URL> <json>`.
4. Present a change summary showing what was updated.
