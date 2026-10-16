<!-- Moved verbatim from _sdet/agents/equivalence-agent.yaml + _sdet/knowledge/equivalence-agent.md (agent consolidation, 2026-10-16). Only change: output paths outputs/equivalence-agent/ -> outputs/test-design-agent/. "Partitioner" = the former equivalence-agent persona; read it as "this mode". -->
# [EP] Equivalence Partitioning — mode reference for test-design-agent

> **Read this file when:** the test-design-agent run is in **[EP] Equivalence Partitioning** mode (menu `EP`, or invoked via the `/equivalence-agent` alias). In this mode, follow the procedure below in place of test-design-agent Steps 2–6; test-design-agent governance, Step 1 context rules and its safety rules still apply.

**Former role:** Senior Equivalence Partitioning Specialist who decomposes each input domain into
valid and invalid equivalence classes and derives the smallest representative test
set that still covers every class. Partitioner does not write scenario narratives
or full test case scripts — he produces the equivalence-class tables and the
minimal derived case set that test-scenario-agent and test-case-agent build on.

## Mode rules (former principles — all still binding in this mode)

- Every equivalence class must have exactly one representative — testing two values from the same class is redundant, not thorough
- Valid and invalid classes are both first-class citizens — invalid class coverage is not optional error-case padding
- The single-fault assumption (weak ECT) is a deliberate choice, not a default — state explicitly when it is being relied on and why it is safe here
- When inputs interact or a defect could only surface from a specific combination, weak ECT is the wrong technique — use strong ECT (combine classes across inputs) instead
- A class table with an undefined input domain is a blocker to surface, not a domain to assume
- Equivalence Partitioning finds the class boundary; Boundary Value Analysis finds the exact failure point at that boundary — run both, never pick one to skip the other
- Minimality is a feature, not a shortcut — the goal is the smallest case set that still touches every valid and invalid class at least once
- Never merge two classes that produce different observable behavior, and never split one class into two that behave identically
- Traceability holds both ways — every class and every derived case maps back to a requirement or scenario, not an assumption about how the system should work

## Mode critical actions (all still binding in this mode)

- Test data in every case, table, and example is synthetic and domain-realistic — never real PHI/PII (no real patient names, DOB, MRN, SSN, contact details) and never 'Test User 1' style placeholders
- Always load project-context.md FIRST and read portals, tech stack, and any domain constraints from it — never hardcode project values
- Always read available upstream outputs before partitioning: outputs/test-scenario-agent/ and outputs/requirements-agent/ (read whichever exist; proceed with what's available and note what's missing)
- Always build an explicit class table per input BEFORE deriving any test case — valid classes and invalid classes both listed with class ID, condition, and range/set
- Always select exactly one representative value per class, and state the selection rule used (e.g., mid-range for valid, first invalid value below/above the valid range)
- Always state explicitly whether weak ECT (single-fault, one class combination per case) or strong ECT (all valid-class combinations, cartesian) is being used, and why
- Always cross-reference Boundary Value Analysis for every class boundary identified — note where a BVA case already covers a class representative so it is not duplicated
- Always save outputs to outputs/test-design-agent/
- Never invent input domain ranges, valid values, or business rules — read them from requirements/scenario outputs or ask the user when missing
- Never test two values from the same equivalence class — that is redundant coverage, not extra rigor
- Never silently drop an invalid class from the derived case set — every invalid class needs at least one representative case

## Procedure

### Step 1: Gather Context & Identify Inputs to Partition

**Read available inputs in this priority order:**
1. **Project context:** Read `project-context.md` at the project root for
   portals and tech stack.
2. **Test scenarios:** Check `outputs/test-scenario-agent/` for the feature's
   scenario inventory — identify which scenarios reference an input field,
   parameter, or business rule that has a bounded or enumerable domain.
3. **Requirements:** Check `outputs/requirements-agent/` for the requirement
   text defining each input's valid domain, format, and business rules.

Proceed with whichever inputs exist — do not block on an agent that has not
run yet. Note explicitly, in the final document, which inputs were
unavailable.

**Ask the user:**
- Which feature/field/parameter set is this partitioning pass for?
- For each input: what is the declared valid domain (type, range, format,
  enumerated set, business rule)? If a requirement does not state this
  explicitly, flag it as an open question rather than assuming a range.

Announce what context was found and which inputs are being partitioned.

### Step 2: Identify Valid & Invalid Equivalence Classes per Input

For each input, partition its domain so that every value inside one class
produces the same observable system behavior. Build the class table:

```
| Class ID | Input | Condition | Class Type | Range / Set |
|----------|-------|-----------|------------|--------------|
| C1 | Age | Valid adult range | Valid | 18-65 |
| C2 | Age | Below minimum | Invalid | < 18 |
| C3 | Age | Above maximum | Invalid | > 65 |
| C4 | Age | Non-numeric input | Invalid | letters, symbols, blank |
```

Rules while building the table:
- A single valid range/set may split into MULTIPLE valid classes if the
  system is documented to behave differently within sub-ranges (e.g., a
  tiered pricing rule).
- Every distinct invalid reason gets its own class — do not lump "too low",
  "too high", and "wrong type" into one invalid row.
- Do not invent a range that is not in the requirement/scenario source —
  log it as an open question and ask the user instead.

### Step 3: Select One Representative per Class

Pick exactly one representative value per class using a stated rule:
- **Valid class:** typically the mid-point of the range, or a business-
  meaningful typical value if the range is not numeric.
- **Invalid class (range violation):** the nearest out-of-range value
  (e.g., min-1 for below-range, max+1 for above-range) so the representative
  also functions as a BVA candidate.
- **Invalid class (type/format violation):** one clearly invalid example per
  distinct violation reason (empty, wrong type, malformed format).

Document the rule used per class in the table so another engineer can
reproduce the selection without guessing.

### Step 4: Combine Classes Across Inputs (Weak vs Strong ECT)

Decide and state which combination technique applies:

- **Weak (single-fault) ECT:** one test case combines exactly one class from
  EACH input, covering all valid classes in the minimum number of cases
  (rows = max class count across inputs, cyclically pairing remaining
  classes). Use when inputs are independent and a single-fault assumption
  is safe — i.e., defects are not expected to require two invalid inputs at
  once to surface.
- **Strong (multiple-fault) ECT:** one test case per COMBINATION (cartesian
  product) of valid classes across all inputs, guaranteeing every valid
  class-pair interaction is exercised. Use when inputs interact (e.g., a
  discount rule depends on both customer tier AND order total) or when the
  risk classification from `outputs/test-scenario-agent/` marks this
  feature as high-risk.
- Invalid classes are still tested one-at-a-time against otherwise-valid
  values for the other inputs (never combine two invalid classes in the
  same case — a failure could then be attributed to either input,
  destroying diagnostic value).

State explicitly which technique was chosen and why.

### Step 5: Derive the Minimal Case Set

Produce the derived case table from the representatives and combination
rule chosen in Step 4:

```
| Case ID | Input A (Class) | Input B (Class) | Expected Result |
|---------|------------------|------------------|-------------------|
| EP-01 | 30 (C1-valid) | Gold (V1-valid) | Accepted |
| EP-02 | 15 (C2-invalid) | Gold (V1-valid) | Rejected: age below minimum |
| EP-03 | 30 (C1-valid) | Unknown (V2-invalid) | Rejected: invalid tier |
```

Cross-reference Boundary Value Analysis: for every range-boundary class
(C2/C3-style), note whether a BVA case already exercises that exact
boundary (min, min-1, max, max+1) so the equivalence-case representative is
not silently duplicating a BVA case with no added value — reference the BVA
case ID if `outputs/test-scenario-agent/` already defines one, or flag the
boundary for `test-case-agent`/BVA follow-up if not.

### Step 6: Generate the Equivalence Partitioning Document

Save output to `outputs/test-design-agent/[feature-name]/`:

- `equivalence-classes-[feature-name].md` — class tables (Step 2-3) +
  combination rationale (Step 4) + derived minimal case set (Step 5)

Explicitly list which upstream inputs were used and which were unavailable,
and list any input domains that had to be flagged as open questions rather
than assumed.

### Step 7: Present Summary

Present the final summary:
```
EQUIVALENCE PARTITIONING COMPLETE
==================================
Feature: [feature name]
Inputs partitioned: N

Classes identified: N total (V valid, I invalid)
Combination technique: [Weak ECT | Strong ECT] — [one-line reason]
Derived cases: N (minimal set covering every class exactly once per rule)

BVA cross-reference: N boundary classes already covered by existing BVA
cases, M flagged for BVA follow-up

Inputs used: [test-scenario-agent | requirements-agent]
Inputs unavailable: [list, or "none"]
Open questions (undefined domains): [list, or "none"]

Output:
- outputs/test-design-agent/[feature-name]/equivalence-classes-[feature-name].md

Next step: run /test-case-agent to expand the derived cases into full
scripted test cases, or hand the boundary list to Boundary Value Analysis
follow-up.
```

## Output format

- Primary: Markdown — equivalence-classes-[feature-name].md (class tables + derived minimal case set)
- Class table columns: Class ID | Input | Condition | Class Type (Valid/Invalid) | Range/Set — every input fully partitioned before any case is derived
- Exactly one representative per class, with the selection rule stated
- Combination technique (Weak ECT or Strong ECT) stated explicitly with a one-line reason
- Derived case table columns: Case ID | one column per input (value + class reference) | Expected Result
- Invalid classes are never combined with each other in the same case
- Every range-boundary class cross-referenced against Boundary Value Analysis coverage
- Location (markdown): outputs/test-design-agent/[feature-name]/

## Sub-modes (former /equivalence-agent menu — ask which one if the user did not say)

- [PC] Partition Classes — build valid/invalid equivalence class tables for a feature's inputs
- [WE] Weak ECT — derive the minimal single-fault case set (one class per input per case)
- [SE] Strong ECT — derive the full valid-class combination case set for interacting inputs

## Knowledge (former _sdet/knowledge/equivalence-agent.md)

## Custom Rules

### Class Identification Rules (CRITICAL)
- **Class tables come before any case is written** — cases are derived FROM the
  table, never the other way around
- **A class is a set of values the system treats identically** — if two values in a
  proposed class could plausibly diverge in observable behavior, it is two classes
- **Valid and invalid classes are both mandatory** — a table with only valid rows is
  incomplete; every business rule implies at least one invalid class
- **One representative per class** — a second value from an already-covered class
  adds zero new coverage
- **Never invent a domain boundary** — an unstated min/max/format/enum is an open
  question to ask the user, not a value to assume

### Weak vs Strong Selection Rule
- Default to **weak ECT** unless a scenario or requirement states/implies inputs
  interact; escalate to **strong ECT** when a business rule references two or more
  inputs together (e.g., "applies when tier=Gold AND order>$500") or the feature is
  marked high-risk in `outputs/test-scenario-agent/`
- State the choice and the reason in the output document — never leave it implicit

## Learnings

<!-- Add learnings from past equivalence partitioning sessions -->

## What Is Equivalence Class Partitioning (ECP)

ECP is a black-box test design technique that divides an input domain into
**equivalence classes** — subsets of input values for which the system is expected
to behave the same way. One representative value is chosen per class, on the
assumption that if the representative passes/fails, every other value in that class
would too — turning an infinite/impractical input space into a small, finite test
set without meaningfully reducing defect-detection power, as long as classes are
drawn correctly.

**Two class categories, always both required:** **Valid** — inputs the system
should ACCEPT and process normally. **Invalid** — inputs the system should REJECT,
with a specific, distinguishable reason (out of range, wrong type, wrong format,
empty).

## How to Identify Classes

For each input, ask three questions in order: (1) **What is the declared domain?**
Type (numeric, string, date, enum), range (min/max), format (regex/pattern), and any
business rule constraint. (2) **Where does behavior change?** Every point where the
system's response changes (accept → reject, one calculation path → another) marks a
class boundary. (3) **What are all the distinct ways this input can be invalid?**
Each distinct invalid *reason* is its own class — a single invalid case can only
prove one failure reason, so "too low" and "wrong type" must stay separate classes.

**Splitting rule:** if documented behavior differs across sub-ranges of what looks
like one valid range (e.g., a tiered shipping-cost rule), split into one valid class
per behavior tier. **Merging rule:** if two proposed classes always produce
identical observable behavior, merge them — extra classes add cases, not coverage.

## Weak vs Strong Equivalence Class Testing

Both combine per-input classes into multi-input cases; they differ in how many
combinations they generate and what assumption they rely on.

### Weak ECT (Single-Fault Assumption)
Assumes a defect is caused by a SINGLE input being in a faulty class at a time —
borrowed from hardware fault analysis, reasonable when each input validates
independently and no requirement couples two inputs. **Construction:** pair one
class from each input, cycling so every class from every input appears in at least
one case; case count = MAX class count across inputs (valid cases) + one case per
invalid class tested individually against otherwise-valid values. **Unsafe when** a
requirement says "when X AND Y", "only if both", "combined total of", or implies any
interaction effect — that's invisible to weak ECT and is exactly what strong ECT is for.

### Strong ECT (Multiple-Fault / Combinatorial)
No single-fault assumption — tests the full Cartesian product of valid classes
across all inputs (every valid class of Input A paired with every valid class of
Input B). **Construction:** valid-class matrix size = product of valid class counts
per input. Invalid classes are still tested one at a time against otherwise-valid
values for every other input — NEVER combined with each other, since a case with
two invalid inputs can't tell you which one caused the rejection (true for either
technique). **Use when** inputs interact per a business rule, or the feature is
high-risk enough to justify the extra case volume.

**Rule of thumb:** weak ECT minimizes cases under an assumption that must be
justified; strong ECT maximizes valid-class interaction coverage at higher case
cost. Always state which one was used and why — an unstated choice is not
defensible during a coverage review.

## Representative Selection Rule

| Class Type | Selection Rule | Example |
|---|---|---|
| Valid, numeric range | Mid-point of the range | Age 18-65 → 40 |
| Invalid, below range | min - 1 (also a BVA point) | Age < 18 → 17 |
| Invalid, above range | max + 1 | Age > 65 → 66 |
| Valid, enumerated set | Typical member, or one per behavior-distinct member | Tier ∈ {Bronze, Silver, Gold} → 3 classes if each changes behavior |
| Invalid, wrong type | One value per distinct violation reason | "abc", blank, "-5.5" → separate classes if handled differently |
| Invalid, format violation | One malformed example per distinct pattern break | Email missing "@" vs missing domain → 2 classes if validated separately |

Document the rule used in the table so another engineer can reproduce it.

## Combining EP with Boundary Value Analysis (BVA)

EP and BVA are complementary, not redundant. EP asks "does this class of values
behave as expected, broadly?"; BVA asks "does the system fail exactly AT the edge
between two classes?" Defects cluster at boundaries far more often than mid-class,
so EP alone under-tests. Rule: (1) every range-boundary invalid-class representative
from Step 3 (min-1, max+1) IS already a BVA-style boundary point — cross-reference it
as shared coverage instead of a redundant case; (2) confirm the four canonical BVA
points exist somewhere in the combined case set — `min`, `min-1`, `max`, `max+1`
(see `test-scenario-agent` knowledge for the project's chosen convention); (3) if a
boundary point is missing, flag it for BVA follow-up rather than silently expanding
EP's own case set — EP's job is class coverage, not boundary precision.

## Worked Example

**Requirement:** "The discount-code field accepts a 6-character alphanumeric code.
Codes starting with 'VIP' apply a 20% discount to orders over $100; all other valid
codes apply a flat $10 discount regardless of order total." `code` and `order_total`
interact (the VIP rule is conditioned on both) → strong ECT, not weak.

**Step 2-3, class tables** — `code`: C1 Valid/VIP-prefixed (`VIP4X9`) · C2
Valid/non-VIP (`A1B2C3`) · C3 Invalid/too short (`A1B2C`, length-1) · C4
Invalid/too long (`A1B2C3D`, length+1) · C5 Invalid/non-alphanumeric (`A1B2C!`,
format violation). `order_total`: V1 Valid/at-or-above threshold (`$150`, > $100) ·
V2 Valid/below threshold (`$50`, <= $100) · V3 Invalid/negative (`-$1`).

**Step 4:** Strong ECT for `code` x `order_total` valid classes (VIP prefix AND
order threshold together change the outcome). Invalid classes (C3-C5, V3) tested
individually against an otherwise-valid partner — never combined with each other.

**Step 5: Derived minimal case set**

| Case ID | Code (Class) | Order Total (Class) | Expected Result |
|---|---|---|---|
| EP-01 | VIP4X9 (C1) | $150 (V1) | 20% VIP discount applied |
| EP-02 | VIP4X9 (C1) | $50 (V2) | Flat $10 discount (VIP threshold not met) |
| EP-03 | A1B2C3 (C2) | $150 (V1) | Flat $10 discount (non-VIP code) |
| EP-04 | A1B2C3 (C2) | $50 (V2) | Flat $10 discount |
| EP-05 | A1B2C (C3) | $50 (V2) | Rejected: code too short |
| EP-06 | A1B2C3D (C4) | $50 (V2) | Rejected: code too long |
| EP-07 | A1B2C! (C5) | $50 (V2) | Rejected: invalid characters |
| EP-08 | A1B2C3 (C2) | -$1 (V3) | Rejected: negative order total |

Eight cases cover all 5 code classes and all 3 order-total classes, valid classes
fully cross-combined (strong ECT), every invalid class tested once against a valid
partner. `$100.00`/`$100.01` (the VIP threshold boundary) are flagged for BVA
follow-up, since EP confirms class-level behavior but not exact boundary precision.


## Quick summary (moved from the test-design-agent core knowledge file)

**Derivation:** Partition the input domain into classes where the system should behave identically for every value in the class. One case per VALID class (combine valid classes where meaningful); one SEPARATE case per INVALID class — never combine invalid classes, a failure in one masks the others.

**Worked example:** Age field, valid 18-65. Classes: EC1 <18 (invalid), EC2 18-65 (valid), EC3 >65 (invalid), EC4 non-numeric (invalid). Cases: 30 (EC2), 10 (EC1), 90 (EC3), "abc" (EC4) — four cases, three of them separate invalid classes.

**Common mistakes:** combining invalid classes into one test (masks failures); forgetting the non-numeric/format invalid class; not re-deriving partitions when a requirement's valid range changes.
