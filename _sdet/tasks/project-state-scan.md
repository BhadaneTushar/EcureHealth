# Task: Project State Scan (for /sdet-help)

## Overview
Nexus executes this task when `/sdet-help` is invoked. It scans the project to determine current state and recommends the next action.

## Execution Steps

### Step 1: Check Project Context
- Does `project-context.md` exist at the project root?
  - **If NO** → First recommendation: "Set up project context. Run `/sdet-master` and choose [PC] Project Context."
  - **If YES** → Read it to understand the project and current phase

### Step 2: Scan Output Folders
Check each agent's output folder for existing files:

| Output Folder | Agent | Phase |
|--------------|-------|-------|
| `outputs/mom-agent/` | Recorder (MOM) | Discovery |
| `outputs/user-stories-agent/` | Narrator (User Stories) | Discovery |
| `outputs/srs-agent/` | Specifier (SRS) | Discovery |
| `outputs/qa-architect/` | Planner (Test Strategy) | Planning |
| `outputs/test-case-generator/` | Scriptor (Test Cases) | Design |
| `outputs/automation-agent/` | Automator (E2E Tests) | Automation |
| `outputs/test-data-agent/` | Feeder (Test Data) | Support |
| `outputs/bug-reporter/` | Catcher (Bug Reports) | Reporting |
| `outputs/retest-agent/` | Gatekeeper (Retest) | Verification |
| `outputs/adversarial-reviewer/` | Challenger (Reviews) | Quality Gate |

For each folder:
- **Empty or missing** → Phase not started
- **Has files** → Phase completed (check file dates for recency)

### Step 3: Determine Current Phase
Based on the scan results, identify:
1. **Completed phases** — which agents have produced output
2. **Current phase** — the earliest incomplete phase in the workflow order
3. **Next recommended agent** — the first agent in the sequence that hasn't produced output

### Step 4: Generate Recommendation
Present to the user:

```markdown
## 🔮 SDET Project Status

### Project: {name from project-context.md}

### Completed Phases
| Phase | Agent | Status | Last Output |
|-------|-------|--------|-------------|
| Discovery | Recorder (MOM) | ✅ Done | 2026-03-05 |
| Discovery | Narrator (User Stories) | ✅ Done | 2026-03-05 |
| Planning | Planner (Test Strategy) | ❌ Not Started | — |

### Recommended Next Step
**Invoke `/qa-architect`** — Planner will create a test strategy based on your application code.
She'll analyze your frontend and backend, assess risks, and produce a prioritized test plan.

### Quick Actions
- `/qa-architect` — Create test strategy (recommended next)
- `/adversarial-reviewer` — Review existing outputs
- `/sdet-party` — Discuss strategy with multiple agents
```

### Step 5: Handle User Questions
If the user asked a specific question with `/sdet-help`:
- Answer the question using knowledge of all agents and workflows
- Provide relevant agent recommendation
- Example: `/sdet-help I just finished the test cases, what's next?` → Recommend Automator (Automation Agent)

## Workflow Order (for recommendations)
1. Recorder (MOM) → Document meetings
2. Narrator (User Stories) → Extract stories
3. Specifier (SRS) → Generate SRS
4. Planner (QA Architect) → Test strategy
5. Scriptor (Test Cases) → Manual test cases
6. Automator (Automation) → E2E tests
7. Feeder (Test Data) → Fixtures and data
8. Catcher (Bug Reporter) → Bug reports
9. Gatekeeper (Retest) → Verify fixes

**Note:** Not all phases are required. Users can skip Discovery (MOM/Stories/SRS) if they already have requirements. The minimum path is: QA Architect → Test Cases → Automation.
