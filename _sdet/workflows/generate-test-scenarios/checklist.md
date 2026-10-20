# Generate Test Scenarios — Checklist

## Agent: Strategist (Test Scenario Agent)

### Source Artifacts
- [ ] outputs/ scanned for SRS, user stories, acceptance criteria, repo analysis
- [ ] project-context.md loaded (portals, ID conventions)
- [ ] User confirmed source artifacts and scope

### Module Inventory
- [ ] Module inventory built with portal, features, and risk level per module
- [ ] User story list loaded — stories drive the scenario loop
- [ ] Cross-module dependencies identified for integration scenarios
- [ ] Shared Data and Dependency Map built (source, destinations, source of truth, mapping, direction, permissions, status Confirmed/Inferred/Unresolved); every Confirmed/Inferred row has scenarios per destination
- [ ] No shared source, all-portal visibility, or two-way sync assumed without evidence

### Scenario Quality — Coverage
- [ ] Every requirement/user story traced to at least one scenario
- [ ] Every story has at least one Positive scenario
- [ ] Negative and Edge coverage present where the story warrants it (skips documented)
- [ ] Security and Permission scenarios included for all authenticated features
- [ ] Test Surface Map built per story; no empty "Covered By" cell (N/A items have a reason)
- [ ] Every input field has EP + BVA (+ format, characters, duplicate) scenarios
- [ ] Every stateful element has valid AND invalid transition scenarios; every multi-condition rule has decision-table coverage
- [ ] Every create/update action has flow-interruption scenarios (double submit, cancel, refresh/back, session expiry, save failure)
- [ ] Deep Coverage Audit run and gaps fixed; unknown limits/messages logged as Open Questions

- [ ] Every category in the Category Applicability Checklist evaluated per story; N/A categories have a reason
- [ ] API scenarios (valid, missing/null/malformed, schema, status codes, authN/authZ, invalid IDs, duplicates) for every in-scope endpoint with a contract

### Phase B — Test Design & Optimization
- [ ] Technique Selection table: every technique cites a feature trait and evidence; conditions derived mechanically
- [ ] Missing scenarios added beyond the happy path; non-exhaustive combinations recorded in the Combinatorial Reduction Log and labelled sampled
- [ ] Coverage evaluated per dimension (12, +white-box in [WB]) with missing items named
- [ ] Duplicates merged only when all distinguishing attributes match; Optimization Log records survivor + preserved story/AC IDs
- [ ] Final Coverage Audit: every AC, map row, technique condition, and dependency row is Covered / Not Applicable / Open; resolvable gaps fixed
- [ ] No undocumented rule, limit, message, threshold, relationship, or vulnerability invented — all in Open Questions

### Scenario Quality — Conventions
- [ ] Scenario IDs follow TS-MODULE-NNN format per project-context.md conventions
- [ ] Every scenario has a risk priority (Critical/High/Medium/Low)
- [ ] Every scenario tagged with a test design technique (EP/BVA/DT/ST/UC/PW/EG/EX/CE/SY)
- [ ] Every scenario has short, general numbered Test Steps (routes/screen names; no environment URLs or real credentials) and numbered Expected Results

### Traceability
- [ ] Traceability matrix links every scenario to its User Story ID
- [ ] Cross-story integration scenarios list ALL parent stories
- [ ] No orphan scenarios: every sheet row and Markdown row has a User Story (US + AC ID) — gsheet.js refuses rows without it

### Output
- [ ] Markdown saved to outputs/test-scenario-agent/milestone-{N}/
- [ ] Google Sheet created — Summary tab first, then one tab per portal — with the 16 standard columns (Scenario ID, Sub-Module, User Story, Scenario Category, Test Scenario, Pre-Conditions, Test Steps, Test Data, Expected Result, Test Layer, API Endpoint, Priority, Automation Feasibility, Status, JIRA Link, Comments); no Excel/CSV files
- [ ] Summary tab shows a row per portal tab with Test Layer, Scenario Category, Automation Feasibility, Execution Status, Priority, and Progress counts
- [ ] Status, JIRA Link, Comments blank on every row; Automation Feasibility set (Automatable / Partially Automatable / Manual)
- [ ] Google Sheet URL recorded in the Markdown and shown to the user
- [ ] Summary metrics presented to user (Phase A → Phase B scenario flow, Covered / N/A / Open per dimension, remaining risks)
- [ ] Handoff to generate-test-cases (Scriptor) suggested
