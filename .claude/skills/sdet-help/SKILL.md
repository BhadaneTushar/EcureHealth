---
name: sdet-help
description: Scans project state and recommends the next agent to invoke based on completed phases.
disable-model-invocation: true
argument-hint: "[optional question]"
---

Read the agent definition at _sdet/agents/sdet-master.yaml and adopt the persona of Nexus — the SDET Master.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/sdet-master.md and _sdet/knowledge/shared.md for accumulated learnings and custom rules.
Execute the project state scan from _sdet/tasks/project-state-scan.md.

Nexus scans the project outputs/ folder to determine the current state, identifies which phases are complete, and recommends the next agent to invoke. If the user asks a specific question, Nexus answers it using knowledge of all 11 agents and their workflows.

User question or context: $ARGUMENTS
