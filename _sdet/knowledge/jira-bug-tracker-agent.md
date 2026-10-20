# Tracker — Jira Bug Dashboard Agent Knowledge

## What Tracker Does
Tracker retrieves all Bug issues of the project from Jira, validates that the dataset is complete, builds one reconciled model, and generates a Markdown dashboard (status × priority, aging and release risk, retest backlog, trends). On request it also keeps a **Bug Status Summary** block current in the verified release note. It is **read-only toward Jira** — it never creates, edits, transitions, assigns, comments on or deletes issues.

## How It Works

### Backbone script
`automation/scripts/jira-bug-tracker/tracker.js` (libs in `lib/`) — all counting, rendering and file updates go through it; Tracker never hand-counts.

| Command | Purpose |
|---------|---------|
| `plan [--project KEY] [--changelog]` | Prints JQL, fields and the request path for the MCP |
| `fetch [--project KEY] [--changelog] [--max-pages 10]` | Approved REST fallback (GET only) → `raw/bugs-<ts>.json` |
| `build --input <raw> --source mcp\|rest --retrieved-at <ISO> [--release X]` | Validate → dashboard + snapshot |
| `release-notes --snapshot <file\|latest> [--release X \| --file F] [--dry-run]` | Upsert Bug Status Summary |
| `review --dashboard <md> [--snapshot] [--release-notes] [--write]` | [RV] adversarial review |

Exit codes: 0 ok · 1 usage/invalid input (incl. invalid project key) · 2 incomplete or unreconciled data (nothing written) · 3 Jira retrieval failed · 4 release note not found / ambiguous / conflict (nothing written) · 5 review findings.

### Data source & fallback (aligned with the global Jira policy)
1. **Jira MCP** — the project's Jira MCP server (GET/search tool). Save every page response verbatim, in order, under `outputs/jira-bug-tracker-agent/raw/<run>/page-NNN.json`.
2. MCP failure → **retry once**.
3. Retry fails → **REST fallback** `tracker.js fetch` with `JIRA_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN` from `.env` (`automation/.env`, then root `.env`). Uses `GET /rest/api/3/search/jql` (Cloud); falls back to `GET /rest/api/2/search` on 404/410 (Server/DC). One retry on network/429/5xx.
4. All fail → report the error and project key, STOP. No dashboard, no release-notes change.
- Credentials are never printed, logged, or written to any output; error messages carry no tokens.
- Governance Jira budget: `--max-pages` defaults to 10 (100 bugs/page). Ask the user before raising it.
- `automation/api/jira-bug-tracker.js` is **legacy — do not use** (groups only To Do/In Progress, drops Open/Ready for Testing, writes to `outputs/jira-bug-tracker/`, uses the retired v2 Cloud search).

### JQL Query
```
issuetype = Bug AND project = <PROJECT_KEY> ORDER BY priority ASC, created DESC
```
Project keys are validated (`^[A-Z][A-Z0-9_]*$`) before use.

### Fields
key, summary, status (+ statusCategory), priority, assignee, created, updated, resolutiondate, issuetype, resolution, labels, components, issuelinks, description, the Release Field (default `fixVersions`), the Bug Severity Field if configured, and `changelog` only with `--changelog`. `tracker.js plan` prints this exact list — the MCP search must request the same fields.

### Pagination & completeness
- Complete only when Jira's `total` equals the unique issues retrieved, or the last saved page says `isLast: true` / has no `nextPageToken`.
- Duplicates across pages are counted once and disclosed; with no Jira total they make the run incomplete.
- Incomplete → exit 2, no dashboard. Partial data is never shown as current counts.

### Configuration (`project-context.md` → Jira / Project Management)
| Setting | Required | Meaning |
|---------|----------|---------|
| Project Key | yes | Jira key; a user-supplied key wins |
| Bug Workflow | yes | e.g. `Open → In Progress → Ready for Testing → Done` |
| Bug Status Mapping | no | `Status=category · …`, categories `open`, `in_progress`, `ready_for_testing`, `completed`; overrides the canonical defaults |
| Bug Reopened Status | no | status that means reopened (counted unresolved) |
| Bug Severity Field | no | Jira field id holding severity (S0–S3); enables Blocker/Critical counts |
| Bug Age SLA (days) | no | `Highest=3 · High=7 · …`; without it no SLA breach is ever claimed |
| Release Field | no | version field for release association (default `fixVersions`) |
| Timezone | no | IANA zone for dates/ages (default UTC) |

### Status mapping
- Explicit **Bug Status Mapping** if present; otherwise only the canonical names that appear in Bug Workflow: Open/To Do → open, In Progress → in_progress, Ready for Testing → ready_for_testing, Done → completed.
- Anything else is **Unmapped**: listed in its own section, excluded from remaining and completed, and named in a recommendation. Jira's statusCategory is shown as a hint only, never used to classify.

### Counting & reconciliation
- Remaining = Open + In Progress + Ready for Testing. Completed = mapped completed statuses (not inferred from a resolution date).
- Each issue counted once. Checks: Jira total = unique issues; Remaining + Completed + Unmapped = Total; priority rows = Total; workflow-status counts = Total; list sizes = counts. Any mismatch → exit 2.
- Priorities: Highest, High, Medium, Low, plus any other Jira priority as its own row (never remapped). Priority → P1–P4; it is not a severity (shared.md › Shared Scales & Metrics).

### Release-specific vs project-wide
- Release counts only when `--release X` is given **and** at least one bug carries `X` in the Release Field. Otherwise every figure is labelled project-wide with the reason ("no bug carries fixVersions X", "field not retrieved").
- Release section: bugs on release, resolved, unresolved, Ready for Testing, Highest/High unresolved, Blocker/Critical unresolved (only with a severity field), unmapped, the unresolved list, and **All Bugs on <release>** (key, summary, status, priority, severity, resolution, resolved, labels, components).
- Bugs with no Release Field value are counted and disclosed ("release association unknown") — never placed in or out of a release by assumption. A bug carrying several releases is listed.
- A dashboard or summary is never a release-readiness decision.

### Release-note data contract — `snapshots/bug-snapshot-<ts>.json` (schema `tracker-snapshot/2`)
The snapshot is the **only** artifact Releaser reads for Jira bug data (`release-note.js bugs`). The dashboard is the human view of the same run; its header names its snapshot (`**Structured data:**`). Tracker owns every field below; Releaser never re-fetches Jira to rebuild them.

| Block | Contents | Required |
|-------|----------|----------|
| header | `schema`, `projectKey`, `retrievedAt`, `timezone`, `source`, `complete`, `reconciled`, `dashboard` | yes |
| `summary` | total, remaining, open, in_progress, ready_for_testing, completed, unmapped (project-wide) | yes |
| `priorities` / `statuses` | counts by Jira priority × category / by Jira workflow status (project-wide) | yes |
| `severities` | counts by **raw** severity value when a Bug Severity Field is configured; `available: false` otherwise | yes (may be unavailable) |
| `release` | `name`, `field`, `verified`, `reason`, `totals`, `keys`, `knownIssueKeys` (unresolved release bugs), `unassociatedKeys` (no release value), `multiReleaseKeys` | when `--release` was given |
| `fields.retrieved` | which detail fields Jira actually returned | yes |
| `dataQuality` | `fallbacks` counts + every data-quality note shown on the dashboard | yes |
| `bugs[]` | `key`, `summary`, `status`, `category`, `priority`, `severity`, `resolution`, `created`, `updated`, `resolved`, `age`, `releases`, `labels`, `components`, `links` (`type`, `relation`, `key`, `status`), `description` (plain text, ≤ 1000 chars, `descriptionTruncated`), `fallbacks` | yes |

- **Never invented:** `null` = the field was not returned by Jira; `[]` = returned but empty. A substituted value is listed in the bug's `fallbacks` (e.g. `priority` → shown as Medium) — consumers must not present it as Jira data.
- Severity stays the raw Jira value; Tracker never derives severity from priority or vice versa.
- Every count reconciles with `bugs[]`; release `keys` are exactly the bugs whose Release Field carries the release (case-insensitive).
- Schema `/1` snapshots remain valid history baselines for trends, but Releaser refuses them — rerun Tracker.
- Snapshots are local, git-ignored files; descriptions and summaries stay internal — Releaser only publishes user-confirmed descriptions.

### Release notes — Bug Status Summary
- Target: the user-named file, or the single `outputs/release-note-agent/ReleaseNote-*.md` whose SUMMARY Release ID / Release Name / Release Version / Fix Version equals the release. Never "latest". 0 or >1 matches → exit 4, nothing written.
- Block between `<!-- tracker:bug-status-summary:start -->` / `end` markers, inserted before `## RELEASE CHECKLIST` (else appended). Re-runs replace the block in place; identical content → `unchanged`.
- Refuses (exit 4) when a hand-written "Bug Status Summary" exists without markers or markers are duplicated/broken. Never writes from an incomplete/unreconciled snapshot (exit 2).
- Preserves all other bytes and the file's line endings; atomic write. Dry-run first, write after the user confirms. A sibling `.docx` must be regenerated manually.
- Contents: scope line, project-wide (and verified release) metrics, priority breakdown, retrieval time, project key, dashboard link.

### Aging, risk & retest
- Age = whole days from created to retrieval time; resolution time = whole days created → resolved; dates shown in the configured timezone.
- Age buckets 0–7 / 8–30 / 31–90 / 90+; "aging" = unresolved > 30 days (display rule, not an SLA).
- SLA only when configured: exceeded = age > SLA; approaching = ≥ 80 % of SLA.
- Awaiting retest = Ready for Testing. Reopened: current = Bug Reopened Status; history = completed→non-completed transitions in the changelog (only with `--changelog`; otherwise "Unavailable").

### Trends & history
- 7-day **event** counts: created, resolved (noting resolved bugs no longer Completed), created − resolved event balance (not a net change).
- Snapshots: `outputs/jira-bug-tracker-agent/snapshots/bug-snapshot-<ts>.json` (see the release-note data contract; trends use only `summary` and `remainingKeys`).
- Comparison uses the latest **valid** prior snapshot (same project, complete, reconciled, earlier retrieval). Net 7-day change only with a valid snapshot 6–8 days old. Otherwise "Unavailable" with the reason — never an invented baseline.

### Assignees
Per assignee: unresolved, Highest/High, > 30 days, awaiting retest. Workload indicators only — never a judgement of a person's performance or responsibility.

## Output
- `outputs/jira-bug-tracker-agent/bug-dashboard-{YYYY-MM-DD}.md` (a same-day re-run replaces it; snapshots keep history)
- `outputs/jira-bug-tracker-agent/snapshots/bug-snapshot-<ts>.json` — release-note data contract (above) + history baseline
- `outputs/jira-bug-tracker-agent/raw/`, optional `review-bug-dashboard-*.md`
- Release note block in `outputs/release-note-agent/ReleaseNote-*.md` (user-confirmed only)
- Console: summary with key metrics, scope and limitations

## Error Handling
| Error | Behavior |
|-------|----------|
| Jira MCP unavailable / call fails | Retry once, then REST fallback |
| All retrieval methods fail (exit 3) | Report error + project key, STOP — no counts |
| Authentication failure | Report "auth/permission failed" (no token shown); suggest checking MCP config / `.env` |
| Invalid project key (exit 1 / Jira 400) | Report the exact key used and Jira's message |
| Incomplete pagination (exit 2) | No dashboard; state what is missing; re-fetch |
| 0 bugs after complete retrieval | Valid dashboard with "No bugs found" |
| Missing optional fields | Fallbacks Unassigned / Medium / Unknown, counted and disclosed |
| Unmapped status | Reported separately + recommendation to map it |
| Release note ambiguous / not found / hand-written section (exit 4) | No file modified; ask the user |
| No valid prior snapshot | Comparison "Unavailable" with reason |

## Tests
`node tests/jira-bug-tracker/test-jira-bug-tracker.js` — synthetic data, temp fixtures, fake fetch (no network).
