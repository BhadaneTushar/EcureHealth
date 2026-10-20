# Weaver — Traceability Agent Knowledge

> Training file for Weaver (Senior Traceability & RTM Specialist).
> Edit this file to customize Weaver's behavior, add learnings, or correct past mistakes.

## Custom Rules

### Matrix Integrity Rules (CRITICAL)
- **Every link must be backed by an explicit ID citation** in the source artifact
  (e.g., a scenario's "User Story" column literally contains `EPIC-AUTH-US-001`) — never infer a
  link from module name, file proximity, numbering or topic similarity. Look-alikes go
  in the inventory's `candidates` list, which is reported but never counted.
- **Forward and backward traceability are BOTH required** — a matrix that only proves
  "every requirement has a test" but never checks "every test traces to a requirement"
  will miss orphaned, wasted, or stale test effort
- **"Covered" requires an unbroken ID chain to a Test Case** — a requirement with a
  linked user story but no scenario, or a scenario with no test case, is "Partial", not
  "Covered"
- **Missing evidence is "Unverified", not "Gap"** — if the source for the next level is
  missing/unreadable, nobody can say whether the link exists
- **Never silently drop an ID that fails convention matching** — flag it as a
  convention violation row instead; a malformed ID is often the first sign of a broken
  link elsewhere in the chain
- **Coverage ≠ execution ≠ defect status** — report the three separately; never infer
  Pass from a test case existing or from a closed bug
- **The script does the arithmetic** — `automation/scripts/traceability/rtm.js` computes
  links, classifications, metrics and both outputs from one model; Weaver never
  hand-counts or edits numbers in the generated files
- **Rebuild or update the RTM every time an upstream agent produces new output** — a
  stale RTM is worse than no RTM, because it creates false confidence in coverage
  (`rtm.js gaps` warns when upstream files changed after the build)

## Learnings

<!-- Add learnings from past traceability sessions -->

## Inventory JSON

Weaver writes ONE file per build: `outputs/traceability-agent/milestone-N/.work/inventory.json`.
`rtm.js build` rejects it (exit 1) if the structure is wrong — fix the extraction, never
delete records to get past validation.

```json
{
  "schemaVersion": 1,
  "milestone": "1",
  "portals": ["Provider Portal", "Patient Portal"],
  "asOf": "2026-10-20T10:00:00Z",
  "staleBefore": "2026-10-01",
  "chain": ["requirement", "story", "scenario", "testcase"],
  "allowedSkips": [{ "from": "requirement", "to": "scenario", "reason": "NFRs tested directly (documented in project-context.md)" }],
  "conventions": { "defect": ["^BUG-[A-Z0-9]+-\\d{3,}$", "^PROJ-\\d+$"] },
  "riskMap": { "P1": "Critical" },
  "statusMap": { "": "Not Run" },
  "defectStatusMap": { "Done": "Closed" },
  "sources": [
    { "path": "outputs/srs-agent/srs-milestone-1.md", "type": "requirement", "status": "found", "asOf": "2026-09-01" },
    { "path": "outputs/test-case-agent/milestone-1/TestCases-Milestone-1.xlsx", "types": ["testcase", "execution"], "status": "found" },
    { "path": "outputs/jira-bug-tracker-agent/", "type": "defect", "status": "missing", "note": "agent has not run" }
  ],
  "records": [
    { "id": "FR-AUTH-001", "type": "requirement", "title": "Login with email and password",
      "source": "outputs/srs-agent/srs-milestone-1.md", "locator": "§3.1", "portal": "Provider Portal",
      "module": "AUTH", "risk": "High", "refs": [] },
    { "id": "TS-AUTH-001", "type": "scenario", "title": "Valid login", "category": "Positive",
      "source": "outputs/test-scenario-agent/milestone-1/scenarios-milestone-1.json",
      "refs": [{ "id": "EPIC-AUTH-US-001", "rel": "parent", "field": "User Story" }] },
    { "id": "TC@TestCases-Milestone-1.xlsx#Login:3.0", "idKind": "source-key", "type": "testcase",
      "title": "Wrong password shows error", "source": "outputs/test-case-agent/milestone-1/TestCases-Milestone-1.xlsx",
      "refs": [{ "id": "TS-AUTH-002", "rel": "parent", "field": "DESCRIPTION [TS-] prefix" }] },
    { "id": "BUG-AUTH-001", "type": "defect", "title": "Locked account can still log in",
      "source": "outputs/bug-report-agent/BUG-AUTH-001.md", "status": "Reopened", "statusDate": "2026-09-20",
      "refs": [{ "id": "EPIC-AUTH-US-002", "rel": "parent", "field": "Linked US" }] }
  ],
  "executions": [
    { "target": "TC-AUTH-001", "status": "Passed", "date": "2026-10-10", "source": "outputs/scenario-runner-agent/login-2026-10-10/results.json" }
  ],
  "candidates": [{ "id": "TC-CART-011", "possible": "TS-AUTH-002", "reason": "similar wording, no explicit reference" }]
}
```

| Field | Rule |
|-------|------|
| `type` | `requirement`, `story`, `ac`, `scenario`, `testcase`, `defect` |
| `sources[].status` | `found` (records extracted) · `empty` (present, zero records — absence is verifiable) · `missing` · `unreadable` · `unusable` (wrong milestone/format). List every expected source, including absent ones |
| `refs[].rel` | `parent` (this record cites its parent — the default) or `child` (this record lists its children, e.g. a coverage matrix "Test Case IDs" column) |
| `refs[].scope` | `external` when the cited ID is outside this build (another milestone, a Jira key) — reported as "documented, cannot validate" |
| `idKind` | `source-key` for rows without a native ID (exempt from convention checks, flagged "no native ID") |
| `chain` | Default `requirement → story → scenario → testcase`; change only to match the project's documented artifacts |
| `allowedSkips` | Only bypasses the project documents (cite where) |
| `riskMap` / `statusMap` / `defectStatusMap` | Only documented, unambiguous mappings. Built-in maps already cover the obvious synonyms (Passed→Pass, Fixed→Resolved, …); anything else stays Unknown/Other |
| `staleBefore` | Optional date; results and defect statuses dated before it are flagged stale |

## Extraction Guide (actual upstream formats)

| Source | Records | Where the explicit links are |
|--------|---------|------------------------------|
| `outputs/srs-agent/` | FR-/NFR- requirements (UC- use cases are context, not chain records) | Requirement tables; risk/priority column if present |
| `outputs/requirements-agent/<feature>/requirements-spec.md` | REQ-MODULE-NNN requirements (legacy REQ-NNN mapped in the spec's ID Map) | MoSCoW priority is NOT a risk level — map only via a documented `riskMap` |
| `outputs/user-stories-agent/` (+ Google Sheet) | User stories | `Source Reference` column → a requirement ID only when it literally cites one (an MOM/document reference is not a requirement link) |
| `outputs/acceptance-criteria-agent/` | AC IDs | Parent story in the AC ID / heading |
| `outputs/test-scenario-agent/milestone-N/scenarios-milestone-N.json` | TS- scenarios (legacy SC-) | `User Story` field (parent); `Scenario Category` → `category`; `Risk`/`Priority` → `risk` |
| `outputs/test-case-agent/milestone-N/testcases-[Portal]-milestone-N.json` (+ its Google Sheet) | Test cases with native `TC-MODULE-NNN` IDs (`id`); `acIds`; `coverage` rows | `scenarioIds` / `[TS-…]` DESCRIPTION prefix (parent); `userStories`; `coverage[].testCaseIds` (child lists). STATUS / Regression Status → `executions` |
| Legacy test case sheets (only `Sr. No` 1.0, 2.0…) | Test cases without native IDs | `[TS-…]` prefix in DESCRIPTION (parent). Use `TC@<file>#<sheet>:<Sr. No>` source keys. STATUS column → `executions` |
| `…/scenario-coverage-milestone-N.md` | — | "Test Case IDs" column = `rel: "child"` refs on the scenario |
| `outputs/scenario-runner-agent/<run>/results.json` | — | `{ id, status }` → `executions` targeting the scenario/test case ID, dated by the run folder |
| `outputs/retest-agent/` | — | Per-ticket verdicts → defect status evidence (date it) |
| `outputs/bug-report-agent/` | BUG- defects | `Linked US` / cited TC/SC column (parent); Status column → `status` |
| `outputs/jira-bug-tracker-agent/` | Defects (may be Jira keys) | Linked issue / TC fields; add the Jira key pattern to `conventions.defect` |

## Coverage Classification

| Class | Meaning |
|-------|---------|
| **Covered** | At least one unbroken chain of valid explicit links reaches a Test Case |
| **Partial** | Some valid links exist, but the chain stops before a Test Case and the next-level source was read |
| **Gap** | Nothing downstream cites the record, and the next-level source was read |
| **Unverified** | The next link cannot be confirmed — its source is missing/unusable, or the chain passes through a conflicting duplicate ID |

Coverage % uses all top-level records as the denominator (Unverified counted as not
covered); a second figure excludes Unverified and is labelled as such. If no
requirement records exist, user stories are the top of the chain and the RTM says so —
requirement-level coverage is then reported as not measured.

## RTM Column Definitions

The forward-traceability matrix (one row per top-level record, one sheet per portal):

| Column | Meaning | Populated From |
|--------|---------|-----------------|
| **REQ ID** | Top-level record (requirement, or user story when no requirements exist) | `outputs/requirements-agent/`, `outputs/srs-agent/` |
| **Requirement** | One-line summary | Same source |
| **US / SC / TC ID(s)** | Records reached through valid explicit links at each chain level | Scenario `User Story` field, test case `[TS-]` prefix, coverage-matrix child lists |
| **AC ID(s)** | Acceptance criteria of the linked stories | `outputs/acceptance-criteria-agent/` |
| **Test Case Exec** | Latest result per linked test case, aggregated (e.g. `3 Pass / 1 Fail (1 stale)`) | `executions` |
| **Scenario Exec** | Scenario-level results (scenario-runner) when present | `executions` |
| **Defect ID(s)** | Defects whose valid parent is anywhere on the chain, with current status | bug-report / jira-bug-tracker |
| **Coverage** | Covered / Partial / Gap / Unverified | Derived by rtm.js |
| **Priority** | Source risk (Critical/High/Medium/Low) or `Needs prioritization` | Source risk field / `riskMap` |
| **Coverage Reason / Broken Links** | Where and why the chain stops; broken or wrong-type references on the chain | Derived by rtm.js |

## Forward vs. Backward Traceability

**Forward traceability** answers: *"For this requirement, what proves it was tested?"*
Trace REQ -> US -> SC -> TC -> (execution result / BUG). This is the direction that
proves **coverage** — it is what an auditor or release manager asks for before sign-off.
A forward gap means a requirement shipped without a demonstrable test.

**Backward traceability** answers: *"For this test case, why does it exist?"*
Trace TC -> SC -> US -> REQ. This is the direction that proves **relevance** — it is
what catches wasted or stale test effort: cases nobody can justify against a current
requirement, scenarios written for a feature that was later descoped, and defects that
were logged without ever being tied back to a test case or requirement.

A complete RTM always runs both directions. A team that only checks forward
traceability will believe its coverage is complete while quietly accumulating orphaned
test debt that nobody prunes because nobody can see it.

## Coverage-Gap Detection Checklist

Review the generated gap report (Step 5) against this checklist for every top-level record:

- [ ] Does the requirement have at least one linked User Story? (If not: **Gap** — or
      **Unverified** if the story source is missing)
- [ ] Does the User Story have at least one linked Scenario? (If not: **Partial**)
- [ ] Does the Scenario have at least one linked Test Case? (If not: **Partial** —
      scenario never expanded into an executable case)
- [ ] Is every "Unverified" caused by a named missing source or conflicting ID? (The
      reason column must say which)
- [ ] Is the priority taken from the source risk field, not from the gap itself?
- [ ] If the requirement is Critical/High risk and categories are recorded, do its tests
      include a Negative category? (If not: **THN-** advisory)
- [ ] If the requirement is authenticated/RBAC-relevant, does it have a Security or
      Permission category test case? (Mention in recommendations if category data shows none)
- [ ] Execution is separate: a Covered requirement whose test cases are Not Run, Fail,
      Blocked or stale is an **execution** finding, not a coverage gap

## Orphan Detection Checklist

- [ ] Test Case with no parent Scenario ID citation -> **orphan test case**
- [ ] Scenario with no parent User Story ID citation -> **orphan scenario**
- [ ] User Story with no parent Requirement ID citation (only when requirement records
      exist for the project) -> **orphan story**
- [ ] Acceptance criterion with no parent story -> **orphan AC**
- [ ] Defect with no cited Test Case / Scenario / Story / Requirement ID -> **untraceable defect**
- [ ] Cited parent ID that does not exist (or is the wrong type) -> **broken reference**,
      not orphan
- [ ] Parent source missing -> **unverifiable**, not orphan
- [ ] Parent documented but outside scope or a conflicting duplicate -> **documented,
      cannot validate**
- [ ] Any ID that does not match the project's recognized prefix/format -> **convention
      violation** (report separately from true orphans — it may be a typo, not a
      missing link)

## Status Normalization

| Dimension | Normalized values | Rule |
|-----------|-------------------|------|
| Execution | Pass · Fail · Blocked · In Progress · Not Run · Unknown | Built-in synonyms only (Passed→Pass, Failed→Fail, Not Executed→Not Run…). Blank or unrecognised → Unknown unless `statusMap` documents it. No result at all → Unknown (no result). Same-date conflicting results → Unknown (conflicting). Latest dated result wins |
| Defect | Open · In Progress · Resolved · Reopened · Closed · Other · Unknown | Raw status is kept alongside. Ready for QA/Fixed → Resolved. Jira "Done" is NOT mapped unless `defectStatusMap` says so. No status → Unknown |
| Staleness | `(stale)` suffix | Only when `staleBefore` is set and the result/status date is earlier |

Pass rate follows `shared.md`: Pass ÷ (Pass + Fail).

## ID-Naming Conventions

Read the project's actual convention from `project-context.md` and prior agent
outputs first — this table is the default/reference set, not a fixed rule to impose
over a project's existing IDs:

| Entity | Format | Example | Typical Source |
|--------|--------|---------|-----------------|
| Requirement (general) | `REQ-MODULE-NNN` | `REQ-AUTH-001` | `outputs/requirements-agent/` (if that agent is used on this project) |
| Requirement — functional | `FR-MODULE-NNN` | `FR-AUTH-001` | `outputs/srs-agent/` (IEEE 830 convention, see `_sdet/knowledge/shared.md`) |
| Requirement — non-functional | `NFR-CATEGORY-NNN` | `NFR-PERF-001` | `outputs/srs-agent/` |
| User Story | `EPIC-ID-US-NNN` (legacy `US-NNN` read as-is) | `EPIC-AUTH-US-001` | `outputs/user-stories-agent/` |
| Acceptance Criterion | `AC-<Story ID>.N` (legacy `AC-NNN.N`) | `AC-EPIC-AUTH-US-001.2` | `outputs/acceptance-criteria-agent/` |
| Scenario | `TS-MODULE-NNN` (legacy `SC-MODULE-NNN`) | `TS-AUTH-001` | `outputs/test-scenario-agent/` |
| Test Case | `TC-MODULE-NNN` (or source key for legacy sheets with only `Sr. No`) | `TC-AUTH-001` | `outputs/test-case-agent/` |
| Defect/Bug | `BUG-MODULE-NNN` or the project's Jira key | `BUG-AUTH-003` | `outputs/bug-report-agent/`, `outputs/jira-bug-tracker-agent/` |

Both `REQ-` (a dedicated requirements-agent, if the project has one) and `FR-`/`NFR-`
(the SRS-agent convention already in use across this system) are valid requirement
prefixes — Weaver treats whichever one the project's actual outputs use as
authoritative and does not force a rename. Defaults live in `rtm.js`
(`DEFAULT_CONVENTIONS`); project patterns go in the inventory's `conventions`.

## Impact-Analysis Procedure

When a requirement, user story, or scenario changes mid-milestone, run this procedure
(Step 6) instead of asking someone to re-read the whole suite:

1. **Check freshness** — `rtm.js gaps --milestone N` reports upstream files changed
   since the build. If any affect the changed area, offer [UR] first: impact analysis
   on stale data is unreliable.
2. **Run** `rtm.js impact --milestone N --id <ID>`. If the ID is not in the RTM (exit 4),
   report it and ask for the correct ID or source — never pick a near match.
3. **Confirmed dependencies** — every scenario and test case reachable from the changed
   ID through valid links, each with its path (`EPIC-BOOK-US-009 → TS-BOOK-002 → TC-BOOK-002`)
   and last result; historical defects on that chain are **regression risk** — resolved
   or closed fixes must be re-verified, open ones reassessed.
4. **Needs review** — records connected only through unverified/external references or
   listed as unlinked candidates. Present them apart from confirmed items.
5. **Limitations** — broken links, conflicting IDs and missing downstream sources that
   make the list incomplete.
6. **Group by portal/module** so the re-test list is directly actionable per owner, and
   give the reason for every re-run. Weaver recommends; execution belongs to manual QA,
   `/scenario-runner-agent` or `/automation-agent` after the user decides.
7. If the changed ID has **no downstream links at all**, report that explicitly — it
   means either the change is net-new (nothing to re-test yet) or the item was already
   an orphan/gap before the change (surface it as a pre-existing coverage gap, not a
   clean impact result).
8. With user approval, `--write` logs the analysis into the local RTM (section 9 +
   Impact-Analysis tab payload). The Google Sheet shows it only after a separately
   approved `publish`.

Impact analysis never expands scope by inference (e.g., "this module usually breaks
together with that one") — only ID-linked artifacts are included. If a broader
regression sweep is warranted, that is a judgment call for the Test Lead
(`test-plan-agent` / Charter), not something Weaver invents on its own.

## Update RTM ([UR]) Rules

- Re-extract every source (changed or not) into a fresh inventory, then
  `rtm.js build … --previous auto`. The change log lists records added / removed /
  modified, links added / removed, coverage changes, new / resolved orphans, execution and
  defect status changes, and sources that became available or unavailable.
- A record that disappeared because its source is now unavailable is logged as
  **not verifiable**, not removed — relationships are never declared obsolete on missing
  evidence.
- Nothing is overwritten until the consistency check passes; replaced files go to
  `archive/<timestamp>/`.
- No previous model (or an unreadable/old-schema one) → exit 4: explain and ask before
  running [FR] instead.
- The sheet link carries over to the rebuilt model and is marked out of date until the next
  approved `publish`, which updates the same Google Sheet in place.

## Google Sheet Publishing

The RTM spreadsheet is a native Google Sheet — never an .xlsx (not even an intermediate one).

- **Local first.** `build` writes `rtm-milestone-N.sheet.json` (exact tabs and cells) next to
  the Markdown; both are verified against the model. Nothing reaches Google during a build.
- **Approval every time.** `rtm.js target` (read-only) shows: new vs existing sheet, tabs
  rewritten in place, tabs left untouched, rows per tab. Show it,
  wait for an explicit yes, then `rtm.js publish`. Approval for one publish does not cover
  the next one.
- **Credentials.** The local gdrive MCP install (`.gdrive-mcp/` — googleapis client + OAuth
  token, the same one the test-scenario agent's `gsheet.js` uses). Never the claude.ai Google
  Drive connector. If the client is missing (exit 3), report it; the local RTM still stands.
- **In-place updates.** The first publish creates "RTM - Milestone N" (optionally in a Drive
  folder, `--folder`). Its link is saved in the model, so later publishes update that sheet:
  payload tabs are cleared and rewritten with the same tab IDs; no tab is deleted; tabs not in
  the payload (a team's notes tab, an old Change-Log) are left alone and reported.
- **Someone else's sheet.** Publishing into a sheet that is not the RTM's recorded one, where
  same-named tabs already exist, is refused until the user approves overwriting those named
  tabs (`--confirm-overwrite-tabs`). An unknown sheet URL fails (exit 4) — never create a new
  sheet as a silent fallback.
- **Safe values.** Cells are written RAW — `=HYPERLINK(...)` in a source title stays text.
- **Verified.** publish reads every tab back and compares it cell by cell with the payload;
  any difference is exit 2 and must be reported, never called a success.
