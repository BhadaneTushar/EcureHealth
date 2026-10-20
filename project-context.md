# Project Context

> This file is loaded by ALL SDET agents to maintain consistency across the QA lifecycle.
> This is the GENERAL HEALTHCARE TEMPLATE — when a new project starts, copy this folder,
> then fill in every [bracketed] value below before running any agent.

## Project Info

- **Name**: [Project Name]
- **Description**: [Brief description — e.g., "Healthcare EMR / practice management web application for a multi-specialty clinic"]
- **Repository**: [Frontend Git URL] / [Backend Git URL]
- **Team**: [Team name or organization]
- **Client**: [Client name]

## Tech Stack

- **Frontend**: [React/Vue/Angular/Next.js/etc] [version] — local path: [path to cloned FE repo]
- **Backend**: [Node.js/Django/Spring Boot/etc] [version] — local path: [path to cloned BE repo]
- **Database**: [PostgreSQL/MongoDB/MySQL/etc]
- **API Style**: [REST/GraphQL/gRPC]
- **Auth**: [JWT/Session/OAuth2/SAML]
- **Hosting**: [AWS/Azure/GCP/Vercel/etc]

## URLs & Environments

| Environment | URL                   | Notes                        |
| ----------- | --------------------- | ---------------------------- |
| Local       | http://localhost:3000 | Development                  |
| QA          | [QA URL]              | Testing                      |
| Staging     | [Staging URL]         | Pre-production               |
| Production  | [Prod URL]            | Live (read-only for testing) |
| API Base    | [API URL]             | Backend API                  |

- **Deployed branch** (what QA runs; agents read source from here, e.g. `git show <branch>:<file>`): [e.g. origin/qa]

## Test Credentials

> NEVER put real passwords in this file — reference `.env` keys and keep values in `automation/.env` (never committed).

| Role           | Email                        | Password                        | Notes                               |
| -------------- | ---------------------------- | ------------------------------- | ----------------------------------- |
| Provider       | `process.env.PROVIDER_EMAIL` | `process.env.PROVIDER_PASSWORD` | Rendering provider                  |
| Clinical Staff | `process.env.STAFF_EMAIL`    | `process.env.STAFF_PASSWORD`    | Nurse / attending staff             |
| Admin          | `process.env.ADMIN_EMAIL`    | `process.env.ADMIN_PASSWORD`    | Full access                         |
| Patient        | `process.env.PATIENT_EMAIL`  | `process.env.PATIENT_PASSWORD`  | Patient-facing role (if applicable) |

## Portals

> Define your application's portals/platforms here. Once set, ALL agents use these names consistently.
> Common healthcare portals shown as examples — add or remove per project.

| Portal Name                | Type   | Description                                          |
| -------------------------- | ------ | ---------------------------------------------------- |
| [e.g., Super Admin Portal] | Web    | [Admin management portal]                            |
| [e.g., Provider Portal]    | Web    | [Provider-facing portal — encounters, notes, orders] |
| [e.g., Patient App]        | Mobile | [Patient-facing mobile app]                          |
| [e.g., Nurse App]          | Mobile | [Nurse-facing mobile app]                            |

## Key Modules

> List the application's functional modules here — agents use these for ID prefixes (TC-MODULE-NNN)
> and coverage planning. Typical healthcare examples:

- **AUTH** — Login, roles, session handling
- **[PAT]** — [Patient management / demographics]
- **[APPT]** — [Scheduling / appointments]
- **[ENC]** — [Encounters / visits]
- **[NOTES]** — [Clinical documentation]
- **[PA]** — [Prior authorization]
- **[CLAIMS]** — [Billing / claims]
- **[INS]** — [Insurance management]

## Conventions

- **Locator Strategy**: data-testid > getByRole > getByText > CSS selectors
- **Test Case IDs**: TC-MODULE-NNN (e.g., TC-AUTH-001)
- **Bug IDs**: BUG-MODULE-NNN (e.g., BUG-APPT-003)
- **User Story IDs**: EPIC-MODULE / EPIC-ID-US-NNN
- **User Story Sheet**: [Google Sheet URL of the existing user-story inventory — primary record for the User Stories Agent]
- **Roles per Portal**: [e.g., Provider Portal — Staff, Clinician, Clinician Admin, Biller] (user stories name these roles, never an umbrella term)
- **Requirement IDs**: FR-MODULE-NNN / NFR-CATEGORY-NNN
- **Bug Severity / Priority / Pass Rate**: one canonical scale for all agents, defined in `_sdet/knowledge/shared.md`
- **Branch Strategy**: [git flow / trunk-based / feature branches]
- **Code Style**: [ESLint config / Prettier / etc]

## Critical Rules

> Healthcare defaults — keep these in every project; add project-specific rules below.

- Never test against the production database.
- Treat ALL patient data as PHI — never commit, log, or screenshot real patient data (HIPAA). Use synthetic test data only.
- All test data must be cleaned up after test runs.
- Never hardcode credentials — always `process.env` via `.env`.
- Never use `page.waitForTimeout()` — use Playwright auto-waiting.
- [Add project-specific rules here]

## Jira / Project Management

- **Project Key**: [PROJ]
- **Bug Workflow**: Open → In Progress → Ready for Testing → Done
- **Sprint Duration**: [2 weeks]

## Scenario Runner

- Command: `/scenario-runner-agent <sheet URL | .xlsx path> [tab]`
- Scenario workbook: [Google Sheet URL or .xlsx path] (one tab per module)
- Environment: [QA URL] only · timezone [e.g. Asia/Kolkata] · UI-only verdicts
- Helpers: `automation/scripts/scenario-runner/sheet.js` (sheet I/O), `session.js` (role logins from `automation/.env`), `failed-json.js`
- App notes (role accounts, routes, quirks): `automation/scripts/scenario-runner/APP-NOTES.md`
- Output for bug reporting: `outputs/scenario-runner-agent/<tab>-<date>/failed-scenarios.md` → give it to `/bug-report-agent` (Runner never writes to Jira)

## Agent System

- **Version**: SDET v4.1, with **67 agents** in 6 categories. The registry is `_sdet/agents/agent-manifest.yaml`.
- **Merged agents** (the old commands still work as aliases; outputs go to the destination agent's folder):

| Old command                                                                                      | Use instead                                             |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `/boundary-test-agent`, `/equivalence-agent`, `/decision-table-agent`, `/state-transition-agent` | `/test-design-agent` `[BVA]` / `[EP]` / `[DT]` / `[ST]` |
| `/stress-test-agent`, `/spike-test-agent`, `/soak-test-agent`                                    | `/load-test-agent` `[ST]` / `[SK]` / `[SO]`             |
| `/swagger-agent`                                                                                 | `/api-analysis-agent` `[SPEC]`                          |
| `/simple-bug-report-agent`                                                                       | `/bug-report-agent` `[QB]` (Quick Bug)                  |

## Current Phase

> Check the box for your current project phase. Agents use this to provide contextual guidance.

- [ ] Discovery (MOM, User Stories, SRS)
- [ ] Planning (Test Strategy, Risk Assessment)
- [ ] Test Design (Test Cases, Test Data)
- [ ] Automation (E2E Tests)
- [ ] Execution (Bug Reporting, Retesting, Release)
