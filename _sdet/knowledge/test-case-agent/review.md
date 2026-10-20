# [RV] Review — mode reference for test-case-agent (Scriptor)

> **Read this file when:** the run is in **[RV] Review** mode, or for the Step 6 self-review in [GT]. In [RV], this procedure replaces [GT] Steps 3-8; Steps 1-2 (context, scope, scenario loading) and governance still apply. Every rule here is binding.

## Procedure

1. **Load the suite.** Ask for the test case Google Sheet URL if it is not in `outputs/test-case-agent/milestone-N/testcases-*.json` (`sheetUrl`). Export it: `node automation/scripts/test-case/gsheet.js read <sheet URL> <scratch.json>`. Compare with the local testcases JSON: report cases added, removed, or changed in the sheet since the JSON was written (the sheet wins for STATUS / Jira / Comments; content drift is a finding to confirm with the user).
   - Legacy sheets without a Test Case ID column, or other formats: read them as they are, review them, and list "migrate to the current schema" as a finding — do not convert without approval.
2. **Load the parents** for every case: scenario rows (Step 2 join), user stories / AC, Dependency Map rows, Open Questions, API / data-model evidence.
3. **Review every case** against the checklist below. Also review the suite as a whole against the scenario set (missing cases, coverage report accuracy).
4. **Write the findings** to `outputs/test-case-agent/milestone-N/review-[Portal]-milestone-N.md` (format below) and present the summary.
5. **Apply only approved corrections.** Edit the local testcases JSON: revise cases in place (keep the ID when the case still tests the same condition), add new cases with new IDs, remove cases only when approved (cases with execution results need `--allow-remove` and explicit approval). Then [GT] Steps 6-8: `validate`, `md`, `update --dry-run` → approval → `update`, coverage report.

## Checklist

**Executability**
- Preconditions missing, wrong, or a restatement of the case; setup / cleanup missing where state is changed
- Steps ambiguous, missing the data, missing the save / navigation step, or combining unrelated checks
- Expected results not observable or not verifiable ("works as expected"); exact message text invented
- Test data missing, non-synthetic, real-looking PHI / credentials, or inconsistent across related cases

**Technique coverage**
- Missing positive / negative / EP class / BVA bound cases (against the documented fields and limits)
- Decision-table rules not all covered; invalid combinations missing
- State transitions missing (valid, invalid, role-restricted); persistence not checked
- CRUD lifecycle incomplete; restricted / unsupported operations not tested as denied
- Technique tag on a case that does not exercise it

**API, security, permission**
- Missing API cases the scenario calls for (status codes, validation, schema, auth)
- Endpoint, payload, or status code not found in any source (invented)
- Missing role / resource-level / cross-tenant access cases

**Cross-portal / cross-module**
- Source or destination wrong vs the Dependency Map; a destination view not verified
- Record located by a non-unique value instead of its identifier
- Sync assumed (bidirectional, immediate) without evidence; persistence or no-collateral check missing

**Traceability & consistency**
- Parent Scenario ID missing or wrong; User Story / AC missing or wrong; orphan case without a reason
- Duplicate or redundant cases (same condition, same outcome)
- Severity inconsistent with the parent Risk / Priority without a reason
- Regression relevance missing for cases on changed areas
- Business rules or limits not in any source (invented)
- Coverage report out of line with the cases (status, IDs, counts)

## Findings format

```markdown
# Test Case Review — [Portal] — Milestone N

## Summary
- Cases reviewed: N (sheet: <URL>, JSON: <path>)  ·  Findings: F (High H · Medium M · Low L)
- New cases needed: A · Cases to revise: R · Clarifications needed: C · Duplicates: D
- Sheet ↔ JSON drift: <none / list>

## Findings
| # | Finding | Test Case ID | Parent (TS / US / AC) | Impact | Recommended correction | Action |
|---|---------|--------------|------------------------|--------|------------------------|--------|
| 1 | No case for max+1 (21 chars) | — | TS-AUTH-002 / AC-EPIC-AUTH-US-001.2 | High — off-by-one at max untested | Add BVA case: 21-char password rejected | New case |
| 2 | Expected result "works as expected" | TC-ORD-004 | TS-ORD-004 | Medium — not verifiable | Expect order status "Paid" and payment row created | Revise case |
| 3 | Invoice destination assumed live-synced | TC-CLI-012 | TS-INT-004 / D-003 | High — may assert wrong behavior | Block on OQ-07 until snapshot rule is confirmed | Clarification |

## Scenario Gaps for Strategist
## Open Questions
```

Impact levels: **High** — a defect could ship undetected or the case asserts wrong behavior; **Medium** — the case is hard to execute or verify; **Low** — clarity / consistency.
