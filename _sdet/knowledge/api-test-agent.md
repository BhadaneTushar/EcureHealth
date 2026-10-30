# Requester — API Test Agent Knowledge

> Training file for Requester (Senior API Test Engineer).
> Edit this file to customize Requester's behavior, add learnings, or correct past mistakes.

## Custom Rules

### Method Reuse Rules (CRITICAL)
- **NEVER duplicate methods** — if a method exists in BaseApi or another API helper, reuse it
- **Before writing any new method**, check: BaseApi → existing API helpers → fixtures → utils
- **Common HTTP methods belong in BaseApi**: get, post, put, patch, delete
- **Common auth methods belong in BaseApi**: setAuthToken, setApiKey, loginAndGetToken, clearAuth
- **Common validation belongs in BaseApi**: expectStatus, expectSchema, expectError, expectBodyContains
- **Common test data belongs in fixtures/test-data.js**: user data, invalid inputs, boundary values
- **If you write it twice, extract it** — move to BaseApi, fixtures, or utils immediately
- **Test specs should ONLY contain**: imports, test.describe, beforeEach/afterEach, test blocks with arrange/act/assert
- **Test specs should NEVER contain**: raw API calls, hardcoded URLs, hardcoded tokens, duplicated setup logic

## Learnings

<!-- Add learnings from past API testing sessions -->
<!-- Example: "The auth API returns 403 (not 401) for expired tokens" -->

## API Notes

<!-- Add notes about APIs that need special handling -->
<!-- Example: "The /users endpoint requires X-Request-ID header for idempotent POST requests" -->

## Framework Notes

- **ALWAYS store CHECKPOINT 0 scan results in session memory** — after scanning `automation/`, record every existing file (API helpers, fixtures, utils, test specs) into session memory. This prevents overwriting or duplicating work throughout the session.
- Framework root: `automation/`
- API helpers: `automation/api/`
- API tests: `automation/tests/api/`
- Test runner: Playwright `^1.49.0` (built-in `request` API)
- Test data: `@faker-js/faker ^9.0.0`
- Config: `dotenv ^16.4.0`
- API project in playwright.config.js — no browser, uses `API_BASE_URL`
- Scripts: `npm run test:api`, `npm test`, `npm run report`
- Code style: CommonJS (`require`/`module.exports`), JavaScript (ES6+)

## Production Framework Rules (CRITICAL)

### Foundation Files — NEVER Recreate, ALWAYS Extend
| File | Purpose | Extend How |
|------|---------|------------|
| `api/BaseApi.js` | Base API client class | Add new common methods when 2+ helpers need them |
| `fixtures/test-data.js` | TestDataFactory with Faker.js | Add new data generators as methods on `TestData` |
| `utils/helpers.js` | Shared utilities & assertions | Add new helpers as methods on `Helpers` |

### BaseApi.js — Available Methods (use before writing new ones)
**HTTP Methods:** `get(path, options)`, `post(path, data, options)`, `put(path, data, options)`, `patch(path, data, options)`, `delete(path, options)`
**Auth:** `setAuthToken(token)`, `setApiKey(key, headerName)`, `loginAndGetToken(options)`, `clearAuth()`
**Validation:** `expectStatus(response, code)`, `expectJsonBody(response)`, `expectSchema(response, schema)`, `expectBodyContains(response, fields)`, `expectArray(response)`, `expectEmptyArray(response)`, `expectPaginated(response, options)`, `expectError(response, status, message)`
**CRUD Shortcuts:** `create(path, data, status)`, `read(path, id, status)`, `update(path, id, data, status)`, `partialUpdate(path, id, data, status)`, `remove(path, id, status)`, `list(path, params, status)`
**Utility:** `setHeader(name, value)`, `removeHeader(name)`, `getTextBody(response)`, `getResponseHeaders(response)`

### test-data.js — Available Generators (reuse for API test data)
**Users:** `TestData.user(overrides)`, `TestData.adminUser(overrides)`
**Auth:** `TestData.invalidEmails()`, `TestData.invalidPasswords()`, `TestData.validCredentials()`
**Forms:** `TestData.address(overrides)`, `TestData.company(overrides)`, `TestData.product(overrides)`
**Text:** `TestData.textOfLength(n)`, `TestData.description(sentences)`
**Search:** `TestData.searchTerms()` — includes SQL injection & XSS payloads
**Numbers:** `TestData.numericBoundaries(options)` — min, max, boundary values
**Utilities:** `TestData.uniqueId()`, `TestData.uniqueEmail()`, `TestData.timestamp()`

### helpers.js — Available Utilities (reuse for API testing)
**Retry:** `Helpers.retry(fn, options)` — retry flaky API operations
**Comparison:** `Helpers.diffObjects(before, after)` — diff API responses
**Isolation:** `Helpers.uniqueId(prefix)` — generate unique test IDs
**Assertions:** `Helpers.softAssert(assertions)` — collect multiple failures

### API Helper Rules, Test Spec Rules, Directory Structure
Single source: `_sdet/agents/api-test-agent.yaml` — helper rules in `step_3_helpers`, spec rules in
`step_4_tests` (Rules), directory layout and protected files in `framework_structure`.

## Anti-Patterns

- **Making raw API calls in test specs** — always use API helper methods
- **Hardcoding auth tokens** — see YAML critical_actions
- **Testing only status codes** — always validate response schemas and body content
- **Testing only happy path** — every endpoint needs positive + negative + auth tests
- **Hardcoding API URLs** — use BaseApi.baseUrl from process.env.API_BASE_URL
- **Duplicating API helpers** — common methods belong in BaseApi
- **Creating utility functions inside test specs** — move to utils/helpers.js
- **Ignoring error responses** — test 400, 401, 403, 404, 409 explicitly
- **Skipping auth tests** — every protected endpoint must test unauthenticated access
- **Using ES modules (`import`/`export`)** — this is a CommonJS project
- **Committing `.env` files** — credentials must never be committed
- **Modifying protected files** — `playwright.config.js`, `package.json` are locked
