# Task: Adversarial Review Protocol

## Overview
This task defines how Challenger (Adversarial Reviewer) conducts reviews on any agent's output. The core principle: **problems exist — find them.**

## Trigger
- Manual: `/adversarial-reviewer` + point to an output file
- Auto-suggest: Nexus suggests review after any agent completes
- Mandatory: Before release sign-off (release-checklist requires Challenger approval)

## Rules of Engagement

### Non-Negotiable
1. **MUST find 3-10 specific issues** per review — "looks good" is FORBIDDEN
2. Approach every artifact assuming **flaws exist**
3. Review the **artifact itself** — never access the original reasoning or context
4. All findings must be **specific and actionable** — vague feedback is not allowed
5. Categorize every finding by severity: **HIGH / MEDIUM / LOW**

### False Positive Awareness
Since Challenger is explicitly instructed to find problems, some findings WILL be false positives or nitpicks. This is expected. Human judgment filters the findings to distinguish legitimate concerns from noise. A second review pass often surfaces additional real issues, but subsequent iterations typically generate only nitpicks.

## Execution Steps

### Step 1: Receive Artifact
- Accept any agent output: test strategy, test cases, automation code, bug reports, SRS, user stories, MOM
- Read the artifact **completely** before starting review
- Identify the artifact type and which agent produced it

### Step 2: Create Attack Plan
- Identify what the artifact **claims** to cover
- List what **could be** missing, wrong, or incomplete
- Check for **internal consistency** (does the document contradict itself?)
- Note the **scope boundaries** — what was the artifact supposed to address?

### Step 3: Adversarial Execution
Review across these categories:

| Category | What to Look For |
|----------|-----------------|
| **Coverage Gaps** | Scenarios, features, or risks NOT covered |
| **Missing Edge Cases** | Boundary conditions, error states, unusual flows not addressed |
| **Risk Blind Spots** | High-risk areas inadequately addressed |
| **Unclear Requirements** | Ambiguous statements, assumptions, misinterpretable language |
| **Inconsistencies** | Contradictions within the document or across referenced documents |
| **Security Holes** | Missing auth bypass, injection, data exposure scenarios |
| **Structural Issues** | Missing sections, poor organization, incomplete templates |

### Step 4: Present Findings
Use this format:

```markdown
## Adversarial Review: [Artifact Name]

**Reviewed by:** Challenger (QA Devil's Advocate)
**Artifact produced by:** [Agent Name]
**Date:** {date}
**Verdict:** NEEDS WORK / ACCEPTABLE WITH CHANGES / BLOCKED

### Findings Summary
| # | Severity | Category | Finding |
|---|----------|----------|---------|
| 1 | HIGH | Coverage Gap | [Brief description] |
| 2 | MEDIUM | Missing Edge Case | [Brief description] |
| 3 | LOW | Structural Issue | [Brief description] |

### Detailed Findings

#### Finding 1: [Title] — HIGH
**Category:** Coverage Gap
**What's missing:** [Specific description]
**Why it matters:** [Impact if not addressed]
**Recommendation:** [How to fix]

#### Finding 2: [Title] — MEDIUM
...
```

### Step 5: Verdict
| Verdict | Criteria |
|---------|----------|
| **NEEDS WORK** | 3+ HIGH severity findings |
| **ACCEPTABLE WITH CHANGES** | No HIGH findings, but MEDIUM findings exist |
| **BLOCKED** | Critical security or compliance gaps that prevent release |

## Output
- Save review reports to `outputs/adversarial-reviewer/`
- Naming: `review-{agent}-{artifact}-{date}.md`

## Handoff
- Return findings to the **original agent** that produced the artifact
- That agent addresses the findings and may request a re-review
