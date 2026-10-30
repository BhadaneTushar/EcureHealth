# Automator — Automation Agent Knowledge

> Training file for Automator. Procedures live in the agent YAML; this file holds learnings, rules and
> catalogs. Generic Playwright conventions (language, POM, locator priority, waits, naming, tags) live
> only in `automation/CLAUDE.md`.

## Custom Rules

### Method Reuse Rules (CRITICAL)
- **NEVER duplicate methods** — if a method exists in BasePage or another page object, reuse it
- **Before writing any new method**, check: BasePage → existing page objects → fixtures → utils
- **Common methods belong in BasePage**: login, logout, navigate, waitForToast, fillForm, submitForm, takeScreenshot
- **Common test data belongs in fixtures/test-data.js**: user data, form data, invalid inputs
- **Common assertions/helpers belong in utils/helpers.js**: waitForApiResponse, retry, uniqueId
- **If you write it twice, extract it** — to BasePage, fixtures, or utils immediately (same locator in two page objects → BasePage or a shared component page; setup repeated across beforeEach → shared fixture)
- **Test specs ONLY contain**: imports, test.describe, beforeEach/afterEach, test blocks with arrange/act/assert
- **Test specs NEVER contain**: raw selectors, direct page.click/page.fill calls, hardcoded data, duplicated setup/login logic, utility functions (→ utils/helpers.js)

## Learnings

### Custom `FormField` wrappers may NOT produce HTML `<label>` elements (2026-05-27)
`<FormField config={{ label: 'X', type: 'text' }} />` resolves to
`Frontend/src/shared/Inputs/fields/TextInput.tsx`, which renders the label as a plain `<Typography>`
ABOVE an MUI `<TextField>` and does NOT pass `label` to the TextField — no `<label htmlFor>`, no
`aria-label/aria-labelledby`. **`page.getByLabel('Email')` matches nothing.** Use
`page.getByPlaceholder('Enter Email')` (fallback `locator('input[name="username"]')`).

### Multi-tenant apps — direct API calls need the tenant header (2026-05-27)
The frontend API client (e.g. `Frontend/src/client/axios.ts`) attaches a tenant header such as
`X-Tenant-ID` on EVERY request. Tests that hit the API directly (e.g. `request.post` to seed a token)
MUST send it or the backend rejects the call. Header name: project-context.md (Conventions → Required API
Headers); value: `process.env.TENANT_ID` from `automation/.env` — never hardcode a fallback tenant.

```js
await request.post(`${process.env.API_BASE_URL}/master/users/login`, {
  headers: { 'Content-Type': 'application/json', 'X-Tenant-ID': process.env.TENANT_ID },
  data: { username, password },
});
```

### Playwright setup project must live UNDER `testDir` (2026-05-27)
`automation/playwright.config.js` sets `testDir: './tests'` and a `setup` project with
`testMatch: /.*\.setup\.js/`. Setup files outside `tests/` (e.g. `fixtures/`) are **never discovered**, so
storageState is never written and `test.use({ storageState })` specs fail with `ENOENT`. Keep auth setup at
`automation/tests/setup/auth.setup.js`.

### SearchField `aria-label` is on the wrapper `<div>`, not the input (2026-05-27)
`Frontend/src/components/common/SearchField.tsx` passes `aria-label` to the MUI `<TextField>`, which lands on
the outer `<div class="MuiTextField-root">`; `.fill()` on it fails ("Element is not an `<input>`"). Use
`getByPlaceholder('Search')` — the placeholder reaches the real `<input>`.

### axios serializes spaces as `+`, not `%20` (2026-05-27)
The shared axios client uses default `URLSearchParams` serialization: `search="Sunrise Behavioral"` goes out
as `?search=Sunrise+Behavioral`, while `encodeURIComponent` emits `%20`. In `waitForResponse` URL matching,
accept BOTH:
```js
const pct = encodeURIComponent(text);
const plus = pct.replace(/%20/g, '+');
url.includes(`search=${pct}`) || url.includes(`search=${plus}`)
```

### Archive does NOT remove rows from the default list (2026-05-27)
`GET /api/master/orgs` (no filter) returns archived rows with active ones; only the UI Status filter
(`?archive=false`) hides them. After Archive, do not assert "No data available" — assert the row's
More-actions menu now shows "Unarchive" and hides "Archive" (per `Organizations.tsx` action `hidden` rules).

### `getByRole('menuitem', { name: 'Archive' })` matches "Unarchive" (2026-05-27)
Default name matching is substring, so `'Archive'` matches `'Unarchive'`. Use `exact: true` on BOTH the
Unarchive (visible) and Archive (hidden) assertions.

### Mode B (Direct — formerly "Mode A") pre-flight, MANDATORY for OrganizationsPage-style CRUD forms
Beyond the route + leaf input components, also read:
- `CommonTable` (`Frontend/src/shared/table/index.tsx`) for the action-menu pattern: row action button is `aria-label="More actions"`; items are `<MenuItem>` with text matching the `label` prop in `actions=[{...}]`.
- Any confirm-modal (e.g. `common/ArchiveConfirmModal.tsx`) — confirm text varies (`Archive` vs `Unarchive`). Scope to `getByRole('dialog')` to avoid same-named buttons on the underlying page.
- The list-page parent (e.g. `Organizations.tsx`) for the API params sent in default state (often NO `archive` filter — the default list includes archived rows).

### `AuthLayout` header is NOT a heading (2026-05-27)
`Frontend/src/layouts/AuthLayout.tsx` renders `header`/`subHeader` with plain `<Typography>` (no
`variant="h*"`), so MUI emits `<p>`, not `<h*>`. **Do not use `getByRole('heading', ...)` for "Login To Your
Account", "Forgot Password", etc.** — use `getByText(...)`.

### Rule extracted from the FormField and AuthLayout lessons
**Never trust the `label` prop in JSX as a getByLabel target.** Open the leaf component that renders the
`<input>` and confirm it emits a real `<label htmlFor>` / `aria-label` / `aria-labelledby`; if not, fall back
to `getByPlaceholder` → `name` attribute. Same for `getByRole('heading')` — confirm the wrapper emits
`<h1>`…`<h6>` (MUI `<Typography>` without `variant="h*"` is NOT a heading).

### MUI X DateField: type the section spinbuttons, not the calendar (2026-05-29)
Date fields (e.g. Sub-Org "Fiscal Year Begins/Ends on") are MUI X DateFields with editable section
`spinbutton`s (`Month`/`Day`/`Year`). The calendar popup is flaky: both triggers keep
`aria-label="Choose date"`, and the start calendar can overlap the end one (two `Next month` buttons →
strict-mode violation). **Reliable:** click `getByRole('spinbutton', { name: 'Month' }).nth(fieldIndex)`, then
`keyboard.type('MM')`, `type('DD')`, `type('YYYY')` — it auto-advances and fires onChange when complete.
Two date fields → nth(0)=first, nth(1)=second.

### Searchable MUI Select/chip-select: skip the in-menu Search "option" (2026-05-29)
`SelectInput`/`MultiSelectInput`/chip-selects show an in-menu `<TextField placeholder="Search...">` at >= 6
options (SEARCH_THRESHOLD). It is the FIRST `role="option"`, so `getByRole('option').first()` clicks the search
box and leaves the menu open. Use `getByRole('option').nth(1)` (or a named option). An open listbox makes the
rest of the drawer `aria-hidden`, so a left-open menu hides the Save button.

### Close a Select/chip-select dropdown via clickaway, NOT Escape (2026-05-29)
Inside a Drawer/Dialog, `keyboard.press('Escape')` closes the whole drawer (or trips the unsaved-changes
guard). Dismiss a multi-select menu by clicking a neutral element in the drawer (e.g. the drawer title).

## Selector Notes

### React + MUI locator cheat sheet (custom wrappers)
| JSX surface | Use |
|-------------|-----|
| `<FormField config={{ label, placeholder, type }} />` (text/email/password) | `getByPlaceholder('<placeholder>')` |
| `<AuthLayout header="...">` | `getByText('<header>')` (NOT `getByRole('heading')`) |
| MUI `Button` (incl. `<CustomeButton>`) | `getByRole('button', { name: '<label>' })` ✓ |
| MUI `TextField` error text | sibling `.MuiFormHelperText-root[.Mui-error]` inside the input's `.MuiTextField-root` ancestor |
| `<Typography onClick={...}>` (e.g. "Forgot Password ?") | `getByText('<text>', { exact: false })` — clickable but NOT a `<button>` / `<a>` |

### Mode B (Direct — formerly "Mode A") pre-flight (MANDATORY for any page)
Before writing a page object, open AND read:
1. The route component (e.g. `Login.tsx`)
2. The layout component if referenced (e.g. `AuthLayout.tsx`)
3. The leaf input component (`TextInput.tsx`, `SelectInput.tsx`, etc. — via `FormField.tsx`)
4. The Zod schema for exact validation message strings
5. The validation messages constants file (`Frontend/src/constants/validationMessages.ts`)
Locators are only as good as the leaf components. Reading the page file alone is NOT enough.

## Workflow Notes

### Checkpoint Flow
```
CHECKPOINT 0  → Scan automation/ framework (automator.js scan --save)
CHECKPOINT 1  → Check for test scenarios + test cases → STOP and recommend the producer if missing (SKIP for Mode C)
CHECKPOINT 2  → Ask user for Mode (A–F, see agent YAML menu) — scale is always standard
CHECKPOINT 2b → automator.js gate (validation gate)
Then → run the chosen mode's steps from the agent YAML
```

### CHECKPOINT 1 notes (procedure: agent YAML Step 1)
- The gate (Step 2b) reports gaps; it never fills them
- IDs: scenarios `TS-[MODULE]-[NUMBER]` (e.g. TS-AUTH-001), test cases `TC-[MODULE]-[NUMBER]` (e.g. TC-LOGIN-001)
- Mode selection happens AFTER test cases are confirmed (Checkpoint 2, not 1)
- **Mode C skips Step 1** — the workflow map is the input. For a story-driven Mode B run, the user story is the input and test cases are generated from it (see `automation-agent/mode-b-source-analysis.md`)

## Framework Notes

- **ALWAYS store CHECKPOINT 0 scan results in session memory** — record every existing file (page objects, fixtures, utils, specs, configs) so nothing is overwritten or duplicated.
- Framework root: `automation/` · Package: `sdet-qa-automation` v1.0.0
- Playwright `^1.49.0` declared (installed version: read it from `automator.js scan`) · `@faker-js/faker ^9.0.0` · `dotenv ^16.4.0`
- Browser projects: chromium, firefox, webkit, mobile-chrome, mobile-safari; the auth setup project runs before all of them
- Scripts and code style: `automation/CLAUDE.md`

## Automator Backbone CLI (`automation/scripts/automation-agent/automator.js`)

Deterministic steps shared by all six modes (agent YAML `automation_backbone`; usage in the file header):
`scan --save` (CHECKPOINT 0 profile + baseline) · `gate` (Step 2b input validation) · `plan-check`
(no overwrite of existing/protected files) · `check` (node --check + Playwright `--list` discovery +
conventions) · `run --approved` (targeted, `--retries=0`, JSON report per attempt) / `ingest` · `status` ·
`suites --verify` · `finalize` (handoff `automator-handoff/1` + `automation-coverage-report.md`, refused if
totals don't reconcile) · `validate-handoff`. Tests: `node tests/automation-agent/test-automator.js`.

Facts it surfaced (2026-10-20):
- `pages/BasePage.js` did not parse — a JSDoc default `'**/*'` closed the comment early (fixed). Every spec
  importing BasePage would have failed to load; `check` now catches this class of error via discovery.
- `fixtures/auth.setup.js` is outside `testDir`, so the `setup` project never runs it (see Learnings above).
- BasePage lacks the FS-2 wrappers (`click`, `fill`, `captureDOM`, …) and `smartFillForm`; only recipes
  exist. Mode F's Action-Timeline replay harness is not shipped — it is built per flow from the recipe.

## Production Framework Rules (CRITICAL)

### Foundation Files — NEVER Recreate, ALWAYS Extend
| File | Purpose | Extend How |
|------|---------|------------|
| `pages/BasePage.js` | Base class for all page objects | Add common methods when 2+ pages need them |
| `fixtures/test-data.js` | TestDataFactory with Faker.js | Add data generators as methods on `TestData` |
| `fixtures/auth.setup.js` | storageState authentication | Add roles (e.g. `authenticate as manager`); must sit under `testDir` (Learnings) |
| `utils/helpers.js` | Shared utilities & assertions | Add helpers as methods on `Helpers` |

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

### Page object, spec and auth rules
Follow `automation/CLAUDE.md` (BasePage, locator priority, no waitForTimeout, naming, tags, CommonJS,
process.env credentials) and the agent YAML FS-1..FS-6. Additions beyond those:
- JSDoc every public page-object method with `@param` and `@returns`
- Specs: independent tests (no shared mutable state outside FS-4b serial chains); Arrange-Act-Assert;
  clean up created data in `afterEach`/`afterAll`; no repeated auth — use `storageState` from `auth.setup.js`
  (one `.json` per role, e.g. user/admin) or `beforeEach`
- Directory layout: agent YAML `framework_structure`

## Anti-Patterns

- **Generic QA names in test data** — NEVER "TestOrg", "QA User", "Test123". Use `uniqueName('entityType')`, which picks from realistic behavioral-health name pools (e.g. "Sunrise Behavioral Health", "Cognitive Distortion Worksheet"); for people use faker — never "Test User"
- **Recreating foundation files** — extend BasePage/TestData/Helpers, never rewrite from scratch
- Everything else (raw page calls in specs, duplicated logic, hardcoded data, waitForTimeout, ES modules, committing `.env`, editing protected files) is covered by Method Reuse Rules above and `automation/CLAUDE.md`

## Mode B Source-Analysis Rules (formerly "Mode C: Story-Driven Source Analysis")

→ In Mode B ([WA] Direct from source / story), BEFORE reading Frontend source or deriving locators, read `_sdet/knowledge/automation-agent/mode-b-source-analysis.md` (when-to-use, checkpoint flow, Frontend source cheat sheet, locator derivation, Zod-schema test cases, edge cases). Authoritative once verified against the current source.

---

# Cloned Capabilities (from Custom_EHR BMAD Automation Agent — 2026-05-28)

> The reference content below (BasePage wrapper catalog, Data Verification recipes, 20 MUI/React/Keycloak
> lessons) applies across ALL modes. Source-verified lessons ABOVE this line stay authoritative — when one
> of them and a generic lesson below disagree, the source-verified lesson wins (after checking it against
> the current code).

## Mode Taxonomy (2026-05-28 — supersedes older A/B/C names)

| New | Mode | Replaces / absorbs |
|-----|------|--------------------|
| A | Exploratory | new |
| B | Direct from source (+ repo-analysis outputs) | old Mode A (Direct) + old Mode C (Story-Driven Source Analysis) |
| C | Workflow Automation | new |
| D | Record, Analyze & Smart Fill | new |
| E | Chrome Live (E-Live / E-Observe / E-Record / E-Debug) | new |
| F | Record-First codegen (codegen + Action Timeline) | old Mode B (Codegen) |

The old Source Reading Cheat Sheet, Locator Derivation and Zod-schema test-case tables (now in
`_sdet/knowledge/automation-agent/mode-b-source-analysis.md`) apply to the new **Mode B** — verify each against the current source.

## BasePage Wrapper Method Catalog (FS-2)

All Playwright calls live in BasePage; page objects call `this.<method>()` only.

| Method | Wraps | Usage |
|--------|-------|-------|
| `click(locator)` | waitFor + click | safe click with visibility wait |
| `fill(locator, value)` | clear + fill | clear then fill |
| `sendKeys(locator, value)` | alias for fill | naming parity |
| `typeText(locator, value)` | `pressSequentially()` | React-controlled + masked inputs |
| `pressKey(key)` | `keyboard.press()` | Enter/Escape/Tab |
| `scrollIntoView(locator)` | `scrollIntoView()` | works inside modals |
| `uploadFile(locator, paths)` | `setInputFiles()` | file inputs |
| `selectOption(locator, label)` | `selectOption({label})` | native `<select>` |
| `selectMUIOption(combobox, text)` | click + `getByRole('option')` | MUI/custom Select |
| `searchAndSelect(input, text)` | fill + click first result | MUI Autocomplete typeahead |
| `selectFromDropdown(locator, value, opts?)` | auto-detects native vs custom (`{ by: 'label' }` supported) | universal dropdown |
| `selectFirstAvailableOption(locator)` | iterate options | API-populated dropdowns |
| `waitForToast(timeout?)` | waits `[role=alert]` | success/error toasts |
| `waitForApiResponse(url, method?)` | `waitForResponse()` | after submissions |
| `clickAndWaitForApi(locator, url, method?)` | `Promise.all([waitForResponse, click])` | simultaneous |
| `captureDOM(opts?)` | `evaluate()` DOM walk | locator discovery (MANDATORY before finalizing selectors) |
| `clickAndCaptureDOM` / `fillAndCaptureDOM` / `selectAndCaptureDOM` | action + snapshot | see DOM after interaction |

`captureDOM` options: `scope` (CSS area limit), `maxDepth` (8), `visibleOnly` (true), `saveToFile`
(→ `reports/dom-snapshots/`), `label`. It surfaces: role, id, name, class, type, placeholder, value,
aria-label, data-testid, data-cy, href, for, disabled, checked, selected, readonly, required.

→ BEFORE creating or extending `automation/pages/BasePage.js` (or adding any FS-2 wrapper / DOM-capture method), read `_sdet/knowledge/automation-agent/basepage-implementations.md` (full code, incl. `selectFromDropdown`).

## Data Verification Assertion Protocol (CREATE recipe + lifecycle — rules per op are in the YAML `data_verification_protocol`)

Rules and minimum counts: agent YAML `data_verification_protocol`. Direct API GETs MUST send the project's
required headers (e.g. tenant ID) + auth (multi-tenant lesson above).

**CREATE recipe (≥4 assertions):**
```javascript
await createPage.fillPatientForm(data);
const response = await createPage.submitAndWaitForApi();
expect(response.status()).toBe(201);                 // 1: POST status
const body = await response.json();
expect(body.id).toBeTruthy();                        // 2: body has id
const verify = await request.get(`/api/patients/${body.id}`, { headers: await TestData.getAuthHeaders(request) });
expect(verify.status()).toBe(200);                   // 3: GET confirms persistence
expect((await verify.json()).firstName).toBe(data.firstName);
await listPage.goto();
await expect(listPage.getPatientRow(data.firstName)).toBeVisible(); // 4: UI shows record
```

**Full CRUD lifecycle:** chain CREATE→READ→UPDATE→DELETE as a `mode: 'serial'` describe with a shared
`patientId`, verifying via API GET at each step (enums may differ: API `"MALE"` vs UI `"Male"`).
Also: cross-page verification for CREATE, reload verification for UPDATE, cascade verification for parent deletes.

## Smart Form Fill — Field Classification (Mode D/E)

→ In Mode D or E, or BEFORE generating/using `smartFillForm()`, read `_sdet/knowledge/automation-agent/smart-fill.md` (full field-classification table).

## Lessons Learned & Common Pitfalls (generic MUI/React/Keycloak — apply proactively)

> Example domains (primaryplus.life, customemr.ai) are illustrative; real URLs/keys live in
> `project-context.md` and `automation/.env.example`.

### 1. Keycloak / OIDC Authentication
Keycloak redirects to an external auth domain; its form uses `#username`, `#password`, `#kc-login` — NOT app
fields. Navigate to app login → wait for Keycloak redirect → fill `#username`+`#password` → click `#kc-login`
→ wait for the callback to the dashboard. Env vars: `TEST_USERNAME` / `TEST_PASSWORD` (Keycloak uses "username", not "email").

### 2. Re-login per test (when no storageState is used)
Without `storageState`, every test re-logs in for isolation; serial recorded flows log in once in
`test.beforeAll` on a shared page/context. If the project has a setup project + storageState, honor whatever
`playwright.config.js` defines.

### 3. MUI Component Selector Strategies
| MUI component | Problem | Correct selector |
|---------------|---------|-----------------|
| Autocomplete | no `<label>`; `<span>` text + combobox input; multiple "Open" buttons | `getByPlaceholder('…')` (unique placeholder) |
| TimePicker | dynamic IDs `#:r1k:`; placeholder flips `hh:mm aa`→`00:00 AM` | `getByPlaceholder('00:00 AM')` + `.nth()` |
| Select | renders `div[role=combobox]`, not `<select>`; no placeholder | `getByRole('combobox',{name})` or click + `getByRole('option',{name})` |
| Tabs | standard `role=tab` | `getByRole('tab',{name:'Monday'})` |
| Multiple identical buttons | strict-mode violation | scope by parent / unique attr (associated input placeholder) |

On a strict-mode multi-match, find a unique attribute on the specific instance — don't use the generic role.

### 4. Dynamic React IDs are unreliable
Never use recorded IDs like `#:r1k:`, `#tags-standard-option-0`; flag and replace any selector containing `:r` or `option-N`.

### 5. .env overrides baseURL
`require('dotenv').config()` in `playwright.config.js` loads `.env`; when config uses `process.env.BASE_URL`
the `.env` value wins over a hardcoded `baseURL`. Point `.env` at the target env first.

### 6. Headless DOM inspection for debugging
Unknown page or failing selector → `captureDOM()` (full page, `{ scope: '[role=dialog]' }`, or `clickAndCaptureDOM`); `{ saveToFile: true }` to keep it.

### 7. Multiple time pickers share a placeholder
Count and index relatively: `const t = getByPlaceholder('00:00 AM'); start = t.nth(count-2); end = t.last();`

### 8. Existing data on the page shifts selectors
Pre-filled rows from prior sessions break fixed indices. Use `count()` and target the LAST/NEWEST element.

### 9. Chrome Extension context usage
Use `claude --chrome` only when browser interaction is needed (Mode E, debugging); run Mode B/C/F without it to save context.

### 10. Live DOM vs source code selectors may differ
Source says `<button>Save</button>`, DOM renders `Save Patient`. Trust the live DOM for selector text; use source for structure/props.

### 11. Chrome Network tab shows the real API contract
In Mode E capture real request/response bodies and use them as ground truth for API assertions (docs/source may differ).

### 12. Dual verification catches silent failures
An optimistic toast can say "created" while the API returned 500. Always do a separate API GET after CREATE/UPDATE/DELETE.

### 13. MUI Select labels are `<span>` not `<label>` — use nth-index
`locator('label').filter({hasText:'State'})` returns nothing — never use it for MUI Selects. Discover order with
`document.querySelectorAll('div.MuiSelect-select[role="combobox"]')` (anchored to `aria-labelledby`), then
`modal.locator('div.MuiSelect-select[role="combobox"]').nth(N)`.

### 14. MUI Select options use full text, not abbreviations
Options render `'Oklahoma'`, not `'OK'`. Inspect real option text (`document.querySelectorAll('[role="option"]')`)
before writing test data — wherever display text ≠ underlying value.

### 15. MUI Autocomplete needs `searchAndSelect()`, not `selectMUIOption()`
Autocomplete needs typing to open. `<input>` with placeholder = Autocomplete (`searchAndSelect`);
`<div role="combobox">` = MUI Select (`selectMUIOption`). Click options via `getByRole('option',{name})` to avoid
"element detached" on re-renders.

### 16. MUI Checkbox — click the `<label>` wrapper, not the hidden `<input>`
`getByRole('checkbox').check()` fails ("did not change state"). Click `label.MuiFormControlLabel-root` filtered
by text — label-for fires React's synthetic event.

### 17. Masked phone inputs need `typeText()`, not `fill()`
`fill()` skips the formatter's React handler → "Phone is required". Use `typeText()` with plain digits
`faker.string.numeric(10)`; the mask formats them.

### 18. `getByRole('combobox')` matches more than `<select>` — verify with captureDOM
It also matches sidebar/nav `role=combobox`, so `.first()/.nth()` can silently hit the wrong one. Run
`captureDOM({scope:'main'})`, then use `locator('select').first()` (single), a verified `getByRole('combobox').nth(N)`,
or `getByLabel(...)`.

### 19. API URL pattern must match the real endpoint
`waitForResponse` with `url.includes('/providers')` fails when the real URL is `/provider/v1/providers`. Capture
the real URL from the Network tab and match a stable unique segment — or fall back to `clickSave()` + modal
closed + record visible in the list.

### 20. MUI X DatePicker — climb to YEAR view, don't type
The input is `readonly` (`fill()` does nothing; JS bypass fires no React events). Use the calendar: 3 views
(DAY `May 2026` / MONTH `2026` / YEAR `2016 – 2027`), switched by clicking the header BUTTON (not the wrapper
div). Any date (e.g. DOB 1955): climb to YEAR → decade-step → year → month → day (≤7 clicks). Pitfalls: 3 icon
buttons near the header (find the prev/next PAIR sharing a parent, sort by X); decade range uses en-dash `–`
(U+2013), parse `[–\-]`; days 1–7/25–31 appear twice (overflow) — `{ exact: true }`, scope to the popup, prefer 8–24.

**Full climb implementation + BasePage `selectDOB` wiring** → BEFORE automating any MUI X DatePicker, read `_sdet/knowledge/automation-agent/datepicker-climb.md`.

**Form gotchas that pair with DOB:** adult validation needs age ≥ 18 (use a year ~33y back, or switch to
"Minor"); Save can silently fail on an invalid required field (DOB=today → Age=0) — always verify post-save
state (URL change OR toast OR record in list), per Lesson 12.
