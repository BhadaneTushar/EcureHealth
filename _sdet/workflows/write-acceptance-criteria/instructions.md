# Write Acceptance Criteria — Orchestration Instructions

**Workflow:** write-acceptance-criteria
**Agent:** Definer (Acceptance Criteria Agent)
**Purpose:** Analyze user stories, identify the impacted feature, workflow and confirmed business rules, and write evidence-backed, testable acceptance criteria — published after approval to Jira, the User Stories Sheet, both, or local Markdown only.

> **Single source for the procedure:** `_sdet/agents/acceptance-criteria-agent.yaml` → `instructions.step_1` … `step_11`, `iteration`, `quality_checklist`.
> This file adds only what the YAML does not hold: checkpoint orchestration and the destination routing table.
> Do not restate YAML steps here — edit the YAML instead.

---

## Checkpoint map

| Checkpoint | Execute (YAML key) | Orchestration added here |
|---|---|---|
| 1 — Inputs | `step_1_collect_inputs` | Ask only for missing inputs; destination question if not given |
| 2 — Context | `step_2_validate_context` | Run mode: create / revise / append |
| 3 — Research | `step_3_research` | Show the research summary before analysis |
| 4 — Impact | `step_4_impact_analysis` | — |
| 5 — Existing AC | `step_5_review_existing_ac` | Skip when the story has no existing AC |
| 6 — Summary | `step_6_draft_story_summary` | — |
| 7 — Draft AC | `step_7_draft_acceptance_criteria` | — |
| 8 — Approval | `step_8_present_for_approval` | **Gate** (below) |
| 9 — Publish | `step_9_publish` | Destination routing (below) |
| 10 — Local artifact | `step_10_save_local_output` | Always runs |
| 11 — Verify & report | `step_11_verify_and_report` | — |

Batch runs follow the user's choice: **one-by-one** (checkpoints 3-9 per story, waiting for feedback after each) or **all at once** (one approval table, per-story approval unless the whole batch is explicitly approved). More stories later → YAML `iteration`.

---

## Destination routing (checkpoint 9)

| Destination | Jira (9a) | Sheet (9b) | Local artifact (10) | Report |
|---|---|---|---|---|
| `jira` | MCP → REST API → local fallback | Not selected | Saved | Jira status |
| `sheet` | Not selected | In-place cell update + read-back | Saved | Sheet status |
| `both` | MCP → REST API → local fallback | In-place cell update + read-back | Saved (holds any pending content) | Each destination separately |
| `local` | Not selected | Not selected | Saved | Local only |

Never write to an unselected destination. A destination change at the gate re-opens checkpoint 8.

---

**Gate Rule:** No Jira or sheet change before the user explicitly approves the exact content and destination at checkpoint 8. All items in `checklist.md` must be verified before the run is reported complete; report failed, partial or unverified outcomes as they are.
