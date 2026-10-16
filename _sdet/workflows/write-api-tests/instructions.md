# Write API Tests — Orchestration Instructions

**Workflow:** write-api-tests
**Agent:** Requester (API Test Agent)
**Purpose:** Create Playwright API tests from Swagger/OpenAPI, Postman collections, backend source code, or manual endpoint descriptions.

> **Single source for the procedure:** `_sdet/agents/api-test-agent.yaml` → `instructions.step_0` … `step_5`.
> This file adds only what the YAML does not hold: checkpoint orchestration, the scale choice, and scale-aware depth.
> Do not restate YAML steps here — edit the YAML instead.

---

## Checkpoint map

| Checkpoint | Execute (YAML key) | Orchestration added here |
|---|---|---|
| 0 — Framework | `step_0_read_framework` (+ `framework_structure` for where to write / what not to touch) | — |
| 1 — Spec & scale | `step_1_obtain_spec` (1a ask source · 1a-reuse existing inventory · 1b parse) | **1c Choose scale** (below) |
| 2 — Endpoint analysis | `step_2_analyze` | Scale-aware breadth (below) |
| 3 — API helpers | `step_3_helpers` | — |
| 4 — Test specs | `step_4_tests` (exhaustive matrix + coverage gate + rules) | Scale-aware depth (below) |
| 5 — Run & report | `step_5_report` (report template + best-practice verification) | Gate rule (below) |

Announce each checkpoint exactly as the YAML step says (`CHECKPOINT [n] COMPLETE`), using the session-memory summary box from the YAML `session_memory`.

---

## 1c. Choose scale depth (after YAML step 1b)

Ask: Quick (3-5 endpoints), Standard (8-15 endpoints), or Enterprise (full coverage)? Skip the question if the `scale` input was given.

Extend the CHECKPOINT 1 announcement: **CHECKPOINT 1 COMPLETE** — N endpoints discovered from [source], [scale] depth selected.

## Scale-aware breadth (YAML step 2)

- **quick:** Focus on top 3-5 critical endpoints, skip query/filter endpoints
- **standard:** Cover all resources, include pagination and filtering
- **enterprise:** Cover every endpoint including edge cases, rate limiting, and concurrent access

## Scale-aware depth (YAML step 4)

Scale limits **how many endpoints** and **which optional categories** are written. It never waives the YAML coverage gate (positive AND negative AND auth AND applicable compliance per covered endpoint).

- **quick:** Categories 1, 3 (at least one test per failure class identifiable from the schema), 5, 6 for the selected endpoints; skip 8 (query/filter) and 9 (edge cases)
- **standard:** Categories 1-7 for every resource; category 8 where the endpoint supports query/filter; skip deep edge cases
- **enterprise:** All 9 categories for every resource, including security payloads and concurrent-update tests

Record skipped categories in the report's Coverage Gaps section.

---

**Gate Rule:** All checkpoint items in `checklist.md` must be verified before API tests are considered complete. Document any known limitations or untestable endpoints.
