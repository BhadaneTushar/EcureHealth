#!/usr/bin/env node
/**
 * Tests for the traceability agent backbone (rtm.js) — run from repo root:
 *   node tests/traceability/test-rtm.js
 *
 * Each case builds a throw-away fixture root in the OS temp dir (synthetic inventory only) and drives
 * the real CLI as a separate process with RTM_ROOT pointing at it. Never touches the repo outputs.
 * Google Sheets is replaced by a file-backed fake client (RTM_GSHEET_CLIENT) — nothing is sent to
 * Google; the fake mimics RAW writes, trailing-blank trimming on read, and records every request.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const CLI = path.join(REPO, 'automation', 'scripts', 'traceability', 'rtm.js');
const M = require(path.join(REPO, 'automation', 'scripts', 'traceability', 'lib', 'model.js'));
const R = require(path.join(REPO, 'automation', 'scripts', 'traceability', 'lib', 'render.js'));
let PASS = 0;
let FAIL = 0;
let SKIP = 0;
const roots = [];

function check(name, cond, detail) {
  if (cond) {
    PASS++;
    console.log(`ok   ${name}`);
  } else {
    FAIL++;
    console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`);
  }
}
const skip = (name, why) => (SKIP++, console.log(`skip ${name} — ${why}`));

function fixtureRoot() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtm-test-'));
  roots.push(dir);
  return dir;
}
function run(root, args, env = {}) {
  const r = spawnSync(process.execPath, [CLI, ...args], {
    cwd: REPO,
    encoding: 'utf8',
    env: { ...process.env, RTM_ROOT: root, ...env },
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}
const write = (root, rel, obj) => {
  const f = path.join(root, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2));
  return rel;
};

// ---- synthetic inventory --------------------------------------------------------------------------
const SRC = {
  srs: 'outputs/srs-agent/srs-milestone-1.md',
  srs2: 'outputs/requirements-agent/requirements.md',
  us: 'outputs/user-stories-agent/stories.json',
  ac: 'outputs/acceptance-criteria-agent/ac-milestone-1.md',
  sc: 'outputs/test-scenario-agent/milestone-1/scenarios-milestone-1.json',
  tc: 'outputs/test-case-agent/milestone-1/TestCases-Milestone-1.xlsx',
  run: 'outputs/scenario-runner-agent/login-2026-09-15/results.json',
  bug: 'outputs/bug-report-agent/bugs.md',
  jira: 'outputs/jira-bug-tracker-agent/',
};
const P1 = 'Provider Portal';
const P2 = 'Patient Portal';
const rec = (id, type, title, source, refs = [], extra = {}) => ({
  id,
  type,
  title,
  source,
  refs,
  ...extra,
});
const par = (id, field = 'parent') => ({ id, rel: 'parent', field });
function inventory() {
  return {
    schemaVersion: 1,
    milestone: '1',
    portals: [P1, P2],
    staleBefore: '2026-10-01',
    sources: [
      { path: SRC.srs, type: 'requirement', status: 'found', asOf: '2026-09-01' },
      { path: SRC.srs2, type: 'requirement', status: 'found' },
      { path: SRC.us, type: 'story', status: 'found' },
      { path: SRC.ac, type: 'ac', status: 'found' },
      { path: SRC.sc, type: 'scenario', status: 'found' },
      { path: SRC.tc, types: ['testcase', 'execution'], status: 'found' },
      { path: SRC.run, type: 'execution', status: 'found', asOf: '2026-09-15' },
      { path: SRC.bug, type: 'defect', status: 'found' },
      { path: SRC.jira, type: 'defect', status: 'missing', note: 'agent has not run' },
    ],
    records: [
      rec('FR-AUTH-001', 'requirement', 'Login with email and password', SRC.srs, [], {
        portal: P1,
        risk: 'High',
      }),
      rec('FR-AUTH-001', 'requirement', 'Login with email and password', SRC.srs2, [], {
        portal: P1,
        risk: 'High',
      }),
      rec('FR-AUTH-002', 'requirement', 'Account lockout after 5 failed attempts', SRC.srs, [], {
        portal: P1,
        risk: 'Critical',
      }),
      rec('FR-AUTH-003', 'requirement', 'Session timeout after inactivity', SRC.srs, [], {
        portal: P1,
      }),
      rec('FR-PAY-001', 'requirement', 'Patient pays copay online', SRC.srs, [], {
        portal: P2,
        risk: 'Medium',
      }),
      rec('FR-RPT-001', 'requirement', 'Clinician exports encounter report', SRC.srs, [], {
        portal: P1,
        risk: 'Low',
      }),
      rec('FR-DUP-001', 'requirement', 'Provider updates availability', SRC.srs, [], {
        portal: P1,
        risk: 'P2',
      }),
      rec(
        'US-001',
        'story',
        'As a clinician I can log in',
        SRC.us,
        [par('FR-AUTH-001', 'Source Reference')],
        { portal: P1 }
      ),
      rec(
        'US-002',
        'story',
        'As a clinician I am locked out after failures',
        SRC.us,
        [par('FR-AUTH-002')],
        { portal: P1 }
      ),
      rec('US-003', 'story', 'As a patient I pay my copay', SRC.us, [par('FR-PAY-001')], {
        portal: P2,
      }),
      rec('US-004', 'story', 'As a clinician I export a report', SRC.us, [par('FR-RPT-001')], {
        portal: P1,
      }),
      rec('US-005', 'story', 'As a provider I update availability', SRC.us, [par('FR-DUP-001')], {
        portal: P1,
      }),
      rec('AC-001.1', 'ac', 'Valid credentials open the dashboard', SRC.ac, [par('US-001')]),
      rec('SC-AUTH-001', 'scenario', 'Valid login', SRC.sc, [par('US-001', 'User Story')], {
        category: 'Positive',
      }),
      rec(
        'SC-AUTH-002',
        'scenario',
        'Invalid password rejected',
        SRC.sc,
        [par('US-001', 'User Story')],
        { category: 'Negative' }
      ),
      rec('SC-PAY-001', 'scenario', 'Pay copay by card', SRC.sc, [
        par('US-003'),
        { id: 'TC-PAY-001', rel: 'child', field: 'Test Case IDs' },
      ]),
      rec('SC-RPT-001', 'scenario', 'Export encounter PDF', SRC.sc, [
        par('US-004'),
        { id: 'TC-RPT-009', rel: 'child', field: 'Test Case IDs' },
      ]),
      rec('SC-RPT-004', 'scenario', 'Export audit trail', SRC.sc, [par('US-999')]),
      rec('SC-DUP-001', 'scenario', 'Update weekly availability', SRC.sc, [par('US-005')]),
      rec('SC-DUP-001', 'scenario', 'Delete availability slot', SRC.sc, [par('US-005')]),
      rec('TC-AUTH-001', 'testcase', 'Login with valid credentials', SRC.tc, [
        par('SC-AUTH-001', 'DESCRIPTION [SC-] prefix'),
      ]),
      rec('TC-AUTH-002', 'testcase', 'Login with locked account', SRC.tc, [par('SC-AUTH-001')]),
      rec(
        'TC@TestCases-Milestone-1.xlsx#Login:3.0',
        'testcase',
        'Wrong password shows error',
        SRC.tc,
        [par('SC-AUTH-002')],
        { idKind: 'source-key' }
      ),
      rec('TC-PAY-001', 'testcase', 'Card payment succeeds', SRC.tc),
      rec('LOGIN-TC-5', 'testcase', 'Login button disabled while loading', SRC.tc, [
        par('SC-AUTH-001'),
      ]),
      rec('SC-AUTH-099', 'testcase', 'Typed as test case but SC-numbered', SRC.tc, [
        par('SC-AUTH-002'),
      ]),
      rec('TC-CART-011', 'testcase', '=HYPERLINK("http://example.invalid","x")', SRC.tc),
      rec('TC-EXT-001', 'testcase', 'Cross-milestone regression check', SRC.tc, [
        { id: 'SC-OLD-001', rel: 'parent', scope: 'external', field: 'DESCRIPTION' },
      ]),
      rec(
        'BUG-AUTH-001',
        'defect',
        'Locked account can still log in',
        SRC.bug,
        [par('TC-AUTH-002', 'Linked TC')],
        { status: 'Reopened', statusDate: '2026-09-20' }
      ),
      rec('BUG-PAY-002', 'defect', 'Receipt email missing', SRC.bug, [], {
        status: 'Open',
        statusDate: '2026-10-05',
      }),
    ],
    executions: [
      { target: 'TC-AUTH-001', status: 'Passed', date: '2026-10-10', source: SRC.run },
      { target: 'TC-AUTH-002', status: 'Failed', date: '2026-10-10', source: SRC.run },
      { target: 'TC-PAY-001', status: 'Pass', date: '2026-10-11', source: SRC.tc },
      { target: 'TC-PAY-001', status: 'Fail', date: '2026-10-11', source: SRC.run },
      { target: 'LOGIN-TC-5', status: 'Pass', date: '2026-09-15', source: SRC.tc },
      { target: 'SC-AUTH-099', status: 'Retest later', source: SRC.tc },
    ],
    candidates: [{ id: 'TC-CART-011', possible: 'SC-AUTH-002', reason: 'similar wording' }],
  };
}
const NOW = '2026-10-20T10:00:00.000Z';
const row = (model, id) => model.rows.find((r) => r.rootId === id);
const metric = (model, key) => model.metrics.find((m) => m.key === key).value;

// ---- 1. model: classification, links, orphans, metrics (in-process) -------------------------------
(function modelCases() {
  check(
    'valid inventory passes structural validation',
    M.validateInventory(inventory()).length === 0,
    M.validateInventory(inventory()).join('; ')
  );
  const bad = inventory();
  bad.records.push(
    { id: '', type: 'testcase', source: SRC.tc },
    { id: 'X-1', type: 'widget', source: SRC.tc }
  );
  const errs = M.validateInventory(bad);
  check(
    'malformed records are rejected, not dropped',
    errs.some((e) => /no id/.test(e)) && errs.some((e) => /unknown type "widget"/.test(e)),
    errs.join('; ')
  );

  const m = M.buildModel(inventory(), { now: NOW });
  check('root type is requirement when requirements exist', m.rootType === 'requirement');
  check(
    'Covered: unbroken explicit chain to test cases',
    row(m, 'FR-AUTH-001').coverage === 'Covered'
  );
  check(
    'Covered row lists stories, scenarios, test cases, AC, defects',
    (() => {
      const r = row(m, 'FR-AUTH-001');
      return (
        r.linked.story.join() === 'US-001' &&
        r.linked.scenario.join() === 'SC-AUTH-001,SC-AUTH-002' &&
        r.linked.testcase.includes('TC-AUTH-002') &&
        r.linked.testcase.includes('TC@TestCases-Milestone-1.xlsx#Login:3.0') &&
        r.acs.join() === 'AC-001.1' &&
        r.defects.join() === 'BUG-AUTH-001'
      );
    })(),
    JSON.stringify(row(m, 'FR-AUTH-001'))
  );
  check(
    'Covered via parent listing children (rel: child)',
    row(m, 'FR-PAY-001').coverage === 'Covered'
  );
  check(
    'Partial: story exists but no scenario',
    row(m, 'FR-AUTH-002').coverage === 'Partial',
    row(m, 'FR-AUTH-002').reason
  );
  check('Gap: nothing cites the requirement', row(m, 'FR-AUTH-003').coverage === 'Gap');
  check(
    'Partial + broken link: scenario lists a test case that does not exist',
    row(m, 'FR-RPT-001').coverage === 'Partial' &&
      row(m, 'FR-RPT-001').brokenLinks.join().includes('TC-RPT-009'),
    JSON.stringify(row(m, 'FR-RPT-001'))
  );
  check(
    'Unverified: chain passes through a conflicting duplicate',
    row(m, 'FR-DUP-001').coverage === 'Unverified',
    row(m, 'FR-DUP-001').reason
  );
  check(
    'no link is inferred from similar titles (candidate kept separate)',
    !m.edges.some((e) => e.child === 'TC-CART-011') && m.candidates.length === 1
  );

  const ids = (list) => list.map((f) => f.id);
  const orph = Object.fromEntries(m.findings.orphans.map((o) => [o.recordId, o.category]));
  check('genuine orphan test case listed individually', orph['TC-CART-011'] === 'orphan');
  check('broken reference distinguished from orphan', orph['SC-RPT-004'] === 'broken-reference');
  check('untraceable defect listed', orph['BUG-PAY-002'] === 'orphan');
  check(
    'external documented parent is not a genuine orphan',
    orph['TC-EXT-001'] === 'documented-unvalidated'
  );
  check('child-listed test case is not an orphan', !orph['TC-PAY-001']);
  check(
    'convention violation flagged, record kept',
    ids(m.findings.integrity).includes('CNV-LOGIN-TC-5') &&
      m.records.some((n) => n.id === 'LOGIN-TC-5')
  );
  check('type mismatch flagged', ids(m.findings.integrity).includes('TYP-SC-AUTH-099'));
  check(
    'source-key test case exempt from convention check',
    !ids(m.findings.integrity).some((i) => i.includes('TC@'))
  );
  check(
    'consistent duplicate merged and reported',
    ids(m.findings.integrity).includes('DUP-FR-AUTH-001') &&
      m.records.filter((n) => n.id === 'FR-AUTH-001').length === 1
  );
  check(
    'conflicting duplicate reported',
    m.findings.integrity.some(
      (f) => f.id === 'DUP-SC-DUP-001' && f.kind === 'conflicting-duplicate'
    )
  );
  check(
    'broken reference finding emitted',
    ids(m.findings.integrity).includes('BRK-SC-RPT-004-US-999') &&
      ids(m.findings.integrity).includes('BRK-SC-RPT-001-TC-RPT-009')
  );
  check(
    'missing source reported as a finding',
    ids(m.findings.integrity).includes(`SRC-${SRC.jira}`)
  );

  const tc = (id) => m.records.find((n) => n.id === id);
  check(
    'execution normalised only when unambiguous',
    tc('TC-AUTH-001').exec.status === 'Pass' && tc('SC-AUTH-099').exec.status === 'Unknown'
  );
  check(
    'conflicting same-day results become Unknown, not Pass',
    tc('TC-PAY-001').exec.status === 'Unknown' && tc('TC-PAY-001').exec.conflict === true
  );
  check(
    'test case without a result is Unknown (no inferred Pass)',
    tc('TC@TestCases-Milestone-1.xlsx#Login:3.0').exec.status === 'Unknown' &&
      tc('TC@TestCases-Milestone-1.xlsx#Login:3.0').exec.noResult
  );
  check(
    'stale result flagged against staleBefore',
    tc('LOGIN-TC-5').exec.stale === true && tc('TC-AUTH-001').exec.stale === false
  );
  check(
    'defect status kept as found (Reopened) and stale-checked',
    tc('BUG-AUTH-001').defect.status === 'Reopened' &&
      tc('BUG-AUTH-001').defect.stale === true &&
      tc('BUG-PAY-002').defect.stale === false
  );
  check(
    'execution findings for Fail and conflicting results',
    ids(m.findings.execution).includes('EXE-TC-AUTH-002') &&
      ids(m.findings.execution).includes('EXE-TC-PAY-001')
  );

  check(
    'priority only from source risk; unrated gap needs prioritisation',
    m.findings.gaps.find((g) => g.recordId === 'FR-AUTH-003').priority === M.NEEDS_PRIORITY
  );
  check(
    'undocumented risk value (P2) is not mapped to a severity',
    row(m, 'FR-DUP-001').priority === M.NEEDS_PRIORITY
  );
  check(
    'riskMap maps documented values',
    M.buildModel({ ...inventory(), riskMap: { P2: 'High' } }, { now: NOW }).rows.find(
      (r) => r.rootId === 'FR-DUP-001'
    ).priority === 'High'
  );
  check(
    'gaps sorted Critical first',
    m.findings.gaps[0].recordId === 'FR-AUTH-002',
    ids(m.findings.gaps).join()
  );
  check(
    'every gap has a recommended action',
    m.findings.gaps.every((g) => g.action && g.evidence && g.impact)
  );

  check(
    'metrics: denominator includes Unverified',
    metric(m, 'roots_total') === 6 &&
      metric(m, 'covered') === 2 &&
      metric(m, 'unverified') === 1 &&
      metric(m, 'coverage_pct') === '33.3% (2/6)' &&
      metric(m, 'coverage_verifiable_pct') === '40.0% (2/5)',
    JSON.stringify(m.metrics.slice(0, 7))
  );
  check(
    'metrics: counts by status agree with records',
    metric(m, 'exec_pass') === 2 &&
      metric(m, 'exec_fail') === 1 &&
      metric(m, 'defect_reopened') === 1 &&
      metric(m, 'sources_missing') === 1
  );
  check('metrics: pass rate uses shared.md definition', metric(m, 'pass_rate') === '66.7% (2/3)');

  // Missing test-case source → Unverified, not Gap.
  const inv2 = inventory();
  inv2.sources.find((s) => s.path === SRC.tc).status = 'missing';
  inv2.records = inv2.records.filter((r) => r.type !== 'testcase');
  inv2.executions = [];
  const m2 = M.buildModel(inv2, { now: NOW });
  check(
    'missing test-case source makes scenario-level chains Unverified',
    row(m2, 'FR-AUTH-001').coverage === 'Unverified' &&
      /source missing/.test(row(m2, 'FR-AUTH-001').reason)
  );
  check(
    '…while a confirmed earlier break stays Partial/Gap',
    row(m2, 'FR-AUTH-002').coverage === 'Partial' && row(m2, 'FR-AUTH-003').coverage === 'Gap'
  );
  check(
    'defect citing a test case from a missing source is unverifiable, not orphan',
    m2.findings.orphans.find((o) => o.recordId === 'BUG-AUTH-001').category ===
      'parent-source-missing'
  );

  // No requirement source → stories become the top of the chain.
  const inv3 = inventory();
  inv3.records = inv3.records.filter((r) => r.type !== 'requirement');
  inv3.sources = inv3.sources
    .filter((s) => s.type !== 'requirement')
    .concat({ path: SRC.srs, type: 'requirement', status: 'missing' });
  const m3 = M.buildModel(inv3, { now: NOW });
  check(
    'no requirements: user stories are the root of the chain',
    m3.rootType === 'story' &&
      m3.rows.length === 5 &&
      !m3.findings.orphans.some((o) => o.type === 'story')
  );

  // Documented bypass: requirement → scenario.
  const inv4 = inventory();
  inv4.allowedSkips = [{ from: 'requirement', to: 'scenario', reason: 'NFRs are tested directly' }];
  inv4.records.push(
    rec('NFR-PERF-001', 'requirement', 'Dashboard loads under 2s', SRC.srs, [], { portal: P1 }),
    rec('SC-PERF-001', 'scenario', 'Dashboard load time', SRC.sc, [par('NFR-PERF-001')]),
    rec('TC-PERF-001', 'testcase', 'Measure dashboard load', SRC.tc, [par('SC-PERF-001')])
  );
  const m4 = M.buildModel(inv4, { now: NOW });
  check('documented bypass is followed', row(m4, 'NFR-PERF-001').coverage === 'Covered');
  check(
    'without the documented bypass the same link is wrong-type',
    M.buildModel({ ...inv4, allowedSkips: [] }, { now: NOW }).findings.integrity.some(
      (f) => f.id === 'INV-SC-PERF-001-NFR-PERF-001'
    )
  );
})();
// ---- 2. render helpers ------------------------------------------------------------------------------
(function renderCases() {
  check(
    'cell values pass through as text (RAW write — no formula prefixing needed)',
    R.cellValue('=HYPERLINK("x")') === '=HYPERLINK("x")' &&
      R.cellValue(5) === 5 &&
      R.cellValue(null) === ''
  );
  check(
    'oversized cell truncated under the Google Sheets limit',
    R.cellValue('x'.repeat(60000)).length < 50000
  );
  const used = new Set(['summary']);
  check(
    'tab names sanitised and unique',
    R.sheetName('Summary', used) === 'Summary (2)' &&
      R.sheetName('Provider/Portal: [Admin]*?', used) === 'Provider-Portal- -Admin---' &&
      R.sheetName('x'.repeat(120), used).length === 100
  );
  const names = R.sheetTabs(
    M.buildModel({ ...inventory(), portals: ['Summary', P2] }, { now: NOW })
  ).map((t) => t.name);
  check(
    'portal named like a fixed tab does not collide',
    names.includes('Summary') &&
      names.includes('Summary (2)') &&
      new Set(names).size === names.length,
    names.join(', ')
  );
  const model = M.buildModel(inventory(), { now: NOW });
  const tabs = R.sheetTabs(model);
  check(
    'sheet tabs: Summary first, one per portal, required finding tabs',
    tabs[0].name === 'Summary' &&
      [P1, P2, 'Coverage-Gaps', 'Orphans', 'Integrity', 'Sources', 'Inventory'].every((n) =>
        tabs.some((t) => t.name === n)
      )
  );
  check(
    'Summary tab coverage % equals model',
    tabs[0].values.some((r) => /^Coverage % — Covered/.test(r[0]) && r[1] === '33.3% (2/6)')
  );
  const got = Object.fromEntries(
    tabs.map((t) => [t.name, t.values.map((r) => r.map((v) => String(v)))])
  );
  check(
    'compareTabs accepts an identical read-back (numbers returned as text)',
    R.compareTabs(tabs, got).length === 0
  );
  got.Orphans[1][3] = 'changed';
  got.Summary.pop();
  const diff = R.compareTabs(tabs, got);
  check(
    'compareTabs reports changed cells and missing rows',
    diff.some((d) => /Orphans" differs in 1 cell/.test(d)) &&
      diff.some((d) => /Summary" has/.test(d)),
    diff.join(' | ')
  );

  const md = R.renderMarkdown(model);
  const sections = [
    '1. Executive Summary',
    '2. Milestone & Portal Scope',
    '3. Source Inventory',
    '4. ID Inventory',
    '5. Forward Traceability',
    '6. Backward Traceability',
    '7. Coverage-Gap Report',
    '8. Execution & Defect Status',
    '9. Impact Analysis Log',
    '10. Change Log',
    '11. Recommendations',
  ];
  check(
    'Markdown has all 11 sections in order',
    sections.every((s, i) => md.indexOf(`## ${s}`) > (i ? md.indexOf(`## ${sections[i - 1]}`) : -1))
  );
  check(
    'Markdown says the sheet is not published yet',
    /Google Sheet:\*\* _not published yet/.test(md)
  );
  const xss = M.buildModel(
    {
      ...inventory(),
      records: [...inventory().records, rec('TC-X-001', 'testcase', 'a|b<script>', SRC.tc)],
    },
    { now: NOW }
  );
  check(
    'Markdown escapes pipes and HTML in untrusted text',
    !/\|\s*<script/.test(R.renderMarkdown(xss))
  );
  const recs = R.recommendations(model).join('\n');
  check(
    'recommendations are driven by findings',
    /FR-AUTH-002/.test(recs) &&
      /jira-bug-tracker/.test(recs) &&
      !/No significant traceability gaps/.test(recs)
  );
})();

// ---- 3. CLI: FR build, check, publish, CG, IA, UR ------------------------------------------------------
(function cliCases() {
  const root = fixtureRoot();
  const state = path.join(root, 'fake-state.json');
  const G = {
    RTM_GSHEET_CLIENT: path.join(REPO, 'tests', 'traceability', 'fake-gsheet.js'),
    RTM_FAKE_STATE: state,
  };
  const fakeState = () => JSON.parse(fs.readFileSync(state, 'utf8'));
  const inv = write(
    root,
    'outputs/traceability-agent/milestone-1/.work/inventory.json',
    inventory()
  );
  const out = path.join(root, 'outputs/traceability-agent/milestone-1');
  const mdFile = path.join(out, 'rtm-milestone-1.md');
  const payloadFile = path.join(out, 'rtm-milestone-1.sheet.json');
  const modelFile = path.join(out, 'rtm-milestone-1.model.json');
  const readModel = () => JSON.parse(fs.readFileSync(modelFile, 'utf8'));
  const readMd = () => fs.readFileSync(mdFile, 'utf8');
  const payloadTabs = () => JSON.parse(fs.readFileSync(payloadFile, 'utf8')).tabs;

  check(
    'rejects milestone mismatch',
    run(root, ['build', '--inventory', inv, '--milestone', '2']).code === 1
  );
  const badInv = write(root, 'bad.json', {
    records: [{ id: 'X' }],
    sources: [],
  });
  check(
    'rejects malformed inventory with exit 1',
    run(root, ['build', '--inventory', badInv, '--milestone', '1']).code === 1
  );
  const noRtm = run(root, ['gaps', '--milestone', '1']);
  check(
    '[CG] without an RTM explains and exits 4',
    noRtm.code === 4 && /run \[FR\]/.test(noRtm.out)
  );

  // [FR] — local only.
  const fr = run(root, ['build', '--inventory', inv, '--milestone', '1', '--now', NOW], G);
  check(
    '[FR] build verifies and promotes md + sheet payload + model + inventory, no .xlsx',
    fr.code === 0 &&
      ['md', 'sheet.json', 'model.json', 'inventory.json'].every((e) =>
        fs.existsSync(path.join(out, `rtm-milestone-1.${e}`))
      ) &&
      !fs.readdirSync(out).some((f) => f.endsWith('.xlsx')) &&
      !fs.existsSync(path.join(out, '.staging')),
    fr.out
  );
  check(
    '[FR] build never contacts Google',
    !fs.existsSync(state) && /Google Sheet NOT updated yet/.test(fr.out)
  );
  check('check command confirms consistency', run(root, ['check', '--milestone', '1']).code === 0);

  // Tamper with the Markdown and with the payload → check must fail; publish must refuse.
  const good = readMd();
  fs.writeFileSync(
    mdFile,
    good.replaceAll('33.3% (2/6)', '50.0% (3/6)').replace(/ORP-TC-CART-011/g, 'ORP-REMOVED')
  );
  const tampered = run(root, ['check', '--milestone', '1']);
  check(
    'check detects metric and finding drift in the Markdown',
    tampered.code === 2 &&
      /metric mismatch/.test(tampered.out) &&
      /ORP-TC-CART-011/.test(tampered.out),
    tampered.out
  );
  fs.writeFileSync(mdFile, good);
  const goodPayload = fs.readFileSync(payloadFile, 'utf8');
  const p = JSON.parse(goodPayload);
  p.tabs.find((t) => t.name === 'Coverage-Gaps').values.pop();
  fs.writeFileSync(payloadFile, JSON.stringify(p));
  const tp = run(root, ['check', '--milestone', '1']);
  check(
    'check detects a tampered sheet payload',
    tp.code === 2 && /Coverage-Gaps/.test(tp.out),
    tp.out
  );
  check(
    'publish refuses a payload that drifted from the model',
    run(root, ['publish', '--milestone', '1'], G).code === 2 && !fs.existsSync(state)
  );
  fs.writeFileSync(payloadFile, goodPayload);

  // No Google client → exit 3, local RTM untouched.
  const noClient = run(root, ['publish', '--milestone', '1'], {
    RTM_GSHEET_CLIENT: '',
  });
  check(
    'publish without the local gdrive MCP exits 3 and says why',
    noClient.code === 3 && /gdrive MCP not set up/.test(noClient.out),
    noClient.out
  );

  // First publish → new sheet, formatted, verified by read-back, link recorded.
  check(
    'target shows a new sheet will be created',
    /TARGET: new Google Sheet "RTM - Milestone 1"/.test(
      run(root, ['target', '--milestone', '1'], G).out
    )
  );
  const pub = run(root, ['publish', '--milestone', '1', '--folder', 'folder123', '--now', NOW], G);
  const s1 = fakeState();
  const bookId = Object.keys(s1.books)[0];
  const book = s1.books[bookId];
  check(
    'publish creates the Google Sheet and verifies every cell by read-back',
    pub.code === 0 && /CREATED/.test(pub.out) && /READ-BACK VERIFIED/.test(pub.out),
    pub.out
  );
  check(
    'values are written RAW (no formula evaluation)',
    s1.log.filter((l) => l.op === 'valuesUpdate').every((l) => l.input === 'RAW')
  );
  check(
    'formula-like source text stored literally',
    book.tabs
      .find((t) => t.title === 'Orphans')
      .values.some((r) => r[3] === '=HYPERLINK("http://example.invalid","x")')
  );
  check(
    'header frozen and filter set on every tab',
    book.tabs.every((t) => t.frozen === 1 && t.filter)
  );
  check('sheet moved into the requested Drive folder', book.folder === 'folder123');
  check(
    'one tab per portal + required tabs, Summary first',
    book.tabs[0].title === 'Summary' &&
      [P1, P2, 'Coverage-Gaps', 'Orphans'].every((n) => book.tabs.some((t) => t.title === n))
  );
  const m1 = readModel();
  check(
    'sheet link recorded in the model and the Markdown',
    m1.sheet &&
      m1.sheet.id === bookId &&
      readMd().includes(`docs.google.com/spreadsheets/d/${bookId}`)
  );

  // A user adds their own tab; later publishes must update in place and leave it alone.
  const sx = fakeState();
  sx.books[bookId].tabs.push({
    sheetId: 99,
    title: 'QA Notes',
    rows: 10,
    cols: 5,
    values: [['keep me']],
    frozen: 0,
    filter: null,
  });
  const orphanTabId = sx.books[bookId].tabs.find((t) => t.title === 'Orphans').sheetId;
  fs.writeFileSync(state, JSON.stringify(sx));

  // [CG]
  const cg = run(root, ['gaps', '--milestone', '1']);
  check(
    '[CG] lists each gap and orphan by ID without rebuilding',
    cg.code === 0 &&
      /GAP-FR-AUTH-002/.test(cg.out) &&
      /ORP-TC-CART-011/.test(cg.out) &&
      /BRK-SC-RPT-001-TC-RPT-009/.test(cg.out)
  );
  write(root, 'outputs/test-case-agent/milestone-1/TestCases-Milestone-2.xlsx', 'new');
  check(
    '[CG] warns when upstream files appeared after the build',
    /RTM may be stale/.test(run(root, ['gaps', '--milestone', '1']).out)
  );

  // [IA]
  const ia = run(root, ['impact', '--milestone', '1', '--id', 'US-001', '--now', NOW]);
  check(
    '[IA] lists confirmed scenarios, test cases and historical defects',
    ia.code === 0 &&
      /\[Confirmed\] SC-AUTH-002/.test(ia.out) &&
      /\[Confirmed\] TC-AUTH-002/.test(ia.out) &&
      /\[Confirmed\] BUG-AUTH-001/.test(ia.out) &&
      /Upstream Requirement\(s\): FR-AUTH-001/.test(ia.out),
    ia.out
  );
  check(
    '[IA] explains why each test needs rerun',
    /Re-run and reassess — last result Fail/.test(ia.out) &&
      /via US-001 → SC-AUTH-001 → TC-AUTH-002/.test(ia.out)
  );
  const iaRpt = run(root, ['impact', '--milestone', '1', '--id', 'US-004', '--now', NOW]);
  check(
    '[IA] separates potential impacts and limitations',
    /\[Needs review\] TC-RPT-009/.test(iaRpt.out) &&
      /LIMITATION: BRK-SC-RPT-001-TC-RPT-009/.test(iaRpt.out),
    iaRpt.out
  );
  check(
    '[IA] unknown ID fails with exit 4, no guess',
    run(root, ['impact', '--milestone', '1', '--id', 'US-404']).code === 4
  );
  // [IA] --scope → machine-readable regression scope for the Scenario Runner (confirmed scenarios only)
  const mdBeforeScope = readMd();
  const ias = run(root, ['impact', '--milestone', '1', '--id', 'US-004', '--now', NOW, '--scope']);
  const scopeFile = path.join(out, 'regression-scope-IA-US-004-202610201000.json');
  const scope = fs.existsSync(scopeFile) ? JSON.parse(fs.readFileSync(scopeFile, 'utf8')) : {};
  check(
    '[IA] --scope writes the confirmed scenarios; Needs-review items stay out of scope',
    ias.code === 0 &&
      scope.kind === 'regression-scope' &&
      scope.changedId === 'US-004' &&
      Array.isArray(scope.scenarios) &&
      scope.scenarios.every((id) => /^(TS|SC)-/.test(id)) &&
      scope.needsReview.includes('TC-RPT-009') &&
      !scope.scenarios.includes('TC-RPT-009') &&
      /REGRESSION SCOPE: \d+ confirmed scenario/.test(ias.out),
    ias.out
  );
  check('[IA] --scope alone does not modify the RTM', readMd() === mdBeforeScope);
  const iaw = run(root, ['impact', '--milestone', '1', '--id', 'US-001', '--now', NOW, '--write']);
  check(
    '[IA] --write logs into Markdown + payload, archives, marks the sheet out of date',
    iaw.code === 0 &&
      /IA-US-001-202610201000/.test(readMd()) &&
      payloadTabs().some((t) => t.name === 'Impact-Analysis') &&
      fs.readdirSync(path.join(out, 'archive')).length >= 1 &&
      /OUT OF DATE/.test(readMd()),
    iaw.out
  );

  // [UR]
  const next = inventory();
  next.records = next.records.filter((r) => r.id !== 'TC-CART-011' && r.type !== 'defect');
  next.records.push(
    rec('SC-AUTH-010', 'scenario', 'Lockout after five failures', SRC.sc, [par('US-002')], {
      category: 'Negative',
    }),
    rec('TC-AUTH-010', 'testcase', 'Fifth failure locks account', SRC.tc, [par('SC-AUTH-010')])
  );
  next.executions.find((e) => e.target === 'TC-AUTH-002').status = 'Passed';
  next.sources.find((s) => s.path === SRC.bug).status = 'unreadable';
  const inv2 = write(root, 'outputs/traceability-agent/milestone-1/.work/inventory.json', next);
  const ur = run(
    root,
    [
      'build',
      '--inventory',
      inv2,
      '--milestone',
      '1',
      '--previous',
      'auto',
      '--now',
      '2026-10-21T09:00:00.000Z',
    ],
    G
  );
  const model = readModel();
  const log = (model.changeLog || { entries: [] }).entries;
  const has = (change, item) => log.some((e) => e.change === change && (!item || e.item === item));
  check(
    '[UR] promotes the update and keeps the sheet link (marked out of date)',
    ur.code === 0 && model.sheet.id === bookId && model.sheet.stale === true,
    ur.out
  );
  check(
    '[UR] records added/removed records',
    has('Record added', 'TC-AUTH-010') && has('Record removed', 'TC-CART-011')
  );
  check(
    '[UR] removed record with unavailable source is NOT treated as obsolete',
    has('Record not verifiable', 'BUG-AUTH-001')
  );
  check(
    '[UR] coverage, execution and source changes logged',
    has('Coverage changed', 'FR-AUTH-002') &&
      has('Execution status changed', 'TC-AUTH-002') &&
      has('Source now unavailable', SRC.bug) &&
      has('Orphan resolved', 'TC-CART-011')
  );
  check(
    '[UR] metrics recalculated',
    model.metrics.find((x) => x.key === 'covered').value === 3 && has('Metric changed')
  );
  check(
    '[UR] change log in Markdown and sheet payload',
    /## 10\. Change Log\n\nCompared with previous RTM/.test(readMd()) &&
      payloadTabs().some((t) => t.name === 'Change-Log')
  );

  // Re-publish → same sheet updated in place; user tab untouched; nothing deleted.
  const tgt = run(root, ['target', '--milestone', '1'], G);
  check(
    'target lists tabs rewritten in place and tabs left untouched',
    /this RTM's recorded sheet/.test(tgt.out) && /Tabs left untouched: QA Notes/.test(tgt.out),
    tgt.out
  );
  const logBefore = fakeState().log.length;
  const rep = run(root, ['publish', '--milestone', '1', '--now', '2026-10-21T09:05:00.000Z'], G);
  const s2 = fakeState();
  const b2 = s2.books[bookId];
  check(
    're-publish updates the recorded sheet in place (no new sheet)',
    rep.code === 0 && /UPDATED/.test(rep.out) && Object.keys(s2.books).length === 1,
    rep.out
  );
  check(
    'no tab is ever deleted; tab IDs are kept',
    !s2.log.slice(logBefore).some((l) => l.op === 'deleteSheet') &&
      b2.tabs.find((t) => t.title === 'Orphans').sheetId === orphanTabId
  );
  check(
    'user-added tab left untouched and reported',
    b2.tabs.find((t) => t.title === 'QA Notes').values[0][0] === 'keep me' &&
      /left untouched: QA Notes/.test(rep.out)
  );
  check(
    'new tabs (Change-Log) added on update',
    b2.tabs.some((t) => t.title === 'Change-Log')
  );
  check(
    'model no longer marks the sheet out of date',
    readModel().sheet.stale === undefined &&
      readModel().sheet.publishedAt === '2026-10-21T09:05:00.000Z'
  );

  // Read-back mismatch is reported, never claimed as success.
  const bad = run(root, ['publish', '--milestone', '1'], {
    ...G,
    RTM_FAKE_CORRUPT: '1',
  });
  check(
    'read-back mismatch exits 2 with the differing tab',
    bad.code === 2 && /READ-BACK FAILED/.test(bad.out) && /Orphans/.test(bad.out),
    bad.out
  );

  // Another existing sheet with same-named tabs needs explicit confirmation.
  const sy = fakeState();
  sy.books.other = {
    title: 'Team tracker',
    nextTab: 3,
    tabs: [
      {
        sheetId: 1,
        title: 'Summary',
        rows: 10,
        cols: 5,
        values: [['team data']],
        frozen: 0,
        filter: null,
      },
    ],
  };
  fs.writeFileSync(state, JSON.stringify(sy));
  const refuse = run(
    root,
    ['publish', '--milestone', '1', '--sheet', 'https://docs.google.com/spreadsheets/d/other/edit'],
    G
  );
  check(
    "refuses to overwrite same-named tabs in a sheet that is not the RTM's own",
    refuse.code === 3 &&
      /--confirm-overwrite-tabs/.test(refuse.out) &&
      fakeState().books.other.tabs[0].values[0][0] === 'team data',
    refuse.out
  );
  check(
    'unknown sheet ID fails with exit 4 instead of creating a new one',
    run(root, ['publish', '--milestone', '1', '--sheet', 'nope'], G).code === 4
  );
  check(
    '[UR] without a previous RTM exits 4 and asks before [FR]',
    run(fixtureRoot(), [
      'build',
      '--inventory',
      path.join(root, inv2),
      '--milestone',
      '1',
      '--previous',
      'auto',
    ]).code === 4
  );
})();

roots.forEach((d) => fs.rmSync(d, { recursive: true, force: true }));
console.log(`\n${PASS} passed, ${FAIL} failed, ${SKIP} skipped`);
process.exit(FAIL ? 1 : 0);
