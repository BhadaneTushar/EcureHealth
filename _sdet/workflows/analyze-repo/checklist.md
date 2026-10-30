# Analyze Repository — Checklist

## Agent: Scanner (Repo Analysis Agent)

### Repository Setup
- [ ] Repo paths loaded from project-context.md Tech Stack section
- [ ] Repo paths verified to exist on disk
- [ ] User confirmed scope (FE/BE/FS) and focus area
- [ ] Baseline recorded (repo HEAD commit, or analysis date if not git)
- [ ] Re-run detected and user chose targeted or full re-scan (if previous outputs exist)

### Framework Detection
- [ ] Framework detected by reading config files (no guessing, nothing inferred from folder names)
- [ ] Technology Stack Summary table presented with evidence and status per row

### Architecture Scan
- [ ] Confirmed scope honored — only in-scope tasks run, no empty documents created
- [ ] Focus area analyzed in depth first (if given)
- [ ] Architecture layers documented (pages, components, routes, models, middleware)
- [ ] All pages/routes detected with auth requirements and roles (with guard evidence)
- [ ] API endpoints inventoried with method, payload, response, auth, handler, validation
- [ ] UI-to-API mappings traced (FS only) page → action → request → handler → model, each row with a status
- [ ] Gaps, contract/auth/validation mismatches flagged; endpoints with no inspected consumer NOT labelled "unused"
- [ ] User flows documented with preconditions, API calls per step, test data & setup
- [ ] Test Data & Environment Dependencies section present (config/env vars by name only)

### Locators & Testability
- [ ] Locators follow the YAML LOCATOR PRIORITY: data-testid > role > text > CSS (last resort)
- [ ] getByLabel / getByPlaceholder used only as tier-3 text variants, never above role
- [ ] No invented test IDs, selectors or text; no nested-div or generated-ID CSS
- [ ] Every element without a data-testid recorded as a LOC- finding
- [ ] Locator tier coverage table per page (testid %, CSS fallbacks)
- [ ] Testability assessment done (Task 7): risks, auth, test data, third-party/iframe/canvas, error/loading/empty states

### Evidence
- [ ] Every finding has a stable ID, repo-relative path + symbol, and status (Confirmed / Inferred / Requires verification)
- [ ] No Inferred item presented as Confirmed; no invented line numbers
- [ ] Limitations section lists skipped areas and Requires-verification items
- [ ] No secret values, credentials, tokens or real PHI/PII in outputs

### Output & Quality Gate
- [ ] In-scope documents saved to outputs/repo-analysis-agent/ (FE 4 · BE 2 · FS 6)
- [ ] Each document follows output_standard (scope · inventory · findings · implications · limitations · counts)
- [ ] Quality gate run — PASS/FAIL table shown, failures fixed or reported as unresolved
- [ ] Counts in summary match documented entries
- [ ] No test scripts or application files created or modified
- [ ] Change summary + downstream artifacts that may need review shown (re-runs only)
- [ ] Final summary with counts, testability summary and limitations presented
- [ ] No Google Chat message sent unless the user asked for it and approved the exact text
- [ ] ONE next step recommended (test-scenario-agent, or the missing-information follow-up); next agent NOT auto-invoked
