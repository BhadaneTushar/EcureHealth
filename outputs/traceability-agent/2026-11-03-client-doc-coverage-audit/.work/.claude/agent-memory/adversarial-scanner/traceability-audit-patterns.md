---
name: traceability-audit-patterns
description: Recurring defects in traceability-agent coverage audit deliverables (hand-written prose drifting from generated stats)
metadata:
  type: feedback
---

Hand-authored prose (README, 08, 09 main file) drifts from generated numbers (.work/requirements.consolidated.json stats, 09-coverage-summary.generated.md).

**Why:** the 2026-11-03 audit had orphans 2 vs 1, referenced 199 vs 194, Add 136 vs 140, Partial 876 vs 888, "25 new stories" vs 21 listed, "1,0xx-row" placeholder in README, 976 vs 912 conflict rows.

**How to apply:** always diff authored numbers against the stats object and the generated file first; grep README for "0xx"/"xx" placeholders; count NS-/NFR- headings in 08 against the stated totals; check cited EPIC ids against .work/stories-live.txt lines starting "[Pnn] EPIC-" (note references also contain EPIC ids, e.g. RPT-US-005). Scanner has no shell in some runs; fall back to Grep/Read.
