# Agent Teams — Reference Guide (opt-in, experimental)

How to use Claude Code **agent teams** with the SDET system. This mode is opt-in. The default design does not change: agents are independent with no handoffs, and Maestro (`/qa-orchestrator`) recommends one agent at a time.

Official docs: https://code.claude.com/docs/en/agent-teams

---

## 1. What an agent team is

|                 | Subagents (default here)                       | Agent team                                                         |
| --------------- | ---------------------------------------------- | ------------------------------------------------------------------ |
| Who coordinates | The main session                               | The main session is the **team lead**; there is a shared task list |
| Communication   | Each subagent returns one result to the caller | Teammates **message each other directly** (`SendMessage`)          |
| Execution       | Often sequential                               | **Parallel**, and teammates react to each other's work             |
| Cost            | Lower                                          | About N× (each teammate is a full Claude session)                  |

The main benefit is a **feedback loop**. For example, a reviewer teammate rejects work and sends it back to the author teammate, and the cycle repeats until it passes.

## 2. Enable it (already done in this repo, locally)

`.claude/settings.local.json` (gitignored, per user):

```json
{ "env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" } }
```

To turn it off, set the value to `"0"`. The change applies to the running session, so you don't need a restart.

> ⚠️ **Side effect:** while the flag is on, any subagent Claude _names_ when it spawns it starts as a teammate, even when you didn't ask for a team. If ordinary delegation (e.g. `automation-reviewer`, `adversarial-scanner`) starts behaving like a team, set the flag to `"0"`.

Requirements and limits:

- Agent teams only work in an **interactive** session. In `-p` / Agent SDK runs, a named subagent runs as a plain subagent.
- Display mode: the default `in-process` mode works everywhere, including VS Code. Use ↑/↓ in the agent panel to select a teammate, Enter to view or message it, `x` to stop it, and Ctrl+T to show the task list.
- **Split panes** (`"teammateMode": "tmux"` in `~/.claude/settings.json`) need tmux or iTerm2. They are **not supported in the VS Code integrated terminal or Windows Terminal**, so on Windows use WSL + tmux.

## 3. What teammates get when they start

- **Loaded:** `CLAUDE.md` files, MCP servers, skills, project files, and the lead's **permission mode** (if the lead bypasses permissions, every teammate does too).
- **Not loaded:** the lead's conversation history. A teammate knows only its **spawn prompt**, so the spawn prompt has to carry all the context it needs.
- **Hooks still run** in every teammate: `protect-files`, `block-main-push`, `agent-guard` (Jira write gate, write boundaries, 250-call cap) and `run-logger`. The safety floors still apply, and a teammate can't approve a Jira write or a permission prompt for you.
- **Agent definitions:** a teammate can be spawned from a `.claude/agents/*.md` type (e.g. `automation-reviewer`). That type's `tools` and `model` apply, but its `skills` list does not.

## 4. Prompt template

```text
GOAL: <what the team is building/verifying, and why each teammate exists>
END STATE: <concrete, checkable result>

Create an agent team of <3–5> teammates using <haiku|sonnet|opus>.

1. Name "<role-a>" — <what it does>. OWNS: <paths it may write>. PRODUCES: <file>.
   When done, message "<role-b>" with <what>.
2. Name "<role-b>" — wait for <role-a>'s message, then <what>. OWNS: <paths>.
   If <rejection condition>, message "<role-a>" with the issues; otherwise message the lead.
3. ...

FINAL DELIVERABLES (lead): <files / report / summary the lead must return>.
Require plan approval before any teammate edits files.
When all tasks are complete, ask each teammate to shut down and confirm its work is saved.
```

Ready-made versions for this repo: `_sdet/teams/agent-team-*.yaml`.

## 5. Dos and don'ts

| Do                                                                              | Don't                                                            |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Give each teammate its **own files and folders**, using its agent's `writes_to` | Let two teammates edit the same file (they overwrite each other) |
| Define the **output** of each role                                              | Leave deliverables vague                                         |
| **Name who each teammate messages**, and when                                   | Assume they'll work out who to talk to                           |
| Use **3–5 teammates** with about 5–6 small tasks each                           | Run swarms of 10+ (each one adds a full session's cost)          |
| Put **full context** in the spawn prompt (portal, story IDs, paths)             | Rely on the lead's conversation history                          |
| Start with **review or research** teams                                         | Start with complex parallel implementation                       |

## 6. When to use a team

**Use one** when the work spans several areas that can run **in parallel**, when teammates need to **challenge or send back** each other's work, and when quality is worth the extra tokens. Examples: parallel PR review across security, automation and code quality; competing root-cause hypotheses; writing tests with a reviewer in the loop.

**Don't use one** (use a single agent or a subagent instead) when the steps are strictly sequential, when everything needs one context window, when teammates would edit the same files, or when the task is simple. This covers most of the 66 agents' normal runs.

## 7. Plan approval and quality gates

- Switch the lead into **plan mode** before spawning. Each teammate then plans in read-only mode and sends a plan-approval request before it edits anything. Approve plans yourself until you know the flow.
- Optional hooks for teams: `TeammateIdle`, `TaskCreated`, `TaskCompleted`. Exit code 2 sends feedback and blocks the action. None are wired in this repo yet.

## 8. Shutting down

At the end of a run, ask the lead to send each teammate a **shutdown request**. A teammate can reject the request ("not done, saving…"). Only close the session after every teammate confirms. Avoid force-killing teammates.

## 9. Troubleshooting

| Symptom                                          | Fix                                                                                |
| ------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Constant permission prompts                      | Pre-approve common commands in `.claude/settings.local.json` → `permissions.allow` |
| Output feels disjointed or work gets overwritten | Assign file owners (`OWNS:`)                                                       |
| A teammate sits idle                             | Give it explicit tasks or dependencies in the prompt                               |
| Token use is too high                            | Use fewer teammates or a cheaper model (Haiku/Sonnet)                              |
| A teammate loses work                            | Tell teammates to save interim results to files under their own output folder      |
| The lead starts doing the work itself            | Tell it: "Wait for your teammates to complete their tasks"                         |
| A task looks stuck                               | Task status can lag; check the work and tell the lead to update the task           |
| Teammates are gone after `/resume`               | Known limitation; ask the lead to spawn new ones                                   |

Other limits: one team per session, no nested teams, and the lead can't be changed.
