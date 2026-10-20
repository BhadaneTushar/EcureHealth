'use strict';
/**
 * model.js — Tracker's single validated data model. Every number on the dashboard, the snapshot and
 * the release-notes "Bug Status Summary" is read from this model, built from ONE retrieved dataset,
 * so counts always come from the same data. Nothing is invented: unmapped statuses stay unmapped,
 * missing history makes a metric "unavailable", and missing optional fields get the documented
 * fallbacks (Unassigned / Medium / Unknown), which are counted and disclosed.
 */
const fs = require('fs');
const path = require('path');
const { CATEGORIES } = require('./config');

const DAY = 24 * 60 * 60 * 1000;
const STANDARD_PRIORITIES = ['Highest', 'High', 'Medium', 'Low'];
const HIGH_PRIORITIES = ['Highest', 'High'];
const REMAINING = ['open', 'in_progress', 'ready_for_testing'];
const AGE_BUCKETS = [
  { label: '0–7 days', min: 0, max: 7 },
  { label: '8–30 days', min: 8, max: 30 },
  { label: '31–90 days', min: 31, max: 90 },
  { label: '90+ days', min: 91, max: Infinity },
];
const AGING_DAYS = 30; // "aging" = unresolved for more than 30 days (display rule, not an SLA)
const SLA_WARN_RATIO = 0.8; // "approaching" = at 80% of a configured SLA (display rule)
// /2 = the release-note data contract (per-bug detail, severity counts, data quality, release
// evidence). /1 snapshots are still read as history baselines (same summary shape).
const SNAPSHOT_SCHEMA = 'tracker-snapshot/2';
const SNAPSHOT_SCHEMAS = ['tracker-snapshot/1', SNAPSHOT_SCHEMA];

// ─── Dataset loading & validation ─────────────────────────────

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''));
  } catch (e) {
    throw Object.assign(new Error(`Cannot read JSON ${file}: ${e.message}`), { code: 'INPUT' });
  }
}

function expandInputs(inputs) {
  const files = [];
  for (const inp of inputs) {
    if (!fs.existsSync(inp))
      throw Object.assign(new Error(`Input not found: ${inp}`), { code: 'INPUT' });
    if (fs.statSync(inp).isDirectory()) {
      fs.readdirSync(inp)
        .filter((f) => f.endsWith('.json'))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .forEach((f) => files.push(path.join(inp, f)));
    } else files.push(inp);
  }
  if (!files.length) throw Object.assign(new Error('No input JSON files'), { code: 'INPUT' });
  return files;
}

/**
 * Accepts either the envelope written by `tracker.js fetch` ({meta, issues}) or raw Jira search page
 * responses saved from the MCP, in page order ({issues, total?/startAt?} or {issues, isLast?, nextPageToken?}).
 */
function loadDataset(inputs, { source, retrievedAt } = {}) {
  const files = expandInputs(inputs);
  const docs = files.map(readJson);
  if (docs.length === 1 && docs[0].meta && Array.isArray(docs[0].issues)) {
    const d = docs[0];
    return finishDataset(d.issues, { ...d.meta, files });
  }
  const issues = [];
  const notes = [];
  let expectedTotal = null;
  let tokenChainOk = true;
  let sawToken = false;
  docs.forEach((d, i) => {
    if (!Array.isArray(d.issues))
      throw Object.assign(
        new Error(`${files[i]} has no "issues" array — not a Jira search response`),
        { code: 'INPUT' }
      );
    issues.push(...d.issues);
    if (Number.isInteger(d.total)) {
      if (expectedTotal !== null && expectedTotal !== d.total)
        notes.push(
          `Jira total changed between pages (${expectedTotal} → ${d.total}) — data moved while paging`
        );
      expectedTotal = expectedTotal === null ? d.total : Math.max(expectedTotal, d.total);
    }
    const last = i === docs.length - 1;
    if ('isLast' in d || 'nextPageToken' in d) sawToken = true;
    if (
      !last &&
      (d.isLast === true || (('isLast' in d || 'nextPageToken' in d) && !d.nextPageToken))
    ) {
      tokenChainOk = false;
      notes.push(`${path.basename(files[i])} says it is the last page but more page files follow`);
    }
  });
  const lastDoc = docs[docs.length - 1];
  let isLast = null;
  if (expectedTotal === null && sawToken)
    isLast =
      tokenChainOk &&
      (lastDoc.isLast === true || (lastDoc.isLast === undefined && !lastDoc.nextPageToken));
  return finishDataset(issues, {
    source: source || 'mcp',
    retrievedAt,
    expectedTotal,
    isLast,
    pages: docs.length,
    files,
    notes,
  });
}

function finishDataset(rawIssues, meta) {
  const seen = new Set();
  const issues = [];
  let duplicates = 0;
  for (const it of rawIssues) {
    if (!it || !it.key) continue;
    if (seen.has(it.key)) {
      duplicates++;
      continue;
    }
    seen.add(it.key);
    issues.push(it);
  }
  const malformed = rawIssues.length - issues.length - duplicates;
  const notes = [...(meta.notes || [])];
  if (duplicates) notes.push(`${duplicates} duplicate issue(s) across pages counted once`);
  if (malformed) notes.push(`${malformed} record(s) without an issue key ignored`);

  let complete;
  let reason = null;
  if (meta.complete === false) {
    complete = false;
    reason = meta.reason || 'retrieval reported incomplete';
  } else if (Number.isInteger(meta.expectedTotal)) {
    complete = issues.length === meta.expectedTotal && malformed === 0;
    if (!complete)
      reason = `retrieved ${issues.length} unique bugs but Jira reported total ${meta.expectedTotal}`;
  } else if (meta.isLast === true || meta.complete === true) {
    complete = malformed === 0;
    if (!complete) reason = 'malformed records in the response';
  } else {
    complete = false;
    reason =
      'pagination could not be verified (no total and no last-page marker in the saved responses)';
  }
  if (duplicates && complete && !Number.isInteger(meta.expectedTotal)) {
    complete = false;
    reason = 'duplicate issues across pages and no Jira total to prove nothing was skipped';
  }
  return {
    issues,
    meta: {
      source: meta.source || 'unknown',
      endpoint: meta.endpoint || null,
      jql: meta.jql || null,
      retrievedAt: meta.retrievedAt || null,
      pages: meta.pages || null,
      expectedTotal: Number.isInteger(meta.expectedTotal) ? meta.expectedTotal : null,
      retrieved: issues.length,
      duplicates,
      complete,
      reason,
      notes,
    },
  };
}

// ─── Normalisation ────────────────────────────────────────────

function versionNames(v) {
  if (v === undefined) return undefined; // field not retrieved
  if (v === null) return [];
  const arr = Array.isArray(v) ? v : [v];
  return arr.map((x) => (typeof x === 'string' ? x : x && (x.name || x.value))).filter(Boolean);
}

function optionValue(v) {
  if (v === undefined || v === null) return null;
  if (typeof v === 'string') return v;
  return v.value || v.name || null;
}

function toDate(v) {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

const DESCRIPTION_MAX = 1000; // defect detail excerpt kept in the snapshot (characters)

// Jira Cloud v3 returns the description as ADF; Server/DC v2 as plain text. Returns plain text.
function plainText(v) {
  if (v === undefined || v === null) return null;
  if (typeof v === 'string') return v.trim() || null;
  const parts = [];
  (function walk(n) {
    if (!n || typeof n !== 'object') return;
    if (n.type === 'text' && typeof n.text === 'string') parts.push(n.text);
    if (n.type === 'hardBreak') parts.push('\n');
    (n.content || []).forEach(walk);
    if (['paragraph', 'heading', 'listItem', 'codeBlock'].includes(n.type)) parts.push('\n');
  })(v);
  const t = parts
    .join('')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return t || null;
}

function names(arr) {
  return (Array.isArray(arr) ? arr : [])
    .map((x) => (typeof x === 'string' ? x : x && (x.name || x.value)))
    .filter(Boolean);
}

function issueLinks(arr) {
  return (Array.isArray(arr) ? arr : [])
    .map((l) => {
      const out = l.outwardIssue;
      const other = out || l.inwardIssue;
      if (!other || !other.key) return null;
      const t = l.type || {};
      return {
        type: t.name || null,
        relation: (out ? t.outward : t.inward) || null,
        key: other.key,
        status:
          other.fields && other.fields.status && other.fields.status.name
            ? other.fields.status.name
            : null,
      };
    })
    .filter(Boolean);
}

function reopenHistory(issue, completedStatuses) {
  const ch = issue.changelog;
  if (!ch || !Array.isArray(ch.histories)) return null;
  const events = [];
  for (const h of ch.histories) {
    for (const item of h.items || []) {
      if (item.field !== 'status') continue;
      const from = (item.fromString || '').toLowerCase();
      const to = (item.toString || '').toLowerCase();
      if (completedStatuses.has(from) && !completedStatuses.has(to)) events.push(toDate(h.created));
    }
  }
  return {
    events: events.filter(Boolean),
    truncated: Number.isInteger(ch.total) && ch.total > ch.histories.length,
  };
}

function normalise(issue, cfg) {
  const f = issue.fields || {};
  const fallbacks = [];
  const status = f.status && f.status.name ? f.status.name : 'Unknown';
  if (status === 'Unknown') fallbacks.push('status');
  let priority = f.priority && f.priority.name ? f.priority.name : null;
  if (!priority) {
    priority = 'Medium';
    fallbacks.push('priority');
  }
  let assignee = f.assignee && f.assignee.displayName ? f.assignee.displayName : null;
  if (!assignee) {
    assignee = 'Unassigned';
    if (f.assignee !== null) fallbacks.push('assignee'); // null = genuinely unassigned; missing/blank = fallback
  }
  const created = toDate(f.created);
  if (!created) fallbacks.push('created');
  const category = cfg.statusMap[status.toLowerCase()] || 'unmapped';
  // undefined = field not in the response (not retrieved); null / [] = retrieved but empty
  const has = (k) => Object.prototype.hasOwnProperty.call(f, k);
  const desc = has('description') ? plainText(f.description) : undefined;
  return {
    key: issue.key,
    summary: (f.summary || 'Unknown').toString(),
    status,
    statusCategory:
      f.status && f.status.statusCategory
        ? f.status.statusCategory.name || f.status.statusCategory.key
        : null,
    category,
    priority,
    assignee,
    created,
    updated: toDate(f.updated),
    resolved: toDate(f.resolutiondate),
    issuetype: f.issuetype && f.issuetype.name ? f.issuetype.name : null,
    versions: versionNames(f[cfg.releaseField]),
    severity: cfg.severityField ? optionValue(f[cfg.severityField]) : null,
    resolution: has('resolution') ? (f.resolution && f.resolution.name) || null : undefined,
    labels: has('labels') ? names(f.labels) : undefined,
    components: has('components') ? names(f.components) : undefined,
    links: has('issuelinks') ? issueLinks(f.issuelinks) : undefined,
    description: desc === undefined || desc === null ? desc : desc.slice(0, DESCRIPTION_MAX),
    descriptionTruncated: !!desc && desc.length > DESCRIPTION_MAX,
    reopened: cfg.reopenedStatus
      ? status.toLowerCase() === cfg.reopenedStatus.toLowerCase()
      : false,
    history: reopenHistory(
      issue,
      new Set(
        Object.entries(cfg.statusMap)
          .filter(([, c]) => c === 'completed')
          .map(([s]) => s)
      )
    ),
    fallbacks,
  };
}

// ─── Model ────────────────────────────────────────────────────

function days(a, b) {
  return Math.floor((a.getTime() - b.getTime()) / DAY);
}

function emptyRow() {
  return { open: 0, in_progress: 0, ready_for_testing: 0, completed: 0, unmapped: 0, total: 0 };
}

function priorityOrder(names) {
  const extra = [...names].filter((p) => !STANDARD_PRIORITIES.includes(p)).sort();
  return [...STANDARD_PRIORITIES, ...extra];
}

function countBy(bugs) {
  const rows = {};
  for (const b of bugs) {
    rows[b.priority] = rows[b.priority] || emptyRow();
    rows[b.priority][b.category]++;
    rows[b.priority].total++;
  }
  const order = priorityOrder(Object.keys(rows));
  const out = order.map((p) => ({ priority: p, ...(rows[p] || emptyRow()) }));
  const totals = emptyRow();
  for (const r of out) for (const k of Object.keys(totals)) totals[k] += r[k];
  totals.remaining = totals.open + totals.in_progress + totals.ready_for_testing;
  return { rows: out, totals };
}

function isCritical(sev) {
  return !!sev && /^(S0|S1)\b|blocker|critical/i.test(sev);
}

function buildModel(
  dataset,
  cfg,
  { projectKey, now = new Date(), release = null, history = [] } = {}
) {
  const retrievedAt = toDate(dataset.meta.retrievedAt) || now;
  const problems = [];
  const bugs = dataset.issues.map((i) => normalise(i, cfg));
  const keyPrefix = new RegExp(`^${projectKey}-\\d+$`);
  const foreign = bugs.filter((b) => !keyPrefix.test(b.key));
  if (foreign.length)
    problems.push(
      `${foreign.length} issue(s) not in project ${projectKey}: ${foreign
        .slice(0, 5)
        .map((b) => b.key)
        .join(', ')}`
    );
  const notBug = bugs.filter((b) => b.issuetype && b.issuetype.toLowerCase() !== 'bug');
  if (notBug.length)
    problems.push(
      `${notBug.length} issue(s) are not of type Bug: ${notBug
        .slice(0, 5)
        .map((b) => b.key)
        .join(', ')}`
    );

  for (const b of bugs) {
    b.age = b.created ? days(retrievedAt, b.created) : null;
    b.resolutionDays = b.resolved && b.created ? days(b.resolved, b.created) : null;
  }
  const { rows, totals } = countBy(bugs);
  const statusCounts = {};
  for (const b of bugs) {
    statusCounts[b.status] = statusCounts[b.status] || {
      status: b.status,
      category: b.category,
      jiraCategory: b.statusCategory,
      count: 0,
      keys: [],
    };
    statusCounts[b.status].count++;
    statusCounts[b.status].keys.push(b.key);
  }
  const remaining = bugs
    .filter((b) => REMAINING.includes(b.category))
    .sort((a, b) => (b.age ?? -1) - (a.age ?? -1));
  const completed = bugs
    .filter((b) => b.category === 'completed')
    .sort(
      (a, b) => (b.resolved ? b.resolved.getTime() : 0) - (a.resolved ? a.resolved.getTime() : 0)
    );
  const unmapped = bugs.filter((b) => b.category === 'unmapped');

  // Reconciliation — every bug counted exactly once, every breakdown sums to the total.
  const statusSum = Object.values(statusCounts).reduce((s, x) => s + x.count, 0);
  const checks = [
    { name: 'Unique issues = bugs counted', expected: dataset.meta.retrieved, actual: bugs.length },
    {
      name: 'Remaining + Completed + Unmapped = Total',
      expected: bugs.length,
      actual: totals.remaining + totals.completed + totals.unmapped,
    },
    {
      name: 'Priority rows sum to Total',
      expected: bugs.length,
      actual: rows.reduce((s, r) => s + r.total, 0),
    },
    { name: 'Workflow-status counts sum to Total', expected: bugs.length, actual: statusSum },
    {
      name: 'Remaining bug list = Remaining count',
      expected: totals.remaining,
      actual: remaining.length,
    },
    {
      name: 'Completed bug list = Completed count',
      expected: totals.completed,
      actual: completed.length,
    },
  ];
  if (Number.isInteger(dataset.meta.expectedTotal))
    checks.unshift({
      name: 'Jira reported total = unique issues retrieved',
      expected: dataset.meta.expectedTotal,
      actual: dataset.meta.retrieved,
    });
  checks.forEach((c) => (c.ok = c.expected === c.actual));
  const reconciled = checks.every((c) => c.ok);

  const fallbackCounts = { priority: 0, assignee: 0, created: 0, status: 0 };
  bugs.forEach((b) => b.fallbacks.forEach((f) => fallbackCounts[f]++));
  const dataNotes = [];
  if (fallbackCounts.priority)
    dataNotes.push(
      `${fallbackCounts.priority} bug(s) had no priority — counted as Medium (documented fallback)`
    );
  if (fallbackCounts.assignee)
    dataNotes.push(
      `${fallbackCounts.assignee} bug(s) had no assignee field in the response — shown as Unassigned (documented fallback)`
    );
  if (fallbackCounts.created)
    dataNotes.push(
      `${fallbackCounts.created} bug(s) had no valid created date — age "Unknown", excluded from 7-day and aging metrics`
    );
  if (fallbackCounts.status)
    dataNotes.push(
      `${fallbackCounts.status} bug(s) had no status — reported as "Unknown" (unmapped)`
    );
  const doneNoDate = completed.filter((b) => !b.resolved).length;
  if (doneNoDate)
    dataNotes.push(
      `${doneNoDate} completed bug(s) have no resolution date — resolution time "Unknown"`
    );
  const openWithDate = remaining.filter((b) => b.resolved).length;
  if (openWithDate)
    dataNotes.push(
      `${openWithDate} unresolved bug(s) still carry a resolution date (possibly reopened) — counted as unresolved per their status`
    );

  // Aging & risk
  const aged = remaining.filter((b) => b.age !== null);
  const buckets = AGE_BUCKETS.map((bk) => ({
    label: bk.label,
    count: aged.filter((b) => b.age >= bk.min && b.age <= bk.max).length,
  }));
  const slaConfigured = Object.keys(cfg.sla || {}).length > 0;
  const slaBreached = [];
  const slaApproaching = [];
  if (slaConfigured) {
    for (const b of aged) {
      const limit = cfg.sla[b.priority];
      if (!limit) continue;
      if (b.age > limit) slaBreached.push({ ...b, sla: limit });
      else if (b.age >= limit * SLA_WARN_RATIO) slaApproaching.push({ ...b, sla: limit });
    }
  }
  const histAvail = bugs.length > 0 && bugs.every((b) => b.history);
  const since = new Date(retrievedAt.getTime() - 7 * DAY);
  const reopenedEver = histAvail ? bugs.filter((b) => b.history.events.length > 0) : [];
  const risk = {
    highPriorityOpen: remaining.filter((b) => HIGH_PRIORITIES.includes(b.priority)),
    critical: cfg.severityField
      ? {
          available: true,
          field: cfg.severityField,
          bugs: remaining.filter((b) => isCritical(b.severity)),
        }
      : { available: false },
    awaitingRetest: remaining.filter((b) => b.category === 'ready_for_testing'),
    reopenedCurrent: cfg.reopenedStatus
      ? { available: true, status: cfg.reopenedStatus, bugs: remaining.filter((b) => b.reopened) }
      : { available: false },
    reopenedHistory: histAvail
      ? {
          available: true,
          ever: reopenedEver.length,
          last7: bugs.filter((b) => b.history.events.some((d) => d >= since)).length,
          truncated: bugs.filter((b) => b.history.truncated).length,
        }
      : { available: false },
    aging: aged.filter((b) => b.age > AGING_DAYS),
    sla: {
      configured: slaConfigured,
      thresholds: cfg.sla || {},
      breached: slaBreached,
      approaching: slaApproaching,
    },
  };

  // Release-specific (only when the release association is verifiable from Jira data)
  let rel = null;
  if (release) {
    const fieldRetrieved = bugs.some((b) => b.versions !== undefined);
    const inRelease = fieldRetrieved
      ? bugs.filter((b) =>
          (b.versions || []).some((v) => v.toLowerCase() === release.toLowerCase())
        )
      : [];
    rel = { name: release, field: cfg.releaseField, verified: false, reason: null };
    if (!bugs.length) rel.reason = 'no bugs in the project';
    else if (!fieldRetrieved) rel.reason = `the "${cfg.releaseField}" field was not retrieved`;
    else if (!inRelease.length) rel.reason = `no bug carries ${cfg.releaseField} "${release}"`;
    else {
      const c = countBy(inRelease);
      rel = {
        ...rel,
        verified: true,
        totals: c.totals,
        rows: c.rows,
        keys: inRelease.map((b) => b.key),
        highPriorityOpen: inRelease.filter(
          (b) => REMAINING.includes(b.category) && HIGH_PRIORITIES.includes(b.priority)
        ).length,
        criticalOpen: cfg.severityField
          ? inRelease.filter((b) => REMAINING.includes(b.category) && isCritical(b.severity)).length
          : null,
        remainingBugs: inRelease
          .filter((b) => REMAINING.includes(b.category))
          .sort((a, b) => (b.age ?? -1) - (a.age ?? -1)),
      };
    }
    rel.remainingWithoutVersion = fieldRetrieved
      ? remaining.filter((b) => !(b.versions || []).length).length
      : null;
    // Release-association evidence for Releaser: bugs with no release value cannot be placed in
    // (or excluded from) the release by Jira data alone; multi-release bugs are disclosed.
    rel.unassociatedKeys = fieldRetrieved
      ? bugs.filter((b) => !(b.versions || []).length).map((b) => b.key)
      : null;
    rel.multiReleaseKeys = fieldRetrieved
      ? inRelease.filter((b) => b.versions.length > 1).map((b) => b.key)
      : null;
  }

  // Assignees (indicators for review — not performance or responsibility)
  const byAssignee = {};
  for (const b of remaining) {
    const a = (byAssignee[b.assignee] = byAssignee[b.assignee] || {
      name: b.assignee,
      remaining: 0,
      highPriority: 0,
      aging: 0,
      awaitingRetest: 0,
    });
    a.remaining++;
    if (HIGH_PRIORITIES.includes(b.priority)) a.highPriority++;
    if (b.age !== null && b.age > AGING_DAYS) a.aging++;
    if (b.category === 'ready_for_testing') a.awaitingRetest++;
  }
  const assignees = Object.values(byAssignee).sort(
    (a, b) => b.remaining - a.remaining || a.name.localeCompare(b.name)
  );

  // Trends — 7-day events + comparison with prior valid snapshots
  const datedBugs = bugs.filter((b) => b.created);
  const created7 = datedBugs.filter((b) => b.created >= since).length;
  const resolvedEvents = bugs.filter((b) => b.resolved && b.resolved >= since);
  const resolved7 = resolvedEvents.length;
  const resolved7NotDone = resolvedEvents.filter((b) => b.category !== 'completed').length;
  let mostAffected = { name: 'N/A', count: 0 };
  for (const r of rows) {
    const n = r.open + r.in_progress + r.ready_for_testing;
    if (n > mostAffected.count) mostAffected = { name: r.priority, count: n };
  }
  const summary = {
    total: bugs.length,
    remaining: totals.remaining,
    open: totals.open,
    in_progress: totals.in_progress,
    ready_for_testing: totals.ready_for_testing,
    completed: totals.completed,
    unmapped: totals.unmapped,
    highPriorityRemaining: risk.highPriorityOpen.length,
    agingRemaining: risk.aging.length,
    reopenedCurrent: risk.reopenedCurrent.available ? risk.reopenedCurrent.bugs.length : null,
  };
  const comparison = compareHistory(history, {
    projectKey,
    retrievedAt,
    summary,
    remainingKeys: remaining.map((b) => b.key),
  });

  const model = {
    projectKey,
    retrievedAt,
    timezone: cfg.timezone || 'UTC',
    meta: dataset.meta,
    cfg: {
      mappingSource: cfg.mappingSource,
      statusMap: cfg.statusMap,
      workflowStatuses: cfg.workflowStatuses,
      releaseField: cfg.releaseField || 'fixVersions',
      severityField: cfg.severityField || null,
      problems: cfg.problems || [],
    },
    problems,
    summary,
    rows,
    statusCounts: Object.values(statusCounts).sort(
      (a, b) =>
        CATEGORIES.concat('unmapped').indexOf(a.category) -
          CATEGORIES.concat('unmapped').indexOf(b.category) || b.count - a.count
    ),
    reconciliation: { reconciled, checks },
    fallbacks: fallbackCounts,
    dataNotes,
    bugs,
    remaining,
    completed,
    unmapped,
    risk,
    buckets,
    release: rel,
    assignees,
    trends: {
      created7,
      resolved7,
      resolved7NotDone,
      eventBalance: created7 - resolved7,
      oldest: aged[0] || null,
      topAssignee: assignees.find((a) => a.name !== 'Unassigned') || assignees[0] || null,
      mostAffected,
    },
    comparison,
  };
  model.recommendations = recommend(model);
  return model;
}

// ─── History ──────────────────────────────────────────────────

function validSnapshot(s, projectKey, before) {
  if (!s || !SNAPSHOT_SCHEMAS.includes(s.schema) || s.projectKey !== projectKey) return false;
  if (s.complete !== true || s.reconciled !== true || !s.summary) return false;
  const t = toDate(s.retrievedAt);
  return !!t && t < before;
}

function loadHistory(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /^bug-snapshot-.*\.json$/.test(f))
    .map((f) => {
      try {
        return {
          file: path.join(dir, f),
          data: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')),
        };
      } catch {
        return { file: path.join(dir, f), data: null };
      }
    });
}

function compareHistory(history, { projectKey, retrievedAt, summary, remainingKeys }) {
  const valid = history
    .filter((h) => validSnapshot(h.data, projectKey, retrievedAt))
    .sort((a, b) => toDate(b.data.retrievedAt) - toDate(a.data.retrievedAt));
  // snapshots at/after this retrieval (same-run reruns) are not "invalid", just not earlier
  const skipped = history.filter(
    (h) => !validSnapshot(h.data, projectKey, new Date(8.64e15))
  ).length;
  const out = { available: false, skipped, previous: null, weekBaseline: null };
  if (!valid.length) {
    out.reason = history.length
      ? `no valid prior snapshot for ${projectKey} (${skipped} skipped: incomplete, unreconciled, other project or unreadable)`
      : 'no prior dashboard snapshots';
    return out;
  }
  const prev = valid[0];
  const keys = [
    'total',
    'remaining',
    'ready_for_testing',
    'completed',
    'unmapped',
    'highPriorityRemaining',
    'agingRemaining',
    'reopenedCurrent',
  ];
  const prevKeys = new Set(prev.data.remainingKeys || []);
  const nowKeys = new Set(remainingKeys);
  out.available = true;
  out.previous = {
    file: prev.file,
    retrievedAt: prev.data.retrievedAt,
    deltas: keys
      .filter(
        (k) =>
          summary[k] !== null &&
          summary[k] !== undefined &&
          prev.data.summary[k] !== null &&
          prev.data.summary[k] !== undefined
      )
      .map((k) => ({
        metric: k,
        previous: prev.data.summary[k],
        current: summary[k],
        change: summary[k] - prev.data.summary[k],
      })),
    newlyRemaining: remainingKeys.filter((k) => !prevKeys.has(k)),
    noLongerRemaining: [...prevKeys].filter((k) => !nowKeys.has(k)),
  };
  // Net change over 7 days needs a snapshot taken 6–8 days before this retrieval.
  const target = retrievedAt.getTime() - 7 * DAY;
  const week = valid
    .filter((h) => Math.abs(toDate(h.data.retrievedAt).getTime() - target) <= DAY)
    .sort(
      (a, b) =>
        Math.abs(toDate(a.data.retrievedAt).getTime() - target) -
        Math.abs(toDate(b.data.retrievedAt).getTime() - target)
    )[0];
  if (week)
    out.weekBaseline = {
      file: week.file,
      retrievedAt: week.data.retrievedAt,
      remaining: week.data.summary.remaining,
      netChange: summary.remaining - week.data.summary.remaining,
    };
  return out;
}

// ─── Recommendations (rule-based, each cites the data behind it) ───

function keysOf(list, n = 5) {
  const k = list.slice(0, n).map((b) => b.key);
  return k.join(', ') + (list.length > n ? ` (+${list.length - n} more)` : '');
}

function recommend(m) {
  const r = [];
  if (m.unmapped.length)
    r.push(
      `Map ${[...new Set(m.unmapped.map((b) => b.status))].map((s) => `"${s}"`).join(', ')} in project-context.md › Bug Status Mapping — ${m.unmapped.length} bug(s) are not counted as remaining or completed until then.`
    );
  if (m.risk.critical.available && m.risk.critical.bugs.length)
    r.push(
      `${m.risk.critical.bugs.length} unresolved Blocker/Critical bug(s): ${keysOf(m.risk.critical.bugs)}.`
    );
  if (m.risk.highPriorityOpen.length)
    r.push(
      `Review ${m.risk.highPriorityOpen.length} unresolved Highest/High priority bug(s): ${keysOf(m.risk.highPriorityOpen)}.`
    );
  if (m.risk.sla.breached.length)
    r.push(
      `${m.risk.sla.breached.length} bug(s) exceed the configured age SLA: ${keysOf(m.risk.sla.breached)}.`
    );
  if (m.risk.awaitingRetest.length)
    r.push(
      `${m.risk.awaitingRetest.length} bug(s) are Ready for Testing — schedule retesting: ${keysOf(m.risk.awaitingRetest)}.`
    );
  if (m.release && m.release.verified && m.release.highPriorityOpen)
    r.push(
      `${m.release.highPriorityOpen} Highest/High bug(s) remain unresolved on release "${m.release.name}".`
    );
  const unassigned = m.remaining.filter((b) => b.assignee === 'Unassigned');
  if (unassigned.length)
    r.push(`${unassigned.length} unresolved bug(s) have no assignee: ${keysOf(unassigned)}.`);
  if (m.risk.aging.length)
    r.push(
      `${m.risk.aging.length} unresolved bug(s) are older than ${AGING_DAYS} days — oldest ${m.trends.oldest.key} (${m.trends.oldest.age} days).`
    );
  return r;
}

// ─── Snapshot ─────────────────────────────────────────────────

function snapshot(m, dashboardRel) {
  return {
    schema: SNAPSHOT_SCHEMA,
    projectKey: m.projectKey,
    retrievedAt: m.retrievedAt.toISOString(),
    timezone: m.timezone,
    source: m.meta.source,
    complete: m.meta.complete,
    reconciled: m.reconciliation.reconciled,
    pages: m.meta.pages,
    expectedTotal: m.meta.expectedTotal,
    dashboard: dashboardRel,
    summary: m.summary,
    priorities: m.rows.map((r) => ({
      priority: r.priority,
      open: r.open,
      in_progress: r.in_progress,
      ready_for_testing: r.ready_for_testing,
      completed: r.completed,
      unmapped: r.unmapped,
      total: r.total,
    })),
    statuses: m.statusCounts.map((s) => ({
      status: s.status,
      category: s.category,
      count: s.count,
    })),
    release: m.release
      ? {
          name: m.release.name,
          field: m.release.field,
          verified: m.release.verified,
          reason: m.release.reason,
          totals: m.release.totals || null,
          highPriorityOpen: m.release.highPriorityOpen ?? null,
          criticalOpen: m.release.criticalOpen ?? null,
          keys: m.release.keys || null,
          knownIssueKeys: m.release.verified ? m.release.remainingBugs.map((b) => b.key) : null,
          unassociatedKeys: m.release.unassociatedKeys ?? null,
          multiReleaseKeys: m.release.multiReleaseKeys ?? null,
        }
      : null,
    remainingKeys: m.remaining.map((b) => b.key),
    severities: severityCounts(m),
    fields: fieldAvailability(m),
    dataQuality: {
      fallbacks: m.fallbacks,
      notes: [...m.meta.notes, ...m.dataNotes, ...m.problems, ...m.cfg.problems],
    },
    bugs: m.bugs.map((b) => ({
      key: b.key,
      summary: b.summary,
      status: b.status,
      category: b.category,
      // fallbacks lists every value Tracker substituted (e.g. "priority" → shown as Medium);
      // consumers must not present a substituted value as Jira data.
      priority: b.priority,
      severity: b.severity ?? null,
      resolution: nil(b.resolution),
      created: b.created ? b.created.toISOString() : null,
      updated: b.updated ? b.updated.toISOString() : null,
      resolved: b.resolved ? b.resolved.toISOString() : null,
      age: b.age,
      releases: nil(b.versions),
      labels: nil(b.labels),
      components: nil(b.components),
      links: nil(b.links),
      description: nil(b.description),
      descriptionTruncated: b.descriptionTruncated || false,
      fallbacks: b.fallbacks,
    })),
  };
}

const nil = (v) => (v === undefined ? null : v); // null = field not retrieved from Jira

// Counts by the raw Jira severity value — no S0–S3 mapping here (Releaser applies shared.md's scale).
function severityCounts(m) {
  if (!m.cfg.severityField) return { field: null, available: false, counts: null };
  const counts = {};
  for (const b of m.bugs) {
    const k = b.severity || '(none)';
    counts[k] = (counts[k] || 0) + 1;
  }
  return {
    field: m.cfg.severityField,
    available: true,
    counts: Object.entries(counts)
      .map(([severity, count]) => ({ severity, count }))
      .sort((a, b) => a.severity.localeCompare(b.severity)),
  };
}

// Which detail fields Jira actually returned (true when present on at least one bug).
function fieldAvailability(m) {
  const got = (k) => m.bugs.some((b) => b[k] !== undefined);
  return {
    release: m.cfg.releaseField,
    severity: m.cfg.severityField,
    retrieved: {
      summary: true,
      status: true,
      priority: true,
      resolution: got('resolution'),
      releases: got('versions'),
      labels: got('labels'),
      components: got('components'),
      links: got('links'),
      description: got('description'),
      severity: !!m.cfg.severityField,
    },
  };
}

module.exports = {
  STANDARD_PRIORITIES,
  HIGH_PRIORITIES,
  AGING_DAYS,
  SLA_WARN_RATIO,
  SNAPSHOT_SCHEMA,
  SNAPSHOT_SCHEMAS,
  loadDataset,
  finishDataset,
  buildModel,
  loadHistory,
  validSnapshot,
  snapshot,
};
