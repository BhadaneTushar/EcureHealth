# Generate Test Cases — Quality Gate Checklist

**Workflow:** generate-test-cases
**Agent:** Scriptor (Test Case Generator)
**Purpose:** Verify that the test cases are complete, traceable, executable, and published correctly.

---

## Inputs & Mode

- [ ] Mode announced (scenario-driven / hybrid / story-driven) with the reason
- [ ] Scenario set loaded from `outputs/test-scenario-agent/milestone-N/` (JSON + Markdown), as-of date noted
- [ ] Finalized check reported (Final Coverage Audit present, JSON ↔ Markdown IDs agree, open items listed)
- [ ] Story-driven cases (if any) were explicitly approved by the user and are marked as having no finalized scenario
- [ ] Milestone and portal(s) confirmed; portal names from `## Portals`
- [ ] Spec conflicts (scenario vs requirement) recorded with both references — not resolved by guessing

## Scenario Expansion

- [ ] Every applicable scenario expanded, or recorded as Skipped / Blocked with a reason
- [ ] Case count per scenario driven by distinct conditions — no padding, no fixed quota
- [ ] Scenario Category and Technique inherited; extra technique tags only where exercised
- [ ] EP / BVA evaluated for every input field; no BVA case uses an undocumented limit
- [ ] DT rules, ST transitions (valid, invalid, role-restricted), and CRUD lifecycle assessed where applicable
- [ ] Cross-portal cases verify each documented destination by record identifier, with persistence and no-collateral checks; no assumed sync
- [ ] API cases use only documented endpoints / payloads / status codes; security cases scoped to the authorized environment
- [ ] Scenario gaps recorded for Strategist (no new scenarios invented inside Scriptor's output)

## Test Case Quality

- [ ] Test Case IDs follow `TC-[MODULE]-[NNN]`, unique, and stable across re-runs
- [ ] Every case has User Story ID(s), AC IDs where available, and its parent TS-ID (or is marked story-driven / orphan)
- [ ] Preconditions, synthetic test data, numbered steps with data, and verifiable expected results on every case
- [ ] No real PHI, credentials, tokens, or environment URLs
- [ ] Severity follows the parent Risk / Priority (S0-S3); overrides and "severity for review" explained in Comments
- [ ] `gsheet.js validate` → 0 errors; every warning fixed or explained

## Output

- [ ] `testcases-[Portal]-milestone-N.json` saved in `outputs/test-case-agent/milestone-N/`
- [ ] `TestCases-[Portal]-Milestone-N.md` rendered from the JSON and validated against it
- [ ] Google Sheet created / updated only after explicit approval (dry-run shown for updates); Dashboard, module tabs, Scenario Coverage present
- [ ] Execution results already in the sheet preserved; no executed case removed without approval
- [ ] No .xlsx or CSV files generated; Google auth failures reported (not worked around)
- [ ] `scenario-coverage-milestone-N.md` written; IDs, counts, and statuses agree with the sheet

## Handoff

- [ ] Summary presented with counts by type, severity, source, technique, and coverage status
- [ ] Partial / Blocked scenarios and open questions named
- [ ] Automatable cases identifiable for Automator (Automatable field in the Markdown)
- [ ] Governance run log complete (mode, sources, skipped scenarios, conflicts, output results)

---

**Gate Rule:** All items above must be checked before test cases are considered complete. If an item cannot be completed, document the reason in the coverage report and the summary.
