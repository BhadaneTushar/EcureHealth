#!/usr/bin/env node
/**
 * Offline tests for automation/scripts/test-case/gsheet.js — run from repo root:
 *   node tests/test-case/test-gsheet.js
 *
 * Covers the DESCRIPTION prefix, steps/expectations cells, sheet rows <-> JSON round trip, validation
 * (IDs, traceability, coverage, Markdown agreement), the Dashboard formulas, the Markdown render, and
 * the update plan that keeps execution results (no Google API calls). Exits 1 on any FAIL.
 */
const G = require('../../automation/scripts/test-case/gsheet.js');

let PASS = 0;
let FAIL = 0;
const check = (cond, msg) => {
  if (cond) {
    PASS++;
    console.log(`ok   ${msg}`);
  } else {
    FAIL++;
    console.log(`FAIL ${msg}`);
  }
};
const clone = (o) => JSON.parse(JSON.stringify(o));
const has = (arr, re) => arr.some((m) => re.test(m));

const DATA = {
  portal: 'Provider Portal',
  milestone: 'Milestone 1',
  mode: 'hybrid',
  tabs: [
    {
      name: 'Login',
      rows: [
        {
          id: 'TC-AUTH-001',
          module: 'Login',
          userStories: ['US-001'],
          acIds: ['AC-001.2'],
          scenarioIds: ['TS-AUTH-002'],
          techniques: ['BVA'],
          source: 'scenario',
          priority: 'P2',
          description: 'Verify that the password field rejects 7 characters',
          type: 'Validation',
          severity: 'S1',
          preconditions: 'Provider account exists; user is signed out',
          testData: 'Email: maya.ortiz@example.test; Password: Abcde1x (7 chars)',
          steps: [
            { action: 'Open the sign-in page' },
            { action: 'Enter the email and the 7-character password' },
            { action: 'Click Sign In', expected: 'A password length error is shown' },
          ],
          expectedResult: 'The user stays on the sign-in page and is not authenticated',
        },
        {
          id: 'TC-AUTH-002',
          module: 'Login',
          userStories: ['US-001'],
          scenarioIds: ['TS-AUTH-002'],
          techniques: ['BVA'],
          source: 'scenario',
          priority: 'P2',
          description: 'Verify that the password field accepts 8 characters',
          type: 'Validation',
          severity: 'S1',
          preconditions: 'Provider account exists',
          testData: 'Password: Abcdef1x (8 chars)',
          steps: ['Open the sign-in page', 'Sign in with the 8-character password'],
          expectedResult: 'The dashboard opens',
        },
        {
          id: 'TC-AUTH-003',
          module: 'Forgot Password',
          userStories: ['US-002'],
          techniques: ['EP'],
          source: 'story',
          description: 'Verify that a reset link is sent to a registered email',
          type: 'Functional',
          severity: 'S2',
          preconditions: 'Registered provider email',
          testData: 'Email: leo.brandt@example.test',
          steps: [{ action: 'Request a reset link' }],
          expectedResult: 'A confirmation message is shown',
        },
      ],
    },
  ],
  coverage: [
    {
      refId: 'TS-AUTH-002',
      refType: 'Scenario',
      title: 'Password at 7/8 chars',
      technique: 'BVA',
      testCaseIds: ['TC-AUTH-001', 'TC-AUTH-002'],
      status: 'Covered',
    },
    {
      refId: 'US-002',
      refType: 'Requirement',
      title: 'Forgot password',
      testCaseIds: ['TC-AUTH-003'],
      status: 'No Scenario',
      reason: 'No finalized scenario for US-002',
    },
  ],
};

// --- DESCRIPTION prefix ---
const desc = G.describe(DATA.tabs[0].rows[0]);
check(
  desc === '[US-001][TS-AUTH-002][BVA] Verify that the password field rejects 7 characters',
  'describe builds [US][TS][TECH] prefix'
);
const parsed = G.parseDescription('[US-004][US-021][TS-INT-004][UC][EG] Verify sync');
check(
  parsed.userStories.join() === 'US-004,US-021' &&
    parsed.scenarioIds.join() === 'TS-INT-004' &&
    parsed.techniques.join() === 'UC,EG' &&
    parsed.description === 'Verify sync',
  'parseDescription splits multi-story / multi-technique prefix'
);
check(
  G.parseDescription('No prefix').description === 'No prefix',
  'parseDescription without prefix'
);

// --- steps / expectations cells ---
const row0 = DATA.tabs[0].rows[0];
check(
  G.stepsText(row0.steps) ===
    '1. Open the sign-in page\n2. Enter the email and the 7-character password\n3. Click Sign In',
  'stepsText numbers steps'
);
check(
  G.expectationsText(row0) ===
    'Step 3: A password length error is shown\nOverall: The user stays on the sign-in page and is not authenticated',
  'expectationsText = per-step points + Overall'
);
check(
  G.expectationsText(DATA.tabs[0].rows[1]) === 'The dashboard opens',
  'no step points -> overall only'
);
const back = G.parseSteps(G.stepsText(row0.steps), G.expectationsText(row0));
check(
  back.steps.length === 3 &&
    back.steps[2].expected === 'A password length error is shown' &&
    back.expectedResult === 'The user stays on the sign-in page and is not authenticated',
  'parseSteps round-trips steps and expectations'
);

// --- sheet rows ---
const values = G.tabValues(DATA.tabs[0]);
const H = G.COLUMNS.map((c) => c.header);
check(values[0].join('|') === H.join('|'), 'header row = COLUMNS');
check(
  H.slice(0, 4).join('|') === 'Sr. No|Test Case ID|MODULE|DESCRIPTION' &&
    H.indexOf('PRE-REQUISITE') < H.indexOf('EXPECTATIONS/VERIFICATION POINTS') &&
    H.indexOf('STATUS') < H.indexOf('Regression Status') &&
    H.filter((h) => h === 'Jira Link').length === 2,
  'legacy columns keep their relative order (two Jira Link columns)'
);
const col = (k) => G.COLUMNS.findIndex((c) => c.key === k);
check(
  values[1][col('srNo')] === '1.0' && values[3][col('srNo')] === '3.0',
  'Sr. No defaults 1.0, 2.0, ...'
);
check(
  values[1][col('module')] === 'Login' &&
    values[2][col('module')] === '' &&
    values[3][col('module')] === 'Forgot Password',
  'MODULE only on the first row of each group'
);
check(values[1][col('status')] === 'Not Executed', 'STATUS defaults to Not Executed');
const rows = G.rowsFromValues(values);
check(
  rows.length === 3 &&
    rows[1].module === 'Login' &&
    rows[0].scenarioIds[0] === 'TS-AUTH-002' &&
    rows[2].source === 'story' &&
    rows[0].steps.length === 3,
  'rowsFromValues reads the tab back (module carried forward, source derived)'
);

// Scenario Runner compatibility: its column regexes must find these headers.
const runnerFind = (re) => H.findIndex((h) => re.test(h));
check(
  runnerFind(/^(test\s*)?steps?(\s+to\s+\w+)?$|^procedure$/i) === col('steps'),
  'runner finds TEST STEPS'
);
check(runnerFind(/expect|verification/i) === col('expectations'), 'runner finds EXPECTATIONS');
check(runnerFind(/^status$/i) === col('status'), 'runner finds STATUS (not Regression Status)');
check(runnerFind(/jira/i) === col('jiraLink'), 'runner writes the first Jira Link');
check(runnerFind(/^comments?$/i) === col('comments'), 'runner finds Comments');
check(
  ['Pass', 'Fail', 'Unable to Execute', 'Invalid'].every((s) => G.DROPDOWNS.status.includes(s)),
  'STATUS dropdown accepts every runner status'
);

// --- coverage tab ---
const cov = G.coverageValues(DATA.coverage);
check(
  cov[1][7] === '2' && cov[1][6] === 'TC-AUTH-001, TC-AUTH-002',
  'coverage row counts test cases'
);
check(G.coverageFromValues(cov)[0].testCaseIds.length === 2, 'coverageFromValues round trip');

// --- validation ---
const ok = G.validate(clone(DATA));
check(ok.errors.length === 0, `valid fixture has no errors (${ok.errors.join('; ')})`);
const v = (mutate) => {
  const d = clone(DATA);
  mutate(d);
  return G.validate(d).errors;
};
check(
  has(
    v((d) => (d.tabs[0].rows[1].id = 'TC-AUTH-001')),
    /duplicate Test Case ID/
  ),
  'duplicate ID rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].id = 'AUTH-1')),
    /TC-MODULE-NNN/
  ),
  'bad ID format rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].id = 'TC-USER-MGMT-001')),
    /TC-MODULE-NNN/
  ),
  'multi-segment TC ID rejected (traceability pattern is TC-MODULE-NNN)'
);
check(
  v((d) => {
    d.tabs[0].rows.forEach(
      (r) => (r.scenarioIds = r.scenarioIds && r.scenarioIds.map(() => 'SC-AUTH-002'))
    );
    d.coverage[0].refId = 'SC-AUTH-002';
  }).length === 0,
  'legacy SC- scenario IDs accepted'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].scenarioIds = ['SCN-1'])),
    /not a scenario ID/
  ),
  'bad scenario ID rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].techniques = ['XYZ'])),
    /unknown technique/
  ),
  'unknown technique rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].userStories = [])),
    /no user story/
  ),
  'missing user story rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].steps = [])),
    /no execution steps/
  ),
  'missing steps rejected'
);
check(
  has(
    v((d) => {
      d.tabs[0].rows[1].steps = ['x'];
      d.tabs[0].rows[1].expectedResult = 'Works as expected';
    }),
    /not verifiable/
  ),
  'vague expected result rejected'
);
check(
  has(
    v((d) => (d.tabs[0].rows[0].description = '[US-001] Verify x')),
    /not in the description/
  ),
  'prefix inside description rejected'
);
check(
  has(
    v((d) => (d.coverage[0].testCaseIds = ['TC-AUTH-001'])),
    /does not list TC-AUTH-002/
  ),
  'case missing from its scenario coverage row rejected'
);
check(
  has(
    v((d) => d.coverage.splice(1, 1)),
    /no parent scenario/
  ),
  'story case without a coverage row rejected'
);
check(
  has(
    v((d) => (d.coverage[0].status = 'Skipped')),
    /Skipped needs a reason/
  ),
  'skipped scenario needs a reason'
);
check(
  has(
    v((d) => (d.mode = 'story-driven')),
    /story-driven run cannot cite scenario IDs/
  ),
  'story-driven mode with SC IDs rejected'
);
check(
  has(
    v((d) => {
      d.tabs[0].rows[0].severity = '';
      d.tabs[0].rows[0].comments = '';
    }),
    /SEVERITY is blank/
  ),
  'blank severity without a review note rejected'
);
const sevWarn = (() => {
  const d = clone(DATA);
  d.tabs[0].rows[0].severity = 'S3';
  return G.validate(d).warnings;
})();
check(has(sevWarn, /differs from P2 -> S1/), 'severity override vs parent priority warned');
const oneCase = (() => {
  const d = clone(DATA);
  d.tabs[0].rows.splice(1, 1);
  d.coverage[0].testCaseIds = ['TC-AUTH-001'];
  return G.validate(d).warnings;
})();
check(has(oneCase, /BVA scenario covered by one case/), 'single-case BVA coverage warned');

// --- Markdown ---
const md = G.renderMarkdown(clone(DATA));
check(
  ['TC-AUTH-001', 'TC-AUTH-002', 'TC-AUTH-003'].every((id) => md.includes(`### ${id}:`)),
  'Markdown has every test case'
);
check(
  md.includes('| 3 | Click Sign In | A password length error is shown |'),
  'Markdown step table'
);
check(
  md.includes('None — story-driven (no finalized scenario)'),
  'story-driven case marked in Markdown'
);
check(
  md.includes('| Scenario-driven | 2 |') && md.includes('| Story-driven | 1 |'),
  'Markdown source counts'
);
check(
  G.validate(clone(DATA), [{ file: 'TestCases-Provider-Portal-Milestone-1.md', text: md }]).errors
    .length === 0,
  'rendered Markdown agrees with the JSON'
);
check(
  has(
    G.validate(clone(DATA), [
      { file: 'TestCases-X.md', text: md.replace(/TC-AUTH-003/g, 'TC-AUTH-009') },
    ]).errors,
    /TC-AUTH-003 is missing|TC-AUTH-009 is not in the JSON/
  ),
  'Markdown drift detected'
);

// --- Dashboard ---
const dash = G.dashboardValues(['Login', "Provider's Tab"]);
check(
  dash[1][0] === 'Sheet Name' && dash[2][0] === 'TOTAL' && dash[3][0] === 'Login',
  'Dashboard layout'
);
check(dash[3][1] === "=COUNTA('Login'!B2:B)", 'Total counts Test Case IDs');
check(dash[4][1] === "=COUNTA('Provider''s Tab'!B2:B)", 'tab names are quoted');
check(
  dash[3].includes(`=COUNTIF('Login'!D2:D,"*[BVA]*")`),
  'technique counted from DESCRIPTION prefix'
);
check(
  dash[3].some((f) => /COUNTIFS\('Login'!B2:B,"<>",'Login'!K2:K,""\)/.test(f)),
  'blank STATUS counted as Not Executed'
);
check(dash[2][1] === '=SUM(B4:B5)', 'TOTAL sums the tab rows');
check(
  dash[dash.length - 1][1] === `=COUNTIF('Scenario Coverage'!I2:I,"Covered")`,
  'coverage status counts'
);

// --- update plan ---
const live = clone(DATA);
live.tabs[0].rows[0].status = 'Fail';
live.tabs[0].rows[0].jiraLink = 'PROJ-101';
live.tabs[0].rows[1].status = 'Pass';
const existing = { Login: G.tabValues(live.tabs[0]), Notes: [['free text']] };
const next = clone(DATA);
next.tabs[0].rows[0].status = 'Not Executed';
const plan = G.planUpdate(existing, next);
check(
  next.tabs[0].rows[0].status === 'Fail' &&
    next.tabs[0].rows[0].jiraLink === 'PROJ-101' &&
    next.tabs[0].rows[1].status === 'Pass',
  'update keeps execution results for the same Test Case ID'
);
check(plan.preserved.length === 3 && plan.blockers.length === 0, 'update plan reports kept values');
const dropped = clone(DATA);
dropped.tabs[0].rows.splice(0, 1);
const p2 = G.planUpdate(existing, dropped);
check(
  p2.blockers.length === 1 && /TC-AUTH-001 has execution data/.test(p2.blockers[0]),
  'removing an executed case is blocked'
);
check(
  G.planUpdate(existing, clone(dropped), { allowRemove: true }).blockers.length === 0,
  '--allow-remove lifts the block'
);
const other = clone(DATA);
other.tabs[0].name = 'Login v2';
const p3 = G.planUpdate(existing, other);
check(has(p3.blockers, /also in tab "Login"/), 'same ID in a kept tab is blocked');
check(p3.keptTabs.join() === 'Login', 'non-case tabs are not counted as test-case tabs');

console.log(`\n${PASS} passed, ${FAIL} failed`);
process.exit(FAIL ? 1 : 0);
