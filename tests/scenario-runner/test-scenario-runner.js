#!/usr/bin/env node
/**
 * Offline tests for the Scenario Runner scripts — run from repo root:
 *   node tests/scenario-runner/test-scenario-runner.js
 *
 * Covers the diagnosis model, resume, reviewed verdicts, Google Sheets I/O (fake client, no network),
 * approved step updates, reports and the Google-Sheets-only rule. Browser behaviour (readiness, retry,
 * locators) is in test-kit-browser.js. Exits 1 on any FAIL.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = path.resolve(__dirname, '../..');
const SR = path.join(REPO, 'automation/scripts/scenario-runner');
const D = require(path.join(SR, 'diagnosis.js'));
const results = require(path.join(SR, 'results.js'));
const steps = require(path.join(SR, 'steps.js'));
const report = require(path.join(SR, 'report.js'));
const C = D.CATEGORIES;

let PASS = 0;
let FAIL = 0;
const check = (cond, msg, extra) => {
  if (cond) {
    PASS++;
    console.log(`ok   ${msg}`);
  } else {
    FAIL++;
    console.log(`FAIL ${msg}${extra ? `\n     ${String(extra).split('\n').join('\n     ')}` : ''}`);
  }
};

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-test-'));
const STATE = path.join(TMP, 'sheet-state.json');
const FLAGS = path.join(TMP, 'flags');
const LOGS = path.join(TMP, 'logs');
const SHEET_ID = '1AbCdEfGhIjKlMnOpQrStUvWxYz0123456789';
const URL_ = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit#gid=11`;
const HEADER = [
  'Sr. No',
  'Module',
  'Scenario Description',
  'Pre-conditions',
  'Steps',
  'Expected Result',
  'Priority',
  'Status',
  'JIRA Link',
];
const ROWS = () => [
  HEADER,
  [
    'TC-1',
    'Login',
    'Sign in with valid credentials',
    'Active account',
    '1. Open the login page\n2. Enter email and password\n3. Click Sign in',
    'Dashboard is shown',
    'High',
    '',
    '',
  ],
  [
    'TC-2',
    'Patients',
    'Search a patient by name',
    '',
    "1. Click 'Patients' in the top menu\n2. Type the name in Search",
    'Matching row is shown',
    'Medium',
    '',
    '',
  ],
  [
    'TC-3',
    'Patients',
    'Archive a patient',
    'Patient exists',
    '1. Open a patient\n2. Click Archive',
    'Archived toast',
    'Low',
    'Fail',
    'QA-77',
  ],
];
function resetSheet(rows = ROWS()) {
  fs.writeFileSync(
    STATE,
    JSON.stringify({
      spreadsheetId: SHEET_ID,
      tabs: [
        { sheetId: 11, title: 'Patients', rowCount: 100, rows, dv: { col: 7, values: D.STATUSES } },
      ],
    })
  );
}
const state = () => JSON.parse(fs.readFileSync(STATE, 'utf8'));
const ENV = {
  ...process.env,
  SCENARIO_SHEETS_CLIENT: path.join(__dirname, 'fake-sheets.js'),
  FAKE_SHEETS_STATE: STATE,
  RUNNER_FLAGS_DIR: FLAGS,
  RUNNER_LOG_DIR: LOGS,
};
function node(script, args, env = {}) {
  const r = spawnSync(process.execPath, [path.join(SR, script), ...args], {
    env: { ...ENV, ...env },
    encoding: 'utf8',
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}
const approve = (ids) => {
  fs.mkdirSync(FLAGS, { recursive: true });
  fs.writeFileSync(path.join(FLAGS, '.steps-approved'), `${ids}\n`);
};
const unapprove = () => fs.rmSync(path.join(FLAGS, '.steps-approved'), { force: true });

// ---------- attempt builders ----------
const att = (n, category, points, extra = {}) => ({
  n,
  startedAt: `2026-10-20T10:0${n}:00Z`,
  endedAt: `2026-10-20T10:0${n}:30Z`,
  setup: { ok: true },
  points,
  observedSteps: [{ n: 1, step: 'Open Patients from the left menu', ok: true }],
  evidence: [],
  category,
  ...extra,
});
const P = (name, status, f = {}) => ({ name, required: true, status, ...f });

// ===== 1. Diagnosis model =====
{
  const a1 = att(
    1,
    C.PAGE_NOT_READY,
    [P('Heading', 'error', { category: C.PAGE_NOT_READY, actual: 'ready indicator not visible' })],
    { recovery: { ok: true, action: 'fresh navigation via setup' } }
  );
  const a2 = att(2, null, [P('Heading', 'passed')]);
  const r = D.finalize({ id: 'TC-9', title: 'x' }, [a1, a2]);
  check(
    r.status === 'Pass' && r.diagnosis === C.FLAKY_PASSED_ON_RETRY && r.flaky,
    '6: initial failure + passing retry -> Pass with FLAKY_PASSED_ON_RETRY'
  );
  check(
    r.attempts.length === 2 && r.initialFailure.category === C.PAGE_NOT_READY && r.comment === '',
    '6: initial failure kept in attempts/initialFailure; sheet comment stays empty for Pass'
  );

  const m = D.finalize({ id: 'TC-8', role: 'admin' }, [
    att(1, C.ASSERTION_FAILURE, [
      P('Total', 'failed', {
        category: C.ASSERTION_FAILURE,
        expected: 'Total: 42',
        actual: 'Total: 41',
      }),
    ]),
  ]);
  check(
    m.status === 'Fail' &&
      m.diagnosis === C.APPLICATION_FAILURE &&
      m.confirmation === 'held-for-full-wait',
    '7: consistent mismatch -> Fail / APPLICATION_FAILURE (held for full wait)'
  );
  check(
    /Expected: Total: 42/.test(m.comment) &&
      /Actual: Total: 41/.test(m.comment) &&
      /Role: admin/.test(m.comment),
    '7: Fail comment carries exact expected vs actual and role'
  );

  const part = D.finalize({ id: 'TC-7' }, [
    att(1, C.PARTIAL_EXECUTION, [
      P('A', 'passed'),
      P('B', 'untested', { reason: 'needs backend' }),
    ]),
  ]);
  check(
    part.status === 'Unable to Execute' &&
      part.diagnosis === C.PARTIAL_EXECUTION &&
      /Untested: B — needs backend/.test(part.comment),
    '10: required point untested -> not Pass (PARTIAL_EXECUTION, Unable to Execute)'
  );
  const opt = D.finalize({ id: 'TC-6' }, [
    att(1, null, [
      P('A', 'passed'),
      { name: 'B', required: false, status: 'untested', reason: 'n/a' },
    ]),
  ]);
  check(
    opt.status === 'Pass' && opt.untested.length === 1,
    '10: optional untested point -> Pass, listed in untested'
  );
  check(
    D.attemptCategory({
      setup: { ok: true },
      points: [P('A', 'passed'), { name: 'B', required: false, status: 'untested' }],
    }) === null,
    '10: optional untested never blocks the attempt'
  );
  const empty = D.finalize({ id: 'TC-0' }, [
    att(1, D.attemptCategory({ setup: { ok: true }, points: [] }), []),
  ]);
  check(
    empty.status !== 'Pass' && empty.diagnosis === C.PARTIAL_EXECUTION && !empty.verifiedWorkflow,
    '10: scenario with no verification points is never a Pass'
  );
  const onlyOpt = D.attemptCategory({
    setup: { ok: true },
    points: [{ name: 'B', required: false, status: 'passed' }],
  });
  check(onlyOpt === C.PARTIAL_EXECUTION, '10: only optional points passed -> not a Pass');

  const loc = D.finalize({ id: 'TC-5' }, [
    att(1, C.LOCATOR_OR_AUTOMATION_FAILURE, [
      P('Btn', 'error', {
        category: C.LOCATOR_OR_AUTOMATION_FAILURE,
        actual: 'not found (0 matches)',
      }),
    ]),
  ]);
  check(
    loc.status === 'Unable to Execute' && loc.needsReview,
    '4: absent element is not auto-Failed — Unable to Execute + needsReview'
  );

  const se = D.retryDecision(
    { category: C.PAGE_NOT_READY, sideEffectRan: true },
    { attemptsLeft: 1 }
  );
  check(!se.retry && /side effects/.test(se.reason), 'retry: never after a side-effect step');
  check(
    !D.retryDecision({ category: C.ASSERTION_FAILURE }, { attemptsLeft: 1 }).retry,
    'retry: assertion mismatch is not retried away'
  );
  check(
    !D.retryDecision(
      { category: C.SESSION_OR_AUTH_FAILURE },
      { attemptsLeft: 1, canRelogin: false }
    ).retry,
    'retry: session failure needs a relogin function'
  );
  check(
    D.retryDecision({ category: C.SESSION_OR_AUTH_FAILURE }, { attemptsLeft: 1, canRelogin: true })
      .retry,
    'retry: session failure with relogin is retried'
  );
  check(
    !D.retryDecision({ category: C.NAVIGATION_FAILURE }, { attemptsLeft: 0 }).retry,
    'retry: bounded by the limit'
  );
  check(D.MAX_RETRIES === 1, 'retry cap is one retry');

  const cls = (m) => D.classifyError(new Error(m)).category;
  check(
    cls('page.goto: net::ERR_CONNECTION_REFUSED at http://x') === C.ENVIRONMENT_FAILURE,
    'classify: connection refused -> ENVIRONMENT_FAILURE'
  );
  check(
    cls('page.goto: net::ERR_ABORTED') === C.NAVIGATION_FAILURE,
    'classify: aborted navigation -> NAVIGATION_FAILURE'
  );
  check(
    cls('locator.click: Timeout 5000ms exceeded.') === C.LOCATOR_OR_AUTOMATION_FAILURE,
    'classify: action timeout -> LOCATOR_OR_AUTOMATION_FAILURE (not a defect)'
  );
  check(
    cls('something odd') === C.UNRESOLVED,
    'classify: unknown -> UNRESOLVED (uncertainty preserved)'
  );
}

// ===== 2. Results store, resume, review =====
const RUN = path.join(TMP, 'run');
fs.mkdirSync(path.join(RUN, 'evidence'), { recursive: true });
const EV = path.join(RUN, 'evidence', 'TC-2-a1-row.png');
fs.writeFileSync(EV, 'png');
{
  const legacy = path.join(TMP, 'legacy');
  fs.mkdirSync(legacy);
  fs.writeFileSync(
    path.join(legacy, 'results.json'),
    JSON.stringify([
      { row: 2, id: 'TC-1', status: 'Pass' },
      { row: 3, id: 'TC-2', status: 'Fail', comment: 'x' },
    ])
  );
  const ld = results.readFile(path.join(legacy, 'results.json'));
  check(
    ld.results.length === 2 && ld.schemaVersion === 1,
    '11: legacy array results.json still read'
  );
  const p0 = results.pending([{ id: 'TC-1' }, { id: 'TC-2' }, { id: 'TC-3' }], ld);
  check(
    p0.done.length === 2 && p0.notStarted[0] === 'TC-3',
    '11: resume skips legacy completed rows'
  );

  const store = results.open(RUN);
  store.put(
    D.finalize({ row: 2, id: 'TC-1', title: 'Sign in' }, [att(1, null, [P('Dashboard', 'passed')])])
  );
  store.markStarted('TC-2', { row: 3, title: 'Search' }); // interrupted mid-scenario
  const pend = results.pending(
    ROWS()
      .slice(1)
      .map((r) => ({ id: r[0] })),
    store.read()
  );
  check(
    pend.done.join() === 'TC-1' &&
      pend.incomplete.join() === 'TC-2' &&
      pend.notStarted.join() === 'TC-3',
    '11: interrupted scenario is incomplete (re-run), not treated as done'
  );
  check(
    !fs.readdirSync(RUN).some((f) => f.endsWith('.tmp')),
    '12: atomic write leaves no temp files'
  );

  const r2 = D.finalize({ row: 3, id: 'TC-2', title: 'Search' }, [
    att(
      1,
      C.LOCATOR_OR_AUTOMATION_FAILURE,
      [
        P('Row', 'error', {
          category: C.LOCATOR_OR_AUTOMATION_FAILURE,
          actual: 'not found (0 matches)',
        }),
      ],
      { evidence: [EV] }
    ),
  ]);
  store.put(r2);
  let err = '';
  try {
    results.applyReview(store.get('TC-2'), {
      status: 'Pass',
      diagnosis: 'APPLICATION_FAILURE',
      reason: 'looked fine to me',
    });
  } catch (e) {
    err = e.message;
  }
  check(
    /must be Fail, Unable to Execute or Invalid/.test(err),
    'review: cannot turn a result into Pass (re-run instead)'
  );
  err = '';
  try {
    results.applyReview(store.get('TC-2'), {
      status: 'Fail',
      diagnosis: 'PAGE_NOT_READY',
      reason: 'button really missing',
    });
  } catch (e) {
    err = e.message;
  }
  check(/APPLICATION_FAILURE/.test(err), 'review: Fail requires APPLICATION_FAILURE');
  const rv = results.applyReview(store.get('TC-2'), {
    status: 'Invalid',
    diagnosis: 'SCENARIO_INVALID',
    reason: 'No archive feature exists; patients can only be deactivated',
  });
  check(
    rv.status === 'Invalid' && rv.review.from.diagnosis === C.LOCATOR_OR_AUTOMATION_FAILURE,
    'review: reviewed Invalid keeps the automated verdict in review.from'
  );
}

// ===== 3. Google Sheets I/O (fake client) =====
resetSheet();
{
  const rd = node('sheet.js', ['read', URL_, '-', path.join(RUN, 'scenarios.json')]);
  const sc = JSON.parse(fs.readFileSync(path.join(RUN, 'scenarios.json'), 'utf8'));
  check(
    rd.code === 0 && sc.columns.steps === 4 && sc.columns.preconditions === 3,
    'sheets: read maps the Steps and Pre-conditions columns',
    rd.out
  );
  check(
    sc.scenarios[1].steps.startsWith("1. Click 'Patients'") && sc.tab === 'Patients',
    'sheets: scenarios carry their documented steps; #gid= selects the tab'
  );

  const before = state().tabs[0].rows;
  const resFile = path.join(TMP, 'w.json');
  fs.writeFileSync(
    resFile,
    JSON.stringify({
      results: [
        { id: 'TC-1', row: 2, status: 'Pass', comment: 'ignored' },
        { id: 'TC-3', row: 4, status: 'Fail', comment: 'Expected toast\nActual: none' },
        { id: 'TC-2', complete: false },
      ],
    })
  );
  const w = node('sheet.js', ['write', URL_, '-', resFile]);
  const after = state().tabs[0].rows;
  check(
    w.code === 0 && /Updated and verified 2 rows/.test(w.out),
    '18: Status/Comments write reports a verified update',
    w.out
  );
  check(
    after[1][7] === 'Pass' &&
      (after[1][9] || '') === '' &&
      after[3][7] === 'Fail' &&
      after[3][9] === 'Expected toast\nActual: none',
    '18: Pass -> no comment, Fail -> comment; bare dropdown values'
  );
  check(after[0][9] === 'Comments', '18: missing Comments header is added');
  const untouched = after.every((r, i) =>
    r.every((v, j) => j === 7 || j === 9 || v === (before[i] || [])[j])
  );
  check(
    untouched && after[3][8] === 'QA-77',
    '18: no other column changed (JIRA Link, Steps, Expected intact)'
  );
  check(after[2][7] === '', '11: incomplete result is not written to the sheet');

  fs.writeFileSync(resFile, JSON.stringify([{ id: 'TC-1', status: 'Passed' }]));
  const bad = node('sheet.js', ['write', URL_, '-', resFile]);
  check(
    bad.code === 1 && /not in dropdown/.test(bad.out),
    '18: status outside the dropdown is rejected'
  );

  resetSheet();
  const snap = fs.readFileSync(STATE, 'utf8');
  fs.writeFileSync(resFile, JSON.stringify([{ id: 'TC-1', status: 'Pass' }]));
  const au = node('sheet.js', ['write', URL_, '-', resFile], { FAKE_SHEETS_FAIL: 'auth' });
  check(
    au.code === 1 &&
      /BLOCKED \(Google Sheets\): Google auth expired/.test(au.out) &&
      fs.readFileSync(STATE, 'utf8') === snap,
    '17: auth failure -> specific blocker, nothing written',
    au.out
  );
  const nw = node('sheet.js', ['tabs', URL_], { FAKE_SHEETS_FAIL: 'network' });
  check(
    nw.code === 1 && /cannot reach the Google Sheets API/.test(nw.out),
    '17: connection failure -> specific blocker',
    nw.out
  );
  const dr = node('sheet.js', ['write', URL_, '-', resFile], { FAKE_SHEETS_FAIL: 'drop' });
  check(
    dr.code === 1 && /NOT verified/.test(dr.out),
    '17: write that does not land is reported as NOT verified (never claimed)',
    dr.out
  );

  const dup = ROWS();
  dup.push(['TC-1', 'Login', 'Duplicate row', '', '', '', '', '', '']);
  resetSheet(dup);
  const dw = node('sheet.js', ['write', URL_, '-', resFile]);
  check(
    /more than one row/.test(dw.out) && state().tabs[0].rows[1][7] === '',
    '16: duplicate scenario ID is never written',
    dw.out
  );
}

// ===== 4. Google Sheets only =====
{
  const xl = node('sheet.js', ['tabs', path.join(TMP, 'scenarios.xlsx')]);
  check(
    xl.code === 1 && /Google Sheets only/.test(xl.out),
    '20: a local .xlsx is refused with a clear message',
    xl.out
  );
  const local = path.join(TMP, 'book.ods');
  fs.writeFileSync(local, 'x');
  check(
    /Google Sheets only/.test(node('sheet.js', ['read', local, 'Tab']).out),
    '20: any local workbook file is refused'
  );
  const files = [
    'sheet.js',
    'session.js',
    'kit.js',
    'results.js',
    'steps.js',
    'report.js',
    'failed-json.js',
  ].map((f) => fs.readFileSync(path.join(SR, f), 'utf8'));
  check(
    !files.some((s) => /require\(['"]xlsx['"]\)|XLSX\.|xlLoad|xlWrite/.test(s)),
    '20: no xlsx code path left in the scenario-runner scripts'
  );
  const docs = [
    '_sdet/agents/scenario-runner-agent.yaml',
    '_sdet/knowledge/scenario-runner-agent.md',
    '_sdet/workflows/run-scenario-sheet/workflow.yaml',
    '_sdet/workflows/run-scenario-sheet/instructions.md',
    '_sdet/workflows/run-scenario-sheet/checklist.md',
    '.claude/skills/scenario-runner-agent/SKILL.md',
    '.claude/commands/scenario-runner-agent.md',
    'automation/scripts/scenario-runner/APP-NOTES.md',
  ];
  // A line may mention .xlsx only to forbid it (never / refused / not accepted).
  const offers = (text) =>
    text
      .split('\n')
      .some((l) => /\.xlsx/i.test(l) && !/never|refus|not accepted|no local/i.test(l));
  const offenders = docs.filter((d) => offers(fs.readFileSync(path.join(REPO, d), 'utf8')));
  check(!offenders.length, '20: agent docs offer no .xlsx input path', offenders.join(', '));
  const pc = fs.readFileSync(path.join(REPO, 'project-context.md'), 'utf8');
  const section = pc.slice(
    pc.indexOf('## Scenario Runner'),
    pc.indexOf('\n## ', pc.indexOf('## Scenario Runner') + 5)
  );
  check(
    !/\.xlsx path/i.test(section),
    '20: project-context Scenario Runner section has no .xlsx option'
  );
}

// ===== 5. Step maintenance =====
resetSheet();
node('sheet.js', ['read', URL_, '-', path.join(RUN, 'scenarios.json')]);
{
  const cmp = steps.compareSteps(
    ["Click 'Patients' in the top menu", 'Type the name in Search'],
    ['Open Patients from the left menu', 'Click the Filters toggle', 'Type the name in Search']
  );
  check(
    cmp.discrepancy && cmp.missingInSheet.length >= 1 && cmp.pairs[1].kind === 'match',
    'steps: comparison flags changed/missing steps (heuristic)'
  );
  check(
    JSON.stringify(steps.parseSteps('1. Open X 2. Click Y 3) Save')) ===
      '["Open X","Click Y","Save"]',
    'steps: inline numbered steps parsed'
  );
  check(
    steps.formatSteps(['A', 'B'], '1. old\n2. old') === '1. A\n2. B',
    'steps: proposed steps keep the sheet numbering style'
  );

  const store = results.open(RUN);
  // TC-2: passes, but the documented route is outdated (menu moved) — verified on the UI.
  const passAttempt = att(1, null, [P('Row shows the name', 'passed')], {
    observedSteps: [
      { n: 1, step: 'Open Patients from the left menu', ok: true },
      { n: 2, step: 'Type the name in Search', ok: true },
    ],
  });
  store.put(D.finalize({ row: 3, id: 'TC-2', title: 'Search a patient by name' }, [passAttempt]));
  // TC-1 blocked by readiness: a proposal must be refused.
  store.put(
    D.finalize({ row: 2, id: 'TC-1', title: 'Sign in' }, [
      att(1, C.PAGE_NOT_READY, [P('Dashboard', 'error', { category: C.PAGE_NOT_READY })], {
        setup: { ok: false, category: C.PAGE_NOT_READY },
      }),
    ])
  );
  // TC-3 genuine defect, steps correct.
  store.put(
    D.finalize({ row: 4, id: 'TC-3', title: 'Archive a patient' }, [
      att(
        1,
        C.ASSERTION_FAILURE,
        [
          P('Archived toast', 'failed', {
            category: C.ASSERTION_FAILURE,
            expected: 'Patient archived',
            actual: '(no new message within 8000 ms)',
          }),
        ],
        {
          evidence: [EV],
          diagnostics: {
            url: 'https://qa.example.test/patients/17',
            title: 'Patient',
            consoleErrors: ['TypeError: cannot read properties of undefined (archive)'],
            failedRequests: [],
            httpErrors: ['500 POST https://qa.example.test/api/patients/17/archive'],
          },
        }
      ),
    ])
  );

  const prop = (o) => {
    const f = path.join(TMP, `prop-${o.id}.json`);
    fs.writeFileSync(f, JSON.stringify(o));
    return node('steps.js', ['propose', RUN, f]);
  };
  const p1 = prop({
    id: 'TC-1',
    proposedSteps: ['Open login'],
    changes: [{ type: 'outdated', reason: 'guess' }],
    evidence: [EV],
    expectedStillValid: true,
  });
  check(
    /Update blocked — workflow not verified \(PAGE_NOT_READY\)/.test(p1.out),
    '12: no step rewrite from a timeout / not-ready run (manual review)',
    p1.out
  );

  const p2 = prop({
    id: 'TC-2',
    proposedSteps: ['Open Patients from the left menu', 'Type the name in Search'],
    changes: [
      {
        type: 'wrong-route',
        detail: 'Patients moved from the top menu to the left menu',
        reason: 'Top menu no longer has Patients (seen on the UI)',
      },
    ],
    evidence: [EV],
    expectedStillValid: true,
  });
  const u2 = steps.read(RUN).updates.find((u) => u.id === 'TC-2');
  check(
    /Update proposed/.test(p2.out) &&
      u2.verifiedBy.attempt === 1 &&
      u2.originalText.startsWith("1. Click 'Patients'"),
    '12: outdated steps on a verified workflow -> Update proposed with evidence',
    p2.out
  );
  check(
    store.get('TC-2').status === 'Pass',
    '12: execution stays Pass — outdated steps never make a scenario Fail'
  );

  check(
    /No change needed/.test(node('steps.js', ['nochange', RUN, 'TC-3']).out),
    '13: genuine defect with correct steps -> No change needed'
  );
  check(
    store.get('TC-3').status === 'Fail' &&
      steps.read(RUN).updates.find((u) => u.id === 'TC-3').maintenance === 'No change needed',
    '13: execution Fail and maintenance tracked separately'
  );

  const missingNote = node('steps.js', ['decide', RUN, 'TC-2', 'approve']);
  check(
    missingNote.code === 1 && /--note/.test(missingNote.out),
    "approval: a decision needs the user's words as evidence"
  );

  // Rejected -> sheet untouched
  node('steps.js', ['decide', RUN, 'TC-2', 'reject', '--note', 'No, keep the current wording']);
  approve();
  const snap = fs.readFileSync(STATE, 'utf8');
  const rj = node('sheet.js', ['steps', URL_, '-', path.join(RUN, 'step-updates.json')]);
  check(
    rj.code === 0 &&
      fs.readFileSync(STATE, 'utf8') === snap &&
      steps.read(RUN).updates.find((u) => u.id === 'TC-2').maintenance === 'Update rejected',
    '14: rejected update -> sheet unchanged, status Update rejected',
    rj.out
  );

  // Re-propose and approve, but no approval flag -> blocked, nothing written
  fs.writeFileSync(
    path.join(RUN, 'step-updates.json'),
    JSON.stringify({ updates: steps.read(RUN).updates.filter((u) => u.id !== 'TC-2') })
  );
  prop({
    id: 'TC-2',
    proposedSteps: ['Open Patients from the left menu', 'Type the name in Search'],
    changes: [{ type: 'wrong-route', reason: 'menu moved' }],
    evidence: [EV],
    expectedStillValid: true,
  });
  node('steps.js', ['decide', RUN, 'TC-2', 'approve', '--note', 'Yes, update TC-2']);
  unapprove();
  const nf = node('sheet.js', ['steps', URL_, '-', path.join(RUN, 'step-updates.json')]);
  check(
    nf.code === 1 &&
      /no fresh step-update approval/.test(nf.out) &&
      fs.readFileSync(STATE, 'utf8') === snap,
    'approval gate: approved entry without the approval flag -> nothing written',
    nf.out
  );
  approve('TC-99');
  const other = node('sheet.js', ['steps', URL_, '-', path.join(RUN, 'step-updates.json')]);
  check(
    other.code === 1 &&
      /approval for TC-2/.test(other.out) &&
      fs.readFileSync(STATE, 'utf8') === snap,
    'approval gate: flag approving other IDs does not authorize TC-2',
    other.out
  );

  // Dry run writes nothing
  approve('TC-2');
  const dry = node('sheet.js', [
    'steps',
    URL_,
    '-',
    path.join(RUN, 'step-updates.json'),
    '--dry-run',
  ]);
  check(
    /DRY RUN/.test(dry.out) &&
      /TC-2 -> row 3, column 5/.test(dry.out) &&
      fs.readFileSync(STATE, 'utf8') === snap,
    'steps: dry run shows the exact cell and writes nothing',
    dry.out
  );

  // 16: someone inserts a row above before the write -> resolved by ID to the new row
  const moved = ROWS();
  moved.splice(1, 0, [
    'TC-0',
    'Login',
    'New scenario inserted by a colleague',
    '',
    '1. Something',
    'x',
    'Low',
    '',
    '',
  ]);
  resetSheet(moved);
  const before = JSON.parse(JSON.stringify(state().tabs[0].rows));
  const ok = node('sheet.js', ['steps', URL_, '-', path.join(RUN, 'step-updates.json')]);
  const after = state().tabs[0].rows;
  const changed = [];
  after.forEach((r, i) =>
    r.forEach((v, j) => v !== (before[i] || [])[j] && changed.push(`${i + 1}:${j + 1}`))
  );
  check(
    ok.code === 0 && /Written \+ verified:\s+TC-2 \(row 4\)/.test(ok.out),
    '16: row moved -> written to the row that now holds TC-2',
    ok.out
  );
  check(
    changed.join() === '4:5' &&
      after[3][4] === '1. Open Patients from the left menu\n2. Type the name in Search',
    '15: only the Steps cell of the matching ID changed',
    changed.join()
  );
  const u = steps.read(RUN).updates.find((x) => x.id === 'TC-2');
  check(
    u.maintenance === 'Updated successfully' && u.sheetWrite.verified,
    '15: update marked Updated successfully only after read-back'
  );
  check(
    !fs.existsSync(path.join(FLAGS, '.steps-approved')),
    'approval gate: the approval flag is consumed by the write'
  );
  check(
    fs
      .readFileSync(path.join(LOGS, fs.readdirSync(LOGS)[0]), 'utf8')
      .includes('"event":"step_update"'),
    'audit: step update logged to the governance run log'
  );

  // Uncertain earlier write: entry stuck at pending, cell already holds the proposal -> verified, not rewritten
  const data = steps.read(RUN);
  data.updates.find((x) => x.id === 'TC-2').sheetWrite = { status: 'pending', row: 4 };
  fs.writeFileSync(path.join(RUN, 'step-updates.json'), JSON.stringify(data));
  const calls = state().calls.batchUpdate;
  const again = node('sheet.js', ['steps', URL_, '-', path.join(RUN, 'step-updates.json')]);
  check(
    /Already present \(verified\):\s+TC-2/.test(again.out) && state().calls.batchUpdate === calls,
    '12: uncertain prior write is verified against the cell, not repeated',
    again.out
  );

  // Row deleted / cell edited by someone / write error
  const mk = (id, original) => ({
    id,
    title: id,
    originalText: original,
    proposedText: '1. New step',
    maintenance: 'Update approved',
    approval: { status: 'approved', at: new Date().toISOString(), note: 'yes' },
    sheetWrite: { status: 'not-started' },
  });
  resetSheet();
  const f2 = path.join(TMP, 'ups.json');
  fs.writeFileSync(
    f2,
    JSON.stringify({ updates: [mk('TC-99', 'x'), mk('TC-1', '1. Something else entirely')] })
  );
  const bl = node('sheet.js', ['steps', URL_, '-', f2]);
  const bj = JSON.parse(fs.readFileSync(f2, 'utf8')).updates;
  check(
    /TC-99: scenario ID no longer in the sheet/.test(bl.out) &&
      bj[0].maintenance === 'Update blocked',
    '16: row deleted before the write -> Update blocked',
    bl.out
  );
  check(
    /TC-1: Steps cell changed since the proposal/.test(bl.out) &&
      state().tabs[0].rows[1][4].startsWith('1. Open the login page'),
    'steps: cell edited by someone else -> blocked, their text kept'
  );

  resetSheet();
  fs.writeFileSync(
    f2,
    JSON.stringify({
      updates: [
        mk('TC-1', '1. Open the login page\n2. Enter email and password\n3. Click Sign in'),
      ],
    })
  );
  approve('TC-1');
  const we = node('sheet.js', ['steps', URL_, '-', f2], { FAKE_SHEETS_FAIL: 'write' });
  const wj = JSON.parse(fs.readFileSync(f2, 'utf8')).updates[0];
  check(
    we.code === 1 &&
      wj.sheetWrite.status === 'failed' &&
      wj.maintenance === 'Update blocked' &&
      !/Written \+ verified:\s+TC/.test(we.out),
    '17: write error -> failed + Update blocked, success never claimed',
    we.out
  );
  approve('TC-1');
  const dropped = node('sheet.js', ['steps', URL_, '-', f2], { FAKE_SHEETS_FAIL: 'drop' });
  check(
    dropped.code === 1 && /read-back mismatch/.test(dropped.out),
    '17: write that does not land is caught by read-back',
    dropped.out
  );
}

// ===== 6. Reports =====
{
  const rp = node('report.js', [RUN, '--failed']);
  const md = fs.readFileSync(path.join(RUN, 'report.md'), 'utf8');
  check(rp.code === 0, 'report: builds and reconciles', rp.out);
  check(
    /## 1\. Execution outcomes/.test(md) && /## 7\. Scenario-step maintenance/.test(md),
    '19: execution and step-maintenance reported in separate sections'
  );
  check(
    /\| Fail \| 1 \|/.test(md) &&
      /\| Unable to Execute \| 1 \|/.test(md) &&
      /\| Pass \| 1 \|/.test(md) &&
      /\| \*\*Total\*\* \| \*\*3\*\* \|/.test(md),
    '19: execution counts reconcile with the scenario total'
  );
  check(
    /\| Updated successfully \| 1 \|/.test(md) &&
      /\| No change needed \| 1 \|/.test(md) &&
      /\| Update blocked \| 1 \|/.test(md),
    '19: maintenance counts derived from step-updates.json'
  );
  check(
    /Sheet updated:\*\* yes, row 4, verified by read-back/.test(md) &&
      /Original steps/.test(md) &&
      /Proposed steps/.test(md),
    '19: maintenance section shows original/proposed steps and verified sheet write'
  );
  check(
    /\| Page not ready \| 1 \|/.test(md) &&
      /Confirmed application failures \(product defects\) \| 1 \|/.test(md),
    '19: diagnostics separate product defects from readiness blockers'
  );
  const fm = fs.readFileSync(path.join(RUN, 'failed-scenarios.md'), 'utf8');
  check(
    /## #TC-3 — Archive a patient/.test(fm) && !/## #TC-1/.test(fm),
    'failed summary: only confirmed application failures'
  );
  const fj = node('failed-json.js', [RUN]);
  const j = JSON.parse(fs.readFileSync(path.join(RUN, 'failed-scenarios.json'), 'utf8'));
  check(
    fj.code === 0 &&
      j.failed[0].id === 'TC-3' &&
      j.failed[0].diagnosis.startsWith('APPLICATION_FAILURE') &&
      j.failed[0].attempts === '1' &&
      /500 POST .*archive/.test(j.failed[0].httpErrors) &&
      /TypeError/.test(j.failed[0].consoleErrors) &&
      j.failed[0].pageUrl.startsWith('https://qa.example.test/patients/17') &&
      j.failed[0].failedRequests === 'none' &&
      /results\.json/.test(j.failed[0].results) &&
      j.failed[0].evidence.length === 1 &&
      j.failed[0].evidence[0].endsWith('TC-2-a1-row.png'),
    'failed-json: diagnosis, attempts, page URL, console/HTTP errors and evidence handed to the bug report agent',
    fj.out
  );

  const data = results.readFile(path.join(RUN, 'results.json'));
  data.results.find((r) => r.id === 'TC-3').diagnosis = C.PAGE_NOT_READY; // corrupt: Fail without a defect diagnosis
  fs.writeFileSync(path.join(RUN, 'results.json'), JSON.stringify(data));
  const bad = node('report.js', [RUN]);
  check(
    bad.code === 1 && /RECONCILIATION FAILED/.test(bad.out),
    'report: a Fail that is not a confirmed defect fails reconciliation',
    bad.out
  );
}

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${PASS} passed, ${FAIL} failed`);
process.exit(FAIL ? 1 : 0);
