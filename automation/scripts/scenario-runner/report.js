// Build report.md (and optionally a failed-scenarios.md skeleton) from a run folder's data files.
//
//   node report.js <run-folder>             report.md from scenarios.json + results.json (+ step-updates.json)
//   node report.js <run-folder> --failed    also write failed-scenarios.md if it does not exist yet
//                                           (only confirmed APPLICATION_FAILURE rows; Jira column left for the lookup)
//
// Every count is derived from the data and reconciled; a count that does not add up exits 1.
const fs = require('fs');
const path = require('path');
const results = require('./results');
const steps = require('./steps');
const { STATUSES, CATEGORIES } = require('./diagnosis');

const REPO = path.resolve(__dirname, '../../..');
const C = CATEGORIES;
const rel = (p) => path.relative(REPO, p).replace(/\\/g, '/');
const cell = (s) =>
  String(s ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\n+/g, '<br>');
const count = (list, fn) => list.filter(fn).length;

function build(dir) {
  dir = path.resolve(dir);
  const sc = JSON.parse(fs.readFileSync(path.join(dir, 'scenarios.json'), 'utf8'));
  const data = results.readFile(path.join(dir, 'results.json'));
  const ups = steps.read(dir).updates;
  const byId = new Map(data.results.map((r) => [String(r.id), r]));
  const all = sc.scenarios.map((s) => ({ s, r: byId.get(String(s.id)) }));
  const done = all
    .filter((x) => results.isComplete(x.r))
    .map((x) => ({ ...x.r, title: x.r.description || x.s.description }));
  const problems = [];

  // ---- execution counts ----
  const byStatus = Object.fromEntries(
    STATUSES.map((st) => [st, count(done, (r) => r.status === st)])
  );
  const notRun = all.length - done.length;
  const known = new Set(sc.scenarios.map((s) => String(s.id)));
  const orphans = data.results.filter((r) => !known.has(String(r.id))).map((r) => r.id);
  if (orphans.length)
    problems.push(`results.json has scenarios not in scenarios.json: ${orphans.join(', ')}`);
  if (Object.values(byStatus).reduce((a, b) => a + b, 0) + notRun !== all.length)
    problems.push('status counts do not add up to the scenario total');
  const byDiag = {};
  for (const r of done) if (r.diagnosis) byDiag[r.diagnosis] = (byDiag[r.diagnosis] || 0) + 1;
  const flaky = done.filter((r) => r.diagnosis === C.FLAKY_PASSED_ON_RETRY);
  const retried = done.filter((r) => (r.attempts || []).length > 1);
  const untestedPts = done.flatMap((r) => (r.untested || []).map((u) => ({ id: r.id, u })));
  const needsReview = done.filter((r) => r.needsReview);
  const missingEvidence = done.flatMap((r) =>
    (r.evidence || [])
      .filter((e) => !fs.existsSync(path.resolve(REPO, e)))
      .map((e) => `${r.id}: ${e}`)
  );
  if (missingEvidence.length)
    problems.push(`evidence files missing: ${missingEvidence.join(', ')}`);
  const fails = done.filter((r) => r.status === 'Fail');
  if (fails.some((r) => r.diagnosis !== C.APPLICATION_FAILURE))
    problems.push('a Fail row is not diagnosed APPLICATION_FAILURE');

  // ---- step maintenance counts (separate dimension) ----
  const byMaint = Object.fromEntries(
    steps.MAINTENANCE.map((m) => [m, count(ups, (u) => u.maintenance === m)])
  );
  if (Object.values(byMaint).reduce((a, b) => a + b, 0) !== ups.length)
    problems.push('step-maintenance counts do not add up');
  const unchecked = done.length - ups.length;

  const L = [];
  L.push(`# Scenario Run Report — ${sc.tab}`, '');
  L.push(`- **Source:** ${sc.sheet} → tab "${sc.tab}"`);
  L.push(`- **Generated:** ${new Date().toISOString()}`);
  if (sc.scope) {
    // Scoped (regression) run — a subset of the tab, never presented as a full run.
    L.push(
      `- **Scope:** ${sc.scope.impactId ? `regression for ${sc.scope.impactId}` : 'selected scenario IDs'} — ` +
        `${sc.scope.matched.length} of ${sc.scope.requested.length} requested scenario(s) in this tab` +
        (sc.scope.missing.length
          ? `; NOT in this tab (not run): ${sc.scope.missing.join(', ')}`
          : '')
    );
    if (sc.scope.missing.length)
      problems.push(`scoped scenario(s) missing from the tab: ${sc.scope.missing.join(', ')}`);
  }
  L.push(
    `- **Scenarios:** ${all.length} · executed ${done.length} · not run / incomplete ${notRun}`,
    ''
  );

  L.push('## 1. Execution outcomes', '', '| Status | Count |', '|---|---|');
  for (const st of STATUSES) L.push(`| ${st} | ${byStatus[st]} |`);
  L.push(`| Not run / incomplete | ${notRun} |`, `| **Total** | **${all.length}** |`, '');

  L.push('## 2. Diagnostics', '', '| Measure | Count |', '|---|---|');
  L.push(
    `| Confirmed application failures (product defects) | ${count(fails, (r) => r.review || r.confirmation !== 'single-observation')} |`
  );
  L.push(
    `| Application failures seen once (awaiting review) | ${count(fails, (r) => !r.review && r.confirmation === 'single-observation')} |`
  );
  L.push(`| Flaky — passed on retry | ${flaky.length} |`);
  L.push(`| Scenarios retried | ${retried.length} |`);
  L.push(
    `| Partial / inconclusive (required point untested) | ${byDiag[C.PARTIAL_EXECUTION] || 0} |`
  );
  L.push(`| Page not ready | ${byDiag[C.PAGE_NOT_READY] || 0} |`);
  L.push(`| Navigation failures | ${byDiag[C.NAVIGATION_FAILURE] || 0} |`);
  L.push(`| Session / auth blockers | ${byDiag[C.SESSION_OR_AUTH_FAILURE] || 0} |`);
  L.push(`| Environment blockers | ${byDiag[C.ENVIRONMENT_FAILURE] || 0} |`);
  L.push(`| Test-data / prerequisite blockers | ${byDiag[C.TEST_DATA_FAILURE] || 0} |`);
  L.push(`| Locator / automation problems | ${byDiag[C.LOCATOR_OR_AUTOMATION_FAILURE] || 0} |`);
  L.push(`| Unresolved | ${byDiag[C.UNRESOLVED] || 0} |`);
  L.push(`| Invalid scenarios | ${byDiag[C.SCENARIO_INVALID] || 0} |`);
  L.push(`| Verdicts awaiting evidence review | ${needsReview.length} |`);
  L.push(`| Untested verification points | ${untestedPts.length} |`, '');
  L.push(
    'Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.',
    ''
  );

  L.push(
    '## 3. All scenarios',
    '',
    '| ID | Scenario | Status | Diagnosis | Attempts | Note |',
    '|---|---|---|---|---|---|'
  );
  for (const { s, r } of all) {
    if (!results.isComplete(r)) {
      L.push(
        `| ${cell(s.id)} | ${cell(s.description)} | Not run | | | ${r ? 'started, not completed — re-run on resume' : ''} |`
      );
      continue;
    }
    const note =
      r.status === 'Pass'
        ? (r.untested || []).map((u) => `untested: ${u}`).join('; ')
        : (r.comment || '').split('\n')[0];
    L.push(
      `| ${cell(r.id)} | ${cell(r.description || s.description)} | ${r.status} | ${r.diagnosis || ''}${r.review ? ' (reviewed)' : ''} | ${(r.attempts || []).length || 1} | ${cell(note)} |`
    );
  }
  L.push('');

  if (flaky.length) {
    L.push(
      '## 4. Flaky scenarios (failed first, passed on a controlled retry)',
      '',
      '| ID | First attempt | Recovery | Evidence of first attempt |',
      '|---|---|---|---|'
    );
    for (const r of flaky) {
      const a1 = r.attempts[0];
      L.push(
        `| ${cell(r.id)} | ${a1.category}: ${cell(r.initialFailure?.reason)} | ${cell(a1.recovery?.action)} | ${cell((a1.evidence || []).join(', '))} |`
      );
    }
    L.push('');
  }
  if (untestedPts.length) {
    L.push('## 5. Untested verification points', '');
    for (const x of untestedPts) L.push(`- ${x.id}: ${x.u}`);
    L.push('');
  }
  if (needsReview.length) {
    L.push('## 6. Verdicts awaiting evidence review', '');
    for (const r of needsReview)
      L.push(
        `- ${r.id} (${r.diagnosis}): ${(r.comment || '').split('\n')[0]} — ${(r.evidence || []).join(', ')}`
      );
    L.push('');
  }

  L.push('## 7. Scenario-step maintenance', '');
  L.push(
    'Separate from execution: a scenario can pass with outdated steps, or fail on a real defect with correct steps.',
    ''
  );
  L.push('| Maintenance status | Count |', '|---|---|');
  for (const m of steps.MAINTENANCE) L.push(`| ${m} | ${byMaint[m]} |`);
  L.push(`| Not checked | ${Math.max(0, unchecked)} |`, '');
  const material = ups.filter((u) => u.maintenance !== 'No change needed');
  for (const u of material) {
    L.push(`### ${u.id} — ${u.title}`, '');
    L.push(`- **Maintenance:** ${u.maintenance}${u.blockedReason ? ` — ${u.blockedReason}` : ''}`);
    L.push(
      `- **Execution:** ${u.executionStatus || 'n/a'}${u.executionDiagnosis ? ` (${u.executionDiagnosis})` : ''}`
    );
    L.push(
      `- **Approval:** ${u.approval?.status || 'n/a'}${u.approval?.at ? ` at ${u.approval.at}` : ''}${u.approval?.note ? ` — "${u.approval.note}"` : ''}`
    );
    L.push(
      `- **Sheet updated:** ${u.sheetWrite?.status === 'written' ? `yes, row ${u.sheetWrite.row}, verified by read-back` : `no (${u.sheetWrite?.status || 'not-started'}${u.sheetWrite?.reason ? `: ${u.sheetWrite.reason}` : ''})`}`
    );
    L.push(
      `- **Expected result still valid:** ${u.expectedStillValid === false ? 'NO — needs the scenario author' : u.expectedStillValid ? 'yes' : 'n/a'}`
    );
    if (u.preconditionsAffected) L.push(`- **Preconditions affected:** ${u.preconditionsAffected}`);
    if ((u.questions || []).length) L.push(`- **Open questions:** ${u.questions.join('; ')}`);
    L.push('', '**Original steps:**', '', '```', u.originalText || '(empty)', '```');
    if (u.proposedText) L.push('', '**Proposed steps:**', '', '```', u.proposedText, '```');
    if ((u.changes || []).length) {
      L.push('', '**Changes:**', '');
      for (const c of u.changes) L.push(`- [${c.type}] ${c.detail || ''} — ${c.reason}`);
    }
    if (u.verifiedBy)
      L.push(
        '',
        `**Verified on attempt ${u.verifiedBy.attempt}:** ${u.verifiedBy.observedSteps.join(' → ')}`
      );
    if ((u.evidence || []).length) L.push(`**Evidence:** ${u.evidence.join(', ')}`);
    L.push('');
  }

  L.push('## 8. Created data (clean up after the run)', '');
  if (data.createdData.length)
    for (const d of data.createdData) L.push(`- ${cell(JSON.stringify(d))}`);
  else L.push('- none');
  L.push('', '## 9. Evidence index', '');
  const ev = done.flatMap((r) => (r.evidence || []).map((e) => `- ${r.id}: \`${e}\``));
  L.push(...(ev.length ? ev : ['- none']), '');
  if (problems.length)
    L.push('## Reconciliation problems', '', ...problems.map((p) => `- ${p}`), '');

  return { md: L.join('\n'), problems, fails, sc, byStatus, notRun, dir };
}

function failedSkeleton({ fails, sc, byStatus, notRun, dir }) {
  const L = [`# Failed Scenarios — ${sc.tab}`, ''];
  L.push(`- **Source:** ${sc.sheet} → tab "${sc.tab}"`);
  L.push(`- **Run date:** ${new Date().toISOString().slice(0, 10)}`);
  L.push(
    `- **Run totals:** ${STATUSES.map((s) => `${s} ${byStatus[s]}`).join(' · ')} · Not run ${notRun}`
  );
  L.push(`- **Failed:** ${fails.length} (confirmed application failures only)`, '');
  L.push('| # | Priority | Scenario | Related Jira |', '|---|---|---|---|');
  fails.forEach((r) => {
    const s = sc.scenarios.find((x) => String(x.id) === String(r.id)) || {};
    L.push(`| ${r.id} | ${s.priority || ''} | ${cell(r.description)} | (lookup pending) |`);
  });
  for (const r of fails) {
    const s = sc.scenarios.find((x) => String(x.id) === String(r.id)) || {};
    const st = r.steps && r.steps.length ? r.steps : steps.parseSteps(s.steps);
    L.push('', `## #${r.id} — ${r.description}`, '');
    L.push(
      `- **Module / Type / Priority:** ${[s.module, s.type, s.priority].filter(Boolean).join(' / ')}`
    );
    // Story / AC trace from the scenario sheet, so the bug report agent can link the story without a lookup.
    if (s.userStory) L.push(`- **User Story:** ${cell(s.userStory)}`);
    L.push(`- **Role / account:** ${r.role || ''}`);
    L.push(`- **Diagnosis:** ${r.diagnosis} (${r.review ? 'reviewed' : r.confirmation})`);
    L.push(`- **Attempts:** ${(r.attempts || []).length || 1}`);
    L.push('- **Steps:**', ...st.map((x, i) => `   ${i + 1}. ${x}`));
    L.push(`- **Expected:** ${r.expected || s.expectations || ''}`);
    L.push(`- **Actual:** ${r.actual || ''}`);
    L.push(`- **Evidence:** ${(r.evidence || []).map((e) => `\`${e}\``).join(', ')}`);
    // Diagnostics of the attempt that failed — the bug report agent checks these (already redacted by kit.js).
    const dg = [...(r.attempts || [])].reverse().find((a) => a.diagnostics)?.diagnostics || {};
    const list = (xs) => (xs && xs.length ? xs.map((x) => cell(x)).join('; ') : 'none');
    L.push(`- **Page URL:** ${dg.url || ''}${dg.title ? ` (title "${cell(dg.title)}")` : ''}`);
    L.push(`- **Console errors:** ${list(dg.consoleErrors)}`);
    L.push(`- **Failed requests:** ${list(dg.failedRequests)}`);
    L.push(`- **HTTP errors:** ${list(dg.httpErrors)}`);
    L.push(`- **Results:** \`${rel(path.join(dir, 'results.json'))}\` (id ${r.id})`);
    L.push('- **Jira:** (lookup pending)');
  }
  return L.join('\n') + '\n';
}

function main() {
  const [dir, flag] = process.argv.slice(2);
  if (!dir) throw new Error('usage: node report.js <run-folder> [--failed]');
  const out = build(dir);
  fs.writeFileSync(path.join(path.resolve(dir), 'report.md'), out.md);
  console.log(`report.md written (${out.fails.length} confirmed failures)`);
  if (flag === '--failed') {
    const f = path.join(path.resolve(dir), 'failed-scenarios.md');
    if (fs.existsSync(f)) console.log('failed-scenarios.md exists — not overwritten');
    else {
      fs.writeFileSync(f, failedSkeleton(out));
      console.log(
        `failed-scenarios.md skeleton written (${out.fails.length} failures) — fill in the Jira lookups`
      );
    }
  }
  if (out.problems.length) {
    console.error(`RECONCILIATION FAILED:\n  ${out.problems.join('\n  ')}`);
    process.exit(1);
  }
}

if (require.main === module)
  try {
    main();
  } catch (e) {
    console.error('ERROR:', e.message);
    process.exit(1);
  }

module.exports = { build, failedSkeleton };
