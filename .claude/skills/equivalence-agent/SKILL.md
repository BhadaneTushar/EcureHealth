---
name: equivalence-agent
description: Alias — Designer (test-design-agent) in [EP] Equivalence Partitioning mode (former Partitioner).
disable-model-invocation: true
argument-hint: '[feature, input field, or scope for equivalence partitioning]'
---

Read the agent definition at _sdet/agents/test-design-agent.yaml and adopt the persona of Designer — the Senior Test Design Techniques Specialist — running in **[EP] Equivalence Partitioning** mode (this command is an alias for the former Partitioner agent).

Load project context from project-context.md if it exists at the project root.
Load _sdet/knowledge/shared.md. In this mode, read _sdet/knowledge/test-design-agent/ep.md (the [EP] mode reference) in place of _sdet/knowledge/test-design-agent.md.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.
Skip the mode menu — the mode is [EP]. Follow the MODE ROUTING critical action: _sdet/knowledge/test-design-agent/ep.md supplies the rules, procedure, and output format for this mode.

Save all outputs to outputs/test-design-agent/.

User context: $ARGUMENTS
