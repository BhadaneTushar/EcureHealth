# Regression Results

- **Branch:** `sdet-agents-dev-token-opt` (local, made from `sdet-agents-dev`; committed, **not pushed**)
- **Excluded from the commit:** pre-existing uncommitted work (`test-scenario-agent` files, `Figma-MCP-Team-Setup.md`, `automation/scripts/test-scenario/`, the `ECC` submodule) and the `outputs/prompt-agent/` reports. Only `.gitkeep` files under `outputs/` are tracked by convention.

---

## Changes applied (2026-10-16)

| ID | Change | Files |
|---|---|---|
| P0 | Read-only consistency check (manifest ↔ YAML ↔ knowledge ↔ command ↔ skill; wrapper `_sdet/` paths exist) + rule to run it | `tests/manifest/check-manifest-sync.js` (new), `_sdet/CLAUDE.md` |
| P1 | Missing scale-profile file, `default: ask` (keeps current ask behavior) | `_sdet/config/scale-profiles.yaml` (new) |
| P2 | One mode definition (A–F, YAML menu): automation command + skill rewritten (identical bodies); workflow loaded only for Mode B `[WA]`; workflow / checklist / `workflow.yaml` relabelled (legacy codegen → "superseded by Mode F, reference only"); scale = standard everywhere, matching the YAML | `.claude/commands/automation-agent.md`, `.claude/skills/automation-agent/SKILL.md`, `_sdet/workflows/write-automation-tests/{workflow.yaml,instructions.md,checklist.md}` |
| P3 | 4 mode- or component-specific blocks moved **verbatim** out of `automation-agent.md` into on-demand files, with trigger pointers; YAML gains `context.loads_on_demand` and direct pointers; stale "Mode A/C" labels in the knowledge file aligned | `_sdet/knowledge/automation-agent.md`, `_sdet/knowledge/automation-agent/{basepage-implementations,mode-b-source-analysis,smart-fill,datepicker-climb}.md` (new), `_sdet/agents/automation-agent.yaml` |
| P4 | Governance activation steps 1+2+4 in one Bash call; run end in one call; decision events unchanged (one per step, never skipped) | `_sdet/knowledge/shared.md` |
| P6 | Agent-name taxonomy in root `CLAUDE.md` → category counts + manifest lookup | `CLAUDE.md` |
| Count | `total_agents` 74 → 75 (Runner was added in `e109fef` without a count bump); Quality & Compliance 12 → 13; YAML 74 → 75; knowledge MD 75 → 76 | `_sdet/agents/agent-manifest.yaml`, `CLAUDE.md`, `_sdet/CLAUDE.md` |
| P5 | **Not applied (deferred):** merging the duplicate command/skill wrappers — Claude Code's behavior on a name clash is unverified | — |

**Changed from the plan.**
- P1 uses `default: ask`, not `standard`. The test-case and other workflows ask for the depth level, and defaulting would silently remove that question.
- For the automation agent, the YAML (source of truth) already says "scale is always standard — do not ask". The wrapper and workflow were aligned to it.

---

## Test results

| Check | Before | After |
|---|---|---|
| `bash tests/governance/test-agent-guard.sh` | 11/11 | 11/11 |
| `bash tests/governance/test-run-logger.sh` | 4/4 | 4/4 |
| `node tests/manifest/check-manifest-sync.js` | 3 pass / 2 FAIL (missing scale-profiles; total_agents 74 ≠ 75) | 4 pass / 0 FAIL |
| YAML parse (pyyaml): automation-agent, workflow.yaml, agent-manifest, scale-profiles | — | 4/4 ok |
| `writes_to` of automation-agent unchanged vs HEAD | — | yes (governance.yaml / governance.json untouched) |
| Verbatim move: non-blank original knowledge lines lost | — | 0 |
| All `_sdet/` paths referenced in the edited files exist | — | yes |
| Cold-read loading check (fresh read-only subagent, wrapper → YAML → knowledge only) | — | pass — see below |

### Cold-read loading check (subagent, read-only)

| Scenario | Extra files reached | Trigger |
|---|---|---|
| Mode B + DatePicker + BasePage needs new methods | `mode-b-source-analysis.md`, `basepage-implementations.md`, `datepicker-climb.md`, workflow `instructions.md` + `workflow.yaml` | knowledge pointers + wrapper line 7 + YAML |
| Mode F, no DatePicker, BasePage complete | none (base set only) | — |
| Mode D | `smart-fill.md` (+ `basepage-implementations.md` if `smartFillForm` must be added) | knowledge + YAML |
| Mode A | none (base set only) | — |

**Mandatory rules still always-loaded:**
- Source Code Inspector Protocol
- `captureDOM` live-DOM verification
- Data Verification Assertion Protocol
- FS-1..FS-6
- no `waitForTimeout`
- no hardcoded credentials
- governance activation, gate and close

All of these live in the YAML and/or the core knowledge file. Only reference material became conditional.

The check found leftover legacy mode labels in `workflow.yaml` (4 input descriptions), `instructions.md` (3 lines) and the knowledge file (2 headings). **All fixed and re-validated.**

**Not run:** the `automation-reviewer` subagent. No Playwright test or page-object code changed; only instruction and knowledge files did.

---

## Unresolved risks / remaining findings (not changed — owner decision)

1. **Pre-existing contradictions in the automation agent, unrelated to tokens:**
   - Locator priority: knowledge §Page Object Rules says `data-testid > getByRole`, but YAML persona line ~39 puts `getByRole` first. Root `CLAUDE.md` and `shared.md` say `data-testid` first.
   - Auth setup location: knowledge says both `fixtures/auth.setup.js` and `tests/setup/auth.setup.js`.
   - Spec location: YAML says `tests/<module>/<feature>.spec.js`, while the knowledge file says `tests/e2e/feature-name.spec.js`.
2. **P6:** persona names are no longer in the always-loaded context. Mapping a persona name to an agent now needs a manifest lookup; slash commands are unaffected.
3. **P3:** conditional files depend on the model following the trigger pointers. The cold-read check confirms the pointers are reachable and unambiguous, but this is not a live-run test.
4. **P4:** relies on the model following the batching instruction. If it does not, behavior equals the baseline (no regression, no saving).
5. **Telemetry:** no task replay yet. All savings are static or proxy measurements (see `baseline-vs-optimized.md` §6).
6. **Client-specific "HopeNotes" content** in `_sdet/knowledge` breaks the project-agnostic rule. Flagged only.
