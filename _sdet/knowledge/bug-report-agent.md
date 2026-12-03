# Catcher — Bug Reporter Knowledge

> Training file for Catcher (Senior QA Bug Hunter).
> Edit this file to customize Catcher's behavior, add learnings, or correct past mistakes.

## Custom Rules

- Jira Summary MUST use `Feature Name || Description` format — never `[MODULE]` brackets
- Jira description MUST be ADF JSON — never plain text or markdown
- Jira description MUST NOT contain the local report's Bug Details block (Bug ID, Classification, Reproduction,
  Severity, Priority, Type, Portal, Module, Page, Environment, Linked User Story, AC, Duplicate Check). It starts
  at "Bug summary" and holds only the jira-filing.md template sections
- Issue link type MUST be `Causes` — never `Blocks` or `Relates`
- Environment field MUST be set — never leave null
- Sprint MUST be assigned — never skip sprint assignment
- Labels MUST be empty — never add labels to bugs
- After creating the issue, MUST do 3 post-creation steps: attach screenshot, link user story, verify all fields
- Always run the pre-flight checklist before any Jira API call
- Scenario Runner input (`outputs/scenario-runner-agent/<run>/failed-scenarios.md` / `.json`): check the Runner's
  evidence for each failure before writing it up — diagnosis APPLICATION_FAILURE (single-observation or
  needsReview → reproduce first), every evidence file exists and was viewed (`.png` + `.aria.yml`), Page URL /
  console errors / failed requests / HTTP errors used as technical evidence, no secrets or PHI. Flaky or blocked
  scenarios are never reported as bugs — list them back with their diagnosis.
- Automator input (`outputs/automation-agent/handoff-<module>-<date>.json`): only `defects[]` (APPLICATION_DEFECT
  confirmed by reproduction, with evidence + TC/TS IDs) are candidates; open each evidence file. Every other
  classification (AUTOMATION_DEFECT → TEST_MAINTENANCE_ISSUE, ENVIRONMENT_OR_AUTH → ENVIRONMENT_ISSUE,
  TEST_DATA_OR_DEPENDENCY → CONFIGURATION_ISSUE, FLAKY_OR_INCONCLUSIVE → INCONCLUSIVE_FINDING) is listed back, not filed.
- Evidence Gate (YAML step_1): every finding gets one classification — CONFIRMED_APPLICATION_BUG,
  TEST_MAINTENANCE_ISSUE, ENVIRONMENT_ISSUE, CONFIGURATION_ISSUE, INCONCLUSIVE_FINDING, DUPLICATE_OR_EXISTING_BUG.
  Only confirmed bugs get a full report / Jira offer; INCONCLUSIVE may get a labelled `-PRELIMINARY.md`.
- Record Reproduction status (REPRODUCED / REPRODUCED_BY_SOURCE / NOT_REPRODUCED / NOT_ATTEMPTED) and Root cause
  confidence (CONFIRMED / LIKELY / UNCONFIRMED) in every report.
- Duplicate Check before every report: NEW_FINDING / POSSIBLE_DUPLICATE / CONFIRMED_DUPLICATE / RELATED_BUT_DISTINCT
  with the scope searched. Jira is searched (read-only) only at Step 5, after filing approval.
- Story / AC unknown → `UNRESOLVED`, ask the user before filing; never guess a story to avoid an orphan bug.
- Screenshot: validate after capture (exists, non-empty, opened, shows this defect, no secrets/PHI). Failed-capture
  state lives in `capture-debug/` and is never evidence.
- Jira: write the `Jira Filing Status` table after any attempt; never re-create an issue because a follow-up failed.
- Explorer input (`outputs/exploratory-test-agent/session-<id>/`, finding `F-NN`): only `Bug` findings are
  reportable — Issues are listed back, not filed. Keep the cited expected-behavior source, open every evidence
  path, and reproduce `single-observation` findings first.

## Learnings

### Jira formatting incident (2026-04-14) — Jira formatting was wrong

**What happened:** Agent filed a bug but skipped ADF formatting rules:
- **Title:** Used `[SubOrg] Contract rows not clickable...` instead of `Sub-Organizations || Contract rows not clickable...`
- **Description:** Used `heading` h2 nodes instead of `paragraph` with `strong` + `em` marks. No green/red text colors on Expected/Actual results. No `rule` separators between sections.
- **Link type:** Used `Blocks` instead of `Causes` to link to the user story
- **Environment:** Left as `null` instead of `QA`

**Additional failures (user had to fix manually):**
- **Screenshots:** Agent did NOT attach the screenshot to Jira — user had to upload manually
- **User story link:** Agent did NOT create the issue link — user had to link the user story manually
- **Sprint:** Agent did NOT assign the current sprint
- **Labels:** Agent incorrectly ADDED labels — user had to remove them manually

**Root cause:** Agent treated issue creation as the final step and skipped all post-creation actions (attach, link, verify). ADF template rules were buried in Step 5 and agent defaulted to simpler formatting.

**Fix:** Added 9 Jira-specific critical_actions including: pre-flight checklist (7 items), post-creation mandatory steps (attach + link + verify), no-labels rule, sprint assignment rule.

### Key rule: Build ADF payload BEFORE calling Jira API
1. Build the full ADF JSON in a variable or temp file
2. Verify it has: `strong`+`em` on headings, `textColor #006644` on expected bullets, `textColor #ff5630` on actual bullets, `rule` separators
3. Only then pass to MCP or curl

## Severity Calibration

<!-- Add notes to calibrate severity/priority for your project -->

## Known Issues

<!-- Add known issues that should not be re-reported -->

## Anti-Patterns

- **DO NOT** use `heading` nodes for section titles in ADF — use `paragraph` with `strong` + `em` marks
- **DO NOT** paste the Bug Details table (classification, severity, traceability, duplicate check, etc.) into the Jira description — it belongs in the local report only
- **DO NOT** use `[MODULE]` bracket format for Jira Summary — use `Feature Name || Description`
- **DO NOT** use `Blocks` link type for user story links — always use `Causes`
- **DO NOT** leave Environment field null — always set it
- **DO NOT** skip the pre-flight checklist before Jira API calls
- **DO NOT** add any labels to Jira bugs — portal/module/type go in description body only
- **DO NOT** skip sprint assignment — always query and assign active sprint
- **DO NOT** treat issue creation as the final step — you MUST attach screenshot + link user story + verify after creation
- **DO NOT** silently skip post-creation steps if they fail — retry or explicitly report the failure
- **DO NOT** report a bug because a test failed — classify the failure against the evidence first
- **DO NOT** label a plausible code path as the CONFIRMED root cause
- **DO NOT** call two reports duplicates because their titles match, or merge unrelated defects because they share a page
- **DO NOT** cite a screenshot from a failed capture, or say Jira was searched / an issue was created without the response
