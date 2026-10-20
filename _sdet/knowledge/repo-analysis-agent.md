# Scanner — Repo Analysis Agent Knowledge Base

> This file stores accumulated learnings, custom rules, and patterns for Scanner.
> Updated as the agent gains experience across projects.

## Core Purpose
Scanner analyzes frontend and backend repositories to extract **structured testing intelligence**.
It does NOT generate test scripts — it produces up to 6 structured Markdown files (only those for the confirmed
FE / BE / FS scope) consumed by downstream agents. Procedure, evidence rules and quality gate: the YAML
(`critical_actions`, `output_standard`, `task_7_testability`, `change_impact`, `quality_gate`).

## 6 Output Documents
| # | File | Content | Consumed By |
|---|------|---------|-------------|
| 1 | `pages.md` | Application pages, routes, main UI components | Test Scenario Agent, Test Case Generator |
| 2 | `playwright-locators.md` | Playwright-friendly locators per page | Automation Agent, Test Case Generator |
| 3 | `ui-components.md` | Reusable components: forms, tables, modals, etc. | Automation Agent, Test Case Generator |
| 4 | `api-endpoints.md` | API endpoints with method, payload, response, auth | API Test Agent, Security Test Agent |
| 5 | `ui-api-mapping.md` | UI action → API call mapping + gaps (FS only) | Test Scenario Agent, Workflow Agent, Risk Analysis Agent |
| 6 | `user-flows.md` | End-to-end user flows (login, CRUD, search) | Test Scenario Agent, Automation Agent |

## Playwright Locator Priority
`data-testid` > role > text > CSS (last resort) — the full rule, including when `getByLabel` / `getByPlaceholder`
may be used (tier-3 text variants only), lives in YAML critical_actions "LOCATOR PRIORITY". Do not restate it here.

## Framework Detection Patterns
### Frontend
- **React**: Check `package.json` for `react`, `react-dom`. Routes in `<Route>`, `createBrowserRouter`
- **Next.js**: File-based routing in `app/` or `pages/` directories
- **Angular**: `@angular/core` in package.json. Routes in `RouterModule.forRoot()`
- **Vue**: `vue` in package.json. Routes in `createRouter()` or Nuxt `pages/`

### Backend
- **Express**: `express` in package.json. Routes via `router.get()`, `router.post()`
- **NestJS**: `@nestjs/core` in package.json. Routes via `@Controller()`, `@Get()`, `@Post()`
- **Django**: `django` in requirements.txt. Routes in `urlpatterns`
- **FastAPI**: `fastapi` in requirements.txt. Routes via `@app.get()`, `@router.post()`
- **Spring Boot**: `spring-boot` in pom.xml. Routes via `@RestController`, `@GetMapping`

## Custom Rules
- None yet — will be populated as patterns emerge.

## Learnings
- None yet — will be populated from project experience.

## Anti-Patterns
- Using fragile CSS selectors instead of Playwright semantic locators
- Guessing framework instead of reading config files
- Generating test scripts (not Scanner's responsibility)
- Missing UI-to-API mappings for form submissions
- Skipping auth requirements on endpoint documentation
- Ranking `getByLabel` / `getByPlaceholder` above `getByRole`, or inventing a `data-testid` the source does not render
- Calling an endpoint "unused" because the inspected frontend does not call it (other clients may)
- Presenting Inferred findings as Confirmed, or citing line numbers that were not read
- Creating empty documents for out-of-scope tasks just to have 6 files
