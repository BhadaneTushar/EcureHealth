# SDET Agent System v4.0 — 79-Agent Expansion Design

**Date:** 2026-07-17
**Status:** Approved by Tushar (design review 2026-07-17)
**Branch:** `sdet-agents-dev` (never push to `main`; push only on explicit request)

## 1. Goal

Expand the SDET multi-agent QA system from 18 agents to **79 standalone agents** (61 new), reorganized under a 6-category taxonomy. Every agent is a full standalone agent at parity with the existing 18 — no aliases, no thin wrappers.

## 2. Taxonomy (manifest `type` values)

| Category                  | `type` value               | Icon |
| ------------------------- | -------------------------- | ---- |
| Requirements Engineering  | `requirements-engineering` | 📋   |
| Test Design               | `test-design`              | 🧪   |
| Test Automation           | `test-automation`          | 🤖   |
| Reporting & Documentation | `reporting-documentation`  | 📊   |
| Quality & Compliance      | `quality-compliance`       | 🛡    |
| DevOps & CI/CD            | `devops-cicd`              | ☁    |

Existing 18 agents keep their YAML content but are re-tagged to these categories. Manifest version bumps to **4.0.0**, `total_agents: 79`.

## 3. Per-agent deliverables (× 61 new)

Each new agent ships the same artifact set as the existing 18:

1. `_sdet/agents/<name>.yaml` — persona (unique codename, icon, title), activation flow (load `project-context.md`, load knowledge file), command menu, detailed workflow steps, Google Chat notification convention (skip silently if no webhook), output conventions to `outputs/<agent-name>/`.
2. `_sdet/knowledge/<name>.md` — 60–150 lines of real domain content (checklists, technique references, format specs). No placeholder text.
3. `.claude/skills/<name>/SKILL.md` — slash command that loads the agent definition and adopts the persona.
4. Entry in `_sdet/agents/agent-manifest.yaml`.
5. Entry in `_sdet/skills/skill-manifest.yaml`.

Updated once centrally at the end: root `CLAUDE.md`, `_sdet/config/sdet-config.yaml`.

## 4. Full roster (79 agents)

Existing agents marked ✔.

### 📋 Requirements Engineering (13)

| Command                      | Codename  | Notes                                        |
| ---------------------------- | --------- | -------------------------------------------- |
| /mom-agent ✔                 | Recorder  | existing                                     |
| /user-stories-agent ✔        | Narrator  | existing                                     |
| /srs-agent ✔                 | Specifier | existing                                     |
| /knowledge-search-agent ✔    | Finder    | existing                                     |
| /acceptance-criteria-agent ✔ | Definer   | existing                                     |
| /repo-analysis-agent ✔       | Scanner   | existing                                     |
| /requirements-agent          | Elicitor  | requirements elicitation & refinement        |
| /traceability-agent          | Weaver    | RTM: requirements ↔ tests ↔ defects          |
| /dependency-analysis-agent   | Mapper    | package/service dependency risk analysis     |
| /api-analysis-agent          | Inspector | API surface inventory & testability review   |
| /database-analysis-agent     | Schemist  | schema/ERD analysis & data-layer testability |
| /architecture-agent          | Blueprint | system architecture documentation & review   |
| /risk-analysis-agent         | Assessor  | product/quality risk register & scoring      |

### 🧪 Test Design (14)

| Command                 | Codename    | Notes                                                                                                               |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| /test-scenario-agent ✔  | Strategist  | existing                                                                                                            |
| /test-case-generator ✔  | Scriptor    | existing — template-driven test case producer                                                                       |
| /workflow-agent ✔       | Pathfinder  | existing                                                                                                            |
| /test-plan-agent        | Charter     | IEEE 829-style test plans                                                                                           |
| /test-estimation-agent  | Estimator   | effort estimation (WBS, 3-point, test-point)                                                                        |
| /test-strategy-agent    | Tactician   | org/project-level test strategy                                                                                     |
| /environment-agent      | Provisioner | test environment planning & readiness checks                                                                        |
| /test-data-agent        | Fabricator  | test data design, synthesis, masking                                                                                |
| /test-case-agent        | Designer    | test _design techniques_ applied to suites; reviews/optimizes coverage — distinct from Scriptor's template pipeline |
| /exploratory-test-agent | Explorer    | SBTM charters, tours, session notes                                                                                 |
| /negative-test-agent    | Contrarian  | negative & error-path test design                                                                                   |
| /boundary-test-agent    | Brink       | BVA-focused test design                                                                                             |
| /equivalence-agent      | Partitioner | equivalence class partitioning                                                                                      |
| /decision-table-agent   | Tabulator   | decision table technique                                                                                            |
| /state-transition-agent | Switcher    | state transition technique                                                                                          |

### 🤖 Test Automation (20)

| Command                    | Codename   | Notes                                                                                                         |
| -------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------- |
| /api-test-agent ✔          | Requester  | existing                                                                                                      |
| /automation-agent ✔        | Automator  | existing — E2E test writer                                                                                    |
| /performance-test-agent ✔  | Benchmark  | existing                                                                                                      |
| /contract-test-agent       | Pactkeeper | consumer-driven contract testing (Pact-style)                                                                 |
| /swagger-agent             | Curator    | OpenAPI/Swagger spec-driven test generation & spec linting                                                    |
| /postman-agent             | Courier    | Postman collection authoring/conversion                                                                       |
| /playwright-agent          | Stagehand  | Playwright _framework specialist_: config, fixtures, flaky-test debugging, upgrades — distinct from Automator |
| /selenium-agent            | Gridmaster | Selenium WebDriver/Grid automation                                                                            |
| /cypress-agent             | Runner     | Cypress automation                                                                                            |
| /mobile-automation-agent   | Mobilizer  | Appium/mobile automation                                                                                      |
| /visual-testing-agent      | Pixel      | visual regression testing                                                                                     |
| /jmeter-agent              | Meter      | JMeter test plan specialist                                                                                   |
| /k6-agent                  | Surge      | k6 scripting specialist                                                                                       |
| /load-test-agent           | Hauler     | load test design & execution                                                                                  |
| /stress-test-agent         | Crusher    | stress testing to breakpoint                                                                                  |
| /spike-test-agent          | Spiker     | sudden-surge testing                                                                                          |
| /soak-test-agent           | Endurer    | endurance/soak testing                                                                                        |
| /sql-agent                 | Querier    | SQL authoring & query-based verification                                                                      |
| /database-validation-agent | Verifier   | data integrity/migration validation testing                                                                   |
| /migration-agent           | Migrator   | DB/data migration test planning & execution                                                                   |

### 📊 Reporting & Documentation (9)

| Command                 | Codename | Notes                                 |
| ----------------------- | -------- | ------------------------------------- |
| /bug-reporter ✔         | Catcher  | existing                              |
| /bugreport ✔            | Spotter  | existing                              |
| /jira-bug-tracker ✔     | Tracker  | existing                              |
| /release-note-agent ✔   | Releaser | existing                              |
| /root-cause-agent       | Digger   | RCA (5 Whys, fishbone, timeline)      |
| /test-summary-agent     | Digest   | test summary reports (IEEE 829 TSR)   |
| /execution-report-agent | Reporter | execution/cycle reports from run data |
| /qa-dashboard-agent     | Gauge    | QA metrics dashboards                 |
| /documentation-agent    | Scribe   | QA process & framework documentation  |

### 🛡 Quality & Compliance (13)

| Command               | Codename   | Notes                                       |
| --------------------- | ---------- | ------------------------------------------- |
| /retest-agent ✔       | Gatekeeper | existing                                    |
| /compliance-agent ✔   | Sentinel   | existing                                    |
| /security-test-agent  | Shield     | security test planning & execution          |
| /owasp-agent          | Warden     | OWASP Top 10 / ASVS focused audits          |
| /penetration-agent    | Breaker    | authorized pen-test planning & reporting    |
| /authentication-agent | Keymaster  | authN/authZ & session testing               |
| /accessibility-agent  | Advocate   | accessibility testing (axe, screen readers) |
| /wcag-agent           | Auditor    | WCAG 2.2 success-criteria audits            |
| /hipaa-agent          | Guardian   | HIPAA/PHI-focused audit                     |
| /soc2-agent           | Attestor   | SOC 2 trust-criteria audit                  |
| /ccpa-agent           | Steward    | CCPA/privacy audit                          |
| /fhir-agent           | Interop    | FHIR conformance testing                    |
| /code-review-agent    | Critic     | QA-lens code review of test & app code      |

### ☁ DevOps & CI/CD (10)

| Command             | Codename    | Notes                                 |
| ------------------- | ----------- | ------------------------------------- |
| /pipeline-agent     | Conductor   | CI/CD pipeline design for test stages |
| /github-agent       | Octo        | GitHub Actions & repo workflow        |
| /azure-devops-agent | Azurite     | Azure DevOps pipelines & test plans   |
| /jenkins-agent      | Butler      | Jenkins pipeline specialist           |
| /docker-agent       | Stevedore   | containerized test environments       |
| /kubernetes-agent   | Helmsman    | K8s test infra & testing in clusters  |
| /prompt-agent       | Promptsmith | prompt engineering for QA workflows   |
| /refactor-agent     | Sculptor    | test-code refactoring & cleanup       |
| /learning-agent     | Mentor      | QA upskilling paths & katas           |

Note: `/penetration-agent` operates strictly in an authorized-engagement context (own applications, written authorization); its YAML must state this boundary.

## 5. Conventions (all new agents)

- Load `project-context.md` on activation; read portal names, credentials, Jira config from it. Stay project-agnostic (SDET is a template).
- Outputs go to `outputs/<agent-name>/`.
- Google Chat webhook notification when waiting for approval; skip silently if unconfigured.
- Do not touch protected files (`automation/playwright.config.js`, `automation/package.json`, `automation/explorer/`, `automation/config/qa-retest-config.json`, `.env`).
- Persona codenames are unique across all 79 agents.

## 6. Build execution

1. **Golden exemplar first:** build one complete agent (proposed: `/test-plan-agent` "Charter") for user review before mass production.
2. **6 waves of parallel subagents**, one per category. Each subagent writes complete agent YAML + knowledge + skill files only (no shared-file edits).
3. **Registry files** (`agent-manifest.yaml`, `skill-manifest.yaml`, `CLAUDE.md`, `sdet-config.yaml`) edited centrally in the main context after each wave to avoid write conflicts.
4. **Review pass after each wave:** adversarial scan for placeholder text, persona/name collisions, convention violations.
5. **Git:** one commit per wave (+ one for the spec), conventional commit format, on `sdet-agents-dev`, no push.

## 7. Risks

- **Content quality dilution at this scale** — mitigated by golden exemplar, per-wave review pass, and full-parity knowledge requirement (no stub files).
- **Registry merge conflicts** — mitigated by central-only edits to shared files.
- **Codename collisions** — roster above is the single source of truth; review pass re-checks.
