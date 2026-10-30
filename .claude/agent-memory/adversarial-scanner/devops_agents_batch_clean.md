---
name: devops-agents-batch-clean
description: 8-agent DevOps/enablement batch (pipeline, github, jenkins, docker, kubernetes, prompt, refactor, learning) scanned clean on first pass — reference for what "good" looks like
metadata:
  type: project
---

On 2026-07-17, scanned 8 newly-authored agents before registration: pipeline-agent
(Conductor), github-agent (Octo), jenkins-agent (Butler), docker-agent (Stevedore),
kubernetes-agent (Helmsman), prompt-agent (Promptsmith), refactor-agent (Sculptor),
learning-agent (Mentor). All 4 files each (YAML + knowledge + SKILL.md + command wrapper)
read in full against the `test-plan-agent` house template and a 9-point defect checklist
(placeholder residue, missing YAML sections, module value, hardcoded project values,
cross-agent invocation, Google Chat webhook residue, id/name/command consistency +
scale-profile line, refactor-agent protected-files guardrail, github/jenkins no
direct-to-repo writes). Result: zero HIGH-severity defects across all 8 — a rare fully
clean batch.

**Why this is worth remembering:** it establishes a concrete "gold standard" baseline for
what a compliant agent quad looks like, useful for calibrating severity on future scans
(don't invent issues to pad a report — a genuinely clean batch should be reported as
clean).

Notable good patterns seen in this batch (for future template comparisons):

- refactor-agent (Sculptor) restates its protected-files guardrail TWICE — once in
  `critical_actions` and again as a dedicated "Protected-Files Guardrail (restated —
  non-negotiable)" subsection in the knowledge file. This is the strongest form of the
  guardrail and should be the bar other agents with protected-file exposure are held to.
- github-agent (Octo) and jenkins-agent (Butler) both explicitly state in persona,
  critical_actions, AND output_format that they never write directly into
  `.github/workflows/` / commit pipeline configs — output always goes to
  `outputs/<agent>/` for human review. jenkins-agent additionally lists the SDET
  protected-files guardrail even though it's not the primary protected-files agent —
  a nice-to-have, not required.
- Cross-references to other agents (e.g. learning-agent's knowledge file mentioning
  `/penetration-agent` guidance in a competency-matrix cell, or "hand this design to the
  platform-specific pipeline agent" in summaries) are descriptive/human-facing next-step
  suggestions, not agent-to-agent invocations — confirmed NOT a defect per the
  cross-agent-handoff rule. Verified all referenced agent names (load-test-agent,
  security-test-agent, penetration-agent, api-test-agent) actually exist as YAML files in
  `_sdet/agents/` before treating the reference as legitimate.

See [[shared-scan-checklist]] for the general per-agent-addition sync checklist (agent
manifest, team configs, shared.md) — this batch was scanned pre-registration, so those
sync points were out of scope for this particular pass and were not flagged.
