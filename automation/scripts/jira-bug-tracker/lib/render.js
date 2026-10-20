'use strict';
/**
 * render.js — renders the dashboard Markdown and the release-notes "Bug Status Summary" block from
 * the model. Pure: no I/O, no recalculation. Section headings of the original dashboard are kept
 * ("Remaining Bugs (N)", "<P> Priority Bugs", "Completed Bugs (N)", "Trends & Insights") so readers
 * of earlier dashboards (e.g. the release-note agent) still find them.
 */
const { CATEGORY_LABEL } = require('./config');
const { AGING_DAYS, SLA_WARN_RATIO } = require('./model');

const P_LABEL = { Highest: 'P1', High: 'P2', Medium: 'P3', Low: 'P4' };
const METRIC_LABEL = {
  total: 'Total bugs',
  remaining: 'Remaining (unresolved)',
  ready_for_testing: 'Ready for Testing',
  completed: 'Completed',
  unmapped: 'Unmapped status',
  highPriorityRemaining: 'Highest/High unresolved',
  agingRemaining: `Unresolved > ${AGING_DAYS} days`,
  reopenedCurrent: 'Currently reopened',
};

function validTz(tz) {
  try {
    new Intl.DateTimeFormat('en-CA', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function fmtDate(d, tz) {
  if (!d) return 'Unknown';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

function fmtDateTime(d, tz) {
  if (!d) return 'Unknown';
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute} (${tz})`;
}

function cell(s, max = 60) {
  const t = String(s).replace(/\|/g, '-').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.substring(0, max - 3) + '...' : t;
}

function signed(n) {
  return n > 0 ? `+${n}` : String(n);
}

function sourceLabel(meta) {
  if (meta.source === 'mcp') return 'Jira MCP';
  if (meta.source === 'rest') return `REST fallback (${meta.endpoint || 'GET search'})`;
  return meta.source;
}

function releaseLine(m) {
  if (!m.release) return 'Project-wide (no target release requested)';
  if (m.release.verified)
    return `Release \`${m.release.name}\` — verified via Jira \`${m.release.field}\`; project-wide counts shown alongside`;
  return `Project-wide — release-specific counts for \`${m.release.name}\` could not be verified (${m.release.reason})`;
}

function bugTable(list, tz, { withPriority = false } = {}) {
  let md = withPriority
    ? `| # | Key | Summary | Status | Priority | Assignee | Created | Age (days) |\n|---|-----|---------|--------|----------|----------|---------|------------|\n`
    : `| # | Key | Summary | Status | Assignee | Created | Age (days) |\n|---|-----|---------|--------|----------|---------|------------|\n`;
  list.forEach((b, i) => {
    const age = b.age === null ? 'Unknown' : b.age;
    md += withPriority
      ? `| ${i + 1} | ${b.key} | ${cell(b.summary)} | ${b.status} | ${b.priority} | ${cell(b.assignee, 30)} | ${fmtDate(b.created, tz)} | ${age} |\n`
      : `| ${i + 1} | ${b.key} | ${cell(b.summary)} | ${b.status} | ${cell(b.assignee, 30)} | ${fmtDate(b.created, tz)} | ${age} |\n`;
  });
  return md + '\n';
}

function renderDashboard(m, { generatedAt = new Date(), snapshotRel = null } = {}) {
  const tz = m.timezone;
  const s = m.summary;
  let md = `# Jira Bug Dashboard Report\n\n`;
  md += `**Project:** ${m.projectKey}\n`;
  if (snapshotRel)
    md += `**Structured data:** \`${snapshotRel}\` (machine-readable source for Releaser)\n`;
  md += `**Generated:** ${fmtDateTime(generatedAt, tz)}\n`;
  md += `**Data retrieved:** ${fmtDateTime(m.retrievedAt, tz)} via ${sourceLabel(m.meta)}\n`;
  md += `**Total Bugs:** ${s.total}\n`;
  md += `**Release context:** ${releaseLine(m)}\n`;
  const pg =
    m.meta.expectedTotal !== null
      ? `${m.meta.retrieved} of ${m.meta.expectedTotal} bugs`
      : `${m.meta.retrieved} bugs, last page confirmed`;
  md += `**Data completeness:** ${m.meta.complete ? 'Complete' : 'INCOMPLETE'} — ${pg}${m.meta.pages ? ` · ${m.meta.pages} page(s)` : ''} · ${m.reconciliation.reconciled ? 'Counts reconciled' : 'Counts NOT reconciled'}\n\n`;
  md += `---\n\n`;

  md += `## Summary\n\n| Metric | Count |\n|--------|-------|\n`;
  md += `| Total bugs | ${s.total} |\n| Remaining (Open + In Progress + Ready for Testing) | ${s.remaining} |\n| — Open | ${s.open} |\n| — In Progress | ${s.in_progress} |\n| — Ready for Testing | ${s.ready_for_testing} |\n| Completed | ${s.completed} |\n| Unmapped status | ${s.unmapped} |\n\n`;

  md += `## Data Quality & Reconciliation\n\n`;
  md += `| Check | Expected | Actual | Result |\n|-------|----------|--------|--------|\n`;
  m.reconciliation.checks.forEach(
    (c) => (md += `| ${c.name} | ${c.expected} | ${c.actual} | ${c.ok ? 'OK' : 'MISMATCH'} |\n`)
  );
  md += `\n- Status mapping source: project-context.md › ${m.cfg.mappingSource}\n`;
  [...m.meta.notes, ...m.dataNotes, ...m.problems, ...m.cfg.problems].forEach(
    (n) => (md += `- ${n}\n`)
  );
  if (m.cfg.severityField) {
    const sev = {};
    m.bugs.forEach((b) => (sev[b.severity || '(none)'] = (sev[b.severity || '(none)'] || 0) + 1));
    md += `\n### Bugs by Severity (Jira \`${m.cfg.severityField}\`, project-wide)\n\n| Severity | Count |\n|----------|-------|\n`;
    Object.keys(sev)
      .sort()
      .forEach((k) => (md += `| ${k} | ${sev[k]} |\n`));
  }
  md += `\n### Bugs by Jira Workflow Status\n\n| Status | Reporting category | Count |\n|--------|--------------------|-------|\n`;
  if (!m.statusCounts.length) md += `| — | — | 0 |\n`;
  m.statusCounts.forEach(
    (x) =>
      (md += `| ${x.status} | ${CATEGORY_LABEL[x.category]}${x.category === 'unmapped' && x.jiraCategory ? ` (Jira category: ${x.jiraCategory})` : ''} | ${x.count} |\n`)
  );
  md += `\n---\n\n`;

  // Remaining — priority × status matrix
  md += `## Remaining Bugs (${s.remaining})\n\n`;
  if (s.total === 0) md += `No bugs found.\n\n`;
  else if (s.remaining === 0) md += `No remaining bugs.\n\n`;
  else {
    md += `| Priority | Open | In Progress | Ready for Testing | Total |\n|----------|------|-------------|-------------------|-------|\n`;
    m.rows.forEach((r) => {
      const t = r.open + r.in_progress + r.ready_for_testing;
      md += `| ${r.priority} | ${r.open} | ${r.in_progress} | ${r.ready_for_testing} | ${t} |\n`;
    });
    md += `| **Total** | **${s.open}** | **${s.in_progress}** | **${s.ready_for_testing}** | **${s.remaining}** |\n\n`;
    m.rows.forEach((r) => {
      const list = m.remaining.filter((b) => b.priority === r.priority);
      if (!list.length) return;
      md += `### ${r.priority} Priority Bugs (${list.length})\n\n` + bugTable(list, tz);
      md += `**Open: ${r.open} | In Progress: ${r.in_progress} | Ready for Testing: ${r.ready_for_testing}**\n\n---\n\n`;
    });
  }

  md += `## Completed Bugs (${s.completed})\n\n`;
  if (s.total === 0) md += `No bugs found.\n\n`;
  else if (!s.completed) md += `No completed bugs yet.\n\n`;
  else {
    md += `| Priority | Count |\n|----------|-------|\n`;
    m.rows.forEach((r) => (md += `| ${r.priority} | ${r.completed} |\n`));
    md += `| **Total** | **${s.completed}** |\n\n`;
    md += `| # | Key | Summary | Priority | Assignee | Resolved | Resolution Time |\n|---|-----|---------|----------|----------|----------|-----------------|\n`;
    m.completed.forEach(
      (b, i) =>
        (md += `| ${i + 1} | ${b.key} | ${cell(b.summary)} | ${b.priority} | ${cell(b.assignee, 30)} | ${fmtDate(b.resolved, tz)} | ${b.resolutionDays === null ? 'Unknown' : `${b.resolutionDays}d`} |\n`)
    );
    md += `\n`;
  }

  if (m.unmapped.length) {
    md += `## Unmapped Status Bugs (${m.unmapped.length})\n\n`;
    md += `Not counted as remaining or completed until the status is mapped in project-context.md › Bug Status Mapping.\n\n`;
    md += bugTable(m.unmapped, tz, { withPriority: true });
  }
  md += `---\n\n`;

  if (m.release) {
    md += `## Release Status — ${m.release.name}\n\n`;
    if (!m.release.verified)
      md += `Release-specific counts could not be verified: ${m.release.reason}. All figures in this dashboard are project-wide.\n\n`;
    else {
      const t = m.release.totals;
      md += `Source: Jira \`${m.release.field}\` = "${m.release.name}".\n\n| Metric | Count |\n|--------|-------|\n`;
      md += `| Bugs on release | ${t.total} |\n| Resolved (Completed) | ${t.completed} |\n| Unresolved | ${t.remaining} |\n| — Ready for Testing | ${t.ready_for_testing} |\n| Highest/High unresolved | ${m.release.highPriorityOpen} |\n`;
      md += `| Blocker/Critical unresolved | ${m.release.criticalOpen === null ? 'Unavailable (no severity field configured)' : m.release.criticalOpen} |\n| Unmapped status | ${t.unmapped} |\n\n`;
      if (m.release.remainingBugs.length)
        md +=
          `### Unresolved on ${m.release.name}\n\n` +
          bugTable(m.release.remainingBugs, tz, { withPriority: true });
      const keys = new Set(m.release.keys);
      const list = (v) =>
        v === undefined ? 'Not retrieved' : v.length ? cell(v.join(', '), 40) : '—';
      md += `### All Bugs on ${m.release.name} (${keys.size})\n\n`;
      md += `| # | Key | Summary | Status | Priority | Severity | Resolution | Resolved | Labels | Components |\n|---|-----|---------|--------|----------|----------|------------|----------|--------|------------|\n`;
      m.bugs
        .filter((b) => keys.has(b.key))
        .forEach(
          (b, i) =>
            (md += `| ${i + 1} | ${b.key} | ${cell(b.summary)} | ${b.status} | ${b.fallbacks.includes('priority') ? 'None (shown as Medium)' : b.priority} | ${m.cfg.severityField ? b.severity || '—' : 'Not configured'} | ${b.resolution === undefined ? 'Not retrieved' : b.resolution || '—'} | ${fmtDate(b.resolved, tz)} | ${list(b.labels)} | ${list(b.components)} |\n`)
        );
      md += `\n`;
      if (m.release.multiReleaseKeys && m.release.multiReleaseKeys.length)
        md += `Bugs on this release that also carry another \`${m.release.field}\` value: ${m.release.multiReleaseKeys.join(', ')}\n\n`;
    }
    if (m.release.remainingWithoutVersion !== null)
      md += `Project-wide unresolved bugs with no \`${m.release.field}\`: ${m.release.remainingWithoutVersion}\n\n`;
    if (m.release.unassociatedKeys && m.release.unassociatedKeys.length)
      md += `Bugs with no \`${m.release.field}\` (release association unknown — not counted for ${m.release.name}): ${m.release.unassociatedKeys.length}\n\n`;
    md += `This section reports bug status only — it is not a release-readiness decision.\n\n---\n\n`;
  }

  // Aging & risk
  const r = m.risk;
  md += `## Aging & Release Risk\n\n`;
  md += `- **Oldest unresolved bug:** ${m.trends.oldest ? `${m.trends.oldest.key} — ${cell(m.trends.oldest.summary)} (${m.trends.oldest.age} days)` : 'None'}\n`;
  md += `- **Highest/High unresolved:** ${r.highPriorityOpen.length}${
    r.highPriorityOpen.length
      ? ` — ${r.highPriorityOpen
          .slice(0, 10)
          .map((b) => b.key)
          .join(', ')}${r.highPriorityOpen.length > 10 ? ', …' : ''}`
      : ''
  }\n`;
  md += `- **Blocker/Critical unresolved:** ${r.critical.available ? `${r.critical.bugs.length}${r.critical.bugs.length ? ` — ${r.critical.bugs.map((b) => b.key).join(', ')}` : ''} (severity field \`${r.critical.field}\`)` : 'Unavailable — no Bug Severity Field configured (Jira priority is not a severity)'}\n`;
  md += `- **Awaiting retest (Ready for Testing):** ${r.awaitingRetest.length}${r.awaitingRetest.length ? ` — ${r.awaitingRetest.map((b) => `${b.key} (${b.age ?? '?'}d)`).join(', ')}` : ''}\n`;
  md += `- **Currently reopened:** ${r.reopenedCurrent.available ? `${r.reopenedCurrent.bugs.length} in status "${r.reopenedCurrent.status}"` : 'Unavailable — no Bug Reopened Status configured'}\n`;
  md += `- **Ever reopened (status history):** ${r.reopenedHistory.available ? `${r.reopenedHistory.ever} bug(s); ${r.reopenedHistory.last7} reopened in the last 7 days${r.reopenedHistory.truncated ? ` (history truncated for ${r.reopenedHistory.truncated} bug(s) — may be undercounted)` : ''}` : 'Unavailable — status history (changelog) not retrieved'}\n`;
  if (r.sla.configured) {
    md += `- **Age SLA (configured):** ${Object.entries(r.sla.thresholds)
      .map(([p, d]) => `${p} ${d}d`)
      .join(
        ' · '
      )} — exceeded: ${r.sla.breached.length}${r.sla.breached.length ? ` (${r.sla.breached.map((b) => `${b.key} ${b.age}/${b.sla}d`).join(', ')})` : ''}; approaching (≥${Math.round(SLA_WARN_RATIO * 100)}%): ${r.sla.approaching.length}${r.sla.approaching.length ? ` (${r.sla.approaching.map((b) => `${b.key} ${b.age}/${b.sla}d`).join(', ')})` : ''}\n`;
  } else md += `- **Age SLA:** none configured — ages are reported without SLA judgement\n`;
  md += `\n| Age of unresolved bugs | Count |\n|------------------------|-------|\n`;
  m.buckets.forEach((b) => (md += `| ${b.label} | ${b.count} |\n`));
  const unknownAge = m.remaining.filter((b) => b.age === null).length;
  if (unknownAge) md += `| Unknown (no created date) | ${unknownAge} |\n`;
  md += `\n---\n\n`;

  md += `## Assignees (unresolved bugs)\n\n`;
  if (!m.assignees.length) md += `No unresolved bugs.\n\n`;
  else {
    md += `| Assignee | Unresolved | Highest/High | > ${AGING_DAYS} days | Awaiting retest |\n|----------|------------|--------------|-----------|-----------------|\n`;
    m.assignees.forEach(
      (a) =>
        (md += `| ${cell(a.name, 30)} | ${a.remaining} | ${a.highPriority} | ${a.aging} | ${a.awaitingRetest} |\n`)
    );
    md += `\nOwnership counts are workload indicators for review — not a measure of individual performance or responsibility.\n\n`;
  }
  md += `---\n\n`;

  const t = m.trends;
  const c = m.comparison;
  md += `## Trends & Insights\n\n`;
  md += `- **Bugs created this week:** ${t.created7} (event count, last 7 days)\n`;
  md += `- **Bugs resolved this week:** ${t.resolved7} (event count, last 7 days${t.resolved7NotDone ? `; ${t.resolved7NotDone} of them are no longer Completed` : ''})\n`;
  md += `- **Created − resolved (events):** ${signed(t.eventBalance)} — event balance, not a change in the unresolved count\n`;
  md += `- **Net change in unresolved bugs (7 days):** ${c.weekBaseline ? `${signed(c.weekBaseline.netChange)} (${c.weekBaseline.remaining} → ${s.remaining}, baseline snapshot ${fmtDateTime(new Date(c.weekBaseline.retrievedAt), tz)})` : 'Unavailable — no valid snapshot from 6–8 days ago'}\n`;
  md += `- **Oldest open bug:** ${t.oldest ? `${t.oldest.key} — ${cell(t.oldest.summary)} (${t.oldest.age} days)` : 'None'}\n`;
  md += `- **Top assignee (open bugs):** ${t.topAssignee ? `${t.topAssignee.name} (${t.topAssignee.remaining} bugs)` : 'N/A'}\n`;
  md += `- **Most affected priority:** ${t.mostAffected.name} (${t.mostAffected.count} remaining)\n\n`;
  md += `### Comparison with Previous Dashboard\n\n`;
  if (!c.available) md += `Unavailable — ${c.reason}.\n\n`;
  else {
    md += `Baseline: snapshot retrieved ${fmtDateTime(new Date(c.previous.retrievedAt), tz)}${c.skipped ? ` (${c.skipped} invalid/incomplete snapshot(s) ignored)` : ''}.\n\n`;
    md += `| Metric | Previous | Current | Change |\n|--------|----------|---------|--------|\n`;
    c.previous.deltas.forEach(
      (d) =>
        (md += `| ${METRIC_LABEL[d.metric]} | ${d.previous} | ${d.current} | ${signed(d.change)} |\n`)
    );
    md += `\n- Newly unresolved since previous: ${c.previous.newlyRemaining.length}${c.previous.newlyRemaining.length ? ` — ${c.previous.newlyRemaining.slice(0, 10).join(', ')}` : ''}\n`;
    md += `- No longer unresolved since previous: ${c.previous.noLongerRemaining.length}${c.previous.noLongerRemaining.length ? ` — ${c.previous.noLongerRemaining.slice(0, 10).join(', ')}` : ''}\n\n`;
  }
  md += `---\n\n## Recommendations\n\n`;
  md += m.recommendations.length
    ? m.recommendations.map((x) => `- ${x}`).join('\n') + '\n'
    : `- No action items derived from the current data.\n`;
  return md;
}

// ─── Release-notes block ──────────────────────────────────────

const START = '<!-- tracker:bug-status-summary:start -->';
const END = '<!-- tracker:bug-status-summary:end -->';

function renderReleaseSection(snap, { dashboardLink, eol = '\n' }) {
  const tz = validTz(snap.timezone) ? snap.timezone : 'UTC';
  const s = snap.summary;
  const rel = snap.release;
  const verified = rel && rel.verified;
  const L = [];
  L.push(START, '## Bug Status Summary', '');
  L.push(
    `_Generated by Tracker (jira-bug-tracker-agent) from Jira project \`${snap.projectKey}\` — data retrieved ${fmtDateTime(new Date(snap.retrievedAt), tz)}. This block is replaced on each run; edit outside the markers._`,
    ''
  );
  if (verified)
    L.push(
      `**Scope:** Release \`${rel.name}\` (Jira \`${rel.field}\`) — release-specific counts verified; project-wide counts shown for context.`
    );
  else if (rel)
    L.push(
      `**Scope:** Project-wide counts. Release-specific counts for \`${rel.name}\` could not be verified (${rel.reason}).`
    );
  else L.push(`**Scope:** Project-wide counts (no Jira release/fix version was supplied).`);
  L.push('');
  L.push(
    verified ? `| Metric | Project-wide | Release ${rel.name} |` : '| Metric | Project-wide |',
    verified ? '|--------|--------------|------|' : '|--------|--------------|'
  );
  const rows = [
    ['Total bugs', s.total, verified && rel.totals.total],
    ['Remaining (unresolved)', s.remaining, verified && rel.totals.remaining],
    ['In Progress', s.in_progress, verified && rel.totals.in_progress],
    ['Ready for Testing', s.ready_for_testing, verified && rel.totals.ready_for_testing],
    ['Completed / resolved', s.completed, verified && rel.totals.completed],
    ['Highest/High unresolved', s.highPriorityRemaining, verified && rel.highPriorityOpen],
    ['Unmapped status', s.unmapped, verified && rel.totals.unmapped],
  ];
  rows.forEach(([k, a, b]) => L.push(verified ? `| ${k} | ${a} | ${b} |` : `| ${k} | ${a} |`));
  L.push(
    '',
    '**Priority breakdown (project-wide):**',
    '',
    '| Priority | Total | Completed | Remaining | Unmapped status |',
    '|----------|-------|-----------|-----------|-----------------|'
  );
  snap.priorities.forEach((p) =>
    L.push(
      `| ${p.priority}${P_LABEL[p.priority] ? ` (${P_LABEL[p.priority]})` : ''} | ${p.total} | ${p.completed} | ${p.open + p.in_progress + p.ready_for_testing} | ${p.unmapped} |`
    )
  );
  L.push(
    '',
    `Jira project: \`${snap.projectKey}\` · Dashboard: [${dashboardLink}](${dashboardLink.replace(/ /g, '%20')})`
  );
  L.push('', 'Bug counts only — this summary is not a release-readiness decision.', END);
  return L.join(eol);
}

module.exports = {
  renderDashboard,
  renderReleaseSection,
  fmtDate,
  fmtDateTime,
  validTz,
  START,
  END,
};
