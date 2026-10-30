# Baseline vs Optimized

- **Date:** 2026-10-16
- **Status:** Baseline recorded. Optimizations P0–P4 + P6 applied on `sdet-agents-dev-token-opt` (see §5a). Telemetry replay still pending (§6).

---

## 1. Methods

| Metric source | Method | Label |
|---|---|---|
| Per-call context floor | Claude Code session transcripts (`~/.claude/projects/<project>/*.jsonl`): de-duplicate assistant messages by `message.id`, then sum `input_tokens + cache_read_input_tokens + cache_creation_input_tokens` | **Measured** |
| Session token totals | Same transcripts, summed `usage` fields | **Measured** (rows were not de-duplicated, so totals may double-count streamed messages) |
| Instruction load per task | Byte count of every file a wrapper tells the model to load, ÷ 4 | **Estimate** (proxy, not a tokenizer count) |
| Files read per task | Count of files named in the wrapper and workflow | **Static count** |
| Regression | `bash tests/governance/test-agent-guard.sh`, `bash tests/governance/test-run-logger.sh` | **Measured** |

**Limitation:** none of the 4 past sessions ran the five baseline tasks (0 of 5 matched). Per-task model calls, tool calls, output tokens, runtime and completion rate are therefore **N/A** until the tasks are replayed with fixed inputs.

---

## 2. Measured: fixed per-call context floor (n = 4 sessions)

| Session | Unique model calls | First-call context (tokens) | Max context (tokens) |
|---|---|---|---|
| 28d8514e | 75 | 52,734 | 211,554 |
| 49db3d01 | 6 | 52,540 | 55,078 |
| 9cb2344e | 3 | 56,918 | 61,620 |
| 05024e3d (this audit) | 10 at measurement time | 55,598 | 84,271 |

**Cost profile (session 28d8514e):** 21.88M cache-read tokens vs 0.44M cache-creation tokens. Cost is dominated by re-reading the context on every call, so cutting tool calls has a compounding effect.

---

## 3. Baseline per task

Instruction tokens are an estimate (bytes ÷ 4).

| Task | Instruction bytes | Est. instruction tokens | Files read | Missing-file reads | Tool calls | Output tokens | Runtime | Completion |
|---|---|---|---|---|---|---|---|---|
| 1 Project status | 10,610 | ~2.7k | 3 | 0 | N/A | N/A | N/A | N/A |
| 2 Test-case generation | 59,779 | ~15.0k | 10 | 3 | N/A | N/A | N/A | N/A |
| 3 Bug report (full / simple) | 74,589 / 40,548 | ~18.6k / ~10.1k | 10 / 6 | 3 / 3 | N/A | N/A | N/A | N/A |
| 4 Playwright automation | 139,513 | ~34.9k | 10 | 3 | N/A | N/A | N/A | N/A |
| 5 Retest | 53,507 | ~13.4k | 9 | 3 | N/A | N/A | N/A | N/A |

**Known fixed overheads per agent run:**
- Governance activation and teardown: ~7–8 tool calls. This is a static count from the `shared.md` protocol.
- `scale-profiles.yaml`: 1 failed read, followed by a forced user question, because `sdet-config.yaml` has no scale default.

---

## 4. Regression baseline

| Suite | Result |
|---|---|
| `tests/governance/test-agent-guard.sh` | 11 / 11 pass |
| `tests/governance/test-run-logger.sh` | 4 / 4 pass |
| Manifest / wrapper sync | **No test exists** (proposal P0) |

---

## 5a. After optimization: instruction load, same proxy method (bytes ÷ 4)

Both sides were measured with the same file set: wrapper + YAML + knowledge + `shared.md` + `project-context.md` + `governance.yaml` + the files that load for the task. The baseline uses the `HEAD` (pre-change) versions. Sample: static measurement, so n = 1 per scenario.

| Task / mode | Baseline | Optimized | Difference |
|---|---|---|---|
| Automation — Mode A / C / E / F | 139,020 B (~34.8k tok) | 102,288 B (~25.6k tok) | **−26%** (~−9.2k tok) |
| Automation — Mode D | 139,020 B | 103,913 B (~26.0k tok) | **−25%** |
| Automation — Mode B, minimum (workflow + source-analysis ref) | 139,020 B | 129,763 B (~32.4k tok) | −7% |
| Automation — Mode B, maximum (+ BasePage + DatePicker refs) | 139,020 B | 142,279 B (~35.6k tok) | **+2%** (pointers + headers) |
| Test-case generation | 59,325 B (~14.8k tok) | 61,025 B (~15.3k tok) | **+3%** (new 837 B scale file + 560 B batching note in `shared.md`) |
| Root `CLAUDE.md` (every call, every session) | 7,064 B | 6,450 B | −8.7% (~−150 tok per call) |

**Tool calls (static count from the protocol text, not telemetry):**
- Governance activation + run end: ~7–8 calls → ~2 calls per run (P4).
- Failed read of `scale-profiles.yaml`: 1 → 0 per run (P1).
- Automation: the scale-profile read is no longer needed at all (the YAML fixes scale at standard).

**Interpretation.**
- The byte growth for test-case and Mode B-max (~+1.3–1.7 KB ≈ +350–425 tokens, read once) is expected to be outweighed by the 5–6 fewer tool calls per run. Each call re-reads ≥ 55k tokens of context (measured floor).
- **This is an estimate until the replay in §6 is done.**

## 5. Comparison table

| Metric | Baseline | Optimized | Difference |
|---|---|---|---|
| Instruction tokens per task (estimate) | Automation 34.8k; test-case 14.8k | Automation 25.6k (A/C/E/F) – 35.6k (B-max); test-case 15.3k | −26% … +2%; +3% |
| Files read per task | Automation 10 (incl. 1 missing); test-case 10 (incl. 1 missing) | Automation 8 (A/C/E/F) – 13 (B-max); test-case 11 (0 missing) | 0 failed reads |
| Tool calls per task | N/A (not yet replayed); governance overhead ~7–8 (static) | Governance overhead ~2 (static) | ~−5 to −6 (static) |
| Output tokens per task | N/A | N/A | N/A — needs replay |
| Runtime per task | N/A | N/A | N/A — needs replay |
| Task completion rate | N/A | N/A | N/A — needs replay |
| QA validation pass rate | Governance 15/15; sync check 3/5 | Governance 15/15; sync check 4/4 | +2 fixed, 0 regressions |
| Retries/rework per task | Automation: mode conflict across 4 files; scale ask/no-ask conflict | Single A–F definition; scale = standard everywhere | Conflicts removed |

Percentage savings will be reported only once both sides are measured the same way.

---

## 6. Planned replay to fill the N/A rows

1. Fresh session for each task, with identical inputs.
2. Bug reporting runs draft-only (no Jira write).
3. Automation and retest runs need user confirmation of the target environment.
4. Extract usage with the de-duplication method in §1.
5. Pilot sample: tasks 2 and 4, each run once before and once after (n = 1 each). This is a small sample; the results will be reported as indicative, not statistically significant.
