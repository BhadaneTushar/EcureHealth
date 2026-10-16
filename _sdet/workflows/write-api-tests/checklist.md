# Write API Tests — Quality Gate Checklist

**Workflow:** write-api-tests
**Agent:** Requester (API Test Agent)
**Purpose:** Verify that API tests are complete, stable, and follow best practices.

> Each checkpoint maps to a step in `_sdet/agents/api-test-agent.yaml` (or to `instructions.md` where marked).

---

## Checkpoint 0: Framework Setup — YAML `step_0_read_framework`, `framework_structure`

- [ ] `automation/` directory structure verified and complete
- [ ] `automation/api/BaseApi.js` exists (foundation file)
- [ ] `automation/tests/api/` directory exists
- [ ] `playwright.config.js` has `api` project configured
- [ ] `package.json` has `test:api` script
- [ ] `.env` file has `API_BASE_URL` configured
- [ ] Session memory initialized with existing files

## Checkpoint 1: API Specification & Scale — YAML `step_1_obtain_spec`; scale in `instructions.md` 1c

- [ ] API spec source selected (Swagger, Postman, source code, or manual)
- [ ] Existing `outputs/api-analysis-agent/` inventory reused if present (re-discovery only for what changed)
- [ ] API specification parsed and endpoints extracted
- [ ] Endpoints grouped by resource
- [ ] Auth requirements identified for each endpoint
- [ ] Scale selected (quick / standard / enterprise)

## Checkpoint 2: Endpoint Analysis — YAML `step_2_analyze`

- [ ] Endpoint catalog built with method, path, auth, request/response schemas
- [ ] Resources identified and grouped
- [ ] CRUD resources identified (resources with full Create/Read/Update/Delete)
- [ ] Dependencies mapped (e.g., create before update)
- [ ] Test categories planned per endpoint (positive, negative, auth, edge, error)

## Checkpoint 3: API Helper Classes — YAML `step_3_helpers`

- [ ] BaseApi.js exists and is NOT recreated (foundation file — extend only)
- [ ] API helper class created for each resource (`automation/api/ResourceNameApi.js`)
- [ ] All helpers extend BaseApi
- [ ] `basePath` defined in each helper constructor
- [ ] One method per endpoint action
- [ ] JSDoc comments on all public methods
- [ ] No duplicated methods across helpers — common methods in BaseApi
- [ ] All code uses CommonJS (`require`/`module.exports`)

## Checkpoint 4: API Test Specs — YAML `step_4_tests`

- [ ] Test files follow `resource-name.api.spec.js` naming convention
- [ ] Test files saved to `automation/tests/api/`
- [ ] Tests use `test.describe` blocks to group by resource
- [ ] Tests use `beforeEach` for setup (API helper + auth)
- [ ] Test names follow `should [expected] when [condition]` pattern
- [ ] Each test is independent (no inter-test dependencies)
- [ ] Tests tagged with `@api` + `@smoke`, `@regression`, or `@critical` (+ `@compliance` where applicable)
- [ ] CRUD lifecycle tests present for CRUD resources (category 1)
- [ ] Positive variations present (category 2, per scale)
- [ ] Validation tests present (missing fields, invalid types, boundaries — category 3)
- [ ] Business-rule negatives present (409 / 404 / state violations — category 4)
- [ ] Auth tests present — full auth set per endpoint (category 5)
- [ ] Applicable API-layer compliance tests present; inapplicable sub-categories documented with a "why N/A" comment (category 6)
- [ ] Error handling tests present (404, invalid IDs — category 7)
- [ ] Coverage gate met for every endpoint marked covered (positive AND negative AND auth AND compliance, schema validated)
- [ ] No inline API calls — all through API helper methods
- [ ] No hardcoded test data — all from fixtures/test-data.js; synthetic data only, no real PHI
- [ ] No hardcoded auth tokens (YAML critical_actions rule)
- [ ] Clean up of created test data in afterEach/afterAll

## Checkpoint 5: Execution & Report — YAML `step_5_report`

- [ ] All API tests pass (`npm run test:api`)
- [ ] Response schemas validated (not just status codes)
- [ ] All code uses CommonJS (require/module.exports)
- [ ] No duplicated methods across helpers or specs
- [ ] Coverage report saved to `outputs/api-test-agent/api-test-summary.md`
- [ ] Coverage gaps identified and documented (including categories skipped by scale)
- [ ] Recommendations for follow-up noted (including items for compliance-agent deep HIPAA verification)
- [ ] If specialized data was needed and no `outputs/test-data-agent/` spec existed, noted in Recommendations
- [ ] Bug Reporter suggested if failures found (`workflow.yaml` handoff)

---

**Gate Rule:** All checkpoint items must be checked before API tests are considered complete. If any test fails, investigate and fix before marking the checkpoint as done. Document any known limitations or untestable endpoints.
