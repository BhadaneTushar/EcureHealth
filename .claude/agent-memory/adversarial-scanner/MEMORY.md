# Adversarial Scanner Memory

## Confirmed Conventions

### ID Formats (from shared.md)

- Test Case IDs: `TC-MODULE-NNN`
- Bug IDs: `BUG-MODULE-NNN`
- Requirement IDs (functional): `FR-MODULE-NNN`
- Requirement IDs (non-functional): `NFR-CATEGORY-NNN`
- User Story IDs: `EPIC-ID-US-NNN`

### Agent Count (as of acceptance-criteria-agent addition)

- Total agents: 12
- YAML files in `_sdet/agents/`: 12 (+ agent-manifest.yaml = 13 files total)
- Knowledge files in `_sdet/knowledge/`: 13 (12 per-agent + shared.md)
- Workflow packages in `_sdet/workflows/`: 8
- Team configs in `_sdet/teams/`: 5

### Agent Names (persona name — file id)

Recorder, Narrator, Specifier, Definer, Finder, Scanner, Strategist, Scriptor, Automator, Requester, Catcher, Gatekeeper

## Recurring Issues Found

### 1. `scale_aware: true` in workflow.yaml files — STALE FIELD

- Scale system was removed in commit `0ff1805`
- Flag any `scale_aware:` key in workflow.yaml files as a stale residue
- Found in: `_sdet/workflows/write-acceptance-criteria/workflow.yaml` (line 15)
- Fix: remove the `scale_aware: true` line from config block

### 2. Finder (knowledge-search-agent) integration gaps

- Finder was added later (commit c0b51aa) and is a utility/discovery agent
- It is intentionally absent from `workflow_order` in agent-manifest.yaml (utility agents may be excluded)
- But it IS absent from `party-mode-default.yaml` agents list — this is a real gap (full team should include all 12)
- It IS absent from `team-discovery.yaml` — this is a real gap (Finder is type: discovery)
- It IS absent from `shared.md` Output Locations table — this is a real gap
- Pattern: when a new agent is added, team YAMLs and shared.md output table are commonly missed

### 3. Knowledge file sections are comment-only scaffolding — NOT a defect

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
- [ ] `_sdet/teams/party-mode-default.yaml` — full team list
- [ ] `_sdet/teams/team-<category>.yaml` — category team list
- [ ] `_sdet/knowledge/shared.md` — Output Locations table
- [ ] `CLAUDE.md` — agent count, agent list, file counts, workflow order
