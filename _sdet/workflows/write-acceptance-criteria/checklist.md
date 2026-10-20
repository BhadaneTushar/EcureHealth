# Write Acceptance Criteria — Checklist

## Agent: Definer (Acceptance Criteria Agent)

### Inputs & Context
- [ ] Only missing inputs were requested (epic, story, destination)
- [ ] Publishing destination confirmed: Jira / User Stories Sheet / Both / Local Markdown — Jira not assumed
- [ ] Epic key validated against project-context.md; epic and story verified where Jira is needed
- [ ] Run mode decided: create / revise / append

### Requirements & Evidence
- [ ] Accessible sources reviewed (project-docs/, MOM, SRS, user stories, prior AC, designs, Jira)
- [ ] Inaccessible sources disclosed — no claim of reading what could not be opened
- [ ] Sources cited with real dates, timestamps, sections, FR-IDs or frame names
- [ ] Confirmed requirements separated from assumptions and open questions
- [ ] Conflicts recorded and raised — not silently resolved

### Business Logic & Workflow
- [ ] Impacted feature / module identified
- [ ] Impacted workflow identified (role, trigger, preceding and subsequent steps, resulting state)
- [ ] Confirmed business rules extracted and covered IN the acceptance criteria
- [ ] Dependencies and downstream effects covered where supported
- [ ] No unsupported business logic, validation, permission or message invented

### Acceptance Criteria Quality
- [ ] Summary follows the configured convention ("As a [Role], I should be able to [action]")
- [ ] Numbered `AC-{Story ID}.N — Title` sections (shared.md "Traceability IDs"; existing IDs kept, never renumbered) with bullets; no tables in AC; no Given/When/Then unless requested
- [ ] Each criterion specific, observable and testable, with confirmed terminology
- [ ] Positive, negative, validation and exception scenarios covered where relevant
- [ ] Existing valid AC retained; nothing duplicated; no removal without approval
- [ ] Unclear rules marked [Needs Clarification]
- [ ] Figma Design section only with a real design reference

### Approval Gate
- [ ] Complete draft + destination + target issue/row presented with accurate counts
- [ ] No Google Chat message sent unless the user asked for it and approved the exact text
- [ ] Explicit approval received before any Jira or sheet change (per story unless the batch was approved)

### Publishing
- [ ] Jira: MCP first, REST API fallback, local fallback; existing story updated rather than duplicated
- [ ] Jira description holds only AC sections + Figma link; unrelated content preserved
- [ ] `.jira-approved` flag created only after approval
- [ ] Sheet: correct row matched by User Story ID; AC column added only with approval; edited in place
- [ ] Sheet: no non-empty AC cell overwritten without approval; cell read back to verify
- [ ] Both: each destination verified and reported separately
- [ ] No credentials, tokens or auth headers printed or saved

### Output & Handoff
- [ ] Local artifact saved to `outputs/acceptance-criteria-agent/AC-{epic-key}-{date}.md`
- [ ] Business Logic, Context & Discussion, Related Requirements and Traceability Matrix included (local only)
- [ ] Publishing status recorded per destination; metrics match the document
- [ ] Next agent suggested (not invoked); open questions carried forward as open
