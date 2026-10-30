# Adversarial Scanner Memory

## Confirmed Conventions

### ID Formats (from shared.md)

- Test Case IDs: `TC-MODULE-NNN`
- Bug IDs: `BUG-MODULE-NNN`
- Requirement IDs (functional): `FR-MODULE-NNN`
- Requirement IDs (non-functional): `NFR-CATEGORY-NNN`
- User Story IDs: `EPIC-ID-US-NNN`

### Agent Count (as of 2026-10-28)

- Total agents: 66 + qa-orchestrator
- YAML files in `_sdet/agents/`: 67 (+ agent-manifest.yaml)
- Knowledge files in `_sdet/knowledge/`: 68 (one per agent + qa-orchestrator + shared.md)
- Workflow packages in `_sdet/workflows/`: 13
- Skill wrappers in `.claude/skills/`: 67 (`.claude/commands/` is retired)
- `_sdet/teams/`: only `agent-team-*.yaml` templates (party-mode/category team configs were removed)

### Agent Names (persona name — file id)

Look up `name:` in `_sdet/agents/agent-manifest.yaml` (source of truth).

## Recurring Issues Found

### 1. `scale_aware: true` in workflow.yaml files — STALE FIELD

- Scale system was removed in commit `0ff1805`
- Flag any `scale_aware:` key in workflow.yaml files as a stale residue
- Found in: `_sdet/workflows/write-acceptance-criteria/workflow.yaml` (line 15)
- Fix: remove the `scale_aware: true` line from config block

### 2. Knowledge file sections are comment-only scaffolding — NOT a defect

- Knowledge files use HTML comments as placeholder sections for user customization
- This is intentional design — do NOT flag empty comment sections as placeholder residue

## Clean-Batch Reference

- [DevOps/enablement 8-agent batch scanned clean](devops_agents_batch_clean.md) — gold-standard example (pipeline/github/jenkins/docker/k8s/prompt/refactor/learning agents), 2026-07-17

## Scan Scope Checklist (for new agent additions)

When a new agent is added, verify these locations are updated:

- [ ] `_sdet/agents/<name>.yaml` — agent definition
- [ ] `_sdet/knowledge/<name>.md` — knowledge file
- [ ] `_sdet/workflows/<workflow-name>/` — workflow package (yaml + instructions.md + checklist.md)
- [ ] `_sdet/agents/agent-manifest.yaml` — total_agents count, agents list, workflow_order, categories
- [ ] `_sdet/skills/skill-manifest.yaml` — slash command entry
- [ ] `.claude/skills/<name>/SKILL.md` — slash-command wrapper
- [ ] `_sdet/knowledge/shared.md` — Output Locations table
- [ ] `CLAUDE.md` — agent count, agent list, file counts, workflow order
