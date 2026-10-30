# Case Design — reference for test-case-agent (Scriptor)

> **Read this file when:** writing test cases in [GT] Step 4 (and the Step 5 cross-portal / API / security patterns). Every rule here is binding. Scenario-level technique selection and coverage optimization belong to test-scenario-agent — this file covers how a finalized scenario becomes executable cases.

## 1. From scenario to cases

1. Read the scenario row: Scenario ID, User Story + AC, Category, Technique, Priority / Risk, Test Layer, API Endpoint, Pre-Conditions, general Test Steps, Test Data, Expected Result.
2. Pull the evidence the scenario points to: Test Surface Map rows (fields, rules, states, roles), Dependency Map rows (D-NNN), Technique Design rows, Open Questions.
3. List the distinct test conditions (Section 2 per technique).
4. One case per condition that needs its own data, preconditions, path, permission, or outcome. Conditions that share all five may share one case.
5. Each condition is either written, or recorded as Blocked (OQ) / Skipped (reason) in the coverage report.

**Split** when a condition changes: the role, the portal, the record state, the data class or boundary value, the destination being verified, the failure mode, or the expected result.
**Do not split** to repeat the same class, the same boundary side, or the same outcome with different but equivalent values.

## 2. Technique → test conditions

| Code | Derive cases from | Rules |
|------|-------------------|-------|
| EP | Each valid and invalid class of each input in the scenario | One representative per class; invalid classes one at a time (never two invalid inputs in one case unless the scenario tests their combination) |
| BVA | Each documented bound (length, number, date, count, size) | Default 2-value per bound: min-1, min, max, max+1; add min+1 / max-1 when the scenario or AC calls for 3-value. Empty / zero / null are separate conditions for strings and collections. Floats: the value one step of the documented precision beyond the bound. **No documented bound → no BVA case; raise an Open Question** |
| DT | Each collapsed rule of the scenario's decision table | One case per rule (condition values → action); include documented invalid / conflicting combinations; never re-expand don't-care cells into extra cases |
| ST | Each transition in the documented state model | Valid transitions; invalid transitions (attempt + expect rejection, state unchanged); role-restricted transitions; state-dependent behavior (what is allowed in each state); persistence after reload. Never invent a state or transition |
| UC | The main flow + each documented alternate / error flow | Main flow end-to-end in one case; each alternate or error flow its own case; role changes mid-journey are separate cases |
| SY | Each documented format rule | Valid forms per the rule; invalid forms (missing part, wrong separator, wrong length, illegal character) per the rule — not generic regex trivia |
| EG | Risky inputs and defect history | Cite the basis: "defect BUG-X", "implementation evidence", or "hypothesis (experience)". Expected results for hypotheses come only from documented behavior; otherwise the case is Blocked with an OQ |
| PW | The scenario's pairwise rows | One case per pairwise row; always keep mandatory combinations (security, permission, critical rule, documented high-risk interaction) even when pairwise reduction would drop them |
| CE | Documented cause → effect relations | One case per effect-producing cause combination in the scenario |
| EX | Areas the scenario marks exploratory | Do not write a scripted case for an EX charter; record it as a follow-up for exploratory-test-agent in the coverage report |

Tag a case with a technique only if the case exercises that technique's condition. A UC journey that also checks an invalid email class carries `UC` + `EP`.

## 3. CRUD lifecycle assessment

For every entity in scope, mark each operation **Supported**, **Restricted (role)**, or **Not supported** from the stories / API / UI evidence, then:
- Supported → Create / Read / Update / Delete cases from the agent's CRUD checklist, plus the full lifecycle case (Create → Read → Update → Verify → Delete → Verify deletion)
- Restricted → a case per restricted role proving the operation is hidden or denied, and that data is unchanged
- Not supported → record "Delete not supported (AC-EPIC-USR-US-005.3)" in the coverage report; add a case only if the UI or API exposes the operation anyway

## 4. Writing a case

- **Description:** "Verify that <role> <can / cannot> <behavior> when <condition>" — one behavior.
- **Preconditions:** role (from project-context.md), portal, starting page, required records and their state, feature flags. Never credentials — "Signed in as Provider (role credentials from project-context.md)".
- **Test data:** synthetic, realistic, consistent: the same synthetic record across related UI, API, and cross-portal cases (e.g. client "Maya Ortiz", identifier generated per run). Give the exact value for BVA / EP / SY cases ("Password: 'Abcdef1' (7 chars)").
- **Steps:** one action per step, with its data; name the screen / control by its visible label; include the save / submit step and the navigation to where the result is checked.
- **Expected per step:** only for steps whose outcome matters (validation shown, record saved, redirect).
- **Overall expected result:** observable and verifiable — message, field state, record values, URL route, HTTP status, absence of change. Exact text only when the spec gives it; otherwise describe the behavior and cite the OQ.
- **Never:** "verify the feature works", "works as expected", combined unrelated checks, real environment URLs, tokens, PHI.

## 5. Cross-portal / cross-module integration cases

Use the Dependency Map row: source, destination(s), shared entity and fields, direction, sync timing, roles, record identifier, status (Confirmed / Inferred / Unresolved).

Pattern (example: client name edited in the Client Portal, shown in the Provider and Admin Portals):
1. Prepare a synthetic client record; note its current name and unique identifier
2. Sign in to the source portal as the authorized role
3. Edit the client name; save
4. Verify the source shows the new name (and the save confirmation)
5. Sign in to / open the destination portal as its role
6. Locate the same client by the identifier (not by name)
7. Verify the updated name in every documented destination view (list, detail, related records)
8. Refresh / reopen and verify the value persists
9. Verify another client record is unchanged
10. Verify a role without edit rights cannot change the name (separate case when the role or portal differs)

Split per destination view when they can fail independently, per role, per sync behavior (immediate vs scheduled), and per failure mode (save failure, destination unavailable). A Dependency row that is **Inferred** or **Unresolved**, or a documented question (e.g. "invoices keep a snapshot?"), makes that destination's case **Blocked** with the OQ. Never assume bidirectional or immediate sync.

## 6. API cases

Only endpoints, methods, payload fields, status codes, and auth rules found in api-analysis / architecture / SRS outputs. Per scenario, as it calls for them:
- valid request → documented status + response schema + persisted data
- required field missing / null / empty / wrong type / malformed / unexpected extra field → documented validation status and error shape
- unauthenticated, wrong role, other user's / tenant's resource (IDOR) → documented 401 / 403 / 404 behavior
- nonexistent ID; duplicate submission / idempotency where documented
- UI-to-API consistency: the UI shows what the API returns for the same record

Put the method + path in the steps, the payload as synthetic JSON in TEST DATA, and the status + key response fields in the expected result. No token values — "valid Provider token".

## 7. Security & permission cases

Role × action matrix from the scenario (allowed and denied); unauthorized read / write; cross-user and cross-tenant isolation; sensitive-data exposure in UI, API responses, exports, and logs where the scenario names it. Authorized QA environment only; destructive or security-sensitive steps are marked in PRE-REQUISITE ("Requires authorization before execution").

## 8. Severity

Test case severity = the impact class if this case fails. Parent Risk / Priority → Critical/P1 S0 · High/P2 S1 · Medium/P3 S2 · Low/P4 S3. Different from the parent only with a reason in Comments. Not the bug severity of a defect found by the case (shared.md) and not a priority.

## 9. testcases JSON row (example)

```json
{
  "id": "TC-AUTH-002",
  "module": "Login",
  "userStories": ["EPIC-AUTH-US-001"],
  "acIds": ["AC-EPIC-AUTH-US-001.2"],
  "scenarioIds": ["TS-AUTH-002"],
  "techniques": ["BVA"],
  "source": "scenario",
  "category": "Negative",
  "priority": "P2",
  "automation": "Yes",
  "description": "Verify that sign-in is rejected when the password has 7 characters",
  "type": "Validation",
  "severity": "S1",
  "preconditions": "Provider account exists and is Active; user is signed out on the sign-in page",
  "testData": "Email: maya.ortiz@example.test; Password: 'Abcdef1' (7 chars)",
  "steps": [
    { "action": "Enter the email in Email" },
    { "action": "Enter the 7-character password in Password" },
    { "action": "Click Sign In", "expected": "The password length validation is shown on the Password field" }
  ],
  "expectedResult": "The user stays on the sign-in page and no session is created"
}
```
