# Run Retest Sweep — Instructions

## Agent: Gatekeeper (Retest Agent)

Follow these phases in strict order. Do NOT skip or reorder phases, and do NOT bypass a gate.

**Ground rules for the whole sweep**

- **Evidence or it didn't happen.** Never fabricate test results, screenshots, deployment confirmation, report files or notifications. Missing evidence is reported as missing.
- **No secrets anywhere.** Never print, echo or paste credentials, tokens, `QA_PASSWORD` or the webhook URL into messages, reports, Jira comments, Chat messages or command lines. The CLI below redacts them for you.
- **No Jira write without approval of the exact content** (Phase 5). Approval of the config, the ticket list or the sweep itself is NOT approval to write to Jira.
- **Run-state CLI:** `node automation/scripts/retest/retest.js <command>` (referred to below as `retest`). It validates, records, plans and reports. It never writes to Jira. You do the Jira writes through the Jira MCP (or the curl fallback), which `agent-guard` gates.
- Synthetic data only in any test fixture. The user names the test environment. Never write to stage, UAT or prod without explicit confirmation.

---

## Phase 0: Prerequisites

Check each prerequisite. **Mandatory** ones block the sweep. **Optional** ones only disable their feature.

| Prerequisite | Type | How to check |
|---|---|---|
| Jira MCP connected and authorised | Mandatory | Read-only fetch of one known ticket (`jira_get`) |
| Repo access for the configured FE/BE repos | Mandatory | Git MCP, or the local clone paths from `project-context.md` → Tech Stack: `git log -1` on the mapped branch |
| `qa-retest-config.json` valid | Mandatory | `retest config` exits 0 |
| QA environment reachable | Mandatory | Login page loads (HTTP 2xx/3xx, no browser error page) |
| Playwright and browsers available | Mandatory | `automation/node_modules/playwright` exists and Chromium launches (`node automation/scripts/scenario-runner/session.js <role>` smoke check) |
| Google Chat webhook | Optional | `retest config` → "Google Chat: configured". Used only when the user asks for a Chat message |
| Python `openpyxl` or the npm `xlsx` package | Optional | Needed for the XLSX report. Without it, the Markdown report is the complete record |

If a **mandatory** prerequisite fails:

1. **STOP** before fetching or modifying any ticket.
2. Name the missing prerequisite and its impact (for example, "cannot verify deployment without repo access").
3. Give the corrective action. `qa-retest-config.json` is a protected file, so ask the user to fill it.
4. Do not say the sweep has started or completed.

---

## Phase 1: Load & Validate Configuration

1. Run `retest config` (add `--config <config_path>` if one was provided). It checks:
   - Jira project key, the JQL (structure), the Ready for Testing status, and the pass/fail transitions
   - QA URL; FE/BE repo + branch mappings (a half-filled pair is an error and is never guessed)
   - Authentication: config credentials, or role credentials in `automation/.env` (presence only, values never read out)
   - Deployment-evidence source (`QA_BUILD_INFO_URL`, optional), notifications, and output paths
   - Placeholders (`REPLACE_WITH…`, `[…]`, `<…>`, empty) count as missing
2. Optional keys the config may carry: `JIRA_JQL`, `READY_FOR_TESTING_STATUS`, `PASS_TRANSITION`, `FAIL_TRANSITION`, `QA_BUILD_INFO_URL`. Anything the CLI lists under `needsConfirmation` **must be asked of the user**. Never assume names like "Done" or "Reopen".
3. If `errors` is non-empty, report each error and its fix, then STOP.
4. **Present the configuration summary table** (the CLI's `summary`, which excludes secrets) plus any warnings and the values the user still needs to confirm.
5. **⏸ WAIT for explicit user confirmation** before Phase 2.

---

## Phase 2: Fetch & Select Tickets

1. Ask the user whether to **fetch from Jira** (all, or only tickets assigned to them) or to use **specific ticket keys/links** they provide.
2. Run the configured or confirmed JQL **read-only** through the Jira MCP. Limit the fields (`fields=summary,status,priority,assignee,fixVersions,description,…`).
3. Show the table:

   | # | Key | Summary | Priority | Status | Assignee | Fix version | Linked branch/commit | Repro steps | Acceptance criteria |
   |---|---|---|---|---|---|---|---|---|---|

   Mark missing repro steps or AC as "not in ticket". Do not fill them in.
4. If the query returns **no tickets**, say so and STOP cleanly. No report, no fabricated results.
5. Let the user exclude tickets and record a reason for each.
6. **⏸ WAIT for explicit confirmation of the final selection.** Do not modify Jira here.
7. Write the selection to `outputs/retest-agent/runs/tickets-<date>.json`:
   `{ "selected": [{key, summary, priority, status, assignee, fixVersion, linkedFix}], "excluded": [{key, summary, reason}] }`
   Then run `retest init --tickets <file> [--pass-transition "<confirmed>" --fail-transition "<confirmed>"]`. Keep the printed `runId`.
   - **Resume:** if `resume_run_id` was given, skip `init` and run `retest status --run <id>`. Continue only the work that is not done yet.

---

## Phase 3: Verify Deployment

A commit on a branch, or a merged PR, does **not** prove the fix is in QA.

For each selected ticket:

1. Find the fix commit or change: the Jira dev panel, linked branch/PR, or the commit hash in the ticket.
2. Check that it is on the configured FE and/or BE branch (Git MCP or the local clone).
3. Establish whether the **deployed QA build** contains it, using one of:
   - `build_info`: the QA build-info/version endpoint (`QA_BUILD_INFO_URL`) shows the commit, or a build that includes it
   - `deploy_record`: a CI/CD or release record of a deployment of that commit/build **to the configured QA environment**
   - `user_confirmed`: the user explicitly confirms, with the build/version they checked
4. Assign a state:
   - `DEPLOYED`: at least one evidence item above with `qaEnvironment: true`
   - `NOT_DEPLOYED`: evidence shows QA runs a build without the fix
   - `UNKNOWN`: the evidence can't settle it (no linked commit, no build info, branch not accessible)
5. Record it: `retest record --run <id> --file <ticket.json>` with
   `{ "key": "...", "deployment": { "state": "...", "commits": [{repo, sha, branch}], "evidence": [{type, detail, qaEnvironment}], "reason": "..." } }`
   The CLI **refuses** `DEPLOYED` when the only evidence is code-level (branch or merge).
6. For `NOT_DEPLOYED` and `UNKNOWN`: skip functional retesting. The outcome stays `NOT TESTED`, never PASS or FAIL. Record the reason and tell the user in the terminal (no automatic Chat alert).
7. Continue with the other tickets unless a global prerequisite has failed.

---

## Phase 4: Retest & Targeted Regression

For each `DEPLOYED` ticket:

### 4.1 Analyze the fix
Read the fix diff and the linked issue. Note the defect, the root cause **only where the diff supports it**, and the changed files. Note the impacted modules, components, APIs, shared components and cross-portal dependencies (portal names come from `project-context.md`). From these, pick the areas that need targeted regression. Save `evidence/{KEY}/code-diff.md`. Do not invent a root cause or an impacted area.

### 4.2 Preserve the original defect requirements
Capture the original description, repro steps, expected and actual results, AC, environment and linked requirements in `original`. These are the **primary retest criteria**. If something critical is missing or contradictory, add it to `original.gaps` and flag it. Never invent AC or expected results.

### 4.3 Authenticate to QA
Log in with a Playwright probe script that uses `automation/scripts/scenario-runner/session.js`, which reads credentials from `automation/.env`. Fallback: read `QA_USERNAME`/`QA_PASSWORD` from the config **inside the script**. Never type the password through a Playwright MCP call or print it.

**If login fails, the whole sweep stops:**
1. Save a screenshot and `outputs/retest-agent/login-failure-report.md` (no credentials in it).
2. Run `retest halt --run <id> --reason login_failure --detail "<diagnostic, no secrets>"`. Untested tickets stay `NOT TESTED`, and no PASS/FAIL can be recorded after this.
3. Do not test any more tickets, and do not transition untested tickets.
4. Run `retest report --run <id>` to produce the partial report (status `INCOMPLETE`), report the login failure in the terminal, and halt.

### 4.4 Reproduce and verify the original defect
Run the original repro steps. Check **both**: (a) the original failure no longer happens, and (b) the expected behaviour actually happens. A page load, a 200 response, or "no visible error" is **not** proof. Capture screenshots (`fix-verified.png` / `bug-still-present.png`) and console/network logs under `outputs/retest-agent/evidence/{KEY}/`.

### 4.5 Targeted regression
Run the checks chosen in 4.1. Record each one in `regression.checksPerformed` (`{area, result: OK|FAILED, note}`), and every check you chose but did not run in `regression.checksNotPerformed` (`{area, reason}`). Call it "targeted regression". Never claim full regression coverage.

### 4.6 Assign the outcome and record it
| Outcome | Meaning | The CLI requires |
|---|---|---|
| `PASS` | Defect no longer reproducible and expected behaviour verified | DEPLOYED, repro steps, `originalDefectReproduced: false`, `expectedBehaviorVerified: true`, expected result, evidence file on disk, no failed regression check |
| `FAIL` | Original defect still reproducible | `originalDefectReproduced: true`, evidence |
| `REGRESSION` | The fix broke something else | `regression.newDefects[]` (title, steps, expected, actual), kept separate from the original defect, plus evidence |
| `BLOCKED` | Couldn't complete (environment, access, dependency, test data) | `retest.blockedReason` |
| `NOT TESTED` | No functional verification | — |

`retest record --run <id> --file <ticket.json>` with `retest: {outcome, executedAt, steps, actualResult, originalDefectReproduced, expectedBehaviorVerified, blockedReason, limitations[]}`, `regression`, `original`, and `evidence: [paths]`. The CLI checks that every evidence path exists and refuses records that don't meet the rules above. Fix the record; never weaken the outcome rules.

A failure specific to one ticket (data, page, flakiness) → record `BLOCKED` with the reason and continue. Only global blockers (login, environment down) stop the sweep.

---

## Phase 5: Prepare & Execute Approved Jira Updates

**Approval-gated. No comment, attachment, transition, reopen or new issue goes to Jira before the user approves those exact operations and their content.**

### 5.1 Prepare the change preview
1. For each ticket with a PASS/FAIL/REGRESSION/BLOCKED outcome, read its current status and **available transitions** read-only (Jira MCP `GET …/issue/{key}?fields=status` and `GET …/issue/{key}/transitions`). Then run `retest snapshot --run <id> --ticket <KEY> --status "<status>" --transitions "<name1>,<name2>"`.
2. Run `retest preview --run <id>`. This writes `runs/<id>/jira-preview.md` and `plan.json`. For each op it gives the exact comment text, the files to attach (only verified evidence), the transition, any proposed new regression issue, the reason, and a content hash. Defaults:
   - `PASS`: attach evidence + comment, then the confirmed pass transition
   - `FAIL`: attach + comment, then the confirmed fail/reopen transition **only if Jira offers it** for this ticket (otherwise comment only, noted)
   - `REGRESSION`: same as FAIL, plus a **separate** proposed new Bug (`create_issue`)
   - `BLOCKED`: comment only, never a transition, approved by op id only
   - `NOT TESTED` / `NOT_DEPLOYED` / `UNKNOWN`: no Jira change
3. Show the user the full preview, grouped by ticket: the comments verbatim, the attachments, the transitions, the regression-issue details and the reasons.

### 5.2 Wait for explicit approval
**⏸ Ask the user to approve the proposed Jira changes.** Then record exactly what they approved:
- everything that may be bulk-approved → `retest approve --run <id> --all` ("all" never includes BLOCKED comments or new issues)
- a subset → `retest approve --run <id> --ops <op-id>,<KEY>,…`
- rejected → `retest approve --run <id> --reject` → make **no** Jira changes

If anything in the preview changes after approval, re-run `preview` and show the changed ops again. Ops whose hash changed show up as `needsReapproval` and cannot run until they are approved again.

### 5.3 Execute the approved changes safely
1. After approval, create `outputs/_system/flags/.jira-approved` (the governance flag that `agent-guard` checks, valid for 60 min). Never bypass, disable or work around the hook.
2. For each approved ticket, re-read its status read-only, then run `retest precheck --run <id> --ticket <KEY> --status "<current>"`. If the status changed since the preview, that ticket's ops are blocked. Report it, and ask again if needed.
3. `retest next-ops --run <id>` → run **only** the ops listed under `ready`, in order (attachments → comment → transition; a transition is only ready after its comment and attachments succeed).
   - Use the Jira MCP first. If it fails, retry once, then use the repo's approved curl fallback (`JIRA_EMAIL` / `JIRA_API_TOKEN` from `.env`, never printed). The same hook gates both paths.
   - A `create_issue` op runs only if the user approved that op id.
4. **Verify each write** by reading it back: the comment is present (it carries the run marker `[gatekeeper-retest:<run-id>]`), the attachment is listed, the status changed, or the new issue exists and is linked. Then run
   `retest mark-op --run <id> --op <op-id> --status SUCCESS --verified "<what you read back>"`.
   If there is no read-back, it is recorded as `NOT VERIFIED`. Failures → `FAILED`; ops deliberately not run → `SKIPPED`.
5. If a transition is unavailable, the ticket changed concurrently, an attachment fails, or any op fails, report the actual per-op result. A ticket with only some successes is `PARTIAL`, never "updated".
6. **Resume:** `next-ops` never returns an op already marked SUCCESS. Before re-running a comment op whose earlier status is unknown, search the ticket's comments for the run marker, so you never post a duplicate.
7. Delete `outputs/_system/flags/.jira-approved` when the writes are done.

---

## Phase 6: Report & Notify

1. Run `retest report --run <id>`. It writes:
   - `outputs/retest-agent/retest-report-{date}.md`: the run id, date, QA environment, config summary (no secrets), selected/excluded/processed tickets, deployment results and evidence, retest outcomes, original defect and expected behaviour, actual behaviour, targeted regression (done and not done), evidence paths, missing evidence, proposed/approved/verified Jira ops, skipped/blocked/untested tickets with reasons, sweep status, limitations, and follow-up actions.
   - `outputs/retest-agent/RetestReport-{date}.xlsx` (sheets: Summary, Ticket Details, Jira Actions, Action Items), built from the **same rows** as the Markdown. It is reported only if the file is verified on disk. Otherwise the Markdown says it was not generated, and why.
   - If a different run already wrote today's report, the run id is appended to the file name.
2. **Reconciliation:** the totals for PASS, FAIL, REGRESSION, BLOCKED and NOT TESTED are counted separately from DEPLOYED, NOT_DEPLOYED and UNKNOWN, and excluded tickets are counted on their own. Every selected ticket is counted exactly once in each group. If `Totals reconciled` is not "yes", fix the records before presenting.
3. **Google Chat (only on request):** never automatic. If the user asks for a Chat summary, show the exact text and get approval first. `retest notify --run <id> --kind summary` sends the sweep status, counts, skipped/blocked keys, verified Jira op counts and the report path. It is `DELIVERED` only on HTTP 2xx, `SKIPPED` when not configured, and `FAILED` otherwise. A notification failure is reported separately and never changes the sweep outcome.
4. **Present the results to the user:** the summary table, per-ticket outcomes, the per-op Jira results, the notification result (if one was requested), and these follow-up recommendations:
   - FAIL / REGRESSION with confirmed defects → `report-bugs` (Bug Report Agent)
   - Verified fixes (PASS) → `write-automation-tests` (Automation Agent)
   - BLOCKED / NOT_DEPLOYED / UNKNOWN → the environment, deployment, access or config action required

   These are recommendations only. Do not launch another workflow, file new bugs, or change Jira beyond the approved ops.
5. Governance close: log `run_end`, delete `.active-agent` and any leftover `.jira-approved`.
