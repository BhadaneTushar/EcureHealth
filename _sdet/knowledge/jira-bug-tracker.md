# Tracker — Jira Bug Dashboard Agent Knowledge

## What Tracker Does
Tracker fetches all Bug issues from Jira REST API, groups them by status and priority, and generates a Markdown dashboard report. It is a read-only agent — it never writes to Jira.

## How It Works

### Configuration
- Reads `.env` for: `JIRA_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`, `JIRA_PROJECT_KEY`
- Authentication: Basic Auth using `Base64(email:api_token)`

### JQL Query
```
issuetype = Bug AND project = {PROJECT_KEY}
```

### Pagination
- Uses `startAt` and `maxResults=100`
- Loops until all bugs are fetched

### Data Grouping
- **Remaining Bugs:** Status = "To Do" or "In Progress", grouped by Priority (Highest, High, Medium, Low)
- **Completed Bugs:** Status = "Done", grouped by Priority

### Dashboard Output Format
- Summary matrix (priority x status)
- Separate section per priority level with bug list table + To Do/In Progress counts
- Completed bugs with priority summary + full list
- Trends & Insights section

### Trends Calculated
- Bugs created in the last 7 days
- Bugs resolved in the last 7 days
- Oldest open bug (by creation date)
- Top assignee with most open bugs
- Most affected priority level

## Run Command
```bash
cd automation && node api/jira-bug-tracker.js
```

## Output
- Report: `outputs/jira-bug-tracker/bug-dashboard-{YYYY-MM-DD}.md`
- Console: Condensed summary with key metrics

## Error Handling
| Error | Behavior |
|-------|----------|
| Missing .env vars | Logs which vars are missing, exits |
| 401 Unauthorized | Logs "Authentication failed", exits |
| 400 Bad Request | Logs "Invalid project key" with Jira error, exits |
| Network failure | Retries once after 3 seconds, then exits |
| 0 bugs found | Generates report with "No bugs found" sections |

## Jira Fields Used
| Field | Path |
|-------|------|
| Issue Key | `key` |
| Summary | `fields.summary` |
| Status | `fields.status.name` |
| Priority | `fields.priority.name` |
| Assignee | `fields.assignee.displayName` |
| Created | `fields.created` |
| Updated | `fields.updated` |
| Resolved | `fields.resolutiondate` |
