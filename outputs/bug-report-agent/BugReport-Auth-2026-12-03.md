# [BUG-AUTH-001] Auth API || Refresh token still accepted after it has been rotated

**Reported by**: Catcher (Bug Reporter) for Tushar Bhadane, QA
**Date**: 2026-12-03
**Jira**: ECURA-491 — https://thinkitive-ecura.atlassian.net/browse/ECURA-491

## Bug Details

| Field | Value |
|-------|-------|
| **Classification** | CONFIRMED_APPLICATION_BUG |
| **Reproduction** | REPRODUCED: 2 direct API runs on QA (2026-12-03 ~12:46 and 13:05 UTC) plus the automated API test, all with the same result |
| **Severity** | S2 (Major): session security weakens because a used refresh token never stops working. Exploiting it needs a refresh token to leak first; whether that can happen in the apps is not established, so this is not rated S1 (no evidenced exposure or bypass on its own) |
| **Priority** | P2 (High): security gap in sign-in that affects every portal; the likely fix is one realm setting, small enough for the current sprint |
| **Type** | Security / API |
| **Sprint** | ECURA Sprint 1 (active, ends 2026-12-18) |
| **Linked User Story** | ECURA-35: "As a Provider or Staff, I should be able to be signed out automatically after a period of inactivity…" (owns the refresh-token session mechanism; reproduced with a provider-portal account). Also related: ECURA-217 (same mechanism for patients; not reproduced with a patient account) |
| **Acceptance Criterion** | ECURA-35 AC 1: "While the user is active, the session continues: the refresh token issues a new access token, so an active user is never signed out." No AC says a used refresh token must stop working, so the basis is **OUTSIDE_DOCUMENTED_REQUIREMENTS** (a security defect with no AC) |
| **Duplicate Check** | NEW_FINDING. Searched: local `outputs/bug-report-agent/` (only token match is B13 in `2026-12-03-provider-explore/findings.md`, a UI page-refresh issue, unrelated) and the Known Issues list (empty). Jira ECURA was text-searched read-only earlier today at the user's request ("refresh token", "refresh", "logout", "session"): only stories ECURA-35 and ECURA-217 came back, no bugs |
| **Portal** | All portals use this API: Provider Portal (incl. Super Admin), Patient Portal |
| **Module** | Auth (sign-in / session) |
| **Page / Feature** | Backend API `POST /api/v1/auth/refresh` |
| **Environment** | QA (`https://api.qa.ecurahealth.com`) |
| **Browser/Device** | Not applicable: direct API calls (Node 24 fetch, Playwright APIRequestContext) on Windows 11 |

## Summary

`POST /api/v1/auth/refresh` returns a new refresh token each time it is called, but the old refresh token keeps working. It can be reused any number of times, and each reuse returns a fresh access and refresh token pair.

## Steps to Reproduce

**Precondition**: a provider-portal account that can sign in (QA Super Admin test account used).

1. `POST /api/v1/auth/login` with `{ "email": <account email>, "password": <password> }`. You get 200 `TWO_FACTOR_CODE_SENT`.
2. `POST /api/v1/auth/login/verify-code` with the same email and password and the 6-digit code. You get 200 `OK`. Note the `data.refreshToken` value (token **A**).
3. `POST /api/v1/auth/refresh` with `{ "refreshToken": "A" }`. You get 200 `OK` with a new `data.refreshToken` (token **B**, different from A).
4. `POST /api/v1/auth/refresh` again with `{ "refreshToken": "A" }` (the old token).
5. Repeat step 4.

## Expected Result

- Step 4 returns **401** because token A was replaced by token B in step 3.
- Reusing a replaced token should be rejected every time (and ideally end that session, since reuse suggests the token was stolen).

*Source: no AC states this (see Acceptance Criterion). The expectation follows from the API's own design: step 3 rotates the token, and a rotated token that stays valid gives no protection. It is the recommended practice for refresh-token rotation (RFC 9700, OAuth 2.0 Security Best Current Practice, §2.2.2 / §4.14).*

## Actual Result

- Step 4 returns **HTTP 200**, `"code":"OK"`, `"message":"Success"` with a new access token and refresh token.
- Step 5 does the same: HTTP 200 `OK` with another new token pair.
- Token A keeps working until the session times out or the user logs out.

## Technical Analysis (from codebase)

- **API**: `POST /api/v1/auth/refresh` (public endpoint, `SecurityConfig.java:37`) passes the token to Keycloak with `grant_type=refresh_token` (`backend/src/main/java/com/ecura/common/keycloak/KeycloakAuthClient.java:52-53`). The API does not check reuse itself; Keycloak decides.
- **Config**: `backend/docker/keycloak/ecura-realm.json` (branch `code-review` @ fccd223, 2026-12-03) sets `accessTokenLifespan`, `ssoSessionIdleTimeout` and `ssoSessionMaxLifespan` (lines 14-16) but has no `revokeRefreshToken` or `refreshTokenMaxReuse`. Keycloak's default for `revokeRefreshToken` is `false`, which leaves old refresh tokens valid after rotation.

**Observed**: an old refresh token returns 200 with new tokens after rotation (3 of 3 reuse attempts across 2 runs). Logout correctly revokes both tokens (refresh returns 401 `INVALID_CREDENTIALS`; `/me` returns 401 `UNAUTHORIZED`).
**Concluded**: the realm file in the repo leaves refresh-token revocation off.
**Hypothesis**: the QA realm has the same setting. Not checked directly: QA returns `accessTokenExpiresInSeconds: 3600` while the repo file sets `accessTokenLifespan: 300`, so the deployed QA realm does not exactly match the repo file. Patient sign-ins should behave the same (same realm), but no patient account was tested.

**Root cause confidence**: LIKELY. The behaviour matches Keycloak's default with `revokeRefreshToken` off, and the repo realm file doesn't set it. Not CONFIRMED because the deployed QA realm settings weren't read. Open question for the backend team: is the QA realm imported from this file or configured separately?

## Evidence

- **Test Case**: `automation/tests/api/auth.api.spec.js`, test "should reject a refresh token with 401 when it was already used for a refresh @critical". It fails on the 401 assertion and is marked `test.fail()` until fixed.
- **API log**: `outputs/bug-report-agent/evidence/BUG-AUTH-001-api-evidence.txt` (request IDs, tokens redacted). Key lines:

```
3 POST /api/v1/auth/refresh {A}  HTTP 200  code=OK  requestId=b47babd4-ae15-4ce5-a012-99696520ea31  -> refresh token B (B != A)
4 POST /api/v1/auth/refresh {A}  HTTP 200  code=OK  requestId=4b952b07-4680-4088-8a34-575880cb3fa1  -> new token pair  (expected 401)
5 POST /api/v1/auth/refresh {A}  HTTP 200  code=OK  requestId=ad00aebd-f7cd-4d70-a92f-23595a6ba9d3  -> new token pair  (expected 401)
```

- **Screenshot**: NOT_VISUAL. This is an API-only defect, so the API log above is the evidence.

## Suggested Fix

- In the `ecura` Keycloak realm, set `"revokeRefreshToken": true` and `"refreshTokenMaxReuse": 0`, in both `backend/docker/keycloak/ecura-realm.json` and the deployed QA realm (Realm settings → Tokens → Revoke Refresh Token).
- Check that the frontends always store and use the newest refresh token after each refresh; otherwise turning this on would sign users out.
- Retest: `cd automation && npx playwright test tests/api/auth.api.spec.js --project=api -g "already used"`. When fixed, the test reports "expected to fail but passed"; then remove its `test.fail()` line.

## Quality Gate

Quality Gate: 37 PASS · 0 FAIL · 0 BLOCKED · 29 NOT_APPLICABLE

- NOT_APPLICABLE:
  - Scenario Runner and PRELIMINARY items: not this input type.
  - 3 consolidation items: single API finding.
  - 3 screenshot items: API defect; NOT_VISUAL recorded and the API log kept.
  - 4 Jira Logging, all 10 Pre-Flight and all 6 Post-Creation items: no Jira approval yet.
  - Lesson capture: no failure resolved this run.
- Deviation noted: no screenshot exists for Jira pre-flight item "Screenshot file exists". If filed, the API evidence `.txt` is attached in its place.

## Jira Filing Status

Filed 2026-12-03 after explicit user approval ("yes log it to Jira").

| Operation | Result | Response |
|-----------|--------|----------|
| Duplicate search (Jira ECURA, Bugs: "refresh token", "revokeRefreshToken", "token") | PASS | 0 matching bugs |
| Pre-flight (summary format, ADF colours/rules, environment, sprint, no labels, priority) | PASS | 11 of 12 checks passed; the 12th is the link type (next row) |
| Pre-flight: link type `Causes` | BLOCKED | Not configured on this Jira site (available: Blocks, Cloners, Duplicate, Relates) |
| Create issue | PASS | HTTP 201, key **ECURA-491** (id 10512) |
| Attach evidence (`BUG-AUTH-001-api-evidence.txt`, in place of a screenshot) | PASS | HTTP 200, 1524 B |
| Link to user story ECURA-35 | BLOCKED | No `Causes` link type; waiting for the user to choose |
| Verify (fetch back) | PASS | Bug · Backlog · Priority High · Sprint "ECURA Sprint 1" · Environment set · labels [] · 1 attachment · 0 links |
