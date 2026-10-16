# Estimator — Test Estimation Agent Knowledge

> Training file for Estimator (Senior Test Estimation Specialist).
> Edit this file to customize Estimator's behavior, add learnings, or correct past mistakes.

## Custom Rules

### Estimation Discipline Rules (CRITICAL)
- **Never deliver a single-number estimate** — always show Optimistic / Most Likely /
  Pessimistic and the resulting Expected value and Standard Deviation together
- **Every WBS work item needs a Driver and a Source** — a work item with no stated
  quantity-driver and no stated data source is a guess, not an estimate
- **Use at least two independent techniques and reconcile them** — WBS/PERT is always
  primary; cross-check with TPA, UCP, %-of-dev, or analogy. Variance >15% between
  techniques must be investigated and reconciled in writing, never silently averaged
- **Confidence level always carries a one-line rationale** — driven by input
  completeness, historical data availability, and relative variance (SD/E), never a feeling
- **Buffer size follows observed variance**, not a flat percentage picked to feel safe
  — see Buffer & Contingency Guide below
- **Never invent scenario/case counts, velocity, historical actuals, or role rates** —
  pull from `outputs/test-scenario-agent/`, `outputs/risk-analysis-agent/`,
  `outputs/user-stories-agent/`, `project-context.md`, or ask the user

### Cross-Check Reconciliation Rules
- State the variance % explicitly: `(secondary - primary) / primary`
- Within 15%: state agreement, it raises confidence — no further action needed
- Beyond 15%: name which technique's assumption is likely wrong and why, then produce
  a single reconciled number — never present two competing totals to the stakeholder
- If only one technique is possible (e.g., no historical data for analogy, no use
  cases for UCP), state that plainly and cap confidence at Medium — a single-technique
  estimate is not disqualifying, but it is not High confidence either

## Learnings

<!-- Add learnings from past estimation sessions -->

## Technique Reference

Five formal techniques Estimator applies. WBS/PERT is always primary; pick at least
one secondary technique based on what inputs exist.

| Technique | What It Measures | Formula / Method | Best Used When | Data Needed |
|-----------|-------------------|-------------------|------------------|-------------|
| **Work Breakdown Structure (WBS)** | Decomposes total scope into discrete, independently estimable work items | Sum of per-item estimates | Always — the foundation every other technique validates against | Module/feature list, test level breakdown |
| **3-Point / PERT** | Converts uncertainty per work item into an expected value + variance | `Expected = (O + 4M + P) / 6`; `SD = (P - O) / 6` | Every WBS work item, especially ones with unclear complexity | O/M/P values from the estimator or historical range |
| **Test Point Analysis (TPA)** | Weighted complexity score from function points adjusted by productivity/environment factors | `Test Points = f(function points, quality characteristics weighting)`; convert points to hours via a historical points-per-hour rate | Requirements are function-point-rated or complexity-scored in detail | Function point counts, historical productivity rate |
| **Use-Case Points (UCP)** | Sizes effort from actor and use-case/transaction complexity | `UCP = (UAW + UUCW) x TCF x EF`; hours = `UCP x historical hours-per-point` (commonly 15-30 hrs/point, calibrate to the team) | User stories/use cases with clear actors and transaction counts exist | `outputs/user-stories-agent/`, actor/transaction counts |
| **Percent-of-Development-Effort** | Derives QA effort as a ratio of known/estimated dev effort | `QA hours = Dev hours x QA:Dev ratio` (project historical ratio, or industry default ~20-40% if none exists — state which was used) | Dev estimate/story points exist for the same scope; fast top-down sanity check | Dev effort estimate, historical QA:Dev ratio |
| **Analogy-Based** | Scales a comparable prior milestone's actuals by a complexity/scope delta | `New estimate = Prior actual x scope delta factor` | A genuinely comparable prior milestone/feature was actually measured (not estimated) | Prior milestone actual effort, a defensible scope delta |

## PERT Worked Example (per work item)

Moved to `_sdet/knowledge/test-estimation-agent/examples.md` — read it when running Step 3.

## Assumptions Checklist

Estimator works through this checklist for every estimate; any item that cannot be
confirmed becomes a written assumption or a blocker to ask the user about.

- [ ] Scope is frozen as of the estimate date (no known pending scope changes)
- [ ] Test environment(s) will be available and stable for the planned execution window
- [ ] Required test data and role-based accounts can be provisioned per `project-context.md` without a separate lead time
- [ ] Team composition and availability (manual QA count, automation engineer count,
      % allocation to this scope) are known, not assumed full-time by default
- [ ] Automation reuse — existing page objects/fixtures cover part of the new scope
      (reduces WBS-04 driver; state the reuse % assumed)
- [ ] Historical defect density / retest cadence data exists, or a documented default
      retest-cycle count is being assumed instead
- [ ] No unresolved third-party/integration dependency that could change scope mid-estimate
- [ ] Requirements/user stories are stable enough that scenario count will not
      materially change before execution starts
- [ ] Role rates (if a cost figure is requested) are provided by the user or
      `project-context.md` — never defaulted silently

## Buffer & Contingency Guide

Buffer is sized to the confidence level and the relative variance observed across WBS
items (average SD/E), not picked to "feel safe."

| Confidence Level | Typical Driver | Buffer % | Rationale |
|-------------------|----------------|----------|-----------|
| **High** | Most inputs present, historical data available, relative variance (SD/E) < 10% avg | 10% | Well-understood scope; buffer covers routine slippage only |
| **Medium** | Some inputs missing or estimated by analogy; relative variance 10-20% avg | 20% | Real uncertainty exists in at least one major work item; buffer covers a moderate miss |
| **Low** | Multiple inputs missing, no historical data, relative variance > 20% avg, or only one technique was possible | 35%+ (state exact %) | High uncertainty; recommend re-estimating once missing inputs (e.g., test-scenario-agent output) become available rather than shipping a Low-confidence number as final |

Additional buffer rules:
- Never blend the buffer into the base Expected number silently — always show
  `Buffered Total = Expected Total x (1 + buffer%)` as a separate, visible step
- A single high-variance work item does not force the whole estimate to Low confidence
  if it is a small % of total effort — weight confidence by effort-weighted variance
- If historical actuals from a prior, comparable milestone are available
  (`outputs/jira-bug-tracker-agent/` or user-provided), calibrate buffer % to the
  actual historical estimate-vs-actual miss rate instead of the table defaults above

## Confidence Level Rubric

| Factor | High | Medium | Low |
|--------|------|--------|-----|
| Upstream inputs available | test-scenario-agent + risk-analysis-agent + user-stories-agent all present | 2 of 3 present | 0-1 present |
| Historical data | Comparable prior milestone actuals available | Partial/indirect historical reference | None available |
| Cross-check technique agreement | Within 15% of WBS/PERT total | Reconciled after investigation, >15% gap explained | Only one technique was feasible |
| Average relative variance (SD/E) across WBS items | < 10% | 10-20% | > 20% |

State the confidence level as the lowest band triggered by any single factor, then
explain which factor drove it down — do not average the four factors into a vague feeling.

## Worked Estimation Example (Aggregated)

Moved to `_sdet/knowledge/test-estimation-agent/examples.md` — read it when running Step 5.
