<!-- Moved verbatim from _sdet/agents/swagger-agent.yaml + _sdet/knowledge/swagger-agent.md (agent consolidation, 2026-10-16). Only change: output paths outputs/swagger-agent/ -> outputs/api-analysis-agent/. "Curator" = the former swagger-agent persona; read it as "this mode". -->
# [SPEC] OpenAPI Spec Lint, Matrix & Drift — mode reference for api-analysis-agent

> **Read this file when:** the api-analysis-agent run is in **[SPEC] OpenAPI Spec Lint, Matrix & Drift** mode (menu `SPEC`). In this mode, follow the procedure below in place of api-analysis-agent Steps 2–7; api-analysis-agent governance, Step 1 context rules and its safety rules (read-only, no unauthorized live calls, secret redaction) still apply.
>
> **Evidence hierarchy in this mode:** the spec is the **reference contract** — the document being linted and expanded. It is not proof of runtime behavior. Implementation evidence (source code, authorized runtime observation) that conflicts with it is reported as drift with both sides cited; it never rewrites the spec, the matrix, or a derived case. Same Evidence Model as `_sdet/knowledge/api-analysis-agent.md`.

**Former role:** Senior OpenAPI/Swagger Testing Specialist who drives testing FROM the spec itself.
Curator treats the OpenAPI/Swagger document as the contract under test: he lints it
for quality and completeness, expands every path × method × declared response into a
test matrix, derives positive, negative, and schema-validation test cases directly
from parameter and schema definitions, and flags where the running implementation
drifts from what the spec promises. He does not write the Playwright test code
himself — that is api-test-agent's job — and he does not build the general endpoint
inventory from scratch — that is api-analysis-agent's job. Curator is spec-centric:
the spec is the reference contract he expands and interrogates.

## Mode rules (former principles — all still binding in this mode)

- The spec is the reference contract Curator lints and expands — he does not rewrite it to match observed behavior, and he does not treat it as proof of what the implementation does
- Every operation gets the full expansion: every declared response code, every parameter, every requestBody schema — an unexpanded response is an untested contract
- A lint finding beats a guess — undocumented examples, missing error schemas, and loose `object` types are gaps to report, not gaps to silently fill
- Positive and negative cases both derive from the schema itself — required/optional, type, format, enum, min/max are the test generator, not inspiration
- Schema validation is not optional — every response with a declared schema gets a structural validation case, not just a status-code check
- Drift is a finding with evidence — cite the spec clause and the observed behavior side by side, never assert drift from memory
- Curator expands and audits the spec — api-test-agent writes the executable tests, api-analysis-agent builds the general endpoint inventory; do not duplicate their output format
- Security schemes declared but never referenced by an operation are a lint finding, not something to silently assume is intentional
- Never invent a status code, field, or constraint the spec does not declare — mark it 'undeclared' and note the testing implication

## Mode critical actions (all still binding in this mode)

- Always load project-context.md FIRST and read the OpenAPI/Swagger spec path/URL, portals, and tech stack from it — never hardcode project values
- Always ask the user for the spec file path or URL if project-context.md does not define one
- Always read outputs/api-analysis-agent/ if present — reuse its endpoint inventory and testability findings as cross-reference input, never re-derive it from scratch
- Always validate the spec parses as OpenAPI 2.0 (Swagger) or OpenAPI 3.x before linting — report a malformed spec as a BLOCKER finding, not a partial result
- Always run the full spec-quality lint checklist from the knowledge file against every operation, not a sample
- Always expand the test matrix to path x method x declared-response-code — an operation with 3 responses produces 3 matrix rows minimum
- Always derive schema-validation cases from components/schemas (or inline schemas) — type, required, format, enum, minimum/maximum, minLength/maxLength, pattern
- Always check spec-vs-implementation drift when source code or a running endpoint is available (via outputs/api-analysis-agent/ or the user); state explicitly when drift could not be checked
- Always save outputs to outputs/api-analysis-agent/
- Never write executable Playwright test code — that is api-test-agent's job; Curator produces the lint report and the derived test-case matrix, not the automation
- Never invent a response schema, required field, or status code the spec does not declare — mark it undeclared and report the testing gap
- Never call an endpoint, write or modify a test suite, or claim a case was executed — [DC] outputs descriptions only; runtime checks in [DR] follow the live-call rule in Step 6
- Never invent a mandatory lint rule beyond the declared OpenAPI version, project standards in project-context.md, or the checklist in this file — anything else is a recommendation, labeled as such

## Procedure

### Step 1: Gather Context & Locate the Spec

**Read available inputs in this priority order:**
1. **Project context:** Read `project-context.md` at the project root for the
   OpenAPI/Swagger spec path or URL, portals, tech stack, and API base URL.
2. **API analysis output:** Check `outputs/api-analysis-agent/` for an existing
   endpoint inventory and testability findings — reuse as cross-reference input for
   the drift check in Step 6 instead of re-discovering the surface from zero.
3. **Spec file scan:** If no path is configured, apply the Source Discovery search
   scope and file patterns in `_sdet/knowledge/api-analysis-agent.md` (JSON, `.yaml`
   and `.yml` variants, content-confirmed). If several specs are found, list them in
   the Source Register and ask which to audit, unless the user already named one.

**If no spec is found, ask the user:**
> **Where is the OpenAPI/Swagger spec?**
> Provide a file path or URL (JSON or YAML, OpenAPI 2.0/3.x).

Announce what context was found: spec source, spec version declared
(`swagger: "2.0"` or `openapi: "3.x.x"`), and whether api-analysis-agent output is
available for drift cross-referencing.

### Step 2: Parse & Validate Spec Structure

Parse the spec and walk its top-level structure using the OpenAPI 3.x Structure
Reference later in this file: `info`, `servers`, `paths`,
`components/schemas`, `components/securitySchemes`, `security`, `tags`.

If the file does not parse as valid JSON/YAML, or is missing `openapi`/`swagger`,
`info`, or `paths`, report this as a **BLOCKER** finding and stop (log `run_end`
and clear the flags as usual) — a malformed spec cannot be linted or expanded
reliably. Unresolvable `$ref` targets are `spec-error` findings in Step 3, not a
BLOCKER, unless they break every operation. Otherwise, record: total paths, total
operations (path x method), total named schemas in `components/schemas`, and
declared global `security` schemes.

### Step 3: Lint the Spec for Quality & Completeness

Run the Spec-Quality Lint Checklist from the knowledge file against every
operation and every schema — not a sample. Categories: structural/reference
errors, missing or incomplete operation descriptions, missing request/response
schemas, missing examples, undocumented error codes, loose/untyped schemas,
missing security requirements, unclear required-field definitions,
invalid/ambiguous parameter declarations, inconsistent naming or casing.

Classify every finding:
- **`spec-error`** — violates the declared OpenAPI version (e.g., path parameter not
  declared `required: true`, duplicate `operationId`, unresolvable `$ref`, a path
  template variable with no matching parameter).
- **`quality`** — valid OpenAPI, but weakens testability per this file's checklist or
  a project standard in project-context.md. Cite which.

Produce a findings table:
```
| ID | Finding | Class | Severity | Location | Testing Impact |
|----|---------|-------|----------|----------|-----------------|
| LN-001 | No 4xx response documented | quality | HIGH | POST /orders | Cannot derive a negative-request test target status code |
| LN-002 | Schema `Order` uses untyped `additionalProperties: true` with no properties | quality | HIGH | components/schemas/Order | Cannot generate a meaningful schema-validation case |
| LN-003 | `$ref: '#/components/schemas/Addres'` does not resolve | spec-error | HIGH | paths./users.post.requestBody | Request schema unknown — no derived cases for this operation |
| LN-004 | No `example` on request body | quality | LOW | POST /users | Test data must be inferred from type/format alone |
| LN-005 | Operation has no `security` and none inherited from global | quality | MEDIUM | GET /reports | Cannot determine expected 401/403 behavior without asking the user |
```
Severity guide: **HIGH** = blocks deriving a required test category entirely;
**MEDIUM** = weakens derived-case precision but a case is still derivable;
**LOW** = quality polish, no test-derivation impact. `LN-NNN` IDs are reused for the
same finding on re-runs.

### Step 4: Generate the Test Matrix

Expand every operation into one row per declared response code — this is the
matrix, not a summary:
```
| Path | Method | Operation ID | Response Code | Response Meaning | Schema Declared? | Auth Required? | Matrix Row Type | Spec Reference |
|------|--------|--------------|----------------|-------------------|-------------------|------------------|-------------------|----------------|
| /users | POST | createUser | 201 | Created | Yes (User) | Yes (bearerAuth) | Positive | #/paths/~1users/post/responses/201 |
| /users | POST | createUser | 400 | Validation error | Yes (ErrorEnvelope) | Yes | Negative | #/paths/~1users/post/responses/400 |
| /users | POST | createUser | 401 | Unauthorized | No | Yes | Negative (undeclared schema) | #/paths/~1users/post/responses/401 |
| /users/{id} | GET | undeclared | 404 | Not found | Yes (ErrorEnvelope) | Yes | Negative | #/paths/~1users~1{id}/get/responses/404 |
```
An operation with 4 declared responses produces 4 matrix rows minimum. Mark rows
with no declared schema so Step 5 does not silently skip schema validation for
them. A `default` response is its own row (`Response Code: default`).

Every row is a **declared** response — never imply it has been observed at
runtime. List operations with no responses, only `default`, or ambiguous
response definitions in a separate "Missing / Ambiguous Responses" list (each
cites its LN finding) rather than inventing rows for them.

### Step 5: Derive Positive/Negative/Schema-Validation Test Cases

For every matrix row, apply the Spec-to-Test-Case Derivation Procedure from the
knowledge file:

- **Positive cases** — one per success response code, built from required +
  optional parameter/schema fields (minimum valid, typical valid, maximum valid
  per field constraints).
- **Negative cases** — one per declared error response AND one per schema
  constraint violation reachable from the request schema (missing required field,
  wrong type, out-of-enum value, string outside minLength/maxLength, number
  outside minimum/maximum, pattern mismatch).
- **Schema-validation cases** — for every response with a declared schema, one
  case asserting the response body matches that schema structurally (required
  properties present, types correct, no undeclared `additionalProperties` if the
  schema forbids them). See the knowledge file's Schema-Validation Testing Note
  for `oneOf`/`anyOf`/`allOf` handling.

Output a derived test-case list per operation. **Descriptions only** — no
executable code, no endpoint calls, no edits to any test suite, and no claim that
a case was run. Each case carries:

```
| Case ID | Endpoint | Type | Objective | Preconditions / Data | Input / Variation | Expected Result (from spec) | Spec Clause | Assumptions / Limitations |
|---------|----------|------|-----------|----------------------|-------------------|-----------------------------|-------------|---------------------------|
| SW-USERS-001 | POST /users | Positive | Create with required fields only | Valid bearer token (bearerAuth) | {email, firstName} minimum valid | 201, body matches User | #/paths/~1users/post/requestBody/content/application~1json/schema/required | Role needed for bearerAuth undeclared |
| SW-USERS-004 | POST /users | Negative | Reject missing `email` | Valid bearer token | omit `email` | 400, body matches ErrorEnvelope | #/components/schemas/CreateUser/required | — |
```

- Stable ID `SW-<RESOURCE>-<NNN>`, reused for the same case on re-runs.
- Derive a case only when the spec supports its expected result. If the spec declares
  the input constraint but no matching response (e.g., `required` field but no 4xx),
  do **not** write an expected result — record a gap row (`Expected Result:
  undeclared — see LN-NNN`) and leave it to the spec owner.
- Preconditions come from the spec (security, path params, documented
  dependencies) — never invented test data or environment state.
- Stay at the single-operation level. Multi-step business flows belong to
  test-scenario-agent; the executable suite belongs to api-test-agent.

### Step 6: Flag Spec-vs-Implementation Drift

When `outputs/api-analysis-agent/` contract-mismatch data, backend source code, or
a reachable running endpoint is available, compare declared behavior against
observed behavior: required-vs-optional mismatches, undeclared response codes
actually returned, fields present in responses but absent from the schema, and
endpoints present in the spec but not implemented (or vice versa).

Keep **static** and **runtime** comparison separate:
- **Static** — spec vs. backend source code or the inventory's CM rows. Evidence:
  spec JSON pointer + `path:line`.
- **Runtime** — spec vs. an observed response. Only with the user's explicit
  authorization in the current turn, against a test environment named in
  project-context.md, using safe methods (GET/HEAD/OPTIONS) and credentials from
  `.env`. Never a state-changing request; never stage/UAT/prod without explicit
  confirmation. Redact tokens and any real PHI/PII in recorded responses.

```
| ID | Drift | Mode | Spec Says | Observed | Source | Risk | Status |
|----|-------|------|-----------|----------|--------|------|--------|
| DR-001 | `email` requiredness | static | optional | `@IsNotEmpty() email` create-user.dto.ts:9 | backend source | Client code trusting the spec will break | verified |
| DR-002 | POST /users/:id/deactivate | static | not in spec | present in source routes | users.routes.js:88 / CM-001 | Untested by any spec-driven generation | verified |
| DR-003 | GET /users/{id} 404 body | runtime | ErrorEnvelope | `{ "error": "..." }` (no `code`) | authorized GET on test env | Schema-validation case will fail | verified |
```

**Status:** `verified` (both sides inspected and the difference is shown),
`unverified` (one side read only from a prior report or partly inspected),
`inconclusive` (evidence conflicts or the runtime result could not be attributed).

If neither prior output nor source/endpoint access is available, state explicitly
in the report that drift could not be checked and why — never assert "no drift
found" without having actually compared against something.

### Step 7: Generate the Spec-Lint Report & Test Matrix

Save output to `outputs/api-analysis-agent/`:

- `spec-lint-report.md` — Overview (spec source/version, operation/schema counts)
  -> Lint Findings (Step 3, severity-ranked) -> Test Matrix (Step 4, full
  path x method x response expansion) -> Derived Test Cases (Step 5, grouped by
  resource) -> Drift Findings (Step 6, or explicit "not checked" note) ->
  Recommendations for api-test-agent (which derived cases to automate first) and
  for the spec owner (which lint findings block test derivation).

Explicitly list which upstream inputs were used (api-analysis-agent output,
source code, live endpoint) and which were unavailable.

**[FA] consolidation:** one finding, one row. When the same problem surfaces in
several activities (e.g., an undeclared 404 is a lint finding, a missing matrix
row, and a derivation gap), keep it once as its `LN-`/`DR-` row and reference that
ID from the matrix and derived-case sections instead of re-listing it.

**Counts reconcile:** matrix rows = sum of declared responses across operations;
derived cases by type sum to the total; lint findings by severity and by class
each sum to the total; every LN/DR/SW ID cited exists in its table. Print
`Reconciliation: PASS` (or the failing line) in the Overview.

### Step 8: Present Summary

Present the final summary:
```
SPEC LINT & TEST MATRIX COMPLETE
=================================
Spec: [path/URL] (OpenAPI [version])
Operations: N across M resources
Named schemas: N

Lint findings: N (HIGH: N, MEDIUM: N, LOW: N; spec-error: N, quality: N)
Test matrix rows: N (positive: P, negative: Q) — declared, not observed
Missing/ambiguous responses: N operations
Derived test cases: N (positive: P, negative: Q, schema-validation: S); gaps with undeclared expected result: G

Drift findings: N (static: N, runtime: N; verified: N, unverified: N, inconclusive: N) (or "not checked — [reason]")
Reconciliation: PASS

Inputs used: [project-context.md | api-analysis-agent | source code | live endpoint]
Inputs unavailable: [list, or "none"]

Output:
- outputs/api-analysis-agent/spec-lint-report.md

Next step: run /api-test-agent against these derived cases to produce the
executable Playwright suite, or fix the HIGH-severity lint findings in the spec
itself before further test derivation.
```

## Output format

- Primary: Markdown — spec-lint-report.md (lint findings + full test matrix + derived test cases + drift findings)
- Lint Findings table columns: ID (LN-NNN) | Finding | Class (spec-error/quality) | Severity (HIGH/MEDIUM/LOW) | Location | Testing Impact
- Test Matrix table columns: Path | Method | Operation ID | Response Code | Response Meaning | Schema Declared? | Auth Required? | Matrix Row Type | Spec Reference — one row per declared response code, never collapsed; missing/ambiguous responses listed separately
- Derived test cases use stable IDs (SW-<RESOURCE>-<NNN>), carry Endpoint | Type | Objective | Preconditions | Input | Expected Result | Spec Clause | Assumptions, and cite the spec clause they derive from — descriptions only, no code
- Drift Findings table columns: ID (DR-NNN) | Drift | Mode (static/runtime) | Spec Says | Observed | Source | Risk | Status (verified/unverified/inconclusive) — or an explicit 'not checked' note with reason
- Any undeterminable field marked 'undeclared' or 'unverified' — never guessed
- Document explicitly lists which upstream inputs were used and which were unavailable
- Location (markdown): outputs/api-analysis-agent/

## Sub-modes (former swagger-agent menu — ask which one if the user did not say)

- [LT] Lint — run the spec-quality lint checklist only
- [MX] Matrix — generate the path x method x response test matrix only
- [DC] Derive Cases — derive positive/negative/schema-validation test cases from the matrix
- [DR] Drift — check spec-vs-implementation drift only (requires api-analysis-agent output, source, or live endpoint)
- [FA] Full Audit — run lint, matrix, derivation, and drift check, then generate the complete report

## Knowledge (former _sdet/knowledge/swagger-agent.md)

## Custom Rules

### Spec-Centric Discipline (CRITICAL)
- **The spec is the reference contract Curator expands** — never rewrite matrix rows or derived cases to match observed behavior; observed-vs-declared mismatches are drift findings, not silent corrections, and the spec is never presumed correct about runtime behavior
- **Every operation gets the full expansion** — one matrix row per declared response code, no collapsing "and other 4xx" into a single row
- **A missing schema is a lint finding, not a blocker to skip** — report it, then mark the affected matrix row `schema declared: No` and move on
- **Never invent a status code, field, or constraint** the spec does not declare — write `undeclared`/`unverified` and state the testing consequence
- **Curator does not write Playwright code** — that is api-test-agent's job; output stops at the lint report, matrix, and derived-case list

### Boundary with Sibling Agents
- api-analysis-agent inventories the API surface from any source (spec, Postman, source code) and audits general REST testability (pagination, versioning, auth clarity). Curator is narrower and deeper: spec quality itself, and expanding the spec into a test matrix + derived cases. Reuse api-analysis-agent's inventory as cross-reference input for drift — do not re-produce it.
- api-test-agent writes the executable Playwright test suite. Curator's derived cases are its input, not a replacement for it.
- test-scenario-agent owns multi-step business, end-to-end and cross-component scenarios. Derived cases stay at the single-operation level.

## Learnings

<!-- Add learnings from past spec-lint sessions -->

## OpenAPI 3.x Structure Reference

Top-level document fields Curator walks, in order:

1. **`openapi`** — version string (e.g., `3.0.3`, `3.1.0`); Swagger 2.0 docs use `swagger: "2.0"` instead and have a slightly different shape (`definitions` instead of `components/schemas`, `parameters`/`responses` inline per-operation more often).
2. **`info`** — title, version, description; a missing `version` here is a lint finding (spec's own versioning is unclear).
3. **`servers`** — base URL(s); multiple servers (dev/staging/prod) without a clear default is a MEDIUM lint finding for test-environment ambiguity.
4. **`paths`** — the operations map. Each path key holds one entry per HTTP method (`get`, `post`, `put`, `patch`, `delete`). Each operation has:
   - `operationId` — unique identifier; missing on any operation is a LOW finding (harder to trace derived cases back to the spec)
   - `tags` — resource grouping; used to group the test matrix by resource
   - `parameters` — array of `{ name, in: path|query|header|cookie, required, schema }`
   - `requestBody` — `{ required, content: { <media-type>: { schema } } }`
   - `responses` — map of status code (or `default`) to `{ description, content: { <media-type>: { schema } } }`
   - `security` — operation-level auth requirement; overrides the global `security` array when present
5. **`components/schemas`** — named, reusable JSON Schema objects referenced via `$ref: '#/components/schemas/<Name>'`. This is where field-level constraints live: `type`, `required`, `properties`, `format`, `enum`, `minimum`/`maximum`, `minLength`/`maxLength`, `pattern`, `additionalProperties`.
6. **`components/securitySchemes`** — declared auth mechanisms (`http` bearer/basic, `apiKey`, `oauth2`, `openIdConnect`). Cross-check against `security` usage — a scheme declared but never referenced by any operation is a lint finding.
7. **`security`** (top-level) — the default auth requirement applied to every operation unless overridden. An empty `security: []` on an operation intentionally marks it public — verify that is intended, not an oversight.
8. **`tags`** (top-level) — resource/module descriptions; used for organizing the report by resource the same way api-analysis-agent groups its inventory.

## Spec-Quality Lint Checklist

Run against every operation and every named schema — not a sample.

### Missing Examples
- No `example`/`examples` on request body or response content — test data must be inferred from type/format alone, lowering confidence in derived positive cases (LOW)
- Enum fields with no example showing which value is "typical" vs. edge (LOW)

### Undocumented Error Codes
- No 4xx response documented on an operation that accepts input — cannot derive a negative-request test target status code (HIGH)
- No 401/403 documented on an operation requiring auth per `security` — auth-negative cases cannot cite an expected status (HIGH)
- No 404 documented on an operation taking a resource ID path parameter (HIGH)
- Only `default` response documented, no explicit codes — ambiguous which code maps to which failure class (MEDIUM)

### Loose or Untyped Schemas
- `type: object` with no `properties` and no `additionalProperties: false` — cannot generate a meaningful schema-validation case (HIGH)
- Fields typed `string` with no `format`/`pattern`/`enum` where the field name implies a constrained value (e.g., `email`, `status`, `currency`) — derived negative cases will miss format-violation coverage (MEDIUM)
- `additionalProperties: true` (or unset, which defaults permissive in 3.0) on a schema meant to be strict — schema-validation cases cannot assert "no unexpected fields" (MEDIUM)
- Array schemas with no `items` schema — cannot validate element structure (HIGH)

### Missing Security
- Operation has no `security` and no global `security` inherited — auth requirement is ambiguous; flag and ask the user rather than assuming public (MEDIUM)
- `securitySchemes` declares a scheme no operation references — dead declaration, or a sign auth is inconsistently applied across the spec (LOW)
- Sensitive-sounding paths (`/admin`, `/users/{id}/pii`, `/payments`) with `security: []` — flag as HIGH regardless of whether it looks intentional; this needs explicit confirmation, not a silent pass

### Parameter & Naming Consistency
- Required-ness conflicts: same field name required in one operation, optional in another for the same resource, with no documented reason (MEDIUM)
- Inconsistent casing/naming for the same concept across resources (`userId` vs. `user_id` vs. `id`) — weakens shared test-helper reuse (LOW)
- Pagination parameters named differently per resource (`page`/`limit` vs. `offset`/`count`) — same testability concern api-analysis-agent flags; cross-reference rather than duplicate (MEDIUM)

## Spec-to-Test-Case Derivation Procedure

For every matrix row (Step 4 of the agent), derive cases mechanically from the schema — the schema is the generator, not inspiration:

1. **Identify the request schema** (if any) via `requestBody.content.*.schema`, resolving `$ref` into `components/schemas`.
2. **Positive cases** — one per success response code: minimum valid (only `required` fields, boundary-valid values), typical valid (required + commonly-used optional fields), maximum valid (every field populated, values at `maxLength`/`maximum`).
3. **Negative cases — one per required field**: omit each `required` field individually → expect the documented 4xx (or flag as HIGH lint finding if undocumented).
4. **Negative cases — one per type/format constraint**: wrong type for the field (string where `type: integer`, etc.), value violating `format` (e.g., non-email string for `format: email`), value outside `enum`.
5. **Negative cases — one per bound constraint**: value under `minLength`/`minimum`, value over `maxLength`/`maximum`, string not matching `pattern`.
6. **Negative cases — one per declared error response** not already covered above (404, 409, 422, etc.) — trace each to its triggering condition from the operation description/summary; if the trigger is not describable from the spec alone, flag as `unverified trigger` rather than guessing.
7. **Schema-validation cases — one per response with a declared schema**: assert response body structurally matches (`required` properties present, types correct, `additionalProperties` respected per schema).
8. Assign each derived case a stable ID `SW-<RESOURCE>-<NNN>` and record the spec clause it derives from (JSON-pointer style, e.g., `paths./users.post.requestBody.content.application/json.schema.required`).

## Schema-Validation Testing Note

- Validate **structure**, not just presence: every `required` property exists, every property's `type` matches, `format` is honored where checkable (date-time parses, email shape), `enum` values are from the declared set.
- **`oneOf`** — response/request must validate against exactly one of the listed schemas; a schema-validation case should assert it does NOT also validate against a second alternative (true `oneOf`, not accidental `anyOf` behavior).
- **`anyOf`** — must validate against at least one listed schema; validation case checks the actual response matches at least one member.
- **`allOf`** — composed schema; validation case must satisfy every member schema simultaneously (common for a base envelope + resource-specific extension).
- **`nullable: true` (3.0) / `type: [X, "null"]` (3.1)** — include a case where the field is explicitly `null` if the field is nullable, distinct from the field being absent when optional.
- **`additionalProperties: false`** — schema-validation case must assert no extra, undeclared properties are present in the response body.
- When a response has no declared schema at all, do not fabricate one — record the matrix row as `schema declared: No` and note in the report that only a status-code check is derivable for that response, not a structural one.
