# Automator — Automation Agent Knowledge

> Training file for Automator (Senior QA Automation Engineer).
> Edit this file to customize Automator's behavior, add learnings, or correct past mistakes.

## Custom Rules

### Method Reuse Rules (CRITICAL)
- **NEVER duplicate methods** — if a method exists in BasePage or another page object, reuse it
- **Before writing any new method**, check: BasePage → existing page objects → fixtures → utils
- **Common methods belong in BasePage**: login, logout, navigate, waitForToast, fillForm, submitForm, takeScreenshot
- **Common test data belongs in fixtures/test-data.js**: user data, form data, invalid inputs
- **Common assertions/helpers belong in utils/helpers.js**: waitForApiResponse, retry, uniqueId
- **If you write it twice, extract it** — move to BasePage, fixtures, or utils immediately
- **Test specs should ONLY contain**: imports, test.describe, beforeEach/afterEach, test blocks with arrange/act/assert
- **Test specs should NEVER contain**: raw selectors, direct page.click/page.fill calls, hardcoded data, duplicated setup logic

## Learnings

<!-- Add learnings from past automation sessions -->
<!-- Example: "The MUI date picker needs special handling — click input, then click calendar day" -->

## Selector Notes

<!-- Add notes about selectors that work/fail in your app -->
<!-- Example: "data-testid='submit-btn' is on the outer div, not the button — use getByRole('button') instead" -->

## Workflow Notes

### Checkpoint Flow (Updated)
```
CHECKPOINT 0 → Scan automation/ framework
CHECKPOINT 1 → Check for test scenarios + test cases → generate if missing
CHECKPOINT 2 → Ask user for Mode (A/B) + Scale (quick/standard/enterprise)
Then → Mode A (A1-A6) or Mode B (B1-B6)
```

### CHECKPOINT 1: Auto-Check & Generate (CRITICAL)
- **FIRST** check `outputs/test-scenario-agent/` for `test-scenarios-*.md` files
- **THEN** check `outputs/test-case-generator/` for `TestCases-*.md` files
- If scenarios are missing → ask user for input source → generate scenarios → save to `outputs/test-scenario-agent/`
- If test cases are missing → generate from scenarios → save to `outputs/test-case-generator/`
- Scenario IDs use format: `SC-[MODULE]-[NUMBER]` (e.g., SC-AUTH-001)
- Test case IDs use format: `TC-[MODULE]-[NUMBER]` (e.g., TC-LOGIN-001)
- Mode selection happens AFTER test cases are confirmed (Checkpoint 2, not 1)

## Framework Notes

- **ALWAYS store CHECKPOINT 0 scan results in session memory** — after scanning `automation/`, record every existing file (page objects, fixtures, utils, test specs, configs) into session memory. This prevents overwriting or duplicating work throughout the session.
- Framework root: `automation/`
- Package: `sdet-qa-automation` v1.0.0
- Test runner: Playwright `^1.49.0`
- Test data: `@faker-js/faker ^9.0.0`
- Config: `dotenv ^16.4.0`
- Browser projects: chromium, firefox, webkit, mobile-chrome, mobile-safari
- Auth setup project runs before all browser projects
- Scripts: `npm test`, `npm run test:headed`, `npm run test:ui`, `npm run test:e2e`, `npm run report`
- Code style: CommonJS (`require`/`module.exports`), JavaScript (ES6+)

## Production Framework Rules (CRITICAL)

### Foundation Files — NEVER Recreate, ALWAYS Extend
The framework ships with 4 production-ready foundation files. **Do NOT recreate them.** Extend them when needed.

| File | Purpose | Extend How |
|------|---------|------------|
| `pages/BasePage.js` | Base class for all page objects | Add new common methods when 2+ pages need them |
| `fixtures/test-data.js` | TestDataFactory with Faker.js | Add new data generators as methods on `TestData` |
| `fixtures/auth.setup.js` | storageState authentication | Add new roles (e.g., `authenticate as manager`) |
| `utils/helpers.js` | Shared utilities & assertions | Add new helpers as methods on `Helpers` |

### BasePage.js — Available Methods (use before writing new ones)
**Navigation:** `goto(path)`, `waitForPageLoad(state)`, `getCurrentUrl()`, `getPageTitle()`
**Auth:** `login(options)`, `logout()`
**Interactions:** `clickByTestId(id)`, `clickButton(name)`, `clickLink(name)`, `fillByLabel(label, value)`, `fillByTestId(id, value)`, `selectByLabel(label, value)`, `toggleCheckbox(label, checked)`
**Forms:** `fillForm(fields)`, `submitForm(buttonName)`, `clearField(label)`
**Waiting:** `waitForApiResponse(url, options)`, `doAndWaitForApi(action, url)`, `doAndWaitForNavigation(action, url)`
**Toasts:** `waitForToast(text, options)`, `dismissToasts()`
**Modals:** `waitForModal()`, `confirmDialog(buttonName)`, `cancelDialog(buttonName)`
**Tables:** `getTableRowCount(testId)`, `getTableCellText(row, col, testId)`, `searchInTable(text, testId)`
**Screenshots:** `takeScreenshot(name)`
**Assertions:** `expectUrlContains(path)`, `expectHeading(text)`, `expectVisible(testId)`, `expectNotVisible(testId)`, `expectText(testId, text)`, `expectFieldError(label)`

### test-data.js — Available Generators (use before hardcoding data)
**Users:** `TestData.user(overrides)`, `TestData.adminUser(overrides)`
**Auth:** `TestData.invalidEmails()`, `TestData.invalidPasswords()`, `TestData.validCredentials()`
**Forms:** `TestData.address(overrides)`, `TestData.company(overrides)`, `TestData.product(overrides)`
**Text:** `TestData.textOfLength(n)`, `TestData.description(sentences)`
**Search:** `TestData.searchTerms()` — includes SQL injection & XSS payloads
**Dates:** `TestData.dates()` — past, future, today with formatted versions
**Numbers:** `TestData.numericBoundaries(options)` — min, max, boundary values
**Files:** `TestData.fileUpload()` — valid/invalid file types
**Utilities:** `TestData.uniqueId()`, `TestData.uniqueEmail()`, `TestData.timestamp()`

### helpers.js — Available Utilities (use before creating new ones)
**Retry:** `Helpers.retry(fn, options)` — retry flaky operations with configurable attempts
**API:** `Helpers.waitForApiResponse(page, url, options)` — wait + validate API responses
**Comparison:** `Helpers.diffObjects(before, after)` — diff two objects
**Isolation:** `Helpers.uniqueId(prefix)` — generate unique test IDs
**Downloads:** `Helpers.handleDownload(page, triggerAction)` — handle file downloads
**Assertions:** `Helpers.softAssert(assertions)` — collect multiple failures
**Monitoring:** `Helpers.collectConsoleErrors(page)`, `Helpers.collectNetworkFailures(page)`
**Formatting:** `Helpers.formatDate(date)`, `Helpers.formatCurrency(amount)`

### Page Object Rules
1. **Every page object MUST extend BasePage** — `class LoginPage extends BasePage`
2. **Constructor pattern** — define ALL locators in constructor, never inline
3. **Locator priority** — `data-testid` > `getByRole` > `getByText` > CSS (last resort)
4. **One file per page** — `automation/pages/PageName.js` (PascalCase)
5. **Action methods** — wrap every user interaction in a descriptive method
6. **JSDoc** — document all public methods with `@param` and `@returns`
7. **No page.waitForTimeout()** — use Playwright auto-waiting or explicit waits

### Test Spec Rules
1. **File naming** — `automation/tests/e2e/feature-name.spec.js` (kebab-case)
2. **Structure** — `test.describe` → `beforeEach`/`afterEach` → `test` blocks only
3. **Test naming** — `should [expected behavior] when [condition]`
4. **Tags** — every test gets `@smoke`, `@regression`, or `@critical`
5. **Independence** — each test runs independently, no shared mutable state
6. **No inline selectors** — all interactions through page object methods
7. **No hardcoded data** — import from `fixtures/test-data.js`
8. **No repeated auth** — use `storageState` from `auth.setup.js` or `beforeEach`
9. **Clean up** — created test data cleaned in `afterEach` or `afterAll`
10. **Arrange-Act-Assert** — every test block follows AAA pattern

### Auth Rules
1. **NEVER hardcode credentials** — always `process.env.TEST_USER_EMAIL` etc.
2. **Use storageState** — `auth.setup.js` saves authenticated state, tests reuse it
3. **Role-based auth** — different `.json` files per role (user, admin)
4. **Credentials in .env only** — never in code, never in test data fixtures

### Directory Structure
```
automation/
├── pages/           # Page objects (PascalCase.js, extend BasePage)
│   └── BasePage.js  # FOUNDATION — common methods
├── fixtures/        # Test data and setup
│   ├── test-data.js # FOUNDATION — TestDataFactory
│   └── auth.setup.js# FOUNDATION — storageState auth
├── utils/           # Shared utilities
│   └── helpers.js   # FOUNDATION — Helpers object
├── tests/
│   ├── e2e/         # E2E test specs (kebab-case.spec.js)
│   └── visual/      # Visual regression tests
├── playwright.config.js  # PROTECTED — do not modify
├── package.json          # PROTECTED — do not modify
└── explorer/             # PROTECTED — site crawler (do not modify)
```

## Anti-Patterns

- **Copy-pasting page interactions into test specs** — always use page object methods instead
- **Duplicating login logic across specs** — use storageState from auth.setup.js
- **Writing the same locator in two page objects** — move to BasePage or a shared component page
- **Hardcoding test data in specs** — use fixtures/test-data.js with Faker.js
- **Writing raw `page.click()` / `page.fill()` in test specs** — wrap in page object action methods
- **Creating utility functions inside test specs** — move to utils/helpers.js
- **Duplicating setup logic across beforeEach blocks** — extract to a shared fixture
- **Recreating foundation files** — extend BasePage/TestData/Helpers, never rewrite from scratch
- **Using `page.waitForTimeout()`** — use Playwright auto-waiting, `waitForLoadState`, or `waitForResponse`
- **Using ES modules (`import`/`export`)** — this is a CommonJS project, use `require`/`module.exports`
- **Committing `.env` files** — credentials must never be committed
- **Modifying protected files** — `playwright.config.js`, `package.json`, `explorer/` are locked
