# Run Scenario Sheet — Checklist

## Agent: Runner (Scenario Runner Agent)

### Phase 0: Prerequisites
- [ ] sheet.js and session.js present
- [ ] Sheet tabs listed successfully
- [ ] QA login page reachable
- [ ] Required role logins succeed

### Phase 1: Load Scenarios
- [ ] Correct tab resolved
- [ ] scenarios.json written
- [ ] Resume checked (existing results.json)

### Phase 2: Plan
- [ ] Scenarios grouped by role / precondition

### Phase 3: Execute
- [ ] Every scenario executed (none left without a verdict)
- [ ] Every sub-point of each scenario checked
- [ ] Screenshot + exact UI text captured for every Fail
- [ ] Credentials never appeared in a tool call or message
- [ ] Checkpoint written to the sheet every 10 scenarios
- [ ] Created data recorded

### Phase 4: OTP / Email-Dependent
- [ ] User asked once about supplying codes
- [ ] Codes requested one at a time; scenarios re-run

### Phase 5: Record Results
- [ ] Status = bare dropdown value for every executed row
- [ ] Comments only on non-Pass rows; Pass rows have no comment
- [ ] No other column changed
- [ ] report.md written

### Phase 6: Failed Scenarios Summary
- [ ] Every Fail row included in failed-scenarios.md / .json
- [ ] Each block has steps, expected, actual (exact UI text), role, evidence, related Jira
- [ ] All evidence paths exist
- [ ] Jira used read-only (no issue created or edited)
- [ ] Full failed list shown to the user with the file path

### Phase 7: Summary
- [ ] Totals, failed count, file paths, blockers and created data presented
