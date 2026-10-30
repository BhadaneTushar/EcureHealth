# Automation Framework Rules (Playwright)

Scope: loaded when working under `automation/`. Root `CLAUDE.md` still applies.

## Conventions (imperative)
- Write JavaScript (ES6+), CommonJS (`require`/`module.exports`). No TypeScript files.
- Extend `automation/pages/BasePage.js` for every page object. If 2+ pages need a method, move it into BasePage.
- Pick locators in this order: `data-testid` > `getByRole` > `getByText` > CSS (last resort).
- Read credentials from `process.env` via `.env`. NEVER hardcode credentials or URLs.
- NEVER call `page.waitForTimeout()`. Rely on Playwright auto-waiting or `expect(...).toBeVisible()`-style assertions.
- Name test files `automation/tests/e2e/feature-name.spec.js` (kebab-case).
- Name page objects `automation/pages/PageName.js` (PascalCase).
- Put shared test data and auth in `automation/fixtures/` (`test-data.js`, `auth.setup.js`).
- Title tests as `should [expected behavior] when [condition]`.
- Tag tests `@smoke`, `@regression`, or `@critical` for suite building.
- Before finishing test work, run the automation-reviewer subagent on the diff.

## Protected — do NOT modify unless the user explicitly asks
- `automation/playwright.config.js`
- `automation/package.json`
- `automation/explorer/` (entire directory)
- `automation/config/qa-retest-config.json`
- `.env` files (never commit credentials)

## Running tests
```bash
cd automation
npm test                 # all tests
npm run test:e2e         # E2E only
npm run test:headed      # visible browser
npm run test:ui          # interactive Playwright UI
npm run test:chromium    # single browser (also :firefox, :webkit)
npm run report           # HTML report
```
