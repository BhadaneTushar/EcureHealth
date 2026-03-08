# Write Automation Tests — Execution Instructions

**Workflow:** write-automation-tests
**Agent:** Automator (Automation Agent)
**Purpose:** Create Playwright E2E automation tests using the Page Object Model (POM) design pattern.

---

## Step 1: Framework Setup Check

Verify that the automation framework is properly configured before writing any tests.

### 1.1 Check Directory Structure
Verify the `automation/` directory exists with the expected structure:
```
automation/
├── package.json
├── playwright.config.js
├── .env
├── .env.example
├── tests/
│   ├── e2e/           # End-to-end test files
│   ├── api/           # API test files
│   └── visual/        # Visual regression tests
├── pages/             # Page Object Model classes
│   ├── BasePage.js    # Base page with common methods
│   └── [Page].js      # One file per page
├── fixtures/          # Custom fixtures & test data
│   ├── test-data.js
│   └── auth.setup.js
├── utils/             # Helper utilities
│   ├── helpers.js
│   └── api-helpers.js
└── reports/           # Generated reports (gitignored)
```

### 1.2 Verify Dependencies
Check `package.json` for required dependencies:
- `@playwright/test` (core framework)
- `dotenv` (environment variables)
- `@faker-js/faker` (dynamic test data, optional)

If `node_modules/` is missing, run `npm install` in the `automation/` directory.

### 1.3 Verify Configuration
Check `playwright.config.js` for:
- Base URL configuration (using environment variable).
- Browser projects (Chromium at minimum).
- Reporter configuration (HTML reporter).
- Timeout settings.
- Test directory pointing to `tests/`.

### 1.4 Verify Environment Variables
Check `.env` file for required variables:
- `BASE_URL` or `APP_URL` — the application URL.
- `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` (if auth is required).
- Any other app-specific variables.

If `.env` is missing, create it from `.env.example` and ask the user for values.

---

## Step 2: Identify Page Objects

Analyze the application to determine which page objects are needed.

### 2.1 Mode A (Exploratory)
If `mode` is "A":
1. Use the provided `app_url` and `credentials` to explore the application.
2. Run the site explorer: `cd automation && node explorer/site-explorer.js --url <URL> --email <EMAIL> --password <PASSWORD>`
3. Read the exploration report at `outputs/automation-agent/exploration-report.json`.
4. List all discovered pages, forms, and interactive elements.
5. Map each page to a page object class.

**CRITICAL:** If login fails, STOP immediately. Capture the screenshot and backend logs, save the failure report, and present the diagnostic to the user. Do NOT continue with any further automation work until the user provides corrected information and a successful re-run.

### 2.2 Mode B (Direct)
If `mode` is "B":
1. Read the frontend source code at `source_code` path.
2. Identify all pages/routes in the application.
3. For each page, identify:
   - Interactive elements (buttons, links, inputs, dropdowns, modals).
   - `data-testid` attributes (preferred selectors).
   - ARIA roles and labels.
   - Text content of interactive elements.
4. Map each page to a page object class.

### 2.3 Read Existing Test Cases (if available)
If `test_cases` path is provided:
1. Read the test cases from Scriptor (Test Case Generator).
2. Identify which pages and features are covered.
3. Align page objects and test specs with the existing test case structure.

---

## Step 3: Create Page Objects

Create one page object file per page in `automation/pages/`.

### 3.1 BasePage.js
If `BasePage.js` does not already exist, create it with common methods:
- `constructor(page)` — stores the Playwright page instance.
- `goto(path)` — navigates to a relative path.
- `waitForPageLoad()` — waits for network idle.
- `getTitle()` — returns the page title.
- `takeScreenshot(name)` — captures a screenshot.
- Common assertion helpers used across pages.

### 3.2 Individual Page Objects
For each page under test, create a page object file:
- **File name:** `PageName.js` (PascalCase).
- **Constructor:** Accept `page` parameter, define all locators.
- **Locator priority order:**
  1. `page.getByTestId('...')` — data-testid attributes (most stable).
  2. `page.getByRole('...', { name: '...' })` — ARIA roles (accessible).
  3. `page.getByText('...')` / `page.getByLabel('...')` — visible text.
  4. `page.locator('css-selector')` — CSS selectors (last resort).
- **Action methods:** One method per user action (login, fillForm, submitForm, etc.).
- **Assertion helpers:** Methods that return element states for test assertions.
- Add JSDoc comments for all public methods.

---

## Step 4: Write Test Files

Create one test file per feature in `automation/tests/e2e/`.

### 4.1 File Naming
- Format: `feature-name.spec.js`
- Examples: `login.spec.js`, `user-management.spec.js`, `checkout.spec.js`

### 4.2 Test Structure
```javascript
const { test, expect } = require('@playwright/test');
const { PageName } = require('../../pages/PageName');

test.describe('Feature Name', () => {

  test.beforeEach(async ({ page }) => {
    // Common setup for all tests in this block
  });

  test('should [expected behavior] when [condition]', async ({ page }) => {
    // Arrange: set up page objects and test data
    // Act: perform user actions
    // Assert: verify expected outcomes
  });

  test.afterEach(async ({ page }) => {
    // Cleanup if needed
  });
});
```

### 4.3 Test Naming Convention
- Format: `should [expected behavior] when [condition]`
- Examples:
  - `should login successfully when valid credentials are provided`
  - `should show error message when password field is empty`
  - `should redirect to dashboard when login succeeds`

### 4.4 Test Independence
- Each test MUST be independent and runnable in any order.
- Use `beforeEach` for setup (not shared state between tests).
- Never rely on another test's side effects.
- Clean up created data in `afterEach` when necessary.

### 4.5 Assertions
- Use Playwright's built-in `expect` with auto-waiting.
- Prefer specific assertions: `toBeVisible()`, `toHaveText()`, `toHaveURL()`, `toContainText()`.
- Use soft assertions (`expect.soft()`) for non-critical checks that should not stop the test.

### 4.6 Waits and Stability
- **NEVER** use `page.waitForTimeout()` with hardcoded milliseconds.
- Use `page.waitForLoadState('networkidle')` after navigation.
- Use `page.waitForResponse()` when waiting for specific API calls.
- Rely on Playwright's auto-waiting through `expect` assertions and locator actions.
- Use `test.slow()` annotation for inherently slow tests.

---

## Step 5: Add Fixtures and Test Data

### 5.1 Test Data
- Import test data from `fixtures/test-data.js`.
- Use `@faker-js/faker` for dynamically generated data (emails, names, etc.).
- Never hardcode test data directly in test files.
- Create data factories for complex objects.

### 5.2 Auth Fixture
If the application requires authentication:
- Create or use `fixtures/auth.setup.js` for login state.
- Use Playwright's `storageState` to reuse authenticated sessions.
- Set up auth as a project dependency in `playwright.config.js`.

### 5.3 Custom Fixtures
Create custom fixtures for:
- Authenticated page instances.
- Pre-created test data (users, records, etc.).
- API helper instances for data setup/teardown.

---

## Step 6: Verify and Run

### 6.1 Run Tests
```bash
cd automation
npx playwright test
```

### 6.2 Fix Failures
- Read the test output carefully.
- Fix selector issues (element not found, wrong selector).
- Fix timing issues (add proper waits, not hardcoded timeouts).
- Fix assertion issues (wrong expected values).

### 6.3 Run Headed (for debugging)
```bash
npx playwright test --headed
```

### 6.4 Generate Report
```bash
npx playwright show-report
```

---

## Step 7: Output

### 7.1 Save Files
All page objects and test files are saved directly to the `automation/` directory:
- Page objects: `automation/pages/`
- Test specs: `automation/tests/e2e/`

### 7.2 Coverage Report
Generate a coverage summary and save to `outputs/automation-agent/automation-coverage-report.md`:
- List of pages covered by page objects.
- List of features covered by test specs.
- Total test count by feature.
- Pass/fail summary from test run.

### 7.3 Bug Reporting
If tests discover bugs:
- Document failing tests with screenshots.
- Recommend activating Catcher (Bug Reporter) for structured bug reports.

### Handoff Notes
- List features with test automation coverage.
- Identify gaps in coverage that need additional test cases.
- Note any test data dependencies for Feeder (Test Data Agent).
- Report bugs found during test execution for Catcher (Bug Reporter).

---

## Scale-Aware Behavior

Adjust depth based on the active scale profile:

- **Quick:** Critical path only. 3-5 test specs. Happy path + login. Chromium only.
- **Standard:** All user flows. Full POM coverage. Error paths included. Chromium + Firefox.
- **Enterprise:** All flows + visual regression + accessibility checks + cross-browser matrix (Chromium, Firefox, WebKit). Include performance assertions. Full coverage report.
