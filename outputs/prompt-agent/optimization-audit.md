# SDET Token & Execution Optimization — Phase 1 Audit

- **Date:** 2026-10-16
- **Branch:** `sdet-agents-dev` (repo state at audit: uncommitted `test-scenario-agent` changes + untracked `Figma-MCP-Team-Setup.md`, `automation/scripts/test-scenario/` — not touched)
- **Status:** Audit only. **No repository files have been changed.** Every diff below is a **PROPOSAL**.

---

## 1. Executive summary

- The fixed context floor is **~52.5k–57k tokens per model call** (measured from 4 session transcripts) before any agent instructions load. Most of it comes from the Claude Code harness, tool and MCP schemas, root `CLAUDE.md` and the command list.
- Cost is driven by **tool calls × context size**. In the largest past session, cache reads were 21.9M tokens against 0.44M cache writes. Cutting tool calls is worth about as much as cutting instruction size.
- Per-task instruction load (estimate) ranges from **~2.7k tokens** (project status) to **~35k tokens** (Playwright automation).
- Verified waste:
  1. The missing `scale-profiles.yaml` costs a failed read and a forced user question on every run.
  2. The automation agent's modes are defined 4 conflicting ways, and a stale 29 KB workflow loads on every run.
  3. The 50 KB automation knowledge file loads in full regardless of mode.
  4. Governance activation and teardown take ~7–8 separate tool calls.
  5. The command and skill wrappers have drifted apart, and no sync check exists.
- Recommended pilot: P0, P1, P2, P3, P4 and P6, on `test-case-agent`, `automation-agent` and the shared governance protocol. No safeguard is weakened.

---

## 2. Instruction-loading map

| Layer | Loaded when | Size | Est. tokens* |
|---|---|---|---|
| Harness system prompt + tool/MCP lists + root `CLAUDE.md` + skill list | Every call, every session | 52.5k–57k tokens (first call, measured) | measured |
| ↳ root `CLAUDE.md` | every call | 7,178 B | ~1.8k |
| ↳ command list (first line of 75 `.claude/commands/*.md`) | every call | ~8,132 B | ~2.0k |
| ↳ skills (`.claude/skills/*/SKILL.md`) | not listed; 74/75 set `disable-model-invocation: true` (the exception is `simple-bug-report-agent`) | — | — |
| `automation/CLAUDE.md` | on demand, when files under `automation/` are touched | 1,678 B | ~0.4k |
| `_sdet/CLAUDE.md` | on demand, when files under `_sdet/` are touched | 2,070 B | ~0.5k |
| `reinject-context.sh` output | after compaction only | ~1.1 KB | ~0.3k |
| `mcp-health-check.sh` output | session start | small | — |
| Agent wrapper → YAML, knowledge, `shared.md`, `project-context.md`, workflow, checklist, template | when a slash command runs; each file is a model Read (tool call) | see §3 | — |
| Governance memory `outputs/_system/memory/<id>.md` + `shared.md` | on agent activation | currently absent | 0 |
| `_sdet/config/scale-profiles.yaml` | named in 132 wrapper/agent files | **does not exist** | — |

\* Bytes ÷ 4. This is a labelled proxy, not a tokenizer count.

### Traced agents

**`/automation-agent` (Playwright).** The command loads, in order:
1. `_sdet/agents/automation-agent.yaml` (41,093 B; `instructions:` alone is 25,880 B)
2. `project-context.md` (5,099 B)
3. `_sdet/knowledge/automation-agent.md` (49,819 B)
4. `_sdet/knowledge/shared.md` (7,926 B)
5. `scale-profiles.yaml` (missing)
6. `_sdet/workflows/write-automation-tests/` (28,905 B)
7. `checklist.md` (included in the workflow total)

Then:
- `automation/CLAUDE.md` loads once automation files are read.
- The `automation-reviewer` subagent (sonnet) runs before the work is finished.
- CHECKPOINT 0 reads the `automation/` framework, plus the `Frontend/` source and live DOM.

**`/test-case-agent` (test design).** YAML (25,688 B), knowledge (613 B), `shared.md`, `project-context.md`, `scale-profiles.yaml` (missing), `generate-test-cases/` workflow (13,291 B) and `test-case-template.md` (2,404 B).

**Project status (`project-scanner` subagent, haiku).** `.claude/agents/project-scanner.md` (2,044 B) and `_sdet/tasks/project-state-scan.md` (3,467 B), then Glob/Read of `outputs/`. It already runs on a small model in a separate context, so it is efficient as is.

---

## 3. Per-task instruction load (baseline proxy)

| Task | Bytes | Est. tokens | Files read | Missing reads |
|---|---|---|---|---|
| 1 Project status | 10,610 | ~2.7k | 3 | 0 |
| 2 Test-case generation | 59,779 | ~15.0k | 10 | 3 |
| 3 Bug report (`bug-report-agent`) | 74,589 | ~18.6k | 10 | 3 |
| 3b Bug report (`simple-bug-report-agent`) | 40,548 | ~10.1k | 6 | 3 |
| 4 Playwright automation | 139,513 | ~34.9k | 10 | 3 |
| 5 Retest / defect verification | 53,507 | ~13.4k | 9 | 3 |

The 3 missing reads are `scale-profiles.yaml` plus the 2 governance memory files, which are expected to be absent on a first run. Full method: `baseline-vs-optimized.md`.

---

## 4. Duplication and conflict map

| Item | Where | Type | Impact |
|---|---|---|---|
| Automation modes | Command: A = Exploratory, B = Direct · Skill: A = Direct, B = Codegen · `workflow.yaml` + `instructions.md`: 2 modes A/B · YAML `menu:` + knowledge: 6 modes A–F | **Conflict** | Wrong-mode prompts, rework, a 29 KB stale workflow loaded every run |
| "Supersedes the older A/B/C above" | `knowledge/automation-agent.md` line 364 | Stale text still loaded | Tokens + ambiguity |
| Command vs skill wrappers | 75 + 75 files with the same names | Duplicate, drifted | Maintenance cost; unclear which one runs on a name clash |
| Git rules | root `CLAUDE.md`, `shared.md`, `reinject-context.sh`, `block-main-push.sh` | Intentional redundancy | **Keep** — this is defence in depth |
| Protected files | root `CLAUDE.md`, `shared.md`, reinject hook, `protect-files.sh` | Intentional redundancy | **Keep** |
| Governance lines in critical_actions | 74 YAMLs (~600 B each, only one loaded per task) | Boilerplate | Negligible per task; leave alone |
| `bug-report-agent` vs `simple-bug-report-agent` | 119 shared lines | By design (two separate agents) | None |
| Agent ↔ workflow ↔ knowledge exact-line overlap | measured 0–8 shared lines per pair | Low | Duplication is paraphrased, not copied |
| Agent-name taxonomy list | root `CLAUDE.md` and `agent-manifest.yaml` | Duplicate | ~400 tokens on every call |
| Client-specific "HopeNotes" content | 4 knowledge/agent files (15 mentions in automation knowledge) | Breaks the `_sdet/CLAUDE.md` project-agnostic rule | Flagged only — needs a user decision |
| `handoff.suggest` in `workflow.yaml` | `write-automation-tests` | Mild conflict with "no inter-agent handoffs" | Flagged only |

---

## 5. Safeguard inventory (all preserved by this plan)

| Safeguard | Enforced by |
|---|---|
| `main` frozen; push only to `sdet-agents-dev` on explicit request | `block-main-push.sh` hook, root `CLAUDE.md`, `shared.md` |
| Protected files (`playwright.config.js`, `automation/package.json`, `automation/explorer/`, `qa-retest-config.json`, `.env`) | `protect-files.sh` hook + instructions |
| Jira writes need `.jira-approved` (expires after 60 min) | `agent-guard.js` hook |
| Write boundaries (`writes_to`) | `agent-guard.js` via `governance.json` |
| Tool-call caps: warn at 150, hard stop at 250 | `agent-guard.js` |
| Per-run caps: 5 Playwright runs, 10 Jira calls, 2 retries | `shared.md` (instruction-only) |
| Activation, decision gate, run_end cleanup | `shared.md` + `critical_actions` in every YAML |
| Run logging | `run-logger.js` hook |
| Synthetic data / PHI / healthcare rules | agent YAMLs (`healthcare_specialization`) |
| Source + live-DOM inspection, POM, API-plus-UI verification | automation YAML `critical_actions` |
| Code review | `automation-reviewer` subagent (sonnet) |

**Existing tests:** `tests/governance/test-agent-guard.sh` (11 cases) and `test-run-logger.sh` (4 cases). **There is no manifest/wrapper sync test.**

---

## 6. Ranked findings and proposals

| # | Proposal | Expected savings | Effort | Risk | Confidence |
|---|---|---|---|---|---|
| **P0** | Add read-only `tests/manifest-sync.sh` (manifest ↔ YAML ↔ knowledge ↔ command ↔ skill; referenced paths exist) | Prevents regressions from every later change | S | None | High |
| **P1** | Create `_sdet/config/scale-profiles.yaml` (quick/standard/enterprise from the existing workflow `scale` inputs, `default: standard`) | 1 failed read + 1 user round trip per run | S | Low | High |
| **P2** | Align automation command and skill with YAML modes A–F; load `write-automation-tests/` only for Mode B `[WA]`; relabel the workflow's modes | ~29 KB (~7k tokens) per non-B run; removes the conflict | M | Medium | High |
| **P3** | Move BasePage implementations (7.2 KB), Smart-Fill (Mode D/E) and story-driven source tables (Mode B) into `_sdet/knowledge/automation-agent/*.md`, each with an explicit "read before X" trigger | ~15–20 KB (~4–5k tokens) per run where they aren't needed | M | Medium | Medium |
| **P4** | `shared.md`: do activation steps 1, 2 and 4 in one Bash call, and the same for run end. Steps and decision gates unchanged. | ~4–6 tool calls per run ≈ 300–500k cache-read tokens (estimate) | S | Low | Medium |
| P5 | Merge the duplicate command/skill wrappers | Upkeep and drift | M | Medium–high | Low — **deferred** |
| P6 | Replace the agent-name taxonomy list in root `CLAUDE.md` with a manifest pointer | ~400 tokens per call, every session | S | Low | High |
| — | Compress the YAML `instructions:` blocks (25–32 KB) | Large | L | High | **Not recommended** until a task-replay eval exists |
| — | Model selection | — | — | — | Already sensible: `project-scanner` = haiku; reviewers = sonnet (keep — quality-critical) |

### Risks
- **P2/P3:** a file loaded conditionally may not get loaded when it is needed. Mitigation: explicit trigger lines, and P0 checks that every referenced path exists.
- **P4:** batching changes no semantics. The decision events stay one per step.
- **P5:** Claude Code's behaviour when a skill and a command share a name has to be confirmed before merging them.

---

## 7. Proposed diffs (NOT APPLIED)

**P2 — `.claude/commands/automation-agent.md` and `.claude/skills/automation-agent/SKILL.md`**
```diff
-Use the workflow at _sdet/workflows/write-automation-tests/ for guided execution.
-After completing, run the checklist at _sdet/workflows/write-automation-tests/checklist.md as a quality gate.
-Automator writes Playwright E2E tests ... Mode A: Exploratory ... / Mode B: Direct ...   (skill: A Direct / B Codegen)
+For Mode B ([WA]) only, use the workflow at _sdet/workflows/write-automation-tests/.
+After completing (any mode), run _sdet/workflows/write-automation-tests/checklist.md as the quality gate.
+Modes A–F are defined in the agent YAML `menu:`; present that menu.
```

**P4 — `_sdet/knowledge/shared.md` › Governance Protocol › On activation / On run end**
```diff
+Run steps 1, 2 and 4 in ONE Bash call (mkdir + flag + counter reset + cat memory files + append run_start).
+Run end: append run_end and delete the flags in ONE Bash call. Steps and decision gates are unchanged.
```

**P3 — `_sdet/knowledge/automation-agent.md` (move, do not delete)**
```diff
-### Canonical BasePage implementations ... (128 lines of code)
+### Canonical BasePage implementations
+→ BEFORE creating or extending automation/pages/BasePage.js, read _sdet/knowledge/automation-agent/basepage-reference.md
```

**P1 — new `_sdet/config/scale-profiles.yaml`**
```yaml
default: standard
profiles:
  quick:      { description: "3-5 tests / smoke depth" }
  standard:   { description: "8-12 tests / normal depth" }
  enterprise: { description: "full coverage" }
```

**P6 — root `CLAUDE.md`**
```diff
-  - 📋 **Requirements Engineering** (13) — Recorder, Narrator, ... (6 category lines)
+  - 6 categories: Requirements (13), Test Design (15), Automation (17), Reporting (9), Quality & Compliance (12), DevOps (8) — names in agent-manifest.yaml
```

---

## 8. Implementation plan (Phase 5)

1. Confirm the branch: `sdet-agents-dev` or a dedicated branch made from it. Leave the existing uncommitted work untouched.
2. P0: add the sync test and record its baseline result.
3. Capture baseline telemetry: run pilot tasks 2 and 4 in fresh sessions with fixed inputs and extract usage from the transcripts.
4. Apply P1 → P4 → P2 → P3 → P6 one at a time. Inspect each diff, then re-run the governance tests and P0.
5. Re-run the same pilot tasks and compare (`baseline-vs-optimized.md`).
6. Revert anything that fails validation or shows no measurable saving. Do not push.
