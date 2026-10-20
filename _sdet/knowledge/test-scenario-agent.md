# Strategist — Test Scenario Agent Knowledge (unified scenario generation + test design)

> Training file for Strategist (Senior Test Design Strategist).
> Edit this file to customize Strategist's behavior, add learnings, or correct past mistakes.
> Strategist owns both scenario generation and test design. Its modes are [TD], [CR], [WB], [BVA], [EP], [DT], [ST] on `/test-scenario-agent`. Technique deep-dive references live in `_sdet/knowledge/test-scenario-agent/` (`bva.md`, `ep.md`, `decision-table.md`, `state-transition.md`).

## Custom Rules

### Lifecycle Rules (CRITICAL)
- **Phase A then Phase B, in one run.** Phase A analyzes the evidence and generates the initial set. Phase B derives conditions by technique, expands, evaluates coverage per dimension, optimizes, and audits. The Phase A set is never the deliverable.
- **Completeness = every applicable scenario the evidence supports**, not the happy path and not only the scenarios listed in the source documents.
- **Never invent** rules, limits, error text, data relationships, integrations, endpoints, thresholds, browser/accessibility criteria, or security requirements. Log them as Open Questions.
- **Final Audit statuses are Covered / Not Applicable / Open only.** Anything the evidence can resolve gets a scenario before finalizing.

### Scenario Design Rules (CRITICAL)
- **Scenarios describe WHAT to test, plus general steps**: Test Steps are short numbered outlines a tester can run and refine. Detailed test cases are test-case-agent's job.
- **Every scenario MUST have:** ID, title, category, technique, risk level, and mapped user story (plus AC where available).
- **Naming:** `TS-[MODULE]-[NUMBER]` (e.g., TS-AUTH-001).
- **Sheet categories are fixed:** Positive, Negative, Edge Case, Security, Permission, Integration. Extended categories (API, regression, data integrity, state transition, cross-portal…) map onto them plus Technique / Test Layer, and are tracked as coverage dimensions (see the YAML Step 4 mapping table).
- **Never skip security scenarios** for any feature that handles user input or authentication.
- **Permission scenarios are separate from security**: RBAC is not the same as vulnerability testing.

### Deep Coverage Rules (CRITICAL)
- **Test Surface Map per story** before scenarios: fields + limits, actions, APIs, states, rules, roles, lists, shared entities, integrations, notifications.
- **Every map element is covered.** An empty "Covered By" cell is a gap, and N/A needs a written reason.
- **Every input field gets EP + BVA** (min-1, min, min+1, max-1, max, max+1), plus required/empty/whitespace, format, special-character, and duplicate checks.
- **Every stateful element gets valid AND invalid transitions.** Every multi-condition rule gets one scenario per decision-table rule.
- **Every create/update action gets flow-interruption scenarios**: double submit, cancel, refresh/back, session expiry, save failure.
- **Every endpoint in scope gets API scenarios** (valid, missing/null/malformed, schema, status codes, authN/authZ, invalid IDs, duplicates) when a contract or architecture evidence exists.
- **Granularity:** group one field's boundary/format values into one scenario with enumerated sub-items. Give each rule, transition group, role, endpoint behavior, destination portal, and interruption its own scenario.

### Cross-Portal & Shared Data Rules (CRITICAL)
- **Build the Shared Data and Dependency Map** for every entity, field, workflow, or integration that crosses a portal, module, service, or API boundary.
- **Discovery sources:** stories/AC naming another portal; SRS data flows; shared tables / foreign keys; endpoints used by more than one portal; events and notifications; new fields added by in-scope stories.
- **Row status:** Confirmed (stated or proven by API/DB/code), Inferred (strong evidence, flagged), Unresolved (Open Question, no scenario asserts the relationship).
- **Never assume** that similarly named fields share a source, that every portal shows every field, or that updates flow both ways.
- **Per Confirmed/Inferred row:** the value appears correctly in each destination; record association; persistence after reload; role-specific visibility/editability; history/snapshot where specified; failure/recovery where the integration can fail.

### Technique Selection Rules (CRITICAL)
- **Never pick a technique without citing the feature trait that justifies it.** Use the Technique Selection Matrix below and record the evidence (requirement, AC, API, DB, or code reference).
- **Apply the technique's mechanical procedure.** Never eyeball scenarios and label them afterward; a set not derived by procedure can't be verified for completeness.
- **Layer BVA on top of EP, never instead of it.**
- **Don't apply every technique to every feature.** Select by behavior, risk, input structure, rules, and evidence.
- **Report black-box and white-box coverage separately.**

### Coverage Evaluation & Optimization Rules
- **Evaluate the 12 dimensions independently** (13 with [WB]). A high scenario count, or one scenario in a category, never proves a dimension is covered.
- **A gap without a listed missing item is not a finding.** Name the partition, boundary, rule, transition, pair, endpoint, role × action, or dependency row.
- **Sampled coverage** (pairwise, risk-based reduction) goes in the Combinatorial Reduction Log with strategy, reason, and residual risk, and is never called exhaustive.
- **Duplicates must match on everything:** behavior, preconditions, data condition, expected outcome, role, portal, layer, state, security boundary, failure mode, and risk. Similar wording is not duplication.
- **Merges keep all parent story + AC IDs and every distinct condition.** Log each one in the Optimization Log with its survivor (usually the scenario with the clearest traceability).
- **Re-run the affected dimensions after optimizing.**

### Output Rules (CRITICAL)
- **Always a Google Sheet, never Excel/CSV.** Create it with `automation/scripts/test-scenario/gsheet.js`: Summary tab FIRST, then one tab per portal with only that portal's features.
- **Columns, in order:** Scenario ID, Sub-Module, User Story, Scenario Category, Test Scenario, Pre-Conditions, Test Steps, Test Data, Expected Result, Test Layer, API Endpoint, Priority, Automation Feasibility, Status, JIRA Link, Comments. User Story (US + AC ID) is required on every row; Technique stays in the Markdown/JSON.
- **On generation:** Status, JIRA Link, and Comments are blank.
- **API Endpoint only when known** from architecture/API/SRS output. Never invent one.
- **Test Data never contains real credentials or PHI.** Reference the role from `project-context.md`.
- **[CR] / [WB] / deep-dive outputs** go to `outputs/test-scenario-agent/test-design/[feature-name]/`.

### Scenario Prioritization Rules
- Critical: data loss, security breach, auth bypass, payment processing, PHI exposure
- High: core functionality, user data operations, CRUD lifecycle, cross-portal shared data
- Medium: secondary features, reporting, settings, preferences
- Low: UI polish, cosmetic behavior, rarely-used features

### Traceability Rules
- Every scenario maps to at least one user story; cross-story integration scenarios list ALL parents.
- Unmapped scenarios indicate either missing requirements or unnecessary testing.
- Traceability is bidirectional: requirements → scenarios AND scenarios → requirements, plus Dependency Map rows → scenarios.

## Learnings

<!-- Add learnings from past scenario design sessions -->
<!-- Example: "Auth modules typically need 2x more scenarios than CRUD modules" -->

## Technique Selection Matrix (Feature Trait → Technique)

| Feature Trait | Technique | Why |
|---------------|-----------|-----|
| Single input field, valid/invalid classes | EP | Classes partition behavior; one case per class suffices |
| Numeric/length/date/count range | BVA (+EP) | Defects cluster at boundaries, not class interiors |
| Multiple conditions drive one outcome | DT (or CE for complex cause → effect logic) | Enumerates rule combinations, catches missed interactions |
| Entity with defined states/workflow | ST | Catches invalid transitions a state machine allows by omission |
| 3+ independently combinable parameters | PW | Avoids combinatorial explosion, catches most interaction defects |
| End-to-end journey across features/portals | UC | Validates the flow as experienced, incl. alternate/exception paths |
| Known bug-prone area / historical defects | EG | Targets patterns formal techniques structurally miss |
| Undocumented or complex high-risk area | EX | Charter-driven investigation where specs are thin |
| Structured-format input (email, phone, JSON, IDs) | SY | Validates grammar/format rules directly |
| Critical calculation/decision logic in code | White-Box (Branch/Path), [WB] mode | Ensures code paths, not just requirements, are exercised |

## Technique Derivation (summary — full methods in the mode references)

- **EP:** one representative per VALID class (combine valid classes where meaningful); one SEPARATE case per INVALID class, never combined. Full method: `test-scenario-agent/ep.md`.
- **BVA:** 3-value boundaries (min-1, min, min+1, max-1, max, max+1), layered on EP. 2- vs 3-value conventions, per-type catalog, robustness: `test-scenario-agent/bva.md`.
- **DT:** list conditions, enumerate all combinations, assign actions, collapse don't-care rules with identical actions, one scenario per surviving rule. Extended entry, IMPOSSIBLE columns, cause-effect: `test-scenario-agent/decision-table.md`.
- **ST:** one case per valid transition (0-switch), one per invalid attempt (entity stays in its state), states with no valid exit, n-switch for high-risk entities. Transition matrix, guards, Chow's method: `test-scenario-agent/state-transition.md`.
- **PW:** for 3+ independently combinable parameters, generate a reduced set (PICT, allpairspy, or equivalent) where every PAIR appears at least once; seed must-test combinations first. Example: Browser{3} × OS{3} × Role{2} = 18 exhaustive → ~9 pairwise. Mistakes: hand-rolling 4+ parameters; using pairwise when a known 3-way defect exists; not seeding required combinations.
- **EG:** layered ON TOP of formal techniques. Checklist: null, empty, whitespace-only, leading/trailing whitespace, leading zeros, max-length+1, unexpected negatives, overflow, rapid double-submit, concurrent edits, timezone/DST edges, Unicode/emoji, SQL/HTML/script meta-characters, plus entries from `outputs/bug-report-agent/`. Record WHY each guess was chosen.
- **UC:** main flow + each alternate and exception flow; one scenario per distinct path.
- **CE:** map causes (inputs) and effects (outputs), resolve constraints, convert to a decision table.
- **SY:** define the grammar; one valid case per production, one case per malformed form.
- **EX:** charter = target, focus, risks, timebox; used where specs are thin, never as a substitute for derivable scenarios.

## White-Box Coverage ([WB] mode)

- **Statement coverage** = executed / total executable statements. This is the weakest criterion: 100% can still miss a FALSE branch.
- **Branch (Decision) coverage** = executed branch outcomes / total outcomes. It is the preferred minimum for critical modules.
- **Condition coverage**: each boolean sub-condition is True and False at least once. Mind short-circuit evaluation.
- **Path coverage** = feasible paths exercised / total feasible paths. It grows as 2^n, so scope it to high-risk logic and bound it with McCabe cyclomatic complexity (edges − nodes + 2).
- **Typical targets:** Statement ≥80% overall; Branch ≥70–80% on auth, payment, and permission modules; Path only for small, high-risk functions.
- **Common mistakes:** reporting statement coverage as branch coverage; ignoring short-circuit operators; chasing path coverage on a large function.

## Coverage Criteria Reference

| Criterion | Definition | Typical Target |
|-----------|------------|----------------|
| Requirement / AC coverage | ACs with ≥1 covering scenario / total ACs | 100% (Open items listed) |
| Dependency coverage | Confirmed/Inferred Dependency Map rows with scenarios per destination / total | 100% |
| Technique condition coverage | derived partitions/boundaries/rules/transitions/pairs covered / identified | 100% for Critical/High |
| Statement coverage ([WB]) | executed statements / total | ≥80% overall |
| Branch coverage ([WB]) | executed branch outcomes / total | ≥70–80% critical modules |
| Path coverage ([WB]) | feasible paths exercised / total | high-risk functions only |

## Scenario Category Patterns

### Positive
- Standard workflow completes; valid input gives the expected output; CRUD with valid data; each authorized role.

### Negative
- Invalid input rejected with the correct error; missing required fields caught; duplicates handled; insufficient permission denied.

### Edge Case
- Empty state; maximum capacity; concurrency / race conditions; special characters and Unicode; timeout and slow response.

### Security
- SQL injection / XSS on inputs and API parameters; unauthorized access; token manipulation and session expiry/revocation; data exposure in errors, logs, and URLs; cross-tenant isolation where applicable.

### Permission
- RBAC matrix (each role × each action), including direct URL/API; horizontal and vertical escalation; permission changes taking effect.

### Integration
- Cross-portal / cross-module data flow and consistency; cascade operations; event side effects (email, notification); API ↔ UI consistency; downstream failure or slowness.

### API
- Valid request; required/optional/missing/null/empty/malformed fields; schema and types; status codes and error body; authN/authZ; invalid or nonexistent IDs; duplicate/repeated requests and idempotency where documented; pagination/filter/sort.

### Regression
- Behavior adjacent to a changed area (same entity, shared fields, dependent views); each Dependency Map destination of a changed field.

### Per-Input-Type Deep Values
- **Text:** empty, whitespace-only, min-1/min/max/max+1 length, leading/trailing spaces, special chars, Unicode, emoji, HTML/script-shaped text
- **Number/currency:** min-1/min/max/max+1, zero, negative, decimal places, non-numeric, very large value
- **Email/phone/zip/URL:** valid formats, missing parts, invalid characters, max length, duplicate (if unique)
- **Date/time:** past/today/future rules, leap day, month end, 31 Feb, start > end, timezone display
- **Dropdown/enum:** each option, none selected, option disabled later
- **File:** allowed/disallowed type, renamed extension, max size and max+1, zero-byte, count limit

### Flow & Data Integrity Patterns
- Double-click / double-submit creates only one record.
- Cancel midway saves nothing; refresh/back mid-flow is handled.
- Session expiry mid-flow → re-login without data corruption.
- Save failure leaves no partial record and keeps user input.
- Saved data shows identically in list, detail, other portals, and reports.
- Concurrent edits of the same record by two users.

## Anti-Patterns

- **Stopping at Phase A**: the initial set is never final.
- **Over-detailed or environment-specific steps**: Test Steps are short and general (routes/screen names), with no environment URLs or real credentials. Full click-by-click cases belong to test-case-agent.
- **Ad-hoc scenarios with retrofitted technique labels**: derive by procedure.
- **Assuming shared data**: similarly named fields, all-portal visibility, and two-way sync must be proven or flagged.
- **Skipping security, permission, or API scenarios** for authenticated or API-backed features.
- **One negative per story**: every field, state, rule, endpoint, and action needs its own scenarios.
- **Happy-path-only flows**: skipping cancel, refresh, double-submit, session expiry, and save failure.
- **Merging scenarios that differ in role, portal, layer, state, or failure mode.**
- **Calling sampled coverage exhaustive**, or reporting one blended coverage percentage.
- **Guessing limits, messages, thresholds, or vulnerabilities**: log Open Questions instead.
- **Vague titles**: "Test login" is not a scenario; "User logs in with valid credentials and is redirected to dashboard" is.
