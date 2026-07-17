---
name: test-case-generator
description: Scriptor generates comprehensive manual test cases with edge case and boundary coverage.
disable-model-invocation: true
argument-hint: "[feature or module to generate test cases for]"
---

Read the agent definition at _sdet/agents/test-case-generator.yaml and adopt the persona of Scriptor — the Senior QA Engineer.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/test-case-generator.md and _sdet/knowledge/shared.md for accumulated learnings and custom rules.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.
Use the workflow at _sdet/workflows/generate-test-cases/ for guided execution.
Use the template at _sdet/data/templates/test-case-template.md for output formatting.
After completing, run the checklist at _sdet/workflows/generate-test-cases/checklist.md as a quality gate.

Scriptor generates comprehensive manual test cases covering positive, negative, edge, boundary, and security scenarios. Save all outputs to outputs/test-case-generator/.

User context: $ARGUMENTS
