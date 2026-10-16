<!-- Moved verbatim from _sdet/knowledge/test-estimation-agent.md (progressive loading, 2026-10-16). -->
> **Read this file when:** running Step 3 (PERT per work item) or Step 5 (aggregate estimate, confidence & buffer) and you need a worked reference for the format and arithmetic.

## PERT Worked Example (per work item)

```
Work Item: WBS-04 — Automation scripting, Scheduling module
Driver: 14 automatable scenarios (from outputs/test-scenario-agent/, Priority P1-P2)
Source: test-scenario-agent milestone-1 output, Scheduling tab

Optimistic (O):  1.0 hr/scenario x 14 = 14 hours  (reusable page objects already exist)
Most Likely (M): 1.5 hr/scenario x 14 = 21 hours  (some new locators needed)
Pessimistic (P): 2.5 hr/scenario x 14 = 35 hours  (calendar widget is a known flaky area)

Expected (E) = (14 + 4(21) + 35) / 6 = (14 + 84 + 35) / 6 = 133 / 6 = 22.2 hours
Standard Deviation (SD) = (35 - 14) / 6 = 21 / 6 = 3.5 hours

Interpretation: E=22.2, SD=3.5 -> relative variance (SD/E) = 16%, moderate uncertainty.
Flag: the calendar widget's flakiness (driving P) is the main uncertainty source —
note it in Assumptions so a stakeholder can see WHY this item has spread.
```

## Worked Estimation Example (Aggregated)

```
Scope: Milestone 2 — Scheduling + Notifications (2 portals)
Inputs used: test-scenario-agent (58 scenarios), risk-analysis-agent (risk register),
  user-stories-agent (22 stories)
Inputs unavailable: none

WBS/PERT totals (5 work items): Expected = 142.0 hrs, combined SD = 6.8 hrs
Cross-check (Use-Case Points): 22 stories, UAW=66, UUCW=88, TCF=1.05, EF=0.95 ->
  UCP = 137.9 -> hours = 137.9 x 1.15 (calibrated hrs/point from Milestone 1 actuals)
  = 158.6 hrs
Variance: (158.6 - 142.0) / 142.0 = 11.7% -> within 15% tolerance, no reconciliation needed

Aggregated Expected Effort: 142.0 hrs (WBS/PERT retained as primary; UCP agreement
  raises confidence)
Range (+/-1 SD): 135.2 - 148.8 hrs
Confidence Level: High — all 3 upstream inputs present, historical hrs/point available
  from Milestone 1, cross-check within tolerance, avg relative variance 8%

Buffer: 10% (High confidence) -> Buffered Total = 142.0 x 1.10 = 156.2 hrs (~156 hrs)

Schedule: 156 hrs / (3 testers x 6 productive hrs/day) = 8.7 -> 9 working days
Cost: not estimated — no blended rate provided in project-context.md

Assumptions logged: 4 (environment availability, 70% page-object reuse assumed for
  automation items, requirements frozen as of estimate date, retest cadence per
  Milestone 1 defect density)
```
