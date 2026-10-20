'use strict';
// Shared output contract for all six modes. Mode-specific generation stays in the agent; the final
// handoff + coverage report are built here from REAL artifacts only: the validation gate, the CHECKPOINT 0
// baseline, the spec files on disk, the check (syntax/discovery) result and the run ledger. Nothing is
// counted as validated unless it compiled AND Playwright discovered it, and nothing as passed unless a
// recorded attempt passed.
const fs = require('fs');
const path = require('path');
const { summarize } = require('./execution');

const SCHEMA = 'automator-handoff/1';
const SUB_MODES = ['E-Live', 'E-Observe', 'E-Record', 'E-Debug'];
// Mode-specific details the agent passes via --extra (paths are repo-relative and must exist).
const MODE_REQUIREMENTS = {
  A: { paths: ['explorationReport', 'reviewedTestCases'] },
  B: { lists: ['sourceRefs'] },
  C: { paths: ['workflowIndex'] },
  D: { paths: ['recording'] },
  E: { subMode: true },
  F: { paths: ['recording', 'timeline'] },
};
const posix = (p) => String(p).replace(/\\/g, '/');

// Map gate items to tests. Test-case modes match by cited ID; Mode C also by workflow name in the describe/test title.
function mapItems(gate, tests) {
  return gate.items.map((it) => {
    const hits = tests.filter(
      (t) =>
        t.ids.includes(it.id) ||
        (it.kind === 'workflow' &&
          t.titlePath.some((s) => s.toLowerCase().includes(it.title.toLowerCase())))
    );
    return { item: it, tests: hits };
  });
}

function buildHandoff({
  gate,
  gatePath,
  baselineDiff,
  parsedSpecs,
  check,
  ledger,
  extra = {},
  module: mod,
  root,
}) {
  const mode = gate.mode;
  const changed = new Set(
    [
      ...(baselineDiff ? baselineDiff.created : []),
      ...(baselineDiff ? baselineDiff.modified : []),
    ].map((f) => 'automation/' + f)
  );
  // In scope: specs created/modified since CHECKPOINT 0, plus any spec citing a gate ID (re-used coverage).
  // Mode C only looks at the serial workflow specs (tests/e2e/workflows/).
  const gateIds = new Set(gate.items.map((i) => i.id));
  const cites = (p) => p.tests.some((t) => t.ids.some((id) => gateIds.has(id)));
  const inScope = parsedSpecs.filter((p) =>
    mode === 'C'
      ? /\/tests\/e2e\/workflows\//.test(p.file) &&
        (changed.has(p.file) || mapItems(gate, p.tests).some((m) => m.tests.length))
      : changed.has(p.file) || cites(p)
  );
  const scopeTests = inScope.flatMap((p) => p.tests);

  const validFiles = new Set();
  const discovered = (check && check.discovery && check.discovery.perFile) || {};
  if (check)
    for (const p of inScope)
      if (!check.syntax.failed.some((f) => f.file === p.file) && (discovered[p.file] || 0) > 0)
        validFiles.add(p.file);

  const results = ledger ? summarize(ledger) : [];
  const scopeKeys = new Set(scopeTests.map((t) => `${t.file}::${t.titlePath.join(' > ')}`));
  const runResults = results.filter((r) => scopeKeys.has(r.key));

  const partialIds = new Set(extra.partial || []);
  const items = mapItems(gate, scopeTests).map(({ item, tests }) => {
    let status;
    let reason = null;
    if (item.status === 'blocked') {
      status = 'not-automated';
      reason = 'validation gate: ' + item.errors.join('; ');
    } else if (item.status === 'not-automatable') {
      status = 'not-automated';
      reason = 'source marks it manual / not automatable';
    } else if (!tests.length) {
      status = 'not-automated';
      reason = (extra.reasons && extra.reasons[item.id]) || 'no generated test cites this ID';
    } else if (item.automatable === 'partial' || partialIds.has(item.id)) {
      status = 'partial';
      reason =
        (extra.reasons && extra.reasons[item.id]) ||
        'source marks it partially automatable — manual checks remain';
    } else status = 'automated';
    return {
      id: item.id,
      kind: item.kind,
      title: item.title,
      parents: item.parents || [],
      status,
      specs: [...new Set(tests.map((t) => t.file))],
      tests: tests.map((t) => t.titlePath.join(' > ')),
      reason,
    };
  });

  const executed = runResults.filter((r) => r.verdict !== 'skipped');
  const coverage = computeCoverage({ gate, items, scopeTests, validFiles, runResults });
  const defects = runResults
    .filter((r) => r.classification === 'APPLICATION_DEFECT' && r.confirmed)
    .map((r) => ({
      test: r.key,
      project: r.project,
      file: r.file,
      line: r.line,
      signature: r.signature,
      evidence: r.evidence,
      sourceIds: (
        scopeTests.find((t) => `${t.file}::${t.titlePath.join(' > ')}` === r.key) || { ids: [] }
      ).ids,
    }));
  const nextAction =
    extra.nextAction || recommendNext({ gate, coverage, defects, runResults, check, ledger });

  return {
    schema: SCHEMA,
    agent: 'automation-agent',
    mode,
    subMode: extra.subMode || null,
    module: mod,
    timestamp: new Date().toISOString(),
    sources: { ...gate.sources, gate: gatePath ? posix(gatePath) : null },
    files: {
      created: (baselineDiff ? baselineDiff.created : []).map((f) => 'automation/' + f),
      modified: (baselineDiff ? baselineDiff.modified : []).map((f) => 'automation/' + f),
      reused: extra.reused || [],
    },
    specs: inScope.map((p) => ({
      path: p.file,
      tests: p.tests.length,
      validated: validFiles.has(p.file),
    })),
    items,
    validation: check
      ? {
          performed: true,
          syntax: {
            ok: !check.syntax.failed.length,
            checked: check.syntax.checked.length,
            failed: check.syntax.failed,
          },
          discovery: check.discovery,
          lint: check.lint,
          conventions: check.conventions || [],
        }
      : { performed: false, reason: 'check was not run' },
    execution:
      ledger && ledger.attempts.length
        ? {
            performed: true,
            runId: extra.runId || null,
            attempts: ledger.attempts.length,
            results: executed.map((r) => ({
              test: r.key,
              project: r.project,
              verdict: r.verdict,
              classification: r.classification,
              confirmed: r.confirmed,
              attempts: r.attempts,
              evidence: r.evidence,
              needs: r.needs,
            })),
          }
        : {
            performed: false,
            reason:
              extra.executionReason ||
              'not executed — live run not authorised or no environment available',
          },
    coverage,
    defects,
    skipped: items
      .filter((i) => i.status === 'not-automated')
      .map((i) => ({ id: i.id, reason: i.reason })),
    limitations: extra.limitations || [],
    modeDetails: extra.modeDetails || {},
    nextAction,
  };
}

function computeCoverage({ gate, items, scopeTests, validFiles, runResults }) {
  const count = (s) => items.filter((i) => i.status === s).length;
  // Scenario roll-up: TS parents for test-case modes; the workflows themselves for Mode C.
  const groups = new Map();
  for (const i of items)
    for (const p of i.kind === 'workflow'
      ? [i.id]
      : i.parents.length
        ? i.parents
        : [`(story) ${i.id}`]) {
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(i.status);
    }
  const scen = { received: groups.size, automated: 0, partial: 0, notAutomated: 0 };
  for (const st of groups.values()) {
    if (st.every((s) => s === 'automated')) scen.automated++;
    else if (st.some((s) => s !== 'not-automated')) scen.partial++;
    else scen.notAutomated++;
  }
  const v = (verdict) => runResults.filter((r) => r.verdict === verdict).length;
  const generated = scopeTests.length;
  const validated = scopeTests.filter((t) => validFiles.has(t.file)).length;
  // Executed counts distinct tests (any project) with a non-skipped final verdict.
  const byTest = new Map();
  for (const r of runResults) {
    const prev = byTest.get(r.key);
    const rank = { failed: 4, blocked: 3, flaky: 2, passed: 1, skipped: 0 };
    if (!prev || rank[r.verdict] > rank[prev]) byTest.set(r.key, r.verdict);
  }
  const tv = [...byTest.values()];
  const tests = {
    generated,
    validated,
    executed: tv.filter((x) => x !== 'skipped').length,
    passed: tv.filter((x) => x === 'passed').length,
    failed: tv.filter((x) => x === 'failed').length,
    blocked: tv.filter((x) => x === 'blocked').length,
    flaky: tv.filter((x) => x === 'flaky').length,
    skipped: tv.filter((x) => x === 'skipped').length,
  };
  tests.notExecuted = Math.max(0, validated - tests.executed - tests.skipped);
  const runs = {
    results: runResults.length,
    passed: v('passed'),
    failed: v('failed'),
    blocked: v('blocked'),
    flaky: v('flaky'),
    skipped: v('skipped'),
  };
  return {
    items: {
      received: items.length,
      automated: count('automated'),
      partial: count('partial'),
      notAutomated: count('not-automated'),
    },
    scenarios: scen,
    tests,
    perProject: runs,
    gateVerdict: gate.verdict,
  };
}

function reconcile(cov) {
  const e = [];
  const i = cov.items;
  const s = cov.scenarios;
  const t = cov.tests;
  if (i.automated + i.partial + i.notAutomated !== i.received)
    e.push(`items: ${i.automated}+${i.partial}+${i.notAutomated} != received ${i.received}`);
  if (s.automated + s.partial + s.notAutomated !== s.received)
    e.push(`scenarios: ${s.automated}+${s.partial}+${s.notAutomated} != received ${s.received}`);
  if (t.validated > t.generated) e.push(`validated ${t.validated} > generated ${t.generated}`);
  if (t.executed + t.skipped > t.validated)
    e.push(
      `executed ${t.executed} + skipped ${t.skipped} > validated ${t.validated} (ran tests that were not validated)`
    );
  if (t.passed + t.failed + t.blocked + t.flaky !== t.executed)
    e.push(`passed+failed+blocked+flaky != executed ${t.executed}`);
  return e;
}

function recommendNext({ gate, coverage, defects, runResults, check }) {
  if (gate.verdict === 'BLOCKED')
    return 'Resolve the validation-gate issues with the producing agent (/test-case-agent or /workflow-agent), then rerun the gate';
  if (check && (check.syntax.failed.length || (check.discovery.missing || []).length))
    return 'Fix the syntax/discovery failures and rerun check before any execution';
  if (defects.length)
    return `Review ${defects.length} confirmed application defect(s), then run /bug-report-agent on this handoff — filing in Jira needs explicit user approval`;
  if (runResults.some((r) => r.verdict === 'blocked'))
    return 'Environment/auth or test-data blocked execution — fix it with the user, then rerun the affected tests with --repair';
  if (runResults.some((r) => r.verdict === 'failed' || r.verdict === 'flaky'))
    return 'Repair the automation failures (captureDOM / Mode E-Debug) and rerun the affected tests within the retry cap';
  if (!runResults.length)
    return 'Ask the user to approve a targeted run (automator.js run --approved), then build regression suites';
  if (coverage.items.notAutomated)
    return 'Close the remaining coverage gaps, then build regression suites ([RS])';
  return 'Build regression suites ([RS]) and hand execution evidence to /execution-report-agent if a report is needed';
}

function validateHandoff(h, repoRoot) {
  const errors = [];
  const exists = (p) => p && fs.existsSync(path.resolve(repoRoot, p));
  for (const k of [
    'schema',
    'agent',
    'mode',
    'module',
    'timestamp',
    'items',
    'files',
    'validation',
    'execution',
    'coverage',
    'skipped',
    'limitations',
    'nextAction',
  ])
    if (h[k] === undefined || h[k] === null || h[k] === '') errors.push(`missing field: ${k}`);
  if (h.schema && h.schema !== SCHEMA) errors.push(`schema must be ${SCHEMA}`);
  if (h.mode && !MODE_REQUIREMENTS[h.mode]) errors.push(`unknown mode ${h.mode}`);
  const req = MODE_REQUIREMENTS[h.mode] || {};
  const md = h.modeDetails || {};
  for (const k of req.paths || []) {
    if (!md[k]) errors.push(`Mode ${h.mode} handoff needs modeDetails.${k}`);
    else if (!exists(md[k])) errors.push(`modeDetails.${k} does not exist: ${md[k]}`);
  }
  for (const k of req.lists || [])
    if (!Array.isArray(md[k]) || !md[k].length)
      errors.push(`Mode ${h.mode} handoff needs modeDetails.${k} (non-empty list)`);
  if (req.subMode && !SUB_MODES.includes(h.subMode))
    errors.push(`Mode E handoff needs subMode (${SUB_MODES.join(' | ')})`);
  if (h.mode === 'E' && h.subMode === 'E-Record' && !md.recording)
    errors.push('E-Record needs modeDetails.recording');
  if (h.mode === 'C')
    for (const s of h.specs || [])
      if (
        !/\/tests\/e2e\/workflows\/[^/]+\.serial\.spec\.js$/.test(s.path) &&
        h.files.created.includes(s.path)
      )
        errors.push(`Mode C spec must be tests/e2e/workflows/<flow>.serial.spec.js: ${s.path}`);
  for (const s of h.specs || [])
    if (!exists(s.path)) errors.push(`spec path does not exist: ${s.path}`);
  for (const i of h.items || []) {
    if (i.status !== 'not-automated' && !(i.specs || []).length)
      errors.push(`${i.id} is ${i.status} but cites no spec`);
    if (i.status === 'not-automated' && !i.reason)
      errors.push(`${i.id} not automated without a reason`);
  }
  if (
    h.execution &&
    !h.execution.performed &&
    (h.coverage.tests.executed || h.coverage.tests.passed)
  )
    errors.push('execution not performed but coverage reports executed/passed tests');
  for (const d of h.defects || []) {
    if (!d.evidence || !d.evidence.length) errors.push(`defect ${d.test} has no evidence`);
    for (const e of d.evidence || [])
      if (!fs.existsSync(path.resolve(repoRoot, 'automation', e)) && !exists(e))
        errors.push(`defect evidence missing: ${e}`);
  }
  if (h.coverage)
    errors.push(...reconcile(h.coverage).map((x) => 'coverage does not reconcile: ' + x));
  return errors;
}

function renderCoverage(h) {
  const c = h.coverage;
  const out = [
    `# Automation Coverage Report — ${h.module} (Mode ${h.mode}${h.subMode ? ' / ' + h.subMode : ''})`,
    '',
    `Generated: ${h.timestamp} · Validation gate: ${c.gateVerdict} · Execution: ${h.execution.performed ? `performed (${h.execution.attempts} attempt(s))` : 'NOT performed — ' + h.execution.reason}`,
    '',
    '## Totals',
    '',
    '| Level | Received | Automated | Partial | Not automated |',
    '|---|---|---|---|---|',
    `| ${h.mode === 'C' ? 'Workflows' : 'Test cases'} | ${c.items.received} | ${c.items.automated} | ${c.items.partial} | ${c.items.notAutomated} |`,
    `| Scenarios | ${c.scenarios.received} | ${c.scenarios.automated} | ${c.scenarios.partial} | ${c.scenarios.notAutomated} |`,
    '',
    '| Tests generated | Validated (compiled + discovered) | Executed | Passed | Failed | Blocked | Flaky / inconclusive | Skipped | Not executed |',
    '|---|---|---|---|---|---|---|---|---|',
    `| ${c.tests.generated} | ${c.tests.validated} | ${c.tests.executed} | ${c.tests.passed} | ${c.tests.failed} | ${c.tests.blocked} | ${c.tests.flaky} | ${c.tests.skipped} | ${c.tests.notExecuted} |`,
    '',
    '> Generated coverage = tests written and validated. Executed coverage = tests with a recorded result. A generated or compiled test is never counted as passed.',
    '',
    '## Traceability',
    '',
    '| Source ID | Parents | Status | Spec(s) | Reason / gap |',
    '|---|---|---|---|---|',
    ...h.items.map(
      (i) =>
        `| ${i.id} | ${i.parents.join(', ') || '—'} | ${i.status} | ${i.specs.join('<br>') || '—'} | ${i.reason || ''} |`
    ),
    '',
  ];
  if (h.execution.performed && h.execution.results.length) {
    out.push(
      '## Execution results',
      '',
      '| Test | Project | Verdict | Classification | Attempts | Evidence | Next |',
      '|---|---|---|---|---|---|---|'
    );
    for (const r of h.execution.results)
      out.push(
        `| ${r.test} | ${r.project} | ${r.verdict} | ${r.classification || '—'}${r.confirmed ? ' (confirmed)' : ''} | ${r.attempts} | ${r.evidence.join('<br>') || '—'} | ${r.needs || ''} |`
      );
    out.push('');
  }
  if (h.limitations.length)
    out.push('## Known limitations', '', ...h.limitations.map((l) => `- ${l}`), '');
  out.push('## Next recommended action', '', h.nextAction, '');
  return out.join('\n');
}

module.exports = {
  SCHEMA,
  SUB_MODES,
  MODE_REQUIREMENTS,
  buildHandoff,
  computeCoverage,
  reconcile,
  validateHandoff,
  renderCoverage,
};
