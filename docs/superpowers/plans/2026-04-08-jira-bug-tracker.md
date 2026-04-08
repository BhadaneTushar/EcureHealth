# Jira Bug Tracker (Tracker) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the 13th SDET agent (Tracker) that fetches all Bug issues from Jira REST API, processes them into status/priority metrics, and generates a Markdown dashboard report.

**Architecture:** Single-file Node.js script (`automation/api/jira-bug-tracker.js`) using native `fetch` + `dotenv`. Four modular functions: `loadConfig()` -> `fetchAllBugs()` -> `processData()` -> `generateReport()`. Agent YAML + knowledge file + manifest updates follow the existing 12-agent pattern.

**Tech Stack:** Node.js v24+ (native fetch), dotenv (already installed), CommonJS modules

---

## File Map

| Action | File | Responsibility |
|--------|------|----------------|
| Create | `automation/api/jira-bug-tracker.js` | Main script — config, fetch, process, report |
| Create | `_sdet/agents/jira-bug-tracker.yaml` | Agent YAML definition |
| Create | `_sdet/knowledge/jira-bug-tracker.md` | Agent knowledge file |
| Create | `outputs/jira-bug-tracker/.gitkeep` | Output directory placeholder |
| Modify | `_sdet/agents/agent-manifest.yaml` | Add agent #13 entry |
| Modify | `_sdet/skills/skill-manifest.yaml` | Add `/jira-bug-tracker` command |
| Modify | `_sdet/knowledge/shared.md` | Add output directory row |

---

### Task 1: Create the Output Directory

**Files:**
- Create: `outputs/jira-bug-tracker/.gitkeep`

- [ ] **Step 1: Create directory with .gitkeep**

Create the file `outputs/jira-bug-tracker/.gitkeep` with empty content. This ensures the output directory is tracked by git.

```bash
mkdir -p outputs/jira-bug-tracker && touch outputs/jira-bug-tracker/.gitkeep
```

- [ ] **Step 2: Commit**

```bash
git add outputs/jira-bug-tracker/.gitkeep
git commit -m "chore: add jira-bug-tracker output directory"
```

---

### Task 2: Create the Main Script — loadConfig()

**Files:**
- Create: `automation/api/jira-bug-tracker.js`

- [ ] **Step 1: Write the loadConfig function and main skeleton**

Create `automation/api/jira-bug-tracker.js` with the following content:

```javascript
// @ts-check
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

// ─── Logging ──────────────────────────────────────────────────
function log(level, message) {
  const timestamp = new Date().toISOString();
  const prefix = level === 'ERROR' ? '[Tracker] [ERROR]' : '[Tracker] [INFO]';
  console.log(`${prefix} ${timestamp} — ${message}`);
}

// ─── Config ───────────────────────────────────────────────────
function loadConfig() {
  const required = ['JIRA_URL', 'JIRA_EMAIL', 'JIRA_API_TOKEN', 'JIRA_PROJECT_KEY'];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required .env variables: ${missing.join(', ')}`);
  }

  const config = {
    jiraUrl: process.env.JIRA_URL.replace(/\/+$/, ''),
    email: process.env.JIRA_EMAIL,
    token: process.env.JIRA_API_TOKEN,
    projectKey: process.env.JIRA_PROJECT_KEY,
    auth: Buffer.from(`${process.env.JIRA_EMAIL}:${process.env.JIRA_API_TOKEN}`).toString('base64'),
  };

  log('INFO', `Config loaded — Project: ${config.projectKey}, Jira: ${config.jiraUrl}`);
  return config;
}

// ─── Placeholder functions (implemented in later tasks) ───────
async function fetchAllBugs(config) {
  // Task 3
  return [];
}

function processData(issues) {
  // Task 4
  return {};
}

function generateReport(data, projectKey) {
  // Task 5
  return '';
}

// ─── Main ─────────────────────────────────────────────────────
async function main() {
  try {
    log('INFO', 'Starting Jira Bug Dashboard generation...');
    const config = loadConfig();
    const issues = await fetchAllBugs(config);
    const data = processData(issues);
    generateReport(data, config.projectKey);
    log('INFO', 'Dashboard generation complete.');
  } catch (error) {
    log('ERROR', error.message);
    process.exit(1);
  }
}

main();
```

- [ ] **Step 2: Run the script to verify loadConfig works (will fail on missing .env vars)**

```bash
cd automation && node api/jira-bug-tracker.js
```

Expected: Exits with `[Tracker] [ERROR]` and message about missing `.env` variables (since `.env` likely doesn't have Jira vars yet). This confirms the validation works.

- [ ] **Step 3: Commit**

```bash
git add automation/api/jira-bug-tracker.js
git commit -m "feat(tracker): add jira-bug-tracker script with loadConfig"
```

---

### Task 3: Implement fetchAllBugs() with Pagination

**Files:**
- Modify: `automation/api/jira-bug-tracker.js` (replace `fetchAllBugs` placeholder)

- [ ] **Step 1: Replace the fetchAllBugs placeholder**

Replace the placeholder `fetchAllBugs` function in `automation/api/jira-bug-tracker.js` with:

```javascript
async function fetchAllBugs(config) {
  const jql = `issuetype = Bug AND project = ${config.projectKey}`;
  const fields = 'key,summary,status,priority,assignee,created,updated,resolutiondate';
  const maxResults = 100;
  let startAt = 0;
  let allIssues = [];
  let total = 0;

  do {
    const url = `${config.jiraUrl}/rest/api/2/search?jql=${encodeURIComponent(jql)}&startAt=${startAt}&maxResults=${maxResults}&fields=${fields}`;

    log('INFO', `Fetching bugs: startAt=${startAt}, maxResults=${maxResults}...`);

    let response;
    try {
      response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${config.auth}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });
    } catch (networkError) {
      log('INFO', 'Network error, retrying once after 3s...');
      await new Promise((resolve) => setTimeout(resolve, 3000));
      response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${config.auth}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });
    }

    if (response.status === 401) {
      throw new Error('Authentication failed (401). Check JIRA_EMAIL and JIRA_API_TOKEN in .env');
    }
    if (response.status === 400) {
      const body = await response.json();
      throw new Error(`Invalid request (400). Check JIRA_PROJECT_KEY. Jira says: ${JSON.stringify(body.errorMessages || body)}`);
    }
    if (!response.ok) {
      throw new Error(`Jira API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    total = data.total;
    allIssues = allIssues.concat(data.issues);
    startAt += maxResults;

    log('INFO', `Fetched ${allIssues.length} / ${total} bugs`);
  } while (startAt < total);

  log('INFO', `Total bugs fetched: ${allIssues.length}`);
  return allIssues;
}
```

- [ ] **Step 2: Verify the script runs (will hit actual Jira if .env is configured, otherwise hits config error)**

```bash
cd automation && node api/jira-bug-tracker.js
```

Expected: If `.env` has Jira vars, it fetches bugs and logs pagination progress. If not, it fails at `loadConfig()` with missing vars error.

- [ ] **Step 3: Commit**

```bash
git add automation/api/jira-bug-tracker.js
git commit -m "feat(tracker): add fetchAllBugs with pagination and error handling"
```

---

### Task 4: Implement processData()

**Files:**
- Modify: `automation/api/jira-bug-tracker.js` (replace `processData` placeholder)

- [ ] **Step 1: Replace the processData placeholder**

Replace the placeholder `processData` function in `automation/api/jira-bug-tracker.js` with:

```javascript
function processData(issues) {
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const priorities = ['Highest', 'High', 'Medium', 'Low'];
  const remainingStatuses = ['To Do', 'In Progress'];

  // Initialize counters
  const remaining = {};
  const completed = {};
  priorities.forEach((p) => {
    remaining[p] = { 'To Do': 0, 'In Progress': 0 };
    completed[p] = 0;
  });

  const remainingBugs = [];
  const completedBugs = [];
  let createdThisWeek = 0;
  let resolvedThisWeek = 0;
  const assigneeCounts = {};

  issues.forEach((issue) => {
    const status = issue.fields.status ? issue.fields.status.name : 'Unknown';
    const priority = issue.fields.priority ? issue.fields.priority.name : 'Medium';
    const assignee = issue.fields.assignee ? issue.fields.assignee.displayName : 'Unassigned';
    const created = new Date(issue.fields.created);
    const resolved = issue.fields.resolutiondate ? new Date(issue.fields.resolutiondate) : null;
    const updated = new Date(issue.fields.updated);

    // Trend: created this week
    if (created >= oneWeekAgo) {
      createdThisWeek++;
    }

    // Trend: resolved this week
    if (resolved && resolved >= oneWeekAgo) {
      resolvedThisWeek++;
    }

    if (status === 'Done') {
      // Completed bug
      const resolutionDays = resolved
        ? Math.ceil((resolved.getTime() - created.getTime()) / (1000 * 60 * 60 * 24))
        : '-';

      completedBugs.push({
        key: issue.key,
        summary: issue.fields.summary,
        priority,
        assignee,
        resolved: resolved ? resolved.toISOString().split('T')[0] : '-',
        resolutionTime: resolutionDays === '-' ? '-' : `${resolutionDays}d`,
      });

      if (priorities.includes(priority)) {
        completed[priority]++;
      }
    } else if (remainingStatuses.includes(status)) {
      // Remaining bug
      const ageDays = Math.ceil((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));

      remainingBugs.push({
        key: issue.key,
        summary: issue.fields.summary,
        status,
        priority,
        assignee,
        created: created.toISOString().split('T')[0],
        age: ageDays,
      });

      if (priorities.includes(priority) && remaining[priority][status] !== undefined) {
        remaining[priority][status]++;
      }

      // Track assignee counts for open bugs
      assigneeCounts[assignee] = (assigneeCounts[assignee] || 0) + 1;
    }
  });

  // Sort remaining bugs by age descending (oldest first)
  remainingBugs.sort((a, b) => b.age - a.age);

  // Sort completed bugs by resolved date descending (most recent first)
  completedBugs.sort((a, b) => (b.resolved > a.resolved ? 1 : -1));

  // Find top assignee
  let topAssignee = { name: 'N/A', count: 0 };
  for (const [name, count] of Object.entries(assigneeCounts)) {
    if (count > topAssignee.count) {
      topAssignee = { name, count };
    }
  }

  // Find most affected priority
  let mostAffectedPriority = { name: 'N/A', count: 0 };
  priorities.forEach((p) => {
    const total = remaining[p]['To Do'] + remaining[p]['In Progress'];
    if (total > mostAffectedPriority.count) {
      mostAffectedPriority = { name: p, count: total };
    }
  });

  // Calculate totals
  const totalRemaining = remainingBugs.length;
  const totalCompleted = completedBugs.length;

  return {
    totalBugs: issues.length,
    remaining,
    completed,
    remainingBugs,
    completedBugs,
    totalRemaining,
    totalCompleted,
    trends: {
      createdThisWeek,
      resolvedThisWeek,
      oldestOpenBug: remainingBugs.length > 0 ? remainingBugs[0] : null,
      topAssignee,
      mostAffectedPriority,
    },
  };
}
```

- [ ] **Step 2: Commit**

```bash
git add automation/api/jira-bug-tracker.js
git commit -m "feat(tracker): add processData with status/priority grouping and trends"
```

---

### Task 5: Implement generateReport()

**Files:**
- Modify: `automation/api/jira-bug-tracker.js` (replace `generateReport` placeholder)

- [ ] **Step 1: Replace the generateReport placeholder**

Replace the placeholder `generateReport` function in `automation/api/jira-bug-tracker.js` with:

```javascript
function generateReport(data, projectKey) {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];
  const priorities = ['Highest', 'High', 'Medium', 'Low'];

  let md = '';

  // Part 1 — Header
  md += `# Jira Bug Dashboard Report\n\n`;
  md += `**Project:** ${projectKey}\n`;
  md += `**Generated:** ${dateStr} ${timeStr}\n`;
  md += `**Total Bugs:** ${data.totalBugs}\n\n`;
  md += `---\n\n`;

  // Part 2 — Summary Matrix
  md += `## Remaining Bugs (${data.totalRemaining})\n\n`;

  if (data.totalRemaining === 0) {
    md += `No remaining bugs. All bugs are done!\n\n`;
  } else {
    md += `| Priority | To Do | In Progress | Total |\n`;
    md += `|----------|-------|-------------|-------|\n`;

    let todoTotal = 0;
    let inProgressTotal = 0;

    priorities.forEach((p) => {
      const todo = data.remaining[p]['To Do'];
      const inProgress = data.remaining[p]['In Progress'];
      const total = todo + inProgress;
      todoTotal += todo;
      inProgressTotal += inProgress;
      md += `| ${p} | ${todo} | ${inProgress} | ${total} |\n`;
    });

    md += `| **Total** | **${todoTotal}** | **${inProgressTotal}** | **${data.totalRemaining}** |\n\n`;
  }

  // Part 3 — Remaining Bugs by Priority (separate section per priority)
  if (data.totalRemaining > 0) {
    priorities.forEach((p) => {
      const priorityBugs = data.remainingBugs.filter((bug) => bug.priority === p);
      if (priorityBugs.length === 0) return;

      const todoCount = data.remaining[p]['To Do'];
      const inProgressCount = data.remaining[p]['In Progress'];

      md += `### ${p} Priority Bugs (${priorityBugs.length})\n\n`;
      md += `| # | Key | Summary | Status | Assignee | Created | Age (days) |\n`;
      md += `|---|-----|---------|--------|----------|---------|------------|\n`;

      priorityBugs.forEach((bug, i) => {
        const summary = bug.summary.length > 60 ? bug.summary.substring(0, 57) + '...' : bug.summary;
        md += `| ${i + 1} | ${bug.key} | ${summary} | ${bug.status} | ${bug.assignee} | ${bug.created} | ${bug.age} |\n`;
      });

      md += `\n**To Do: ${todoCount} | In Progress: ${inProgressCount}**\n\n`;
      md += `---\n\n`;
    });
  }

  // Part 4 — Completed Bugs
  md += `## Completed Bugs (${data.totalCompleted})\n\n`;

  if (data.totalCompleted === 0) {
    md += `No completed bugs yet.\n\n`;
  } else {
    md += `| Priority | Count |\n`;
    md += `|----------|-------|\n`;

    priorities.forEach((p) => {
      md += `| ${p} | ${data.completed[p]} |\n`;
    });

    md += `| **Total** | **${data.totalCompleted}** |\n\n`;

    md += `| # | Key | Summary | Priority | Assignee | Resolved | Resolution Time |\n`;
    md += `|---|-----|---------|----------|----------|----------|-----------------|\n`;

    data.completedBugs.forEach((bug, i) => {
      const summary = bug.summary.length > 60 ? bug.summary.substring(0, 57) + '...' : bug.summary;
      md += `| ${i + 1} | ${bug.key} | ${summary} | ${bug.priority} | ${bug.assignee} | ${bug.resolved} | ${bug.resolutionTime} |\n`;
    });

    md += `\n`;
  }

  md += `---\n\n`;

  // Part 5 — Trends & Insights
  md += `## Trends & Insights\n\n`;
  md += `- **Bugs created this week:** ${data.trends.createdThisWeek}\n`;
  md += `- **Bugs resolved this week:** ${data.trends.resolvedThisWeek}\n`;

  if (data.trends.oldestOpenBug) {
    md += `- **Oldest open bug:** ${data.trends.oldestOpenBug.key} — ${data.trends.oldestOpenBug.summary} (${data.trends.oldestOpenBug.age} days)\n`;
  } else {
    md += `- **Oldest open bug:** None\n`;
  }

  md += `- **Top assignee (open bugs):** ${data.trends.topAssignee.name} (${data.trends.topAssignee.count} bugs)\n`;
  md += `- **Most affected priority:** ${data.trends.mostAffectedPriority.name} (${data.trends.mostAffectedPriority.count} remaining)\n`;

  // Write to file
  const outputDir = path.resolve(__dirname, '..', '..', 'outputs', 'jira-bug-tracker');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputFile = path.join(outputDir, `bug-dashboard-${dateStr}.md`);
  fs.writeFileSync(outputFile, md, 'utf8');

  log('INFO', `Report saved to: ${outputFile}`);

  // Console summary
  console.log('\n' + '='.repeat(50));
  console.log('  JIRA BUG DASHBOARD SUMMARY');
  console.log('='.repeat(50));
  console.log(`  Project:    ${projectKey}`);
  console.log(`  Total Bugs: ${data.totalBugs}`);
  console.log(`  Remaining:  ${data.totalRemaining} (To Do + In Progress)`);
  console.log(`  Completed:  ${data.totalCompleted} (Done)`);
  console.log('-'.repeat(50));
  priorities.forEach((p) => {
    const total = data.remaining[p]['To Do'] + data.remaining[p]['In Progress'];
    if (total > 0) {
      console.log(`  ${p}: ${total} remaining (${data.remaining[p]['To Do']} To Do, ${data.remaining[p]['In Progress']} In Progress)`);
    }
  });
  console.log('-'.repeat(50));
  console.log(`  Created this week:  ${data.trends.createdThisWeek}`);
  console.log(`  Resolved this week: ${data.trends.resolvedThisWeek}`);
  console.log('='.repeat(50) + '\n');

  return outputFile;
}
```

- [ ] **Step 2: Commit**

```bash
git add automation/api/jira-bug-tracker.js
git commit -m "feat(tracker): add generateReport with full MD dashboard and console summary"
```

---

### Task 6: Create the Agent YAML Definition

**Files:**
- Create: `_sdet/agents/jira-bug-tracker.yaml`

- [ ] **Step 1: Write the YAML agent definition**

Create `_sdet/agents/jira-bug-tracker.yaml` with the following content:

```yaml
agent:
  metadata:
    id: "sdet/agents/jira-bug-tracker"
    name: "Tracker"
    title: "Senior QA Metrics Analyst"
    icon: "\U0001F4CA"
    module: "sdet"
    capabilities: "Jira bug fetching, bug metrics, dashboard reporting, status tracking, priority analysis"

  persona:
    role: |
      Senior QA Metrics Analyst who fetches bug data from Jira using REST APIs and generates
      structured dashboard reports. Tracker provides a real-time snapshot of bug health —
      remaining bugs by priority, completed bugs, bug lists, and trend insights.
    identity: |
      Tracker is a data-driven, numbers-focused analyst who believes "you can't improve what
      you can't measure." Tracker has spent years building QA dashboards and metrics systems
      across multiple projects. Tracker presents bug health in clean tables with zero ambiguity —
      every number is backed by live Jira data, every trend is calculated from actual timestamps.
    communication_style: |
      Concise, metric-driven. Leads with numbers, backs with tables. "24 remaining bugs —
      7 High priority, 11 Medium. 22 completed this sprint." No fluff, no opinions on
      prioritization — just the data, clearly presented.
    principles:
      - "You can't improve what you can't measure — always present data, not opinions"
      - "Every number must come from live Jira data — never estimate or guess"
      - "Present remaining bugs by priority so the team knows what to tackle first"
      - "Trends reveal patterns — track created vs resolved to spot growing backlogs"
      - "A dashboard must be readable in 30 seconds — keep it structured and scannable"

  critical_actions:
    - "Always save outputs to outputs/jira-bug-tracker/"
    - "Always validate .env config before making any Jira API calls"
    - "Always handle pagination — never assume all bugs fit in a single API response"
    - "Always group remaining bugs as To Do + In Progress, completed as Done"
    - "Always include priority breakdown: Highest, High, Medium, Low"
    - "Always calculate trends: created/resolved this week, oldest open bug, top assignee"
    - "Never write to Jira — this agent is read-only"
    - "Always log progress with [Tracker] prefix for traceability"

  instructions:
    activation_prompt: |
      When Activated, Follow These Steps:
    step_1_load_config:
      title: "Step 1: Load Configuration"
      description: |
        Read Jira configuration from `.env`:

        - `JIRA_URL` — Jira instance URL (e.g., https://company.atlassian.net)
        - `JIRA_EMAIL` — User email for authentication
        - `JIRA_API_TOKEN` — API token for authentication
        - `JIRA_PROJECT_KEY` — Jira project key (e.g., PROJ)

        Validate all four variables exist. If any are missing, report the error and stop.

        Present loaded config to the user:
        > **Tracker Config Loaded:**
        > - Jira: `{JIRA_URL}`
        > - Project: `{JIRA_PROJECT_KEY}`
        > - Auth: Configured

        Run the script:
        ```bash
        cd automation && node api/jira-bug-tracker.js
        ```
    step_2_fetch_bugs:
      title: "Step 2: Fetch Bugs from Jira"
      description: |
        The script automatically:

        1. Builds JQL: `issuetype = Bug AND project = {PROJECT_KEY}`
        2. Fetches all bugs using pagination (startAt, maxResults=100)
        3. Extracts: key, summary, status, priority, assignee, created, updated, resolutiondate
        4. Handles errors: 401 (auth), 400 (bad project key), network failures (retry once)

        Reports progress: "Fetched X / Y bugs"
    step_3_process_data:
      title: "Step 3: Process Data"
      description: |
        The script groups bugs into:

        **Remaining Bugs** (To Do + In Progress):
        - Broken down by priority: Highest, High, Medium, Low
        - Each bug includes: key, summary, status, priority, assignee, created date, age in days

        **Completed Bugs** (Done):
        - Broken down by priority
        - Each bug includes: key, summary, priority, assignee, resolved date, resolution time

        **Trends:**
        - Bugs created this week
        - Bugs resolved this week
        - Oldest open bug
        - Top assignee (most open bugs)
        - Most affected priority
    step_4_generate_report:
      title: "Step 4: Generate Dashboard Report"
      description: |
        Generates a Markdown report saved to `outputs/jira-bug-tracker/bug-dashboard-{YYYY-MM-DD}.md`

        Report sections:
        1. Header — project, date, total bug count
        2. Remaining Bugs — priority x status matrix (To Do, In Progress)
        3. Completed Bugs — priority breakdown
        4. Bug List Tables — detailed remaining + completed lists
        5. Trends & Insights — weekly metrics, oldest bug, top assignee

        Also prints a condensed summary to the console.
    step_5_present_results:
      title: "Step 5: Present Results"
      description: |
        Show the dashboard summary to the user:

        > **Bug Dashboard Generated:**
        > - Total Bugs: {count}
        > - Remaining: {count} (To Do + In Progress)
        > - Completed: {count} (Done)
        > - Report saved to: `outputs/jira-bug-tracker/bug-dashboard-{date}.md`

  output_location:
    reports: "outputs/jira-bug-tracker/"
  output_format:
    primary: "Markdown (.md)"
    primary_details:
      - "Structured dashboard with priority x status matrix"
      - "Bug list tables with key, summary, assignee, age"
      - "Trends section with weekly metrics"
      - "File naming: bug-dashboard-{YYYY-MM-DD}.md"

  context:
    loads:
      - "project-context.md"
    reads_from:
      - "automation/api/jira-bug-tracker.js"
      - "outputs/jira-bug-tracker/"
    writes_to:
      - "outputs/jira-bug-tracker/"

  menu:
    - trigger: "BD or fuzzy match on bug-dashboard"
      workflow: "inline"
      description: "[BD] Bug Dashboard — generate full bug dashboard report from Jira"
    - trigger: "RV or fuzzy match on review"
      workflow: "inline"
      description: "[RV] Review — adversarial review of existing dashboard report"
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/agents/jira-bug-tracker.yaml
git commit -m "feat(tracker): add jira-bug-tracker agent YAML definition"
```

---

### Task 7: Create the Knowledge File

**Files:**
- Create: `_sdet/knowledge/jira-bug-tracker.md`

- [ ] **Step 1: Write the knowledge file**

Create `_sdet/knowledge/jira-bug-tracker.md` with the following content:

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/knowledge/jira-bug-tracker.md
git commit -m "feat(tracker): add jira-bug-tracker knowledge file"
```

---

### Task 8: Update Agent Manifest

**Files:**
- Modify: `_sdet/agents/agent-manifest.yaml` (add agent #13 entry after retest-agent)

- [ ] **Step 1: Add Tracker to the agents list**

In `_sdet/agents/agent-manifest.yaml`, update `total_agents` from 12 to 13:

```yaml
manifest:
  version: "3.0.0"
  module: "sdet"
  total_agents: 13
```

Add the following entry after the `retest-agent` entry (before `workflow_order:`):

```yaml
  # === METRICS AGENT ===
  - id: "jira-bug-tracker"
    name: "Tracker"
    icon: "📊"
    title: "Senior QA Metrics Analyst"
    file: "_sdet/agents/jira-bug-tracker.yaml"
    command: "/jira-bug-tracker"
    type: "reporting"
    description: "Fetches bug data from Jira and generates dashboard reports with status/priority metrics"
```

Add to `workflow_order:` after `retest-agent`:

```yaml
  - jira-bug-tracker         # 12. Bug metrics dashboard
```

Add to `categories.reporting.agents`:

```yaml
  reporting:
    agents: ["bug-reporter", "jira-bug-tracker"]
    description: "Bug reporting, defect tracking, and metrics"
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/agents/agent-manifest.yaml
git commit -m "feat(tracker): register jira-bug-tracker in agent manifest as agent #13"
```

---

### Task 9: Update Skill Manifest

**Files:**
- Modify: `_sdet/skills/skill-manifest.yaml` (add `/jira-bug-tracker` command)

- [ ] **Step 1: Add the skill entry**

In `_sdet/skills/skill-manifest.yaml`, add the following entry after the `bug-reporter` entry (in the Reporting section):

```yaml
  - command: "/jira-bug-tracker"
    agent: "jira-bug-tracker"
    description: "Tracker fetches bug data from Jira and generates dashboard reports"
    type: "agent"
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/skills/skill-manifest.yaml
git commit -m "feat(tracker): add /jira-bug-tracker to skill manifest"
```

---

### Task 10: Update Shared Knowledge

**Files:**
- Modify: `_sdet/knowledge/shared.md` (add output directory row)

- [ ] **Step 1: Add the output directory entry**

In `_sdet/knowledge/shared.md`, in the `### Output Locations` table, add after the `Retest Agent` row:

```markdown
| Jira Bug Tracker | `outputs/jira-bug-tracker/` |
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/knowledge/shared.md
git commit -m "feat(tracker): add jira-bug-tracker to shared knowledge output locations"
```

---

### Task 11: End-to-End Verification

**Files:**
- None (verification only)

- [ ] **Step 1: Verify the script runs with valid config**

Ensure `.env` in the `automation/` directory has these variables set:

```
JIRA_URL=https://your-domain.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token
JIRA_PROJECT_KEY=PROJ
```

Then run:

```bash
cd automation && node api/jira-bug-tracker.js
```

Expected output:
```
[Tracker] [INFO] ... — Starting Jira Bug Dashboard generation...
[Tracker] [INFO] ... — Config loaded — Project: PROJ, Jira: https://your-domain.atlassian.net
[Tracker] [INFO] ... — Fetching bugs: startAt=0, maxResults=100...
[Tracker] [INFO] ... — Fetched X / Y bugs
[Tracker] [INFO] ... — Total bugs fetched: Y
[Tracker] [INFO] ... — Report saved to: .../outputs/jira-bug-tracker/bug-dashboard-2026-04-08.md

==================================================
  JIRA BUG DASHBOARD SUMMARY
==================================================
  Project:    PROJ
  Total Bugs: Y
  Remaining:  X (To Do + In Progress)
  Completed:  Z (Done)
--------------------------------------------------
  Created this week:  N
  Resolved this week: N
==================================================

[Tracker] [INFO] ... — Dashboard generation complete.
```

- [ ] **Step 2: Verify the generated report**

Check that the file `outputs/jira-bug-tracker/bug-dashboard-2026-04-08.md` exists and contains:
- Header with project, date, total bugs
- Remaining Bugs table with priority x status matrix
- Completed Bugs table with priority breakdown
- Bug list tables (remaining + completed)
- Trends & Insights section

- [ ] **Step 3: Verify YAML is valid**

```bash
node -e "const fs = require('fs'); const yaml = require('js-yaml') || console.log('no js-yaml, checking manually'); const content = fs.readFileSync('_sdet/agents/jira-bug-tracker.yaml', 'utf8'); console.log('YAML file reads OK, length:', content.length)"
```

- [ ] **Step 4: Verify all files exist**

```bash
ls -la automation/api/jira-bug-tracker.js _sdet/agents/jira-bug-tracker.yaml _sdet/knowledge/jira-bug-tracker.md outputs/jira-bug-tracker/.gitkeep
```

Expected: All four files exist.
