# Project Context

> This file is loaded by ALL SDET agents to maintain consistency across the QA lifecycle.
> Copy this template to `project-context.md` in the project root and fill in your values.

## Project Info

- **Name**: [Project Name]
- **Description**: [Brief description of the application]
- **Repository**: [Git URL]
- **Team**: [Team name or organization]

## Tech Stack

- **Frontend**: [React/Vue/Angular/Next.js/etc] [version]
- **Backend**: [Node.js/Django/Spring Boot/etc] [version]
- **Database**: [PostgreSQL/MongoDB/MySQL/etc]
- **API Style**: [REST/GraphQL/gRPC]
- **Auth**: [JWT/Session/OAuth2/SAML]
- **Hosting**: [AWS/Azure/GCP/Vercel/etc]

## URLs & Environments

| Environment | URL | Notes |
|-------------|-----|-------|
| Local | http://localhost:3000 | Development |
| QA | [QA URL] | Testing |
| Staging | [Staging URL] | Pre-production |
| Production | [Prod URL] | Live (read-only for testing) |
| API Base | [API URL] | Backend API |

## Test Credentials

| Role | Email | Password | Notes |
|------|-------|----------|-------|
| Test User | testuser@example.com | TestPass123! | Standard user |
| Admin | admin@example.com | AdminPass123! | Full access |
| Read-Only | viewer@example.com | ViewPass123! | View-only role |

## Conventions

- **Locator Strategy**: data-testid > getByRole > getByText > CSS selectors
- **Required API Headers**: [e.g., X-Tenant-ID — value from `.env` TENANT_ID; leave blank if none] (agents send these on direct API calls)
- **Test Case IDs**: TC-MODULE-NNN (e.g., TC-AUTH-001)
- **Bug IDs**: BUG-MODULE-NNN (e.g., BUG-CART-003)
- **User Story IDs**: EPIC-MODULE / EPIC-ID-US-NNN (e.g. EPIC-AUTH-US-001) — existing IDs in the sheet/Jira are used verbatim
- **Acceptance Criterion IDs**: AC-{User Story ID}.N (e.g. AC-EPIC-AUTH-US-001.2) — parent story = the ID without `AC-` and `.N`; never renumbered (`_sdet/knowledge/shared.md` → Traceability IDs)
- **Test Scenario IDs**: TS-MODULE-NNN (e.g. TS-AUTH-002) — each cites `<Story ID> · <AC ID>`
- **Requirement IDs**: FR-MODULE-NNN / NFR-CATEGORY-NNN (SRS Agent) · REQ-MODULE-NNN (Requirements Agent)
- **Requirements Source Authority**: [which source governs when sources conflict, e.g. signed-off client spec > approved requirements-spec > latest discovery MOM; and the change-control rule for overriding an approved requirement — leave blank if undefined; the Requirements Agent then keeps conflicts Unresolved]
- **Branch Strategy**: [git flow / trunk-based / feature branches]
- **Code Style**: [ESLint config / Prettier / etc]

## Critical Rules

> Project-specific rules that ALL agents must follow. Add your own below.

- [e.g., "Never test against production database"]
- [e.g., "All test data must be cleaned up after test runs"]
- [e.g., "Use staging environment for tests, not QA"]

## Jira / Project Management

- **Project Key**: [PROJ]
- **Bug Workflow**: Open → In Progress → Ready for Testing → Done
- **Bug Status Mapping**: [optional — Status=category · …, categories open | in_progress | ready_for_testing | completed; default maps the workflow names above]
- **Bug Reopened Status**: [optional — e.g. Reopened]
- **Bug Severity Field**: [optional — Jira field id holding S0–S3 severity, e.g. customfield_10050]
- **Bug Age SLA (days)**: [optional — e.g. Highest=3 · High=7 · Medium=14 · Low=30]
- **Release Field**: [optional — default fixVersions]
- **Timezone**: [optional — IANA zone for bug dates, e.g. Asia/Kolkata; default UTC]
- **Sprint Duration**: [2 weeks]

## Release Notes

- **Project Manager**: [name]
- **Development Lead**: [name]
- **QA Lead**: [name]
- **Design Lead**: [name]
- **Release Notes Folder**: [Google Drive folder URL for release-note Google Docs, or "My Drive"]

## Current Phase

> Check the box for your current project phase. Agents use this to provide contextual guidance.

- [ ] Discovery (MOM, User Stories, SRS)
- [ ] Planning (Test Strategy, Risk Assessment)
- [ ] Test Design (Test Cases, Test Data)
- [ ] Automation (E2E Tests)
- [ ] Execution (Bug Reporting, Retesting, Release)
