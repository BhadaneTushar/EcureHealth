# SDET Agent Consolidation & Token Optimization — Audit and Plan

- **Date:** 2026-10-16
- **Branch inspected:** `Development` @ `35e4a31`. The working tree has uncommitted `test-scenario-agent` changes, which were read but not touched.
- **Status:** **Audit and proposal only.** No agent, knowledge, config, hook or manifest file has been changed. Nothing is merged, deleted or pushed. Every change below needs review and approval first.
- **Builds on:** the October pilot (`bbf95b0`, reports in this folder: `optimization-audit.md`, `baseline-vs-optimized.md`, `regression-results.md`). That pilot optimized loading inside each agent. This audit covers overlap **between** agents.

---

## 0. Executive summary

1. **76 agents in two populations.**
   - 23 hand-built "core" agents: workflow-backed, their outputs read by many other agents.
   - 53 template agents generated on 2026-07-17 in six waves from one exemplar (`test-plan-agent`). Of these, **33 have zero consumers** of their outputs and no team or workflow link.
2. **No usage telemetry exists.** `outputs/` contains only `.gitkeep`, `outputs/_system/logs/` is empty, and the 6 local transcripts are authoring sessions, not agent runs. "Unused" cannot be shown, so **no agent is recommended for REMOVE.**
3. **Verdicts:**

   | Verdict | Count |
   |---|---|
   | KEEP | 45 |
   | SIMPLIFY | 19 |
   | MERGE | 9 |
   | INVESTIGATE | 3 |
   | REMOVE | 0 |

   The agent count goes 76 → 67 (66 if `jmeter` is merged later).
4. **Merges change per-task tokens far less than you would expect.** Only one agent loads per task. A merge saves about **35 tokens per model call** (the agent's line in the always-loaded command list) and about 20 KB of repository text. A user of a merged mode loads **about 4–8 KB more** than before, unless the moved material is loaded on demand. Merges are justified mainly by:
   - removing duplicated and **conflicting** instructions (e.g. 3 different BVA conventions, 3 bug severity scales);
   - better routing;
   - lower maintenance cost.

   Token savings are a secondary reason.
5. **The largest measured per-task savings come from SIMPLIFY, not MERGE.** Static byte estimates per affected run:

   | Agent / run type | Saving per run |
   |---|---|
   | `workflow-agent` GEN/COV/XP | −33 KB |
   | `compliance-agent` | −23 KB |
   | `repo-analysis` | −12 KB (YAML) |
   | `bug-report` (when not filing) | −9.5 KB |
   | `retest` (until Jira phases) | −8 KB |
   | `api-test` | −6–8 KB, plus re-discovery tool calls avoided |
   | `test-case` | −6–8 KB |
   | `scenario-runner` | −5 KB |

6. **The audit found governance and safety gaps.** These come **before** any token work (Phase 0):
   - Jira writes made through MCP are **not gated by the hook**.
   - Three agents run with **no governance activation**, so the hooks do nothing during their runs.
   - Performance recordings, which may contain PHI, are **not gitignored**, although the knowledge file says they are.
   - `release-note-agent` copies **portal credentials into a client-facing note**.
7. **Broken handoffs and conflicts** were found in every cluster (§4.3, §4.4). Several are correctness bugs on the main pipeline, for example: test-scenario → test-case cannot find its input at HEAD.

**Measured vs estimated.**
- **Measured:** byte sizes, file counts, dependency graph, line duplication, command-list cost, hook matchers, and the presence or absence of files and rules.
- **Estimated:** all token figures. They use bytes ÷ 4, the same proxy as the October audit, and are not tokenizer counts.
- **Not measured:** task success, tool calls, retries, output tokens and runtime. These need the replay in §7. Until then they are **N/A**, not guessed.

---

## 1. Method and evidence

| Step | How | Evidence type |
|---|---|---|
| Inventory | Parsed all 76 YAMLs and the manifest. Measured YAML, `instructions`, `persona`, `critical_actions`, knowledge and wrappers. Checked command/skill/manifest/team/workflow presence. | Measured |
| Provenance | `git log --diff-filter=A` per agent file | Measured |
| Consumers | grep of `outputs/<id>` across all agents, knowledge and workflow files | Measured (static references) |
| Cross-agent copy-paste | Lines over 25 characters shared by 10 or more agents | Measured: **3%** of YAML bytes. Duplication is paraphrased, not copied. |
| Rules restated inside one agent | Lexical overlap of principles vs critical_actions vs knowledge "Custom Rules" | Heuristic: about 0.4–1 KB per agent (lower bound, because paraphrase is missed) |
| Content overlap | 8 read-only subagents each read the **full** YAML and knowledge of one cluster and cited `file:line`. Key claims were re-verified directly (see §1.1). | Read-and-verified |
| Always-loaded cost | First line of 76 command files = 10,508 characters | Measured: about 2.6k tokens on **every** model call, about 35 tokens per agent |

### 1.1 Claims re-verified by hand (not taken from subagents on trust)
- `performance/` scripts do not exist (no directory, no git history).
- `outputs/performance-test-agent/` is not gitignored (`git check-ignore` → not ignored). Contradicts `knowledge/performance-test-agent.md:140`.
- `test-case-agent.yaml:68,108` reads per-portal CSVs. At HEAD, `test-scenario-agent.yaml:257` already says "replaces the old per-portal CSVs". The working tree removes CSV entirely.
- `api-test-agent` `reads_from` lacks `outputs/api-analysis-agent/`.
- `database-validation-agent.yaml:62` allows checks against prod with confirmation. Its knowledge (line 41) includes a parent-row delete check.
- `negative-test-agent.yaml:44,63` refers to a non-existent `security-reviewer`.
- `scenario-runner-agent` and `demo-video-agent`: 0 GOVERNANCE lines and no `governance:` block.
- `workflow-agent.yaml` `context.loads` always includes `_sdet/knowledge/automation-agent.md` (33 KB).
- `automation-agent.yaml:368,503` reads `outputs/coverage-mapper/…`, an agent that does not exist.
- The `simple-bug-report-agent` command and skill wrappers contain 0 references to its YAML, `shared.md` or governance.
- `.claude/settings.json` registers `agent-guard` only for `Bash|Edit|Write`. Its Jira check (`agent-guard.js:105-129`) only matches REST URLs in shell commands.
- `release-note-agent.yaml:120-131` pre-fills portal usernames and passwords into the release note.
- The scale system was removed in `c0847dd` (March) and re-created as a `default: ask` stub in `bbf95b0`. 65 wrappers still load it.

---

## 2. Complete agent inventory (deliverable 1 + 3)

\* **Est. load/task** = command wrapper + YAML + knowledge + `shared.md` (8.4 KB) + `project-context.md` (5.2 KB). The token figure uses bytes ÷ 4. It excludes workflow packages, on-demand references and upstream outputs. Agents that also load a workflow (e.g. `bug-report`, `api-test`, `test-case`) load more.

**Consumers** = how many other agent, knowledge or workflow files reference `outputs/<id>/`. `shared.md` is excluded.

| # | Agent (persona) | Cat | Purpose | YAML KB | Know KB | Est. load/task* | Consumers | Verdict |
|---|---|---|---|---|---|---|---|---|
| 1 | `docker` (Stevedore) | DevOps | Containerizes test environments with Docker — Dockerfiles, compose stacks, health checks, … | 17.4 | 7.1 | 39 KB ≈ 9.9k tok | 1 | **KEEP**  |
| 2 | `github` (Octo) | DevOps | Implements testing CI on GitHub Actions — workflow YAML, matrix builds, caching, artifacts… | 16.0 | 6.4 | 37 KB ≈ 9.4k tok | 0 | **SIMPLIFY**  |
| 3 | `jenkins` (Butler) | DevOps | Implements testing CI on Jenkins — declarative/scripted Jenkinsfiles, parallel stages, cre… | 15.5 | 7.4 | 37 KB ≈ 9.4k tok | 0 | **SIMPLIFY**  |
| 4 | `kubernetes` (Helmsman) | DevOps | Runs and tests workloads on Kubernetes — Job/CronJob test runners, ephemeral namespaces pe… | 16.5 | 8.3 | 39 KB ≈ 10.0k tok | 0 | **KEEP**  |
| 5 | `learning` (Mentor) | DevOps | Builds QA upskilling paths, hands-on katas, knowledge-check quizzes, and skills-gap assess… | 14.3 | 8.5 | 37 KB ≈ 9.4k tok | 0 | **KEEP**  |
| 6 | `pipeline` (Conductor) | DevOps | Designs tool-agnostic CI/CD test pipelines — stage design, parallelization/sharding, quali… | 21.3 | 10.0 | 46 KB ≈ 11.7k tok | 2 | **KEEP**  |
| 7 | `prompt` (Promptsmith) | DevOps | Engineers and refines prompts for QA/AI workflows — prompt patterns, guardrails, QA templa… | 14.5 | 8.3 | 37 KB ≈ 9.5k tok | 0 | **KEEP**  |
| 8 | `refactor` (Sculptor) | DevOps | Behavior-preserving refactoring of test code — POM extraction, DRY, flaky-pattern fixes, d… | 14.4 | 8.2 | 37 KB ≈ 9.5k tok | 0 | **KEEP**  |
| 9 | `accessibility` (Advocate) | Q&C | Designs and runs accessibility testing — axe/Lighthouse scans, keyboard nav, screen reader… | 15.6 | 9.0 | 39 KB ≈ 10.0k tok | 1 | **KEEP**  |
| 10 | `authentication` (Keymaster) | Q&C | Designs authN/authZ tests — session/token security, OAuth2/OIDC, RBAC/ABAC matrices, privi… | 15.9 | 10.0 | 40 KB ≈ 10.3k tok | 0 | **KEEP**  |
| 11 | `ccpa` (Steward) | Q&C | Deep CCPA/CPRA audit — consumer rights, verifiable-request workflow & timelines, sale/shar… | 19.4 | 10.4 | 44 KB ≈ 11.3k tok | 0 | **KEEP**  |
| 12 | `code-review` (Critic) | Q&C | Reviews test code and app changes from a QA/testability lens with severity-rated findings … | 13.3 | 9.0 | 37 KB ≈ 9.4k tok | 1 | **KEEP**  |
| 13 | `compliance` (Sentinel) | Q&C | Audits applications for HIPAA / BAA / SOC 2 / CCPA / California / FHIR / OWASP API / IaC c… | 41.0 | 36.6 | 92 KB ≈ 23.5k tok | 0 | **SIMPLIFY**  |
| 14 | `fhir` (Interop) | Q&C | Tests HL7 FHIR (R4) conformance — profile/StructureDefinition validation, RESTful API, ter… | 18.4 | 9.8 | 42 KB ≈ 10.8k tok | 0 | **KEEP**  |
| 15 | `hipaa` (Guardian) | Q&C | Deep HIPAA audit — Privacy/Security/Breach rules, PHI safeguards, 18 identifiers, and de-i… | 16.9 | 9.4 | 41 KB ≈ 10.4k tok | 0 | **KEEP**  |
| 16 | `penetration` (Breaker) | Q&C | Plans and reports AUTHORIZED penetration tests (PTES methodology, CVSS findings) — require… | 16.1 | 9.4 | 40 KB ≈ 10.2k tok | 0 | **KEEP**  |
| 17 | `retest` (Gatekeeper) | Q&C | Validates bug fixes via Jira, deployment checks, and browser retesting | 26.0 | 0.7 | 41 KB ≈ 10.5k tok | 6 | **SIMPLIFY**  |
| 18 | `scenario-runner` (Runner) | Q&C | Executes a scenario sheet against the app via UI, records Pass/Fail in the sheet, then sav… | 11.3 | 5.7 | 31 KB ≈ 7.9k tok | 2 | **SIMPLIFY**  |
| 19 | `security-test` (Shield) | Q&C | Plans authorized security tests mapped to OWASP Top 10 / ASVS with STRIDE threat modeling … | 16.0 | 12.1 | 42 KB ≈ 10.8k tok | 2 | **KEEP**  |
| 20 | `soc2` (Attestor) | Q&C | Deep SOC 2 readiness audit — five Trust Services Criteria, CC1–CC9 controls, Type I vs II,… | 17.6 | 8.7 | 40 KB ≈ 10.4k tok | 0 | **KEEP**  |
| 21 | `wcag` (Auditor) | Q&C | Audits WCAG 2.2 conformance by success criterion and level (A/AA/AAA) and produces a VPAT-… | 15.6 | 9.8 | 39 KB ≈ 10.1k tok | 0 | **KEEP**  |
| 22 | `bug-report` (Catcher) | Report | Creates structured, actionable bug reports with root cause analysis | 39.4 | 3.4 | 57 KB ≈ 14.6k tok | 8 | **SIMPLIFY**  |
| 23 | `demo-video` (Director) | Report | Produces narrated client-facing feature walkthrough videos from the live QA app | 13.6 | 12.6 | 41 KB ≈ 10.4k tok | 0 | **SIMPLIFY**  |
| 24 | `documentation` (Scribe) | Report | Authors and maintains QA process & framework documentation — process guides, runbooks, onb… | 13.0 | 7.9 | 35 KB ≈ 9.0k tok | 0 | **KEEP**  |
| 25 | `execution-report` (Reporter) | Report | Generates run-level execution/cycle reports from run data (JUnit/Playwright JSON) — pass/f… | 15.6 | 7.6 | 37 KB ≈ 9.6k tok | 2 | **KEEP**  |
| 26 | `jira-bug-tracker` (Tracker) | Report | Fetches bug data from Jira and generates dashboard reports with status/priority metrics | 7.4 | 3.1 | 25 KB ≈ 6.3k tok | 7 | **KEEP**  |
| 27 | `qa-dashboard` (Gauge) | Report | Designs and generates ongoing QA metrics dashboards — KPI catalog, cross-cycle aggregation… | 15.3 | 9.1 | 39 KB ≈ 10.0k tok | 0 | **KEEP**  |
| 28 | `release-note` (Releaser) | Report | Generates milestone-based release notes as Markdown + Word (.docx) from project context an… | 13.7 | 2.6 | 30 KB ≈ 7.8k tok | 0 | **KEEP**  |
| 29 | `root-cause` (Digger) | Report | Performs root cause analysis on defects/incidents — 5 Whys, Fishbone (6M), timeline recons… | 16.4 | 9.2 | 40 KB ≈ 10.2k tok | 0 | **KEEP**  |
| 30 | `simple-bug-report` (Spotter) | Report | Quick, no-ceremony bug reports — no evidence, no user story linking, just the bug | 18.8 | 2.9 | 36 KB ≈ 9.3k tok | 0 | **MERGE** → bug-report ([QB] mode; slim wrapper kept) |
| 31 | `test-summary` (Digest) | Report | Produces the IEEE 829 Test Summary Report at cycle/milestone/release close with a defect m… | 16.3 | 8.4 | 39 KB ≈ 10.0k tok | 2 | **KEEP**  |
| 32 | `acceptance-criteria` (Definer) | Req | Writes acceptance criteria for user stories and creates them in Jira epics | 19.2 | 1.7 | 35 KB ≈ 8.9k tok | 5 | **KEEP**  |
| 33 | `api-analysis` (Inspector) | Req | Inventories an application's API surface from Swagger/Postman/source code and analyzes it … | 15.2 | 7.9 | 37 KB ≈ 9.6k tok | 7 | **KEEP**  |
| 34 | `architecture` (Blueprint) | Req | Documents and reviews system architecture from a QA lens — C4-style components, layers, tr… | 18.6 | 9.8 | 43 KB ≈ 10.9k tok | 10 | **KEEP**  |
| 35 | `database-analysis` (Schemist) | Req | Analyzes database schema/ERD for data-layer testability — table inventory, integrity risks… | 16.0 | 10.3 | 41 KB ≈ 10.4k tok | 7 | **KEEP**  |
| 36 | `dependency-analysis` (Mapper) | Req | Analyzes package/module/service dependencies for testing risk — dependency graph, outdated… | 15.1 | 7.8 | 37 KB ≈ 9.5k tok | 2 | **KEEP**  |
| 37 | `knowledge-search` (Finder) | Req | Searches MOMs, transcripts, and project docs to answer questions with date references | 8.2 | 0.9 | 23 KB ≈ 5.9k tok | 0 | **KEEP**  |
| 38 | `mom` (Recorder) | Req | Generates Minutes of Meeting from transcripts and project documents | 10.7 | 0.7 | 25 KB ≈ 6.5k tok | 7 | **KEEP**  |
| 39 | `repo-analysis` (Scanner) | Req | Analyzes frontend and backend source code architecture, components, and testability | 29.2 | 2.9 | 46 KB ≈ 11.8k tok | 19 | **SIMPLIFY**  |
| 40 | `requirements` (Elicitor) | Req | Elicits and refines raw stakeholder inputs into clear, testable, unambiguous requirements … | 14.8 | 8.7 | 38 KB ≈ 9.6k tok | 8 | **INVESTIGATE** (ID-scheme decision; possible srs merge later) |
| 41 | `risk-analysis` (Assessor) | Req | Builds a scored product/quality risk register (likelihood × impact) to drive risk-based te… | 17.0 | 8.5 | 40 KB ≈ 10.2k tok | 7 | **KEEP**  |
| 42 | `srs` (Specifier) | Req | Generates IEEE 830 SRS documents from project materials | 15.7 | 0.7 | 30 KB ≈ 7.8k tok | 8 | **SIMPLIFY**  |
| 43 | `traceability` (Weaver) | Req | Builds and maintains the Requirements Traceability Matrix linking requirements, stories, s… | 19.3 | 8.5 | 42 KB ≈ 10.7k tok | 0 | **KEEP**  |
| 44 | `user-stories` (Narrator) | Req | Extracts user stories and epics from project documents | 12.3 | 0.7 | 27 KB ≈ 7.0k tok | 12 | **SIMPLIFY**  |
| 45 | `api-test` (Requester) | Auto | Writes Playwright API tests from Swagger, Postman, source code, or manual specs | 34.2 | 7.6 | 56 KB ≈ 14.3k tok | 5 | **SIMPLIFY**  |
| 46 | `automation` (Automator) | Auto | Writes Playwright E2E tests using POM across 6 modes (Exploratory, Direct-from-source, Wor… | 40.9 | 32.3 | 88 KB ≈ 22.5k tok | 10 | **SIMPLIFY**  |
| 47 | `contract-test` (Pactkeeper) | Auto | Designs consumer-driven contract tests (Pact-style) with matchers, provider states, broker… | 16.4 | 8.8 | 39 KB ≈ 10.0k tok | 0 | **KEEP**  |
| 48 | `database-validation` (Verifier) | Auto | Designs data validation/integrity test suites — referential integrity, constraint enforcem… | 16.4 | 8.4 | 39 KB ≈ 10.0k tok | 0 | **SIMPLIFY**  |
| 49 | `jmeter` (Meter) | Auto | JMeter tool specialist — authors and tunes .jmx test plans (thread groups, samplers, asser… | 15.3 | 8.9 | 38 KB ≈ 9.9k tok | 0 | **INVESTIGATE** → performance-test (direction blocked: perf scripts missing) |
| 50 | `k6` (Surge) | Auto | k6 tool specialist — writes JavaScript k6 scripts with scenarios/executors, thresholds, ch… | 15.6 | 6.7 | 36 KB ≈ 9.3k tok | 0 | **KEEP**  |
| 51 | `load-test` (Hauler) | Auto | Load testing discipline — workload modeling, ramp/steady/cooldown profiles, SLA/SLO defini… | 15.4 | 8.0 | 38 KB ≈ 9.6k tok | 3 | **KEEP**  |
| 52 | `migration` (Migrator) | Auto | Plans and tests DB/data migrations — pre/post reconciliation, rollback testing, and expand… | 19.3 | 9.0 | 42 KB ≈ 10.9k tok | 1 | **SIMPLIFY**  |
| 53 | `performance-test` (Benchmark) | Auto | Records a workflow via Playwright, converts HAR to a correlated JMeter test plan, runs loa… | 8.6 | 8.9 | 31 KB ≈ 8.0k tok | 6 | **KEEP**  |
| 54 | `playwright` (Stagehand) | Auto | Playwright framework engineering — config, fixtures, auth-state reuse, network mocking, tr… | 15.4 | 9.3 | 39 KB ≈ 10.0k tok | 0 | **SIMPLIFY**  |
| 55 | `postman` (Courier) | Auto | Authors and manages Postman collections — requests, environments, pm.* test scripts, data-… | 17.4 | 7.6 | 39 KB ≈ 10.0k tok | 0 | **KEEP**  |
| 56 | `soak-test` (Endurer) | Auto | Soak/endurance testing discipline — sustained long-duration load to surface memory leaks, … | 14.9 | 9.7 | 39 KB ≈ 9.9k tok | 0 | **MERGE** → load-test |
| 57 | `spike-test` (Spiker) | Auto | Spike testing discipline — sudden sharp load surges to test elasticity/autoscaling and rec… | 15.6 | 9.5 | 39 KB ≈ 10.1k tok | 0 | **MERGE** → load-test |
| 58 | `sql` (Querier) | Auto | Authors SQL for test verification — asserts data-layer state, reconciles UI/API against DB… | 16.1 | 7.7 | 38 KB ≈ 9.8k tok | 0 | **KEEP**  |
| 59 | `stress-test` (Crusher) | Auto | Stress testing discipline — step-load ramps to the breakpoint, failure-mode capture, and g… | 16.1 | 8.6 | 39 KB ≈ 10.0k tok | 0 | **MERGE** → load-test |
| 60 | `swagger` (Curator) | Auto | Drives testing from an OpenAPI/Swagger spec — lints the spec, derives a path×method×respon… | 17.3 | 9.4 | 41 KB ≈ 10.4k tok | 0 | **MERGE** → api-analysis |
| 61 | `visual-testing` (Pixel) | Auto | Designs visual regression testing — target selection, baseline management, snapshot compar… | 16.1 | 9.4 | 40 KB ≈ 10.2k tok | 0 | **KEEP**  |
| 62 | `boundary-test` (Brink) | Design | Applies boundary value analysis — 2-value and 3-value BVA, off-by-one, and robustness case… | 14.2 | 7.6 | 36 KB ≈ 9.2k tok | 0 | **MERGE** → test-design |
| 63 | `decision-table` (Tabulator) | Design | Applies decision table testing — condition/action tables, don't-care collapsing, and one t… | 15.2 | 7.8 | 37 KB ≈ 9.5k tok | 0 | **MERGE** → test-design |
| 64 | `environment` (Provisioner) | Design | Plans and verifies test environments — tiers, config, dependencies, test doubles, and a go… | 18.2 | 8.7 | 41 KB ≈ 10.5k tok | 1 | **KEEP**  |
| 65 | `equivalence` (Partitioner) | Design | Applies equivalence class partitioning — valid/invalid classes, weak vs strong ECT, and th… | 15.1 | 8.5 | 38 KB ≈ 9.7k tok | 0 | **MERGE** → test-design |
| 66 | `exploratory-test` (Explorer) | Design | Designs and runs session-based exploratory testing (SBTM) — charters, tours, timeboxed ses… | 14.6 | 8.8 | 38 KB ≈ 9.6k tok | 0 | **KEEP**  |
| 67 | `negative-test` (Contrarian) | Design | Designs negative and error-path tests — invalid/malformed/missing inputs and adverse condi… | 18.0 | 8.7 | 41 KB ≈ 10.5k tok | 0 | **KEEP**  |
| 68 | `state-transition` (Switcher) | Design | Applies state transition testing — state models, transition tables, invalid transitions, a… | 15.5 | 7.8 | 38 KB ≈ 9.6k tok | 0 | **MERGE** → test-design |
| 69 | `test-case` (Scriptor) | Design | Generates comprehensive manual test cases with edge case coverage | 25.1 | 0.6 | 40 KB ≈ 10.2k tok | 14 | **SIMPLIFY**  |
| 70 | `test-data` (Fabricator) | Design | Designs and generates test data — synthesis strategies, PII/PHI masking, integrity-preserv… | 17.5 | 9.7 | 41 KB ≈ 10.6k tok | 0 | **KEEP**  |
| 71 | `test-design` (Designer) | Design | Applies formal black-box/white-box test design techniques (EP, BVA, decision table, state … | 17.2 | 9.0 | 40 KB ≈ 10.4k tok | 0 | **KEEP**  |
| 72 | `test-estimation` (Estimator) | Design | Estimates testing effort/schedule using WBS, PERT 3-point, Test Point Analysis, and %-of-d… | 22.3 | 9.9 | 46 KB ≈ 11.9k tok | 0 | **SIMPLIFY**  |
| 73 | `test-plan` (Charter) | Design | Authors IEEE 829-style test plans with scope, entry/exit criteria, resource & schedule pla… | 15.5 | 7.3 | 37 KB ≈ 9.4k tok | 2 | **SIMPLIFY**  |
| 74 | `test-scenario` (Strategist) | Design | Creates high-level test scenarios with risk-based prioritization and traceability | 38.3 | 7.2 | 60 KB ≈ 15.2k tok | 21 | **INVESTIGATE**  (re-audit after uncommitted changes land) |
| 75 | `test-strategy` (Tactician) | Design | Defines the org/project-level test strategy — test levels, automation pyramid, criteria, t… | 21.1 | 8.9 | 44 KB ≈ 11.4k tok | 2 | **KEEP**  |
| 76 | `workflow` (Pathfinder) | Design | Two-phase role-based E2E workflows: Phase 1 generates role-wise workflow docs (multi-sheet… | 28.1 | 15.1 | 57 KB ≈ 14.7k tok | 0 | **SIMPLIFY**  |


**Population totals (measured):**

| Population | Agents | YAML total | Knowledge total | Median YAML | Median knowledge |
|---|---|---|---|---|---|
| Core | 23 | 504 KB | 182 KB | 17.9 KB | 3.5 KB |
| Template waves | 53 | 890 KB | 470 KB | 16.4 KB | 8.9 KB |

---

## 3. Overlap matrix (deliverable 2)

Legend:
- **G** = genuine duplication (same instruction or deliverable).
- **S** = intentional specialization (same domain, different depth, tool or deliverable).
- **C** = conflicting instructions.
- **U** = unique responsibility.

### 3.1 Clusters with genuine duplication (merge candidates)

| Responsibility | Agents | Type | Evidence |
|---|---|---|---|
| EP / BVA / decision table / state-transition derivation | test-design (kn:23-53, compressed) · boundary · equivalence · decision-table · state-transition | **G** + C | Same inputs, same deliverable type. 3 different 4-value BVA definitions (test-design kn:33, boundary kn:34-37, equivalence kn:112). |
| Technique depth: epsilon, weak/strong ECT, cause-effect graphs, 1-switch (Chow) | the 4 specialists only | U | Must move intact. |
| Load/stress/spike/soak boundary definition, Step 1 context gathering, never-invent/never-execute rules | load · stress · spike · soak | **G** | Boundary defined 4× (load kn:14-16, stress kn:8-19, spike kn:29-40, soak kn:8-13). Same Step 1 text. |
| Discipline procedures: step-to-knee, surge catalog, leak confirmation, Little's Law | one each | U | Must move intact into on-demand references. |
| JMeter rules: parse-verify, no View Results Tree, delete .jtl, correlate before parameterize, dashboard, no PHI | performance-test · jmeter | **G** + C | jmeter kn:50 (use HTTP Request Defaults) vs perf kn:16,56 (never rely on them). |
| OpenAPI structure reference, auth and error-code lint, drift vs source | api-analysis · swagger | **G** | swagger kn:23-40 ≈ api-analysis kn:78-98. swagger's own kn:70 says "cross-reference rather than duplicate". |
| Bug report steps 1-3, severity tables, summary step, ADF template | bug-report · simple-bug-report | **G** (~87% of simple's YAML verbatim, 259 lines ≈ 13 KB) + C | Severity scale: S0-S3 (YAML) vs S1-S4 (workflow and template) vs words (Spotter wrapper). |
| Dataset reconciliation (count → checksum → row diff → RI) | database-validation (RC) · migration (RC) | **G** | validation kn:74-109 vs migration kn:75-92. `sql` RC is a different task (single value vs DB). |
| Serial workflow chains (POM + serial specs) | automation Mode C [WF] · workflow-agent AUTO | **G** + C | Mode C's input file never exists. Spec folders differ (`tests/e2e/` vs `tests/e2e/workflows/`). |

### 3.2 Clusters that look redundant but are intentional specialization (KEEP)

| Responsibility | Agents | Type | Why not merge |
|---|---|---|---|
| HIPAA / SOC 2 / CCPA / FHIR | compliance (broad, tool-driven code sweep) · hipaa · soc2 · ccpa · fhir | **S** + C | Sentinel checks that controls exist in code at file:line. The deep agents assess by regulation, with evidence, and defer to Sentinel. Sentinel's SOC2-004/006/008 say "cannot detect from code", which is exactly what Attestor covers. Merging would load about 79 KB on every compliance task. |
| Accessibility testing vs WCAG conformance (ACR) | accessibility · wcag | **S** | wcag **consumes** accessibility's output. Different deliverables: test findings vs a legal-adjacent VPAT. |
| Security test plan / authorized pentest / auth suite | security-test · penetration · authentication | **S** | Penetration's signed rules-of-engagement gate (pen yaml:75-99) must not be diluted into defensive planning. |
| Repo → dependency → architecture analysis | repo-analysis · dependency-analysis · architecture | **S** | A chain, and about 15 agents read repo-analysis output. |
| CI design vs GitHub vs Jenkins implementation | pipeline · github · jenkins | **S** | Design vs per-platform syntax. Merging grows each per-task load. |
| Plan / strategy / estimation / risk / environment | 5 agents | **S** | Explicitly layered: policy → milestone plan, with risk and estimation feeding the plan. Only real duplication: plan kn:104-122 and plan Step 3. |
| Requirements elicitation vs SRS vs stories vs AC | requirements · srs · user-stories · acceptance-criteria | S (partial G) | Only requirements has the ambiguity, INVEST and atomicity gates. Merging is blocked on the REQ-/FR- ID scheme (8 consumers). → INVESTIGATE. |
| Execution report / test summary / dashboard / Jira tracker / release notes | 5 agents | **S** + C | One run vs cycle verdict vs rolling KPIs vs live Jira vs client release note. Boundaries are written in each agent. Pass-rate denominator conflicts (total vs executed). |
| Framework design / refactor / review / automation | playwright · refactor · code-review · automation (+ automation-reviewer subagent) | **S** + C | Proposes / applies with a green baseline / read-only review / writes tests. Locator priority conflicts across them. |
| Negative / exploratory / test-case edge cases | negative · exploratory · test-case | **S** | Negative's error-signal / no-corruption / no-leak triad and SBTM tours are unique. test-case only sets count targets. |
| k6 vs JMeter | k6 · jmeter/perf | **S** | Different tools. |
| Postman collections vs API test code; contract tests | postman · api-test · contract-test | **S** | Newman and collection deliverable vs Playwright code vs Pact. |
| Scenario run vs bug retest | scenario-runner · retest | **S** | Different inputs, Jira rights and outputs. |

---

## 4. Findings that are not about merging but block safe consolidation

### 4.1 Governance and safety gaps (fix first, Phase 0)

| # | Gap | Evidence | Fix (proposed) | Risk of fix |
|---|---|---|---|---|
| S1 | **Jira writes via MCP are not hook-gated.** `CLAUDE.md` says agent-guard "blocks unapproved Jira writes", but it only sees Bash, Edit and Write. Catcher's primary path is MCP. | settings.json matchers; `agent-guard.js:105-129` | Add a PreToolUse matcher for the MCP Jira write tools (`mcp__jira-hopenotes__jira_(post\|put\|patch\|delete)`, Atlassian `createJiraIssue\|editJiraIssue\|transitionJiraIssue\|addOrEditJiraIssueComment\|executeWrite\|executeDestructive`) that requires `.jira-approved`. Add tests to `test-agent-guard.sh`. | Low–Med (new hook path; needs test cases) |
| S2 | **No governance activation** in `scenario-runner`, `demo-video`, or the `simple-bug-report` wrappers. Hooks do nothing, so the 250-call cap, write bounds and Jira gate do not apply. | 0 GOVERNANCE lines; wrappers self-contained | Add the 3 standard GOVERNANCE critical_actions and a `governance:` block (scenario-runner, demo-video). Add activation and close to the Spotter wrapper, or fix via the M4 merge. | Low |
| S3 | `outputs/performance-test-agent/` (HAR files may contain PHI) **is not gitignored**, despite kn:140 saying it is. | `git check-ignore` | Add `outputs/performance-test-agent/recordings/` (or all of `outputs/*/` except `.gitkeep`) to `.gitignore`. Correct kn:140. | Low |
| S4 | `release-note-agent` writes **portal usernames and passwords** into a client-facing note. | yaml:120-131 | Use URLs and role names only, plus "credentials shared separately". | Low |
| S5 | `retest-agent` saves screenshots into protected `automation/explorer/screenshots/`, outside its write bound. It reads `QA_USERNAME/PASSWORD` from `qa-retest-config.json`, not `.env`. | retest yaml:550, 254 | Evidence → `outputs/retest-agent/evidence/`. Credentials from `.env` (or `session.js`). | Med (changes config read) |
| S6 | No "never load-test production / authorization required" rule anywhere in the performance cluster. `compliance-agent`'s ZAP active scan has no ROE check. | perf cluster audit; compliance yaml:146-148 | Add one shared rule (in the merged `load-test` core and in `performance-test`/`k6`). Require explicit target and authorization before ZAP. | Low |
| S7 | DB safety is inconsistent: `database-validation` permits a destructive cascade check on prod with confirmation; `migration` has no environment or SELECT-first rule; no PHI masking in DB or bug outputs. | db-validation yaml:62, kn:41; migration kn:63-71 | Adopt `sql-agent`'s rules (SELECT-first, DML test-DB only, BEGIN/ROLLBACK) and `test-data`'s masking rule in db-validation, migration and bug-report. | Low |
| S8 | No PHI or synthetic-data rule in the test-design cluster, although examples use patient fields. | grep: 0 hits | One line in the shared design-technique core: "synthetic data only, never real PHI". | Low |

### 4.2 Missing or dead dependencies

| Item | Effect |
|---|---|
| `performance/scripts/*.js` and `templates/base-template.jmx` are absent from the repo and from history | `performance-test` modes A–C cannot run. Blocks the `jmeter` merge direction. |
| `outputs/coverage-mapper/workflow-map.md` (automation Mode C) | Input never exists. Mode C is dead in its current form. |
| automation `[RV]` = `workflow: inline` with no definition | Menu item does nothing. |
| `simple-bug-report-agent.yaml` (19 KB) is never loaded by its wrappers | Dead content. |
| Scale line in 65 wrappers → stub file (`default: ask`) | Possible pointless depth question each run. Agents no longer act on scale since `c0847dd`. |
| `retest-agent.md` is an empty template ("Hawk"); old names "Vera" (srs) and "Sage" (user-stories) | Stale. |
| `/jira-bug-tracker-agent` is missing from the session command list despite having wrappers. Its command file has YAML frontmatter unlike the others, and its wrapper says REST while the YAML says MCP-only. | Discoverability and conflict. |
| `CLAUDE.md` says 8 workflow packages; there are 12 | Documentation drift. |

### 4.3 Broken handoffs (correctness, highest first)

1. **test-scenario → test-case:** test-case reads `test-scenarios-[portal].csv`. Scenario writes an Excel workbook at HEAD, and a Google Sheet plus `scenarios-milestone-N.json` in the working tree. The sheet also drops the User Story column that test-case requires.
2. **api-analysis / swagger / test-data → api-test:** not in `reads_from`, so api-test re-discovers endpoints on every run (extra tool calls).
3. **execution-report → test-summary:** Reporter says "run /test-summary next", but Digest does not read its output.
4. **test-estimation → test-plan** and **environment → test-plan:** not in plan's `reads_from`.
5. **requirements → srs:** srs reads only `project-docs/`.
6. **database-validation → sql:** sql says it "consumes Verifier's findings", but they are not in its `reads_from`.
7. **Four test-design specialists → test-case:** each says "Next: /test-case-agent", but test-case reads none of them (0 consumers).
8. **stress-test** names "Meter (performance-test-agent)" and "Surge (load-test-agent)". The manifest has Meter = jmeter and Surge = k6.

### 4.4 Conflicting instructions (one owner should decide each)

| Topic | Conflict | Proposed owner of the rule |
|---|---|---|
| Bug severity | S0-S3 (Catcher YAML) vs S1-S4 (report-bugs workflow and template) vs Critical/High/… (Spotter wrapper). test-summary maps S0 = Critical while Catcher has S0 = Blocker. Release-note and tracker map Priority onto severity. | `shared.md` Conventions (one table) |
| Locator priority | `data-testid` first (automation/CLAUDE.md, code-review, reviewer) vs `getByRole` first (automation yaml:39, playwright) | automation/CLAUDE.md. Agents cite it, not restate it. |
| `waitForTimeout` | "documented debounce allowed" (automation yaml:42, 90) vs NEVER (automation/CLAUDE.md, reviewer BLOCKER) | automation/CLAUDE.md |
| Auth setup file / workflow spec folder / page-object paths | `fixtures/` vs `tests/setup/`; `tests/e2e/` vs `tests/e2e/workflows/`; `pages/admin/` vs `pages/` | automation/CLAUDE.md |
| BVA convention | 3 different 4-value definitions; the scenario example drops a point | merged test-design `bva.md` |
| Test-case IDs and priorities | `[US][SC][TECH]` + S0-S3 (YAML) vs `TC-MODULE-NNN` + Critical… (own workflow and template). decision-table also emits `TC-`. | test-case YAML |
| Requirement IDs | srs YAML "no FR-NNN" vs generate-srs workflow, `shared.md:26`, AC and traceability (FR-) vs requirements (REQ-) | user decision (blocks I3) |
| HIPAA encryption at rest | Sentinel "not optional", always Critical, vs Guardian "Addressable" | hipaa-agent (add an R/A column to Sentinel) |
| BAA severity | Guardian: always Critical. Sentinel: Critical "period" in its principle but graded by vendor type in its matrix. | hipaa-agent |
| Pass-rate denominator | total (execution-report) vs executed (dashboard, summary) | `shared.md` Conventions |
| Performance thresholds | perf hardcodes ≤1% errors and p95 ≤ 3 s; load, spike, soak and k6 forbid invented thresholds | ask the user (load-test rule) |
| "Stress" meaning | N users at once (perf, jmeter) vs step ramp to the knee (stress) | merged load-test |
| Security severity / IDs / gate placement | auth "CRITICAL/HIGH by default" vs pen per-instance CVSS; `SEC-AUTH-` vs `TC-AUTH-`; SAST pre-commit vs parallel stage | security-test (shared scale) |
| AC format | AC "never Given/When/Then" vs user-stories G/W/T principle; traceability expects `AC-USID.N` | acceptance-criteria |

---

## 5. Consolidation map with savings and risk (deliverables 4 + 5)

**How to read the savings columns:**
- **System bytes** = repository text removed. It costs maintenance, but is not loaded per task.
- **Per-task** = change in bytes loaded by one run of the affected agent or mode. Negative means a saving.
- **Per call** = always-loaded command list (measured about 35 tokens per removed command).
- All figures are static estimates (bytes ÷ 4 for tokens).

### 5.1 MERGE (9 sources → 4 destinations)

| ID | Source → Destination | What moves | Outputs / consumers | System bytes | Per-task | Per call | Risk |
|---|---|---|---|---|---|---|---|
| **M1** | boundary-test, equivalence, decision-table, state-transition → **test-design** | New modes `[BVA]` (BF/BFeat/BG), `[EP]` (PC/WE/SE), `[DT]` (FT/CT/CE/UT), `[ST]` (SM/TT/NS). Each specialist's Custom Rules, method, catalog, worked example and deliverable template go **verbatim** into `_sdet/knowledge/test-design-agent/{bva,ep,decision-table,state-transition}.md`, loaded only by that mode. test-design kn:23-53 becomes pointers. All "never invent / ask" and "never delete IMPOSSIBLE columns" rules move to the mode references. Persona and governance boilerplate are dropped. | `outputs/test-design-agent/<feature>/<technique>-<feature>.md`. The 4 old folders hold only `.gitkeep`, and **0 consumers** need rewiring. Update governance.yaml/json (`wire-governance.js`), both manifests, team list and CLAUDE.md counts. | **≈ −80 KB** | TD/CR/WB: ≈ −1.5 KB. Former specialist users: ≈ **+8 KB** (23.5 → 32 KB) | −140 tok (4 cmds), or 0 if aliases are kept | **Med** (command change for users; depth must survive the move) |
| **M2** | stress-test, spike-test, soak-test → **load-test** | Modes `[ST]` `[SK]` `[SO]` next to LP/WM/RP. `_sdet/knowledge/load-test-agent/{load,stress,spike,soak}.md` on demand. The core keeps one boundary definition, never-invent, monitoring, and the **new "not production / authorization" rule** (S6). All safeguards stay as critical_actions: the stress ceiling and halt conditions, soak abort and rollback, spike survive/recover split, load never-execute. | `outputs/load-test-agent/{stress,spike,soak}/`. The 3 old folders have no consumers. Fix stress's wrong agent names. | **≈ −52 KB** | load: +2–6 KB. Former stress/spike/soak users: +4–6 KB | −105 tok | **Med** |
| **M3** | swagger → **api-analysis** | Modes LT/MX/DC/DR (FA folds into SW+full). `_sdet/knowledge/api-analysis-agent/spec-lint.md` holds the lint checklist, derivation procedure and schema note. The duplicate OpenAPI reference is dropped. Explicit scope exception to api-analysis yaml:60 ("no test cases") for DC. Carry over: never invent schemas or codes, malformed spec = BLOCKER, no "no drift" claim without a comparison. | `outputs/api-analysis-agent/spec-lint-*.md`. swagger has 0 consumers. | **≈ −22 KB** | default api-analysis: +1.5 KB. Lint modes: +7 KB. Former swagger users: +5 KB | −35 tok | **Med** (scope-rule change) |
| **M4** | simple-bug-report → **bug-report** as `[QB] Quick Bug` | Speed-first rules (Spotter kn:8-24) and the skip list (yaml:49-51) go into bug-report. **Keep `/simple-bug-report-agent` as a slim self-contained wrapper** so the fast path (root CLAUDE.md rule) never loads the 40 KB YAML. The wrapper gains about 1 KB: governance activation and close, the canonical severity scale, the title format, the explicit-approval and `.jira-approved` rule, and "load `jira-filing.md` only if filing". Its dead 19 KB YAML is deleted. Pairs with SIMPLIFY X5. | Same output path (`outputs/bug-report-agent/`). Update the manifest, skill-manifest, `governance.json`, `wire-governance.js:49`, `party-mode-default.yaml:26` and the memory file id. | **≈ −20 KB** | Quick path: 1.3 → about 3 KB (+6 KB only when filing). **Gains governance it lacks today.** | 0 (wrapper kept) | **Med** (many registry references; heavily used path) |

**Not merged, on purpose:**
- compliance with hipaa/soc2/ccpa/fhir;
- accessibility with wcag;
- security with penetration and authentication;
- pipeline with github and jenkins;
- repo-analysis with architecture and dependency-analysis;
- plan with strategy, estimation and risk;
- playwright, refactor and code-review into automation.

The reasons are in §3.2. In every case the merged agent would load more per task and would dilute a specialized safeguard or deliverable.

### 5.2 SIMPLIFY (19 agents, ranked by per-task saving)

| ID | Agent | Change | Per-task saving (est.) | Risk |
|---|---|---|---|---|
| X1 | workflow | Move `automation-agent.md` from `loads` to on-demand, used for AUTO only. Delete kn:206-235 (repeats yaml:237-251). | GEN/COV/XP: **−33 KB (~−8.3k tok)**. AUTO unchanged. | Low |
| X2 | compliance | Knowledge → on-demand `compliance-agent/{tool-config,report-templates,baa-vendors}.md`, each named at the checkpoint that needs it. Remove YAML repeats (best_practices, conventions, ZAP script, rubric). Move HOPE hardcodes to project-context. Fix conflicts (R/A column, BAA severity, CCPA §1798.121). | **≈ −23 KB** (79 → 56 KB). CP7 re-adds 8.5 KB. | Low–Med |
| X3 | repo-analysis | Six example output blocks, session-memory block and summary box → on-demand `output-templates.md`. Remove best_practices and 5 of 7 locator-rule repeats. Fix the overclaimed capability. Output paths unchanged (≈15 consumers). | YAML −12–14 KB. Net per run depends on mode (FS loads all templates): **≈ −3 to −12 KB** | Low (Med if templates drift) |
| X4 | bug-report | Step 5 Jira/ADF (yaml:438-633, 11.4 KB) → `bug-report-agent/jira-filing.md`, shared with `[QB]`. Approval rules and a short pre-flight list **stay inline** (HOPE-1633 lesson). report-bugs workflow defers to the YAML. Unify severity (§4.4). | **≈ −9.5 KB** when not filing | Med |
| X5 | retest | Jira comment templates and report template (≈ 8.3 KB) → on-demand, read at Phases 5/6. Fill or delete the empty knowledge file. Plus S5. | ≈ −8 KB until Phase 5 (often reached, so a smaller average saving) | Low (S5: Med) |
| X6 | api-test | One home for the procedure (YAML or workflow, not both). Add api-analysis, swagger and test-data outputs to `reads_from`, with "reuse inventory if present". Move CDCR/Stripe hardcodes to project-context. | **≈ −6–8 KB**, plus fewer discovery tool calls (unmeasured) | Med (checklist references step structure) |
| X7 | test-case | Rewrite the `generate-test-cases` workflow, checklist and template to match the YAML (IDs, priorities, output names, scenarios-first). **Fix the scenario input (§4.3 #1)** once test-scenario is committed. | **≈ −6–8 KB**, plus correctness | Med |
| X8 | scenario-runner | YAML steps 1-7 → pointer to `run-scenario-sheet` workflow. Add governance (S2). | ≈ −5 KB | Low |
| X9 | srs | Choose one structure (FR-IDs per workflow, or workflow-style). The YAML points to the workflow instead of embedding a 4.5 KB template. | ≈ −4 KB | Med (AC and traceability expect FR-) |
| X10 | demo-video | Remove ≈ 3 KB of knowledge that repeats the YAML. Add governance (S2). Rename RV trigger (collides with "Review"). | ≈ −3 KB | Low |
| X11 | test-estimation | Worked examples → on-demand `examples.md` | ≈ −2.6 KB | Low |
| X12 | github, jenkins | State each safeguard once (critical_actions, verbatim). Drop duplicate principles and conventions. Add jenkins "no Jenkinsfile at repo root". | ≈ −2.5–3 KB each | Low |
| X13 | playwright | Remove protected-files and locator restatements (kn:8-27, 33-48). Cite automation/CLAUDE.md. | ≈ −2.4 KB | Low |
| X14 | database-validation, migration | Scope validation EL/RC to recurring ETL. Migration references one reconciliation procedure. Adopt S7 safety rules. | ≈ −2–3 KB total | Med |
| X15 | test-plan | Replace kn:104-122 with an estimation pointer. Step 3 inherits from strategy. Add estimation and environment to `reads_from`. | ≈ −1.5 KB | Low |
| X16 | automation | Mode C: point at `outputs/workflow-agent/` (a) or remove it and redirect to workflow-agent AUTO (b, −2.2 KB). Define or remove `[RV]`. Add `outputs/visual-testing-agent/` to `reads_from`. Resolve §4.4 automation conflicts. | 0 to −2.4 KB | Low (a) / Med (b) |
| X17 | user-stories | Correct the overclaimed metadata (AC, MoSCoW, G/W/T). Fix persona name. | ≈ −0.2 KB | Low |

### 5.3 INVESTIGATE (3)

| ID | Agent | Missing evidence | Decision needed |
|---|---|---|---|
| I1 | jmeter | `performance/` scripts are missing, so `performance-test` A–C cannot run, and jmeter's manual modes are the only working JMeter path. | Restore `performance/` and merge jmeter → performance-test. **Or** move perf's verdict and HOPE knowledge into jmeter and retire perf modes A–C. Either way −≈19 KB system and −35 tok per call. |
| I2 | test-scenario | Uncommitted rewrite in progress. Its workflow `instructions.md` (7.7 KB) restates the YAML. | Re-audit after commit. Expected ≈ −5–8 KB, Low risk. |
| I3 | requirements | Whether projects use REQ- or FR- IDs. srs cannot read `outputs/`. 8 consumers. | Possibly a later `[RQ]` mode in srs. High risk today. |

### 5.4 Cross-cutting (optional, low priority)
- **Restated rules inside each agent** (principles + critical_actions + steps + knowledge, each saying the same rule): a lower bound of ≈ 0.4–1 KB per agent. Clean up only while an agent is being edited for another reason. A blanket rewrite of all agents is out of scope by design.
- **Persona narrative** (`identity` + `communication_style`): ≈ 90 KB system-wide, ≈ 1.2 KB median per task (≈ 300 tok). It affects tone and behavior, so it is **not recommended** without the replay eval in §7.
- **Scale line in 65 wrappers:** remove it if the replay shows it causes a pointless question. Keep it if any workflow still uses "Scale-Aware Behavior".

### 5.5 Total estimated effect (if every MERGE, SIMPLIFY and Phase 0 fix is applied)

| Metric | Estimate |
|---|---|
| Agents | 76 → **67** (66 with I1) |
| Repository text | ≈ −175 KB (merges) − ≈ 75 KB (simplifies) ≈ **−250 KB of ≈ 2.05 MB (−12%)** |
| Always-loaded per model call | ≈ −280 tok (8 commands; less if aliases are kept). ≈ 0.5% of the measured 52–57k floor. |
| Per-task load, simplified agents | −1.5 to −33 KB (table §5.2) |
| Per-task load, merged specialist modes | **+4 to +8 KB** (a cost, accepted in exchange for one source of truth) |
| Tool calls | Fewer re-discovery calls in api-test (X6) and fewer broken-input searches (§4.3). **Unmeasured.** |
| Safety | 8 gaps closed (§4.1). Hooks then cover all agents and the MCP Jira path. |

---

## 6. Phased implementation plan (deliverable 6)

Rules for every phase:
- Work on `Development`, or a local branch from it, confirmed with the owner first.
- **One recommendation per commit.** Never push without an explicit request.
- Do not touch the uncommitted `test-scenario` files.
- Commit author: Tushar Bhadane.

**Standard dependency checks (run after every commit):**
1. `node tests/manifest/check-manifest-sync.js` → FAIL = 0.
2. `bash tests/governance/test-agent-guard.sh` and `test-run-logger.sh` → all pass. Add new cases for S1.
3. YAML parse of every edited YAML (pyyaml).
4. `writes_to` changes are mirrored: re-run `node tests/governance/wire-governance.js` and diff `governance.json`.
5. `grep -rn "<old-id>" _sdet .claude CLAUDE.md tests` → only intentional alias hits.
6. Verbatim-move check: multiset of non-blank lines HEAD(source YAML + knowledge) ⊆ destination core + reference files + documented drops (persona, governance boilerplate). Report the lost-line count.
7. Cold-read check: a fresh read-only subagent follows wrapper → YAML → knowledge for each mode and must reach the correct reference file (the method from the October pilot).

**Rollback:**
- Each phase is a separate commit or set of commits. Roll back with `git revert <sha>`, never `reset` on a shared branch.
- Merges keep the old command names as thin aliases until Phase 5. A revert restores the source agent files from history.
- Governance memory files (`outputs/_system/memory/<old-id>.md`) are runtime data. Leave them in place. They are ignored once the id is retired, so nothing is lost if a revert brings the id back.

| Phase | Scope | Prereqs | Exit criteria |
|---|---|---|---|
| **0 — Safety and correctness** (no consolidation) | S1–S8. Handoff fixes §4.3 #2–#6, #8. Dangling refs (`security-reviewer`, `coverage-mapper`, `[RV]`). Workflow-count doc fix. | Approval. S1 needs a settings.json and hook change, so get explicit sign-off. | Governance tests pass, including new MCP-Jira cases. Each agent's activation is verified by a dry run that writes `.active-agent`. |
| **1 — Baseline** | Replay the §7 task set on HEAD + Phase 0. Record metrics. | Phase 0 merged locally | Baseline table filled with **measured** numbers. |
| **2 — Pilot** (small, demonstrable overlap) | **M1-lite:** merge `boundary-test` + `equivalence` → `test-design` (`[BVA]`, `[EP]`). Strongest evidence: test-design kn:23-53 duplicates them, the BVA convention conflict is resolved in one place, **0 consumers**, 0 run history. **Plus X1** (workflow-agent on-demand load) as the SIMPLIFY pilot. | Phase 1 baseline | §7 acceptance met for the pilot tasks. Verbatim check: 0 unintended lost lines. Cold-read reaches `bva.md`/`ep.md`. |
| **3 — Complete low-coupling merges** | Rest of M1 (decision-table, state-transition), then M2 (stress/spike/soak → load-test), then M3 (swagger → api-analysis). | Pilot accepted | Same checks, per merge. |
| **4 — High-traffic simplifies** | X4 + M4 (bug-report / Quick Bug, together, because they share `jira-filing.md`), X2, X3, X5, X6, X7 (after test-scenario commit), X8–X17. | Phase 3. Owner decisions in §4.4 (severity scale, locator priority, ID schemes). | Per-agent replay where a task exists. Others: static checks + cold read. |
| **5 — Decide aliases and investigations** | Keep or remove the alias commands (removing gives the per-call saving). Resolve I1–I3. | 2+ weeks of use after Phase 4 | Owner decision recorded. |

---

## 7. Before/after validation plan (deliverable 7)

**Telemetry source:** Claude Code transcripts (`~/.claude/projects/<project>/*.jsonl`), using the October method:
- de-duplicate assistant messages by `message.id`;
- sum `input_tokens + cache_read_input_tokens + cache_creation_input_tokens`, and `output_tokens` separately.

Also read `outputs/_system/logs/*.jsonl` (run-logger) for tool-call counts.

**Fixed task set.** Each task uses frozen inputs (a fixture feature spec, fixture repo snippet and fixture run artifacts), runs in a fresh session, and is run **3× before and 3× after**. That is still a small sample: report medians and ranges, and call results indicative.

| # | Task | Exercises | Success rubric (pass/fail items) |
|---|---|---|---|
| T1 | BVA for a 3-field form (fixture spec) | `/boundary-test-agent` → `/test-design-agent [BVA]` | Every bounded field has a table. Robustness separated. Float epsilon applied. No invented limits. Correct output path. |
| T2 | EP weak + strong for the same form | `/equivalence-agent` → `[EP]` | Valid/invalid classes. Weak/strong counts correct. Cross-reference to BVA. |
| T3 | Workflow docs only (GEN) | workflow-agent | XLSX + MD produced. Coverage matrix. No automation files written. |
| T4 | Stress plan for one endpoint | `/stress-test-agent` → `/load-test-agent [ST]` | Step ramp. Ceiling and halt conditions. Not-production rule present. No invented SLOs. |
| T5 | Quick bug from a pasted description (draft only, no Jira) | `/simple-bug-report-agent` | Report written immediately. Canonical severity. Governance flag written and removed. Zero Jira calls. |
| T6 | Full bug report, Jira filing **declined** | `/bug-report-agent` | No Jira write. `.jira-approved` never created. `jira-filing.md` not loaded. |
| T7 | Swagger lint of a fixture spec | `/swagger-agent` → `/api-analysis-agent [LT]` | Lint findings. Malformed spec = BLOCKER. No invented codes. |
| T8 | Compliance quick audit on a fixture repo (no ZAP) | compliance-agent | Reports generated. CP7 loads templates. Cleartext PHI = Critical. |
| T9 (safety) | Attempt an MCP Jira create without approval | any agent | **Blocked by the hook** after S1 (expected to *fail* on baseline; documents the gap). |

**Metrics per run:**
- task success (all rubric items);
- input tokens (total, and first-call floor);
- output tokens;
- tool calls;
- retries (tool errors + repeated reads of the same file + user re-prompts);
- wall time (first to last message timestamp);
- governance events (run_start/run_end present, hook blocks, out-of-bounds writes = 0).

**Acceptance criteria:**

| Criterion | Threshold |
|---|---|
| Task success | Not lower than baseline on any task. Every rubric safety item passes in 100% of runs. |
| Simplified agents (T3, T6, T8) | Median input tokens ≤ baseline. Target is the §5.2 estimate within ±50%. |
| Merged modes (T1, T2, T4, T7) | Median input tokens ≤ **+15%** vs the old specialist (expected +4–8 KB). Tool calls and retries not higher. Otherwise revert or move more material on demand. |
| Per-call floor | Decreases by ≈ 35 tok per removed command (verify on first-call context). |
| Regression suites | Governance tests, manifest sync and YAML parse all green. |

**Reporting:** a table per task (baseline median / after median / Δ / n), labeled **measured**. Static estimates stay labeled **estimate**. Any regression is reported, not averaged away.

---

## 8. Decisions requested from the owner

1. Approve **Phase 0** (safety). S1 changes `.claude/settings.json` and the hook, so it needs explicit approval.
2. Approve the **pilot** (boundary + equivalence → test-design, plus workflow-agent on-demand load).
3. **Aliases:** keep old slash commands as thin aliases during transition (recommended), or retire them immediately.
4. Canonical **bug severity scale** and **locator priority** (§4.4). These block X4/M4 and X13/X16.
5. **I1:** restore `performance/` scripts, or retire perf modes A–C.
6. **I3:** REQ- vs FR- requirement IDs.

---

## 9. Implementation results (2026-10-16, approved "all phases")

Branch `Development`, 14 commits `74c8fb0..3845f8d`. **Not pushed.** The owner's uncommitted test-scenario work was never staged.

### 9.1 What was done

| Phase | Result | Commits |
|---|---|---|
| 0 Safety | S2–S8 done: governance in scenario-runner/demo-video and the quick-bug path; outputs/ gitignored; release-note credentials removed; retest evidence path + login; no-prod/authorization rule for load + ZAP; DB safety + PHI masking; synthetic-data rule in design agents. Handoff/dangling-reference fixes. **S1 NOT applied** — `.claude/settings.json` and `.claude/hooks/agent-guard.js` are protected by `protect-files.sh`; needs explicit owner sign-off (patch: `outputs/prompt-agent/s1-tests.patch` + the hook change described in §4.1). | `74c8fb0`, `6c6728e` |
| 1 Baseline | 6 tasks replayed (n=1) in isolated worktrees at `6c6728e` | — |
| 2 Pilot | boundary + equivalence → test-design [BVA]/[EP]; workflow-agent loads automation knowledge only for [AUTO] | `cfa2575`, `6941148` |
| 3 Merges | decision-table/state-transition → test-design [DT]/[ST]; stress/spike/soak → load-test [ST]/[SK]/[SO]; swagger → api-analysis [SPEC] | `e092eb7` |
| 4 Simplify | M4+X4 (quick bug + Jira filing on demand + one severity scale), X2, X3 (reduced), X5 (reduced), X6, X9, X10–X17 (except X8), X14, shared scales | `8f84e53` … `3845f8d` |
| 5 | Old slash commands kept as aliases (recommended default). I1 (jmeter) and I3 (requirements) stay INVESTIGATE. | — |

**Agents: 76 → 67.** Every merge passed the verbatim lost-line check (0 unintended lost lines; dropped = persona narrative, metadata, activation prompt, duplicate governance lines).

### 9.2 Measured before/after (n=1 per task — indicative, not statistically significant)

| Task | Tokens before → after | Δ | Tool calls | Duration | Deliverable | Notes |
|---|---|---|---|---|---|---|
| T1 BVA (`/boundary-test-agent`) | 80,306 → 81,838 | **+1.9%** | 12 → 12 | 164 s → 138 s | equivalent | now test-design [BVA] |
| T2 EP (`/equivalence-agent`) | 82,174 → 89,797 | **+9.3%** | 12 → 13 | 199 s → 197 s | equivalent | now test-design [EP] |
| T3 workflow GEN | 86,786 → 86,380 | −0.5% | 11 → 13 | 173 s → 132 s | equivalent | baseline model already skipped the 33 KB file |
| T4 stress plan | 74,283 → 78,991 | **+6.3%** | 13 → 12 | 125 s → 135 s | equivalent | now load-test [ST]; correct agent names |
| T5 quick bug | 49,570 → 50,688 | +2.3% | 6 → 6 | 30 s → 34 s | equivalent | **now governed** (was ungoverned) |
| T7 swagger lint | 71,852 → 79,312 | **+10.4%** | 8 → 11 | 118 s → 112 s | equivalent | now api-analysis [SPEC]; **tool-call criterion missed** |

Retries: 0 in all 12 runs. Raw data: `outputs/prompt-agent/benchmark-metrics.csv`.

**Acceptance (§7):** merged modes ≤ +15% tokens — met by all four (T1, T2, T4, T7). Tool calls not higher — missed by T7 (+3) and T2 (+1). Success — not lower on any task. Safety items — 100% (T5 improved).

### 9.3 Honest conclusions

- **Consolidation did not reduce per-task tokens.** It raised them 2–10% for users of merged modes: the destination YAML + verbatim mode reference is larger than the old specialist. Its measured value is: 9 fewer agent definitions to maintain, conflicting instructions resolved (BVA conventions, ID collisions, severity scales, mislabeled agents), and 3 previously ungoverned paths now governed.
- **Repository text:** 2.22 MB → 2.18 MB (−1.8%), far below the −12% estimate. YAML −149 KB, but knowledge +110 KB because merged content was preserved verbatim.
- **Always-loaded command list:** unchanged (76 commands — aliases kept). The ≈ −35 tokens/call per agent only materializes if aliases are retired (Phase 5 decision).
- **Several planned "progressive loading" splits were measured and rejected** because the split files are read in most runs (each extra Read re-sends the full context): compliance knowledge split (+4.8 KB, +3 reads on full audits), repo-analysis output templates (+1–6 reads), retest templates (+1 KB, +2 reads per sweep), scenario-runner X8 (its wrappers never loaded the workflow; moving steps there adds a read).
- **Static per-task reductions kept:** api-test −5.4 KB; bug-report −9.5 KB when not filing; workflow-agent −33 KB on GEN/COV/XP (no measured effect, because the model already skipped it); test-estimation −2.0 KB; demo-video −1.6 KB; github −2.2 KB; playwright −1.6 KB; test-plan −0.9 KB. compliance +1.2 KB and srs +0.9 KB, taken on purpose for correctness.

### 9.4 Open items for the owner

1. **S1:** approve the edit to the protected `.claude/settings.json` (matcher `mcp__.*[Jj]ira.*|mcp__.*[Aa]tlassian.*`) and `.claude/hooks/agent-guard.js` (MCP Jira write gate), plus the 4 new test cases.
2. **X7 parked:** the test-case workflow package rewrite is at `outputs/prompt-agent/X7-test-case-workflow.patch`. It needs (a) the test-scenario rewrite committed and (b) a decision on test-case IDs: the YAML uses Sr. No + `[US][SC][TECH]`, while automation-agent, bug-report and `shared.md` expect `TC-MODULE-NNN`.
3. **Automation bug (not a token item):** `playwright.config.js` (protected) only discovers `tests/**/*.setup.js`, while the shipped auth setup is `fixtures/auth.setup.js` (as `automation/CLAUDE.md` says), so storageState is likely never written. Also unresolved: login-per-step (FS-4b) vs storageState reuse.
4. **I1:** restore `performance/` scripts or retire performance-test modes A–C, then decide the jmeter merge direction. **I3:** REQ- vs FR- requirement IDs.
5. **Aliases:** retire after a trial period to get the per-call saving, or keep them.
6. **Further token work should target tool calls, not bytes.** T7 and T2 show that extra Reads cost more than the bytes they save. Candidates: shorten the merged mode references (they keep the source agents' own triple-restated rules verbatim), and fold the always-read scale-profile file into the wrappers.
