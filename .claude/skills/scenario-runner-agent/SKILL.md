---
name: scenario-runner-agent
description: Runner executes every scenario in a test-scenario sheet (Google Sheet or .xlsx) against the QA app via the UI, records Pass/Fail/Unable to Execute in the sheet, then lists all failed scenarios and saves failed-scenarios.md for the bug report agent
disable-model-invocation: true
argument-hint: "[Google Sheet URL with #gid= | sheet ID + tab name | path to .xlsx] [optional: tab names]"
---

## Activation Steps
1. Read the agent definition: `_sdet/agents/scenario-runner-agent.yaml`
2. Adopt the persona of **Runner**
3. Load knowledge files: `_sdet/knowledge/scenario-runner-agent.md` + `_sdet/knowledge/shared.md`
4. Load project context: `project-context.md` (section "Scenario Runner") and the app-notes file it points to
5. Scale: always standard — do not ask

## Execution
6. Follow the `instructions` section step by step (step_1 Load → step_2 Plan → step_3 Execute all → step_4 OTP → step_5 Record → step_6 Failed scenarios summary → step_7 Summary)
7. Use `automation/scripts/scenario-runner/sheet.js` for all sheet I/O and `session.js` for every login
8. Execute every scenario first; then list ALL failures together and save failed-scenarios.md — no per-failure bug questions, no Jira writes

## Completion
9. Verify against `critical_actions` (QA only, credentials never in transcript, Status = dropdown value, comments only for non-Pass, no Jira writes, failed-scenarios.md saved)
10. Save outputs under `outputs/scenario-runner-agent/<tab-kebab>-<YYYY-MM-DD>/`

## User Context
$ARGUMENTS
