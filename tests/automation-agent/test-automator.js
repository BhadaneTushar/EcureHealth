#!/usr/bin/env node
/**
 * Tests for Automator's (automation-agent) backbone: mode routing, validation gate, framework profile and
 * file protection, spec parsing, syntax + real Playwright discovery, regression suites, failure
 * classification + bounded retries, the six-mode output contract, coverage reconciliation, bug-report
 * handoff, secret redaction and approval enforcement — run from repo root:
 *   node tests/automation-agent/test-automator.js
 *
 * Synthetic data only. Every CLI case runs against a throw-away fixture repo in the OS temp dir (copies of
 * the framework foundation files; node_modules is a junction to automation/node_modules, so Playwright
 * discovery is real). No browser is launched, no app is contacted, no Jira / notification path exists.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const DIR = path.join(REPO, 'automation', 'scripts', 'automation-agent');
const CLI = path.join(DIR, 'automator.js');
const { resolveMode, runGate, loadTestCases } = require(path.join(DIR, 'lib', 'inputs.js'));
const { scanFramework, checkPlannedWrites, diffBaseline } = require(
  path.join(DIR, 'lib', 'framework.js')
);
const { parseSpec, buildSuites } = require(path.join(DIR, 'lib', 'specs.js'));
const ex = require(path.join(DIR, 'lib', 'execution.js'));
const { reconcile, validateHandoff, MODE_REQUIREMENTS } = require(
  path.join(DIR, 'lib', 'contract.js')
);
const { makeRedactor, secretValues } = require(path.join(DIR, 'lib', 'redact.js'));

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

const SECRET = 'Wint3r-Harb0r-Pw!';
const HAS_PW = fs.existsSync(path.join(REPO, 'automation', 'node_modules', '@playwright', 'test'));

// ---------- synthetic inputs ----------
const scenariosJson = {
  title: 'Test Scenarios - Milestone 1',
  tabs: [
    {
      name: 'Provider Portal',
      rows: [
        { section: 'Client Intake' },
        {
          scenarioId: 'TS-INTAKE-001',
          userStory: 'US-004 · AC-004.1',
          scenario: 'Clinician completes client intake',
          automation: 'Automatable',
        },
        {
          scenarioId: 'TS-INTAKE-002',
          userStory: 'US-004 · AC-004.2',
          scenario: 'Intake rejects invalid date of birth',
          automation: 'Automatable',
        },
      ],
    },
  ],
};
const row = (id, over = {}) => ({
  id,
  module: 'New Client',
  userStories: ['US-004'],
  acIds: ['AC-004.1'],
  scenarioIds: ['TS-INTAKE-001'],
  source: 'scenario',
  priority: 'P1',
  automation: 'Yes',
  description: `Verify that intake ${id} behaves`,
  type: 'Functional',
  severity: 'S2',
  preconditions: 'Clinician Priya Raman is signed in to the Provider Portal on the Caseload page',
  testData: 'Client: Marcus Whitfield, DOB 1988-04-12',
  steps: [
    { action: 'Open New Client from Caseload' },
    { action: 'Enter the client details and save', expected: 'Toast "Client created"' },
  ],
  expectedResult: 'Marcus Whitfield appears in the caseload list with status Active',
  ...over,
});
const testcasesJson = {
  portal: 'Provider Portal',
  milestone: 'Milestone 1',
  mode: 'scenario-driven',
  tabs: [
    {
      name: 'Client Intake',
      rows: [
        row('TC-INTAKE-001'),
        row('TC-INTAKE-002', {
          scenarioIds: ['TS-INTAKE-002'],
          description: 'Verify that a future DOB is rejected',
          steps: [{ action: 'Enter DOB 2099-01-01 and save' }],
          expectedResult: 'Error "Date of birth cannot be in the future" under the DOB field',
        }),
        row('TC-INTAKE-003', {
          automation: 'Partial',
          description: 'Verify that the intake PDF matches the form',
          steps: [{ action: 'Download the intake PDF' }],
          expectedResult: 'PDF lists the saved demographics',
        }),
        row('TC-INTAKE-004', {
          automation: 'No',
          description: 'Verify the printed consent signature',
          steps: [{ action: 'Print and sign consent' }],
          expectedResult: 'Signed consent is scanned into the chart',
        }),
      ],
    },
  ],
};

// ---------- fixture repo ----------
function makeRepo({ specs = {}, pages = {}, env = true } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'automator-'));
  fixtures.push(root);
  const auto = path.join(root, 'automation');
  for (const f of [
    'package.json',
    'playwright.config.js',
    '.env.example',
    'pages/BasePage.js',
    'fixtures/test-data.js',
    'fixtures/auth.setup.js',
    'utils/helpers.js',
  ]) {
    fs.mkdirSync(path.dirname(path.join(auto, f)), { recursive: true });
    fs.copyFileSync(path.join(REPO, 'automation', f), path.join(auto, f));
  }
  fs.mkdirSync(path.join(auto, 'tests', 'e2e'), { recursive: true });
  if (HAS_PW)
    fs.symlinkSync(
      path.join(REPO, 'automation', 'node_modules'),
      path.join(auto, 'node_modules'),
      'junction'
    );
  if (env)
    fs.writeFileSync(
      path.join(auto, '.env'),
      `BASE_URL=http://localhost:4173\nTEST_USER_EMAIL=priya.raman@clinic-demo.test\nTEST_USER_PASSWORD=${SECRET}\n`
    );
  const inputs = path.join(root, 'outputs', 'test-case-agent', 'milestone-1');
  fs.mkdirSync(inputs, { recursive: true });
  fs.writeFileSync(
    path.join(inputs, 'testcases-Provider Portal-milestone-1.json'),
    JSON.stringify(testcasesJson, null, 2)
  );
  const sdir = path.join(root, 'outputs', 'test-scenario-agent', 'milestone-1');
  fs.mkdirSync(sdir, { recursive: true });
  fs.writeFileSync(
    path.join(sdir, 'scenarios-milestone-1.json'),
    JSON.stringify(scenariosJson, null, 2)
  );
  write(root, pages, specs);
  return root;
}
function write(root, pages = {}, specs = {}) {
  for (const [n, c] of Object.entries(pages))
    fs.writeFileSync(path.join(root, 'automation', 'pages', n), c);
  for (const [n, c] of Object.entries(specs)) {
    const f = path.join(root, 'automation', 'tests', 'e2e', n);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, c);
  }
}
function cli(root, ...argv) {
  const r = spawnSync(process.execPath, [CLI, ...argv, '--repo', root], {
    encoding: 'utf8',
    timeout: 240000,
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}
const TC_FILE = 'outputs/test-case-agent/milestone-1/testcases-Provider Portal-milestone-1.json';
const TS_FILE = 'outputs/test-scenario-agent/milestone-1/scenarios-milestone-1.json';

const PAGE = `const { BasePage } = require('./BasePage');

/** Client intake form on the Provider Portal caseload. */
class ClientIntakePage extends BasePage {
  constructor(page) {
    super(page);
    this.newClientButton = page.getByRole('button', { name: 'New Client' });
  }

  /** Open the intake form. */
  async open() {
    await this.goto('/caseload');
    await this.newClientButton.click();
  }
}

module.exports = { ClientIntakePage };
`;
const SPEC = `const { test, expect } = require('@playwright/test');
const { ClientIntakePage } = require('../../pages/ClientIntakePage');

test.describe('Client Intake @regression', () => {
  test('should list the client in the caseload when intake is saved @smoke', { annotation: { type: 'TC', description: 'TC-INTAKE-001' } }, async ({ page }) => {
    const intake = new ClientIntakePage(page);
    await intake.open();
    await expect(page).toHaveURL(/caseload/);
  });

  test('should reject the form when the date of birth is in the future', async ({ page }) => {
    test.info().annotations.push({ type: 'TC', description: 'TC-INTAKE-002' });
    const intake = new ClientIntakePage(page);
    await intake.open();
    await expect(page.getByText('Date of birth cannot be in the future')).toBeVisible();
  });

  test('should export the intake PDF when requested TC-INTAKE-003', async ({ page }) => {
    const intake = new ClientIntakePage(page);
    await intake.open();
    await expect(page).toHaveTitle(/Intake/);
  });
});
`;

// Playwright JSON report (reporter=json) for the SPEC above.
function pwReport(root, outcomes, { message = {}, evidence = true } = {}) {
  const rootDir = path.join(root, 'automation', 'tests');
  const shot = path.join(
    root,
    'automation',
    'test-results',
    'intake-chromium',
    'test-failed-1.png'
  );
  fs.mkdirSync(path.dirname(shot), { recursive: true });
  fs.writeFileSync(shot, 'png');
  const titles = [
    'should list the client in the caseload when intake is saved @smoke',
    'should reject the form when the date of birth is in the future',
    'should export the intake PDF when requested TC-INTAKE-003',
  ];
  const specs = titles.map((t, i) => {
    const o = outcomes[i];
    const status =
      o === 'passed'
        ? 'expected'
        : o === 'skipped'
          ? 'skipped'
          : o === 'flaky'
            ? 'flaky'
            : 'unexpected';
    const failed = status === 'unexpected';
    return {
      title: t,
      file: 'e2e/client-intake.spec.js',
      line: 5 + i * 7,
      tests: [
        {
          projectName: 'chromium',
          status,
          results: [
            {
              status: failed ? 'failed' : o === 'skipped' ? 'skipped' : 'passed',
              duration: 1200,
              errors: failed ? [{ message: message[i] || 'Error: something odd' }] : [],
              attachments:
                failed && evidence
                  ? [{ name: 'screenshot', contentType: 'image/png', path: shot }]
                  : [],
            },
          ],
        },
      ],
    };
  });
  return {
    config: { rootDir },
    suites: [
      {
        title: 'e2e/client-intake.spec.js',
        file: 'e2e/client-intake.spec.js',
        specs: [],
        suites: [{ title: 'Client Intake @regression', file: 'e2e/client-intake.spec.js', specs }],
      },
    ],
  };
}
function saveReport(root, name, report) {
  const f = path.join(root, name);
  fs.writeFileSync(f, JSON.stringify(report));
  return f;
}

try {
  // ===== 1. mode routing =====
  check(
    'mode routing: letters and menu codes resolve',
    ['A', 'B', 'C', 'D', 'E', 'F'].every((m) => resolveMode(m) === m) &&
      resolveMode('EX') === 'A' &&
      resolveMode('wa') === 'B' &&
      resolveMode('WF') === 'C' &&
      resolveMode('RC') === 'D' &&
      resolveMode('CH') === 'E' &&
      resolveMode('CG') === 'F'
  );
  check('mode routing: unknown mode is BLOCKED', runGate({ mode: 'Z' }).verdict === 'BLOCKED');

  // ===== 2. validation gate =====
  const root = makeRepo();
  const tcAbs = path.join(root, TC_FILE);
  const tsAbs = path.join(root, TS_FILE);
  const g = runGate({ mode: 'B', testCases: [tcAbs], scenarios: [tsAbs] });
  const st = Object.fromEntries(g.items.map((i) => [i.id, i.status]));
  check(
    'gate: good input is PARTIAL only because of the manual case',
    g.verdict === 'PARTIAL' &&
      st['TC-INTAKE-001'] === 'ready' &&
      st['TC-INTAKE-004'] === 'not-automatable',
    JSON.stringify(g.counts)
  );
  check('gate: partial feasibility counted', g.counts.partialFeasibility === 1);
  for (const m of ['D', 'E', 'F'])
    check(
      `gate: Mode ${m} uses CHECKPOINT 1 test cases`,
      runGate({ mode: m, testCases: [tcAbs], scenarios: [tsAbs] }).counts.ready === 3
    );
  check(
    'gate: no test cases → BLOCKED and recommends /test-case-agent',
    (() => {
      const x = runGate({ mode: 'B', testCases: [] });
      return x.verdict === 'BLOCKED' && x.issues.some((i) => /test-case-agent/.test(i.msg));
    })()
  );

  const bad = JSON.parse(JSON.stringify(testcasesJson));
  bad.tabs[0].rows.push(
    row('TC-INTAKE-005', { expectedResult: '', steps: [{ action: 'Save the form' }] }),
    row('TC-INTAKE-006', { expectedResult: 'works as expected' }),
    row('TC-INTAKE-001', { description: 'duplicate id' }),
    row('TC-INTAKE-007', { scenarioIds: ['TS-INTAKE-099'], description: 'orphan parent' }),
    row('TC-INTAKE-008', { preconditions: '', testData: '', description: 'gaps' }),
    row('TC-INTAKE-009', {
      source: 'story',
      scenarioIds: [],
      userStories: ['US-007'],
      description: 'story-driven',
    }),
    row('BAD-1', { description: 'bad id' }),
    row('TC-INTAKE-010', { steps: [] })
  );
  bad.tabs[0].rows.push({
    ...row('TC-INTAKE-011'),
    description: testcasesJson.tabs[0].rows[0].description,
  });
  const badFile = path.join(root, 'bad.json');
  fs.writeFileSync(badFile, JSON.stringify(bad));
  const gb = runGate({ mode: 'B', testCases: [badFile], scenarios: [tsAbs] });
  const it = (id) => gb.items.filter((i) => i.id === id);
  check(
    'gate: missing expected result blocks',
    it('TC-INTAKE-005')[0].status === 'blocked' &&
      /expected result/.test(it('TC-INTAKE-005')[0].errors.join())
  );
  check(
    'gate: vague expected result blocks',
    /not verifiable/.test(it('TC-INTAKE-006')[0].errors.join())
  );
  check(
    'gate: duplicate ID blocks the second copy',
    it('TC-INTAKE-001')[1].status === 'blocked' &&
      /duplicate test case ID/.test(it('TC-INTAKE-001')[1].errors.join())
  );
  check(
    'gate: unknown parent scenario breaks traceability',
    /broken traceability/.test(it('TC-INTAKE-007')[0].errors.join())
  );
  check(
    'gate: missing preconditions/test data are warnings, not invented',
    it('TC-INTAKE-008')[0].status === 'ready' && it('TC-INTAKE-008')[0].warnings.length === 2
  );
  check(
    'gate: story-driven case without scenario is allowed',
    it('TC-INTAKE-009')[0].status === 'ready'
  );
  check('gate: malformed ID blocks', it('BAD-1')[0].status === 'blocked');
  check('gate: no steps blocks', /actionable steps/.test(it('TC-INTAKE-010')[0].errors.join()));
  check(
    'gate: duplicate content is flagged',
    it('TC-INTAKE-011')[0].warnings.some((w) => /duplicate content of TC-INTAKE-001/.test(w))
  );
  const malformed = path.join(root, 'malformed.json');
  fs.writeFileSync(malformed, '{"tabs": [ broken');
  check(
    'gate: malformed JSON is an input error, BLOCKED',
    runGate({ mode: 'B', testCases: [malformed] }).verdict === 'BLOCKED'
  );
  check(
    'gate: missing input file is BLOCKED',
    runGate({ mode: 'B', testCases: [path.join(root, 'nope.json')] }).verdict === 'BLOCKED'
  );

  // Markdown rendered by the test-case agent parses to the same cases.
  const md = path.join(root, 'TestCases-Provider Portal-Milestone-1.md');
  spawnSync(
    process.execPath,
    [path.join(REPO, 'automation', 'scripts', 'test-case', 'gsheet.js'), 'md', tcAbs, md],
    { encoding: 'utf8' }
  );
  const mdCases = fs.existsSync(md) ? loadTestCases(md) : [];
  check(
    'gate: TestCases-*.md parses (IDs, parents, expected, steps)',
    mdCases.length === 4 &&
      mdCases[1].scenarioIds[0] === 'TS-INTAKE-002' &&
      /future/.test(mdCases[1].expectedResult) &&
      mdCases[0].steps.length === 2,
    `got ${mdCases.length}`
  );

  // Mode A needs the explorer report and the A5 review.
  const report = path.join(root, 'exploration-report.json');
  fs.writeFileSync(report, '{"pages":[]}');
  check(
    'gate: Mode A without A5 review is BLOCKED',
    runGate({ mode: 'A', testCases: [tcAbs], explorationReport: report }).verdict === 'BLOCKED'
  );
  check(
    'gate: Mode A with report + review proceeds',
    runGate({
      mode: 'A',
      testCases: [tcAbs],
      scenarios: [tsAbs],
      explorationReport: report,
      reviewApproved: true,
    }).verdict !== 'BLOCKED'
  );

  // Mode C skips test cases but validates the workflow map.
  const wmap = path.join(root, 'Workflows-Clinician-2026-10-20.md');
  fs.writeFileSync(
    wmap,
    [
      '# Provider Portal — Clinician',
      '',
      '| # | Module | Sub-Module | Workflow Name | End-to-End Flow | Priority | Automatable | Route/API |',
      '|---|---|---|---|---|---|---|---|',
      '| 1 | Caseload | Intake | Enroll new client | Login → Caseload → Click New Client → Fill: {name, DOB} → Click Save → Verify client listed → Complete | P1 | Yes | /caseload · POST /api/clients |',
      '| 2 | Sessions | Booking | Book first session | Login → Client → Click Book → Fill: {slot} → Click Confirm | P1 | Yes | /sessions |',
      '| 3 | Caseload | Intake | Enroll new client again | Login → Caseload → Click New Client → Fill: {name, DOB} → Click Save → Verify client listed → Complete | P2 | Yes | /caseload |',
      '| 4 | Billing | Claims | Paper claim | Print → Mail → Verify received | P3 | No | — |',
    ].join('\n')
  );
  const gc = runGate({ mode: 'C', workflowMap: wmap });
  const wf = Object.fromEntries(gc.items.map((i) => [i.title, i]));
  check(
    'gate: Mode C needs no test cases (skips CHECKPOINT 1)',
    gc.verdict === 'PARTIAL' && wf['Enroll new client'].status === 'ready'
  );
  check(
    'gate: Mode C flow without Verify step blocks',
    wf['Book first session'].status === 'blocked'
  );
  check(
    'gate: Mode C duplicate flow blocks',
    /duplicate flow/.test(wf['Enroll new client again'].errors.join())
  );
  check(
    'gate: Mode C manual workflow is not automatable',
    wf['Paper claim'].status === 'not-automatable'
  );
  check(
    'gate: Mode C without map is BLOCKED → /workflow-agent',
    (() => {
      const x = runGate({ mode: 'C' });
      return x.verdict === 'BLOCKED' && /workflow-agent/.test(x.issues[0].msg);
    })()
  );

  const gr = cli(root, 'gate', '--mode', 'WA', '--test-cases', TC_FILE, '--scenarios', TS_FILE);
  check(
    'cli gate: writes gate JSON + MD, exit 0 on PARTIAL',
    gr.code === 0 &&
      fs.existsSync(
        path.join(
          root,
          'outputs',
          'automation-agent',
          `validation-gate-B-${new Date().toISOString().slice(0, 10)}.json`
        )
      ),
    gr.out
  );
  check(
    'cli gate: BLOCKED exits 2',
    cli(root, 'gate', '--mode', 'B', '--out', 'outputs/blocked-gate').code === 2
  );

  // ===== 3. framework profile + existing-file protection =====
  const prof = scanFramework(path.join(root, 'automation'));
  check(
    'scan: CommonJS + installed Playwright detected',
    prof.moduleSystem === 'commonjs' && (!HAS_PW || /^\d+\.\d+/.test(prof.playwright.installed))
  );
  check(
    'scan: missing FS-2 wrappers reported (captureDOM)',
    prof.basePage.missingFS2.includes('captureDOM') &&
      !prof.basePage.missingFS2.includes('waitForToast')
  );
  check(
    'scan: smartFillForm gap reported for Modes D/E',
    prof.basePage.missingByMode.D.includes('smartFillForm')
  );
  check(
    'scan: auth.setup.js outside testDir flagged as undiscoverable',
    prof.setupFiles.some((s) => s.file === 'fixtures/auth.setup.js' && !s.discoverable) &&
      prof.warnings.some((w) => /outside testDir/.test(w))
  );
  check(
    'scan: existing TestData / Helpers exports found',
    prof.fixtures.testData.exportName === 'TestData' &&
      prof.fixtures.helpers.exportName === 'Helpers'
  );
  check('scan: .env contributes key names only', !JSON.stringify(prof).includes(SECRET));
  const esm = fs.mkdtempSync(path.join(os.tmpdir(), 'automator-esm-'));
  fixtures.push(esm);
  fs.writeFileSync(path.join(esm, 'package.json'), '{"type":"module"}');
  check(
    'scan: ESM package detected (no CommonJS forced)',
    scanFramework(esm).moduleSystem === 'esm'
  );

  const plan = checkPlannedWrites(prof, [
    'pages/BasePage.js',
    'playwright.config.js',
    'pages/clientPage.js',
    'pages/intake/IntakePage.js',
    'tests/e2e/ClientIntake.spec.js',
    'pages/ClientIntakePage.js',
    'tests/e2e/workflows/enroll-client.serial.spec.js',
    'fixtures/test-data.js',
  ]);
  const refused = (f) => plan.some((p) => p.file === f);
  check(
    'plan-check: refuses overwriting BasePage / test-data',
    refused('pages/BasePage.js') && refused('fixtures/test-data.js')
  );
  check('plan-check: refuses protected playwright.config.js', refused('playwright.config.js'));
  check(
    'plan-check: enforces naming (PascalCase, flat pages, kebab specs)',
    refused('pages/clientPage.js') &&
      refused('pages/intake/IntakePage.js') &&
      refused('tests/e2e/ClientIntake.spec.js')
  );
  check(
    'plan-check: allows new well-named files',
    !refused('pages/ClientIntakePage.js') &&
      !refused('tests/e2e/workflows/enroll-client.serial.spec.js')
  );
  check(
    'cli plan-check: exit 2 on refusal',
    cli(root, 'plan-check', '--files', 'pages/BasePage.js').code === 2
  );

  // ===== 4. spec parsing =====
  write(root, { 'ClientIntakePage.js': PAGE }, { 'client-intake.spec.js': SPEC });
  const ps = parseSpec('automation/tests/e2e/client-intake.spec.js', root);
  check('specs: 3 tests found', ps.tests.length === 3);
  check(
    'specs: describe tag inherited, title tag read',
    ps.tests[0].tags.includes('@smoke') &&
      ps.tests[0].tags.includes('@regression') &&
      ps.tests[1].tags.includes('@regression')
  );
  check(
    'specs: IDs from options, annotations.push and title',
    ps.tests[0].ids[0] === 'TC-INTAKE-001' &&
      ps.tests[1].ids[0] === 'TC-INTAKE-002' &&
      ps.tests[2].ids[0] === 'TC-INTAKE-003'
  );

  // ===== 5. check: syntax + real discovery + conventions =====
  if (HAS_PW) {
    const c1 = cli(
      root,
      'check',
      '--specs',
      'automation/tests/e2e/client-intake.spec.js,automation/pages/ClientIntakePage.js'
    );
    check(
      'check: valid spec compiles and Playwright discovers 3 tests',
      c1.code === 0 && /discovery \(chromium\): 3 test/.test(c1.out),
      c1.out
    );
  } else check('check: SKIPPED (Playwright not installed)', true);
  write(
    root,
    {},
    {
      'broken.spec.js':
        "const { test } = require('@playwright/test');\ntest('should x when y @smoke', async () => {\n",
    }
  );
  const c2 = cli(root, 'check', '--specs', 'automation/tests/e2e/broken.spec.js');
  check(
    'check: syntax error fails (exit 2) and is never "validated"',
    c2.code === 2 && /FAIL syntax/.test(c2.out),
    c2.out
  );
  fs.unlinkSync(path.join(root, 'automation', 'tests', 'e2e', 'broken.spec.js'));
  write(
    root,
    { 'Sloppy.js': 'class Sloppy {}\nmodule.exports = { Sloppy };\n' },
    {
      'sloppy.spec.js': `const { test, expect } = require('@playwright/test');
const ClientIntakePage = require('../../pages/ClientIntakePage');
test('opens intake', async ({ page }) => {
  await page.goto('https://uat.clinic-demo.test/login');
  await page.fill('#password', 'x'); const password = 'Hunter22!';
  await page.waitForTimeout(3000);
});
`,
    }
  );
  const c3 = cli(
    root,
    'check',
    '--specs',
    'automation/tests/e2e/sloppy.spec.js,automation/pages/Sloppy.js'
  );
  const rules = [
    'no-fixed-sleep',
    'no-hardcoded-credentials',
    'no-hardcoded-url',
    'named-export',
    'extends-basepage',
    'tagged',
    'traceability',
    'assertion',
  ];
  check(
    'check: convention violations reported (sleep, creds, URL, import, BasePage, tags, IDs, expect)',
    c3.code === 2 && rules.every((r) => c3.out.includes(r)),
    c3.out
  );
  fs.unlinkSync(path.join(root, 'automation', 'tests', 'e2e', 'sloppy.spec.js'));
  fs.unlinkSync(path.join(root, 'automation', 'pages', 'Sloppy.js'));
  if (HAS_PW) {
    const outside = path.join(root, 'automation', 'fixtures', 'stray.spec.js');
    fs.writeFileSync(
      outside,
      "const { test, expect } = require('@playwright/test');\ntest('should x when y @smoke TC-INTAKE-001', async () => { expect(1).toBe(1); });\n"
    );
    const c4 = cli(root, 'check', '--specs', 'automation/fixtures/stray.spec.js');
    check(
      'check: spec outside testDir fails discovery',
      c4.code === 2 && /FAIL discovery/.test(c4.out),
      c4.out
    );
    fs.unlinkSync(outside);
  }

  // ===== 6. regression suites =====
  const s = buildSuites([ps], { projects: prof.config.projects });
  const suite = (n) => s.suites.find((x) => x.name === n);
  check(
    'suites: smoke = 1, regression = 3 from real tags',
    suite('Smoke').tests === 1 && suite('Regression').tests === 3
  );
  check(
    'suites: @critical absent → not offered (no 0-test command)',
    !suite('Critical').valid && suite('Critical').command === null
  );
  check(
    'suites: feature suite uses the spec path',
    suite('client-intake').command === 'npx playwright test tests/e2e/client-intake.spec.js'
  );
  check(
    'suites: no execution claimed without a ledger',
    s.suites.every((x) => x.execution.executed === 0)
  );
  const sr = cli(root, 'suites', ...(HAS_PW ? ['--verify'] : []));
  const manifest = fs.readFileSync(
    path.join(root, 'outputs', 'automation-agent', 'regression-suites.md'),
    'utf8'
  );
  check(
    'cli suites: manifest has no invented durations',
    /not measured/.test(manifest) && !/~\d+ min/.test(manifest),
    sr.out
  );
  if (HAS_PW)
    check(
      'cli suites: --verify counts match playwright --list',
      sr.code === 0 && /\| Smoke \| 1 \| 1 \| yes \|/.test(manifest),
      sr.out + manifest
    );

  // ===== 7. classification + bounded retries =====
  const C = ex.CLASSIFICATIONS;
  const cases = [
    [
      'Error: expect(locator).toHaveText(expected) failed\n\nExpected: "Active"\nReceived: "Pending"',
      C.APPLICATION_DEFECT,
    ],
    [
      "Error: expect(locator).toBeVisible() failed\nLocator: getByText('Saved')\nExpected: visible\nReceived: <element(s) not found>",
      C.AUTOMATION_DEFECT,
    ],
    [
      "Error: strict mode violation: getByRole('button', { name: 'Save' }) resolved to 2 elements",
      C.AUTOMATION_DEFECT,
    ],
    ['TypeError: intake.openForm is not a function', C.AUTOMATION_DEFECT],
    [
      'Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:4173/',
      C.ENVIRONMENT_OR_AUTH,
    ],
    ['Error: login failed — 401 Unauthorized', C.ENVIRONMENT_OR_AUTH],
    [
      "Error: ENOENT: no such file or directory, open 'playwright/.auth/user.json'",
      C.ENVIRONMENT_OR_AUTH,
    ],
    ['Error: TEST_ADMIN_EMAIL is not set in .env', C.TEST_DATA_OR_DEPENDENCY],
    [
      'Error: POST /api/clients returned 409 Conflict: client already exists',
      C.TEST_DATA_OR_DEPENDENCY,
    ],
    ['Test timeout of 30000ms exceeded.', C.FLAKY_OR_INCONCLUSIVE],
    ['', C.FLAKY_OR_INCONCLUSIVE],
  ];
  for (const [msg, want] of cases)
    check(
      `classify: ${want} ← ${msg.split('\n')[0].slice(0, 60) || '(empty)'}`,
      ex.classify(msg) === want,
      ex.classify(msg)
    );

  const H = (...xs) =>
    xs.map(([outcome, classification, repair = null, sig = 'S']) => ({
      outcome,
      classification,
      repair,
      signature: sig,
    }));
  check(
    'retry: fail → pass without repair = flaky, not passed',
    ex.decide(H(['failed', C.FLAKY_OR_INCONCLUSIVE], ['passed', null])).verdict === 'flaky'
  );
  check(
    'retry: fail → repaired pass = passed',
    ex.decide(H(['failed', C.AUTOMATION_DEFECT], ['passed', null, 'fixed locator'])).verdict ===
      'passed'
  );
  check(
    'retry: single app mismatch allows one confirmation rerun',
    ex.decide(H(['failed', C.APPLICATION_DEFECT])).rerunAllowed === true
  );
  check(
    'retry: same mismatch twice = confirmed defect',
    ex.decide(H(['failed', C.APPLICATION_DEFECT], ['failed', C.APPLICATION_DEFECT])).confirmed ===
      true
  );
  check(
    'retry: automation defect needs a repair before rerun',
    !ex.rerunPermitted(H(['failed', C.AUTOMATION_DEFECT]), null).ok &&
      ex.rerunPermitted(H(['failed', C.AUTOMATION_DEFECT]), 'fixed locator').ok
  );
  check(
    'retry: env/auth failure stops (blocked, no rerun without fix)',
    ex.decide(H(['failed', C.ENVIRONMENT_OR_AUTH])).verdict === 'blocked' &&
      !ex.rerunPermitted(H(['failed', C.ENVIRONMENT_OR_AUTH]), null).ok
  );
  check(
    `retry: hard cap of ${ex.MAX_ATTEMPTS} attempts even with repairs`,
    !ex.rerunPermitted(
      H(
        ['failed', C.AUTOMATION_DEFECT],
        ['failed', C.AUTOMATION_DEFECT, 'r1'],
        ['failed', C.AUTOMATION_DEFECT, 'r2']
      ),
      'r3'
    ).ok
  );
  check(
    'retry: re-observing a pass is allowed (not gated), but a fail after a pass is still a fail',
    ex.rerunPermitted(H(['passed', null]), null).ok &&
      ex.decide(H(['passed', null], ['failed', C.AUTOMATION_DEFECT])).verdict === 'failed'
  );
  check(
    'retry: a confirmed defect is not rerun again',
    !ex.rerunPermitted(H(['failed', C.APPLICATION_DEFECT], ['failed', C.APPLICATION_DEFECT]), null)
      .ok
  );
  check(
    'retry: inconclusive gets exactly one confirmation rerun',
    ex.rerunPermitted(H(['failed', C.FLAKY_OR_INCONCLUSIVE]), null).ok &&
      !ex.rerunPermitted(
        H(['failed', C.FLAKY_OR_INCONCLUSIVE], ['failed', C.FLAKY_OR_INCONCLUSIVE]),
        null
      ).ok
  );

  // ===== 8. run / ingest via CLI =====
  check(
    'run: refused without --approved',
    (() => {
      const r = cli(
        root,
        'run',
        '--specs',
        'automation/tests/e2e/client-intake.spec.js',
        '--run-id',
        'r1'
      );
      return r.code === 2 && /explicit user approval/.test(r.out);
    })()
  );
  const noEnv = makeRepo({ env: false });
  check(
    'run: refused without BASE_URL (execution not performed)',
    (() => {
      const r = cli(
        noEnv,
        'run',
        '--specs',
        'automation/tests/e2e/client-intake.spec.js',
        '--run-id',
        'r1',
        '--approved'
      );
      return r.code === 2 && /BASE_URL is not set/.test(r.out);
    })()
  );

  const MISMATCH = `Error: expect(locator).toHaveText(expected) failed\nExpected: "Active"\nReceived: "Pending"\nlogin as priya.raman@clinic-demo.test / ${SECRET}`;
  const att1 = saveReport(
    root,
    'pw1.json',
    pwReport(root, ['failed', 'failed', 'passed'], {
      message: { 0: MISMATCH, 1: 'TypeError: intake.fillDob is not a function' },
    })
  );
  const i1 = cli(root, 'ingest', '--results', att1, '--run-id', 'run-1');
  check(
    'ingest: attempt 1 recorded with classifications',
    i1.code === 0 && /APPLICATION_DEFECT/.test(i1.out) && /AUTOMATION_DEFECT/.test(i1.out),
    i1.out
  );
  const att2 = saveReport(
    root,
    'pw2.json',
    pwReport(root, ['failed', 'passed', 'passed'], { message: { 0: MISMATCH } })
  );
  const i2 = cli(root, 'ingest', '--results', att2, '--run-id', 'run-1');
  check(
    'ingest: rerun of an automation defect without --repair is refused',
    i2.code === 2 && /REFUSED rerun/.test(i2.out),
    i2.out
  );
  const i3 = cli(
    root,
    'ingest',
    '--results',
    att2,
    '--run-id',
    'run-1',
    '--repair',
    'added fillDob() to ClientIntakePage'
  );
  check(
    'ingest: rerun with --repair accepted; app defect now confirmed',
    i3.code === 0 && /\(confirmed\)/.test(i3.out),
    i3.out
  );
  const ledgerText = fs.readFileSync(
    path.join(root, 'outputs', 'automation-agent', 'runs', 'run-1', 'attempts.json'),
    'utf8'
  );
  check(
    'redaction: password and test email never stored in the ledger',
    !ledgerText.includes(SECRET) && !ledgerText.includes('priya.raman@clinic-demo.test')
  );

  // ===== 9. finalize: contract, coverage, bug handoff =====
  const base = cli(root, 'scan', '--save');
  check(
    'scan --save writes the CHECKPOINT 0 baseline',
    base.code === 0 &&
      fs.existsSync(path.join(root, 'outputs', 'automation-agent', 'framework-baseline.json'))
  );
  // Treat the intake page/spec as generated in this session: drop them from the baseline.
  const blf = path.join(root, 'outputs', 'automation-agent', 'framework-baseline.json');
  const bl = JSON.parse(fs.readFileSync(blf, 'utf8'));
  delete bl.hashes['pages/ClientIntakePage.js'];
  delete bl.hashes['tests/e2e/client-intake.spec.js'];
  fs.writeFileSync(blf, JSON.stringify(bl));
  const gateFile = `outputs/automation-agent/validation-gate-B-${new Date().toISOString().slice(0, 10)}.json`;
  const chk = HAS_PW ? cli(root, 'check') : { code: 0 };
  const checkFile = `outputs/automation-agent/check-${new Date().toISOString().slice(0, 10)}.json`;
  const extraB = path.join(root, 'extra-b.json');
  fs.writeFileSync(
    extraB,
    JSON.stringify({
      modeDetails: { sourceRefs: ['Frontend/src/pages/caseload/NewClient.tsx'] },
      limitations: ['DOB picker verified on chromium only'],
    })
  );
  const f1 = cli(
    root,
    'finalize',
    '--gate',
    gateFile,
    '--module',
    'Client Intake',
    ...(HAS_PW ? ['--check', checkFile] : []),
    '--run-id',
    'run-1',
    '--extra',
    extraB
  );
  const hfile = path.join(
    root,
    'outputs',
    'automation-agent',
    `handoff-client-intake-${new Date().toISOString().slice(0, 10)}.json`
  );
  check(
    'finalize: Mode B handoff written',
    f1.code === 0 && fs.existsSync(hfile),
    chk.out + f1.out
  );
  if (fs.existsSync(hfile)) {
    const h = JSON.parse(fs.readFileSync(hfile, 'utf8'));
    const byId = Object.fromEntries(h.items.map((i) => [i.id, i]));
    check(
      'coverage: automated / partial / not-automated per source ID',
      byId['TC-INTAKE-001'].status === 'automated' &&
        byId['TC-INTAKE-003'].status === 'partial' &&
        byId['TC-INTAKE-004'].status === 'not-automated' &&
        /manual/.test(byId['TC-INTAKE-004'].reason)
    );
    check(
      'coverage: totals reconcile',
      reconcile(h.coverage).length === 0 && h.coverage.items.received === 4,
      JSON.stringify(h.coverage)
    );
    check(
      'coverage: generated vs validated vs executed distinguished',
      h.coverage.tests.generated === 3 &&
        h.coverage.tests.validated === (HAS_PW ? 3 : 0) &&
        (HAS_PW ? h.coverage.tests.executed === 3 : true),
      JSON.stringify(h.coverage.tests)
    );
    if (HAS_PW)
      check(
        'coverage: verdicts — 2 passed (one after repair), 1 failed',
        h.coverage.tests.passed === 2 && h.coverage.tests.failed === 1,
        JSON.stringify(h.coverage.tests)
      );
    check(
      'coverage: scenario roll-up (TS-INTAKE-001 partial: has a manual TC)',
      h.coverage.scenarios.received === 2 &&
        h.coverage.scenarios.partial === 1 &&
        h.coverage.scenarios.automated === 1,
      JSON.stringify(h.coverage.scenarios)
    );
    check(
      'handoff: files created detected from the baseline',
      h.files.created.includes('automation/pages/ClientIntakePage.js') &&
        h.files.created.includes('automation/tests/e2e/client-intake.spec.js')
    );
    if (HAS_PW) {
      check(
        'bug handoff: only the confirmed app defect, with evidence + source IDs',
        h.defects.length === 1 &&
          h.defects[0].evidence.length > 0 &&
          h.defects[0].sourceIds.includes('TC-INTAKE-001')
      );
      check(
        'bug handoff: next action requires explicit approval for Jira',
        /bug-report-agent/.test(h.nextAction) && /approval/.test(h.nextAction)
      );
    }
    const cov = fs.readFileSync(
      path.join(root, 'outputs', 'automation-agent', 'automation-coverage-report.md'),
      'utf8'
    );
    check(
      'coverage report: lists source IDs, spec paths and gap reasons',
      /TC-INTAKE-004/.test(cov) && /client-intake\.spec\.js/.test(cov) && /manual/.test(cov)
    );
    check(
      'redaction: no secret in handoff or coverage report',
      !JSON.stringify(h).includes(SECRET) && !cov.includes(SECRET)
    );
    check(
      'validate-handoff: written handoff passes',
      cli(root, 'validate-handoff', hfile).code === 0
    );

    // Tampering: claims that are not backed by artifacts are rejected.
    const tamper = (mut) => {
      const x = JSON.parse(JSON.stringify(h));
      mut(x);
      return validateHandoff(x, root);
    };
    check(
      'contract: missing nextAction rejected',
      tamper((x) => (x.nextAction = '')).some((e) => /nextAction/.test(e))
    );
    check(
      'contract: nonexistent spec path rejected',
      tamper((x) => x.specs.push({ path: 'automation/tests/e2e/ghost.spec.js', tests: 1 })).some(
        (e) => /does not exist/.test(e)
      )
    );
    check(
      'contract: defect without evidence rejected',
      tamper((x) => x.defects.push({ test: 't', evidence: [] })).some((e) => /no evidence/.test(e))
    );
    check(
      'contract: passes claimed without execution rejected',
      tamper(
        (x) => (
          (x.execution = { performed: false, reason: 'n/a' }),
          (x.coverage.tests.passed = 1),
          (x.coverage.tests.executed = 1)
        )
      ).length > 0
    );
    check(
      'contract: non-reconciling totals rejected',
      tamper((x) => (x.coverage.items.automated += 1)).some((e) => /reconcile/.test(e))
    );
    check(
      'contract: automated item without a spec rejected',
      tamper((x) => (x.items[0].specs = [])).some((e) => /cites no spec/.test(e))
    );
  }

  // All six mode contracts: missing mode details are refused, supplied ones accepted.
  const touch = (p) => {
    fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true });
    fs.writeFileSync(path.join(root, p), '{}');
    return p;
  };
  const details = {
    A: {
      modeDetails: {
        explorationReport: touch('automation/reports/exploration-report.json'),
        reviewedTestCases: touch('outputs/automation-agent/test-cases-from-exploration.md'),
      },
    },
    B: { modeDetails: { sourceRefs: ['Frontend/src/pages/caseload/NewClient.tsx'] } },
    C: { modeDetails: { workflowIndex: touch('outputs/automation-agent/workflow-index.md') } },
    D: { modeDetails: { recording: touch('automation/recordings/intake/trace.zip') } },
    E: { subMode: 'E-Observe', modeDetails: {} },
    F: {
      modeDetails: {
        recording: touch('automation/recordings/intake/recording.js'),
        timeline: touch('automation/recordings/intake/timeline/index.json'),
      },
    },
  };
  for (const m of Object.keys(MODE_REQUIREMENTS)) {
    const gm = runGate(
      m === 'C'
        ? { mode: 'C', workflowMap: wmap }
        : {
            mode: m,
            testCases: [tcAbs],
            scenarios: [tsAbs],
            explorationReport: report,
            reviewApproved: true,
          }
    );
    const gf = path.join(root, `gate-${m}.json`);
    fs.writeFileSync(gf, JSON.stringify(gm));
    const okExtra = path.join(root, `extra-${m}.json`);
    fs.writeFileSync(okExtra, JSON.stringify(details[m]));
    const emptyExtra = path.join(root, `extra-${m}-empty.json`);
    fs.writeFileSync(emptyExtra, JSON.stringify({}));
    const bad = cli(root, 'finalize', '--gate', gf, '--module', `mode-${m}`, '--extra', emptyExtra);
    const good = cli(root, 'finalize', '--gate', gf, '--module', `mode-${m}`, '--extra', okExtra);
    check(
      `contract Mode ${m}: missing mode details refused, complete ones accepted`,
      bad.code === 2 && /REFUSED/.test(bad.out) && good.code === 0,
      bad.out + good.out
    );
  }
  const hc = JSON.parse(
    fs.readFileSync(
      path.join(
        root,
        'outputs',
        'automation-agent',
        `handoff-mode-c-${new Date().toISOString().slice(0, 10)}.json`
      ),
      'utf8'
    )
  );
  check(
    'contract Mode C: workflows are the coverage units; not executed is explicit',
    hc.coverage.items.received === 4 &&
      hc.execution.performed === false &&
      hc.coverage.tests.executed === 0 &&
      hc.skipped.some((x) => /validation gate/.test(x.reason))
  );

  // ===== 10. missing artifacts + approval boundary =====
  check(
    'finalize: missing gate file is an error',
    cli(root, 'finalize', '--gate', 'outputs/automation-agent/nope.json', '--module', 'x').code ===
      1
  );
  check(
    'status: unknown run id prints an empty ledger, no crash',
    cli(root, 'status', '--run-id', 'never-ran').code === 0
  );
  check(
    'ingest: report with no results refused',
    (() => {
      const f = saveReport(root, 'empty.json', {
        config: { rootDir: path.join(root, 'automation', 'tests') },
        suites: [],
      });
      return cli(root, 'ingest', '--results', f, '--run-id', 'run-empty').code === 2;
    })()
  );
  const src = [
    'automator.js',
    'lib/contract.js',
    'lib/execution.js',
    'lib/inputs.js',
    'lib/specs.js',
    'lib/framework.js',
    'lib/redact.js',
  ]
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  check(
    'approval: CLI has no Jira, webhook or HTTP client code path',
    !/require\(['"](https?|node-fetch|axios)['"]\)|\bfetch\(|jira_post|\/rest\/api\/|chat\.googleapis/.test(
      src
    )
  );
  const red = makeRedactor(
    secretValues([], { TEST_USER_PASSWORD: SECRET, BASE_URL: 'http://localhost:4173' })
  );
  check(
    'redaction: env secret, bearer token, JWT and token query param scrubbed',
    (() => {
      const out = red(
        `pw=${SECRET} Authorization: Bearer abc.def.ghi https://x.test/cb?token=zzz&id=4 eyJhbGciOiJIUzI1.eyJzdWIiOiIxMjM0.c2lnbmF0dXJlMTIz`
      );
      return (
        !out.includes(SECRET) &&
        !out.includes('abc.def.ghi') &&
        !out.includes('zzz') &&
        !out.includes('eyJhbGci') &&
        out.includes('id=4')
      );
    })()
  );
  check(
    'redaction: non-secret values (BASE_URL) kept',
    red('http://localhost:4173').includes('localhost:4173')
  );
  check(
    'baseline diff: created/modified/reused split',
    (() => {
      const d = diffBaseline(
        { hashes: { a: '1', b: '2' } },
        { hashes: { a: '1', b: '3', c: '4' } }
      );
      return d.reused[0] === 'a' && d.modified[0] === 'b' && d.created[0] === 'c';
    })()
  );
} finally {
  for (const f of fixtures) {
    const nm = path.join(f, 'automation', 'node_modules');
    try {
      if (fs.existsSync(nm) && fs.lstatSync(nm).isSymbolicLink()) fs.unlinkSync(nm); // junction only — never the real node_modules
    } catch {
      /* ignore */
    }
    if (!fs.existsSync(nm) || fs.lstatSync(nm).isSymbolicLink() === false) {
      if (!fs.existsSync(nm)) fs.rmSync(f, { recursive: true, force: true });
    }
  }
}

console.log(`\nPASS=${PASS} FAIL=${FAIL}`);
process.exit(FAIL ? 1 : 0);
