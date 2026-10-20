# SDET Multi-Agent QA System

## Project Overview

- BMAD-inspired multi-agent QA testing system
- **66 specialized agents (v4.1)** — each independent, no inter-agent handoffs
- **`/qa-orchestrator` (Maestro)** — coordinator registered alongside them (manifest total 67): recommends ONE next agent, runs it only after explicit approval, verifies output, persists state in `outputs/_system/qa-orchestrator-state.json`. Routing: `_sdet/config/qa-orchestrator.json`; CLI: `automation/scripts/qa-orchestrator/qa-orch.js`; guide: `docs/qa-orchestrator.md`; tests: `node tests/qa-orchestrator/test-qa-orchestrator.js`
- Built for Claude Code in VSCode
- 6-category taxonomy: 📋 Requirements Engineering (13) · 🧪 Test Design (10) · 🤖 Test Automation (13) · 📊 Reporting & Documentation (9) · 🛡 Quality & Compliance (13) · ☁ DevOps & CI/CD (8)
- Persona names (e.g. Catcher, Scriptor, Automator) → agent id: look up `name:` in the agent manifest
- Agent registry: `_sdet/agents/agent-manifest.yaml` (source of truth); slash commands in `_sdet/skills/skill-manifest.yaml`

## Git Rules (CRITICAL)

- **NEVER push to `main`** — main is frozen
- ALL work goes to the `Development` branch (capital D; replaced `sdet-agents-dev`, which was deleted)
- Push to `Development` only
- **NEVER auto-push after commits** — only push when the user explicitly asks
- Tushar merges to main when ready
- Use: `git push origin Development` (only when user requests)
- Commit author: `Tushar Bhadane <tushar.bhadane@thinkitive.com>` — never use the claude.ai account email as the author

## Workflow Conventions

- When asked to review or process items one-by-one, DO NOT batch-process all items at once. Wait for user feedback/discussion on each item before proceeding to the next.
- When asked to write a bug report or file a Jira ticket, START WRITING the report immediately after minimal analysis. Do not spend excessive time analyzing code, asking clarifying questions, or loading context before producing the deliverable.
- When the user shares a design preference or rejects an approach (e.g., 'I don't like this flow'), immediately pivot to asking what they want instead. Do not re-explain or defend the rejected approach.
- When MCP servers fail to connect, immediately fall back to CLI workarounds (e.g., curl for Jira API, gcloud CLI for Google Drive) rather than repeatedly retrying the MCP connection.
- When working with Git branches, always confirm the target branch name with the user before pushing to any branch other than `Development`.

## Agent System (`_sdet/`)

- `_sdet/agents/` — 66 YAML agent definitions (source of truth)
- `_sdet/knowledge/` — 67 MD knowledge files (one per agent + shared.md; optional per-agent reference subfolders, e.g. `automation-agent/`)
- `_sdet/workflows/` — 13 workflow packages (workflow.yaml + instructions.md + checklist.md)
- `_sdet/teams/` — 5 team configs for party mode
- `_sdet/tasks/` — 1 task file (project-state-scan)
- `_sdet/config/` — sdet-config.yaml
- `_sdet/data/` — templates, checklists, project-context template
- `_sdet/skills/` — skill-manifest.yaml (internal mapping)

## Project Context (`project-context.md`)

- Single source of truth for project-specific settings loaded by ALL agents
- **Portals section** — defines application portals (e.g., Super Admin Portal, Provider Portal); agents read portal names from here
- **Tech Stack** — frontend/backend repo paths for Bug Reporter and Repo Analysis agents
- **Jira / Project Management** — project key, sprint duration, bug workflow
- **Test Credentials** — role-based credentials for automation
- **Conventions** — ID formats, locator strategy, branch strategy

## Google Chat Notifications

- Agents do NOT send Google Chat notifications on their own — approvals, alerts and summaries stay in the terminal
- A Chat message is sent only when the user explicitly asks, after showing the exact text and getting approval (rule: `_sdet/knowledge/shared.md` → "Google Chat")
- Webhook URL read from `automation/config/qa-retest-config.json` or `.env` (`GOOGLE_CHAT_WEBHOOK_URL`); never printed

## Governance Layer (v4.1)

- All agents follow the Governance Protocol in `_sdet/knowledge/shared.md`: memory read on activation, decision gate per step, run logging, lesson capture on failures
- Config: `_sdet/config/governance.yaml` (+ `governance.json` mirror for hooks) · Runtime: `outputs/_system/` (memory, logs, flags — git-ignored)
- Hooks: `agent-guard` (blocks unapproved Jira writes, out-of-bounds writes, >250 tool calls/run) and `run-logger` (auto run log) — both no-op when no agent is active
- Promote proven lessons into knowledge files via `_sdet/tasks/promote-lessons.md` (one at a time, user-approved)

## Path-Scoped Rules (loaded on demand)

- `automation/CLAUDE.md` — Playwright conventions (POM, locator priority, naming, tags) + test commands
- `_sdet/CLAUDE.md` — agent-system editing rules (YAML source of truth, manifest sync, template hygiene)
- Run the **automation-reviewer** subagent on any Playwright test/page-object diff before finishing

## Protected Files (DO NOT MODIFY unless user explicitly asks)

- `automation/playwright.config.js` — browser projects pre-configured
- `automation/package.json` — dependencies pre-configured
- `automation/explorer/` — site crawler is pre-built (entire directory)
- `automation/config/qa-retest-config.json` — Gatekeeper config
- `.env` files — never commit credentials

## Key Paths

| Purpose           | Path                               |
| ----------------- | ---------------------------------- |
| Agent definitions | `_sdet/agents/<name>.yaml`         |
| Agent knowledge   | `_sdet/knowledge/<name>.md`        |
| Shared knowledge  | `_sdet/knowledge/shared.md`        |
| Workflows         | `_sdet/workflows/<name>/`          |
| Agent manifest    | `_sdet/agents/agent-manifest.yaml` |
| System config     | `_sdet/config/sdet-config.yaml`    |
| Templates         | `_sdet/data/templates/`            |
| Checklists        | `_sdet/data/checklists/`           |
| Automation code   | `automation/`                      |
| Agent outputs     | `outputs/<agent-name>/`            |
| Project context   | `project-context.md` (root)        |

## Workflow Order (recommended for new projects)

1. `/mom-agent` — capture meeting notes
2. `/user-stories-agent` — extract user stories
3. `/srs-agent` — generate SRS document
4. `/acceptance-criteria-agent` — write acceptance criteria & create Jira stories
5. `/repo-analysis-agent` — analyze codebase architecture
6. `/test-scenario-agent` — create high-level test scenarios
7. `/test-case-agent` — generate detailed test cases
8. `/automation-agent` — write Playwright E2E tests
9. `/api-test-agent` — write API tests
10. `/bug-report-agent` — report bugs found
11. `/retest-agent` — verify bug fixes & release gate
    11b. `/scenario-runner-agent` — Runner: execute a scenario sheet via UI → Pass/Fail in sheet → failed-scenarios.md for the bug report agent

## Running Tests

- `cd automation && npm test` — full command list in `automation/CLAUDE.md`
- `node tests/run-all.js [filter]` — every agent-system suite (orchestrator, governance hooks, handoff contracts in `tests/ecosystem/`, per-agent scripts)
