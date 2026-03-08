# Create Test Strategy — Quality Gate Checklist

**Workflow:** create-test-strategy
**Agent:** Planner (QA Architect)
**Purpose:** Verify that the test strategy is complete, thorough, and ready for handoff.

---

## Code Analysis

- [ ] Frontend code structure analyzed (pages, components, routes, state management)
- [ ] Backend code structure analyzed (controllers, models, routes, middleware)
- [ ] All user-facing features identified and documented
- [ ] All API endpoints documented with HTTP methods and handlers
- [ ] Authentication/authorization flows mapped (login, registration, password reset, session handling)
- [ ] Third-party integrations identified (payment gateways, analytics, external APIs, etc.)

## Risk Assessment

- [ ] Risk levels assigned to all features (Critical / High / Medium / Low)
- [ ] Risk criteria documented (complexity, frequency, sensitivity, dependencies)
- [ ] Risk assessment matrix saved as `risk-matrix.md`
- [ ] Critical risk features have clear justification for their risk level

## Strategy Document

- [ ] Test strategy document uses template format (from `templates/test-strategy-template.md`)
- [ ] Scope section defines what is in-scope and out-of-scope
- [ ] Test types mapped per feature (Unit, Integration, E2E, API, Visual, Performance, Security)
- [ ] Priority matrix defined (P0 through P3)
- [ ] Feature-to-test mapping table included and saved as `feature-test-mapping.md`
- [ ] Risk assessment matrix included in the strategy document
- [ ] Test environment requirements defined (browsers, devices, database, external services)
- [ ] Test data requirements identified (seed data, dynamic data, sensitive data handling)
- [ ] Recommended test case counts provided per feature and category

## Output Quality

- [ ] Strategy document saved to `outputs/qa-architect/test-strategy-{project}-{date}.md`
- [ ] Risk matrix saved to `outputs/qa-architect/risk-matrix.md`
- [ ] Feature-test mapping saved to `outputs/qa-architect/feature-test-mapping.md`
- [ ] All output files are well-formatted markdown with proper tables

## Handoff

- [ ] Handoff notes prepared for downstream agents
- [ ] Key findings summarized for Scriptor (Test Case Generator)
- [ ] Automation priorities highlighted for Automator (Automation Agent)
- [ ] Assumptions and ambiguities documented for all downstream agents
- [ ] Recommended next agent identified (typically Scriptor)

---

**Gate Rule:** All items above must be checked before the strategy is considered complete. If any item cannot be completed, document the reason and flag it in the handoff notes.
