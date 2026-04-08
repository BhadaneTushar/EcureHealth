# Jira Bug Tracker Agent — Design Spec

**Agent:** Tracker (Agent #13)
**Date:** 2026-04-08
**Status:** Approved

---

## Overview

Tracker is the 13th SDET agent — a Jira Bug Dashboard Agent that fetches all bug issues from Jira using REST APIs, processes them into structured metrics, and generates a Markdown dashboard report.

**Purpose:** Give the QA team a quick, actionable snapshot of bug health — remaining bugs by priority, completed bugs, bug list, and trend insights — all from a single slash command.

---

## Agent Identity

| Field | Value |
|-------|-------|
| ID | `jira-bug-tracker` |
| Name | Tracker |
| Title | Senior QA Metrics Analyst |
| Icon | `📊` |
| Type | `reporting` |
| Command | `/jira-bug-tracker` |
| Module | `sdet` |

---

## Files

### Created
| File | Purpose |
|------|---------|
| `_sdet/agents/jira-bug-tracker.yaml` | Agent definition (YAML, same format as all 12 agents) |
| `_sdet/knowledge/jira-bug-tracker.md` | Agent knowledge file |
| `automation/api/jira-bug-tracker.js` | Executable script — fetch, process, generate report |
| `outputs/jira-bug-tracker/` | Report output directory |

### Updated
| File | Change |
|------|--------|
| `_sdet/agents/agent-manifest.yaml` | Add Tracker as agent #13 |
| `_sdet/skills/skill-manifest.yaml` | Add `/jira-bug-tracker` command |
| `_sdet/knowledge/shared.md` | Add output directory entry |

---

## Jira API Integration

### Authentication
- Reads from `.env`: `JIRA_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`
- Basic Auth: `Base64(email:api_token)`
- Uses Node.js native `fetch` for HTTP requests (Node v24+, no external dependency needed)

### JQL Query
```
issuetype = Bug AND project = {PROJECT_KEY}
```
- Project key read from `.env` as `JIRA_PROJECT_KEY` (single source of truth, same pattern as Gatekeeper's config)

### Pagination
```
startAt=0, maxResults=100 per request
Loop until startAt >= response.total
```

### Fields Extracted Per Issue
| Jira Field Path | Extracted As |
|-----------------|-------------|
| `key` | Issue Key (e.g., PROJ-123) |
| `fields.summary` | Summary |
| `fields.status.name` | Status |
| `fields.priority.name` | Priority |
| `fields.assignee.displayName` | Assignee |
| `fields.created` | Created Date |
| `fields.updated` | Last Updated |
| `fields.resolutiondate` | Resolved Date |

### Error Handling
| Scenario | Behavior |
|----------|----------|
| Missing `.env` vars | Log error, exit with clear message |
| Auth failure (401) | Log "Invalid credentials", exit |
| Project not found (400) | Log "Invalid project key", exit |
| Empty response (0 bugs) | Generate report with "No bugs found" message |
| Network failure | Retry once after 3s, then log error and exit |

---

## Dashboard Report Structure

Output file: `outputs/jira-bug-tracker/bug-dashboard-{YYYY-MM-DD}.md`

### Part 1 — Header
```markdown
# Jira Bug Dashboard Report
**Project:** {PROJECT_KEY}
**Generated:** {date} {time}
**Total Bugs:** {count}
```

### Part 2 — Summary Matrix
```markdown
## Remaining Bugs ({count})

| Priority | To Do | In Progress | Total |
|----------|-------|-------------|-------|
| Highest  | 3     | 1           | 4     |
| High     | 5     | 2           | 7     |
| Medium   | 8     | 3           | 11    |
| Low      | 2     | 0           | 2     |
| **Total**| **18**| **6**       | **24**|
```

### Part 3 — Remaining Bugs by Priority (separate section per priority)
Each priority level gets its own section with a bug list table and To Do / In Progress count:

```markdown
### Highest Priority Bugs ({count})

| # | Key | Summary | Status | Assignee | Created | Age (days) |
|---|-----|---------|--------|----------|---------|------------|
| 1 | PROJ-101 | Login accepts empty password | To Do | Rahul S | 2026-02-10 | 57 |
| 2 | PROJ-112 | Payment processes twice | In Progress | Priya M | 2026-03-02 | 37 |

**To Do: 3 | In Progress: 1**

---

### High Priority Bugs ({count})
... (same table format)
**To Do: 5 | In Progress: 2**

---

### Medium Priority Bugs ({count})
... (same table format)
**To Do: 8 | In Progress: 3**

---

### Low Priority Bugs ({count})
... (same table format)
**To Do: 2 | In Progress: 0**
```

### Part 4 — Completed Bugs (Done)
```markdown
## Completed Bugs ({count})

| Priority | Count |
|----------|-------|
| Highest  | 2     |
| High     | 6     |
| Medium   | 10    |
| Low      | 4     |
| **Total**| **22**|

| # | Key | Summary | Priority | Assignee | Resolved | Resolution Time |
|---|-----|---------|----------|----------|----------|-----------------|
```

### Part 5 — Trends & Insights
```markdown
## Trends & Insights
- Bugs created this week: X
- Bugs resolved this week: X
- Oldest open bug: KEY — {summary} ({age} days)
- Top assignee (open bugs): {name} ({count} bugs)
- Most affected priority: {priority} ({count} remaining)
```

Console also prints a condensed summary after generation.

---

## Script Architecture

Single file: `automation/api/jira-bug-tracker.js`

```
loadConfig()
  → reads .env (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN)
  → reads project key
  → validates all required vars

fetchAllBugs(config)
  → builds JQL query
  → handles pagination loop (startAt, maxResults=100)
  → returns array of all bug issues

processData(issues)
  → groups by status + priority
  → calculates remaining (To Do + In Progress) vs completed (Done)
  → computes trends (age, created/resolved this week, top assignee)
  → returns structured dashboard data object

generateReport(data)
  → builds Markdown string from dashboard data
  → writes to outputs/jira-bug-tracker/bug-dashboard-{YYYY-MM-DD}.md
  → prints summary to console

main()
  → loadConfig() → fetchAllBugs() → processData() → generateReport()
  → logs success/failure with [Tracker] prefix
```

### Dependencies
- `axios` — HTTP client (already in automation/package.json)
- `dotenv` — env loading (already in automation/package.json)
- `fs` / `path` — built-in Node.js

### Run Command
```bash
cd automation && node api/jira-bug-tracker.js
```

### Logging
- Prefixed tags: `[Tracker]`, `[ERROR]`, `[INFO]`
- Logs: config loaded, pagination progress, total fetched, report file path

---

## Agent YAML Definition

### Persona
- **Name:** Tracker
- **Role:** Senior QA Metrics Analyst who fetches bug data from Jira and generates dashboard reports
- **Identity:** Data-driven, numbers-focused analyst. Believes "you can't improve what you can't measure." Presents bug health in clean tables with zero ambiguity.
- **Communication style:** Concise, metric-driven. Leads with numbers, backs with tables.

### Steps
1. **Load Config** — read `.env` for Jira creds, validate, present to user for confirmation
2. **Fetch Bugs** — run JQL query with pagination, report count fetched
3. **Process Data** — group by status/priority, calculate remaining vs completed, compute trends
4. **Generate Report** — build MD dashboard, save to `outputs/jira-bug-tracker/`, print summary
5. **Present Results** — show dashboard summary to user

### Menu Triggers
| Trigger | Description |
|---------|-------------|
| `BD` or `bug-dashboard` | Generate full bug dashboard report |
| `RV` or `review` | Adversarial review of existing dashboard report |

### Context
- **Loads:** `project-context.md`
- **Reads from:** `automation/api/`, `outputs/jira-bug-tracker/`
- **Writes to:** `outputs/jira-bug-tracker/`

---

## Sample API Request

```bash
curl -s -u "email@example.com:API_TOKEN" \
  -H "Content-Type: application/json" \
  "https://your-domain.atlassian.net/rest/api/2/search?jql=issuetype=Bug+AND+project=PROJ&startAt=0&maxResults=100&fields=key,summary,status,priority,assignee,created,updated,resolutiondate"
```

---

## Out of Scope
- No auto-scheduling (manual trigger only via slash command)
- No email notifications (uses existing Google Chat webhook if configured)
- No XLSX/DOCX output (Markdown only)
- No Jira write operations (read-only agent)
