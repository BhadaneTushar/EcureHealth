// LEGACY — superseded by automation/scripts/jira-bug-tracker/tracker.js (Tracker's approved REST fallback).
// Kept for reference only: it groups To Do/In Progress only and writes to outputs/jira-bug-tracker/. Do not use.
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const PRIORITIES = ['Highest', 'High', 'Medium', 'Low'];

// ─── Logging ──────────────────────────────────────────────────
function log(level, message) {
  const timestamp = new Date().toISOString();
  const tag = level === 'ERROR' ? '[ERROR]' : level === 'WARN' ? '[WARN]' : '[INFO]';
  console.log(`[Tracker] ${tag} ${timestamp} — ${message}`);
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

// ─── Fetch ────────────────────────────────────────────────────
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

    const fetchOptions = {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${config.auth}`,
        'Accept': 'application/json',
      },
    };

    let response;
    try {
      response = await fetch(url, fetchOptions);
    } catch (networkError) {
      log('WARN', 'Network error encountered, retrying once after 3s...');
      await new Promise((resolve) => setTimeout(resolve, 3000));
      response = await fetch(url, fetchOptions);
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

// ─── Process ──────────────────────────────────────────────────
function processData(issues) {
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const remainingStatuses = ['To Do', 'In Progress'];

  // Initialize counters
  const remaining = {};
  const completed = {};
  PRIORITIES.forEach((p) => {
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

      if (PRIORITIES.includes(priority)) {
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

      if (PRIORITIES.includes(priority) && remaining[priority][status] !== undefined) {
        remaining[priority][status]++;
      }

      // Track assignee counts for open bugs
      assigneeCounts[assignee] = (assigneeCounts[assignee] || 0) + 1;
    }
  });

  // Sort remaining bugs by age descending (oldest first)
  remainingBugs.sort((a, b) => b.age - a.age);

  // Sort completed bugs by resolved date descending (most recent first)
  completedBugs.sort((a, b) => b.resolved.localeCompare(a.resolved));

  // Find top assignee
  let topAssignee = { name: 'N/A', count: 0 };
  for (const [name, count] of Object.entries(assigneeCounts)) {
    if (count > topAssignee.count) {
      topAssignee = { name, count };
    }
  }

  // Find most affected priority
  let mostAffectedPriority = { name: 'N/A', count: 0 };
  PRIORITIES.forEach((p) => {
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

// ─── Report ───────────────────────────────────────────────────
function generateReport(data, projectKey) {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];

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

    PRIORITIES.forEach((p) => {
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
    PRIORITIES.forEach((p) => {
      const priorityBugs = data.remainingBugs.filter((bug) => bug.priority === p);
      if (priorityBugs.length === 0) return;

      const todoCount = data.remaining[p]['To Do'];
      const inProgressCount = data.remaining[p]['In Progress'];

      md += `### ${p} Priority Bugs (${priorityBugs.length})\n\n`;
      md += `| # | Key | Summary | Status | Assignee | Created | Age (days) |\n`;
      md += `|---|-----|---------|--------|----------|---------|------------|\n`;

      priorityBugs.forEach((bug, i) => {
        const raw = bug.summary.replace(/\|/g, '-');
        const summary = raw.length > 60 ? raw.substring(0, 57) + '...' : raw;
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

    PRIORITIES.forEach((p) => {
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
  PRIORITIES.forEach((p) => {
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

module.exports = { loadConfig, fetchAllBugs, processData, generateReport };

if (require.main === module) {
  main();
}
