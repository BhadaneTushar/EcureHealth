# Report Bugs — Checklist

## Agent: Catcher (Bug Reporter)

Mark every item **PASS** / **FAIL** / **BLOCKED** / **NOT_APPLICABLE** — never tick an item that was not
checked. FAIL and BLOCKED items carry a one-line reason and are listed in the report's **Quality Gate**
section and in the final message to the user. NOT_APPLICABLE needs a reason too (e.g. "API bug — not visual").
Missing evidence that genuinely does not apply is NOT_APPLICABLE with the limitation recorded, not FAIL.

Result line for the report: `Quality Gate: <n> PASS · <n> FAIL · <n> BLOCKED · <n> NOT_APPLICABLE` + the
FAIL/BLOCKED items. Any FAIL → fix it before delivery, or deliver with the FAIL shown.

### Evidence Gate & Classification
- [ ] Every finding classified: CONFIRMED_APPLICATION_BUG / TEST_MAINTENANCE_ISSUE / ENVIRONMENT_ISSUE / CONFIGURATION_ISSUE / INCONCLUSIVE_FINDING / DUPLICATE_OR_EXISTING_BUG
- [ ] Only CONFIRMED_APPLICATION_BUG findings have a full report; the rest are listed back with their evidence
- [ ] Reproduction status recorded honestly (REPRODUCED / REPRODUCED_BY_SOURCE / NOT_REPRODUCED / NOT_ATTEMPTED + why)
- [ ] No claim of a test run, reproduction, response or screenshot that did not happen in this run or the cited source
- [ ] Observed facts, evidence-supported conclusions and hypotheses are distinguished
- [ ] INCONCLUSIVE output (if any) is a `-PRELIMINARY.md`, labelled, with a "Needed to confirm" list, no BUG ID / DOCX / Jira offer
- [ ] Scenario Runner input: every failure's diagnosis is APPLICATION_FAILURE, its evidence files exist and were viewed, console/HTTP diagnostics reviewed, no secrets/PHI; flaky or blocked scenarios listed as not reported

### Failure Analysis
- [ ] Error message and stack trace analyzed
- [ ] Relevant source code reviewed (or "source not available" recorded)
- [ ] Root cause identified or narrowed down, with confidence CONFIRMED / LIKELY / UNCONFIRMED
- [ ] File/line, endpoint and response references were actually opened or observed in this run
- [ ] Bug classified (code bug / test issue / environment / requirement gap)

### Traceability
- [ ] Portal, module, page/feature and environment named (portal names from project-context.md)
- [ ] Linked user story established by evidence — or UNRESOLVED with what was searched
- [ ] Acceptance criterion quoted with basis AC_VIOLATION / OUTSIDE_DOCUMENTED_REQUIREMENTS — or UNRESOLVED
- [ ] Expected Result is sourced (story, AC, SRS, scenario) — never invented

### Duplicate Check
- [ ] Local reports, Known Issues and any input Jira key compared on steps, behavior, error/request signature and cause
- [ ] Result recorded per finding: NEW_FINDING / POSSIBLE_DUPLICATE / CONFIRMED_DUPLICATE / RELATED_BUT_DISTINCT, with matched IDs
- [ ] Search scope stated; Jira marked "not searched" unless it was searched

### Classification
- [ ] Severity assigned (S0-S3, per agent YAML Step 2 / shared.md) with evidence-based rationale
- [ ] Priority assigned (P1-P4) with its own rationale (not copied from severity)
- [ ] No unsupported claim of production impact, user count, data loss or exploitability

### Consolidation (One Page = One Report)
- [ ] Checked if multiple issues are on the SAME page/screen/drawer/form
- [ ] If yes and related → wrote ONE consolidated bug report with all issues under "Issues Found"
- [ ] Did NOT create separate BUG-MODULE-NNN files for related issues on the same page
- [ ] Unrelated same-page defect (different root cause AND fix owner, independently reproducible) → its own report, cross-referenced
- [ ] Report-level severity/priority = highest among grouped issues; each issue keeps its own severity + rationale

### Bug Report Content
- [ ] Title uses `Feature Name || Summary`
- [ ] Steps to reproduce are specific and reproducible (per issue if consolidated)
- [ ] Expected vs actual results clearly documented (per issue if consolidated)
- [ ] Environment details complete (browser, OS, version)
- [ ] Root cause analysis includes code references (or the limitation)
- [ ] Suggested fix provided (when possible)
- [ ] Test evidence included (logs, screenshots, API responses)

### Screenshot
- [ ] Exactly one screenshot `outputs/bug-report-agent/screenshots/BUG-{MODULE}-{NNN}.png`, name matches the BUG ID
- [ ] Capture exited 0; file exists and is non-empty; opened and shows THIS defect state
- [ ] No credentials, tokens, OTP, session IDs or real PHI/PII visible
- [ ] Capture failed / not visual → "Not captured — <reason>" or NOT_VISUAL recorded, other evidence kept; no `capture-debug/` file cited

### Output
- [ ] Bug ID follows BUG-MODULE-NNN format and is the next unused number for the module
- [ ] Output saved to outputs/bug-report-agent/ — `BugReport-{module}-{date}.docx` + `.md`
- [ ] DOCX opens/generates without error and matches the Markdown content
- [ ] No credentials, tokens or real sensitive client data in the report or logs

### Jira Logging (OPT-IN — DO NOT DEFAULT TO YES)
- [ ] Local bug report presented to user before ANY Jira action
- [ ] Asked user: "Want me to log it to Jira? (yes/no)"
- [ ] Received EXPLICIT affirmative in the current turn before calling any Jira MCP tool or curl
- [ ] If user said no / was silent / was ambiguous → stopped, did NOT touch Jira (mark the rest NOT_APPLICABLE)
- [ ] `.jira-approved` flag created only after approval
- [ ] Jira duplicate search ran (or BLOCKED reported); POSSIBLE / CONFIRMED duplicate → stopped and asked

### Jira Pre-Flight Checklist (verify ALL before API call)
- [ ] Summary uses `Feature Name || Description` format (NOT `[MODULE]` brackets)
- [ ] Description is ADF JSON with `strong`+`em` headings (NOT `heading` nodes or plain text)
- [ ] Description has only the template sections: NO Bug Details block (Bug ID, Classification, Reproduction, Severity, Priority, Type, Portal, Module, Page, Environment, Story, AC, Duplicate Check)
- [ ] Expected Result bullets have green text color `#006644`
- [ ] Actual Result bullets have red text color `#ff5630`
- [ ] Sections separated by `rule` nodes
- [ ] Issue Link type is `Causes` (NOT `Blocks`)
- [ ] Environment field is set (QA / Staging / Production) — NOT null
- [ ] Sprint assigned to current active sprint
- [ ] Priority mapped correctly (P1→Highest, P2→High, P3→Medium, P4→Low)
- [ ] Screenshot file exists and will be attached after issue creation

### Jira Post-Creation
- [ ] Jira issue created successfully (key returned by the create response)
- [ ] Screenshot attached to Jira issue
- [ ] User story linked with `Causes` link type
- [ ] Issue fetched back: attachment, link, sprint, environment present; labels empty
- [ ] No second create after a follow-up failure or an unknown create result
- [ ] Local bug report updated with Jira key (e.g., PROJ-XXX) and the `Jira Filing Status` table

### Governance
- [ ] `decision` events logged for classification, reproduction, duplicate result, severity/priority, story/AC, screenshot, Jira and quality-gate outcome — no secrets or PHI in log details
- [ ] Lessons recorded only for resolved failures with evidence (not for unverified hypotheses)
