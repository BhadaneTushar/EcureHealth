# QA Orchestrator (`/qa-orchestrator`) — Usage Guide

Maestro coordinates the existing 66 SDET agents. It works out your QA objective and the project's
state, then recommends **one** next agent and explains why. It runs that agent **only after you
approve**, checks what the agent produced, saves progress, and asks again before every later step.
It never does the QA work itself and never runs two agents on one approval.

## Quick start

```text
/qa-orchestrator Retest the bugs dev moved to QA, then run regression
```

Maestro will:

1. Resume any saved workflow (`outputs/_system/qa-orchestrator-state.json`) or start a new one.
2. Map your request to an objective: discovery, mom, requirements, test-design, build-testing,
   log-defects, retest, regression, reporting or release-readiness.
3. Show a proposal (agent, reason, inputs, expected output, side effects, plan) and ask:
   **Approve and execute · Change agent, scope or inputs · Show plan only · Stop the workflow**.
4. On approval, run that one agent. The agent's own prompts and approval gates still apply. For
   example, retest-agent still asks before it reopens a Jira ticket.
5. Check the output and record it. If the output is missing, empty or invalid, the step is marked
   failed, not completed.
6. Recommend the next step and ask again.

You can start at any stage. If stories and acceptance criteria already exist, Maestro goes straight
to test design and doesn't regenerate them unless you ask.

## How it runs agents

| Mechanism            | When                                                                           | How                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Inline** (default) | Every agent                                                                    | Maestro reads the agent's slash-command wrapper (`.claude/skills/<id>/SKILL.md`) and follows it in your session, exactly as if you had typed the command. Interactive approvals keep working. |
| **Subagent**         | Read-only reporting agents only (traceability, execution report, test summary) | One isolated Agent-tool run. It can't ask you anything, so it stops and returns `NEEDS_INPUT` if it needs you.                                                                            |

Agents can't be started through the Skill tool, because their skills set
`disable-model-invocation: true`. That is intentional: it keeps the model from launching agents on
its own.

## Example interactions

**New project (approval → execution → next step)**

```text
You:     /qa-orchestrator Client sent discovery transcripts and wireframes for scheduling
Maestro: Recommended next agent: mom-agent (Recorder) [DM]
         Reason: discovery objective; no MOM yet; transcripts present (3 files)
         Inputs: project-docs/transcripts/ · Expected output: date-wise MOM under outputs/mom-agent/
         External side effects: Google Docs publish (asked separately inside the agent)
         Should I execute this agent now?
You:     Approve and execute
Maestro: ▶ Running mom-agent … ◀ Back. Verified 1 new file: outputs/mom-agent/date-mom/2026-10-01-MOM.md
         Recommended next agent: user-stories-agent … Should I execute this agent now?
```

**Failed retest → reopen the same issue → regression**

```text
Maestro: Read-only Jira check: QA-101, QA-102 are Ready for Testing → recommends retest-agent
You:     Approve and execute
         (retest-agent runs; QA-102 fails; retest-agent shows the exact Jira comment and asks you)
Maestro: QA-102 failed and isn't reopened yet → recommends retest-agent, "Reopen only: QA-102"
         (no new bug is filed for a failed fix)
         QA-101 passed → recommends traceability-agent [IA] to scope the regression, then scenario-runner-agent
```

**Failure recovery**

```text
Maestro: mom-agent finished but wrote no new file under outputs/mom-agent/ → verification failed.
         Marked FAILED (attempt 1 of 2). Options: retry mom-agent [DM], try [FM], or tell me what changed.
```

**Resume**

```text
You:     /qa-orchestrator
Maestro: Resuming wf-20261019-ab12 "Retest bugs moved to QA" — waiting on your approval of
         traceability-agent [IA] (approvals from earlier sessions are not reused). Should I execute it now?
```

## Safety guarantees (enforced by code, not just the prompt)

- Nothing starts without an approval recorded for that exact proposal, including the user's own words.
  If the proposal changes after approval, the approval is void.
- Approvals don't carry across sessions. When you resume, Maestro asks again.
- A step completes only when files under the agent's `writes_to` were written during the run, or
  when evidence is recorded for an external-only step. Empty files fail.
- Missing inputs block the step with a question. Maestro never fabricates an input. To go ahead
  anyway, you must say so explicitly, and your words are recorded.
- After two failures of the same step, Maestro stops and asks you.
- Maestro is read-only on Jira and never creates the `.jira-approved` flag. All Jira writes happen
  inside the delegated agent, after that agent's own approval.
- Values that look like credentials are refused in state and logs.
- Maestro never overwrites another agent's active governance flag (for example, from another session).

## Configuration

| File                                                                   | Purpose                                                                                  |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `_sdet/config/qa-orchestrator.json`                                    | Artifacts (where outputs are detected), step prerequisites, intents and pipelines, facts |
| `_sdet/agents/agent-manifest.yaml`, `_sdet/skills/skill-manifest.yaml` | Agent discovery (read at runtime)                                                        |
| `_sdet/config/governance.json` / `.yaml`                               | `writes_to` boundaries and `decision_gate.requires` prerequisites                        |
| `project-context.md`                                                   | Jira key, bug workflow statuses, test environment                                        |

To add an agent to routing, add it under `steps` with `requires`, `produces` and, if needed,
`external_writes` and `subagent_ok`, then add it to an intent's `pipeline` or `optional` list. Any
registered agent can still be chosen by name without being in the config.

**Setup checklist:** Node.js on PATH. Jira MCP or `JIRA_EMAIL`/`JIRA_API_TOKEN` in `.env` for
retesting. `automation/config/qa-retest-config.json` for retest-agent. Scenario-runner scripts for
`build-testing` and regression runs.

## CLI (for debugging)

```bash
Q="node automation/scripts/qa-orchestrator/qa-orch.js"
$Q status          # state, resume point, next recommendation
$Q scan            # what artifacts exist
$Q intents         # available objectives and pipelines
$Q registry --agent Strategist
```

Tests: `node tests/qa-orchestrator/test-qa-orchestrator.js` covers routing, approvals, missing
inputs, failures, persistence, resume, Jira retest and regression, and unsupported invocation.

## Limitations

- **Inline runs share your session.** While a delegated agent runs, the orchestrator is paused, and
  the return to Maestro relies on the agent finishing (its `run_end`) or on you stopping it. Long
  agents use context in the same conversation.
- **Approval quotes are recorded, not verified.** The CLI can't confirm a human typed the words. The
  approval-first rule is enforced by the agent protocol plus the CLI's state checks.
- **The governance flag is repo-wide.** Two sessions running agents at the same time block each
  other's writes. Wait for the other run to finish, or ask its owner.
- **Facts come from you or from read-only checks.** Retest verdicts and regression failures are read
  from agent outputs by Maestro. They aren't parsed by the CLI.
