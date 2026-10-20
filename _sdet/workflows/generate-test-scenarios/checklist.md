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

### Scenario Quality — Conventions
- [ ] Scenario IDs follow SC-MODULE-NNN format per project-context.md conventions
- [ ] Every scenario has a risk priority (Critical/High/Medium/Low)
- [ ] Every scenario tagged with a test design technique (EP/BVA/DT/ST/UC/PW/EG/EX/CE/SY)
- [ ] No scenario contains detailed test steps (WHAT, not HOW)

### Traceability
- [ ] Traceability matrix links every scenario to its User Story ID
- [ ] Cross-story integration scenarios list ALL parent stories
- [ ] No orphan scenarios (empty User Story column) remain

### Output
- [ ] Markdown saved to outputs/test-scenario-agent/milestone-{N}/
- [ ] Google Sheet created — Summary tab first, then one tab per portal — with the 17 standard columns; no Excel/CSV files
- [ ] Summary tab shows a row per portal tab with Test Layer, Execution Status, Priority, Review Status, and Progress counts
- [ ] Review Status = Pending Review; Reviewer Comments, Status, JIRA Link, Comments blank on every row
- [ ] Google Sheet URL recorded in the Markdown and shown to the user
- [ ] Summary metrics presented to user
- [ ] Handoff to generate-test-cases (Scriptor) suggested
