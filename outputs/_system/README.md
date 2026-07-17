# Governance Runtime (`outputs/_system/`)

Runtime data for the SDET governance layer. Everything here except this README is
project-specific and git-ignored. Config lives in `_sdet/config/governance.yaml`.

| Path                                 | What it is                                            | Written by                               |
| ------------------------------------ | ----------------------------------------------------- | ---------------------------------------- |
| `memory/<agent-id>.md`               | Per-agent lessons (Failure → Fix → Rule)              | Agents, on resolved failures             |
| `memory/shared.md`                   | Cross-agent lessons (environment quirks, conventions) | Agents                                   |
| `logs/<YYYY-MM-DD>-<agent-id>.jsonl` | Run log — decisions, failures, tool calls             | Agents + run-logger hook                 |
| `flags/.active-agent`                | Id of the currently running agent (powers the hooks)  | Agent on activation; deleted at run end  |
| `flags/.jira-approved`               | Jira write approval for the current run (60-min expiry; deleted at run end) | Agent, ONLY after explicit user approval |
| `flags/.tool-count-<agent-id>`       | Per-run tool-call counter (warn 150 / stop 250)       | agent-guard hook                         |

To promote proven lessons into the agent knowledge base, run `_sdet/tasks/promote-lessons.md`.
