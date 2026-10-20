# Generate Test Cases — Execution Instructions

**Workflow:** generate-test-cases
**Agent:** Scriptor (Test Case Generator)
**Purpose:** Expand the finalized scenario set from test-scenario-agent (Strategist) into detailed, traceable, executable manual test cases — Google Sheet + Markdown per portal, plus a scenario coverage report.

The agent definition (`_sdet/agents/test-case-agent.yaml`) is the source of truth; this file is the run sequence. Strategist owns scenario generation, scenario-level technique design, coverage optimization, and the final coverage audit. Scriptor does not regenerate scenarios.

---

## Step 1: Context, Scope & Mode

1. Read `project-context.md`, the governance protocol, and lesson memory.
2. Look in `outputs/test-scenario-agent/milestone-N/` for `scenarios-milestone-N.json`, `test-scenarios-milestone-N.md`, and the scenario sheet URL.
3. Pick the mode:
   - **Scenario-driven** — finalized scenarios exist for every in-scope feature (preferred)
   - **Hybrid** — scenarios for some features; approved stories for the rest
   - **Story-driven** — no usable scenarios. STOP and recommend `/test-scenario-agent`; continue only if the user explicitly chooses the fallback, and say in every output that no scenario-level coverage audit was run
4. Announce the mode, why, inputs found / unavailable. Ask only for what is not known: milestone, portal(s) (`## Portals`), scale level.

## Step 2: Load & Check the Scenario Set

- Join JSON rows (sheet columns + `userStory`, `technique`) with the Markdown (Risk, Dependency Map, Final Coverage Audit, Open Questions) by Scenario ID (`TS-MODULE-NNN`; legacy `SC-` accepted).
- Split `userStory` ("EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.2") into story IDs and AC IDs.
- Finalized check: Final Coverage Audit present; JSON and Markdown agree; every scenario has User Story, Category, Technique, Priority/Risk; list Open items in scope. If not finalized or stale, ask: re-run Strategist, or proceed with affected cases flagged.
- Story-driven part: extract role, action, goal, AC, fields, rules, states, permissions, error paths. Ask about ambiguous AC.
- Re-run: load the existing `testcases-[Portal]-milestone-N.json` — keep its IDs.

## Step 3: Plan the Expansion

For each scenario list its distinct conditions (technique, Test Surface Map, Dependency Map) → planned cases, and Blocked / Skipped items with reasons. No fixed count per scenario. Split on different data, preconditions, path, permission, or outcome; never pad. Undocumented limits / messages / states / endpoints / sync rules → Blocked with an Open Question. Scenario gaps → recorded for Strategist.

## Step 4: Write the Cases

Read `_sdet/knowledge/test-case-agent/case-design.md`. Write the testcases JSON (format at the top of `automation/scripts/test-case/gsheet.js`): `TC-MODULE-NNN` IDs, parents (stories, AC, scenarios), techniques, source, type, severity (Critical/P1→S0 … Low/P4→S3), preconditions, synthetic test data, numbered steps with per-step expected results, overall expected result, comments.

## Step 5: Cross-Portal, API, Security & Permission Cases

Follow case-design.md Sections 5-7: Dependency-Map-driven source → destination verification by record identifier, persistence, no-collateral, role checks; API cases only from documented endpoints; security cases in the authorized environment only.

## Step 6: Self-Review & Validate

Run the review.md checklist on your own cases, then:

```
node automation/scripts/test-case/gsheet.js validate outputs/test-case-agent/milestone-N/testcases-[Portal]-milestone-N.json \n  --scenarios outputs/test-scenario-agent/milestone-N/scenarios-milestone-N.json
```
`--scenarios` refuses an unfinalized or edited-after-approval scenario set and any TS ID not in it (omit it only for a story-driven run).

Fix every ERROR; fix or explain every WARN.

## Step 7: Output (per portal)

```
node automation/scripts/test-case/gsheet.js md <json> outputs/test-case-agent/milestone-N/TestCases-[Portal]-Milestone-N.md
```

Show the plan and wait for explicit approval in the terminal:
- new sheet → title, tabs, counts
- existing sheet → `node automation/scripts/test-case/gsheet.js update <sheet URL> <json> --dry-run`

Then publish:
- `node automation/scripts/test-case/gsheet.js create <json>` (stores `sheetUrl` in the JSON), or
- `node automation/scripts/test-case/gsheet.js update <sheet URL> <json>` (keeps STATUS / Jira / Regression / Comments for the same Test Case ID; refuses to drop executed cases without `--allow-remove`)

Re-render the Markdown and run `validate <json> <TestCases-...md>`.
`BLOCKED (Google Sheets)` → keep JSON + Markdown, point the user to `Google-Drive-Local-MCP-Team-Setup-2.md`, re-publish once fixed. Never write .xlsx or CSV.

## Step 8: Scenario Coverage Report

Fill the JSON `coverage` array (Scenario Coverage tab) and write `scenario-coverage-milestone-N.md`: summary, coverage matrix (Covered / Partial / Skipped / Blocked with reasons, Test Case IDs listed individually), orphans, requirements without a finalized scenario, gaps for Strategist, spec conflicts, open questions. Run `validate <json> scenario-coverage-milestone-N.md` per portal JSON.

## Step 9: Summary

Present the summary block from the agent YAML. Report only files that exist and sheets that were created; name every Partial / Blocked scenario.

---

## [RV] Review Mode

Follow `_sdet/knowledge/test-case-agent/review.md`: `gsheet.js read` the sheet, compare with the local JSON, review every case against the checklist, write `review-[Portal]-milestone-N.md`, apply only approved corrections, then Steps 6-8.

## Scale-Aware Behavior

Depth, never a fixed case count:
- **Quick:** P1/P2 scenarios only; others recorded as Skipped "out of scale: quick".
- **Standard:** every applicable scenario, all conditions.
- **Enterprise:** standard + extra error-guessing cases from defect history, full negative / security CRUD, regression relevance noted per case.
