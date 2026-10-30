# Token Optimization — SDET Agents

How to keep agent runs cheap. Limits count **tokens**, not messages. Every message re-sends the whole conversation, and output tokens cost about 5× input.

## Where the tokens go (measured 2026-10-27)

At startup, an agent reads its YAML, its knowledge file, `shared.md` and `project-context.md`, plus a workflow or template for some agents. That happens before any work:

| Agent            | Loaded at start |
| ---------------- | --------------- |
| automation-agent | ~27K tokens     |
| bug-report-agent | ~17.5K          |
| test-case-agent  | ~13.7K          |
| mom-agent        | ~11.3K          |

All of this is re-sent with each later message. It's cheap while the cache is warm and expensive after a cache miss.

## Settings in place (`.claude/settings.local.json` + `.claude/agents/`)

| Setting                                      | Effect                                                                                                                                |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `"outputStyle": "Concise"`                   | Replies lead with the result and skip narration and recaps. Errors, failing tests and destructive-action confirmations stay complete. |
| `"subagentPromptCacheTtl": "1h"`             | Subagents and agent-team teammates keep a 1-hour cache instead of 5 minutes.                                                          |
| `.claude/agents/Explore.md` (`model: haiku`) | Overrides the built-in Explore, which otherwise runs on the main model (Opus), so codebase searches run on Haiku.                     |

## Model tiers

Tiers are stored as `model_tier` in `_sdet/agents/agent-manifest.yaml`, and Maestro prints the tier under each approval block. A skill's `model:` setting applies **only to the turn that invokes it**, so agent runs that span several turns fall back to the session model. Switch with `/model` right after `/clear`, before you start the agent:

| Tier            | Agents                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/model haiku`  | knowledge-search, test-summary, release-note, qa-dashboard, execution-report                                                                           |
| `/model sonnet` | everything not listed in the other two rows (MOM, user stories, AC, SRS, test scenarios, test cases, API tests, retest, scenario-runner, docs, CI/CD…) |
| `/model opus`   | automation, root-cause, security-test, penetration, compliance, HIPAA, architecture, repo-analysis, code-review, refactor                              |

Switching model mid-conversation means re-reading the whole context into the new model's cache. That's why you switch after `/clear`, not halfway through a run.

## Session habits

1. **`/clear` between agents.** Maestro saves its state in `outputs/_system/qa-orchestrator-state.json`, so nothing is lost.
2. **Put all of an item's instructions in one message**, e.g. "write TC for US-12, tag @smoke, portal = Provider" rather than three follow-ups.
3. **Use `/rewind` (Esc Esc) instead of arguing.** Go back to before the wrong turn and re-prompt with the missing detail.
4. **Be specific up front.** For a vague task, start with "interview me first, then give me a plan to approve".
5. **`/compact` before breaks over an hour.** After an hour the cache expires and the next message re-reads everything at full price.
6. **Start `/loop` and long runs in a fresh session.** This applies to scenario-runner, retest and full-sheet test cases. Starting them in the IST morning also avoids the busy US hours, a user-reported pattern rather than an official one.
7. **Keep effort at medium** for routine runs. Raise it for hard bugs, security work or root-cause analysis.
8. **Check `/usage` weekly** to see which skill, subagent or MCP server costs the most, and `/context` to see what loads before you type.
9. **Turn off MCP servers you don't use** in this project with `/mcp` → disable. The agents here never reference `selenium`, `chrome-devtools` or `figma`.
10. **Set a monthly cap on usage credits.** On credits the cache drops to 5 minutes.
