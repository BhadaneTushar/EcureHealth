// Execution kit for Scenario Runner probe scripts: page readiness, verification points, failure diagnosis,
// bounded retry with recovery, and evidence capture. Every probe script uses this instead of ad-hoc waits.
//
//   const { open } = require('<repo>/automation/scripts/scenario-runner/session');
//   const kit = require('<repo>/automation/scripts/scenario-runner/kit');
//   const s = await open('admin');
//   const result = await kit.runScenario({
//     id: 'TC-12', title: 'Search patients by name', role: 'admin', runDir, page: s.page, context: s.context,
//     relogin: () => s.login(),                       // lets a SESSION_OR_AUTH_FAILURE recover once
//     sideEffects: false,                             // true = creates/sends/changes data -> never retried
//     setup: ({ page, step }) =>
//       step('Open Patients from the left menu', () =>
//         kit.gotoReady(page, '/patients', { ready: page.getByRole('heading', { name: 'Patients' }) })),
//     points: [
//       { name: 'Search box shown', check: ({ page }) => kit.checkVisible(page.getByRole('searchbox')) },
//       { name: 'Row shows the searched name', check: async ({ page, step }) => {
//           await step('Type "Maria Lopez" in Search', () => page.getByRole('searchbox').fill('Maria Lopez'));
//           return kit.checkText(page.getByRole('row').nth(1), 'Maria Lopez');
//       } },
//       { name: 'Export works', untestable: 'needs backend file check' },
//     ],
//   });
//
// Point flags: required (default true), independent (default false: skipped once an earlier point fails),
// sideEffect (true: once it runs the scenario is no longer retried), revalidate (default true).
// step(desc, fn, { sideEffect: true }) marks a submit/delete/send action the same way.
// Uniqueness: checkVisible passes if any match is visible; checkText / checkEnabled require exactly one.
// checkHidden requires an `anchor`. A scenario with no passed required point is never a Pass.
// Config (automation/.env): RUNNER_NAV_TIMEOUT, RUNNER_READY_TIMEOUT, RUNNER_CHECK_TIMEOUT, RUNNER_MAX_RETRIES,
// RUNNER_READY_SELECTOR, RUNNER_LOADING_SELECTOR, RUNNER_APP_ERROR_TEXT, RUNNER_TRACE, LOGIN_PATH, BASE_URL.
const fs = require('fs');
const path = require('path');
const D = require('./diagnosis');
const results = require('./results');

const AUTO = path.resolve(__dirname, '../..');
const REPO = path.resolve(AUTO, '..');
try {
  require(AUTO + '/node_modules/dotenv').config({ path: AUTO + '/.env', quiet: true });
} catch {
  // dotenv missing: rely on the process environment
}
const { expect } = require(AUTO + '/node_modules/@playwright/test');

const C = D.CATEGORIES;
const DEFAULT_LOADING =
  '[aria-busy="true"], .loading, .loader, .spinner, [class*="skeleton" i], .MuiCircularProgress-root, .ant-spin-spinning';

const num = (v, d) => (v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : d);
function config(env = process.env) {
  return {
    base: (env.BASE_URL || '').replace(/\/$/, ''),
    loginPath: env.LOGIN_PATH || '/login',
    navTimeout: num(env.RUNNER_NAV_TIMEOUT, 30000),
    readyTimeout: num(env.RUNNER_READY_TIMEOUT, 15000),
    checkTimeout: num(env.RUNNER_CHECK_TIMEOUT, 8000),
    maxRetries: Math.max(0, Math.min(num(env.RUNNER_MAX_RETRIES, 1), D.MAX_RETRIES)),
    readySelector: env.RUNNER_READY_SELECTOR || '',
    loadingSelector: env.RUNNER_LOADING_SELECTOR === undefined ? DEFAULT_LOADING : env.RUNNER_LOADING_SELECTOR,
    appErrorText: env.RUNNER_APP_ERROR_TEXT || '',
    trace: env.RUNNER_TRACE || 'off', // off | on-failure (traces can hold auth headers — keep local)
  };
}

// ---------- redaction ----------
const SECRET_PARAM = /([?&#](?:[^=&#]*(?:token|code|otp|pass(?:word)?|secret|key|sig|session|auth)[^=&#]*)=)[^&#]*/gi;
function redact(text) {
  return String(text ?? '')
    .replace(/eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, '[redacted-jwt]')
    .replace(/\b(Bearer|Basic)\s+[\w.~+/=-]+/gi, '$1 [redacted]')
    .replace(SECRET_PARAM, '$1[redacted]');
}
// URL without query string (tokens, codes) — origin + path (+ hash route without its query).
function safeUrl(u) {
  try {
    const x = new URL(u);
    if (!/^https?:$/.test(x.protocol)) return x.protocol + (x.pathname || '');
    return x.origin + x.pathname + (x.hash ? x.hash.split('?')[0] : '');
  } catch {
    return redact(u);
  }
}

const slug = (s) =>
  String(s || 'x')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'x';
const iso = () => new Date().toISOString();
const rel = (p) => path.relative(REPO, p).replace(/\\/g, '/');

// ---------- readiness ----------
function onLoginPage(page, cfg = config()) {
  try {
    const u = new URL(page.url());
    const norm = (p) => p.replace(/\/+$/, '') || '/';
    return norm(u.pathname) === norm(cfg.loginPath) || norm((u.hash || '').replace(/^#/, '').split('?')[0]) === norm(cfg.loginPath);
  } catch {
    return false;
  }
}

const toLocators = (page, ready) =>
  (Array.isArray(ready) ? ready : ready ? [ready] : []).map((r) => (typeof r === 'string' ? page.locator(r) : r));

// No visible loading indicator for a stable 300 ms window (loaders often flicker between chained requests).
async function waitForLoaders(page, selector, timeout) {
  const key = `__runnerClear${Math.random().toString(36).slice(2)}`;
  await page.waitForFunction(
    ({ sel, key: k }) => {
      const busy = [...document.querySelectorAll(sel)].some((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
      });
      const now = performance.now();
      if (busy) {
        window[k] = null;
        return false;
      }
      if (window[k] == null) window[k] = now;
      return now - window[k] >= 300;
    },
    { sel: selector, key },
    { timeout, polling: 100 }
  );
}

async function appErrorVisible(page, cfg) {
  if (!cfg.appErrorText) return null;
  let re;
  try {
    re = new RegExp(cfg.appErrorText, 'i');
  } catch {
    return null; // invalid RUNNER_APP_ERROR_TEXT: reported by config check, never thrown from readiness
  }
  const body = await page.locator('body').innerText({ timeout: 2000 }).catch(() => '');
  const m = body.match(re);
  return m ? m[0] : null;
}

async function notReady(page, cfg, stage, reason, opts = {}) {
  if (!opts.allowLogin && onLoginPage(page, cfg))
    return { ok: false, stage, category: C.SESSION_OR_AUTH_FAILURE, reason: `redirected to login (${safeUrl(page.url())})` };
  const err = await appErrorVisible(page, cfg);
  if (err) return { ok: false, stage, category: C.APPLICATION_FAILURE, reason: `application error screen: "${err}"` };
  return { ok: false, stage, category: C.PAGE_NOT_READY, reason, url: safeUrl(page.url()) };
}

// Application readiness (not just document load): DOM parsed -> ready indicator(s) visible -> no visible
// loading indicator. Returns { ok, ... } and never throws for a not-ready page.
async function waitForAppReady(page, opts = {}) {
  const cfg = config();
  const timeout = opts.timeout ?? cfg.readyTimeout;
  const t0 = Date.now();
  const left = () => Math.max(1, timeout - (Date.now() - t0));
  const warnings = [];
  try {
    await page.waitForLoadState('domcontentloaded', { timeout: left() });
  } catch {
    return notReady(page, cfg, 'document', `document not loaded within ${timeout} ms`, opts);
  }
  const ready = toLocators(page, opts.ready ?? (cfg.readySelector || null));
  if (!ready.length) {
    // Without an indicator a blank SPA shell must not count as ready: require rendered body text.
    warnings.push('no ready indicator given — checks rely on their own auto-wait');
    try {
      await page.waitForFunction(() => ((document.body && document.body.innerText) || '').trim().length > 0, null, { timeout: left(), polling: 100 });
    } catch {
      return notReady(page, cfg, 'app', `page rendered no content within ${timeout} ms`, opts);
    }
  }
  for (const loc of ready) {
    try {
      await loc.filter({ visible: true }).first().waitFor({ state: 'visible', timeout: left() });
    } catch (e) {
      if (/not a valid selector|SyntaxError|Unexpected token/i.test(e.message))
        return { ok: false, stage: 'app', category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: `invalid ready selector: ${String(loc)}` };
      return notReady(page, cfg, 'app', `ready indicator not visible within ${timeout} ms: ${String(loc)}`, opts);
    }
  }
  const loading = opts.loading === false ? '' : opts.loading || cfg.loadingSelector;
  if (loading) {
    try {
      await waitForLoaders(page, loading, left());
    } catch (e) {
      if (/not a valid selector|SyntaxError/i.test(e.message))
        return { ok: false, stage: 'loading', category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: `invalid loading selector: ${loading}` };
      if (!ready.length) return notReady(page, cfg, 'loading', `loading indicator still visible after ${timeout} ms`, opts);
      warnings.push('loading indicator still visible although the ready indicator is shown');
    }
  }
  if (!opts.allowLogin && onLoginPage(page, cfg))
    return { ok: false, stage: 'app', category: C.SESSION_OR_AUTH_FAILURE, reason: 'on the login page' };
  return { ok: true, stage: 'app', url: safeUrl(page.url()), elapsedMs: Date.now() - t0, warnings };
}

function navError(e, url) {
  const c = D.classifyError(e);
  const cat = c.category === C.UNRESOLVED || c.category === C.LOCATOR_OR_AUTOMATION_FAILURE ? C.NAVIGATION_FAILURE : c.category;
  return { ok: false, stage: 'document', category: cat, reason: `${safeUrl(url)}: ${c.reason}` };
}

// Navigate and wait until the screen is usable. opts: ready, url (expected route: string/RegExp/fn),
// allowLogin, timeout, navTimeout. Returns a readiness result (never throws for env/nav problems).
async function gotoReady(page, target, opts = {}) {
  const cfg = config();
  const url = /^[a-z]+:/i.test(target) ? target : cfg.base + target;
  if (!/^[a-z]+:/i.test(url))
    return { ok: false, stage: 'document', category: C.ENVIRONMENT_FAILURE, reason: 'BASE_URL missing in automation/.env' };
  let res;
  try {
    res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: opts.navTimeout ?? cfg.navTimeout });
  } catch (e) {
    return navError(e, url);
  }
  const status = res ? res.status() : null;
  if ([502, 503, 504].includes(status))
    return { ok: false, stage: 'document', category: C.ENVIRONMENT_FAILURE, reason: `HTTP ${status} for ${safeUrl(url)}`, httpStatus: status };
  if (status >= 400)
    return { ok: false, stage: 'document', category: C.NAVIGATION_FAILURE, reason: `HTTP ${status} for ${safeUrl(url)}`, httpStatus: status };
  if (opts.url) {
    try {
      await page.waitForURL(opts.url, { timeout: opts.timeout ?? cfg.readyTimeout });
    } catch {
      if (!opts.allowLogin && onLoginPage(page, cfg))
        return { ok: false, stage: 'route', category: C.SESSION_OR_AUTH_FAILURE, reason: 'redirected to login' };
      return { ok: false, stage: 'route', category: C.NAVIGATION_FAILURE, reason: `expected route ${opts.url} but on ${safeUrl(page.url())}` };
    }
  }
  return waitForAppReady(page, opts);
}

// Before each point: same page still usable — not bounced to login, no loader in the way.
async function revalidate(page, cfg = config()) {
  if (page.isClosed()) return { ok: false, category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: 'page closed' };
  if (onLoginPage(page, cfg)) return { ok: false, category: C.SESSION_OR_AUTH_FAILURE, reason: `session lost: redirected to login (${safeUrl(page.url())})` };
  if (cfg.loadingSelector) {
    try {
      await waitForLoaders(page, cfg.loadingSelector, cfg.readyTimeout);
    } catch {
      return notReady(page, cfg, 'loading', `loading indicator still visible after ${cfg.readyTimeout} ms`);
    }
  }
  return { ok: true };
}

// ---------- locator state ----------
async function inspect(locator) {
  const out = { strategy: String(locator), count: 0, visible: 0, enabled: null, text: null };
  try {
    out.count = await locator.count();
    for (let i = 0; i < Math.min(out.count, 10); i++) {
      const el = locator.nth(i);
      if (!(await el.isVisible())) continue;
      out.visible++;
      if (out.enabled === null) {
        out.enabled = await el.isEnabled().catch(() => null);
        out.text = redact((await el.innerText({ timeout: 1000 }).catch(() => '')).trim().slice(0, 300));
      }
    }
  } catch (e) {
    out.error = String(e.message).split('\n')[0];
  }
  return out;
}

const describeState = (st) =>
  st.count === 0
    ? 'not found (0 matches)'
    : st.visible === 0
      ? `present but not visible (${st.count} match${st.count > 1 ? 'es' : ''}, 0 visible)`
      : `${st.visible} visible match(es)`;

// Wait for a visible match; with unique=true more than one visible match is an automation problem.
async function visibleTarget(locator, timeout, unique) {
  const vis = locator.filter({ visible: true });
  try {
    await vis.first().waitFor({ state: 'visible', timeout });
  } catch (e) {
    const st = await inspect(locator);
    if (/not a valid selector|SyntaxError/i.test(e.message)) return { err: `invalid locator: ${e.message.split('\n')[0]}`, st };
    return { err: describeState(st), st };
  }
  const st = await inspect(locator);
  if (unique && st.visible > 1) return { err: `ambiguous locator: ${st.visible} visible matches`, st };
  return { target: vis.first(), st };
}

const locError = (expected, w) =>
  D.point('error', { category: C.LOCATOR_OR_AUTOMATION_FAILURE, expected, actual: w.err, locator: w.st });

// ---------- verification points ----------
async function checkVisible(locator, o = {}) {
  const w = await visibleTarget(locator, o.timeout ?? config().checkTimeout, o.unique ?? false);
  if (w.err) return locError(o.expected || 'visible', w);
  return D.point('passed', { expected: o.expected || 'visible', actual: 'visible', locator: w.st });
}

// Absence is only meaningful once the screen rendered: pass an `anchor` that must be visible first.
async function checkHidden(locator, o = {}) {
  const t = o.timeout ?? config().checkTimeout;
  // Without an anchor a wrong locator or an unrendered screen would "pass" instantly.
  if (!o.anchor)
    return D.point('error', { category: C.LOCATOR_OR_AUTOMATION_FAILURE, expected: 'not visible', actual: 'checkHidden needs an anchor proving the screen rendered' });
  const a = await visibleTarget(o.anchor, t, false);
  if (a.err) return D.point('error', { category: C.PAGE_NOT_READY, expected: 'hidden', actual: `screen not rendered — anchor ${a.err}`, locator: a.st });
  try {
    await locator.filter({ visible: true }).first().waitFor({ state: 'hidden', timeout: t });
    return D.point('passed', { expected: 'not visible', actual: 'not visible' });
  } catch {
    const st = await inspect(locator);
    return D.point('failed', { category: C.ASSERTION_FAILURE, expected: 'not visible', actual: `visible: "${st.text || ''}"`, locator: st });
  }
}

async function checkText(locator, expected, o = {}) {
  const t = o.timeout ?? config().checkTimeout;
  const w = await visibleTarget(locator, t, o.unique ?? true);
  if (w.err) return locError(String(expected), w);
  const matcher = o.exact || expected instanceof RegExp ? expected : new RegExp(esc(expected), o.ignoreCase ? 'i' : '');
  try {
    await expect(w.target).toHaveText(matcher, { timeout: t, useInnerText: true });
    return D.point('passed', { expected: String(expected), actual: redact((await w.target.innerText()).trim()), locator: w.st });
  } catch (e) {
    const actual = e.matcherResult?.actual ?? (await w.target.innerText().catch(() => ''));
    return D.point('failed', { category: C.ASSERTION_FAILURE, expected: String(expected), actual: redact(String(actual).trim()), locator: await inspect(locator) });
  }
}
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function checkEnabled(locator, enabled = true, o = {}) {
  const t = o.timeout ?? config().checkTimeout;
  const want = enabled ? 'enabled' : 'disabled';
  const w = await visibleTarget(locator, t, o.unique ?? true);
  if (w.err) return locError(want, w);
  try {
    await expect(w.target).toBeEnabled({ enabled, timeout: t });
    return D.point('passed', { expected: want, actual: want, locator: w.st });
  } catch {
    return D.point('failed', { category: C.ASSERTION_FAILURE, expected: want, actual: enabled ? 'disabled' : 'enabled', locator: await inspect(locator) });
  }
}

async function checkUrl(page, pattern, o = {}) {
  const cfg = config();
  try {
    await page.waitForURL(pattern, { timeout: o.timeout ?? cfg.checkTimeout });
    return D.point('passed', { expected: String(pattern), actual: safeUrl(page.url()) });
  } catch {
    if (onLoginPage(page, cfg) && !o.allowLogin)
      return D.point('error', { category: C.SESSION_OR_AUTH_FAILURE, expected: String(pattern), actual: 'redirected to login' });
    return D.point('failed', { category: C.ASSERTION_FAILURE, expected: String(pattern), actual: safeUrl(page.url()) });
  }
}

// Transient messages (toasts vanish in ~3 s): record every text added to the DOM while `action` runs,
// then wait for one matching `expected`. Actual = the exact text that appeared (or that none did).
async function checkMessage(page, action, expected, o = {}) {
  const t = o.timeout ?? config().checkTimeout;
  const key = `__runnerSeen${Math.random().toString(36).slice(2)}`;
  const install = (k) => {
    window[k] = [];
    const obs = new MutationObserver((ms) => {
      for (const m of ms) {
        const nodes = m.type === 'characterData' ? [m.target.parentElement] : [...m.addedNodes];
        for (const n of nodes) {
          const txt = (n && (n.innerText || n.textContent)) || '';
          if (txt.trim()) window[k].push(txt.trim().slice(0, 500));
        }
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  };
  await page.evaluate(install, key).catch(() => {});
  const src = expected instanceof RegExp ? expected.source : esc(expected);
  const flags = expected instanceof RegExp ? expected.flags : '';
  // Matching lines already on screen before the action never count as the new message.
  const before = await page
    .evaluate(({ s, f }) => ((document.body && document.body.innerText) || '').split(/\r?\n/).filter((x) => new RegExp(s, f).test(x)).map((x) => x.trim()), { s: src, f: flags })
    .catch(() => []);
  try {
    await action();
  } catch (e) {
    const c = D.classifyError(e);
    return D.point('error', { category: c.category, expected: String(expected), actual: `action failed: ${c.reason}` });
  }
  try {
    const handle = await page.waitForFunction(
      ({ k, src: s, flags: f, before: pre }) => {
        const re = new RegExp(s, f);
        if (window[k]) return window[k].find((x) => re.test(x)) || null;
        // Observer gone = the action navigated: the message may be on the new page (but not pre-existing text).
        const line = ((document.body && document.body.innerText) || '').split(/\r?\n/).find((x) => re.test(x) && !pre.includes(x.trim()));
        return line ? line.trim() : null;
      },
      { k: key, src, flags, before },
      { timeout: t, polling: 50 }
    );
    return D.point('passed', { expected: String(expected), actual: redact(await handle.jsonValue()) });
  } catch {
    const seen = await page.evaluate((k) => window[k] || [], key).catch(() => []);
    return D.point('failed', {
      category: C.ASSERTION_FAILURE,
      expected: String(expected),
      actual: seen.length ? redact(seen.slice(-3).join(' | ')) : `(no new message within ${t} ms)`,
    });
  }
}

// Throw from setup/check when a prerequisite is missing: kit.blocked('TEST_DATA_FAILURE', 'no archived user').
function blocked(category, reason, extra = {}) {
  throw new D.KitError(category, reason, extra);
}
// Throw from setup when an expected readiness result came back not ok.
function ensure(r) {
  if (r && r.ok === false) throw new D.KitError(r.category, r.reason, r);
  return r;
}

// ---------- diagnostics ----------
function collect(page) {
  const out = { console: [], failedRequests: [], httpErrors: [] };
  const onConsole = (m) => m.type() === 'error' && out.console.push(redact(m.text()).slice(0, 300));
  const onFailed = (r) => out.failedRequests.push(`${r.method()} ${safeUrl(r.url())} — ${r.failure()?.errorText || 'failed'}`);
  const onResponse = (r) => r.status() >= 400 && out.httpErrors.push(`${r.status()} ${r.request().method()} ${safeUrl(r.url())}`);
  page.on('console', onConsole);
  page.on('requestfailed', onFailed);
  page.on('response', onResponse);
  return {
    out,
    dispose() {
      page.off('console', onConsole);
      page.off('requestfailed', onFailed);
      page.off('response', onResponse);
    },
  };
}

// Session state without values: cookie / storage key names only.
async function sessionState(page) {
  const cfg = config();
  const s = { onLoginPage: onLoginPage(page, cfg), cookies: [], localStorage: [], sessionStorage: [] };
  try {
    s.cookies = (await page.context().cookies()).map((c) => c.name);
    Object.assign(s, await page.evaluate(() => ({ localStorage: Object.keys(localStorage), sessionStorage: Object.keys(sessionStorage) })));
  } catch {
    // page navigating or closed
  }
  return s;
}

async function captureEvidence(page, runDir, id, n, label) {
  if (!runDir || page.isClosed()) return [];
  const dir = path.join(runDir, 'evidence');
  fs.mkdirSync(dir, { recursive: true });
  const base = path.join(dir, `${slug(id)}-a${n}-${slug(label)}`);
  const files = [];
  try {
    await page.screenshot({ path: base + '.png', fullPage: false });
    files.push(rel(base + '.png'));
  } catch {
    // screenshot impossible (page closed mid-navigation)
  }
  try {
    const aria = await page.locator('body').ariaSnapshot({ timeout: 3000 });
    fs.writeFileSync(base + '.aria.yml', redact(aria));
    files.push(rel(base + '.aria.yml'));
  } catch {
    // no accessibility snapshot available
  }
  return files;
}

// ---------- scenario runner ----------
async function runAttempt(spec, n, cfg) {
  const { page } = spec;
  const a = { n, startedAt: iso(), setup: null, points: [], observedSteps: [], evidence: [], sideEffectRan: false };
  const diag = collect(page);
  const tracing = cfg.trace === 'on-failure' && spec.context && spec.runDir;
  if (tracing) await spec.context.tracing.start({ screenshots: true, snapshots: true }).catch(() => {});
  // step(desc, fn, { sideEffect: true }) for submit / delete / send actions: the attempt is then never retried.
  const step = async (desc, fn, so = {}) => {
    const s = { n: a.observedSteps.length + 1, step: desc, at: iso() };
    a.observedSteps.push(s);
    if (so.sideEffect) a.sideEffectRan = true;
    try {
      const r = fn ? await fn() : undefined;
      if (r && r.ok === false) throw new D.KitError(r.category, r.reason, r);
      s.ok = true;
      return r;
    } catch (e) {
      s.ok = false;
      s.error = D.classifyError(e).reason;
      throw e;
    }
  };
  try {
    const r = spec.setup ? await spec.setup({ page, step, attempt: n }) : null;
    if (r && r.ok === false) throw new D.KitError(r.category, r.reason, r);
    a.setup = { ok: true, ...(r && r.warnings ? { warnings: r.warnings } : {}) };
  } catch (e) {
    a.setup = { ok: false, ...D.classifyError(e) };
    if (e.detail && e.detail.needsOtp) a.needsOtp = true;
  }
  // hard: setup / session / environment problem — nothing else is trustworthy. soft: an earlier point failed.
  let hard = a.setup.ok ? null : `not run — setup blocked (${a.setup.category})`;
  let soft = null;
  for (const p of spec.points || []) {
    const base = { name: p.name, required: p.required !== false };
    if (p.untestable) {
      a.points.push({ ...base, status: 'untested', reason: p.untestable });
      if (p.needsOtp) a.needsOtp = true;
      continue;
    }
    if (hard || (soft && !p.independent)) {
      a.points.push({ ...base, status: 'untested', reason: hard || soft });
      continue;
    }
    if (p.sideEffect) a.sideEffectRan = true;
    let res = null;
    if (p.revalidate !== false) {
      const rv = await revalidate(page, cfg);
      if (!rv.ok) res = D.point('error', { category: rv.category, actual: rv.reason });
    }
    if (!res) {
      try {
        res = D.normalizePoint(await p.check({ page, step, attempt: n }));
      } catch (e) {
        res = D.point('error', D.classifyError(e));
        res.actual = res.reason;
        if (e.detail && e.detail.needsOtp) a.needsOtp = true;
      }
    }
    a.points.push({ ...base, ...res, at: iso() });
    if (res.status !== 'passed') {
      if ([C.SESSION_OR_AUTH_FAILURE, C.ENVIRONMENT_FAILURE].includes(res.category)) hard = `not run — ${res.category} at "${p.name}"`;
      else soft = soft || `not run — depends on "${p.name}" (${res.status})`;
    }
  }
  a.category = D.attemptCategory(a);
  a.verifiedWorkflow = D.workflowVerified(a);
  a.endedAt = iso();
  if (a.category) {
    const fp = a.points.find((p) => p.status === 'failed' || p.status === 'error');
    a.evidence = await captureEvidence(page, spec.runDir, spec.id, n, fp ? fp.name : a.category);
    a.diagnostics = {
      url: page.isClosed() ? null : safeUrl(page.url()),
      title: page.isClosed() ? null : await page.title().catch(() => null),
      consoleErrors: diag.out.console.slice(-10),
      failedRequests: diag.out.failedRequests.slice(-10),
      httpErrors: diag.out.httpErrors.slice(-10),
      session: await sessionState(page),
    };
  }
  diag.dispose();
  if (tracing) {
    const file = path.join(spec.runDir, 'evidence', `${slug(spec.id)}-a${n}-trace.zip`);
    if (a.category) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      await spec.context.tracing.stop({ path: file }).then(() => a.evidence.push(rel(file))).catch(() => {});
    } else await spec.context.tracing.stop().catch(() => {});
  }
  return a;
}

async function recover(spec, category, cfg) {
  const { page } = spec;
  try {
    if (category === C.SESSION_OR_AUTH_FAILURE) {
      await spec.relogin();
      return { ok: true, action: 're-login via session.js' };
    }
    if (category === C.ENVIRONMENT_FAILURE) {
      const target = cfg.base || page.url();
      const res = await page.request.get(target, { timeout: cfg.readyTimeout, failOnStatusCode: false });
      return res.status() < 500
        ? { ok: true, action: `environment re-check (${res.status()})` }
        : { ok: false, action: `environment re-check (${res.status()})`, reason: 'still unavailable' };
    }
    return { ok: true, action: 'fresh navigation via setup' };
  } catch (e) {
    return { ok: false, action: 'recovery', reason: D.classifyError(e).reason };
  }
}

// Run one scenario: attempts with bounded, safe retry; result persisted to <runDir>/results.json at once.
async function runScenario(spec) {
  if (!spec.id || !spec.page) throw new Error('runScenario needs id and page');
  const cfg = config();
  const store = spec.runDir ? results.open(spec.runDir) : null;
  if (store) store.markStarted(spec.id, { row: spec.row, title: spec.title, role: spec.role });
  const retries = spec.sideEffects ? 0 : Math.min(spec.maxRetries ?? cfg.maxRetries, D.MAX_RETRIES);
  const attempts = [];
  for (let n = 1; n <= retries + 1; n++) {
    const a = await runAttempt(spec, n, cfg);
    attempts.push(a);
    if (!a.category) break;
    a.retry = D.retryDecision(a, { attemptsLeft: retries + 1 - n, sideEffects: spec.sideEffects, canRelogin: !!spec.relogin });
    if (!a.retry.retry) break;
    a.recovery = await recover(spec, a.category, cfg);
    if (!a.recovery.ok) break;
  }
  const result = D.finalize({ row: spec.row, id: spec.id, title: spec.title, role: spec.role, steps: spec.documentedSteps }, attempts);
  if (store) store.put(result);
  return result;
}

module.exports = {
  config,
  redact,
  safeUrl,
  onLoginPage,
  waitForAppReady,
  gotoReady,
  revalidate,
  inspect,
  checkVisible,
  checkHidden,
  checkText,
  checkEnabled,
  checkUrl,
  checkMessage,
  blocked,
  ensure,
  sessionState,
  runScenario,
  CATEGORIES: C,
};
