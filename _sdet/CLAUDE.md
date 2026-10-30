# Agent System Rules (`_sdet/`)

Scope: loaded when working under `_sdet/`. Root `CLAUDE.md` still applies.

## Editing rules (imperative)
- Treat `_sdet/agents/<name>.yaml` as the source of truth for each agent. Edit YAML first, then sync dependents.
- When you change an agent YAML, update the matching `_sdet/knowledge/<name>.md` if behavior/knowledge changed.
- When you add or rename an agent, update `_sdet/agents/agent-manifest.yaml`, `_sdet/skills/skill-manifest.yaml`, and the `.claude/skills/<agent>/SKILL.md` wrapper (the only wrapper; `.claude/commands/` is retired).
- After adding/renaming an agent or changing wrapper paths, run `node tests/manifest/check-manifest-sync.js` (read-only) and fix any FAIL.
- Keep agents independent — NO inter-agent handoffs or cross-agent calls. Only exception: an agent team the user explicitly requests from `_sdet/teams/agent-team-*.yaml` (see `docs/agent-teams.md`); never add handoffs to agent YAML itself.
- Read project-specific values (portals, Jira key, credentials, repo paths) from root `project-context.md` — never hardcode them into agent YAML or knowledge files.
- Keep this template project-agnostic: no client names, no real URLs, no real credentials anywhere in `_sdet/`.
- Do not reformat YAML files here — indentation and key order are intentional (the auto-format hook already skips `_sdet/`).
- Workflows live in `_sdet/workflows/<name>/` as a package: `workflow.yaml` + `instructions.md` + `checklist.md`. Keep all three in sync.
- Governance: `_sdet/config/governance.yaml` is the human/agent source; `_sdet/config/governance.json` is the hook-consumed mirror — when you change `writes_to` in any agent YAML or any boundary/cap, update BOTH governance files (or re-run `node tests/governance/wire-governance.js` to regenerate the mirror).
- Never hand-edit `outputs/_system/` (runtime data). Lessons are promoted into knowledge files ONLY via `_sdet/tasks/promote-lessons.md` with per-lesson user approval.

## Layout
- `agents/` 66 YAML agent definitions · `knowledge/` 67 MD files (one per agent + shared.md) + optional per-agent reference subfolders loaded on demand
- `workflows/` workflow packages · `teams/` `agent-team-*.yaml` agent-team templates · `tasks/` task files
- `config/` governance.yaml (+ generated governance.json), qa-orchestrator.json, scale-profiles.yaml · `data/` templates, checklists, project-context template
- `config/governance.yaml` + `config/governance.json` governance layer · `tasks/promote-lessons.md` feedback loop
