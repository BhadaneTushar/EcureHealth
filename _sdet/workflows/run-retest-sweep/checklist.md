# Run Retest Sweep — Checklist

## Agent: Gatekeeper (Retest Agent)

### Phase 0: Prerequisites
- [ ] Mandatory prerequisites checked: Jira MCP, repo access, valid config, QA reachable, Playwright
- [ ] Optional integrations noted (Google Chat, XLSX writer) — missing ones disable only their feature
- [ ] On a mandatory failure: stopped before any ticket fetch, named the prerequisite, impact and fix
- [ ] No credential, token or webhook URL shown anywhere

### Phase 1: Load & Validate Configuration
- [ ] `retest config` run — errors, warnings and needs-confirmation items reported
- [ ] No missing value, branch mapping, status/transition name or project key guessed
- [ ] Config summary (secrets excluded) shown and **user confirmed**

### Phase 2: Fetch & Select Tickets
- [ ] Jira queried read-only with the configured/confirmed JQL and limited fields
- [ ] Table shows key, summary, priority, status, assignee, fix version, linked fix, repro steps, AC
- [ ] Zero tickets → stopped cleanly, nothing fabricated
- [ ] Exclusions recorded with reasons; **final selection confirmed by the user**
- [ ] `retest init` run (or `status` for a resumed run)

### Phase 3: Deployment Verification
- [ ] Fix commit/change identified and checked on the configured FE/BE branch
- [ ] DEPLOYED backed by QA-environment evidence (build_info / deploy_record / user_confirmed) — branch or merge alone was NOT accepted
- [ ] NOT_DEPLOYED / UNKNOWN tickets skipped with a reason, outcome kept NOT TESTED
- [ ] Deployment alerts sent only if notifications are configured

### Phase 4: Retest & Targeted Regression
- [ ] Fix diff analysed; root cause and impacted areas stated only where evidence supports them
- [ ] Original defect requirements (repro steps, expected/actual, AC) captured; gaps flagged, nothing invented
- [ ] QA login succeeded — or the sweep was halted (`retest halt`), partial report generated, untested tickets left NOT TESTED
- [ ] Original-defect validation: repro steps executed, defect absence AND expected behaviour verified
- [ ] Targeted regression checks recorded — performed and not performed (with reasons); no full-regression claim
- [ ] Result classification: each ticket PASS / FAIL / REGRESSION / BLOCKED / NOT TESTED, accepted by `retest record`
- [ ] Screenshots/logs saved under `outputs/retest-agent/evidence/{KEY}/` and verified on disk

### Phase 5: Jira Approval & Updates
- [ ] Current status and available transitions captured read-only (`snapshot`)
- [ ] `retest preview` shown in full: exact comments, attachments, transitions, regression issues, reasons
- [ ] **Jira approval: user explicitly approved the exact ops** (recorded with `approve`); rejected/unapproved ops not executed
- [ ] Changed content re-approved before execution
- [ ] `.jira-approved` flag created only after approval; agent-guard never bypassed; flag deleted afterwards
- [ ] Status rechecked after approval (`precheck`); concurrent changes reported
- [ ] Evidence verification: each executed op read back from Jira and marked SUCCESS with verification (else NOT VERIFIED / FAILED / SKIPPED)
- [ ] Partial ticket updates reported as PARTIAL; no completed op repeated on resume

### Phase 6: Report & Notify
- [ ] `retest report` run — Markdown written; XLSX reported only if verified on disk (else limitation stated)
- [ ] Report reconciliation: outcome totals and deployment totals each equal the selected tickets; excluded counted separately; "Totals reconciled: yes"
- [ ] Notification status: Chat summary DELIVERED / SKIPPED / FAILED reported separately from the sweep result
- [ ] Results and follow-up recommendations presented (report-bugs, write-automation-tests, environment/deploy actions) — nothing launched automatically
- [ ] Governance close: run_end logged, `.active-agent` and `.jira-approved` removed
