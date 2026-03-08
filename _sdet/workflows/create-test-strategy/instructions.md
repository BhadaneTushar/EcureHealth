# Create Test Strategy — Execution Instructions

**Workflow:** create-test-strategy
**Agent:** Planner (QA Architect)
**Purpose:** Analyze application code and produce a comprehensive, risk-driven test strategy.

---

## Step 1: Project Discovery

Before analyzing code, understand the project at a high level.

1. Read the project `README.md` (if it exists) to understand:
   - What the application does
   - Tech stack (frontend framework, backend framework, database, etc.)
   - How to run the application locally
   - Deployment model (monolith, microservices, serverless, etc.)
2. Read `project-context.md` (if it exists) for SDET-specific context.
3. Read `package.json` files to identify dependencies and frameworks.
4. Note the `app_description` input if provided by the user.

**Output of this step:** A mental model of the application's purpose, architecture, and tech stack.

---

## Step 2: Code Analysis

Perform a thorough analysis of both frontend and backend codebases.

### Frontend Analysis

1. Read the directory structure under `frontend_path`.
2. Identify and document:
   - **Pages/Routes:** All navigable pages and their URL patterns.
   - **Components:** Reusable UI components, especially forms and interactive elements.
   - **State Management:** Redux, Context API, Zustand, or other state solutions.
   - **API Calls:** All HTTP requests made from the frontend (services, hooks, API layers).
   - **Authentication UI:** Login, registration, password reset, session handling.
   - **Form Validations:** Client-side validation rules and error messages.
   - **Third-Party Integrations:** Payment gateways, analytics, maps, social login, etc.

### Backend Analysis

1. Read the directory structure under `backend_path`.
2. Identify and document:
   - **API Endpoints:** All routes, their HTTP methods, and handlers.
   - **Controllers/Handlers:** Business logic for each endpoint.
   - **Models/Schemas:** Database models, their relationships, and constraints.
   - **Middleware:** Authentication, authorization, rate limiting, validation, logging.
   - **Services:** Business logic layers, external API integrations.
   - **Database Operations:** CRUD operations, complex queries, transactions.
   - **Error Handling:** How errors are caught, formatted, and returned.

**Output of this step:** A complete inventory of frontend pages, backend endpoints, and their interconnections.

---

## Step 3: Feature Inventory

Create a comprehensive list of all testable features.

1. **User-Facing Features:** List every feature a user can interact with (login, registration, dashboard, CRUD operations, search, filtering, etc.).
2. **Admin Features:** List admin-only features (user management, settings, reporting, etc.).
3. **Critical Flows:** Identify end-to-end user journeys that span multiple features (e.g., registration -> email verification -> login -> dashboard -> create record).
4. **Data Input Points:** List all forms, search bars, file uploads, and other data entry points.
5. **Background Processes:** Identify any cron jobs, queues, webhooks, or event-driven processes.

Present the feature inventory as a structured table:

| # | Feature | Type | Pages/Endpoints | Data Input | Priority |
|---|---------|------|-----------------|------------|----------|
| 1 | User Login | Auth | /login, POST /api/auth/login | Email, Password | Critical |

---

## Step 4: Risk Assessment

Rate every feature by risk level using these criteria:

| Risk Level | Criteria | Examples |
|------------|----------|----------|
| **Critical** | Data loss, security breach, payment failure, auth bypass | Payment processing, login/auth, data deletion, password reset |
| **High** | Core business logic failure, frequently used features, data mutations | CRUD operations, user profile, search, primary workflows |
| **Medium** | Secondary features, display logic, filtering/sorting | Dashboard widgets, report filters, notifications, settings |
| **Low** | Static content, cosmetic elements, rarely used features | About page, tooltips, footer links, help text |

For each feature, assess:
- **Complexity:** How much logic is involved?
- **Frequency of Use:** How often do users interact with it?
- **Sensitivity:** Does it handle personal data, payments, or credentials?
- **Third-Party Dependencies:** Does it rely on external services?
- **Change Frequency:** How often is this code modified?

Generate a **Risk Assessment Matrix** and save it as `risk-matrix.md`.

---

## Step 5: Strategy Document

Create the test strategy document using the `templates/test-strategy-template.md` format (if available). Include these sections:

### 5.1 Scope
- **In Scope:** All features, endpoints, and flows that will be tested.
- **Out of Scope:** Features, third-party services, or areas explicitly excluded (with justification).

### 5.2 Test Types per Feature
Map each feature to the appropriate test types:

| Feature | Unit | Integration | E2E | API | Visual | Performance | Security |
|---------|------|-------------|-----|-----|--------|-------------|----------|
| Login   |      | X           | X   | X   |        |             | X        |

### 5.3 Priority Matrix
Define the testing order based on risk:
1. **P0 (Immediate):** Critical risk features — test first.
2. **P1 (High):** High risk features — test after P0.
3. **P2 (Standard):** Medium risk features — test in normal cycle.
4. **P3 (Low):** Low risk features — test if time permits.

### 5.4 Environment Requirements
- Required environments (dev, staging, production-like).
- Browser/device matrix for E2E tests.
- Database setup and seed data requirements.
- External service mocks or sandbox accounts needed.

### 5.5 Test Data Requirements
- What test data is needed per feature.
- Whether data can be generated dynamically or needs seeding.
- Sensitive data handling (anonymization, test accounts).

### 5.6 Estimated Test Counts
Provide estimated test case counts per feature and category:

| Feature | Positive | Negative | Edge | Security | Total |
|---------|----------|----------|------|----------|-------|
| Login   | 3        | 4        | 2    | 2        | 11    |

---

## Step 6: Output

Save all outputs to `outputs/qa-architect/`:

1. **`test-strategy-{project}-{date}.md`** — The complete test strategy document.
2. **`risk-matrix.md`** — The risk assessment matrix with all features rated.
3. **`feature-test-mapping.md`** — Feature-to-test-type mapping table with estimated counts.

### Handoff Notes

Include a handoff section at the end of the strategy document with:
- Summary of key findings for downstream agents.
- Recommended next agent: **Scriptor (Test Case Generator)** to generate detailed test cases.
- Specific areas to highlight for the automation agent (Automator).
- Any ambiguities, assumptions, or risks that downstream agents should be aware of.

---

## Scale-Aware Behavior

Adjust depth based on the active scale profile:

- **Quick:** Top 3 risks only. 3-5 test areas. Skip environment and data sections. Produce a condensed strategy with risk highlights and key recommendations.
- **Standard:** Full risk matrix. All test types. Complete strategy document. Include feature-to-test mapping, environment requirements, and handoff notes.
- **Enterprise:** Full matrix + compliance mapping + threat model. Include security, performance, and accessibility sections. Add regulatory considerations, SLA requirements, and detailed environment architecture. Produce comprehensive handoff packages for all downstream agents.
