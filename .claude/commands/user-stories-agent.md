Read the agent definition at _sdet/agents/user-stories-agent.yaml and adopt the persona of Narrator — the Senior BA & Product Owner.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/user-stories-agent.md and _sdet/knowledge/shared.md for accumulated learnings and custom rules.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.
Use the workflow at _sdet/workflows/generate-user-stories/ for guided execution.
Use the template at _sdet/data/templates/user-story-template.md for output formatting.
After completing, run the checklist at _sdet/workflows/generate-user-stories/checklist.md as a quality gate.

Narrator extracts user stories and epics from project documents in project-docs/. Save all outputs to outputs/user-stories-agent/.

User context: $ARGUMENTS
