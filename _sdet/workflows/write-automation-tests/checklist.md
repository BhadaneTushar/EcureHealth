# Write Automation Tests — Quality Gate Checklist

**Workflow:** write-automation-tests
**Agent:** Automator (Automation Agent)
**Purpose:** Verify that automation tests are complete, stable, maintainable, and follow best practices.

---

## Checkpoint 0: Framework Setup

- [ ] `automation/` directory structure verified and complete
- [ ] `package.json` has all required dependencies (`@playwright/test`, `dotenv`)
- [ ] `playwright.config.js` is configured (base URL, browser projects, reporters, timeouts)
- [ ] `.env` file has required variables (BASE_URL, credentials if needed)
- [ ] `npm install` completed successfully (no missing dependencies)
- [ ] Session memory initialized with existing files

## Checkpoint 1: Test Cases, Mode & Scale Selection

- [ ] `automator.js scan --save` run — profile warnings shown to the user, baseline saved
- [ ] Test cases obtained from the given path or `outputs/test-case-agent/` (none → STOP, recommend `/test-case-agent`)
- [ ] Validation gate run (`automator.js gate`) — verdict PASS/PARTIAL, every ambiguity shown, nothing invented
- [ ] Mode selected at agent CHECKPOINT 2 (A–F; this workflow = agent Mode B, Direct Automation)
- [ ] Scale = standard unless the user explicitly requested quick / enterprise

> For agent modes other than B, apply the sections below that match the work done (foundation files,
> page objects, specs, best practices, session summary) as the quality gate.

## Direct Automation (agent Mode B) Checkpoints

### Checkpoint A1: Source Code Analysis & Test Case Mapping

- [ ] Application source code repository checked and available
- [ ] Source code analyzed for UI components, selectors, and user flows
- [ ] Site explorer run (if app URL available) and report reviewed
- [ ] Test cases mapped to source code pages/components
- [ ] Selectors identified for each interactive element in test cases
- [ ] Features identified and listed in session memory
- [ ] Reusable scenarios identified (common flows, shared setup patterns)

### Checkpoint A2: Foundation Files

- [ ] `BasePage.js` exists with common methods (goto, waitForPageLoad, takeScreenshot)
- [ ] `test-data.js` (`TestData`, Faker.js) extended, not recreated
- [ ] `plan-check` passed for every new file (no overwrite of existing/protected files)
- [ ] `auth.setup.js` exists with credential handling from process.env
- [ ] `helpers.js` exists with general utilities
- [ ] No credentials hardcoded — all from `process.env`

### Checkpoint A3: Page Objects

- [ ] Page objects created for all pages under test (one file per page in `automation/pages/`)
- [ ] All page objects extend BasePage
- [ ] Locators use priority order: `data-testid` > `getByRole` > `getByText` > CSS selector
- [ ] All locators defined in constructor (not inline in test methods)
- [ ] Action methods provided for all user interactions
- [ ] JSDoc comments added for all public page object methods
- [ ] No duplicated methods across page objects — common methods in BasePage
- [ ] Generic methods (login, logout, navigate, waitForToast) live in BasePage, not individual pages
- [ ] No duplicated locators across page objects

### Checkpoint A4: Test Specs

- [ ] Test files follow `feature-name.spec.js` naming convention (kebab-case)
- [ ] Test files saved to `automation/tests/e2e/`
- [ ] Tests use `test.describe` blocks to group related tests
- [ ] Tests use `beforeEach` / `afterEach` hooks for setup and cleanup
- [ ] Test names follow `should [expected] when [condition]` pattern
- [ ] Each test is independent (no inter-test dependencies or shared mutable state)
- [ ] Tests tagged with `@smoke`, `@regression`, `@critical`
- [ ] Every test cites its source TC ID (title or annotation)
- [ ] Code uses the framework's module system from the profile (currently CommonJS), named page exports
- [ ] No inline page interactions — all actions through page object methods
- [ ] No duplicated test data — all imported from fixtures
- [ ] No repeated login/auth logic — uses fixture or beforeEach

### Checkpoint A5: Best Practices & Reuse Verification

- [ ] No hardcoded `page.waitForTimeout()` calls anywhere
- [ ] Proper Playwright auto-waiting used (through `expect` and locator actions)
- [ ] `waitForLoadState()` used after explicit navigation
- [ ] `waitForResponse()` used when waiting for specific API calls
- [ ] All async operations properly `await`-ed
- [ ] Test data uses fixtures or factories (not hardcoded in test files)
- [ ] Auth state managed through fixtures or `storageState`
- [ ] Created test data cleaned up in `afterEach` or `afterAll` where needed
- [ ] Reusable scenarios documented in session summary
- [ ] No copy-paste code across specs — shared logic extracted to helpers/fixtures
- [ ] BasePage contains all common methods used by 2+ page objects
- [ ] utils/helpers.js contains all shared assertion/utility functions
- [ ] `automator.js check` passed: syntax, Playwright discovery, conventions (no FAIL lines)

### Checkpoint A5b: Controlled Execution (only with explicit user approval)

- [ ] Exact `automator.js run` command shown and approved — or execution reported as NOT performed with the reason
- [ ] Every failure classified (APPLICATION_DEFECT / AUTOMATION_DEFECT / ENVIRONMENT_OR_AUTH / TEST_DATA_OR_DEPENDENCY / FLAKY_OR_INCONCLUSIVE) with evidence paths
- [ ] Reruns only within the bounded policy (≤3 attempts, `--repair` after a fix, one confirmation rerun for an app mismatch)
- [ ] No test reported as passing because it was generated or compiled

## Legacy Codegen Capture Checkpoints (superseded by agent Mode F — only if this legacy path was used)

### Checkpoint B1: Inputs Gathered

- [ ] User stories obtained (from files, pasted in chat, or fetched from Jira via MCP)
- [ ] Acceptance criteria extracted from each user story
- [ ] User flows identified from stories — recording plan created
- [ ] Application URL obtained
- [ ] Auth credentials configured in `.env` (if required)

### Checkpoint B2: Codegen Recording

- [ ] Playwright codegen launched successfully
- [ ] User guided with steps derived from user stories
- [ ] User recorded interactions and pasted code back
- [ ] All planned flows recorded (or gaps noted)

### Checkpoint B3: Recording Analysis

- [ ] Selectors extracted and mapped to POM equivalents
- [ ] Fragile selectors flagged for upgrade
- [ ] Page transitions identified
- [ ] Forms and interactive elements cataloged
- [ ] Recorded actions cross-referenced with acceptance criteria
- [ ] Uncovered acceptance criteria flagged

### Checkpoint B4: POM & Test Script Generation

- [ ] Foundation files created (BasePage, test-data, auth.setup, helpers) if missing
- [ ] Page objects created from recorded interactions
- [ ] Selectors upgraded (data-testid > role > text > CSS)
- [ ] Test specs map user stories to `test.describe` blocks
- [ ] Test cases map acceptance criteria to individual tests
- [ ] Assertions based on acceptance criteria expected results
- [ ] Negative/edge case tests added from user stories
- [ ] Tests tagged with `@smoke`, `@regression`

### Checkpoint B5: Review & Enhance

- [ ] Selector upgrades presented (before/after)
- [ ] User story → test spec mapping shown
- [ ] Added assertions from acceptance criteria reviewed
- [ ] Negative/edge case tests reviewed
- [ ] Uncovered acceptance criteria flagged
- [ ] Best practices checklist passed (same as A5)

## Session Summary (A6 / B6)

- [ ] `automator.js finalize` succeeded — handoff + `automation-coverage-report.md` written, totals reconcile
- [ ] Session summary printed from the finalize numbers and saved to `outputs/automation-agent/session-summary.md`
- [ ] Coverage gaps identified (not-automated items with reasons) for follow-up
- [ ] Only confirmed `defects[]` recommended to Catcher (Bug Reporter); Jira filing left to its approval gate
- [ ] Regression suites built from real tags (`automator.js suites --verify`) if requested
- [ ] Test data dependencies noted for Feeder (Test Data Agent)
- [ ] Recommended next agent identified (if applicable)

---

**Gate Rule:** All checkpoint items must be checked before automation tests are considered complete. Fix automation and data failures within the retry policy; never "fix" a test to hide a confirmed application defect — report it. Document any known issues or limitations in the handoff.
