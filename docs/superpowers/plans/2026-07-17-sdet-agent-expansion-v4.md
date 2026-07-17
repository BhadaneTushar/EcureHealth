# SDET Agent System v4.0 Expansion — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 56 new standalone SDET agents (18 → 74) across a 6-category taxonomy, each at full parity with the existing 18 agents (YAML + knowledge + skill + command wrappers + registry entries).

**Architecture:** Each agent is a self-contained persona defined by a YAML file (source of truth), a knowledge Markdown file, a `.claude/skills/<name>/SKILL.md` slash-command wrapper, and a `.claude/commands/<name>.md` plain wrapper. Two registry files (`agent-manifest.yaml`, `skill-manifest.yaml`) index them. Agents are independent — no inter-agent handoffs. New agents are produced in 6 category waves by parallel subagents (each writes only its own agent files), and the two registries + docs are edited centrally between/after waves to avoid write conflicts. selenium/cypress/mobile-automation/owasp/azure-devops were dropped per user on 2026-07-17.

**Tech Stack:** YAML agent definitions, Markdown knowledge/wrappers, Git on branch `sdet-agents-dev`.

## Global Constraints

- **Branch:** all work on `sdet-agents-dev`. NEVER commit or push to `main`. NEVER push unless the user explicitly asks — commit only.
- **Project-agnostic template:** no client names, no real URLs, no real credentials anywhere in `_sdet/`. Read project values (portals, Jira key, credentials, repo paths) from root `project-context.md` at runtime — never hardcode.
- **Independence:** no inter-agent handoffs or cross-agent calls in any agent.
- **Outputs:** every agent writes to `outputs/<agent-name>/`.
- **No Google Chat webhook requirement** — agents do NOT need a Google Chat notification step. Omit it from all new agent YAML.
- **Protected files (do NOT modify):** `automation/playwright.config.js`, `automation/package.json`, `automation/explorer/`, `automation/config/qa-retest-config.json`, `.env`.
- **No YAML reformatting** of `_sdet/` files — indentation and key order are intentional (auto-format hook skips `_sdet/`).
- **Unique codenames** across all 74 agents — the roster in the spec (§4) is the single source of truth.
- **Knowledge files:** 60–150 lines of real domain content. No placeholder/TBD/stub text.
- Commit format: conventional commits (`feat(agents): ...`), end with `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`.

**Spec reference:** `docs/superpowers/specs/2026-07-17-sdet-agent-expansion-v4-design.md` — §4 roster (command → codename → scope) is authoritative for every agent's identity.

---

## File Structure

Per new agent `<name>` (codename `<Codename>`):

- `_sdet/agents/<name>.yaml` — persona + workflow (source of truth). Follows the structure of `_sdet/agents/test-scenario-agent.yaml`: `agent.metadata` (id, name, title, icon, module, capabilities), `agent.persona` (role, identity, communication_style, principles), `agent.critical_actions`, `agent.instructions` (activation_prompt + `step_N_*` blocks), `context` (loads/reads_from/writes_to), `output_location`, `output_format`, `menu`.
- `_sdet/knowledge/<name>.md` — domain knowledge. Follows `_sdet/knowledge/test-scenario-agent.md`: `# <Codename> — <Title> Knowledge` header, `## Custom Rules`, `## Learnings` (empty placeholder comment OK here — it is an intentional user-fill section), plus domain reference sections (checklists, technique tables, format specs).
- `.claude/skills/<name>/SKILL.md` — YAML frontmatter (`name`, `description`, `disable-model-invocation: true`, `argument-hint`) + body that loads the YAML, adopts the persona, loads knowledge + shared.md, ends with `User context: $ARGUMENTS`.
- `.claude/commands/<name>.md` — the SKILL body without frontmatter (mirrors `.claude/commands/test-scenario-agent.md`).

Central registry/doc files (edited only in main context, never by wave subagents):

- `_sdet/agents/agent-manifest.yaml` — `manifest.version` → `4.0.0`, `manifest.total_agents` → `76`; one `agents:` entry per new agent; existing 18 re-tagged to new `type` values.
- `_sdet/skills/skill-manifest.yaml` — one `skills:` entry per new agent.
- `_sdet/config/sdet-config.yaml` — `system.version` → `4.0.0`.
- `CLAUDE.md` (root) — agent count + roster references.

---

## Reference Templates (copy these shapes)

**Existing exemplars to read before writing any agent:**

- YAML: `_sdet/agents/test-scenario-agent.yaml`
- Knowledge: `_sdet/knowledge/test-scenario-agent.md`
- Skill wrapper: `.claude/skills/test-scenario-agent/SKILL.md`
- Command wrapper: `.claude/commands/test-scenario-agent.md`

**SKILL.md wrapper skeleton (fill `<name>`, `<Codename>`, `<Title>`, `<description>`, `<argument-hint>`, `<one-line summary>`):**

```markdown
---
name: <name>
description: <Codename> <one-line summary of what the agent does>.
disable-model-invocation: true
argument-hint: '<argument-hint>'
---

Read the agent definition at _sdet/agents/<name>.yaml and adopt the persona of <Codename> — the <Title>.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/<name>.md and _sdet/knowledge/shared.md for accumulated learnings and custom rules.

<Codename> <one-sentence description of the deliverable>. Save all outputs to outputs/<name>/.

User context: $ARGUMENTS
```

**`.claude/commands/<name>.md` = the SKILL.md body only (drop the `---` frontmatter block).**

**agent-manifest.yaml entry skeleton:**

```yaml
- id: '<name>'
  name: '<Codename>'
  icon: '<emoji>'
  title: '<Title>'
  file: '_sdet/agents/<name>.yaml'
  command: '/<name>'
  type: '<category-type>'
  description: '<one-line description>'
```

**skill-manifest.yaml entry skeleton:**

```yaml
- command: '/<name>'
  agent: '<name>'
  description: '<Codename> <one-line summary>'
  type: 'agent'
```

---

## Task 1: Golden exemplar — `/test-plan-agent` (Charter)

Build ONE complete agent end-to-end as the quality bar the waves copy. User reviews this before mass production.

**Files:**

- Create: `_sdet/agents/test-plan-agent.yaml`
- Create: `_sdet/knowledge/test-plan-agent.md`
- Create: `.claude/skills/test-plan-agent/SKILL.md`
- Create: `.claude/commands/test-plan-agent.md`
- Modify: `_sdet/agents/agent-manifest.yaml` (add entry, bump version/count)
- Modify: `_sdet/skills/skill-manifest.yaml` (add entry)

**Interfaces:**

- Produces: the canonical file-set shape (YAML section order, knowledge structure, wrapper wording) that Tasks 2–7 replicate for every other agent. Codename **Charter**, type `test-design`, icon 📋.

- [ ] **Step 1: Read the four exemplar files**

Read `_sdet/agents/test-scenario-agent.yaml`, `_sdet/knowledge/test-scenario-agent.md`, `.claude/skills/test-scenario-agent/SKILL.md`, `.claude/commands/test-scenario-agent.md` to internalize structure, section order, and tone.

- [ ] **Step 2: Write `_sdet/agents/test-plan-agent.yaml`**

Persona: Charter, "Senior Test Lead & Test Planning Specialist", icon 📋. Produces IEEE 829-style test plans. Include: `metadata` (capabilities = test plan authoring, scope definition, entry/exit criteria, resource & schedule planning, risk & contingency, test deliverables), `persona` (role/identity/communication_style/principles), `critical_actions` (load project-context.md; read scenario/strategy/risk outputs if present; save to `outputs/test-plan-agent/`; produce Markdown test plan; never invent project values — read from project-context.md), `instructions.activation_prompt` + `step_1_gather_context` … `step_N_present_summary`, `context` (loads project-context.md; reads_from outputs of test-scenario-agent, test-strategy-agent, risk-analysis-agent, srs-agent; writes_to outputs/test-plan-agent/), `output_location`, `output_format`, `menu` (e.g. `[FP] Full Plan`, `[MP] Milestone Plan`, `[UP] Update Plan`).

- [ ] **Step 3: Write `_sdet/knowledge/test-plan-agent.md`**

Header `# Charter — Test Plan Agent Knowledge`. Sections: `## Custom Rules` (IEEE 829 section list, entry/exit criteria rules, scope in/out rules), `## Learnings` (empty fill comment), `## Test Plan Section Reference` (the 16 IEEE 829 sections with one-line guidance each), `## Entry & Exit Criteria Patterns`, `## Risk & Contingency Patterns`, `## Estimation Inputs`. 60–150 lines, real content.

- [ ] **Step 4: Write both wrappers**

`.claude/skills/test-plan-agent/SKILL.md` per the SKILL skeleton (description "Charter authors IEEE 829-style test plans with scope, entry/exit criteria, schedule, and risk."; argument-hint "[milestone, scope, or feature for the test plan]"). `.claude/commands/test-plan-agent.md` = same body without frontmatter.

- [ ] **Step 5: Add registry entries**

Append the manifest entry (type `test-design`, icon 📋) to `_sdet/agents/agent-manifest.yaml` and the skill-manifest entry to `_sdet/skills/skill-manifest.yaml`. Do NOT bump total_agents yet (waves will finalize counts in Task 8) — or set it precisely; either way Task 8 reconciles.

- [ ] **Step 6: Verify structure parity**

Run: `node -e "require('js-yaml')" 2>/dev/null || echo "no js-yaml"` — if unavailable, instead visually diff the new YAML's top-level keys against test-scenario-agent.yaml.
Run: `ls _sdet/agents/test-plan-agent.yaml _sdet/knowledge/test-plan-agent.md .claude/skills/test-plan-agent/SKILL.md .claude/commands/test-plan-agent.md`
Expected: all four paths exist.

- [ ] **Step 7: Commit and PAUSE for user review**

```bash
git add _sdet/agents/test-plan-agent.yaml _sdet/knowledge/test-plan-agent.md .claude/skills/test-plan-agent/ .claude/commands/test-plan-agent.md _sdet/agents/agent-manifest.yaml _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add test-plan-agent (Charter) as golden exemplar for v4.0 expansion

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

Present the exemplar to the user. Get approval on structure/depth/tone before running the waves. Apply any requested changes to this agent AND fold them into the wave subagent brief.

---

## Task 2: Wave A — Requirements Engineering (7 new agents)

**Files (create per agent; `<name>` ∈ the 7 below):**

- Create: `_sdet/agents/<name>.yaml`, `_sdet/knowledge/<name>.md`, `.claude/skills/<name>/SKILL.md`, `.claude/commands/<name>.md`

**Agents (command → codename → scope; type `requirements-engineering`, icon 📋):**

1. `requirements-agent` → Elicitor → requirements elicitation & refinement
2. `traceability-agent` → Weaver → RTM: requirements ↔ tests ↔ defects
3. `dependency-analysis-agent` → Mapper → package/service dependency risk analysis
4. `api-analysis-agent` → Inspector → API surface inventory & testability review
5. `database-analysis-agent` → Schemist → schema/ERD analysis & data-layer testability
6. `architecture-agent` → Blueprint → system architecture documentation & review
7. `risk-analysis-agent` → Assessor → product/quality risk register & scoring

**Interfaces:**

- Consumes: the exemplar file-set shape from Task 1 (approved).
- Produces: 7 agents' file-sets. No registry edits by subagents.

- [ ] **Step 1: Dispatch 7 parallel subagents (one per agent)**

Each subagent brief: "Read `_sdet/agents/test-plan-agent.yaml`, `_sdet/knowledge/test-plan-agent.md`, `.claude/skills/test-plan-agent/SKILL.md`, `.claude/commands/test-plan-agent.md` as the structural template. Create the four files for agent `<name>` (codename `<Codename>`, title `<Title>`, type `requirements-engineering`, icon 📋) covering scope: `<scope>`. Follow every Global Constraint (project-agnostic, read values from project-context.md, outputs to `outputs/<name>/`, no Google Chat step, independence). Knowledge file = 60–150 lines of real `<domain>` content: checklists, technique tables, format specs — NO placeholders. Do NOT touch any registry file, CLAUDE.md, or any file outside your four. Do NOT reformat other files." Pick a fitting `<Title>` per agent (e.g. Elicitor = "Senior Requirements Engineer & Elicitation Specialist").

- [ ] **Step 2: Adversarial scan**

Dispatch the `adversarial-scanner` subagent over the 28 new files: check for placeholder/TBD text, missing YAML sections vs the exemplar, codename/icon mismatches, hardcoded project values, cross-agent handoffs. Fix any flagged issue.

- [ ] **Step 3: Central registry edit**

Add 7 entries to `_sdet/agents/agent-manifest.yaml` and 7 to `_sdet/skills/skill-manifest.yaml` (type `requirements-engineering`).

- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add Requirements Engineering wave — 7 agents (Elicitor, Weaver, Mapper, Inspector, Schemist, Blueprint, Assessor)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 3: Wave B — Test Design (12 new agents)

**Agents (type `test-design`, icon 🧪); Charter from Task 1 already done:**

1. `test-estimation-agent` → Estimator → effort estimation (WBS, 3-point, test-point)
2. `test-strategy-agent` → Tactician → org/project-level test strategy
3. `environment-agent` → Provisioner → test environment planning & readiness checks
4. `test-data-agent` → Fabricator → test data design, synthesis, masking
5. `test-design-agent` → Designer → test _design techniques_ applied to suites; coverage review/optimization — distinct from Scriptor's template pipeline (renamed from test-case-agent, which the parallel session took for the existing Scriptor)
6. `exploratory-test-agent` → Explorer → SBTM charters, tours, session notes
7. `negative-test-agent` → Contrarian → negative & error-path test design
8. `boundary-test-agent` → Brink → BVA-focused test design
9. `equivalence-agent` → Partitioner → equivalence class partitioning
10. `decision-table-agent` → Tabulator → decision table technique
11. `state-transition-agent` → Switcher → state transition technique
12. `workflow-agent` → **already exists (Pathfinder)** — SKIP creating; only ensure it is re-tagged `test-design` in Task 8.

**Files:** create the four-file set per agent for the 11 to build (all above except workflow-agent).

- [ ] **Step 1: Dispatch 11 parallel subagents** using the same brief as Task 2 Step 1, with type `test-design`, icon 🧪, and each agent's scope. For the 6 technique agents (Contrarian, Brink, Partitioner, Tabulator, Switcher, Designer), the knowledge file must contain the actual technique mechanics (how to derive cases, worked example table, common mistakes) — this is their core value.
- [ ] **Step 2: Adversarial scan** over the 44 new files (as Task 2 Step 2). Fix issues.
- [ ] **Step 3: Central registry edit** — add 11 entries to each manifest (type `test-design`).
- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add Test Design wave — 11 agents (Estimator, Tactician, Provisioner, Fabricator, Designer, Explorer, Contrarian, Brink, Partitioner, Tabulator, Switcher)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 4: Wave C — Test Automation (14 new agents)

**Agents (type `test-automation`, icon 🤖):**

1. `contract-test-agent` → Pactkeeper → consumer-driven contract testing (Pact-style)
2. `swagger-agent` → Curator → OpenAPI/Swagger spec-driven test generation & spec linting
3. `postman-agent` → Courier → Postman collection authoring/conversion
4. `playwright-agent` → Stagehand → Playwright framework specialist (config, fixtures, flaky-test debugging, upgrades) — distinct from Automator
5. `visual-testing-agent` → Pixel → visual regression testing
6. `jmeter-agent` → Meter → JMeter test plan specialist
7. `k6-agent` → Surge → k6 scripting specialist
8. `load-test-agent` → Hauler → load test design & execution
9. `stress-test-agent` → Crusher → stress testing to breakpoint
10. `spike-test-agent` → Spiker → sudden-surge testing
11. `soak-test-agent` → Endurer → endurance/soak testing
12. `sql-agent` → Querier → SQL authoring & query-based verification
13. `database-validation-agent` → Verifier → data integrity/migration validation testing
14. `migration-agent` → Migrator → DB/data migration test planning & execution

(Note: /selenium-agent, /cypress-agent, /mobile-automation-agent were dropped per user on 2026-07-17.)

- [ ] **Step 1: Dispatch 14 parallel subagents** (brief as Task 2 Step 1; type `test-automation`, icon 🤖). Automation-tooling agents (Stagehand, Meter, Surge) must respect the protected-files rule — they may _describe_ config but must NOT modify `automation/playwright.config.js` or `automation/package.json`; outputs go to `outputs/<name>/`.
- [ ] **Step 2: Adversarial scan** over the 56 new files. Fix issues.
- [ ] **Step 3: Central registry edit** — add 14 entries to each manifest (type `test-automation`).
- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add Test Automation wave — 14 agents (Pactkeeper, Curator, Courier, Stagehand, Pixel, Meter, Surge, Hauler, Crusher, Spiker, Endurer, Querier, Verifier, Migrator)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 5: Wave D — Reporting & Documentation (5 new agents)

**Agents (type `reporting-documentation`, icon 📊):**

1. `root-cause-agent` → Digger → RCA (5 Whys, fishbone, timeline)
2. `test-summary-agent` → Digest → test summary reports (IEEE 829 TSR)
3. `execution-report-agent` → Reporter → execution/cycle reports from run data
4. `qa-dashboard-agent` → Gauge → QA metrics dashboards
5. `documentation-agent` → Scribe → QA process & framework documentation

- [ ] **Step 1: Dispatch 5 parallel subagents** (brief as Task 2 Step 1; type `reporting-documentation`, icon 📊).
- [ ] **Step 2: Adversarial scan** over the 20 new files. Fix issues.
- [ ] **Step 3: Central registry edit** — add 5 entries to each manifest.
- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add Reporting & Documentation wave — 5 agents (Digger, Digest, Reporter, Gauge, Scribe)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 6: Wave E — Quality & Compliance (10 new agents)

**Agents (type `quality-compliance`, icon 🛡):**

1. `security-test-agent` → Shield → security test planning & execution
2. `penetration-agent` → Breaker → **authorized** pen-test planning & reporting — YAML MUST state the boundary: operates only on own applications with written authorization; refuses otherwise
3. `authentication-agent` → Keymaster → authN/authZ & session testing
4. `accessibility-agent` → Advocate → accessibility testing (axe, screen readers)
5. `wcag-agent` → Auditor → WCAG 2.2 success-criteria audits
6. `hipaa-agent` → Guardian → HIPAA/PHI-focused audit
7. `soc2-agent` → Attestor → SOC 2 trust-criteria audit
8. `ccpa-agent` → Steward → CCPA/privacy audit
9. `fhir-agent` → Interop → FHIR conformance testing
10. `code-review-agent` → Critic → QA-lens code review of test & app code

(Note: /owasp-agent was dropped per user on 2026-07-17.)

- [ ] **Step 1: Dispatch 10 parallel subagents** (brief as Task 2 Step 1; type `quality-compliance`, icon 🛡). The Breaker (`penetration-agent`) brief MUST include the authorization boundary in `critical_actions` and `persona.principles`.
- [ ] **Step 2: Adversarial scan** over the 40 new files. Additionally verify the penetration-agent authorization boundary is present. Fix issues.
- [ ] **Step 3: Central registry edit** — add 10 entries to each manifest.
- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add Quality & Compliance wave — 10 agents (Shield, Breaker, Keymaster, Advocate, Auditor, Guardian, Attestor, Steward, Interop, Critic)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 7: Wave F — DevOps & CI/CD (8 new agents)

**Agents (type `devops-cicd`, icon ☁):**

1. `pipeline-agent` → Conductor → CI/CD pipeline design for test stages
2. `github-agent` → Octo → GitHub Actions & repo workflow
3. `jenkins-agent` → Butler → Jenkins pipeline specialist
4. `docker-agent` → Stevedore → containerized test environments
5. `kubernetes-agent` → Helmsman → K8s test infra & testing in clusters
6. `prompt-agent` → Promptsmith → prompt engineering for QA workflows
7. `refactor-agent` → Sculptor → test-code refactoring & cleanup
8. `learning-agent` → Mentor → QA upskilling paths & katas

(Note: /azure-devops-agent was dropped per user on 2026-07-17.)

- [ ] **Step 1: Dispatch 8 parallel subagents** (brief as Task 2 Step 1; type `devops-cicd`, icon ☁). Sculptor (`refactor-agent`) must respect protected files and only refactor code under `outputs/`/test suites it is explicitly pointed at; never restructure `automation/explorer/` or protected configs.
- [ ] **Step 2: Adversarial scan** over the 32 new files. Fix issues.
- [ ] **Step 3: Central registry edit** — add 8 entries to each manifest.
- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/ _sdet/knowledge/ .claude/skills/ .claude/commands/ _sdet/skills/skill-manifest.yaml
git commit -m "feat(agents): add DevOps & CI/CD wave — 8 agents (Conductor, Octo, Butler, Stevedore, Helmsman, Promptsmith, Sculptor, Mentor)

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 8: Finalize registries, re-tag existing agents, update docs

**Files:**

- Modify: `_sdet/agents/agent-manifest.yaml`
- Modify: `_sdet/config/sdet-config.yaml`
- Modify: `CLAUDE.md` (root)

**Interfaces:**

- Consumes: all agent entries added in Tasks 1–7.

- [ ] **Step 1: Re-tag existing 18 agents' `type` values** in `_sdet/agents/agent-manifest.yaml` to the 6 new taxonomy values per spec §2/§4. NOTE: the parallel session renamed four existing agents on disk — use these current names: `test-case-agent` (Scriptor, was test-case-generator), `bug-report-agent` (was bug-reporter), `simple-bug-report-agent` (was simple-bug-reporter), `jira-bug-tracker-agent` (was jira-bug-tracker). Mapping: repo-analysis-agent → `requirements-engineering`; test-scenario-agent, test-case-agent, workflow-agent → `test-design`; api-test-agent, automation-agent, performance-test-agent → `test-automation`; bug-report-agent, simple-bug-report-agent, jira-bug-tracker-agent, release-note-agent → `reporting-documentation`; retest-agent, compliance-agent → `quality-compliance`.

- [ ] **Step 2: Set final counts and version**

In `_sdet/agents/agent-manifest.yaml`: `manifest.version: "4.0.0"`, `manifest.total_agents: 74`. In `_sdet/config/sdet-config.yaml`: `system.version: "4.0.0"` (and `system.name` may become "SDET Agent System v4").

- [ ] **Step 3: Verify manifest count matches files**

Run: `grep -c '^  - id:' _sdet/agents/agent-manifest.yaml`
Expected: `74`
Run: `ls _sdet/agents/*.yaml | grep -v agent-manifest | wc -l`
Expected: `74`
Run: `grep -c '^  - command:' _sdet/skills/skill-manifest.yaml`
Expected: `74` (18 existing + 56 new).

- [ ] **Step 4: Verify no duplicate codenames**

Run: `grep '^    name:' _sdet/agents/agent-manifest.yaml | sort | uniq -d`
Expected: empty output (no duplicates).

- [ ] **Step 5: Update root `CLAUDE.md`**

Update the "SDET Multi-Agent QA System" overview: agent count (74), the 6-category taxonomy, and the `_sdet/agents/` / `_sdet/knowledge/` counts in the Agent System and Key Paths sections. Do NOT alter the Git Rules or Protected Files sections.

- [ ] **Step 6: Commit**

```bash
git add _sdet/agents/agent-manifest.yaml _sdet/config/sdet-config.yaml CLAUDE.md
git commit -m "feat(agents): finalize v4.0 — re-tag 18 existing agents, bump manifest to 74 agents / v4.0.0

Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>"
```

---

## Task 9: Full-system verification pass

**Interfaces:**

- Consumes: the finished 74-agent system.

- [ ] **Step 1: Every agent has all four files**

Run this check (Bash):

```bash
for f in _sdet/agents/*.yaml; do
  n=$(basename "$f" .yaml); [ "$n" = "agent-manifest" ] && continue
  for p in "_sdet/knowledge/$n.md" ".claude/skills/$n/SKILL.md" ".claude/commands/$n.md"; do
    [ -f "$p" ] || echo "MISSING: $p";
  done
done
```

Expected: no output. Fix any missing file.

- [ ] **Step 2: Every agent is in both manifests**

```bash
for f in _sdet/agents/*.yaml; do
  n=$(basename "$f" .yaml); [ "$n" = "agent-manifest" ] && continue
  grep -q "\"$n\"" _sdet/agents/agent-manifest.yaml || echo "NOT IN agent-manifest: $n"
  grep -q "/$n\"" _sdet/skills/skill-manifest.yaml || echo "NOT IN skill-manifest: $n"
done
```

Expected: no output.

- [ ] **Step 3: No placeholder text in any new knowledge file**

```bash
grep -rniE "TBD|TODO|FIXME|lorem ipsum|fill in|placeholder" _sdet/knowledge/ | grep -viE "Add learnings|<!--" || echo "clean"
```

Expected: `clean` (or only the intentional `## Learnings` fill comments). Fix real placeholders.

- [ ] **Step 4: YAML validity of all agent files**

```bash
cd automation && node -e "const y=require('js-yaml'),fs=require('fs'),p=require('path');const d='../_sdet/agents';for(const f of fs.readdirSync(d)){if(!f.endsWith('.yaml'))continue;try{y.load(fs.readFileSync(p.join(d,f),'utf8'))}catch(e){console.log('BAD YAML',f,e.message)}}" 2>/dev/null || echo "js-yaml unavailable — skip"
```

Expected: no `BAD YAML` lines (or the skip message if js-yaml isn't installed).

- [ ] **Step 5: Report to user**

Summarize: 74 agents live, 56 new across 6 categories, all verification checks green, commits on `sdet-agents-dev` (not pushed). List the commit hashes. Ask whether to push to `sdet-agents-dev`.

---

## Self-Review notes

- **Spec coverage:** every roster row in spec §4 maps to a task — existing 18 (re-tag in Task 8), Charter (Task 1), and the 55 remaining new agents across Waves A–F (Tasks 2–7). 1 + 7 + 11 + 14 + 5 + 10 + 8 = 56 new agents. ✔
- **Dropped agents:** selenium/cypress/mobile-automation/owasp/azure-devops are absent from all tasks. ✔
- **Duplicates differentiated:** test-case-agent (Designer) and playwright-agent (Stagehand) carry explicit "distinct from" scope notes. ✔
- **Registry conflict avoidance:** wave subagents never touch shared files; central edits happen in main context per wave. ✔
- **Placeholder scan:** knowledge `## Learnings` fill-comments are intentional and excluded from the placeholder gate in Task 9 Step 3. ✔
