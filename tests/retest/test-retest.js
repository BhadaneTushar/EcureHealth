#!/usr/bin/env node
/**
 * Tests for Gatekeeper's retest-sweep backbone (config validation, deployment/outcome evidence
 * rules, Jira approval gate + ledger, reports, notifications) — run from repo root:
 *   node tests/retest/test-retest.js
 *
 * Synthetic data only. Every CLI case runs in a throw-away fixture dir in the OS temp dir with its
 * own config, .env and outputs, so the repo is never touched. No Jira, no network: the CLI has no
 * Jira write path, and Google Chat uses an injected fake fetch.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const DIR = path.join(REPO, 'automation', 'scripts', 'retest');
const CLI = path.join(DIR, 'retest.js');
const { validateConfig, envHasCredentials } = require(path.join(DIR, 'lib', 'config.js'));
const { validateRecord, reconcile } = require(path.join(DIR, 'lib', 'model.js'));
const planLib = require(path.join(DIR, 'lib', 'plan.js'));
const { renderMarkdown, sheetsFor } = require(path.join(DIR, 'lib', 'report.js'));
const notify = require(path.join(DIR, 'lib', 'notify.js'));

let PASS = 0;
let FAIL = 0;
const fixtures = [];

function check(name, cond, detail) {
  if (cond) {
    PASS++;
    console.log(`ok   ${name}`);
  } else {
    FAIL++;
    console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`);
  }
}

const SECRET = 'Sup3r-Secret-Pw!';
const HOOK = 'https://chat.googleapis.com/v1/spaces/AAA/messages?key=k&token=SECRETTOKEN';
const GOOD_CONFIG = {
  JIRA_PROJECT_KEY: 'CLIN',
  QA_ENV_URL: 'https://qa.careplan-portal.test',
  QA_USERNAME: 'ravi.qa@careplan-portal.test',
  QA_PASSWORD: SECRET,
  FE_REPO_BRANCH: 'release/qa',
  BE_REPO_BRANCH: 'release/qa',
  GOOGLE_CHAT_WEBHOOK_URL: HOOK,
  FE_REPO_URL: 'https://git.careplan-portal.test/fe.git',
  BE_REPO_URL: 'https://git.careplan-portal.test/be.git',
  READY_FOR_TESTING_STATUS: 'Ready for Testing',
  PASS_TRANSITION: 'Done',
  FAIL_TRANSITION: 'Reopen',
};

function fixture(config = GOOD_CONFIG, envText = '') {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'retest-'));
  fixtures.push(d);
  fs.writeFileSync(path.join(d, 'config.json'), JSON.stringify(config));
  fs.writeFileSync(path.join(d, '.env'), envText);
  fs.mkdirSync(path.join(d, 'out'));
  const run = (...argv) => {
    const r = spawnSync(
      process.execPath,
      [
        CLI,
        ...argv,
        '--out',
        path.join(d, 'out'),
        '--config',
        path.join(d, 'config.json'),
        '--env',
        path.join(d, '.env'),
      ],
      { encoding: 'utf8' }
    );
    let json = null;
    try {
      json = JSON.parse(r.stdout);
    } catch {
      /* not json */
    }
    return { code: r.status, json, out: r.stdout + r.stderr };
  };
  const file = (name, obj) => {
    const f = path.join(d, name);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, typeof obj === 'string' ? obj : JSON.stringify(obj));
    return f;
  };
  return { d, run, file };
}

const DEPLOYED = {
  state: 'DEPLOYED',
  commits: [{ repo: 'fe', sha: 'a1b2c3d', branch: 'release/qa' }],
  evidence: [
    {
      type: 'build_info',
      qaEnvironment: true,
      detail: 'QA /build-info lists a1b2c3d (build 2026.10.19.3)',
    },
  ],
};
const ORIGINAL = {
  reproSteps: ['Open Care Plans', 'Add goal "Reduce HbA1c below 7%"', 'Click Save'],
  expected: 'Goal is saved and shown in the care plan list',
  actual: 'Spinner never stops; goal not saved',
};

function rec(key, outcome, over = {}, ev) {
  return {
    key,
    summary: `Care plan goal save (${key})`,
    original: ORIGINAL,
    deployment: DEPLOYED,
    evidence: ev || [],
    retest: {
      outcome,
      executedAt: '2026-10-20T07:00:00Z',
      actualResult: 'Goal saved and listed',
      originalDefectReproduced: false,
      expectedBehaviorVerified: true,
      ...(over.retest || {}),
    },
    regression: over.regression || {
      checksPerformed: [{ area: 'Care plan list', result: 'OK' }],
      checksNotPerformed: [
        { area: 'Provider portal goals widget', reason: 'no provider test account' },
      ],
    },
    ...(over.top || {}),
  };
}

// ---------------------------------------------------------------- 1–2: prerequisites & config
{
  const f = fixture({ ...GOOD_CONFIG, JIRA_PROJECT_KEY: '' });
  const r = f.run('init', '--tickets', f.file('t.json', { selected: [{ key: 'CLIN-1' }] }));
  check(
    '1. missing mandatory prerequisite stops before any ticket is processed',
    r.code === 2 && !fs.existsSync(path.join(f.d, 'out', 'runs')),
    r.out
  );

  const none = fixture();
  fs.rmSync(path.join(none.d, 'config.json'));
  const r2 = none.run('config');
  check(
    '1b. missing config file reports the prerequisite and its fix',
    r2.code === 2 && /not found/.test(r2.json.error) && /protected/.test(r2.json.fix),
    r2.out
  );

  const v = validateConfig({
    ...GOOD_CONFIG,
    FE_REPO_BRANCH: '',
    QA_ENV_URL: 'qa-portal',
    JIRA_JQL: 'project = CLIN AND status = "Ready for Testing',
  });
  check(
    '2. incomplete branch mapping reported, not guessed',
    v.errors.some((e) => /FE repo mapping is incomplete/.test(e)) && v.values.repos.FE === undefined
  );
  check(
    '2b. invalid URL and invalid JQL reported',
    v.errors.some((e) => /QA_ENV_URL is not a valid/.test(e)) &&
      v.errors.some((e) => /unbalanced double quotes/.test(e))
  );
  const ph = validateConfig({
    ...GOOD_CONFIG,
    GOOGLE_CHAT_WEBHOOK_URL: 'REPLACE_WITH_ACTUAL_WEBHOOK_URL',
    PASS_TRANSITION: '',
    FAIL_TRANSITION: '',
  });
  check(
    '2c. placeholder webhook = optional integration skipped, not a blocker',
    ph.ok && ph.values.notificationsEnabled === false
  );
  check(
    '2d. unknown status mappings need confirmation, never invented',
    ph.needsConfirmation.some((n) => /PASS_TRANSITION/.test(n)) && ph.values.passTransition === null
  );
  const s = fixture().run('config');
  check(
    '2e. config summary never exposes password or webhook',
    s.code === 0 && !s.out.includes(SECRET) && !s.out.includes('SECRETTOKEN'),
    s.out
  );
  const noCreds = validateConfig(
    { ...GOOD_CONFIG, QA_USERNAME: '', QA_PASSWORD: '' },
    { envCredentials: envHasCredentials('TEST_ADMIN_EMAIL=a@b.test\nTEST_ADMIN_PASSWORD=x') }
  );
  check(
    '2f. .env role credentials satisfy the auth prerequisite',
    noCreds.ok,
    noCreds.errors.join('; ')
  );
}

// ---------------------------------------------------------------- 3–4: selection & no tickets
{
  const f = fixture();
  const r = f.run('init', '--tickets', f.file('t.json', { selected: [] }));
  check(
    '4b. empty ticket query stops cleanly with no report',
    r.code === 3 && !fs.existsSync(path.join(f.d, 'out', 'runs')),
    r.out
  );
  const r2 = f.run(
    'init',
    '--run',
    'r1',
    '--tickets',
    f.file('t2.json', {
      selected: [{ key: 'CLIN-1' }, { key: 'CLIN-2' }],
      excluded: [{ key: 'CLIN-3', reason: 'awaiting data refresh' }],
    })
  );
  check(
    '4. user exclusions recorded separately from selection',
    r2.code === 0 && r2.json.selected === 2 && r2.json.excluded === 1,
    r2.out
  );
  const rx = f.run(
    'record',
    '--run',
    'r1',
    '--file',
    f.file('x.json', rec('CLIN-3', 'NOT TESTED'))
  );
  check('4c. excluded ticket cannot be retested', rx.code === 2, rx.out);
}

// ---------------------------------------------------------------- 5–6: deployment
{
  const codeOnly = validateRecord(
    rec('CLIN-5', 'NOT TESTED', {
      top: {
        deployment: {
          state: 'DEPLOYED',
          evidence: [{ type: 'branch_contains_commit', detail: 'a1b2c3d on release/qa' }],
        },
      },
    })
  );
  check(
    '5. commit merged to branch but no QA deploy evidence is NOT accepted as DEPLOYED',
    codeOnly.errors.some((e) => /does not prove the fix is in QA/.test(e))
  );
  const unknownPass = validateRecord(
    rec('CLIN-6', 'PASS', {
      top: { deployment: { state: 'UNKNOWN', reason: 'no linked commit' } },
    }),
    { exists: () => true }
  );
  check(
    '6. UNKNOWN deployment cannot carry a retest result',
    unknownPass.errors.some((e) => /requires deployment.state DEPLOYED/.test(e))
  );
  const unknownOk = validateRecord(
    rec('CLIN-6', 'NOT TESTED', {
      top: { deployment: { state: 'UNKNOWN', reason: 'no linked commit' } },
    })
  );
  check(
    '6b. UNKNOWN + NOT TESTED with a reason is accepted',
    unknownOk.errors.length === 0,
    unknownOk.errors.join('; ')
  );
}

// ---------------------------------------------------------------- 8–11: outcomes
{
  const ex = { exists: () => true };
  const pageLoad = validateRecord(
    rec('CLIN-8', 'PASS', { retest: { expectedBehaviorVerified: false } }, ['shot.png']),
    ex
  );
  check(
    '8. PASS without verified expected behaviour is refused',
    pageLoad.errors.some((e) => /expectedBehaviorVerified/.test(e))
  );
  const noEv = validateRecord(rec('CLIN-8', 'PASS'), { exists: () => false });
  check(
    '8b. PASS without evidence on disk is refused',
    noEv.errors.some((e) => /evidence file/.test(e))
  );
  const good = validateRecord(rec('CLIN-8', 'PASS', {}, ['shot.png']), ex);
  check(
    '8c. PASS with original steps, verified behaviour and evidence is accepted',
    good.errors.length === 0,
    good.errors.join('; ')
  );
  const fail = validateRecord(
    rec('CLIN-9', 'FAIL', { retest: { originalDefectReproduced: false } }, ['shot.png']),
    ex
  );
  check(
    '9. FAIL requires the original defect to be reproduced',
    fail.errors.some((e) => /originalDefectReproduced: true/.test(e))
  );
  const regNo = validateRecord(rec('CLIN-10', 'REGRESSION', {}, ['shot.png']), ex);
  check(
    '10. REGRESSION without a separately described new defect is refused',
    regNo.errors.some((e) => /newDefects/.test(e))
  );
  const passWithReg = validateRecord(
    rec(
      'CLIN-10',
      'PASS',
      { regression: { checksPerformed: [{ area: 'Goals widget', result: 'FAILED' }] } },
      ['shot.png']
    ),
    ex
  );
  check(
    '10b. PASS with a failed regression check is refused',
    passWithReg.errors.some((e) => /record REGRESSION/.test(e))
  );
  const state = {
    tickets: {
      'CLIN-1': { key: 'CLIN-1', deployment: { state: 'DEPLOYED' }, retest: { outcome: 'PASS' } },
      'CLIN-2': {
        key: 'CLIN-2',
        deployment: { state: 'DEPLOYED' },
        retest: { outcome: 'BLOCKED' },
      },
      'CLIN-3': {
        key: 'CLIN-3',
        deployment: { state: 'UNKNOWN' },
        retest: { outcome: 'NOT TESTED' },
      },
      'CLIN-4': { key: 'CLIN-4', deployment: { state: 'NOT_DEPLOYED' } },
      'CLIN-5': { key: 'CLIN-5', excluded: true },
    },
  };
  const t = reconcile(state);
  check(
    '11. BLOCKED / NOT TESTED / UNKNOWN / NOT_DEPLOYED never counted as PASS',
    t.outcomes.PASS === 1 &&
      t.outcomes.BLOCKED === 1 &&
      t.outcomes['NOT TESTED'] === 2 &&
      t.deployment.UNKNOWN === 1 &&
      t.deployment.NOT_DEPLOYED === 1 &&
      t.excluded === 1 &&
      t.reconciled,
    JSON.stringify(t)
  );
}

// ---------------------------------------------------------------- 7: login failure halts
{
  const f = fixture();
  f.run(
    'init',
    '--run',
    'h1',
    '--tickets',
    f.file('t.json', { selected: [{ key: 'CLIN-1' }, { key: 'CLIN-2' }] })
  );
  const shot = f.file('out/evidence/CLIN-1/fix-verified.png', 'png-bytes');
  f.run(
    'record',
    '--run',
    'h1',
    '--file',
    f.file('d.json', { key: 'CLIN-1', deployment: DEPLOYED })
  );
  const h = f.run(
    'halt',
    '--run',
    'h1',
    '--reason',
    'login_failure',
    '--detail',
    'QA login rejected'
  );
  const after = f.run(
    'record',
    '--run',
    'h1',
    '--file',
    f.file('p.json', rec('CLIN-1', 'PASS', {}, [shot]))
  );
  check(
    '7. QA login failure halts — no PASS/FAIL can be recorded afterwards',
    h.code === 0 && after.code === 2 && /halted/.test(after.out),
    after.out
  );
  const pv = f.run('preview', '--run', 'h1');
  check(
    '7b. halted sweep proposes no Jira transitions for untested tickets',
    pv.code === 0 && pv.json.ops.length === 0,
    pv.out
  );
  const rp = f.run('report', '--run', 'h1');
  const md = fs.readFileSync(path.join(f.d, 'out', path.basename(rp.json.markdown)), 'utf8');
  check(
    '7c. partial report marks the sweep INCOMPLETE',
    rp.json.status === 'INCOMPLETE' &&
      /INCOMPLETE — halted: login_failure/.test(md) &&
      !md.includes(SECRET),
    rp.out
  );
}

// ---------------------------------------------------------------- 12–20: Jira gate, ledger, reports, notify
{
  const f = fixture();
  f.run(
    'init',
    '--run',
    'j1',
    '--tickets',
    f.file('t.json', {
      selected: ['CLIN-11', 'CLIN-12', 'CLIN-13', 'CLIN-14', 'CLIN-15'].map((key) => ({ key })),
    })
  );
  const ev = (k, n) => f.file(`out/evidence/${k}/${n}`, `${k}-${n}`);
  const recs = [
    rec('CLIN-11', 'PASS', {}, [
      ev('CLIN-11', 'fix-verified.png'),
      'out/evidence/CLIN-11/missing.png',
    ]),
    rec(
      'CLIN-12',
      'FAIL',
      {
        retest: {
          originalDefectReproduced: true,
          expectedBehaviorVerified: false,
          actualResult: 'Spinner never stops',
        },
      },
      [ev('CLIN-12', 'bug-still-present.png')]
    ),
    rec(
      'CLIN-13',
      'REGRESSION',
      {
        regression: {
          checksPerformed: [{ area: 'Goals widget', result: 'FAILED' }],
          newDefects: [
            {
              title: 'Goals widget shows duplicate goal',
              steps: ['Open dashboard'],
              expected: 'One goal',
              actual: 'Goal listed twice',
            },
          ],
        },
      },
      [ev('CLIN-13', 'regression-goals-widget.png')]
    ),
    rec('CLIN-14', 'BLOCKED', {
      retest: {
        blockedReason: 'No synthetic patient with an active care plan in QA',
        actualResult: '',
        executedAt: '',
      },
    }),
    {
      key: 'CLIN-15',
      deployment: {
        state: 'NOT_DEPLOYED',
        reason: 'build-info shows build 2026.10.18.1 without a1b2c3d',
        evidence: [{ type: 'build_info', qaEnvironment: true, detail: 'build 2026.10.18.1' }],
      },
    },
  ];
  // run evidence paths relative to the fixture, as the CLI resolves against its cwd
  for (const r of recs)
    r.evidence = (r.evidence || []).map((p) => (path.isAbsolute(p) ? p : path.join(f.d, p)));
  for (const r of recs) {
    const x = f.run('record', '--run', 'j1', '--file', f.file(`r-${r.key}.json`, r));
    check(`setup: record ${r.key}`, x.code === 0, x.out);
  }
  for (const k of ['CLIN-11', 'CLIN-12', 'CLIN-13', 'CLIN-14'])
    f.run(
      'snapshot',
      '--run',
      'j1',
      '--ticket',
      k,
      '--status',
      'Ready for Testing',
      '--transitions',
      k === 'CLIN-12' ? 'Done' : 'Done,Reopen'
    );

  const pv = f.run('preview', '--run', 'j1');
  const ids = pv.json.ops.map((o) => o.id);
  check(
    '18. only verified evidence is proposed for attachment',
    ids.includes('CLIN-11:attach:fix-verified.png') && !ids.some((i) => /missing\.png/.test(i)),
    ids.join(', ')
  );
  check(
    '5.1 unavailable transition is not invented (CLIN-12 has no Reopen)',
    !ids.includes('CLIN-12:transition') &&
      pv.json.tickets.find((t) => t.key === 'CLIN-12').notes.some((n) => /not available/.test(n))
  );
  check('6c. NOT_DEPLOYED ticket gets no Jira ops', !ids.some((i) => i.startsWith('CLIN-15')));
  const preview = fs.readFileSync(pv.json.preview, 'utf8');
  check(
    '5.1 preview shows the exact comment text and op hashes',
    /✅ Verified by QA Retest Agent/.test(preview) &&
      /\[gatekeeper-retest:j1\]/.test(preview) &&
      pv.json.ops.every((o) => preview.includes(o.hash))
  );

  let n = f.run('next-ops', '--run', 'j1');
  check(
    '12. no Jira op is executable before explicit approval',
    n.json.ready.length === 0 && n.json.notApproved.length === ids.length,
    n.out
  );
  const early = f.run(
    'mark-op',
    '--run',
    'j1',
    '--op',
    'CLIN-11:comment',
    '--status',
    'SUCCESS',
    '--verified',
    'x'
  );
  check('12b. recording a write for an unapproved op is refused', early.code === 2, early.out);

  const ap = f.run('approve', '--run', 'j1', '--all');
  check(
    '13. "all" excludes BLOCKED comments and new regression issues (explicit only)',
    !ap.json.approved.includes('CLIN-14:comment') &&
      !ap.json.approved.some((i) => i.includes('create_issue')),
    ap.out
  );
  n = f.run('next-ops', '--run', 'j1');
  check(
    '5.3 approved ops still wait for a post-approval status precheck',
    n.json.ready.length === 0 && n.json.needsPrecheck.includes('CLIN-11'),
    n.out
  );

  f.run('precheck', '--run', 'j1', '--ticket', 'CLIN-11', '--status', 'Ready for Testing');
  f.run('precheck', '--run', 'j1', '--ticket', 'CLIN-12', '--status', 'In Progress');
  n = f.run('next-ops', '--run', 'j1');
  const readyIds = n.json.ready.map((o) => o.id);
  check(
    '5.3 concurrent status change blocks that ticket',
    n.json.blocked.some((b) => b.id.startsWith('CLIN-12')) &&
      !readyIds.some((i) => i.startsWith('CLIN-12')),
    n.out
  );
  check(
    '5.3 transition waits until attachments + comment succeed',
    readyIds.includes('CLIN-11:comment') && !readyIds.includes('CLIN-11:transition'),
    readyIds.join(', ')
  );

  const m1 = f.run(
    'mark-op',
    '--run',
    'j1',
    '--op',
    'CLIN-11:attach:fix-verified.png',
    '--status',
    'SUCCESS',
    '--verified',
    'attachment id 10001 listed on issue'
  );
  const m2 = f.run('mark-op', '--run', 'j1', '--op', 'CLIN-11:comment', '--status', 'SUCCESS');
  check(
    '15. SUCCESS without verification evidence is downgraded to NOT VERIFIED',
    m1.json.status === 'SUCCESS' && m2.json.status === 'NOT VERIFIED',
    m2.out
  );
  n = f.run('next-ops', '--run', 'j1');
  check(
    '16. unverified comment keeps the transition from running',
    !n.json.ready.some((o) => o.id === 'CLIN-11:transition') &&
      n.json.ready.some((o) => o.id === 'CLIN-11:comment'),
    n.out
  );
  f.run(
    'mark-op',
    '--run',
    'j1',
    '--op',
    'CLIN-11:comment',
    '--status',
    'SUCCESS',
    '--verified',
    'comment 20001 contains run marker'
  );
  n = f.run('next-ops', '--run', 'j1');
  check(
    '15b. transition becomes ready once its dependencies are verified',
    n.json.ready.some((o) => o.id === 'CLIN-11:transition'),
    n.out
  );
  f.run(
    'mark-op',
    '--run',
    'j1',
    '--op',
    'CLIN-11:transition',
    '--status',
    'FAILED',
    '--verified',
    'transition API 400'
  );

  // 20. resume: completed ops are never offered again; re-marking does not duplicate.
  n = f.run('next-ops', '--run', 'j1');
  check(
    '20. resumed sweep never re-offers completed Jira ops',
    n.json.done.includes('CLIN-11:comment') &&
      !n.json.ready.some((o) => o.id === 'CLIN-11:comment'),
    n.out
  );
  const dup = f.run('mark-op', '--run', 'j1', '--op', 'CLIN-11:comment', '--status', 'FAILED');
  check(
    '20b. a SUCCESS op is not overwritten (no duplicate write recorded)',
    /already SUCCESS/.test(dup.json.note),
    dup.out
  );

  // 13b. changed content after approval needs re-approval.
  const st = JSON.parse(fs.readFileSync(path.join(f.d, 'out', 'runs', 'j1', 'state.json'), 'utf8'));
  st.tickets['CLIN-13'].retest.actualResult = 'Goal saved; widget duplicates it (edited)';
  fs.writeFileSync(path.join(f.d, 'out', 'runs', 'j1', 'state.json'), JSON.stringify(st));
  const pv2 = f.run('preview', '--run', 'j1');
  f.run('precheck', '--run', 'j1', '--ticket', 'CLIN-13', '--status', 'Ready for Testing');
  n = f.run('next-ops', '--run', 'j1');
  check(
    '13b. content changed after approval requires re-approval',
    pv2.json.staleApprovals.includes('CLIN-13:comment') &&
      n.json.needsReapproval.includes('CLIN-13:comment'),
    n.out
  );

  // 13c. partial approval by op id; rejection writes nothing.
  const g = fixture();
  g.run('init', '--run', 'p1', '--tickets', g.file('t.json', { selected: [{ key: 'CLIN-21' }] }));
  const shot = g.file('out/evidence/CLIN-21/fix-verified.png', 'x');
  g.run('record', '--run', 'p1', '--file', g.file('r.json', rec('CLIN-21', 'PASS', {}, [shot])));
  g.run(
    'snapshot',
    '--run',
    'p1',
    '--ticket',
    'CLIN-21',
    '--status',
    'Ready for Testing',
    '--transitions',
    'Done'
  );
  g.run('preview', '--run', 'p1');
  const rej = g.run('approve', '--run', 'p1', '--reject');
  check('13c. rejected proposal approves nothing', rej.json.approved.length === 0);
  const part = g.run('approve', '--run', 'p1', '--ops', 'CLIN-21:comment');
  g.run('precheck', '--run', 'p1', '--ticket', 'CLIN-21', '--status', 'Ready for Testing');
  const pn = g.run('next-ops', '--run', 'p1');
  check(
    '13d. partial approval executes only the approved op',
    part.json.approved.length === 1 &&
      pn.json.ready.map((o) => o.id).join() === 'CLIN-21:comment' &&
      pn.json.notApproved.includes('CLIN-21:transition'),
    pn.out
  );

  // 17–18. reports reconcile; missing evidence surfaced.
  const rp = f.run('report', '--run', 'j1');
  const mdPath = path.join(f.d, 'out', path.basename(rp.json.markdown));
  const md = fs.readFileSync(mdPath, 'utf8');
  const t = rp.json.totals;
  check(
    '17. totals reconcile (5 selected = 1 PASS + 1 FAIL + 1 REGRESSION + 1 BLOCKED + 1 NOT TESTED)',
    t.reconciled &&
      t.selected === 5 &&
      t.outcomes.PASS === 1 &&
      t.outcomes.FAIL === 1 &&
      t.outcomes.REGRESSION === 1 &&
      t.outcomes.BLOCKED === 1 &&
      t.outcomes['NOT TESTED'] === 1 &&
      t.deployment.NOT_DEPLOYED === 1,
    JSON.stringify(t)
  );
  check(
    '18b. missing evidence file is reported, not assumed',
    /Missing Evidence:\*\* .*missing\.png/.test(md)
  );
  check(
    '16b. partial Jira result reported per ticket',
    /\| CLIN-11 \|[^\n]*\| PARTIAL \|/.test(md),
    md.split('\n').find((l) => l.startsWith('| CLIN-11'))
  );
  const stateNow = JSON.parse(
    fs.readFileSync(path.join(f.d, 'out', 'runs', 'j1', 'state.json'), 'utf8')
  );
  const res = renderMarkdown(
    stateNow,
    JSON.parse(fs.readFileSync(path.join(f.d, 'out', 'runs', 'j1', 'plan.json'), 'utf8'))
  );
  const sheets = sheetsFor(res);
  const xlsxOutcomes = sheets['Ticket Details']
    .filter((r) => r.Selection === 'Selected')
    .map((r) => `${r.Ticket}:${r['Retest Outcome']}`)
    .sort();
  const stateOutcomes = Object.values(stateNow.tickets)
    .map((x) => `${x.key}:${(x.retest || {}).outcome || 'NOT TESTED'}`)
    .sort();
  check(
    '17b. XLSX rows and Markdown come from the same records',
    JSON.stringify(xlsxOutcomes) === JSON.stringify(stateOutcomes)
  );
  if (rp.json.xlsx) {
    const x = path.join(REPO, rp.json.xlsx);
    check(
      '17c. XLSX reported only when it exists on disk',
      fs.existsSync(x) && fs.statSync(x).size > 0,
      rp.json.xlsx
    );
  } else {
    check(
      '17c. XLSX not generated → limitation stated, no file claimed',
      /NOT generated/.test(md) && !!rp.json.xlsxNote,
      rp.out
    );
  }
  check(
    'report contains follow-up recommendations only',
    /report-bugs/.test(md) && /write-automation-tests/.test(md) && /recommendations only/.test(md)
  );
  check('reports never contain secrets', !md.includes(SECRET) && !md.includes('SECRETTOKEN'));
}

// ---------------------------------------------------------------- 19: notifications
(async () => {
  const state = {
    runId: 'n1',
    tickets: {
      'CLIN-1': { key: 'CLIN-1', deployment: { state: 'DEPLOYED' }, retest: { outcome: 'PASS' } },
    },
  };
  const totals = reconcile(state);
  const text = notify.summaryText(
    state,
    totals,
    'COMPLETED',
    'outputs/retest-agent/retest-report-2026-10-20.md',
    null
  );
  let sent = '';
  const ok = await notify.send(HOOK, `${text}\n${SECRET}`, {
    secrets: [SECRET],
    fetchImpl: async (u, o) => ((sent = o.body), { ok: true, status: 200 }),
  });
  check(
    '19. delivered only on HTTP 2xx, with secrets redacted',
    ok.result === 'DELIVERED' && !sent.includes(SECRET) && !sent.includes('SECRETTOKEN')
  );
  const bad = await notify.send(HOOK, text, {
    fetchImpl: async () => ({ ok: false, status: 500 }),
  });
  const thrown = await notify.send(HOOK, text, {
    fetchImpl: async () => {
      throw new Error(`connect ECONNREFUSED ${HOOK}`);
    },
  });
  check(
    '19b. failed notification reported as FAILED without leaking the webhook',
    bad.result === 'FAILED' && thrown.result === 'FAILED' && !thrown.detail.includes('SECRETTOKEN')
  );
  const skip = await notify.send(null, text);
  check('19c. unconfigured webhook is SKIPPED, not failed', skip.result === 'SKIPPED');

  const f = fixture({ ...GOOD_CONFIG, GOOGLE_CHAT_WEBHOOK_URL: 'https://127.0.0.1:9/never' });
  f.run('init', '--run', 'n2', '--tickets', f.file('t.json', { selected: [{ key: 'CLIN-1' }] }));
  const before = f.run('status', '--run', 'n2').json.sweepStatus;
  const nr = f.run('notify', '--run', 'n2', '--kind', 'summary');
  const afterS = f.run('status', '--run', 'n2').json.sweepStatus;
  check(
    '19d. notification failure does not change the sweep outcome',
    nr.json.notification === 'FAILED' && before === afterS,
    nr.out
  );

  // 14. agent-guard preserved: the retest CLI has no Jira write path to bypass it.
  const src = [
    'retest.js',
    'lib/config.js',
    'lib/model.js',
    'lib/plan.js',
    'lib/report.js',
    'lib/notify.js',
  ]
    .map((p) => fs.readFileSync(path.join(DIR, p), 'utf8'))
    .join('\n');
  check(
    '14. retest CLI contains no Jira HTTP calls (writes stay behind agent-guard)',
    !/atlassian|\/rest\/api|JIRA_API_TOKEN/.test(src.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, ''))
  );
  const guard = fs.readFileSync(path.join(REPO, '.claude', 'hooks', 'agent-guard.js'), 'utf8');
  check(
    '14b. agent-guard Jira write gate still present',
    /Jira write API call blocked/.test(guard) && /\.jira-approved/.test(guard)
  );

  for (const d of fixtures) fs.rmSync(d, { recursive: true, force: true });
  console.log(`\n${PASS} passed, ${FAIL} failed`);
  process.exit(FAIL ? 1 : 0);
})();
