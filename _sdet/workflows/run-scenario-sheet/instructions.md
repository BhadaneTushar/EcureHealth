# Run Scenario Sheet — Instructions

## Agent: Runner (Scenario Runner Agent)

Follow these phases in strict order. Do NOT skip or reorder phases. Do NOT ask the user about individual
failures at any point — failures are reported together in Phase 7.

Scripts below live in `automation/scripts/scenario-runner/`. `<run-folder>` =
`outputs/scenario-runner-agent/<tab-kebab>-<YYYY-MM-DD>/`.

---

## Phase 0: Prerequisites

Verify that **all** prerequisites are met:

1. **Helper scripts present** — `sheet.js`, `session.js`, `kit.js`, `results.js`, `steps.js`, `report.js`.
2. **Google Sheet access** — `node sheet.js tabs <sheet URL>` lists the tabs. The input must be a Google Sheets
   URL or ID; a local workbook file is refused. `BLOCKED (Google Sheets): ...` = auth / access / connection
   problem: report that exact blocker and stop. Never fall back to a file or another workbook.
3. **QA environment reachable** — the QA URL from project-context.md loads its login page.
4. **Role logins work** — `node session.js <role>` succeeds for each role the tab needs. An error names its
   category (SESSION_OR_AUTH_FAILURE = credentials rejected; ENVIRONMENT/NAVIGATION/PAGE_NOT_READY = the login
   screen itself).
5. **Readiness indicators known** — the app-notes file lists each screen's ready indicator, loading selector and
   app error text (fill gaps while exploring the logged-out screens, then record them in the app notes).

If any prerequisite is NOT met, **STOP** and tell the user which one is missing.

---

## Phase 1: Load Scenarios

1. Resolve the tab: use the `#gid=` in the URL; otherwise list tabs and ask which to run (one question).
2. `node sheet.js read <sheet> <tab> <run-folder>/scenarios.json`. Note if it reports no Steps column (step
   updates cannot be written back for that tab).
3. If `results.json` already exists, **resume**: `node results.js pending <run-folder>`. Skip `done`; re-run
   `incomplete` (interrupted mid-scenario) and `notStarted`.
4. Print: "`<N>` scenarios in `<tab>` — starting" (or "resuming: `<done>`/`<N>` done").

---

## Phase 2: Plan (silent)

1. Group scenarios by role/precondition: logged-out, each role key, multi-program, needs-email-OTP,
   time-based, needs-data.
2. Order groups so each login covers as many scenarios as possible.
3. Per scenario decide: ready indicator, verification points (required / optional, dependent / independent),
   side effects (creates, sends, pays, locks, changes passwords → `sideEffects: true`, never retried).

---

## Phase 3: Execute Every Scenario

For each scenario:

1. Probe script (session scratchpad) requires `session.js` and `kit.js`; `const s = await open(role)`.
   Credentials never appear in a tool call.
2. `kit.runScenario({ id, row, title, role, page: s.page, context: s.context, runDir: <run-folder>,
   relogin: () => s.login(), sideEffects, documentedSteps, setup, points })`:
   - `setup` rebuilds the scenario state from scratch with `kit.gotoReady(page, route, { ready, url })`.
     Every user action goes through `step('<what the user does>', fn)`; submit / delete / send actions
     add `{ sideEffect: true }`.
   - One point per numbered sub-point / verification point: `checkVisible`, `checkHidden` (with `anchor`),
     `checkText`, `checkEnabled`, `checkUrl`, `checkMessage` (toasts), or `{ pass, expected, actual }`.
     Not testable here → `untestable: '<reason>'` (`needsOtp: true` for emailed codes/links).
   - No fixed sleeps. No verdict logic in the script — the kit decides.
3. Verdict (from the kit):

   | Status | Diagnosis | When | Comment |
   |---|---|---|---|
   | **Pass** | — / FLAKY_PASSED_ON_RETRY | Every required point passed (after a controlled retry = flaky) | none |
   | **Fail** | APPLICATION_FAILURE | Mismatch held for the full check window or reproduced on retry | 2–5 lines: expected vs actual (exact UI text), role, evidence path |
   | **Unable to Execute** | PAGE_NOT_READY, NAVIGATION_FAILURE, SESSION_OR_AUTH_FAILURE, ENVIRONMENT_FAILURE, TEST_DATA_FAILURE, PARTIAL_EXECUTION, LOCATOR_OR_AUTOMATION_FAILURE, UNRESOLVED | A blocker prevented a valid evaluation, or a required point stayed untested | one line: diagnosis + blocker |
   | **Invalid** | SCENARIO_INVALID | Reviewed: the feature/behaviour does not exist (all likely screens checked) | one line: what exists instead |

4. `needsReview` results (LOCATOR_OR_AUTOMATION_FAILURE, UNRESOLVED, a single app-error screen): open the
   `.png` + `.aria.yml`. Wrong probe locator → fix and re-run. Defect / missing feature confirmed →
   `node results.js review <run-folder> <id> --status Fail --diagnosis APPLICATION_FAILURE --reason "..."`
   (or `--status Invalid --diagnosis SCENARIO_INVALID`). Cause unclear → leave Unable to Execute and say what
   evidence is needed.
5. `runScenario` writes the result to `results.json` immediately (in-progress marker first).
6. Step check: `node steps.js compare <run-folder> <id>`. Record discrepancies; proposals come in Phase 6.
7. Every 10 scenarios: `node sheet.js write <sheet> <tab> <run-folder>/results.json` and print progress.
8. Created data: `node results.js created <run-folder> '<json>'`.

---

## Phase 4: OTP / Email-Dependent Scenarios

1. After all other scenarios, ask the user **once** whether they want to supply codes/links.
2. If yes: request one code at a time, ask for it, re-run that scenario, update `results.json`.
3. If no: those scenarios stay **Unable to Execute**.

---

## Phase 5: Record Results

1. Final `node sheet.js write <sheet> <tab> <run-folder>/results.json`. Only "Updated and verified" counts as
   written; report NOT verified / BLOCKED as such.
2. `node report.js <run-folder>` → `report.md` (execution counts, diagnostics, full results table, flaky
   scenarios, untested points, review pending, step maintenance, created data, evidence index). Exit 1 =
   counts do not reconcile or evidence is missing: fix the data, never the counts.

---

## Phase 6: Scenario-Step Maintenance (separate from results, approval-gated)

1. For each discrepancy, confirm on the UI whether the sheet is outdated or the application is defective.
   A defect stays a Fail. Never rewrite steps or expected results to match a defect.
2. Outdated + verified: `node steps.js propose <run-folder> <proposal.json>` with original vs proposed steps,
   a reason per change, evidence, affected preconditions, open questions, `expectedStillValid`. steps.js
   refuses proposals from unverified runs (Update blocked → manual review). No discrepancy:
   `node steps.js nochange <run-folder> <id>`.
3. Present `node steps.js list <run-folder>` and ask for approval in the terminal.
   Record each answer: `node steps.js decide <run-folder> <id> approve|reject --note "<user's words>"`.
4. Only after explicit approval in this turn: write the approved IDs (one per line) to
   `outputs/_system/flags/.steps-approved` (the write consumes it), run
   `node sheet.js steps <sheet> <tab> <run-folder>/step-updates.json --dry-run`, then without `--dry-run`.
   Report each update as written only when sheet.js lists it under "Written + verified".
5. Rejected or unanswered → the source steps stay unchanged. Re-run `node report.js <run-folder>`.

---

## Phase 7: Failed Scenarios Summary

1. `node report.js <run-folder> --failed` → `failed-scenarios.md` skeleton (confirmed APPLICATION_FAILURE only).
2. For each failure, do a **read-only** Jira search for an existing/related bug and fill in its key. Never
   create, edit or comment on Jira issues.
3. The file holds **every** confirmed failure:
   - Header: sheet + tab, run date, environment, totals, failed count
   - Index table: #, priority, scenario, related Jira
   - One block per failure: module / type / priority, role / account, diagnosis, attempts, numbered steps,
     expected, actual (exact UI text), evidence paths, related Jira, notes
4. Check every evidence path exists; `node failed-json.js <run-folder>` → `failed-scenarios.json`.
5. Show the user the **full list of failed scenarios** (index table + one-line actual each) and the path to
   `failed-scenarios.md`, ready to hand to the bug-reporting step. Do **not** ask per-failure questions.

---

## Phase 8: Summary

Present: totals by status, confirmed failures, flaky scenarios, blockers by diagnosis, verdicts awaiting
review, step updates (proposed / approved / written / rejected / blocked), `failed-scenarios.md` and
`report.md` paths, created data to clean up.
