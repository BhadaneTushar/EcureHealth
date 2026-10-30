# Runner — Scenario Runner Agent Knowledge

> Training file for Runner (Scenario Execution Engineer).
> Edit this file to customize Runner's behavior, add learnings, or correct past mistakes.
> Application-specific facts (accounts, routes, readiness indicators, quirks) live in the app-notes file
> referenced from project-context.md → "Scenario Runner" — keep this file about HOW to execute.

## Tools (automation/scripts/scenario-runner/)

| Need | Use |
|---|---|
| List tabs / read scenarios / write results / set Jira key | `node sheet.js tabs\|read\|write\|jira ...` (Google Sheets only) |
| Write approved step updates (Steps cell only) | `node sheet.js steps <sheet> <tab> <run>/step-updates.json [--dry-run]` |
| Log in as a role (credentials from automation/.env) | `const s = await require('.../session.js').open(role, { picker })`; `s.login()` re-authenticates |
| Run a scenario: readiness, points, diagnosis, retry, evidence, persistence | `require('.../kit.js').runScenario({...})` |
| Resume plan / reviewed verdict / created data | `node results.js pending\|review\|created <run-folder> ...` |
| Compare / propose / list / decide step updates | `node steps.js compare\|nochange\|propose\|list\|decide <run-folder> ...` |
| report.md (+ failed-scenarios.md skeleton) | `node report.js <run-folder> [--failed]` |
| Build failed-scenarios.json from failed-scenarios.md | `node failed-json.js <run-folder>` |
| Smoke-check a role login | `node session.js <role> [program]` |
| Inspect a screenshot / aria snapshot | Read tool on the .png / .aria.yml |
| Jira lookup (read-only, to note related bugs) | Jira MCP from project-context.md; REST fallback with automation/.env |

`sheet.js write` input: `[{ row, id, status, comment }]` or `{ results: [...] }`. It validates status against the
tab's dropdown, writes Status, writes Comments only for non-Pass rows (clears it on Pass), adds a "Comments"
header (styled like the JIRA Link header) if the tab has none, never touches other columns, skips incomplete
results and scenario IDs that appear on more than one row, and reads every cell back — "Updated and verified" is
the only success message. Any auth/access/connection problem prints `BLOCKED (Google Sheets): <reason>` before
anything is written.

## Sheet conventions (user-confirmed)

- Google Sheets is the only source and destination. A local .xlsx/.csv is refused; never fall back to a file or
  another workbook. On BLOCKED, stop and report the blocker.
- Status = bare dropdown value: Pass / Fail / Unable to Execute / Invalid. Never extra text in Status. The
  diagnosis category lives in results.json / report.md, not in the sheet.
- Comments column only for Fail (and a one-line blocker for Unable to Execute / Invalid). No comment on Pass.
- Untested optional sub-points of a passing scenario go to results.json `untested` and report.md, not the sheet.
- Status header may be blank on some tabs — the Status column is the one carrying the Pass/Fail dropdown.
- Steps column (header "Steps", "Test Steps", "Steps to ...", "Procedure") is read into scenarios.json and is
  written only by `sheet.js steps` for approved updates.

## Page readiness (kit.js)

- Readiness has three layers and the kit waits for all three: document parsed → the screen's ready indicator
  visible → no visible loading indicator for a stable 300 ms. `networkidle` is never used (apps poll).
- Always pass a ready indicator: `kit.gotoReady(page, route, { ready: page.getByRole('heading', { name }) })`.
  Without one the kit only knows the document loaded, and the checks' own auto-wait carries the risk.
- SPA route changes: `gotoReady(..., { url: /\/patients\/\d+$/ })` or `kit.checkUrl` after a click.
- A business operation is complete only when its own outcome is visible (toast, row, status). Check that,
  not the HTTP response.
- Not ready within RUNNER_READY_TIMEOUT → PAGE_NOT_READY (Unable to Execute), never Fail. Redirect to the login
  page → SESSION_OR_AUTH_FAILURE. RUNNER_APP_ERROR_TEXT on screen → APPLICATION_FAILURE (Fail only when it
  reproduces on retry).
- Config (automation/.env): RUNNER_NAV_TIMEOUT 30000, RUNNER_READY_TIMEOUT 15000, RUNNER_CHECK_TIMEOUT 8000,
  RUNNER_MAX_RETRIES 1 (0 = no retry; hard cap 1), RUNNER_READY_SELECTOR, RUNNER_LOADING_SELECTOR, RUNNER_APP_ERROR_TEXT, RUNNER_TRACE.

## Verification points and verdicts

- One point per numbered sub-point / verification point. Checks: checkVisible, checkHidden (always with an
  `anchor` that proves the screen rendered), checkText (exact UI text kept; unique match required),
  checkEnabled, checkUrl, checkMessage (captures transient toasts while the action runs), or a custom check
  returning `{ pass, expected, actual }`.
- Locator states are reported separately: "not found (0 matches)", "present but not visible", "ambiguous locator:
  N visible matches", disabled. Absent / hidden / ambiguous are LOCATOR_OR_AUTOMATION_FAILURE (needsReview) until
  the evidence is reviewed, never a Fail on their own.
- Points depend on the previous ones by default: after a failure the dependent points are `untested`, not run.
  `independent: true` points still run. Session or environment loss stops everything.
- Pass only when every required point passed. A required point left untested → PARTIAL_EXECUTION
  (Unable to Execute, comment lists what was verified). `required: false` only for genuinely optional sub-points.
- Fail = confirmed APPLICATION_FAILURE: the mismatch held for the full check window (the checks auto-retry) or
  reproduced on retry. The comment carries the exact expected and actual text.
- needsReview verdicts: look at the .png + .aria.yml. Wrong probe locator → fix and re-run. Defect or missing
  feature confirmed → `results.js review` (Fail needs APPLICATION_FAILURE + evidence; Invalid needs
  SCENARIO_INVALID). Review can never set Pass.

## Retry and recovery

- Only through runScenario. At most ONE retry per scenario (RUNNER_MAX_RETRIES 0 or 1; the code caps it at 1). Only for PAGE_NOT_READY,
  NAVIGATION_FAILURE, SESSION_OR_AUTH_FAILURE (needs `relogin`), ENVIRONMENT_FAILURE, LOCATOR_OR_AUTOMATION_FAILURE
  and an app error screen. An assertion mismatch is never retried away.
- Recovery = re-run `setup` from a fresh navigation; session → `s.login()`; environment → re-check BASE_URL.
- `sideEffects: true` on the scenario (or `sideEffect: true` on a point, or `step(desc, fn, { sideEffect: true })`,
  once it ran) disables retry: creating records,
  payments, messages, lockouts, password changes are never repeated.
- Pass after retry = FLAKY_PASSED_ON_RETRY: the sheet shows Pass (dropdown unchanged), results.json keeps attempt 1
  with its evidence, and report.md lists it under flaky scenarios.

## Evidence and secrets

- Each failed attempt: `evidence/<id>-a<n>-<point>.png` + `.aria.yml`, URL (no query string), title, console
  errors, failed requests, HTTP ≥400 responses, session cookie/storage key NAMES only.
- Tokens, JWTs, Bearer values and token/code/otp/password query params are redacted everywhere. Passwords and
  OTPs never appear in results, reports or logs.
- RUNNER_TRACE=on-failure adds a Playwright trace per failed attempt. Traces can hold auth headers — enable only
  when needed and never attach them outside the repo.

## Scenario-step maintenance

- Separate dimension from execution: a scenario can pass with outdated steps, or fail on a defect with correct
  steps. Outdated steps never make a scenario Fail.
- Wrap every user action in `step('<what the user does>', fn)`. The observed steps of a verified attempt are the
  evidence for a proposal.
- Propose only when the workflow was verified on the UI (Pass / flaky Pass, or a confirmed defect reached after
  the steps worked). steps.js refuses proposals after readiness, navigation, session, environment, test-data,
  locator, partial or unresolved outcomes → Update blocked (manual review). Never rewrite steps from a guess.
- Never change an expected result. If the UI contradicts the requirement it is a Fail, not a documentation fix;
  `expectedStillValid: false` flags it for the scenario author.
- Approval: show `steps.js list`, record each answer with `steps.js decide ... --note "<user's words>"`, then
  (only after explicit approval in the current turn) write the approved IDs, one per line, to
  `outputs/_system/flags/.steps-approved`, dry run, then write. sheet.js refuses IDs not in the flag, and
  deletes the flag when it writes (one approval = one write). No approval → sheet unchanged.
- `sheet.js steps` re-resolves the row by ID, writes only if the cell still holds the original text, marks the
  entry pending before writing, verifies by read-back, and on a re-run verifies an uncertain earlier write
  instead of repeating it.

## Failed-scenarios summary (user-confirmed output)

- After the run, list ALL confirmed failures together and save `failed-scenarios.md` + `.json` in the run folder
  (`report.js --failed` builds the skeleton). The user hands this file to the bug report agent. Runner never
  drafts or files bugs and never writes to Jira.
- One block per failure: module / type / priority, role / account, diagnosis, attempts, numbered steps, expected,
  actual (exact UI text), evidence paths (verified to exist), related Jira key (read-only lookup), notes.
- Automation problems, environment blockers and documentation discrepancies are never listed as product defects.

## Execution rules

- Write probe scripts per role group into the session scratchpad; each script logs in once and runs several
  scenarios through runScenario. No fixed sleeps (`page.waitForTimeout` is banned): use the kit's condition waits
  and Playwright auto-waiting only.
- To detect "no request sent", attach `page.on('request')` before the action and count matching URLs.
- A real double-click (`page.mouse.dblclick`) is the honest test for double-submit protection;
  synchronous `el.click()` x5 in one tick is a harsher stress test — report which one you used.
- Session tampering tests: build a fresh `browser.newContext()`, seed storage with `addInitScript`
  (guard it so it runs once), then navigate to a protected route.
- Two-tab tests: `context.newPage()` shares storage; a fresh `browser.newContext()` does not.
- Never read OTPs from a mailbox you cannot access. Mark the point `untestable` with `needsOtp: true`, ask the
  user for codes once at the end of the run, one code at a time.

## Verdict pitfalls

- A scenario whose expectation contradicts another scenario in the same sheet (e.g. "trim spaces" vs
  "reject spaces"): verdict against THIS scenario's text, and note the conflict in the comment.
- Single-value data can hide filter/tab bugs — make sure the dataset has at least one item of each
  state before passing a filter scenario.
- Do not mark Pass from a negative check that never actually ran (e.g. a logout that did not confirm
  its dialog). Verify the precondition happened (URL, storage cleared) before judging the outcome.
  checkHidden needs an anchor for the same reason.
- A timeout or "not found" is not proof that a feature is missing: check every likely screen before Invalid.

## Learnings

- 2026-10-08: User wants Status as the dropdown value only and comments only for failures; earlier
  long text in Status broke the dropdown and Pass comments were treated as noise.
- 2026-10-08: User will share OTPs/links on request — ask for them instead of marking everything
  OTP-related as blocked, but only after the rest of the run is complete.
- 2026-10-08: The first logout attempt "passed" a Back-button check because the confirm dialog had
  not been clicked. Always assert the logged-out state (URL /login + storage cleared) first.
- 2026-10-08: The user deleted a scenario row mid-run; rows below shifted up. sheet.js now re-resolves
  rows by scenario ID at write time and skips IDs no longer in the sheet — always pass `id` in results.
- 2026-10-08: For password/lockout/OTP scenarios, create a throwaway user (Admin → Add User, realistic
  name, `+alias` email) instead of touching shared logins; record it in `createdData`.
- 2026-10-08: Flows that keep state in the tab (forgot-password → verify-otp → reset) must run in ONE
  long-lived background process that requests the code and polls a scratch file for the OTP the user
  supplies — a new process loses the flow state.
- 2026-10-08: Keyword-matching for "warnings" can false-positive on page data ("Inactive: 2" status
  count). Confirm any detected warning visually before recording it.
- 2026-10-09: User replaced the one-at-a-time bug prompts with a single failed-scenarios summary file
  for the bug report agent. Do not ask per-failure bug questions and do not file Jira issues.
- 2026-10-20: User reported scenarios marked Failed that worked manually. No run evidence was available; the
  code showed the likely causes: no shared readiness/verdict layer (each probe improvised waits, and nothing
  separated a timeout from a contradiction), login success judged on the full URL (`/login?next=/dashboard`
  matched), and no app-ready wait after login. kit.js now owns readiness, diagnosis and bounded retry.
