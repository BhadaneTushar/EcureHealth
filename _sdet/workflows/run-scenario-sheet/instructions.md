# Run Scenario Sheet — Instructions

## Agent: Runner (Scenario Runner Agent)

Follow these phases in strict order. Do NOT skip or reorder phases. Do NOT ask the user about individual
failures at any point — failures are reported together in Phase 6.

---

## Phase 0: Prerequisites

Verify that **all** prerequisites are met:

1. **Helper scripts present** — `automation/scripts/scenario-runner/sheet.js` and `session.js` exist.
2. **Sheet access** — `node sheet.js tabs <sheet>` lists the tabs (Google credentials or the .xlsx path are valid).
3. **QA environment reachable** — the QA URL from project-context.md loads its login page.
4. **Role logins work** — `node session.js <role>` succeeds for each role the tab needs.

If any prerequisite is NOT met, **STOP** and tell the user which one is missing.

---

## Phase 1: Load Scenarios

1. Resolve the tab: use the `#gid=` in the URL; otherwise list tabs and ask which to run (one question).
2. `node sheet.js read <sheet> <tab> outputs/scenario-runner-agent/<run-slug>/scenarios.json`
   (`<run-slug>` = `<tab-kebab>-<YYYY-MM-DD>`).
3. If `results.json` already exists for this run-slug, **resume** — skip scenarios that already have a status.
4. Print: "`<N>` scenarios in `<tab>` — starting".

---

## Phase 2: Plan (silent)

1. Group scenarios by role/precondition: logged-out, each role key, multi-program, needs-email-OTP,
   time-based, needs-data.
2. Order groups so each login covers as many scenarios as possible.

---

## Phase 3: Execute Every Scenario

For each scenario:

1. Log in only through `session.js` inside a probe script (credentials never typed into a tool call).
2. Verify every numbered sub-point and every verification point.
3. Capture exact on-screen text; screenshot anything that fails to
   `outputs/scenario-runner-agent/<run-slug>/evidence/<id>-<short>.png`.
4. Assign the verdict:

   | Verdict | When | Comment |
   |---|---|---|
   | **Pass** | Every testable point observed as expected (untested parts → `untested` in results.json) | none |
   | **Fail** | Any point contradicted by the app | 2–5 lines: expected vs actual, exact UI text, role, evidence path |
   | **Unable to Execute** | Nothing testable (credentials, OTP/link, time-based, backend-only) | one-line blocker |
   | **Invalid** | Feature/behaviour does not exist in the app | one line: what exists instead |

5. Append the result to `results.json` immediately.
6. Every 10 scenarios: checkpoint with `node sheet.js write <sheet> <tab> results.json` and print progress.
7. Record any data created in `results.json` → `createdData`.

---

## Phase 4: OTP / Email-Dependent Scenarios

1. After all other scenarios, ask the user **once** whether they want to supply codes/links.
2. If yes: request one code at a time, ask for it, re-run that scenario, update `results.json`.
3. If no: those scenarios stay **Unable to Execute**.

---

## Phase 5: Record Results

1. Final `node sheet.js write <sheet> <tab> results.json`.
2. Write `report.md`: totals by status, full results table (incl. untested parts), created data, evidence index.

---

## Phase 6: Failed Scenarios Summary

1. For each failure, do a **read-only** Jira search for an existing/related bug and note its key. Never create,
   edit or comment on Jira issues.
2. Save `outputs/scenario-runner-agent/<run-slug>/failed-scenarios.md` and `failed-scenarios.json` with
   **every** failed scenario:
   - Header: sheet + tab, run date, environment, totals, failed count
   - Index table: #, priority, scenario, related Jira
   - One block per failure: module / type / priority, role / account, numbered steps, expected,
     actual (exact UI text), evidence paths, related Jira, notes
3. Check every evidence path exists.
4. Show the user the **full list of failed scenarios** (index table + one-line actual each) and the path to
   `failed-scenarios.md`, ready to hand to the bug-reporting step. Do **not** ask per-failure questions.

---

## Phase 7: Summary

Present: totals by status, failed count, `failed-scenarios.md` path, `report.md` path, Unable to Execute
blockers, created data to clean up.
