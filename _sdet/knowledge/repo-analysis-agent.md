# Scanner — Repo Analysis Agent Knowledge Base

> This file stores accumulated learnings, custom rules, and patterns for Scanner.
> Updated as the agent gains experience across projects.

## Core Purpose
Scanner analyzes frontend and backend repositories to extract **structured testing intelligence**.
It does NOT generate test scripts — it produces 6 structured Markdown files consumed by downstream agents.

## 6 Output Documents
| # | File | Content | Consumed By |
|---|------|---------|-------------|
| 1 | `pages.md` | Application pages, routes, main UI components | Test Scenario Agent, Test Case Generator |
| 2 | `playwright-locators.md` | Playwright-friendly locators per page | Automation Agent, Test Case Generator |
| 3 | `ui-components.md` | Reusable components: forms, tables, modals, etc. | Automation Agent, Test Case Generator |
| 4 | `api-endpoints.md` | API endpoints with method, payload, response, auth | API Test Agent, Security Test Agent |
| 5 | `ui-api-mapping.md` | UI action → API call mapping + gaps | Test Scenario Agent, Change Impact Agent |
| 6 | `user-flows.md` | End-to-end user flows (login, CRUD, search) | Test Scenario Agent, Automation Agent |

## Playwright Locator Priority (STRICT ORDER — authoritative rule: YAML critical_actions "LOCATOR PRIORITY"; same order as automation/CLAUDE.md)
1. `page.getByTestId()` — elements with data-testid
2. `page.getByRole()` — buttons, links, headings, textboxes, checkboxes
3. `page.getByLabel()` / `page.getByPlaceholder()` / `page.getByText()` — labelled inputs, placeholder text, text content
4. `page.locator()` — CSS/XPath as last resort only

**NEVER use fragile CSS selectors** like `div > div > span.classname`.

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
