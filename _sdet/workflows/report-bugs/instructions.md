# Report Bugs — Instructions

## Agent: Catcher (Bug Reporter)

Follow these steps in order to analyze a failure and produce a structured bug report.

---

## Step 1: Analyze Failure

1. **Read the error message and stack trace** provided in the `error_output` input.
2. **Read relevant source code** if `source_code` input is provided, or locate the file referenced in the stack trace.
3. **Identify the root cause** by tracing the error through the code path:
   - Pinpoint the exact line or function where the failure originates.
   - Determine whether it is a thrown exception, assertion failure, timeout, or unexpected state.
4. **Classify the failure type**:
   - **Code Bug** — Defect in application source code (frontend or backend).
   - **Test Issue** — Problem with the test itself (flaky selector, wrong assertion, stale data).
   - **Environment Issue** — Infrastructure, configuration, or deployment problem.
   - **Requirement Gap** — Missing or ambiguous requirement causing undefined behavior.
5. **Check reproducibility**:
   - If steps are provided, mentally walk through them against the code.
   - Note whether the bug appears deterministic or intermittent.
   - Reproduce when the test environment and tools allow it, and record the status honestly:
     `REPRODUCED` / `REPRODUCED_BY_SOURCE` / `NOT_REPRODUCED` / `NOT_ATTEMPTED` (+ why). A walk-through
     against the code is NOT a reproduction.
6. **Evidence Gate** (agent YAML step_1) — classify every finding before writing anything:
   `CONFIRMED_APPLICATION_BUG` (full report) · `TEST_MAINTENANCE_ISSUE` · `ENVIRONMENT_ISSUE` ·
   `CONFIGURATION_ISSUE` (listed back, not reported) · `INCONCLUSIVE_FINDING` (optional
   `BugReport-{module}-{date}-PRELIMINARY.md`, labelled, with "Needed to confirm"; no BUG ID / DOCX / Jira) ·
   `DUPLICATE_OR_EXISTING_BUG` (cite the existing key). A failed test alone never makes a bug. Keep observed
   facts, conclusions and hypotheses apart; never invent test runs, responses, paths or line numbers.
7. **Duplicate Check** (agent YAML step_1) — compare with `outputs/bug-report-agent/BugReport-*.md`, the
   Known Issues list and any Jira key in the input on steps, behavior, error/request signature and cause.
   Record `NEW_FINDING` / `POSSIBLE_DUPLICATE` / `CONFIRMED_DUPLICATE` / `RELATED_BUT_DISTINCT` and the scope
   searched (Jira is not searched until Step 5 approval). A matching title alone is never a duplicate.
8. **Scenario Runner input** (`outputs/scenario-runner-agent/<run>/failed-scenarios.md` / `.json`) — check the
   Runner's evidence for each failure before writing it up:
   - Diagnosis is APPLICATION_FAILURE. Single-observation / needsReview → reproduce first. Flaky, page not
     ready, session, environment or locator outcomes are not bugs: report them back as "not reported".
   - Every Evidence path exists; view the `.png` and `.aria.yml` and confirm they show the Actual state.
   - Use Page URL, Console errors, Failed requests and HTTP errors as technical evidence.
   - Keep the Runner's steps, Expected and exact Actual text; confirm no password, token, OTP or real PHI.
   - Reuse the Runner screenshot as the one bug screenshot only if it clearly shows the defect; else recapture.
   - Map the other diagnoses with the table in agent YAML step_1 (e.g. `LOCATOR_OR_AUTOMATION_FAILURE` →
     `TEST_MAINTENANCE_ISSUE`, `TEST_DATA_FAILURE` → `CONFIGURATION_ISSUE`, `UNRESOLVED` → `INCONCLUSIVE_FINDING`).
9. **Explorer input** (`outputs/exploratory-test-agent/session-<id>/`, agent YAML Source E) — the user names the
   session id and finding id(s) (`F-NN`); read that block under `## Bugs` in `session-notes-session-<id>.md`
   (or `findings[]` in `session-state.json`):
   - Only `type: Bug` findings are reportable. An Issue is listed back as "not reported (Issue: <uncertainty>)".
   - Keep the Explorer's steps, Expected + cited source, exact Actual, environment and note refs; open every
     evidence path listed. `single-observation` → reproduce before filing.

---

## Step 2: Classify Bug

Assign each of the following attributes with a brief justification:

### Severity
| Level | Label    | Definition |
|-------|----------|------------|
| S0    | Blocker  | System crash, data loss, no workaround, blocks release |
| S1    | Critical | Major feature broken, workaround exists but painful |
| S2    | Major    | Feature partially broken, acceptable workaround exists |
| S3    | Minor    | Cosmetic, typo, edge case with minimal user impact |

### Priority
| Level | Label     | Definition |
|-------|-----------|------------|
| P1    | Immediate | Fix before next deployment |
| P2    | High      | Fix within current sprint |
| P3    | Medium    | Fix within next sprint |
| P4    | Low       | Fix when convenient |

Scales are defined once in `_sdet/knowledge/shared.md`; severity and priority are separate axes. Base each
rationale only on evidenced impact, workflow, scope, data integrity, security, workaround and frequency —
write "not established" rather than inferring user counts, data loss or exploitability.

### Type
Assign one: **Functional** | **UI** | **API** | **Performance** | **Security**

### Module
Identify the application module (e.g., Auth, Dashboard, Payments, Reports, User Management).

---

## Step 3: Create Bug Report

### Consolidation Rule (READ FIRST)

**One page = one bug report.** If multiple issues are found on the same page, screen, drawer, form, or modal, DO NOT create separate bug reports for each issue. Instead:

- Write a **single consolidated bug report** for that page.
- List every issue inside an **"Issues Found"** section as numbered items (Issue 1, Issue 2, …).
- Use ONE `BUG-MODULE-NNN` ID for the whole report.
- Use the **highest** severity and priority among the grouped issues as the report-level severity/priority.
- Each issue inside the report still gets its own Steps / Expected / Actual / Technical Analysis / Evidence,
  and its own severity + rationale where it differs.

**When to split into separate reports:**
- Issues are on **different pages** within the same module → separate reports.
- Issues are in **different modules** → separate reports.
- Same page, but a defect with a **different root cause and fix owner** that is independently reproducible →
  separate report, cross-referenced.
- When in doubt → consolidate.

### Traceability (value or explicit `UNRESOLVED`)
Portal / module / page / environment (from `project-context.md`), linked user story and the violated
acceptance criterion with basis `AC_VIOLATION` / `OUTSIDE_DOCUMENTED_REQUIREMENTS` / `UNRESOLVED`. Link a story
only when its scope covers the failing behavior; never invent a requirement to justify a bug.

### Template

Use the `bug-report-template.md` template if available. If not, structure the report with the following sections:

### 3.1 Title
Write a clear, descriptive title in the format:
```
Feature Name || Brief description of the defect
```
Example: `Login || Fails with valid credentials when MFA is enabled` (never `[MODULE]` brackets — see agent YAML)

### 3.2 Environment
- **Application Version / Branch**: (e.g., `develop`, commit hash)
- **Browser**: (e.g., Chrome 120, Firefox 121)
- **OS**: (e.g., Windows 11, macOS 14)
- **Environment**: (e.g., QA, Staging, Production)
- **Test Framework**: (e.g., Playwright 1.40, Cypress 13)

### 3.3 Severity & Priority
State the assigned severity and priority with one-line justifications.

### 3.4 Steps to Reproduce
Number each step precisely. Include:
- Preconditions
- Exact input values
- Exact navigation path
- Exact button or element interactions

### 3.5 Expected vs Actual Results
| | Description |
|---|---|
| **Expected** | What should happen according to requirements |
| **Actual** | What actually happens, including error messages |

### 3.6 Root Cause Analysis
- Reference specific code files and line numbers (only ones opened in this run).
- Explain the logic flaw or missing condition.
- Include relevant code snippets (keep brief).
- End with `Root cause confidence: CONFIRMED | LIKELY | UNCONFIRMED — <why>` plus alternatives / open
  questions for LIKELY and UNCONFIRMED. Repo unavailable → say so and analyze observed behavior only.

### 3.7 Suggested Fix
When possible, recommend a fix:
- Code change with specific file and function.
- Configuration change.
- Data fix.

### 3.8 Test Evidence
Attach or embed:
- Error logs and stack traces.
- Exactly one screenshot `screenshots/BUG-{MODULE}-{NNN}.png` (if UI bug), validated per agent YAML Step 4 —
  or `Not captured — <reason>` / `NOT_VISUAL` with the other evidence kept.
- API request/response payloads (if API bug).
- Test output logs.
- Scenario Runner input: the Runner evidence paths, scenario ID, page URL, console errors and HTTP errors.

---

## Step 4: Output

1. **Assign Bug ID** using the format: `BUG-MODULE-NNN` (e.g., `BUG-AUTH-001`).
   - Increment the number by checking existing reports in `outputs/bug-report-agent/` (highest NNN for the
     module + 1; never reuse an ID).
   - Run `checklist.md` and paste the PASS / FAIL / BLOCKED / NOT_APPLICABLE result into the report's
     **Quality Gate** section.
2. **Save the report**:
   - Markdown: `outputs/bug-report-agent/BugReport-{module}-{date}.md`
   - DOCX (if conversion script available): `outputs/bug-report-agent/BugReport-{module}-{date}.docx`
3. **Create summary report** if multiple bugs are being reported in one session:
   - `outputs/bug-report-agent/BugSummary-{date}.md` with a table of all bugs, their IDs, severities, and statuses.
4. **Notify relevant agents** via handoff suggestions:
   - S0/S1 bugs: Suggest the user run a strategy impact assessment (e.g. /risk-analysis-agent).
   - Test-related bugs: Suggest handoff to Automator (Automation Agent) for test fixes.

---

## Step 5: Jira Logging — OPT-IN ONLY (DO NOT RUN BY DEFAULT)

**The default bug report workflow ENDS at Step 4.** Do NOT touch Jira unless the user has
explicitly approved it in the current turn.

### Rules
1. After Step 4, present the local report path and ask ONCE:
   > Bug report ready at `outputs/bug-report-agent/<file>`. Want me to log it to Jira? (yes/no)
2. **Do not call any Jira MCP tool, and do not run any `curl` command against `$JIRA_URL`,
   until the user replies with an explicit affirmative** ("yes", "go ahead", "log it", "push it").
3. Silence, ambiguity, or a tangential reply is NOT approval — ask again or stop.
4. Approval for a previous bug does NOT carry over. Each bug needs its own explicit approval.
5. If the user says "no", "not yet", "hold", "wait", or anything non-affirmative → STOP. Keep
   the local report only. Do not retry, do not auto-escalate.

### Only after explicit approval
- Create `outputs/_system/flags/.jira-approved`, then follow `_sdet/knowledge/bug-report-agent/jira-filing.md`.
- Run the read-only Jira duplicate search first; a possible or confirmed duplicate → stop and ask.
- Create the Jira issue via the project's Jira MCP server (configured in `.mcp.json`) (or fall back to `curl` with
  credentials from `automation/.env`).
- Link the bug to the related user story (issue link type: `Causes`).
- Attach screenshots from `outputs/bug-report-agent/screenshots/` to the Jira ticket.
- Fetch the issue back and verify attachment, link, sprint, environment, no labels.
- Update the local bug report with the Jira ticket key and the `Jira Filing Status` table.
- Announce: `Bug logged to Jira: PROJ-XXX` — only with a returned key, plus any FAIL/BLOCKED follow-up. Never
  create a second issue because a follow-up failed.
