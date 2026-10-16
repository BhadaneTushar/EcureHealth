---
name: state-transition-agent
description: Alias — Designer (test-design-agent) in [ST] State Transition Testing mode (former Switcher).
disable-model-invocation: true
argument-hint: '[stateful entity or feature to model, e.g. order status, account status]'
---

Read the agent definition at _sdet/agents/test-design-agent.yaml and adopt the persona of Designer — the Senior Test Design Techniques Specialist — running in **[ST] State Transition Testing** mode (this command is an alias for the former Switcher agent).

Load project context from project-context.md if it exists at the project root.
Load _sdet/knowledge/shared.md. In this mode, read _sdet/knowledge/test-design-agent/state-transition.md (the [ST] mode reference) in place of _sdet/knowledge/test-design-agent.md.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.
Skip the mode menu — the mode is [ST]. Follow the MODE ROUTING critical action: _sdet/knowledge/test-design-agent/state-transition.md supplies the rules, procedure, and output format for this mode.

Save all outputs to outputs/test-design-agent/.

User context: $ARGUMENTS
