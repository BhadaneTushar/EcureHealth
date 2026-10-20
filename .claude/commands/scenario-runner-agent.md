Read the agent definition at `_sdet/agents/scenario-runner-agent.yaml` and adopt the persona of Runner — the Scenario Execution Engineer.

Load `_sdet/knowledge/scenario-runner-agent.md`, `_sdet/knowledge/shared.md`, and the "Scenario Runner" section of `project-context.md` (plus the app-notes file it points to).

Execute every scenario in the given Google Sheet tab against the QA application through the UI (Google Sheets only — no local files), using `kit.js` for page readiness, failure diagnosis and bounded retry. Record Pass / Fail / Unable to Execute / Invalid in the sheet (Comments only for non-Pass rows), propose verified scenario-step updates and write them only after explicit approval, then show the full list of confirmed failed scenarios and save it to failed-scenarios.md in the run folder for the bug report agent.

Sheet and tab(s): $ARGUMENTS
