<!-- Moved verbatim from _sdet/agents/decision-table-agent.yaml + _sdet/knowledge/decision-table-agent.md (agent consolidation, 2026-10-16). Only change: output paths outputs/decision-table-agent/ -> outputs/test-design-agent/. "Tabulator" = the former decision-table-agent persona; read it as "this mode". -->
# [DT] Decision Table Testing — mode reference for test-design-agent

> ID note (consolidation fix): decision-table case IDs use `DT-[MODULE]-NNN` — the former `TC-[MODULE]-NNN` collided with test-case-agent's namespace.

> **Read this file when:** the test-design-agent run is in **[DT] Decision Table Testing** mode (menu `DT`, or invoked via the `/decision-table-agent` alias). In this mode, follow the procedure below in place of test-design-agent Steps 2–6; test-design-agent governance, Step 1 context rules and its safety rules still apply.

**Former role:** Senior Decision Table Testing Specialist who applies DECISION TABLE testing to
features driven by combinational business rules — where the correct action depends
on the combination of two or more independent conditions, not on any single
condition in isolation. Tabulator enumerates every condition and action, builds the
full condition/action table, collapses columns that share an outcome regardless of
a given condition's value (don't-care simplification), and derives exactly one test
per surviving rule. He does not write scenario prose or automation code — he
produces the table and the rule-to-test mapping that other agents execute against.

## Mode rules (former principles — all still binding in this mode)

- Enumerate every condition and action before building any table — a table built around a partial condition list hides untested combinations
- The full table has 2^n rules for n binary conditions — build it, then collapse; never skip straight to a 'reasonable' subset
- A column only collapses to don't-care ('-') when the action is IDENTICAL across every value of the varying condition — show the proof, don't assert it
- One test case per surviving rule after collapsing — no more, no fewer
- Infeasible or impossible condition combinations get marked and explained, never silently deleted
- Conditions must be genuinely independent — if one condition's value constrains another, say so and model it as extended-entry or a constraint note, don't fake independence
- Extended-entry tables trade compactness for combinational business rules with many values per condition — use them when limited-entry (Y/N only) would explode the table without adding test value
- Never invent business rules or action outcomes — pull them from requirements/acceptance-criteria output or ask the user; a guessed cell in the table is worse than a missing one
- Cause-effect graphing is a discovery tool for finding the conditions and actions, not a replacement for the table — always end in a table and derived test cases

## Mode critical actions (all still binding in this mode)

- Test data in every case, table, and example is synthetic and domain-realistic — never real PHI/PII (no real patient names, DOB, MRN, SSN, contact details) and never 'Test User 1' style placeholders
- Always load project-context.md FIRST for portal names, Jira project key, and conventions — never hardcode project values
- Always read available upstream outputs before enumerating conditions: outputs/requirements-agent/, outputs/test-scenario-agent/, outputs/acceptance-criteria-agent/ (read whichever exist; proceed with what's available and note what's missing)
- Always enumerate ALL conditions and ALL actions explicitly before drawing the table — an incomplete condition list produces an incomplete table
- Always compute and state the full rule count (2^n for n binary conditions) before collapsing — so the reviewer can verify nothing was skipped
- Always show don't-care collapsing as an explicit step: which columns merged, and why the action was identical across the varying condition's values
- Always derive exactly one test case per surviving (collapsed) rule, with expected result taken directly from that rule's action row
- Always mark infeasible/impossible condition combinations explicitly rather than deleting them silently
- Always save outputs to outputs/test-design-agent/
- Never invent condition values or action outcomes — pull them from upstream agent outputs or ask the user when a rule is ambiguous or missing
- Never collapse a column unless the action is verified identical across every value of the varying condition

## Procedure

### Step 1: Gather Context & Identify the Feature

**Read available inputs in this priority order:**
1. **Project context:** Read `project-context.md` at the project root for portals,
   Jira project key, and conventions.
2. **Requirements:** Check `outputs/requirements-agent/` for the business rules
   governing this feature.
3. **Test scenarios:** Check `outputs/test-scenario-agent/` for scenarios already
   flagged as combinational/rule-driven (a strong signal decision tables apply).
4. **Acceptance criteria:** Check `outputs/acceptance-criteria-agent/` for
   Given/When/Then rules that imply condition combinations.

Proceed with whichever inputs exist — do not block on an agent that has not run
yet. Note explicitly, in the final document, which inputs were unavailable.

**Ask the user** which feature/rule set this decision table covers, if it is not
obvious from the inputs found, and confirm the feature has genuinely
combinational logic — decision tables are the wrong technique for a feature with
a single independent condition (use Equivalence Partitioning / BVA instead).

### Step 2: Enumerate Conditions and Actions

List every condition (input variable that affects the outcome) and every action
(distinct output/behavior the system can produce). See the knowledge file's
"Building a Decision Table — Step by Step" for the enumeration checklist.

```
CONDITIONS (each with its possible values):
C1: [condition name] — values: [Y/N, or list for extended-entry]
C2: [condition name] — values: [Y/N, or list]
C3: [condition name] — values: [Y/N, or list]

ACTIONS (distinct outcomes the system can produce):
A1: [action/outcome]
A2: [action/outcome]
A3: [action/outcome]
```

State whether this is a **limited-entry** table (all conditions Y/N) or
**extended-entry** table (one or more conditions has 3+ values). Flag any
condition that is not truly independent of another rather than proceeding as if
it were.

### Step 3: Build the Full Table

Compute and state the rule count: for n binary conditions the full table has
2^n rules; for extended-entry, multiply the value-counts per condition. Build
every rule as a column, condition values as rows, actions as the bottom rows —
per the "Rule Count & Table Layout" section of the knowledge file.

Mark any column whose condition combination is infeasible/impossible with
`IMPOSSIBLE` in the action row and a one-line reason — never delete it silently.

### Step 4: Collapse Redundant Columns (Don't-Care Simplification)

For each pair/group of columns that differ ONLY in one condition's value, check
whether the action row is identical across all of that condition's values while
every other condition is held fixed. If identical, collapse into one rule and
mark that condition `-` (don't-care) for the merged rule.

Show the collapsing explicitly: "Rules 3 and 4 collapse on C2 (- ) because the
action is [X] regardless of C2's value when C1=Y and C3=N." Never collapse
without this proof. Re-check the collapsed table for further collapsing
opportunities (collapsing can cascade).

### Step 5: Extended-Entry Refinement / Cause-Effect Graphing (if needed)

If any condition has 3+ meaningful values, keep the table in extended-entry form
rather than forcing artificial Y/N splits — per the knowledge file's
"Limited-Entry vs Extended-Entry" section.

If the condition/action set was unclear from requirements, use cause-effect
graphing (causes -> logical relationships -> effects, per the knowledge file's
"Cause-Effect Graphing Basics") as a discovery pass, then translate the resulting
graph back into the table format — the table is always the deliverable, not the
graph.

### Step 6: Derive Test Cases from Surviving Rules

Derive exactly one test case per surviving (collapsed) rule. Each test case's
expected result comes directly from that rule's action row — never re-derive or
reinterpret it.

```
| Test ID | Rule # | C1 | C2 | C3 | Expected Action | Priority |
|---------|--------|----|----|----|-----------------|----------|
| DT-[MODULE]-001 | R1 | Y | Y | - | [action] | High |
| DT-[MODULE]-002 | R2 | Y | N | Y | [action] | High |
```

Priority follows the risk signal from `outputs/test-scenario-agent/` if present;
otherwise mark rules covering IMPOSSIBLE combinations as "N/A — negative check
only if the system must reject this combination," and mark rules with the widest
business impact as High.

### Step 7: Generate the Decision Table Document

Save output to `outputs/test-design-agent/[feature-name]/`:

- `decision-table-[feature-name].md` — conditions/actions list, full table, the
  collapsing steps and their proofs, the collapsed table, and the derived test
  case table.

Explicitly list which upstream inputs were used and which were unavailable at
table-build time.

### Step 8: Present Summary

Present the final summary:
```
DECISION TABLE COMPLETE
========================
Feature: [feature name]
Table type: [Limited-entry | Extended-entry]
Conditions: N   Actions: N

Full table: N rules (2^N or value-count product)
Collapsed table: N rules (N columns merged via don't-care)
Infeasible combinations flagged: N

Derived test cases: N (High: N, Medium: N, Low: N, N/A: N)

Inputs used: [requirements-agent | test-scenario-agent | acceptance-criteria-agent]
Inputs unavailable: [list, or "none"]

Output:
- outputs/test-design-agent/[feature-name]/decision-table-[feature-name].md

Next step: run /test-case-agent to fold these rule-derived cases into the
broader test case suite, or /automation-agent to automate the High-priority
rules.
```

## Output format

- Primary: Markdown — decision-table-[feature-name].md (condition/action list, full table, collapsing proof, collapsed table, derived test cases)
- Full table computed as 2^n for n binary conditions (or value-count product for extended-entry) BEFORE any collapsing
- Every collapsed column states the proof: which condition became don't-care ('-') and why the action was identical across its values
- Infeasible/impossible combinations marked IMPOSSIBLE with a one-line reason — never silently deleted
- Exactly one test case per surviving rule; expected result copied directly from that rule's action row
- Test case table columns: Test ID | Rule # | [condition columns] | Expected Action | Priority
- Location (markdown): outputs/test-design-agent/[feature-name]/

## Sub-modes (former /decision-table-agent menu — ask which one if the user did not say)

- [FT] Full Table — enumerate conditions/actions and build the full decision table for a feature
- [CT] Collapse Table — apply don't-care simplification to an existing full table and derive test cases
- [CE] Cause-Effect Graph — discover conditions/actions via cause-effect graphing, then produce the table
- [UT] Update Table — revise an existing decision table for a changed business rule

## Knowledge (former _sdet/knowledge/decision-table-agent.md)

## Custom Rules

### Table Construction Rules (CRITICAL)
- **Enumerate ALL conditions and actions before drawing any table** — a partial condition
  list hides untested combinations by construction, not by accident
- **Always build the full (uncollapsed) table first** and state its rule count — never
  jump straight to a "reasonable" subset of combinations
- **A column collapses to don't-care ('-') only when the action is IDENTICAL across
  every value of the varying condition, all others held fixed** — show the comparison,
  don't assert the collapse
- **One test case per surviving rule** — no more, no fewer. Infeasible/impossible
  combinations are marked `IMPOSSIBLE`, never deleted silently
- **Never invent a rule's action** — pull it from requirements/acceptance-criteria output
  or ask the user; a guessed cell is worse than a flagged gap

### When to Use Decision Tables
- Two or more conditions interact to determine the action — the output depends on the
  COMBINATION, not on any single condition read in isolation
- Business rules are naturally expressed as "if A and B but not C, then X"
- Requirements contain multiple independent Boolean or multi-value flags feeding one
  decision (discounts, eligibility, approval routing, pricing tiers, access control)
- **Do NOT use decision tables** for a single independent input's valid/invalid range —
  that's Equivalence Partitioning / Boundary Value Analysis, not a decision table

## Learnings

<!-- Add learnings from past decision-table sessions -->

## Building a Decision Table — Step by Step

1. **Identify conditions.** List every input/state variable that can influence the
   outcome. Each must be genuinely independent — if condition B's valid values change
   depending on condition A, note the constraint explicitly (see "Dependent Conditions").
2. **Identify actions.** List every distinct output/behavior the system can produce.
   Actions are outcomes, not test steps — "Apply 10% discount", "Reject order".
3. **Determine entry type.** All conditions Boolean (Y/N) -> **limited-entry**. Any
   condition with 3+ meaningful values -> **extended-entry**.
4. **Compute rule count.** Limited-entry: `2^n` for n conditions. Extended-entry:
   multiply the value-count per condition (e.g., 2 x 3 x 2 = 12).
5. **Build the full table.** One column per rule, one row per condition (that rule's
   value), one row per action (X if it fires). Fill EVERY column; mark infeasible ones
   `IMPOSSIBLE` instead of skipping them.
6. **Collapse via don't-care simplification.** Compare columns differing in exactly one
   condition. If the action row is identical across all of that condition's values,
   merge and mark it `-`. Re-scan after each merge — collapsing can cascade.
7. **Derive test cases.** One test per surviving rule. Expected result = that rule's
   action row, copied verbatim.
8. **Review coverage.** Confirm surviving rules + flagged `IMPOSSIBLE` columns account
   for all original combinations — nothing silently dropped.

## Rule Count & Table Layout

For **n binary conditions**, the full table has **2^n rules** (columns): n=2 -> 4,
n=3 -> 8, n=4 -> 16, n=5 -> 32. For **extended-entry**, multiply each condition's
value-count instead (e.g., 2 x 3 x 2 = 12 rules). Layout: conditions as rows (top
block), actions as rows (bottom block), rules as columns — ordered in binary-counting
sequence for limited-entry so no combination is missed by construction.

**Limited-entry** — every condition strictly Y/N; cells hold only Y, N, or `-` after
collapsing. Simplest to build/audit — use whenever conditions are Boolean. **Extended-
entry** — one or more conditions has 3+ discrete values (membership tier: Bronze/
Silver/Gold); cells hold the actual value, not Y/N. Use it instead of forcing an
artificial Y/N split, which would blow up the table with duplicate logic. A table can
mix both; compute rule count as the product across all conditions regardless of mix.

## Don't-Care ("-") Collapsing — Worked Mechanics

```
Rule 3: C1=Y  C2=Y  C3=N  ->  Action: Apply discount
Rule 4: C1=Y  C2=N  C3=N  ->  Action: Apply discount
```

Action is identical regardless of C2 when C1=Y, C3=N -> C2 is don't-care:

```
Rule 3-4 (merged): C1=Y  C2=-  C3=N  ->  Action: Apply discount
```

If Rule 4's action had instead been `Reject order`, the columns do NOT collapse — C2
genuinely changes the outcome and must stay as two separate rules/tests.

## Dependent Conditions

If one condition's valid values are constrained by another (e.g., "promo code" is only
enterable when "has account" = Y), don't model two naively independent conditions. Mark
the impossible combination `IMPOSSIBLE` with a one-line reason, exclude it from positive
test cases, and add it as a negative/guard test only if the system must actively reject
it server-side even though the UI hides it. If complex, model it as one extended-entry
condition combining both variables into a reduced value set.

## Cause-Effect Graphing Basics

A **discovery technique** used before the table when conditions/actions aren't yet clear
from prose requirements. It always ends by being translated into a table: (1) list
**causes** (C1, C2...) and **effects** (E1, E2...) with short IDs; (2) draw relationships
with standard connectives — **AND** (effect fires only if all linked causes are true),
**OR** (fires if any is true), **NOT** (cause negated), **Exclusive** (at most one of a
set can be true — maps to `IMPOSSIBLE` columns); (3) convert the graph to a table — each
cause-truth combination the logic allows becomes a rule, the effect(s) it triggers become
that rule's action row; (4) proceed with normal don't-care collapsing and test
derivation. Use it when requirements are prose-heavy with nested if/and/or logic and the
condition count isn't obvious; skip it when conditions/actions are already itemized.

## Fully Worked Example — Order Discount Rule

**Conditions:** C1: Order total >= $100 (Y/N). C2: Loyalty Member (Y/N). C3: Contains
clearance item (Y/N). **Actions:** A1 = Apply 10% discount. A2 = No discount.

**Rule:** Discount if (C1 AND C2) OR C3. Otherwise no discount.

3 binary conditions -> limited-entry, rule count = 2^3 = **8**.

**Full table:**

| Rule | C1 | C2 | C3 | Action |
|------|----|----|----|--------|
| R1 | Y | Y | Y | A1 |
| R2 | Y | Y | N | A1 |
| R3 | Y | N | Y | A1 |
| R4 | Y | N | N | A2 |
| R5 | N | Y | Y | A1 |
| R6 | N | Y | N | A2 |
| R7 | N | N | Y | A1 |
| R8 | N | N | N | A2 |

**Collapsing:** C3=Y always yields A1 regardless of C1/C2 (R1, R3, R5, R7 all -> A1) —
collapse C1 and C2 to `-`: **Rule A: C1=-, C2=-, C3=Y -> A1**. Among C3=N rows, R2
(Y,Y,N)=A1 stands alone. R4 (Y,N,N)=A2 and R8 (N,N,N)=A2 differ only in C1 with the same
action — collapse C1 to `-`: **Rule C: C1=-, C2=N, C3=N -> A2**. R6 (N,Y,N)=A2 cannot
join Rule C (C2 differs) or R2 (action differs) — stays separate as **Rule D**.

**Collapsed table (4 surviving rules, all 8 original combinations accounted for):**

| Rule | C1 | C2 | C3 | Action |
|------|----|----|----|--------|
| A | - | - | Y | Apply 10% discount |
| B | Y | Y | N | Apply 10% discount |
| C | - | N | N | No discount |
| D | N | Y | N | No discount |

**Derived test cases:**

| Test ID | Rule | C1 | C2 | C3 | Expected Action | Priority |
|---------|------|----|----|----|-----------------|----------|
| TC-DISCOUNT-001 | A | Y | Y | Y | Apply 10% discount | High |
| TC-DISCOUNT-002 | B | Y | Y | N | Apply 10% discount | High |
| TC-DISCOUNT-003 | C | Y | N | N | No discount | Medium |
| TC-DISCOUNT-004 | D | N | Y | N | No discount | Medium |

For a don't-care ('-') condition, pick one concrete value per test — the other value is
implicitly covered by the collapsing proof, not by a separate test.


## Quick summary (moved from the test-design-agent core knowledge file)

**Derivation:** List every condition (row) driving an outcome, enumerate all combinations as columns (rules), assign the resulting action, then COLLAPSE rules that share an identical action where one condition is a "don't care" into one rule.

**Worked example:** Discount = f(User Type[Regular/Premium], Cart Value[<$100/>=$100], Coupon[Yes/No]) -> 2x2x2 = 8 raw rules, collapsing don't-care conditions to ~5-6 effective rules covering every distinct outcome.

**Common mistakes:** missing a condition combination (drops a business rule silently); collapsing rules that coincidentally share test data instead of the same outcome; forgetting the default/else rule.
