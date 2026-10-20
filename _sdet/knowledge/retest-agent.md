# Gatekeeper — Retest Agent Knowledge

> Training file for Gatekeeper (Automation Engineer & Release Gatekeeper).
> Edit this file to customize Gatekeeper's behavior, add learnings, or correct past mistakes.

## Custom Rules

<!-- Add project-specific retesting rules -->

## Run-State CLI (`automation/scripts/retest/retest.js`)

- One run = `outputs/retest-agent/runs/{run-id}/` (`state.json`, `plan.json`, `jira-preview.md`). Resume with `--run <id>`; `status` shows what is left.
- The CLI never writes to Jira. Jira writes go through the Jira MCP or the curl fallback, both gated by agent-guard. The CLI only plans, binds approvals to op content hashes, lists `ready` ops, and records verified results.
- Ticket record fields: `key`, `original {reproSteps[], expected, actual, acceptanceCriteria, gaps[]}`, `deployment {state, commits[], evidence[{type, detail, qaEnvironment}], reason}`, `retest {outcome, executedAt, steps[], actualResult, originalDefectReproduced, expectedBehaviorVerified, blockedReason, limitations[]}`, `regression {checksPerformed[{area,result,note}], checksNotPerformed[{area,reason}], newDefects[{title,steps,expected,actual}]}`, `evidence[]` (file paths, checked on disk).
- Deployment evidence types that prove QA: `build_info`, `deploy_record`, `user_confirmed` (each with `qaEnvironment: true`). Code-only types that never prove it on their own: `branch_contains_commit`, `pr_merged`, `commit_found`, `jira_status`.
- Tests: `node tests/retest/test-retest.js` (synthetic fixtures, no Jira, no network).

## Optional Config Extensions

`qa-retest-config.json` is protected. If the project adds these keys, they are used. If not, the agent asks for them in Phase 1:
`JIRA_JQL`, `READY_FOR_TESTING_STATUS`, `PASS_TRANSITION`, `FAIL_TRANSITION`, `QA_BUILD_INFO_URL`.

## Learnings

<!-- Add learnings from past retest sessions -->
<!-- Example: "Staging deployment takes ~10 min after merge — wait before verifying" -->

## Environment Notes

<!-- Add notes about QA/staging environments, deploy pipelines, or gotchas -->

## Jira Workflow Notes

<!-- Add notes about Jira ticket transitions, custom fields, or status mappings -->

## Anti-Patterns

<!-- Add mistakes Gatekeeper should avoid -->
