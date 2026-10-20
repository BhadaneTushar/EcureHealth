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
- **Required API Headers**: [e.g., X-Tenant-ID — value from `.env` TENANT_ID; leave blank if none] (agents send these on direct API calls)
- **Test Case IDs**: TC-MODULE-NNN (e.g., TC-AUTH-001)
- **Bug IDs**: BUG-MODULE-NNN (e.g., BUG-APPT-003)
- **User Story IDs**: EPIC-MODULE / EPIC-ID-US-NNN (e.g. EPIC-AUTH-US-001) — existing IDs in the sheet/Jira are used verbatim
- **Acceptance Criterion IDs**: AC-{User Story ID}.N (e.g. AC-EPIC-AUTH-US-001.2) — parent story = the ID without `AC-` and `.N`; never renumbered (`_sdet/knowledge/shared.md` → Traceability IDs)
- **Test Scenario IDs**: TS-MODULE-NNN (e.g. TS-AUTH-002) — each cites `<Story ID> · <AC ID>`
- **User Story Sheet**: [Google Sheet URL of the existing user-story inventory — primary record for the User Stories Agent]
- **Roles per Portal**: [e.g., Provider Portal — Staff, Clinician, Clinician Admin, Biller] (user stories name these roles, never an umbrella term)
- **Requirement IDs**: FR-MODULE-NNN / NFR-CATEGORY-NNN (SRS Agent) · REQ-MODULE-NNN (Requirements Agent)
- **Requirements Source Authority**: [which source governs when sources conflict, e.g. signed-off client spec > approved requirements-spec > latest discovery MOM; and the change-control rule for overriding an approved requirement — leave blank if undefined; the Requirements Agent then keeps conflicts Unresolved]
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

## Scenario Runner

- Command: `/scenario-runner-agent <Google Sheet URL with #gid=> [tab]`
- Scenario workbook: [Google Sheet URL] (one tab per module; Google Sheets only, read and written through the local `.gdrive-mcp` OAuth)
- Environment: [QA URL] only · timezone [e.g. Asia/Kolkata] · UI-only verdicts
- Helpers: `automation/scripts/scenario-runner/sheet.js` (sheet I/O, verified writes, approved step updates), `session.js` (role logins from `automation/.env`), `kit.js` (readiness, diagnosis, bounded retry, evidence), `results.js`, `steps.js`, `report.js`, `failed-json.js`
- Runner settings (`automation/.env`, optional): `RUNNER_READY_SELECTOR`, `RUNNER_LOADING_SELECTOR`, `RUNNER_APP_ERROR_TEXT`, `RUNNER_READY_TIMEOUT` (15000), `RUNNER_CHECK_TIMEOUT` (8000), `RUNNER_NAV_TIMEOUT` (30000), `RUNNER_MAX_RETRIES` (1 = one retry, 0 = none; hard cap 1), `RUNNER_TRACE` (off | on-failure)
- App notes (role accounts, readiness indicators, routes, quirks): `automation/scripts/scenario-runner/APP-NOTES.md`
- Step updates: written to the sheet's Steps cell only after explicit approval (`step-updates.json` in the run folder)
- Output for bug reporting: `outputs/scenario-runner-agent/<tab>-<date>/failed-scenarios.md` → give it to `/bug-report-agent` (Runner never writes to Jira)

## Agent System

- **Version**: SDET v4.1, with **66 agents** in 6 categories. The registry is `_sdet/agents/agent-manifest.yaml`.
- **Merged agents** (one command per agent; the old commands were removed, so run the destination agent in the mode shown. Outputs go to the destination agent's folder):

| Removed command                                                                                  | Use instead                                               |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| `/boundary-test-agent`, `/equivalence-agent`, `/decision-table-agent`, `/state-transition-agent` | `/test-scenario-agent` `[BVA]` / `[EP]` / `[DT]` / `[ST]` |
| `/stress-test-agent`, `/spike-test-agent`, `/soak-test-agent`                                    | `/load-test-agent` `[ST]` / `[SK]` / `[SO]`               |
| `/swagger-agent`                                                                                 | `/api-analysis-agent` `[SPEC]`                            |
| `/simple-bug-report-agent`                                                                       | `/bug-report-agent` `[QB]` (Quick Bug)                    |

## Current Phase

> Check the box for your current project phase. Agents use this to provide contextual guidance.

- [ ] Discovery (MOM, User Stories, SRS)
- [ ] Planning (Test Strategy, Risk Assessment)
- [ ] Test Design (Test Cases, Test Data)
- [ ] Automation (E2E Tests)
- [ ] Execution (Bug Reporting, Retesting, Release)
