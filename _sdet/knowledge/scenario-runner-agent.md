# Runner — Scenario Runner Agent Knowledge

> Training file for Runner (Scenario Execution Engineer).
> Edit this file to customize Runner's behavior, add learnings, or correct past mistakes.
> Application-specific facts (accounts, routes, quirks) live in the app-notes file referenced from
> project-context.md → "Scenario Runner" — keep this file about HOW to execute.

## Tools

| Need | Use |
|---|---|
| List tabs / read scenarios / write results / set Jira key | `node automation/scripts/scenario-runner/sheet.js tabs\|read\|write\|jira ...` |
| Log in as a role (credentials from automation/.env) | `require('automation/scripts/scenario-runner/session.js').open(role, { picker })` |
| Build failed-scenarios.json from failed-scenarios.md | `node automation/scripts/scenario-runner/failed-json.js <run-folder>` |
| Smoke-check a role login | `node automation/scripts/scenario-runner/session.js <role> [program]` |
| Inspect a screenshot | Read tool on the PNG |
| Jira lookup (read-only, to note related bugs) | Jira MCP from project-context.md; REST fallback with automation/.env |

`sheet.js write` input: `[{ row, status, comment }]`. It validates status against the tab's dropdown,
writes Status, writes Comments only for non-Pass rows (clears it on Pass), and adds a "Comments"
header (styled like the JIRA Link header) if the tab has none. It never touches other columns.

## Sheet conventions (user-confirmed)

- Status = bare dropdown value: Pass / Fail / Unable to Execute / Invalid. Never extra text in Status.
- Comments column only for Fail (and a one-line blocker for Unable to Execute / Invalid). No comment on Pass.
- Untested sub-points of a passing scenario go to results.json `untested` and report.md, not the sheet.
- Status header may be blank on some tabs — the Status column is the one carrying the Pass/Fail dropdown.

## Failed-scenarios summary (user-confirmed output)

- After the run, list ALL failed scenarios together and save `failed-scenarios.md` + `.json` in the run folder.
  The user hands this file to the bug report agent — Runner never drafts or files bugs and never writes to Jira.
- One block per failure: module / type / priority, role / account, numbered steps, expected, actual (exact UI
  text), evidence paths (verified to exist), related Jira key (read-only lookup), notes.
- Capture steps + expected + actual for every Fail at the moment it is found (results.json), so the summary
  can be built without re-testing.

## Execution rules

- Write probe scripts per role group into the session scratchpad; each script logs in once and covers
  several scenarios, printing a JSON verdict per scenario. Prefer `waitForURL` / `waitFor` /
  `waitForResponse` over fixed sleeps.
- Capture exact UI strings (toast, inline error, heading). Toasts disappear in ~3s — read body text in a
  short polling loop right after the action, or screenshot immediately.
- To detect "no request sent", attach `page.on('request')` before the action and count matching URLs.
- A real double-click (`page.mouse.dblclick`) is the honest test for double-submit protection;
  synchronous `el.click()` x5 in one tick is a harsher stress test — report which one you used.
- Session tampering tests: build a fresh `browser.newContext()`, seed storage with `addInitScript`
  (guard it so it runs once), then navigate to a protected route.
- Two-tab tests: `context.newPage()` shares storage; a fresh `browser.newContext()` does not.
- Never read OTPs from a mailbox you cannot access — collect OTP-dependent scenarios, ask the user for
  codes once at the end of the run, one code at a time.

## Verdict pitfalls

- A scenario whose expectation contradicts another scenario in the same sheet (e.g. "trim spaces" vs
  "reject spaces"): verdict against THIS scenario's text, and note the conflict in the comment.
- Single-value data can hide filter/tab bugs — make sure the dataset has at least one item of each
  state before passing a filter scenario.
- Do not mark Pass from a negative check that never actually ran (e.g. a logout that did not confirm
  its dialog). Verify the precondition happened (URL, storage cleared) before judging the outcome.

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
