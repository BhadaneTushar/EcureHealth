# [Project Name] — App Notes for the Scenario Runner

Facts about the application under test that make scenario execution fast and accurate. Fill in what you know
before the first run; Runner adds verified facts here as it learns them. No credentials in this file — they
live in `automation/.env` and are loaded by `session.js`.

## Environment

- UI: [QA UI URL] · API: [QA API URL]
- Tenants / programs: [list, or "single tenant"]
- Test timezone: [e.g. Asia/Kolkata] (set `RUNNER_TIMEZONE` in automation/.env)
- Scenario workbook: [Google Sheet URL], one tab per module (Google Sheets only)

## Role accounts (`session.js` role keys)

| Key      | .env keys     | Role in the app | Lands on      | Notes |
| -------- | ------------- | --------------- | ------------- | ----- |
| `admin`  | TEST_ADMIN_*  | [role]          | [landing URL] |       |
| `user`   | TEST_USER_*   | [role]          | [landing URL] |       |
| `[name]` | ROLE_[NAME]_* | [role]          | [landing URL] |       |

## Readiness (kit.js)

- App shell ready indicator (`RUNNER_READY_SELECTOR`): [e.g. `nav[aria-label="Main"]`]
- Loading indicators (`RUNNER_LOADING_SELECTOR`, replaces the default list): [e.g. `.spinner, [aria-busy="true"]`]
- Application error screen text (`RUNNER_APP_ERROR_TEXT`, regex): [e.g. `Something went wrong|Internal Server Error`]
- Polling / websockets that keep the network busy: [yes / no — the kit never waits for networkidle]

| Screen      | Route        | Ready indicator (locator)                     | Notes |
| ----------- | ------------ | --------------------------------------------- | ----- |
| [Dashboard] | [/dashboard] | [getByRole('heading', { name: 'Dashboard' })] |       |

## Auth & session behaviour

- Login form: [field labels, submit button, success landing, error messages]
- Logout: [menu path, confirmation dialog?, toast]
- Session storage: [localStorage / sessionStorage keys, cookies]
- Forgot / reset password: [screens, OTP length + validity, messages]
- Token lifetimes: [access / refresh], inactivity timeout: [value or "none"]

## Screen notes

- [Screen]: [controls, quirks, selectors that work]

## Known defects seen (check Jira before reporting again)

- [defect — first seen date]
