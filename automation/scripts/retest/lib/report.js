'use strict';
/**
 * report.js — Phase 6 reports. Markdown and XLSX are rendered from the SAME row model, so their
 * ticket-level results always agree. XLSX uses SheetJS when installed (automation/node_modules/xlsx),
 * else the openpyxl helper (write_xlsx.py); if neither is available the report says so — an XLSX
 * is reported as generated only after the file is verified on disk.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { reconcile, sweepStatus } = require('./model');
const { ticketJiraResult } = require('./plan');

function rows(state, plan) {
  return Object.values(state.tickets || {}).map((t) => {
    const r = t.retest || {};
    const reg = t.regression || {};
    const dep = t.deployment || {};
    return {
      Ticket: t.key,
      Summary: t.summary || '',
      Selection: t.excluded ? `Excluded${t.excludedReason ? ` — ${t.excludedReason}` : ''}` : 'Selected',
      'Deployment State': t.excluded ? '—' : dep.state || 'NOT CHECKED',
      'Deployment Evidence': (dep.evidence || []).map((e) => `${e.type}: ${e.detail}`).join('; ') || dep.reason || '',
      'Retest Outcome': t.excluded ? '—' : r.outcome || 'NOT TESTED',
      'Original Repro Steps': [].concat(t.original && t.original.reproSteps ? t.original.reproSteps : []).join(' | '),
      'Expected Result': (t.original && t.original.expected) || '',
      'Actual Result': r.actualResult || '',
      'Regression Checks Performed': (reg.checksPerformed || []).map((c) => `${c.area}: ${c.result}`).join('; '),
      'Checks Not Performed': (reg.checksNotPerformed || []).map((c) => `${c.area} (${c.reason})`).join('; '),
      'New Defects': (reg.newDefects || []).map((d) => d.title).join('; '),
      Evidence: (t.evidenceVerified || []).join('; '),
      'Missing Evidence': (t.evidenceMissing || []).join('; '),
      'Executed At': r.executedAt || '',
      'Skip / Block Reason':
        r.blockedReason || (dep.state && dep.state !== 'DEPLOYED' ? dep.reason || '' : '') || (state.halt && !r.executedAt ? `Sweep halted: ${state.halt.reason}` : ''),
      Limitations: [...(r.limitations || []), ...((t.original && t.original.gaps) || [])].join('; '),
      'Jira Actions': t.excluded ? '—' : ticketJiraResult(state, plan, t.key),
    };
  });
}

function jiraRows(state, plan) {
  if (!plan) return [];
  return plan.ops.map((o) => {
    const a = (state.approvals || {})[o.id];
    const l = (state.ledger || {})[o.id];
    return {
      Op: o.id,
      Ticket: o.ticket,
      Kind: o.kind + (o.to ? ` → ${o.to}` : ''),
      Approved: a ? (a.hash === o.hash ? 'yes' : 'stale — content changed') : 'no',
      Result: l ? l.status : a ? 'PENDING' : 'NOT EXECUTED',
      Verification: (l && l.verification) || '',
    };
  });
}

function actionItems(state, totals) {
  const items = [];
  const ts = Object.values(state.tickets || {}).filter((t) => !t.excluded);
  const keys = (pred) => ts.filter(pred).map((t) => t.key);
  const out = (t) => (t.retest || {}).outcome || 'NOT TESTED';
  const failed = keys((t) => ['FAIL', 'REGRESSION'].includes(out(t)));
  if (failed.length) items.push(`report-bugs (Bug Report Agent): document confirmed defects for ${failed.join(', ')}`);
  const passed = keys((t) => out(t) === 'PASS');
  if (passed.length) items.push(`write-automation-tests (Automation Agent): add regression coverage for verified fixes ${passed.join(', ')}`);
  const nd = keys((t) => (t.deployment || {}).state === 'NOT_DEPLOYED');
  if (nd.length) items.push(`Deploy the fix to QA, then re-mark Ready for Testing: ${nd.join(', ')}`);
  const unk = keys((t) => (t.deployment || {}).state === 'UNKNOWN');
  if (unk.length) items.push(`Provide QA deployment evidence (build info / deploy record) for: ${unk.join(', ')}`);
  const bl = keys((t) => out(t) === 'BLOCKED');
  if (bl.length) items.push(`Resolve environment/access/test-data blockers, then retest: ${bl.join(', ')}`);
  if (state.halt) items.push(`Fix the global blocker (${state.halt.reason}) and resume the sweep`);
  if (!totals.reconciled) items.push(`Fix report reconciliation problems: ${totals.problems.join('; ')}`);
  items.push('These are recommendations only — no workflow is launched and no further Jira change is made automatically.');
  return items;
}

function mdTable(objs, cols) {
  if (!objs.length) return '_none_';
  const esc = (v) => String(v === undefined ? '' : v).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
  return [`| ${cols.join(' | ')} |`, `|${cols.map(() => '---').join('|')}|`, ...objs.map((o) => `| ${cols.map((c) => esc(o[c])).join(' | ')} |`)].join('\n');
}

function renderMarkdown(state, plan, extra = {}) {
  const totals = reconcile(state);
  const status = sweepStatus(state, totals);
  const R = rows(state, plan);
  const J = jiraRows(state, plan);
  const o = totals.outcomes;
  const d = totals.deployment;
  const lines = [
    '# QA Retest Sweep Report',
    '',
    `**Run ID:** ${state.runId}`,
    `**Date:** ${extra.now || new Date().toISOString()}`,
    `**QA Environment:** ${(state.config && state.config.qaUrl) || 'unknown'}`,
    `**Jira Project:** ${(state.config && state.config.projectKey) || 'unknown'}`,
    `**Sweep Status:** ${status}${state.halt ? ` — halted: ${state.halt.reason}${state.halt.detail ? ` (${state.halt.detail})` : ''}` : ''}`,
    `**Totals reconciled:** ${totals.reconciled ? 'yes' : `NO — ${totals.problems.join('; ')}`}`,
    '',
    '## Configuration (secrets excluded)',
    '',
    mdTable(Object.entries(state.configSummary || {}).map(([k, v]) => ({ Setting: k, Value: v })), ['Setting', 'Value']),
    '',
    '## Summary',
    '',
    '| Metric | Count |',
    '|---|---|',
    `| Tickets fetched | ${totals.total} |`,
    `| Excluded by user | ${totals.excluded} |`,
    `| Selected | ${totals.selected} |`,
    `| PASS | ${o.PASS} |`,
    `| FAIL | ${o.FAIL} |`,
    `| REGRESSION | ${o.REGRESSION} |`,
    `| BLOCKED | ${o.BLOCKED} |`,
    `| NOT TESTED | ${o['NOT TESTED']} |`,
    '',
    '| Deployment state (selected tickets) | Count |',
    '|---|---|',
    `| DEPLOYED | ${d.DEPLOYED} |`,
    `| NOT_DEPLOYED | ${d.NOT_DEPLOYED} |`,
    `| UNKNOWN | ${d.UNKNOWN} |`,
    `| NOT CHECKED | ${d['NOT CHECKED']} |`,
    '',
    'Retest outcomes and deployment states are counted separately. BLOCKED, NOT TESTED, NOT_DEPLOYED and UNKNOWN are never counted as PASS. Regression checks are targeted, not full regression.',
    '',
    '## Ticket Details',
    '',
    mdTable(R, ['Ticket', 'Summary', 'Selection', 'Deployment State', 'Retest Outcome', 'Expected Result', 'Actual Result', 'Jira Actions']),
    '',
  ];
  for (const r of R.filter((x) => x.Selection === 'Selected')) {
    lines.push(`### ${r.Ticket} — ${r['Retest Outcome']}`, '');
    for (const k of ['Deployment State', 'Deployment Evidence', 'Original Repro Steps', 'Expected Result', 'Actual Result', 'Regression Checks Performed', 'Checks Not Performed', 'New Defects', 'Evidence', 'Missing Evidence', 'Executed At', 'Skip / Block Reason', 'Limitations', 'Jira Actions'])
      if (r[k]) lines.push(`- **${k}:** ${r[k]}`);
    lines.push('');
  }
  lines.push('## Jira Operations (proposed → approved → verified)', '', mdTable(J, ['Op', 'Ticket', 'Kind', 'Approved', 'Result', 'Verification']), '');
  if (state.notifications && state.notifications.length)
    lines.push('## Notifications', '', mdTable(state.notifications.map((n) => ({ Kind: n.kind, Result: n.result, At: n.at })), ['Kind', 'Result', 'At']), '');
  lines.push('## Recommended Follow-up', '', ...actionItems(state, totals).map((a) => `- ${a}`), '');
  return { markdown: lines.join('\n'), rows: R, jira: J, totals, status, actions: actionItems(state, totals) };
}

function summaryRows(totals, status) {
  const o = totals.outcomes;
  const d = totals.deployment;
  return [
    ['Sweep Status', status],
    ['Totals reconciled', totals.reconciled ? 'yes' : 'NO'],
    ['Tickets fetched', totals.total],
    ['Excluded', totals.excluded],
    ['Selected', totals.selected],
    ['PASS', o.PASS],
    ['FAIL', o.FAIL],
    ['REGRESSION', o.REGRESSION],
    ['BLOCKED', o.BLOCKED],
    ['NOT TESTED', o['NOT TESTED']],
    ['DEPLOYED', d.DEPLOYED],
    ['NOT_DEPLOYED', d.NOT_DEPLOYED],
    ['UNKNOWN deployment', d.UNKNOWN],
    ['NOT CHECKED deployment', d['NOT CHECKED']],
  ].map(([Metric, Count]) => ({ Metric, Count }));
}

function sheetsFor(result) {
  return {
    Summary: summaryRows(result.totals, result.status),
    'Ticket Details': result.rows,
    'Jira Actions': result.jira,
    'Action Items': result.actions.map((a) => ({ 'Action Item': a })),
  };
}

function writeXlsx(file, sheets, opts = {}) {
  const autoDir = opts.automationDir;
  // 1) SheetJS, if the project has it installed.
  if (!opts.skipSheetJs) {
    try {
      const XLSX = require(require.resolve('xlsx', { paths: [autoDir, process.cwd()] }));
      const wb = XLSX.utils.book_new();
      for (const [name, data] of Object.entries(sheets))
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data.length ? data : [{ Note: 'none' }]), name);
      XLSX.writeFile(wb, file);
      if (fs.existsSync(file) && fs.statSync(file).size > 0) return { generated: true, path: file, via: 'SheetJS' };
    } catch {
      /* fall through to openpyxl */
    }
  }
  // 2) openpyxl helper.
  const tmp = `${file}.json`;
  fs.writeFileSync(tmp, JSON.stringify(sheets));
  const py = opts.python || (process.platform === 'win32' ? 'python' : 'python3');
  const run = spawnSync(py, ['-I', path.join(__dirname, 'write_xlsx.py'), tmp, file], { encoding: 'utf8' });
  fs.rmSync(tmp, { force: true });
  if (run.status === 0 && fs.existsSync(file) && fs.statSync(file).size > 0) return { generated: true, path: file, via: 'openpyxl' };
  return {
    generated: false,
    path: null,
    reason: run.error ? `${py} not available` : (run.stderr || run.stdout || 'xlsx writer failed').trim().split('\n').pop(),
  };
}

function writeReports(state, plan, outDir, opts = {}) {
  const now = opts.now || new Date().toISOString();
  const date = now.slice(0, 10);
  fs.mkdirSync(outDir, { recursive: true });
  const result = renderMarkdown(state, plan, { now });
  // Keep the documented names; only suffix when a different run already owns today's file.
  let base = `retest-report-${date}`;
  let xbase = `RetestReport-${date}`;
  const existing = path.join(outDir, `${base}.md`);
  if (fs.existsSync(existing) && !fs.readFileSync(existing, 'utf8').includes(`**Run ID:** ${state.runId}`)) {
    base += `-${state.runId}`;
    xbase += `-${state.runId}`;
  }
  const mdPath = path.join(outDir, `${base}.md`);
  const xlsxPath = path.join(outDir, `${xbase}.xlsx`);
  const xlsx = writeXlsx(xlsxPath, sheetsFor(result), opts);
  const note = xlsx.generated
    ? `\n_Excel report: ${path.basename(xlsx.path)} (generated via ${xlsx.via}, verified on disk)._\n`
    : `\n_Excel report NOT generated: ${xlsx.reason}. The Markdown report is the complete record._\n`;
  fs.writeFileSync(mdPath, result.markdown + note);
  return { markdown: mdPath, xlsx, totals: result.totals, status: result.status, actions: result.actions };
}

module.exports = { rows, jiraRows, renderMarkdown, sheetsFor, writeXlsx, writeReports, actionItems };
