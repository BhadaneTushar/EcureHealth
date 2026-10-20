#!/usr/bin/env node
/**
 * Browser tests for automation/scripts/scenario-runner/kit.js + session.js against a local fixture server
 * (no QA environment, no shared accounts) — run from repo root:
 *   node tests/scenario-runner/test-kit-browser.js
 *
 * Needs automation/node_modules (cd automation && npm ci) and the Playwright Chromium build. Exits 1 on any FAIL.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');

const REPO = path.resolve(__dirname, '../..');
const AUTO = path.join(REPO, 'automation');
if (!fs.existsSync(path.join(AUTO, 'node_modules/playwright'))) {
  console.log('SKIP: automation/node_modules not installed (cd automation && npm ci)');
  process.exit(2);
}

let PASS = 0;
let FAIL = 0;
const check = (cond, msg, extra) => {
  if (cond) {
    PASS++;
    console.log(`ok   ${msg}`);
  } else {
    FAIL++;
    console.log(
      `FAIL ${msg}${extra ? `\n     ${String(extra).slice(0, 800).split('\n').join('\n     ')}` : ''}`
    );
  }
};

const hits = {};
const page = (body, head = '') =>
  `<!doctype html><html><head><title>Fixture</title>${head}</head><body>${body}</body></html>`;
const ROUTES = {
  '/slow': () =>
    page(`<div class="loading">Loading…</div><main id="m"></main>
      <script>setTimeout(()=>{document.querySelector('.loading').remove();m.innerHTML='<h1>Patients</h1><p id="count">Total: 42</p>'},1200)</script>`),
  '/spa': () =>
    page(`<button id="go">Open reports</button><div id="view"></div>
      <script>go.onclick=()=>{history.pushState({},'','/spa/reports');setTimeout(async()=>{const r=await fetch('/api/reports');const d=await r.json();
      view.innerHTML='<table><tr><th>Name</th></tr>'+d.map(x=>'<tr><td>'+x+'</td></tr>').join('')+'</table>'},500)}</script>`),
  '/api/reports': (req, res) =>
    setTimeout(
      () => (
        res.setHeader('content-type', 'application/json'),
        res.end('["Q3 summary","Q4 draft"]')
      ),
      400
    ),
  '/navflaky': (req, res, n) =>
    n === 1 ? req.socket.destroy() : res.end(page('<h1>Patients</h1>')),
  '/flakyrender': (req, res, n) =>
    res.end(
      n === 1 ? page('<div class="spinner">…</div>') : page('<h1>Patients</h1><p>Total: 42</p>')
    ),
  '/absent': () => page('<h1>Reports</h1><button>Print</button>'),
  '/hidden': () =>
    page(
      '<h1>Patient</h1><button style="display:none">Delete</button><button disabled>Save</button>'
    ),
  '/wrong': () => page('<h1>Patients</h1><p id="count">Total: 41</p>'),
  '/toast': () =>
    page(`<h1>New patient</h1><button id="save">Save</button><div id="t"></div>
      <script>save.onclick=()=>setTimeout(()=>{t.innerHTML='<div role="status">Patient saved successfully</div>';setTimeout(()=>t.innerHTML='',600)},300)</script>`),
  '/broken': () => page('<p>Something went wrong. Please try again.</p>'),
  '/blank-login': () => page('<p>Loading sign-in…</p>'),
  '/save-redirect': () =>
    page(
      `<h1>Edit patient</h1><button id="save">Save</button><script>save.onclick=()=>location.href='/saved'</script>`
    ),
  '/static-msg': () => page('<h1>Settings</h1><p>Changes saved</p><button>Save</button>'),
  '/saved': () =>
    page(
      `<h1>Patients</h1><div id="t" role="status">Changes saved</div><script>setTimeout(()=>t.remove(),1500)</script>`
    ),
  '/down': (req, res) => ((res.statusCode = 503), res.end('Service Unavailable')),
  '/login': () =>
    page(`<form id="f"><label>Email <input name="email" type="email"></label><label>Password <input type="password" id="pw"></label>
      <button type="submit">Sign in</button></form><p id="err"></p>
      <script>history.replaceState({},'','/login?next=/dashboard');
      f.onsubmit=(e)=>{e.preventDefault();if(pw.value==='correct-horse-battery'){document.cookie='sess=1; path=/';location.href='/dashboard'}else{err.textContent='Invalid email or password'}}</script>`),
  '/dashboard': (req, res) => protectedPage(req, res, '<h1>Dashboard</h1>'),
  '/app': (req, res) => protectedPage(req, res, '<h1>Patients</h1>'),
};
function protectedPage(req, res, body) {
  if (!/(^|;\s*)sess=1/.test(req.headers.cookie || '')) {
    res.statusCode = 302;
    res.setHeader('location', '/login');
    return res.end();
  }
  res.end(page(body));
}
const server = http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  hits[p] = (hits[p] || 0) + 1;
  const h = ROUTES[p];
  if (!h) return ((res.statusCode = 404), res.end('nf'));
  res.setHeader('content-type', 'text/html');
  const out = h(req, res, hits[p]);
  if (typeof out === 'string') res.end(out);
});

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const BASE = `http://127.0.0.1:${server.address().port}`;
  Object.assign(process.env, {
    BASE_URL: BASE,
    LOGIN_PATH: '/login',
    LOGIN_SUCCESS_URL_REGEX: 'dashboard',
    RUNNER_NAV_TIMEOUT: '5000',
    RUNNER_READY_TIMEOUT: '2500',
    RUNNER_CHECK_TIMEOUT: '1500',
    RUNNER_MAX_RETRIES: '1',
    RUNNER_READY_SELECTOR: '',
    RUNNER_APP_ERROR_TEXT: 'Something went wrong',
    RUNNER_TRACE: 'off',
    TEST_ADMIN_EMAIL: 'maria.lopez@example.test', // synthetic fixture account
    TEST_ADMIN_PASSWORD: 'correct-horse-battery',
    TEST_USER_EMAIL: 'maria.lopez@example.test',
    TEST_USER_PASSWORD: 'wrong-password',
  });
  const kit = require(path.join(AUTO, 'scripts/scenario-runner/kit.js'));
  const session = require(path.join(AUTO, 'scripts/scenario-runner/session.js'));
  const results = require(path.join(AUTO, 'scripts/scenario-runner/results.js'));
  const C = kit.CATEGORIES;
  const { chromium } = require(path.join(AUTO, 'node_modules/playwright'));
  const RUN = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-kit-'));
  const browser = await chromium.launch();
  const fresh = async () => {
    const context = await browser.newContext();
    return { context, page: await context.newPage() };
  };
  const heading = (p, name) => p.getByRole('heading', { name });

  try {
    // 1. slow page
    {
      const { page: p } = await fresh();
      await p.goto(BASE + '/slow', { waitUntil: 'domcontentloaded' });
      const naive = await p.getByRole('heading', { name: 'Patients' }).count();
      const r = await kit.waitForAppReady(p, { ready: heading(p, 'Patients') });
      check(
        naive === 0 && r.ok && r.elapsedMs >= 900,
        '1: slow page — a check right after load would miss it; readiness waits until it renders',
        JSON.stringify(r)
      );
      const t = await kit.checkText(p.locator('#count'), 'Total: 42');
      check(t.status === 'passed', '1: verification passes once the content is ready');
    }
    // 2. SPA route change + async component
    {
      const { page: p } = await fresh();
      await kit.gotoReady(p, '/spa', { ready: p.getByRole('button', { name: 'Open reports' }) });
      await p.getByRole('button', { name: 'Open reports' }).click();
      const u = await kit.checkUrl(p, /\/spa\/reports$/);
      const row = await kit.checkText(p.getByRole('cell', { name: 'Q3 summary' }), 'Q3 summary');
      check(
        u.status === 'passed' && row.status === 'passed',
        '2: SPA route change + component rendered after fetch both verified',
        JSON.stringify({ u, row })
      );
    }
    // 3. transient navigation failure recovered by a controlled retry
    {
      const { page: p, context } = await fresh();
      const r = await kit.runScenario({
        id: 'NAV-1',
        title: 'Open Patients',
        page: p,
        context,
        runDir: RUN,
        setup: ({ page: pg, step }) =>
          step('Open /navflaky', () =>
            kit.gotoReady(pg, '/navflaky', { ready: heading(pg, 'Patients') })
          ),
        points: [
          {
            name: 'Heading shown',
            check: ({ page: pg }) => kit.checkVisible(heading(pg, 'Patients')),
          },
        ],
      });
      check(
        r.status === 'Pass' &&
          r.diagnosis === C.FLAKY_PASSED_ON_RETRY &&
          r.attempts[0].category === C.NAVIGATION_FAILURE,
        '3/6: dropped connection -> NAVIGATION_FAILURE, retry passes -> FLAKY_PASSED_ON_RETRY',
        JSON.stringify(r.attempts.map((a) => [a.category, a.setup]))
      );
      check(
        r.attempts[0].evidence.some((e) => e.endsWith('.png')) &&
          r.attempts[0].recovery.action === 'fresh navigation via setup',
        '6: first-attempt evidence and recovery action retained'
      );
    }
    // 6. render failure on first load, retry passes
    {
      const { page: p } = await fresh();
      const r = await kit.runScenario({
        id: 'RND-1',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) =>
          kit.gotoReady(pg, '/flakyrender', { ready: heading(pg, 'Patients') }),
        points: [
          {
            name: 'Total',
            check: ({ page: pg }) => kit.checkText(pg.getByText(/^Total:/), 'Total: 42'),
          },
        ],
      });
      check(
        r.status === 'Pass' && r.flaky && r.initialFailure.category === C.PAGE_NOT_READY,
        '6: page not ready on attempt 1, passes on retry -> flaky Pass with initial failure kept',
        JSON.stringify(r.initialFailure)
      );
    }
    // 4. element genuinely absent
    {
      const { page: p } = await fresh();
      const r = await kit.runScenario({
        id: 'ABS-1',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) =>
          kit.gotoReady(pg, '/absent?token=abc123secret', { ready: heading(pg, 'Reports') }),
        points: [
          {
            name: 'Export button',
            check: ({ page: pg }) => kit.checkVisible(pg.getByRole('button', { name: 'Export' })),
          },
        ],
      });
      const pt = r.points[0];
      check(
        pt.status === 'error' && pt.actual === 'not found (0 matches)' && pt.locator.count === 0,
        '4: absent element -> "not found (0 matches)" with locator state'
      );
      check(
        r.status === 'Unable to Execute' &&
          r.diagnosis === C.LOCATOR_OR_AUTOMATION_FAILURE &&
          r.needsReview &&
          r.attempts.length === 2,
        '4: absent is not auto-Failed; retried once, then flagged for evidence review'
      );
      check(
        !JSON.stringify(r).includes('abc123secret') &&
          r.attempts[0].diagnostics.url.endsWith('/absent'),
        'secrets: URL query tokens never stored in results'
      );
      check(
        Array.isArray(r.attempts[0].diagnostics.session.cookies),
        '9: diagnostics carry URL, title, console/network errors and session key names'
      );
    }
    // 5. exists but hidden / disabled
    {
      const { page: p } = await fresh();
      await kit.gotoReady(p, '/hidden', { ready: heading(p, 'Patient') });
      const hid = await kit.checkVisible(
        p.getByRole('button', { name: 'Delete', includeHidden: true })
      );
      const dis = await kit.checkEnabled(p.getByRole('button', { name: 'Save' }));
      check(
        hid.status === 'error' && /present but not visible \(1 match, 0 visible\)/.test(hid.actual),
        '5: hidden element distinguished from an absent one',
        hid.actual
      );
      check(
        dis.status === 'failed' && dis.expected === 'enabled' && dis.actual === 'disabled',
        '5: disabled element -> assertion mismatch (enabled vs disabled)'
      );
    }
    // 7. consistently wrong value
    {
      const { page: p } = await fresh();
      const r = await kit.runScenario({
        id: 'VAL-1',
        role: 'admin',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/wrong', { ready: heading(pg, 'Patients') }),
        points: [
          {
            name: 'Total count',
            check: ({ page: pg }) => kit.checkText(pg.locator('#count'), 'Total: 42'),
          },
        ],
      });
      check(
        r.status === 'Fail' &&
          r.diagnosis === C.APPLICATION_FAILURE &&
          r.actual === 'Total: 41' &&
          r.attempts.length === 1,
        '7: wrong value -> Fail with exact actual text, not retried away',
        JSON.stringify({ s: r.status, a: r.actual, n: r.attempts.length })
      );
    }
    // 8. session expiry + recovery via relogin; and without relogin
    {
      const { page: p, context } = await fresh();
      let relogins = 0;
      const r = await kit.runScenario({
        id: 'SES-1',
        page: p,
        runDir: RUN,
        relogin: async () => {
          relogins++;
          await context.addCookies([{ name: 'sess', value: '1', url: BASE }]);
        },
        setup: ({ page: pg }) => kit.gotoReady(pg, '/app', { ready: heading(pg, 'Patients') }),
        points: [
          {
            name: 'Patients heading',
            check: ({ page: pg }) => kit.checkVisible(heading(pg, 'Patients')),
          },
        ],
      });
      check(
        r.status === 'Pass' &&
          r.flaky &&
          r.attempts[0].category === C.SESSION_OR_AUTH_FAILURE &&
          relogins === 1,
        '8: expired session -> redirect detected, re-login, retry passes',
        JSON.stringify(r.attempts.map((a) => a.setup))
      );
      const { page: p2, context: c2 } = await fresh();
      await c2.addCookies([{ name: 'sess', value: '1', url: BASE }]);
      const r2 = await kit.runScenario({
        id: 'SES-2',
        page: p2,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/app', { ready: heading(pg, 'Patients') }),
        points: [
          {
            name: 'Session expires mid-scenario',
            check: async ({ page: pg }) => (
              await c2.clearCookies(),
              await pg.goto(BASE + '/app'),
              true
            ),
          },
          {
            name: 'Patients heading',
            check: ({ page: pg }) => kit.checkVisible(heading(pg, 'Patients')),
          },
          { name: 'Independent check', independent: true, check: () => true },
        ],
      });
      check(
        r2.status === 'Unable to Execute' &&
          r2.diagnosis === C.SESSION_OR_AUTH_FAILURE &&
          r2.points[2].status === 'untested',
        '8: mid-run session loss without relogin -> Unable to Execute; later points (even independent) untested',
        JSON.stringify(r2.points.map((x) => [x.name, x.status, x.category]))
      );
    }
    // session.js: real login form, path-based success check
    {
      const { page: p } = await fresh();
      let err = null;
      try {
        await session.login(p, 'user');
      } catch (e) {
        err = e;
      }
      check(
        err &&
          err.category === C.SESSION_OR_AUTH_FAILURE &&
          /Invalid email or password/.test(err.message),
        'session: wrong password on /login?next=/dashboard is a login failure (old full-URL check would pass)',
        err && err.message
      );
      check(
        err && !err.message.includes('wrong-password'),
        'session: password never appears in the error'
      );
      const { page: p2 } = await fresh();
      const landed = await session.login(p2, 'admin');
      check(/\/dashboard$/.test(landed), 'session: valid login lands and waits for the app');
    }
    // 9. environment / dependency unavailable
    {
      const { page: p } = await fresh();
      const down = await kit.gotoReady(p, '/down');
      const spare = http.createServer();
      await new Promise((r) => spare.listen(0, '127.0.0.1', r));
      const deadPort = spare.address().port;
      await new Promise((r) => spare.close(r));
      const closed = await kit.gotoReady(p, `http://127.0.0.1:${deadPort}/`);
      check(
        down.category === C.ENVIRONMENT_FAILURE && down.httpStatus === 503,
        '9: HTTP 503 -> ENVIRONMENT_FAILURE'
      );
      check(
        closed.category === C.ENVIRONMENT_FAILURE,
        '9: unreachable host -> ENVIRONMENT_FAILURE',
        JSON.stringify(closed)
      );
      const r = await kit.runScenario({
        id: 'ENV-1',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/down'),
        points: [{ name: 'x', check: () => true }],
      });
      check(
        r.status === 'Unable to Execute' &&
          r.diagnosis === C.ENVIRONMENT_FAILURE &&
          r.points[0].status === 'untested',
        '9: environment blocker -> Unable to Execute, points untested (not passed)'
      );
    }
    // 10. partial + dependent/independent points
    {
      const { page: p } = await fresh();
      const r = await kit.runScenario({
        id: 'PRT-1',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/wrong', { ready: heading(pg, 'Patients') }),
        points: [
          { name: 'Heading', check: ({ page: pg }) => kit.checkVisible(heading(pg, 'Patients')) },
          { name: 'Export file contents', untestable: 'needs backend file check' },
        ],
      });
      check(
        r.status === 'Unable to Execute' &&
          r.diagnosis === C.PARTIAL_EXECUTION &&
          r.untested.length === 1,
        '10: passed + required untested -> partial, not Pass'
      );
      const r2 = await kit.runScenario({
        id: 'PRT-2',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/wrong', { ready: heading(pg, 'Patients') }),
        points: [
          {
            name: 'Total',
            check: ({ page: pg }) => kit.checkText(pg.locator('#count'), 'Total: 42'),
          },
          { name: 'Depends on total', check: () => true },
          {
            name: 'Heading (independent)',
            independent: true,
            check: ({ page: pg }) => kit.checkVisible(heading(pg, 'Patients')),
          },
        ],
      });
      check(
        r2.points.map((x) => x.status).join() === 'failed,untested,passed' && r2.status === 'Fail',
        '10: dependent point stops after a failure; independent point still checked'
      );
    }
    // transient message
    {
      const { page: p } = await fresh();
      await kit.gotoReady(p, '/toast', { ready: heading(p, 'New patient') });
      const m = await kit.checkMessage(
        p,
        () => p.getByRole('button', { name: 'Save' }).click(),
        'Patient saved successfully'
      );
      await p.getByText('Patient saved successfully').waitFor({ state: 'detached' });
      const gone = await p.getByText('Patient saved successfully').count();
      check(
        m.status === 'passed' && m.actual === 'Patient saved successfully',
        'toast: transient message captured with its exact text'
      );
      check(
        gone === 0,
        'toast: message already gone afterwards (a later body-text check would have missed it)'
      );
    }
    // toast shown on the page the action navigated to
    {
      const { page: p } = await fresh();
      await kit.gotoReady(p, '/save-redirect', { ready: heading(p, 'Edit patient') });
      const m = await kit.checkMessage(
        p,
        () => p.getByRole('button', { name: 'Save' }).click(),
        'Changes saved'
      );
      check(
        m.status === 'passed' && m.actual === 'Changes saved',
        'toast: message after a redirect is still captured (no false Fail)',
        JSON.stringify(m)
      );
    }
    // false-pass guards: pre-existing text, checkHidden without anchor
    {
      const { page: p } = await fresh();
      await kit.gotoReady(p, '/static-msg', { ready: heading(p, 'Settings') });
      const m = await kit.checkMessage(
        p,
        () => p.getByRole('button', { name: 'Save' }).click(),
        'Changes saved',
        { timeout: 800 }
      );
      check(
        m.status === 'failed',
        'toast: text already on screen before the action never counts as the new message',
        JSON.stringify(m)
      );
      const h = await kit.checkHidden(p.getByRole('button', { name: 'Delete' }));
      check(
        h.status === 'error' && /needs an anchor/.test(h.actual),
        'checkHidden without an anchor is refused (no instant false pass)'
      );
      const h2 = await kit.checkHidden(p.getByRole('button', { name: 'Delete' }), {
        anchor: heading(p, 'Settings'),
      });
      check(
        h2.status === 'passed',
        'checkHidden with a rendered anchor passes for a genuinely absent element'
      );
    }
    // login screen that never renders is a readiness problem, not a credentials problem
    {
      const { page: p } = await fresh();
      process.env.LOGIN_PATH = '/blank-login';
      let err = null;
      try {
        await session.login(p, 'admin');
      } catch (e) {
        err = e;
      }
      process.env.LOGIN_PATH = '/login';
      check(
        err && err.category === C.PAGE_NOT_READY && /login screen/.test(err.message),
        'session: login form never rendered -> PAGE_NOT_READY, not SESSION_OR_AUTH_FAILURE',
        err && `${err.category}: ${err.message}`
      );
    }
    // side effects -> never retried
    {
      const { page: p } = await fresh();
      hits['/navflaky'] = 0;
      const r = await kit.runScenario({
        id: 'SIDE-1',
        page: p,
        runDir: RUN,
        sideEffects: true,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/navflaky', { ready: heading(pg, 'Patients') }),
        points: [{ name: 'Create record', check: () => true }],
      });
      check(
        r.attempts.length === 1 &&
          r.status === 'Unable to Execute' &&
          /side effects/.test(r.attempts[0].retry.reason),
        'retry: side-effect scenario is never retried'
      );
    }
    // application error screen: retried once, Fail only when reproduced
    {
      const { page: p } = await fresh();
      const r = await kit.runScenario({
        id: 'ERR-1',
        page: p,
        runDir: RUN,
        setup: ({ page: pg }) => kit.gotoReady(pg, '/broken', { ready: heading(pg, 'Patients') }),
        points: [{ name: 'Heading', check: () => true }],
      });
      check(
        r.status === 'Fail' &&
          r.diagnosis === C.APPLICATION_FAILURE &&
          r.confirmation === 'reproduced-on-retry' &&
          /Something went wrong/.test(r.comment),
        'app error screen reproduced on retry -> confirmed Fail',
        r.comment
      );
    }
    // 11. persisted incrementally, resumable
    {
      const data = results.readFile(path.join(RUN, 'results.json'));
      const ids = data.results.map((x) => x.id);
      check(
        ['NAV-1', 'ABS-1', 'VAL-1', 'SES-1', 'ENV-1'].every((i) => ids.includes(i)) &&
          data.results.every((x) => x.complete),
        '11: each scenario persisted to results.json as soon as it finished'
      );
      const pend = results.pending([{ id: 'NAV-1' }, { id: 'NEW-1' }], data);
      check(
        pend.done.join() === 'NAV-1' && pend.notStarted.join() === 'NEW-1',
        '11: resume plan skips completed scenarios'
      );
      const raw = fs.readFileSync(path.join(RUN, 'results.json'), 'utf8');
      check(
        !/correct-horse-battery|wrong-password/.test(raw),
        'secrets: no password in results.json'
      );
    }
  } catch (e) {
    FAIL++;
    console.log('FAIL unexpected error:', e.stack);
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(RUN, { recursive: true, force: true });
  }
  console.log(`\n${PASS} passed, ${FAIL} failed`);
  process.exit(FAIL ? 1 : 0);
})();
