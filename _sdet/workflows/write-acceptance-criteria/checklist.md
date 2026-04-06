# Write Acceptance Criteria — Checklist

## Agent: Definer (Acceptance Criteria Agent)

### Input Collection
- [ ] Epic key collected and validated against project-context.md
- [ ] User story details collected (title, role, goal, benefit)
- [ ] Screenshots/screens noted for inline referencing (if provided)

### Research & Context Gathering
- [ ] project-context.md loaded for portal names, roles, and conventions
- [ ] project-docs/ searched for relevant client documents and transcripts
- [ ] outputs/mom-agent/ searched for meeting discussions and decisions
- [ ] outputs/srs-agent/ searched for formal requirements and business rules
- [ ] outputs/user-stories-agent/ checked for existing related stories
- [ ] Research summary presented to user

### User Story Draft
- [ ] User story follows "As a [role], I want [goal], so that [benefit]" format
- [ ] Role is a real persona from the project
- [ ] Goal is specific and actionable
- [ ] Benefit articulates real business value

### Acceptance Criteria Draft
- [ ] AC written in bullet point format (not Given/When/Then, not tables)
- [ ] Every AC bullet is independently testable by QA
- [ ] Happy path covered
- [ ] Key edge cases and validations included
- [ ] Error handling and error messages specified
- [ ] Context & Discussion section includes dates and source file references
- [ ] Screen references included inline where relevant
- [ ] Related requirements (FR-IDs, existing stories) linked

### User Approval
- [ ] Complete draft presented to user for review
- [ ] Google Chat webhook notification sent (if configured)
- [ ] User explicitly approved before writing to Jira

### Jira Integration
- [ ] Jira stories created under the correct epic
- [ ] Issue type set to Story
- [ ] Description contains full AC content
- [ ] Epic link set correctly
- [ ] Jira ticket keys reported to user

### Output
- [ ] AC document saved to outputs/acceptance-criteria-agent/
- [ ] Summary table included with metrics
