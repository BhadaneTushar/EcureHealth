# Write Automation Tests — Quality Gate Checklist

**Workflow:** write-automation-tests
**Agent:** Automator (Automation Agent)
**Purpose:** Verify that automation tests are complete, stable, maintainable, and follow best practices.

---

## Framework Setup

- [ ] `automation/` directory structure verified and complete
- [ ] `package.json` has all required dependencies (`@playwright/test`, `dotenv`)
- [ ] `playwright.config.js` is configured (base URL, browser projects, reporters, timeouts)
- [ ] `.env` file has required variables (BASE_URL, credentials if needed)
- [ ] `npm install` completed successfully (no missing dependencies)

## Page Objects

- [ ] Page objects created for all pages under test (one file per page in `automation/pages/`)
- [ ] `BasePage.js` exists with common methods (goto, waitForPageLoad, takeScreenshot)
- [ ] Page objects extend or follow the BasePage pattern
- [ ] Locators use priority order: `data-testid` > `getByRole` > `getByText` > CSS selector
- [ ] All locators defined in constructor (not inline in test methods)
- [ ] Action methods provided for all user interactions (login, fillForm, submit, etc.)
- [ ] JSDoc comments added for all public page object methods

## Test Files

- [ ] Test files follow `feature-name.spec.js` naming convention
- [ ] Test files saved to `automation/tests/e2e/`
- [ ] Tests use `test.describe` blocks to group related tests
- [ ] Tests use `beforeEach` / `afterEach` hooks for setup and cleanup
- [ ] Test descriptions follow `should [expected] when [condition]` naming pattern
- [ ] Each test is independent (no inter-test dependencies or shared mutable state)

## Test Stability

- [ ] No hardcoded `page.waitForTimeout()` calls anywhere in tests
- [ ] Proper Playwright auto-waiting used (through `expect` and locator actions)
- [ ] `waitForLoadState()` used after explicit navigation
- [ ] `waitForResponse()` used when waiting for specific API calls
- [ ] All async operations properly `await`-ed

## Test Data

- [ ] Test data uses fixtures or factories (not hardcoded in test files)
- [ ] Test data imported from `fixtures/test-data.js` or generated with Faker
- [ ] Auth state managed through fixtures or `storageState` (not re-logging in every test)
- [ ] Created test data cleaned up in `afterEach` or `afterAll` where needed

## Execution

- [ ] Tests pass on initial run (`npx playwright test`)
- [ ] No flaky tests (run at least twice to confirm stability)
- [ ] HTML report generated successfully (`npx playwright show-report`)
- [ ] Failures produce meaningful error messages and screenshots

## Output

- [ ] Page objects saved to `automation/pages/`
- [ ] Test specs saved to `automation/tests/e2e/`
- [ ] Coverage summary documented in `outputs/automation-agent/automation-coverage-report.md`
- [ ] Coverage summary includes: pages covered, features tested, test count, pass/fail

## Handoff

- [ ] Coverage summary documented for user review
- [ ] Bugs discovered during testing noted for Catcher (Bug Reporter)
- [ ] Test data dependencies noted for Feeder (Test Data Agent)
- [ ] Coverage gaps identified for potential follow-up
- [ ] Recommended next agent identified (if applicable)

---

**Gate Rule:** All items above must be checked before automation tests are considered complete. If any test fails, investigate and fix before marking the checklist item as done. Document any known issues or limitations.
