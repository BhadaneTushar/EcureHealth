# Bug Report: [BUG-MODULE-XXX]

## [Feature Name || Summary]

**Bug ID**: BUG-[MODULE]-[NUMBER]
**Reported by**: Bug Reporter Agent
**Date**: [Date]
**Test Case**: TC-[MODULE]-[NUMBER] (if applicable)

---

## Classification

| Field | Value |
|-------|-------|
| **Finding** | CONFIRMED_APPLICATION_BUG |
| **Reproduction** | REPRODUCED / REPRODUCED_BY_SOURCE / NOT_REPRODUCED / NOT_ATTEMPTED — [how / why] |
| **Severity** | S0 (Blocker) / S1 (Critical) / S2 (Major) / S3 (Minor) — [rationale] |
| **Priority** | P1 (Immediate) / P2 (High) / P3 (Medium) / P4 (Low) — [rationale] |
| **Type** | Functional / UI / API / Performance / Security |
| **Module** | [Module Name] |
| **Status** | Open / In Progress / Fixed / Verified / Closed |

## Traceability

| Field | Value |
|-------|-------|
| **Portal / Page / Feature** | [from project-context.md] |
| **Linked User Story** | [US-XXX] or UNRESOLVED — [what was searched] |
| **Acceptance Criterion** | [AC ref + quote] — AC_VIOLATION / OUTSIDE_DOCUMENTED_REQUIREMENTS / UNRESOLVED |
| **Duplicate Check** | NEW_FINDING / POSSIBLE_DUPLICATE / RELATED_BUT_DISTINCT — [matched IDs; scope searched; Jira searched yes/no] |

## Environment

| Field | Value |
|-------|-------|
| **Browser** | Chrome / Firefox / Safari / Edge [version] |
| **OS** | macOS / Windows / Linux [version] |
| **App Version** | [version or commit hash] |
| **Environment** | Local / Staging / Production |
| **Screen Resolution** | [if UI bug] |

## Summary
[One or two sentence description of the bug]

## Steps to Reproduce
1. [Navigate to specific page/URL]
2. [Perform specific action with specific data]
3. [Click specific button/element]
4. [Observe the issue]

## Expected Result
[What should happen when following the steps above]

## Actual Result
[What actually happens - include error messages verbatim]

## Evidence

### Error Logs
```
[Paste relevant console errors, stack traces, or server logs]
```

### API Request/Response (if applicable)
```
Request:
  Method: [GET/POST/PUT/DELETE]
  URL: [endpoint]
  Headers: [relevant headers]
  Body: [request body]

Response:
  Status: [status code]
  Body: [response body]
```

### Screenshot
`outputs/bug-report-agent/screenshots/BUG-[MODULE]-[NUMBER].png` (exactly one, validated) — or
`Not captured — [reason]` / `NOT_VISUAL — see logs / API evidence above`

## Root Cause Analysis

**File**: `[path/to/file.js]`
**Line**: [line number]
**Issue**: [Description of the code problem]

```javascript
// Problematic code
[paste the relevant code snippet]
```

- **Observed:** [what the evidence shows]
- **Concluded:** [what follows from the evidence]
- **Hypothesis:** [plausible but unverified — or none]
- **Root cause confidence:** CONFIRMED / LIKELY / UNCONFIRMED — [why; alternatives / open questions]

## Suggested Fix
```javascript
// Suggested fix
[paste the corrected code]
```

**Files to modify**:
1. `[path/to/file1.js]` - [what to change]
2. `[path/to/file2.js]` - [what to change]

## Impact Assessment
- **Users Affected**: [All users / Specific role / Edge case]
- **Feature Impact**: [What feature is broken or degraded]
- **Workaround**: [Is there a workaround? Describe it]
- **Related Issues**: [Links to related bugs if any]

## Additional Notes
[Any other relevant context, observations, or concerns]

## Quality Gate
Quality Gate: [n] PASS · [n] FAIL · [n] BLOCKED · [n] NOT_APPLICABLE — [list every FAIL / BLOCKED item with reason]

## Jira Filing Status
Not filed — awaiting approval. (After filing: the operation table from `jira-filing.md`.)
