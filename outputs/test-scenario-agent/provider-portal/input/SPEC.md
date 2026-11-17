# Provider Portal scenario generation — tab worker spec (Strategist [FS], Enterprise, UPDATE mode)

Run: 2026-11-06 · Target workbook: "Provider Portal Test Scenario" (1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw), 16 module tabs, 385 existing scenarios.
Same lifecycle and rules as `outputs/test-scenario-agent/patient-portal/input/SPEC.md` (read it: field rules, depth, priority, synthetic data, never invent, OQ logging). The differences below win.

## Inputs
- `input/prov-ac-merged.json`: one row per story (section, storyId, status, capability, userStory, ac, acSource, traceability).
  - `acSource: "sheet"`: published AC (sections 1–8).
  - `acSource: "local-draft-2026-11-04"`: draft AC not yet published to the sheet or approved (sections 9–16). Use them, but every scenario built on them gets the text "AC draft — pending approval" in its JSON `note` field.
  - `"removed"`: the story is Removed in the sheet. Write no new scenarios for it.
- `input/existing-NN.json`: the existing rows of tab NN. Columns: Scenario ID, Sub-Module, Test Type, Test Scenario, Pre-Conditions, Test Steps, Test Data, Expected Result, Priority, Automation Feasibility, Automation Notes, Status, JIRA Link, Comments. The story is in Comments ("Story EPIC-…").
- `project-context.md` (Roles: Physician, Staff, Super Admin; Critical Rules; Open Conflicts). Patient Portal AC (`outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md`, grep only) for cross-portal rules.
- The Provider Portal AC file `outputs/acceptance-criteria-agent/AC-provider-portal-2026-11-04.md` (grep by story ID) for the evidence/traceability tables.

## UPDATE mode: reconcile existing scenarios first
For each existing row, decide:
- **Keep**: still matches the AC. Keep the ID. Rewrite fields only where the AC changed or the text is vague or incorrect.
- **Update**: same intent but wrong or outdated. Keep the ID and correct it to the AC.
- **Retire**: the story is Removed, the row duplicates another, or it asserts a rule no AC or source supports. It is not output. Log it in `retired` with the reason.
Then add new scenarios for every AC condition not yet covered (Phase A + Phase B, Enterprise depth).
New IDs continue the tab's existing prefix (e.g. TS-QUE-0NN) from max existing + 1. **Never reuse a retired ID.**

## Output per tab group (write to `outputs/test-scenario-agent/provider-portal/sections/`)
`wN.json` = `{ "tabs": [ { "tab": "<exact tab name>", "rows": [ {section divider} | {scenario} ], "retired": [ {id, reason} ] } ] }`
Scenario keys: `scenarioId, subModule, testType, scenario, preconditions, testSteps, testData, expectedResult, priority, automation, userStory, category, technique, change, note`.
- `testType`: Functional | UI | Security | Integration (the workbook dropdown). Security/permission → Security; cross-portal or third-party → Integration; pure layout/visual → UI; else Functional.
- `category`: Positive | Negative | Edge Case | Security | Permission | Integration (JSON only, kept for coverage).
- `change`: kept | updated | new.
- `userStory`: same format as the Patient Portal spec (`EPIC-X-US-NNN · AC-EPIC-X-US-NNN.k`). Every cited AC has its parent story. Stories with no AC cite the story only.
- Divider rows: `{ "section": "<sub-area name>" }`. Use few of them, one per story group.
- **House style of this workbook** (match the existing rows):
  - titles start "Verify that …"
  - Test Steps are numbered lines separated by "\n"
  - Expected Result is numbered lines separated by "\n"
  - Test Data is short ("Visit: pending, card saved, pharmacy chosen")
  - roles are "the physician", "staff" and "Super Admin".
  - Synthetic names only; no URLs, no credentials.

`wN.md`: per tab, give:
- the Test Surface Map (compact)
- dependency rows (Provider ↔ Patient Portal, admin config → website/intake, ScriptSure, Stripe, Twilio)
- the Technique Design table
- the 12-dimension Coverage Evaluation
- the Optimization Log, including the retired rows
- a Final Coverage Audit row per AC (Covered/N/A/Open)
- Open Questions, OQ-wN-NN
- a flow line: `Existing: E · kept K · updated U · retired R · new N · final F`

Validate the JSON parses. Every row must have userStory, unique IDs within the tab, and testType from the 4 values.
Do not touch Google Sheets or any external service. Do not edit files other than your own wN.json and wN.md.
