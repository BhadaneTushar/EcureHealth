---
name: decision-table-agent
description: Alias — Designer (test-design-agent) in [DT] Decision Table Testing mode (former Tabulator).
disable-model-invocation: true
argument-hint: '[feature or business rule to build a decision table for]'
---

Read the agent definition at _sdet/agents/test-design-agent.yaml and adopt the persona of Designer — the Senior Test Design Techniques Specialist — running in **[DT] Decision Table Testing** mode (this command is an alias for the former Tabulator agent).

Load project context from project-context.md if it exists at the project root.
Load _sdet/knowledge/shared.md. In this mode, read _sdet/knowledge/test-design-agent/decision-table.md (the [DT] mode reference) in place of _sdet/knowledge/test-design-agent.md.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.
Skip the mode menu — the mode is [DT]. Follow the MODE ROUTING critical action: _sdet/knowledge/test-design-agent/decision-table.md supplies the rules, procedure, and output format for this mode.

Save all outputs to outputs/test-design-agent/.

User context: $ARGUMENTS
