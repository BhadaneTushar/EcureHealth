# SDET Agent Ecosystem Audit — 2026-10-20

**Scope:** the whole `_sdet/` agent system (66 agents + `qa-orchestrator`), `_sdet/config`, `_sdet/workflows`, `.claude/` hooks, wrappers and settings, `automation/scripts/*` and `tests/*`, on branch `Development`, working tree as on disk.
**Method:** code and config inspection, deterministic CLI runs in throw-away fixture repos (`QA_ORCH_ROOT`, `mktemp`), the hook run against synthetic hook JSON in a temp root, and the repo's own test suites. No live Jira, Google Sheets, Docs, Drive, Chat or browser target was contacted. No agent was run against a real system.
**Concurrency note:** a peer Claude session (`sdet-9b`) was editing the Tracker, Releaser and retest code and definitions during this audit (files changed between 13:55 and 14:34). This audit made no edits in `automation/scripts/{jira-bug-tracker,release-note,retest}/` or in those agents' YAML and knowledge files. Findings there are reported only, and their test results reflect the tree at 14:5x.

> **Update, 2026-10-20 (later the same day):** with your explicit approval, the protected hook patch (S-1 to S-5) was applied to `.claude/hooks/agent-guard.js` and `.claude/settings.json`. The applied hook is byte-identical to the tested candidate. Backups: `proposed/*.bak`. Re-run of `node tests/run-all.js`: **15/15 suites · 773 passed · 0 failed · 0 skipped**. Wherever the sections below say the patch is pending or show the 13/15 result, that was the state before approval. S-6 to S-8 and the other OPEN items still need decisions.

> **Update 2 (same day):** S-8 resolved by your decision: agents never send Google Chat messages on their own. `shared.md` → "Google Chat" is the single rule (only on explicit request, after approving the exact text). The rule was updated in CLAUDE.md, README, 11 agent YAMLs, traceability knowledge and 9 workflow files; the retest `notify` command already ran only when invoked. New check D6 in `tests/ecosystem` (it flags 10 lines in the old retest-agent text). `node tests/run-all.js`: **16/16 suites pass** (a new automation-agent suite from a peer session is included).

> **Update 3 (same day):** H-2, H-3, H-11, H-12 and D-1 are fixed.
>
> - **IDs:** one rule, in `shared.md` → "Traceability IDs" and in `project-context.md`.
>   - Story: `EPIC-<MODULE>-US-NNN`; existing IDs are kept verbatim.
>   - AC: `AC-<Story ID>.<N>`, so the parent story can always be derived from the AC ID.
>   - Trace ref: `<Story ID> · <AC ID>`.
>   - Enforced in code by `automation/scripts/lib/trace-ids.js`: Strategist's `check`, `create` and `update`, and Scriptor's `validate`.
>   - acceptance-criteria-agent emits these IDs; user-stories-agent keeps existing IDs or mints new ones.
>   - About 70 example IDs were replaced with module-matched ones.
> - **Scenario approval:**
>   - `test-scenario/gsheet.js finalize --by` stamps `finalized {by, at, scenarios, hash}`.
>   - `verify` and `test-case/gsheet.js validate --scenarios` refuse scenario sets that are unfinalized or were edited after approval.
>   - They also refuse any TS ID outside the finalized set.
> - **Regression scope:**
>   - `rtm.js impact --scope` writes `regression-scope-<IA id>.json`, containing confirmed scenarios only.
>   - `sheet.js read --scope` runs only those scenarios and reports any IDs not in the tab.
>   - The run report labels the run as scoped.
>   - The orchestrator's regression steps reference the file.
> - **Workflows:** each package is now linked from its agent's menu:
>   - analyze-repo from FE, BE and FS;
>   - generate-test-scenarios from MS, FS and IS;
>   - write-api-tests from SA, PM, SC and MA.
> - **New finding G-1 (Verified defect, Medium, OPEN):** the governance flags in `outputs/_system/flags/` are shared across the repo, not kept per session.
>   - While another session ran github-agent, agent-guard blocked this session's writes.
>   - Every tool call in this session also used up that run's 250-call budget.
>   - Recommendation: key the flags by the hook input's `session_id`.
> - **Tests:** `node tests/run-all.js` passes 16/16 suites and 905 checks (ecosystem 48, traceability 98).

---

## 1. Executive summary

- **Registration is sound.**
  - All 67 agents resolve by id, persona and slash command, and each has its YAML and wrapper.
  - `governance.json` covers exactly the manifest set and mirrors every YAML `writes_to`.
  - The teams, categories (13/10/13/9/13/8 + 1) and orchestrator references all resolve. This is now enforced by `tests/ecosystem/` checks A0–A5 and B1.
- **Approval gates had real bypasses (High).**
  - `agent-guard` did not fire for the `PowerShell` or `NotebookEdit` tools.
  - Inside the hook, Jira-write detection missed `curl -F` (attachments), `curl -T`, the Agile API, `/rest/api/latest`, `wget --post-data`, `node fetch` and `Invoke-RestMethod`.
  - `block-main-push` did not fire for `PowerShell`.
  - The fix is written and passes 39/39 guard cases and 32/32 ecosystem cases. **It is not applied:** `.claude/hooks/` and `.claude/settings.json` are protected, and `protect-files` requires your explicit approval.
- **Approval is not bound to content (High, needs a decision).**
  - Jira approval is a timestamp file that the agent writes itself, valid for 60 minutes for any write by any agent.
  - The guard is inactive unless an agent has written `.active-agent`.
  - Both conflict with the ⛔ external-write floor. Fixing them changes the approval UX, so they need your decision.
- **Handoffs:**
  - 8 broken or incomplete handoffs were fixed:
    - automation-agent no longer fabricates scenarios or cases into other agents' folders;
    - Releaser is gated on the Tracker snapshot and declares its Google Docs write;
    - Explorer is routable to Catcher (bug-report-agent);
    - the Runner now carries User Story, Test Data, Layer, Sub-Module and Category;
    - Strategist (test-scenario-agent) validates Scenario IDs the way Scriptor (test-case-agent) does;
    - Strategist reads Explorer gaps;
    - test-summary reads the runner results and Tracker status;
    - api-test and automation agents trace to TC IDs.
  - 2 handoffs remain broken, plus one definition gap, all needing a decision:
    - the regression scope from traceability impact analysis to scenario-runner;
    - AC ID format across agents;
    - three orphaned workflow packages.
- **Tests:**
  - 1 new suite (`tests/ecosystem/test-ecosystem.js`, 32 checks), 1 hardened and extended suite (`tests/governance/test-agent-guard.sh`, 18 → 39 cases, now isolated), and 1 aggregate runner (`tests/run-all.js`).
  - The current tree has 13 of 15 suites passing: **759 checks pass and 14 fail.** All 14 failures are the bypass and wiring checks that pass once the proposed hook patch is approved.
- **Implementation depth:** 9 of 67 agents have deterministic scripts with tests, 2 have untested scripts (mom, user-stories), 1 is partially tested (test-scenario), and 55 are instruction-only (54, plus api-analysis with a static definition check), so the LLM executes them. For those 55 the audit verifies wiring and contracts, not behaviour: **no end-to-end claim is made for them.**

---

## 2. Agent inventory

Generated from `agent-manifest.yaml`, the agent YAMLs (`reads_from`, `writes_to`, workflow references), `governance.json` and `qa-orchestrator.json`. Column meanings:

- **Downstream readers:** agents whose YAML `reads_from` names this agent's output folder.
- **External integrations:** integrations _mentioned_ in the YAML. This is not proof they are wired.
- **Orchestrator routing:**
  - `pipeline`: a step in an intent pipeline.
  - `step (user-selected)`: has prerequisite checks but is reached only when the user names it.
  - `user-selected, no prereqs`: reachable through `propose --agent`, with no prerequisite or side-effect declaration.
- **Implementation status:** `Script + tests` means a deterministic helper script exists with a suite in `tests/`. `Instructions only` means behaviour depends on the LLM following the YAML.

| Agent | Persona | Category | Entry | Modes | Workflow | Orchestrator routing | Writes | Downstream readers | External integrations (mentioned in YAML) | Implementation status |
|---|---|---|---|---|---|---|---|---|---|---|
| qa-orchestrator | Maestro | orchestration | `/qa-orchestrator` | GO ST NX NW SP | inline | entry point | `outputs/qa-orchestrator/` | — | Jira, Chat | Script + tests |
| mom-agent | Recorder | requirements-engineering | `/mom-agent` | DM FM RV | generate-mom | pipeline | `outputs/mom-agent/date-mom/` `outputs/mom-agent/feature-mom/` | user-stories-agent, knowledge-search-agent, acceptance-criteria-agent, requirements-agent | Jira, Docs, Chat | Script, untested |
| user-stories-agent | Narrator | requirements-engineering | `/user-stories-agent` | GS CV RV | generate-user-stories | pipeline | `outputs/user-stories-agent/` | acceptance-criteria-agent, test-scenario-agent, test-case-agent, bug-report-agent, test-estimation-agent, exploratory-test-agent, requirements-agent, traceability-agent, risk-analysis-agent | Jira, Sheets | Script, untested |
| srs-agent | Specifier | requirements-engineering | `/srs-agent` | GS RV | generate-srs | step (user-selected) | `outputs/srs-agent/` | acceptance-criteria-agent, test-scenario-agent, test-case-agent, test-plan-agent, exploratory-test-agent, traceability-agent | Jira | Instructions only (LLM-executed) |
| knowledge-search-agent | Finder | requirements-engineering | `/knowledge-search-agent` | — | inline | user-selected, no prereqs | read-only | — | Jira | Instructions only (LLM-executed) |
| acceptance-criteria-agent | Definer | requirements-engineering | `/acceptance-criteria-agent` | WAC RV | write-acceptance-criteria | pipeline | `outputs/acceptance-criteria-agent/` | test-scenario-agent, test-case-agent, exploratory-test-agent, requirements-agent, traceability-agent | Jira, Sheets, Chat | Instructions only (LLM-executed) |
| repo-analysis-agent | Scanner | requirements-engineering | `/repo-analysis-agent` | FE BE FS | inline | user-selected, no prereqs | `outputs/repo-analysis-agent/` | test-scenario-agent, test-case-agent, automation-agent, api-test-agent, workflow-agent, exploratory-test-agent, dependency-analysis-agent, api-analysis-agent, database-analysis-agent, architecture-agent, risk-analysis-agent, postman-agent, playwright-agent, visual-testing-agent, documentation-agent, accessibility-agent | Jira, Chat, Browser | Instructions only (LLM-executed) |
| test-scenario-agent | Strategist | test-design | `/test-scenario-agent` | MS FS IS TD CR WB BVA EP DT ST | inline | pipeline | `outputs/test-scenario-agent/` | test-case-agent, automation-agent, workflow-agent, test-plan-agent, test-estimation-agent, test-data-agent, exploratory-test-agent, negative-test-agent, traceability-agent, test-summary-agent, qa-dashboard-agent | Jira, Sheets, Browser | Script, partial tests (ecosystem C6/C9/C10) |
| test-case-agent | Scriptor | test-design | `/test-case-agent` | GT RV | generate-test-cases | pipeline | `outputs/test-case-agent/` | test-scenario-agent, automation-agent, api-test-agent, workflow-agent, bug-report-agent, traceability-agent, root-cause-agent | Jira, Sheets, Chat | Script + tests |
| automation-agent | Automator | test-automation | `/automation-agent` | EX WA WF RC CH CG RS RV | write-automation-tests | step (user-selected) | `automation/pages/` `automation/tests/e2e/` `automation/tests/visual/` `automation/fixtures/` `automation/utils/` `automation/recordings/` `outputs/automation-agent/` | playwright-agent, code-review-agent, refactor-agent, learning-agent | Jira, Chat, Browser | Instructions only (LLM-executed) |
| api-test-agent | Requester | test-automation | `/api-test-agent` | SA PM SC MA MX CO GAP RT | inline | step (user-selected) | `automation/api/` `automation/tests/api/` `automation/fixtures/` `automation/utils/` `outputs/api-test-agent/` | code-review-agent | Jira, Browser | Instructions only (LLM-executed) |
| workflow-agent | Pathfinder | test-design | `/workflow-agent` | GEN AUTO COV XP | inline | user-selected, no prereqs | `outputs/workflow-agent/` `automation/fixtures/workflow-setup.js` `automation/pages/` `automation/tests/e2e/workflows/` | automation-agent | Jira, Chat, Browser | Instructions only (LLM-executed) |
| performance-test-agent | Benchmark | test-automation | `/performance-test-agent` | RH RX RR VR | inline | user-selected, no prereqs | `outputs/performance-test-agent/recordings/` `outputs/performance-test-agent/test-plans/` `outputs/performance-test-agent/data/` `outputs/performance-test-agent/reports/` `outputs/performance-test-agent/correlation-reports/` `outputs/performance-test-agent/handoffs/` | jmeter-agent, k6-agent, load-test-agent | Jira, Browser | Instructions only (LLM-executed) |
| bug-report-agent | Catcher | reporting-documentation | `/bug-report-agent` | RB QB BS RV | report-bugs | pipeline | `outputs/bug-report-agent/` `automation/scripts/capture-` | test-scenario-agent, test-case-agent, exploratory-test-agent, traceability-agent, root-cause-agent, test-summary-agent | Jira, Browser | Instructions only (LLM-executed) |
| retest-agent | Gatekeeper | quality-compliance | `/retest-agent` | RS VC RV | run-retest-sweep | pipeline | `outputs/retest-agent/` | traceability-agent, test-summary-agent, execution-report-agent | Jira, Chat, Browser | Script + tests |
| scenario-runner-agent | Runner | quality-compliance | `/scenario-runner-agent` | RS RF FS TB | run-scenario-sheet | pipeline | `outputs/scenario-runner-agent/` | bug-report-agent, exploratory-test-agent, traceability-agent, test-summary-agent | Jira, Sheets, Chat, Browser | Script + tests |
| compliance-agent | Sentinel | quality-compliance | `/compliance-agent` | — | inline | user-selected, no prereqs | `outputs/compliance-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| jira-bug-tracker-agent | Tracker | reporting-documentation | `/jira-bug-tracker-agent` | BD RV | inline | step (user-selected) | `outputs/jira-bug-tracker-agent/` `outputs/release-note-agent/` | release-note-agent, traceability-agent, root-cause-agent, test-summary-agent, qa-dashboard-agent | Jira | Script + tests |
| release-note-agent | Releaser | reporting-documentation | `/release-note-agent` | RN RV | inline | step (user-selected) | `outputs/release-note-agent/` | jira-bug-tracker-agent | Jira, Docs, Chat, Browser | Script + tests |
| test-plan-agent | Charter | test-design | `/test-plan-agent` | FP MP UP | inline | user-selected, no prereqs | `outputs/test-plan-agent/` | test-summary-agent | Jira, Browser | Instructions only (LLM-executed) |
| test-strategy-agent | Tactician | test-design | `/test-strategy-agent` | FS PS US | inline | user-selected, no prereqs | `outputs/test-strategy-agent/` | test-plan-agent, pipeline-agent | Jira, Browser | Instructions only (LLM-executed) |
| test-estimation-agent | Estimator | test-design | `/test-estimation-agent` | ME FE RE | inline | user-selected, no prereqs | `outputs/test-estimation-agent/` | test-plan-agent | Jira | Instructions only (LLM-executed) |
| environment-agent | Provisioner | test-design | `/environment-agent` | EP RR UP | inline | user-selected, no prereqs | `outputs/environment-agent/` | test-plan-agent, docker-agent | Jira | Instructions only (LLM-executed) |
| test-data-agent | Fabricator | test-design | `/test-data-agent` | FD MP FX | inline | user-selected, no prereqs | `outputs/test-data-agent/` | api-test-agent | Jira, Browser | Instructions only (LLM-executed) |
| exploratory-test-agent | Explorer | test-design | `/exploratory-test-agent` | NC RS FT | inline | user-selected, no prereqs | `outputs/exploratory-test-agent/` | test-scenario-agent, bug-report-agent | Jira, Chat, Browser | Script + tests |
| negative-test-agent | Contrarian | test-design | `/negative-test-agent` | NC FA FR | inline | user-selected, no prereqs | `outputs/negative-test-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| requirements-agent | Elicitor | requirements-engineering | `/requirements-agent` | FE RR OQ | elicit-requirements | step (user-selected) | `outputs/requirements-agent/` | user-stories-agent, srs-agent, test-scenario-agent, test-case-agent, negative-test-agent, traceability-agent, risk-analysis-agent | Jira, Sheets | Script + tests |
| traceability-agent | Weaver | requirements-engineering | `/traceability-agent` | FR CG IA UR | inline | pipeline | `outputs/traceability-agent/` | — | Jira, Sheets, Chat | Script + tests |
| dependency-analysis-agent | Mapper | requirements-engineering | `/dependency-analysis-agent` | FA BR CC | inline | user-selected, no prereqs | `outputs/dependency-analysis-agent/` | environment-agent, architecture-agent | Jira | Instructions only (LLM-executed) |
| api-analysis-agent | Inspector | requirements-engineering | `/api-analysis-agent` | SW PM SC MA GA SPEC | inline | user-selected, no prereqs | `outputs/api-analysis-agent/` | test-scenario-agent, test-case-agent, api-test-agent, exploratory-test-agent, contract-test-agent, postman-agent, security-test-agent, authentication-agent, fhir-agent | Jira | Instructions only + static definition check |
| database-analysis-agent | Schemist | requirements-engineering | `/database-analysis-agent` | SA IR IX | inline | user-selected, no prereqs | `outputs/database-analysis-agent/` | test-scenario-agent, test-case-agent, test-data-agent, sql-agent, database-validation-agent, migration-agent, hipaa-agent, ccpa-agent | Jira | Instructions only (LLM-executed) |
| architecture-agent | Blueprint | requirements-engineering | `/architecture-agent` | FA CR TM UA | inline | user-selected, no prereqs | `outputs/architecture-agent/` | test-scenario-agent, test-case-agent, test-strategy-agent, environment-agent, risk-analysis-agent, security-test-agent, penetration-agent, authentication-agent, hipaa-agent, soc2-agent, ccpa-agent, kubernetes-agent | Jira, Chat | Instructions only (LLM-executed) |
| risk-analysis-agent | Assessor | requirements-engineering | `/risk-analysis-agent` | MR FR RR | inline | user-selected, no prereqs | `outputs/risk-analysis-agent/` | test-scenario-agent, test-case-agent, test-plan-agent, test-strategy-agent, test-estimation-agent, exploratory-test-agent, load-test-agent, security-test-agent | Jira | Instructions only (LLM-executed) |
| contract-test-agent | Pactkeeper | test-automation | `/contract-test-agent` | CD PV BW | inline | user-selected, no prereqs | `outputs/contract-test-agent/` | — | Jira | Instructions only (LLM-executed) |
| postman-agent | Courier | test-automation | `/postman-agent` | BC CV EN SC DD NR | inline | user-selected, no prereqs | `outputs/postman-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| playwright-agent | Stagehand | test-automation | `/playwright-agent` | FX DF CFG POM UP | inline | user-selected, no prereqs | `outputs/playwright-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| visual-testing-agent | Pixel | test-automation | `/visual-testing-agent` | VP BU CV | inline | user-selected, no prereqs | `outputs/visual-testing-agent/` | automation-agent | Jira, Browser | Instructions only (LLM-executed) |
| jmeter-agent | Meter | test-automation | `/jmeter-agent` | TP TU RG DT | inline | user-selected, no prereqs | `outputs/jmeter-agent/` | — | Jira | Instructions only (LLM-executed) |
| k6-agent | Surge | test-automation | `/k6-agent` | NS FT AT CI | inline | user-selected, no prereqs | `outputs/k6-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| load-test-agent | Hauler | test-automation | `/load-test-agent` | LP WM RP ST SK SO | inline | user-selected, no prereqs | `outputs/load-test-agent/` | — | Jira | Instructions only (LLM-executed) |
| sql-agent | Querier | test-automation | `/sql-agent` | VQ RC QS | inline | user-selected, no prereqs | `outputs/sql-agent/` | — | Jira | Instructions only (LLM-executed) |
| database-validation-agent | Verifier | test-automation | `/database-validation-agent` | IT EL RC | inline | user-selected, no prereqs | `outputs/database-validation-agent/` | sql-agent | Jira | Instructions only (LLM-executed) |
| migration-agent | Migrator | test-automation | `/migration-agent` | MP RC RB | inline | user-selected, no prereqs | `outputs/migration-agent/` | database-validation-agent | Jira | Instructions only (LLM-executed) |
| root-cause-agent | Digger | reporting-documentation | `/root-cause-agent` | RC QW CP | inline | user-selected, no prereqs | `outputs/root-cause-agent/` | — | Jira | Instructions only (LLM-executed) |
| test-summary-agent | Digest | reporting-documentation | `/test-summary-agent` | FR CR QV | inline | pipeline | `outputs/test-summary-agent/` | learning-agent | Jira | Instructions only (LLM-executed) |
| execution-report-agent | Reporter | reporting-documentation | `/execution-report-agent` | ER TR FR | inline | step (user-selected) | `outputs/execution-report-agent/` | exploratory-test-agent, test-summary-agent, qa-dashboard-agent, learning-agent | Jira, Browser | Instructions only (LLM-executed) |
| qa-dashboard-agent | Gauge | reporting-documentation | `/qa-dashboard-agent` | GD TR KP RV | inline | user-selected, no prereqs | `outputs/qa-dashboard-agent/` | — | Jira | Instructions only (LLM-executed) |
| documentation-agent | Scribe | reporting-documentation | `/documentation-agent` | PG RB OB SG GL HW DA | inline | user-selected, no prereqs | `outputs/documentation-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| demo-video-agent | Director | reporting-documentation | `/demo-video-agent` | REC RN SC | inline | user-selected, no prereqs | `outputs/demo-videos/` `automation/scripts/demo/` | — | Jira, Browser | Instructions only (LLM-executed) |
| security-test-agent | Shield | quality-compliance | `/security-test-agent` | TP TM SC UP | inline | user-selected, no prereqs | `outputs/security-test-agent/` | penetration-agent, soc2-agent | Jira | Instructions only (LLM-executed) |
| penetration-agent | Breaker | quality-compliance | `/penetration-agent` | PP FR RA | inline | user-selected, no prereqs | `outputs/penetration-agent/` | — | Jira | Instructions only (LLM-executed) |
| authentication-agent | Keymaster | quality-compliance | `/authentication-agent` | FA RM PE SM | inline | user-selected, no prereqs | `outputs/authentication-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| accessibility-agent | Advocate | quality-compliance | `/accessibility-agent` | FA AS KB CC | inline | user-selected, no prereqs | `outputs/accessibility-agent/` | wcag-agent | Jira, Browser | Instructions only (LLM-executed) |
| wcag-agent | Auditor | quality-compliance | `/wcag-agent` | FA QA RA | inline | user-selected, no prereqs | `outputs/wcag-agent/` | — | Jira | Instructions only (LLM-executed) |
| hipaa-agent | Guardian | quality-compliance | `/hipaa-agent` | FA PR SR DI BAA | inline | user-selected, no prereqs | `outputs/hipaa-agent/` | — | Jira | Instructions only (LLM-executed) |
| soc2-agent | Attestor | quality-compliance | `/soc2-agent` | FR CM GC | inline | user-selected, no prereqs | `outputs/soc2-agent/` | — | Jira | Instructions only (LLM-executed) |
| ccpa-agent | Steward | quality-compliance | `/ccpa-agent` | FA RM DI VC RD | inline | user-selected, no prereqs | `outputs/ccpa-agent/` | — | Jira | Instructions only (LLM-executed) |
| fhir-agent | Interop | quality-compliance | `/fhir-agent` | CP VR CS | inline | user-selected, no prereqs | `outputs/fhir-agent/` | — | Jira | Instructions only (LLM-executed) |
| code-review-agent | Critic | quality-compliance | `/code-review-agent` | RD RF RP | inline | user-selected, no prereqs | `outputs/code-review-agent/` | refactor-agent | Jira, Browser | Instructions only (LLM-executed) |
| pipeline-agent | Conductor | devops-cicd | `/pipeline-agent` | FD QG FQ UD | inline | user-selected, no prereqs | `outputs/pipeline-agent/` | github-agent, jenkins-agent | Jira, Browser | Instructions only (LLM-executed) |
| github-agent | Octo | devops-cicd | `/github-agent` | WF MX RW SG | inline | user-selected, no prereqs | `outputs/github-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| jenkins-agent | Butler | devops-cicd | `/jenkins-agent` | FJ SP CS SL | inline | user-selected, no prereqs | `outputs/jenkins-agent/` | — | Jira, Chat, Browser | Instructions only (LLM-executed) |
| docker-agent | Stevedore | devops-cicd | `/docker-agent` | TS DR UP | inline | user-selected, no prereqs | `outputs/docker-agent/` | kubernetes-agent | Jira, Browser | Instructions only (LLM-executed) |
| kubernetes-agent | Helmsman | devops-cicd | `/kubernetes-agent` | TR EN HT MQ | inline | user-selected, no prereqs | `outputs/kubernetes-agent/` | — | Jira | Instructions only (LLM-executed) |
| prompt-agent | Promptsmith | devops-cicd | `/prompt-agent` | NP RP EP PL | inline | user-selected, no prereqs | `outputs/prompt-agent/` | — | Jira | Instructions only (LLM-executed) |
| refactor-agent | Sculptor | devops-cicd | `/refactor-agent` | SS RP AR DT | inline | user-selected, no prereqs | `automation/pages/` `automation/tests/` `automation/fixtures/` `automation/utils/` `outputs/refactor-agent/` | — | Jira, Browser | Instructions only (LLM-executed) |
| learning-agent | Mentor | devops-cicd | `/learning-agent` | LP KT QZ GA | inline | user-selected, no prereqs | `outputs/learning-agent/` | — | Jira | Instructions only (LLM-executed) |

**Status counts:** Script + tests 9 · Script, untested 2 · Script, partial tests 1 · Instructions only 54 + 1 with a static definition check.
**Routing counts:**

- 10 pipeline steps;
- 7 user-selected steps with prerequisite checks;
- 49 user-selected agents with no prerequisites;
- the orchestrator itself.

**Agents with no declared downstream reader (29):** these are mostly terminal (reporting, compliance, CI/infra, learning). The one that matters is `traceability-agent`: two orchestrator pipelines hand its impact analysis to scenario-runner, which cannot consume it (H-12).

---

## 3. Orchestrator routing and registration

| Check                                                                                          | Result                           | Evidence                                                         |
| ---------------------------------------------------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| Discovery from real registries (no hardcoded list)                                             | ✅ Verified                      | `registry.js` parses manifest, skill-manifest, governance; A1–A3 |
| Unknown or removed agent                                                                       | ✅ Verified                      | `check --agent stress-test-agent` → `UNSUPPORTED`, exit 3 (E5)   |
| Unknown intent                                                                                 | ✅ Verified                      | `init --intent deploy-to-prod` refused (E5)                      |
| Config referential integrity (steps, intents, artifacts, facts, default modes, pipeline modes) | ✅ Verified                      | B1                                                               |
| Approval to run ≠ approval to write                                                            | ✅ Verified for Jira             | approving bug-report creates no `.jira-approved` (E4)            |
| Subagent mechanism refused for steps with external writes                                      | ✅ Verified                      | B5; `router.js` `subagent_ok`                                    |
| Retry cap, resume, stale state, duplicate proposals                                            | ✅ Covered by the existing suite | `tests/qa-orchestrator` (68 checks)                              |
| Prerequisites for agents outside `steps`                                                       | ⚠️ Gap                           | 49 agents have no prerequisites or side effects declared (O-4)   |

**Findings:**

- **O-1 · Verified defect · Medium · FIXED.** release-note-agent had no `steps` entry, so `propose --agent release-note-agent` returned `inputs: []` and `external_writes: []` with no Tracker output present. Its manifest description says it builds "from Jira Bug Tracker data" and publishes a Google Doc.
  - Fix: a `steps.release-note-agent` entry with `requires: [bug-dashboard]` and `external_writes: [google-docs]`, plus a `release-notes` artifact.
  - Evidence: before the fix, the reproduction showed `"inputs": []`, `"external_writes": []`. After it, E2: BLOCKED (`resolvable_by: jira-bug-tracker-agent`), then PROPOSE with the bug-dashboard input and the google-docs write.
  - Mitigation that already existed: `release-note.js` itself exits 1 with no valid snapshot (tested in `tests/release-note`).
- **O-2 · Coverage gap · Low · FIXED.** Explorer → Catcher was not routable. bug-report required `execution-results`, which excludes `outputs/exploratory-test-agent/`.
  - Fix: a new `exploratory-sessions` artifact, and bug-report now has `requires_any: [[execution-results],[exploratory-sessions]]`. (E3)
- **O-3 · Potential risk → verified · Medium · FIXED (partly).** An artifact counted as "present" if _any_ file existed. A stray `scratch-notes.txt` satisfied `test-scenarios`, and a leftover `raw/page-1.json` satisfied `bug-dashboard`.
  - Fix: added `match` patterns for `test-scenarios`, `test-cases`, `bug-dashboard` and `exploratory-sessions`. The patterns were derived from the producers' real filename templates (C1–C5, E1, E2).
  - **Left as is:** `execution-results` still includes `automation/test-results/`, so any old Playwright run unlocks bug-report and test-summary. Narrowing it is a design choice, because automation runs are a legitimate defect source.
- **O-4 · Coverage gap · Low–Medium · OPEN.** 49 agents are reachable only through `propose --agent` and have no prerequisite or side-effect declaration. The proposal shows `external_writes: []` even for agents that write externally, such as `qa-dashboard-agent` and `github-agent`.
  - Recommendation: add `steps` entries, starting with any agent that writes outside `outputs/`.
- **O-5 · Potential risk · Low · OPEN.** `execution-report-agent` both `requires` and `produces` `execution-results`, so its own earlier report satisfies its prerequisite.
- **O-6 · Verified defect · Low · OPEN.** The `knowledge-search-agent` and `compliance-agent` menus have no `[MODE]` codes, so orchestrator proposals carry `mode: null`.

---

## 4. Dependency and handoff map

```
source-docs → mom → user-stories → acceptance-criteria
                         │                 │ (AC IDs ✗ H-2)
                         ▼                 ▼
exploratory ──gaps──► test-scenario ──JSON/sheet──► test-case ──JSON/MD──► automation (E2E) / api-test
     │                    │ (TS IDs ✓ C9/C10)          (TC tags ✓ fixed)
     │                    ▼
     │              scenario-runner ──failed-scenarios.md/.json──► bug-report ──(approval + agent-guard)──► Jira
     └────session notes────────────────────────────────────────────► bug-report
jira-bug-tracker (GET-only) ──snapshot JSON──► release-note ──(approval)──► Google Doc
          └──snapshot──► test-summary, qa-dashboard, traceability, root-cause
retest ──state.json/report──► test-summary;  retest PASS → traceability [IA] ──✗ H-12──► scenario-runner (regression)
```

| #   | Handoff                                                | Producer → consumer contract                                                   | Compatible?                                    | Automated test            |
| --- | ------------------------------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------- | ------------------------- |
| 1   | Explorer → Catcher                                     | `session-<id>/session-notes-session-<id>.md` `## Bugs` F-NN, Source E          | ✅. The workflow doc gap is fixed (H-10)       | sbtm suite; routing E3    |
| 2   | Explorer → Strategist                                  | `debrief-session-<id>.md` "Scripted scenario gaps"                             | ✅ fixed (H-5); it was unread                  | C5 (filenames)            |
| 3   | Stories → Strategist                                   | `outputs/user-stories-agent/…`                                                 | ✅ paths; ⚠️ US-ID examples (H-3)              | E1                        |
| 4   | AC → Strategist, Scriptor, Weaver (traceability-agent) | `### AC N — Title` vs `AC-001.2`                                               | ❌ H-2                                         | none                      |
| 5   | Strategist → Scriptor                                  | `milestone-N/scenarios-milestone-N.json`                                       | ✅; IDs validated on both sides (H-4)          | C9, C10, test-gsheet, E1  |
| 6   | Scriptor → automation and api-test                     | `testcases-*-milestone-N.json`                                                 | ✅ fixed (H-1, H-8, H-9)                       | D1, D2 (definition-level) |
| 7   | Strategist sheet → Runner                              | 16 sheet columns                                                               | ✅ fixed (H-6): all 14 relevant columns mapped | C6, C7                    |
| 8   | Runner → Catcher                                       | `failed-scenarios.md` → `failed-json.js`                                       | ✅; now carries the User Story                 | C8; runner suite          |
| 9   | Tracker → Releaser                                     | `snapshots/bug-snapshot-*.json`, schema `tracker-snapshot/2`, freshness 3 days | ✅ verified (`bugs.js` `checkContract`)        | release-note suite; E2    |
| 10  | Tracker, Runner → Digest (test-summary-agent)          | snapshot plus `results.json`                                                   | ✅ fixed (H-14); it was unread                 | none (instruction-level)  |
| 11  | Retest → reports                                       | `model.js` record validation, `plan.js` hash-bound ops                         | ✅ verified; ⚠️ H-16                           | retest suite              |
| 12  | Weaver [IA] → Runner (regression)                      | orchestrator `scope` text only                                                 | ❌ H-12                                        | none                      |
| 13  | Stories, scenarios, cases → Weaver                     | canonical JSON                                                                 | ✅ (AC column excepted)                        | rtm suite                 |

No circular agent-to-agent execution exists. Agents only _recommend_ the next agent, and the orchestrator runs nothing without an `approve` quote. The only self-loop is configuration-level (O-5).

---

## 5. Shared data contracts

| Field                                      | Authoritative owner                                  | Status                                                                                                      |
| ------------------------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Scenario ID `TS-MODULE-NNN` (legacy `SC-`) | Strategist                                           | ✅ one pattern shared by producer and consumer (C9); now enforced before the sheet write (C10)              |
| Test case ID `TC-MODULE-NNN`               | Scriptor                                             | ✅ `test-case/gsheet.js`; traced to the parent TS                                                           |
| User Story ID                              | project-context.md Conventions (`EPIC-ID-US-NNN`)    | ⚠️ agents' examples use `US-001` (H-3)                                                                      |
| AC ID                                      | **undefined**: producer `AC N`, consumers `AC-001.2` | ❌ H-2, needs a convention decision                                                                         |
| Bug severity, priority, pass rate          | `_sdet/knowledge/shared.md`                          | ✅ single definition (existing commit 3845f8d)                                                              |
| Jira bug status and counts                 | jira-bug-tracker-agent snapshot                      | ✅ Releaser validates the contract; test-summary now reads it instead of the statuses frozen at filing time |
| Test execution metrics                     | scenario-runner `results.json`, execution-report     | ⚠️ Releaser asks the user to type them (H-15)                                                               |
| Retest verdict                             | retest `state.json` via `model.js`                   | ✅ NOT TESTED, BLOCKED, NOT_DEPLOYED and UNKNOWN can never count as PASS (`model.js:94-105,131-143`)        |

---

## 6. Prioritized findings

Classification: **VD** verified defect · **CG** coverage gap · **PR** potential risk · **BV** blocked verification.

### Security and approval gates

| ID   | Class | Sev  | Finding                                                                                                                                                                                                                                                                                                      | Evidence                                                                                                                                                                             | Status                                            |
| ---- | ----- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| S-1  | VD    | High | PowerShell and NotebookEdit tools are never seen by agent-guard                                                                                                                                                                                                                                              | `settings.json:13` matcher `Bash\|Edit\|Write\|mcp__…`; `agent-guard.js:107` `if (tool === 'Bash')`; the case `PowerShell Invoke-RestMethod -Method Post …/rest/api/3/issue` exits 0 | **FIXED** (applied with user approval) |
| S-2  | VD    | High | Jira writes bypass the curl detection: `-F` attachment, `-T`, `/rest/agile/1.0`, `/rest/api/latest`, `wget --post-data`, `node fetch(...{method:'POST'})`                                                                                                                                                    | 7 cases in `test-agent-guard.sh` 5c exit 0 on the current hook                                                                                                                       | **FIXED** (applied with user approval) |
| S-3  | VD    | Low  | False positive: `curl -D -` (dump headers, a read) is blocked as a write, because `-d` is matched case-insensitively                                                                                                                                                                                         | case "curl -D header dump is not a write" exits 2                                                                                                                                    | **FIXED** (applied with user approval) |
| S-4  | VD    | Low  | Jira MCP tools with a read prefix pass even when they write (`getAndUpdateIssue`), as does a generic `jira_request {method:POST}`                                                                                                                                                                            | `agent-guard.js:119` read-prefix short-circuit                                                                                                                                       | **FIXED** (applied with user approval) |
| S-5  | VD    | High | `block-main-push` only matches `Bash`, so `git push origin main` through PowerShell is not blocked                                                                                                                                                                                                           | `settings.json:9` `"matcher": "Bash"`; the script itself is tool-agnostic                                                                                                            | **FIXED** (applied with user approval) |
| S-6  | VD    | High | Approval is a self-written timestamp file: any agent can `touch .jira-approved`, and one approval covers any Jira write for 60 minutes. This contradicts "Each bug needs its own explicit approval" (`report-bugs/instructions.md:200`) and the ⛔ external-write floor                                      | `agent-guard.js:127-129`; `outputs/_system/` always writable (`:151`)                                                                                                                | **OPEN, needs decision** (see §9)                 |
| S-7  | PR    | Med  | The guard only runs while `.active-agent` exists and is under 240 minutes old, and fails open on errors. A plain session, or an agent that deletes the flag, has no Jira gate                                                                                                                                | `agent-guard.js:4,34-41,54-75`                                                                                                                                                       | **OPEN, needs decision**                          |
| S-8  | CG    | Med  | Google Chat webhook, Google Docs and Drive writes have no mechanical gate (prompt-only). Precedence conflict: project `CLAUDE.md` "ALL agents send Google Chat webhook notifications" vs the user-level ⛔ "external writes (… chat …): show the exact content first and write only after explicit approval" | `retest.js:260-268`, `release-note.js` publish; CLAUDE.md §Google Chat                                                                                                               | **RESOLVED** (no automatic Chat messages)             |
| S-9  | VD    | Med  | The guard test ran against the live repo and `rm -rf outputs/_system/flags`, wiping `.active-agent`, `.jira-approved` and counters mid-run                                                                                                                                                                   | old `test-agent-guard.sh:6,16`                                                                                                                                                       | **FIXED** (runs in a temp root)                   |
| S-10 | VD    | Med  | bug-report-agent's boundary covered all of `automation/scripts/`, so it could rewrite the retest PASS rules or the Tracker REST client. Its YAML also omitted the path, so regenerating `governance.json` would drop it                                                                                      | `governance.json` vs `bug-report-agent.yaml:727`                                                                                                                                     | **FIXED** (`automation/scripts/capture-` in both) |
| S-11 | PR    | Low  | Retest `notify` and report redaction only covers config secrets; `.env` role passwords and `JIRA_API_TOKEN` are not redacted from free text                                                                                                                                                                  | `retest/lib/config.js:34,258`                                                                                                                                                        | OPEN, deferred (peer session editing retest)      |
| S-12 | PR    | Low  | jira-bug-tracker-agent may write anywhere in `outputs/release-note-agent/`, while its YAML intends block-level edits only                                                                                                                                                                                    | `jira-bug-tracker-agent.yaml:181-183,52`                                                                                                                                             | OPEN                                              |

### Handoffs and contracts

| ID   | Class | Sev  | Finding                                                                                                                                                                                                                                                                                                                       | Status                                                                                                                                |
| ---- | ----- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| H-1  | VD    | High | automation-agent, when scenarios or cases were missing, _generated them itself_ and saved them into `outputs/test-scenario-agent/` and `outputs/test-case-agent/`. This bypassed Strategist's and Scriptor's approval gates, violated its own `writes_to`, and contradicted the governance gate rule "never fabricate inputs" | **FIXED**: STOP and recommend the producer; D1 regression test (it detects the old text)                                              |
| H-2  | VD    | Med  | AC IDs: acceptance-criteria-agent emits `### AC N — Title`; Strategist, Scriptor and Weaver expect `AC-001.2`. No mapping rule exists, so the RTM AC column cannot join                                                                                                                                                       | **FIXED** — `AC-<Story ID>.<N>` (F1–F5, F13, F14)                                                                                                     |
| H-3  | PR    | Low  | Hard-coded `US-001` examples vs the project convention `EPIC-ID-US-NNN`                                                                                                                                                                                                                                                       | **FIXED** — module-matched `EPIC-<MOD>-US-NNN` examples (F15)                                                                                                                                  |
| H-4  | VD    | Med  | Strategist's sheet writer accepted Scenario IDs that Scriptor rejects (`TS-USER-MGMT-001`, lowercase, duplicates)                                                                                                                                                                                                             | **FIXED** (`checkScenarioIds` before any write; C9, C10)                                                                              |
| H-5  | CG    | Med  | Explorer debrief "Scripted scenario gaps" was addressed to `/test-scenario-agent`, which never read it                                                                                                                                                                                                                        | **FIXED** (input 12 + `reads_from`)                                                                                                   |
| H-6  | VD    | Med  | Runner `mapColumns` ignored the producer's User Story, Test Data and Test Layer columns, and missed `Sub-Module` and `Scenario Category` (it only matched `^module$` and `^type$`)                                                                                                                                            | **FIXED** (C6–C8)                                                                                                                     |
| H-7  | PR    | Low  | A missing Expected column was silent in the runner                                                                                                                                                                                                                                                                            | **FIXED** (warning)                                                                                                                   |
| H-8  | CG    | Med  | The orchestrator requires test-cases for api-test-agent, but the agent never read them                                                                                                                                                                                                                                        | **FIXED** (rule: read the JSON, cite TC/TS IDs, never generate cases)                                                                 |
| H-9  | CG    | Med  | automation-agent read only Markdown and carried no TC/TS IDs into specs                                                                                                                                                                                                                                                       | **FIXED** (JSON first; TC/TS cited in title or annotation)                                                                            |
| H-10 | CG    | Low  | `report-bugs` workflow omitted Explorer input (Source E)                                                                                                                                                                                                                                                                      | **FIXED** (item 9)                                                                                                                    |
| H-11 | PR    | Low  | "Finalized" scenarios have no machine-checkable approval marker                                                                                                                                                                                                                                                               | **FIXED** — `finalize` / `verify` + `validate --scenarios` (F6–F8)                                                                                                                                  |
| H-12 | VD    | Med  | The orchestrator's `retest` and `regression` intents route "Run the regression scope from the latest traceability impact analysis" to scenario-runner. The runner has no input for a scenario subset and no reference to traceability                                                                                         | **FIXED** — `rtm.js impact --scope` → `sheet.js read --scope` (F9–F11, rtm suite)                                                                                                           |
| H-13 | PR    | Low  | `failed-json.js` parses `Related` and `Note`, which `report.js` never emits                                                                                                                                                                                                                                                   | OPEN                                                                                                                                  |
| H-14 | VD    | Med  | test-summary-agent is unlocked by scenario-runner results it never read, and took defect status from bug-report files frozen at filing time                                                                                                                                                                                   | **FIXED** (reads `results.json` and the Tracker snapshot). qa-dashboard's "phase-found" field is still absent from the snapshot: OPEN |
| H-15 | CG    | Med  | Releaser's test-execution table is user-typed, not sourced from runner or summary outputs                                                                                                                                                                                                                                     | OPEN, deferred (peer session editing Releaser)                                                                                        |
| H-16 | PR    | Low  | retest `report` reconciles stored state without re-running `validateRecord`                                                                                                                                                                                                                                                   | OPEN, deferred (peer session)                                                                                                         |

### Definitions and documentation

| ID  | Class | Sev | Finding                                                                                                                                                                            | Status                                                           |
| --- | ----- | --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| D-1 | VD    | Med | Three workflow packages are never referenced by their agent: `analyze-repo` (repo-analysis), `generate-test-scenarios` (test-scenario), `write-api-tests` (api-test, wrapper only) | **FIXED** — linked from the matching menu modes (F12) |
| D-2 | VD    | Low | Stale owners in merged knowledge: `spike.md:218,220` named the deleted stress and soak agents                                                                                      | **FIXED**                                                        |
| D-3 | VD    | Low | `party-mode-default.yaml:26` referenced the deleted simple-bug-report-agent                                                                                                        | **FIXED**                                                        |
| D-4 | VD    | Low | `compliance-agent.yaml:409` gave the path `automation/auth.setup.js`; the actual file is `automation/fixtures/auth.setup.js`                                                       | **FIXED**                                                        |
| D-5 | VD    | Low | README said 9 merged agents; 10 were removed (test-design-agent had no row)                                                                                                        | **FIXED**                                                        |
| D-6 | PR    | Low | demo-video-agent writes `outputs/demo-videos/`, the only folder not named after its agent id                                                                                       | OPEN                                                             |
| D-7 | CG    | Low | No aggregate test runner, no CI, and only the orchestrator suite was documented                                                                                                    | **FIXED** (`tests/run-all.js`, CLAUDE.md); CI not added          |

**Verified working (no defect):**

- registry and governance mirror (A0–A5);
- teams and category counts;
- Tracker → Releaser schema, freshness and release scope;
- Tracker read-only (GET only, tracker suite test 16);
- retest PASS rules and hash-bound Jira operations;
- Runner → Catcher evidence handoff;
- Strategist → Scriptor files and TS-ID enforcement;
- Weaver inputs.

---

## 7. Test coverage

**Added or changed:**

- `tests/ecosystem/test-ecosystem.js` (new, 32 checks):
  - A registration;
  - B config integrity;
  - C producer → consumer contracts, using real producer filename templates and the real sheet columns;
  - D boundaries and hook wiring;
  - E end-to-end routing through the real CLI in fixture repos (test-design chain, Tracker → Releaser, Explorer → Catcher, approval to run ≠ approval to write, unknown agent or intent).
- `tests/governance/test-agent-guard.sh` (18 → 39 cases): now isolated in a temp root, and `GUARD_JS=<path>` runs the cases against a candidate hook. Added:
  - PUT, DELETE, `jira_put`, `jira_patch`, expired approval, the warn threshold;
  - each S-2 bypass and S-1 PowerShell and NotebookEdit;
  - false-positive guards (`-f`, `-D`);
  - the narrowed bug-report boundary.
- `tests/run-all.js` (new): discovers and runs every suite, one line each.

**Coverage of the requested categories:**

| Category                                                                      | Status                                                                                                                                   |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Config validation, trigger and routing, unknown command, missing registration | ✅ ecosystem A/B/E5 + orchestrator suite                                                                                                 |
| Schema and ID validation, missing fields                                      | ✅ C6–C10, test-case, rtm and release-note suites                                                                                        |
| Count calculations, status and priority mappings                              | ✅ Tracker, Releaser and retest suites (existing)                                                                                        |
| Orchestrator → agent dispatch, artifact handoffs                              | ✅ E1–E4, C4–C8                                                                                                                          |
| Jira and Git adapters with mocks                                              | ✅ Jira: guard cases + Tracker GET-only + retest plan. ⚠️ Git: `block-main-push` has no automated test (wiring is checked by D4)         |
| Sheets, Docs and Chat adapters with mocks                                     | ✅ existing `fake-sheets.js` and `fake-gdocs.js` in the runner and Releaser suites. ⚠️ Chat notify failure is not verified by this audit |
| Approval gates                                                                | ✅ guard cases; E4. ❌ per-content approval binding is untestable until S-6 is decided                                                   |
| Rejected Jira approval, Jira write failure for bug-report                     | ❌ not implemented: bug-report filing is instruction-only (no script to test)                                                            |
| Browser login failure, missing screenshot                                     | ⚠️ runner and kit suites cover their own paths; not re-verified here                                                                     |
| MCP unavailable → REST fallback                                               | ⚠️ Tracker suite; not re-verified here                                                                                                   |
| Circular invocation, duplicate or resumed execution                           | ✅ orchestrator suite (retry cap, resume, single pending proposal)                                                                       |
| 54 instruction-only agents                                                    | ❌ behaviour not testable without running the LLM; only definitions and wiring are checked                                               |

---

## 8. Files changed by this audit

| File                                                | Change                                                                                                                                                                     |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `_sdet/config/qa-orchestrator.json`                 | `release-note-agent` step + `release-notes` artifact; `exploratory-sessions` artifact; bug-report `requires_any`; `match` for test-scenarios, test-cases and bug-dashboard |
| `_sdet/config/governance.json`                      | bug-report `writes_to` narrowed to `automation/scripts/capture-`                                                                                                           |
| `_sdet/agents/automation-agent.yaml`                | Step 1a/1b: STOP and recommend instead of generating; canonical JSON first; TC/TS citation                                                                                 |
| `_sdet/knowledge/automation-agent.md`               | same rule in Checkpoint 1                                                                                                                                                  |
| `_sdet/agents/api-test-agent.yaml`                  | critical action: consume test-case JSON (API layer), cite TC/TS, never generate cases                                                                                      |
| `_sdet/agents/bug-report-agent.yaml`                | `writes_to` declares `automation/scripts/capture-`                                                                                                                         |
| `_sdet/agents/test-scenario-agent.yaml`             | input 12 (Explorer gaps) + `reads_from`                                                                                                                                    |
| `_sdet/agents/test-summary-agent.yaml`              | inputs + `reads_from`: runner `results.json`, Tracker snapshot                                                                                                             |
| `_sdet/agents/compliance-agent.yaml`                | auth setup path                                                                                                                                                            |
| `_sdet/workflows/report-bugs/instructions.md`       | item 9, Explorer input                                                                                                                                                     |
| `_sdet/knowledge/load-test-agent/spike.md`          | owners → load-test-agent [ST]/[SO]                                                                                                                                         |
| `_sdet/teams/party-mode-default.yaml`               | removed the deleted-agent comment                                                                                                                                          |
| `automation/scripts/scenario-runner/sheet.js`       | maps Sub-Module, Scenario Category, User Story, Test Data, Test Layer; warns on a missing Expected column                                                                  |
| `automation/scripts/scenario-runner/report.js`      | `- **User Story:**` in failed-scenarios.md                                                                                                                                 |
| `automation/scripts/scenario-runner/failed-json.js` | parses `userStory`                                                                                                                                                         |
| `automation/scripts/test-scenario/gsheet.js`        | `checkScenarioIds` before any write; exports the checks                                                                                                                    |
| `tests/ecosystem/test-ecosystem.js`                 | new                                                                                                                                                                        |
| `tests/governance/test-agent-guard.sh`              | isolated + 21 new cases                                                                                                                                                    |
| `tests/run-all.js`                                  | new                                                                                                                                                                        |
| `README.md`, `CLAUDE.md`                            | merged-agent count and row; `run-all` command                                                                                                                              |

**Proposed, not applied (protected files):** `outputs/sdet-ecosystem-audit/proposed/agent-guard.diff` (and the full `agent-guard.js`), `outputs/sdet-ecosystem-audit/proposed/settings.diff`.

Nothing was committed or pushed.

---

## 9. Tests executed: actual results (2026-10-20, final run)

`node tests/run-all.js` on the working tree, without the protected patch applied:

| Suite                                     | Result                                                |
| ----------------------------------------- | ----------------------------------------------------- |
| api-analysis/check-api-analysis-agent.js  | PASS 52/52                                            |
| ecosystem/test-ecosystem.js               | **FAIL 29/32**: D3, D4, D5 (hook wiring, S-1 and S-5) |
| exploratory/test-sbtm.js                  | PASS 63/63                                            |
| governance/test-agent-guard.sh            | **FAIL 28/39**: the 11 cases for S-1 to S-4           |
| governance/test-run-logger.sh             | PASS 4/4                                              |
| jira-bug-tracker/test-jira-bug-tracker.js | PASS 73/73                                            |
| manifest/check-manifest-sync.js           | PASS 4/4                                              |
| qa-orchestrator/test-qa-orchestrator.js   | PASS 68/68                                            |
| release-note/test-release-note.js         | PASS 96/96                                            |
| requirements/test-rsheet.js               | PASS 17/17                                            |
| retest/test-retest.js                     | PASS 60/60                                            |
| scenario-runner/test-kit-browser.js       | PASS 35/35                                            |
| scenario-runner/test-scenario-runner.js   | PASS 76/76                                            |
| test-case/test-gsheet.js                  | PASS 58/58                                            |
| traceability/test-rtm.js                  | PASS 96/96 (0 skipped)                                |
| **Total**                                 | **13/15 suites · 759 passed · 14 failed · 0 skipped** |

- **With the proposed patch applied to a temp copy:** ecosystem 32/32 and guard 39/39.
- **Baseline before any change:** 15/15 suites, all passing (the guard suite then had 18 cases).
- **Blocked:**
  - live Jira, Google and Chat integrations: excluded by the audit boundary;
  - the `gdrive` MCP server failed to connect this session.
- **Unstable during the audit:** release-note went from 72 to 96 checks and tracker from 58 to 73. The peer session was adding tests during the audit; both pass.
- **Not implemented:** the items marked ❌ in §7.

---

## 10. Decisions needed and next steps

1. **Approve the protected hook patch (S-1 to S-5):** `proposed/agent-guard.diff` + `proposed/settings.diff`. After approval, re-run `node tests/run-all.js`; 15/15 is expected.
2. **Approval model (S-6, S-7):** choose one:
   - (a) the hook returns `permissionDecision: "ask"` for every detected Jira write, giving a native per-call prompt that shows the command (recommended: binds consent to the exact content and works without an active-agent flag); or
   - (b) the flag must contain a hash of the exact `tool_input` and is consumed on use.
     Either way, block Bash, PowerShell and Write from creating `.jira-approved` themselves.
3. **Chat and Docs precedence conflict (S-8):** project CLAUDE.md says all agents send Chat notifications; your global ⛔ floor requires showing the content and getting explicit approval. Tell me which wins, and whether Chat and Docs writes should get the same hook treatment.
4. **AC ID convention (H-2):** e.g. `AC-<story-id>.<N>` derived from `## Story: <ID>` + `### AC N`, defined once in `shared.md`.
5. **Regression handoff (H-12):** give scenario-runner a scope input (a TS-ID list from the latest traceability `[IA]` output) or change the two intents to have the user pick the rows.
6. **Orphaned workflow packages (D-1):** wire them into their agents' menus, or delete them.
7. **After the peer session finishes:** S-11 (redaction), H-15 (Releaser test metrics source), H-16 (retest re-validation).
8. Add `steps` entries for agents with external writes (O-4); optionally add CI that runs `node tests/run-all.js`.
