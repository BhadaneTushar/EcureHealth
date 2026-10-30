# Analyze Repository — Orchestration Instructions

## Agent: Scanner (Repo Analysis Agent)

**Workflow:** analyze-repo
**Purpose:** Produce evidence-backed testing intelligence (Markdown only) from the frontend and/or backend repositories.

> **Single source for the procedure:** `_sdet/agents/repo-analysis-agent.yaml` → `critical_actions` and `instructions.*`.
> This file maps the 6 workflow steps to YAML keys and adds only orchestration (scope routing, webhook, iteration).
> Do not restate YAML rules here — edit the YAML instead. The locator order lives ONLY in the YAML `LOCATOR PRIORITY`
> rule: `data-testid` > role > text > CSS (last resort), the same order as `automation/CLAUDE.md` and `_sdet/knowledge/shared.md`.

**IMPORTANT**: Scanner produces structured Markdown documents ONLY. It never generates, modifies or executes test scripts and
never modifies application source — downstream agents (Strategist, Scriptor, Automator, Requester) consume its outputs.

---

## Step map

| Step | Execute (YAML key) | Checkpoint | Orchestration added here |
|---|---|---|---|
| 1 — Confirm scope & paths | `step_0_obtain_repo` | 0 | Wait for explicit user confirmation; re-run routing (below) |
| 2 — Detect stack | `step_1_framework_detection` | 1 | — |
| 3 — Scan | `output_standard`, then `task_1` … `task_6` per scope (below) | T1–T6 | Focus area first, then the rest |
| 4 — Assess testability | `task_7_testability` | T7 | — |
| 5 — Gate, summarize, recommend | `quality_gate`, then `final_summary` | QG, FINAL | User checkpoint (below) |
| 6 — Iterate | `change_impact` | CI | Feedback loop (below) |

Announce each checkpoint as the YAML step says (`CHECKPOINT [x] COMPLETE`) with item counts, using the `session_memory` summary box.

---

## Scope routing (Step 3)

| Task | FE | BE | FS | Output |
|---|---|---|---|---|
| `task_1_detect_pages` | ✓ | — | ✓ | `pages.md` |
| `task_2_extract_locators` | ✓ | — | ✓ | `playwright-locators.md` |
| `task_3_identify_components` | ✓ | — | ✓ | `ui-components.md` |
| `task_4_extract_endpoints` | — | ✓ | ✓ | `api-endpoints.md` |
| `task_5_map_ui_api` | — | — | ✓ | `ui-api-mapping.md` |
| `task_6_identify_flows` | ✓ | ✓ | ✓ | `user-flows.md` |

All outputs go to `outputs/repo-analysis-agent/`. Skip out-of-scope tasks entirely — do not create empty documents for them.
If a focus area was confirmed, analyze it in depth first, then summarize the rest and list what was summarized under Limitations.

---

## Re-run routing (Step 1 → Step 6)

If `outputs/repo-analysis-agent/` already holds documents, Step 1 asks: **targeted re-scan** → run Step 2, then `change_impact`
(it decides which Step 3 tasks to re-run), then Steps 4–5 · **full re-scan** → Steps 2–5 for the whole scope, keeping finding IDs.

---

## User checkpoint (Step 5)

No Google Chat message is sent (`_sdet/knowledge/shared.md` → "Google Chat"). Ask the user in the terminal: review and give feedback · deep-dive into a module · hand off. Never start the next agent yourself.

---

## Feedback loop (Step 6)

If the user gives feedback or asks for another scan:
1. Run `change_impact` for the affected areas (source changes) or re-scan the areas named in the feedback.
2. Regenerate only the impacted documents; leave the others untouched.
3. Re-run `quality_gate` on the regenerated documents.
4. Present the change summary (added / changed / removed findings and inventory items).
