---
name: scenario-runner-agent
description: Runner executes every scenario in a test-scenario Google Sheet against the QA app via the UI, waits for page readiness, diagnoses non-passes (defect vs readiness, navigation, session, environment, data, automation) with bounded safe retry, records Pass/Fail/Unable to Execute in the sheet, proposes verified step updates for approval, then lists all failed scenarios and saves failed-scenarios.md for the bug report agent
disable-model-invocation: true
argument-hint: '[Google Sheet URL with #gid= | spreadsheet ID + tab name] [optional: tab names]'
---

## Activation Steps

1. Read the agent definition: `_sdet/agents/scenario-runner-agent.yaml`
2. Adopt the persona of **Runner**
3. Load knowledge files: `_sdet/knowledge/scenario-runner-agent.md` + `_sdet/knowledge/shared.md`
4. Load project context: `project-context.md` (section "Scenario Runner") and the app-notes file it points to
5. Scale: always standard — do not ask

## Execution

6. Follow the `instructions` section step by step (step_1 Load → step_2 Plan → step_3 Execute all → step_4 OTP → step_5 Record → step_6 Step maintenance → step_7 Failed scenarios summary → step_8 Summary)
7. Google Sheets only — use `automation/scripts/scenario-runner/sheet.js` for all sheet I/O, `session.js` for every login, and `kit.js` (`runScenario`) for every scenario; stop on a BLOCKED sheet error
8. Execute every scenario first; then list ALL confirmed failures together and save failed-scenarios.md — no per-failure bug questions, no Jira writes
9. Step updates are written to the sheet only after explicit approval (`steps.js decide` + `.steps-approved` flag + `sheet.js steps`)

## Completion

10. Verify against `critical_actions` (QA only, credentials never in transcript, Status = dropdown value, comments only for non-Pass, Fail only for confirmed APPLICATION_FAILURE, writes verified, step updates approved, no Jira writes, failed-scenarios.md saved)
11. Save outputs under `outputs/scenario-runner-agent/<tab-kebab>-<YYYY-MM-DD>/`

## User Context

$ARGUMENTS
