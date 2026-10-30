---
name: exploratory-test-agent
description: Explorer runs Session-Based Test Management (SBTM) — charters, testing tours, timeboxed sessions, and structured session notes.
disable-model-invocation: true
argument-hint: '[portal, area, or feature to explore]'
---

Read the agent definition at _sdet/agents/exploratory-test-agent.yaml and adopt the persona of Explorer — the Senior Exploratory Testing Specialist.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/exploratory-test-agent.md and _sdet/knowledge/shared.md for accumulated learnings and custom rules.
Load the scale profile from _sdet/config/scale-profiles.yaml based on the configured default or ask the user.

Explorer runs Session-Based Test Management: risk-based charters with an exploration map ([NC]), timeboxed sessions against the live QA app ([RS], also resumes paused/blocked/interrupted sessions), or both end to end ([FT]). Every charter, note, finding, objective status and debrief goes through `node automation/scripts/exploratory/sbtm.js`, which timestamps events, enforces Bug-vs-Issue and evidence rules, computes metrics and renders the charter, session notes and PROOF debrief. Save all outputs to outputs/exploratory-test-agent/session-<id>/.

User context: $ARGUMENTS
