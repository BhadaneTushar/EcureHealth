// Role-based login for Scenario Runner probe scripts. Credentials come from automation/.env only.
//
//   const { open } = require('<repo>/automation/scripts/scenario-runner/session');
//   const { page, close } = await open('admin');
//
// CLI smoke check:  node session.js <role> [picker-option]   -> prints landing URL, never credentials.
//
// Roles (automation/.env):
//   admin -> TEST_ADMIN_EMAIL / TEST_ADMIN_PASSWORD
//   user  -> TEST_USER_EMAIL  / TEST_USER_PASSWORD
//   <any> -> ROLE_<NAME>_EMAIL / ROLE_<NAME>_PASSWORD   e.g. ROLE_CLINICIAN_EMAIL -> role "clinician"
//
// Optional login tuning (automation/.env) — defaults work for most email/password forms:
//   LOGIN_PATH=/login
//   LOGIN_EMAIL_SELECTOR, LOGIN_PASSWORD_SELECTOR, LOGIN_SUBMIT_SELECTOR   (CSS)
//   LOGIN_SUCCESS_URL_REGEX=dashboard|home                                 (where a logged-in user lands)
//   LOGIN_PICKER_TEXT="Select Your Program"   LOGIN_PICKER_CONTINUE="Continue"   (tenant/program picker, if any)
//   RUNNER_TIMEZONE=Asia/Kolkata
//   RUNNER_READY_SELECTOR / RUNNER_LOADING_SELECTOR                         (app-ready check after landing, see kit.js)
//
// Login errors carry err.category (diagnosis.js): SESSION_OR_AUTH_FAILURE for rejected credentials;
// ENVIRONMENT_FAILURE / NAVIGATION_FAILURE / PAGE_NOT_READY when the login screen itself is the problem.
const path = require('path');
const AUTO = path.resolve(__dirname, '../..');
require(AUTO + '/node_modules/dotenv').config({ path: AUTO + '/.env', quiet: true });
const { chromium } = require(AUTO + '/node_modules/playwright');
const kit = require('./kit');
const { KitError, CATEGORIES: C } = require('./diagnosis');

const env = process.env;
const BASE = (env.BASE_URL || '').replace(/\/$/, '');

function roles() {
  const map = {
    admin: ['TEST_ADMIN_EMAIL', 'TEST_ADMIN_PASSWORD'],
    user: ['TEST_USER_EMAIL', 'TEST_USER_PASSWORD'],
  };
  for (const k of Object.keys(env)) {
    const m = k.match(/^ROLE_([A-Z0-9_]+)_EMAIL$/);
    if (m) map[m[1].toLowerCase()] = [k, `ROLE_${m[1]}_PASSWORD`];
  }
  return map;
}

function credentials(role) {
  const keys = roles()[role];
  if (!keys) throw new Error(`Unknown role "${role}". Known: ${Object.keys(roles()).join(', ')}`);
  const [email, password] = keys.map((k) => env[k]);
  if (!email || !password) throw new KitError(C.TEST_DATA_FAILURE, `Missing ${keys.join('/')} in automation/.env`);
  return { email, password };
}

// Prefer the labelled field; fall back to type/name heuristics, and to a plain text input only when nothing else exists.
async function emailField(page) {
  if (env.LOGIN_EMAIL_SELECTOR) return page.locator(env.LOGIN_EMAIL_SELECTOR).first();
  const labelled = page.getByLabel(/e-?mail|user ?name|login/i).filter({ visible: true });
  if (await labelled.count()) return labelled.first();
  const typed = page.locator('input[type=email], input[name*=email i], input[name*=user i]').filter({ visible: true });
  if (await typed.count()) return typed.first();
  return page.locator('input[type=text]').filter({ visible: true }).first();
}

// Landing check on the path (+ hash route) only — a query such as /login?next=/dashboard must not count.
function landed(page) {
  const success = new RegExp(env.LOGIN_SUCCESS_URL_REGEX || 'dashboard|home');
  try {
    const u = new URL(page.url());
    return success.test(u.pathname + (u.hash || '').split('?')[0]) && !kit.onLoginPage(page);
  } catch {
    return false;
  }
}

async function login(page, role, { picker, email, password } = {}) {
  if (!BASE) throw new KitError(C.ENVIRONMENT_FAILURE, 'BASE_URL missing in automation/.env');
  const creds = email ? { email, password } : credentials(role);
  const pwd = env.LOGIN_PASSWORD_SELECTOR
    ? page.locator(env.LOGIN_PASSWORD_SELECTOR).first()
    : page.locator('input[type=password]').first();
  const shown = await kit.gotoReady(page, env.LOGIN_PATH || '/login', { ready: pwd, allowLogin: true });
  if (!shown.ok) throw new KitError(shown.category, `login screen: ${shown.reason}`);
  await (await emailField(page)).fill(creds.email);
  await pwd.fill(creds.password);
  await (env.LOGIN_SUBMIT_SELECTOR
    ? page.locator(env.LOGIN_SUBMIT_SELECTOR).first()
    : page.getByRole('button', { name: /log ?in|sign ?in|continue|submit/i }).first()
  ).click();

  const pickerText = env.LOGIN_PICKER_TEXT;
  const pickerEl = pickerText ? page.getByText(pickerText).first() : null;
  const timeout = kit.config().navTimeout;
  // Second-factor sign-in code screen (e.g. 6-digit code). The code comes from automation/.env (LOGIN_OTP or
  // TEST_ADMIN_OTP) or the process env — never hardcoded, never logged.
  const otpEl = page
    .locator(env.LOGIN_OTP_SELECTOR || 'input[autocomplete=one-time-code], input[inputmode=numeric], input[maxlength="1"], input[maxlength="6"]')
    .filter({ visible: true });
  await Promise.race([
    page.waitForURL(() => landed(page), { timeout }),
    pickerEl ? pickerEl.waitFor({ timeout }) : new Promise(() => {}),
    otpEl.first().waitFor({ timeout }),
  ]).catch(() => {});
  if (!landed(page) && (await otpEl.count())) {
    const code = env.LOGIN_OTP || env.TEST_ADMIN_OTP;
    if (!code) throw new KitError(C.TEST_DATA_FAILURE, 'Sign-in code screen shown but LOGIN_OTP / TEST_ADMIN_OTP is not set');
    if ((await otpEl.count()) === 1) await otpEl.first().fill(code);
    else {
      await otpEl.first().click();
      await page.keyboard.type(code);
    }
    const verify = page.getByRole('button', { name: /verify|continue|sign ?in|submit|confirm/i }).first();
    if (await verify.isEnabled().catch(() => false)) await verify.click().catch(() => {});
    await Promise.race([
      page.waitForURL(() => landed(page), { timeout }),
      pickerEl ? pickerEl.waitFor({ timeout }) : new Promise(() => {}),
    ]).catch(() => {});
  }
  if (pickerEl && (await pickerEl.isVisible().catch(() => false))) {
    if (picker) await page.getByText(picker, { exact: true }).last().click();
    await page.getByRole('button', { name: env.LOGIN_PICKER_CONTINUE || 'Continue' }).click();
    await page.waitForURL(() => landed(page), { timeout }).catch(() => {});
  }
  if (!landed(page)) {
    const msg = await page.locator('body').innerText().catch(() => '');
    const said = kit.redact((msg.match(/invalid[^\n]*|incorrect[^\n]*|inactive[^\n]*|locked[^\n]*/i) || [])[0] || '').slice(0, 120);
    if (said || kit.onLoginPage(page))
      throw new KitError(C.SESSION_OR_AUTH_FAILURE, `Login failed for role "${role}": ${said || 'still on the login page'}`);
    throw new KitError(C.NAVIGATION_FAILURE, `Login for role "${role}" landed on ${kit.safeUrl(page.url())}, not LOGIN_SUCCESS_URL_REGEX`);
  }
  const ready = await kit.waitForAppReady(page);
  if (!ready.ok) throw new KitError(ready.category, `after login: ${ready.reason}`);
  return kit.safeUrl(page.url());
}

// Ends the session client-side. Use the app's own logout UI in a scenario that tests logout.
async function logout(page) {
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
  await page.context().clearCookies();
}

async function open(role, opts = {}) {
  const browser = await chromium.launch({ headless: opts.headless !== false });
  const context = await browser.newContext({
    viewport: opts.viewport || { width: 1600, height: 950 },
    timezoneId: opts.timezoneId || env.RUNNER_TIMEZONE || undefined,
  });
  const page = await context.newPage();
  if (role) await login(page, role, opts);
  // login() re-authenticates the same page — pass it to kit.runScenario as relogin.
  return {
    browser,
    context,
    page,
    BASE,
    login: (r = role) => login(page, r, opts),
    close: () => browser.close(),
  };
}

module.exports = { open, login, logout, credentials, roles, BASE };

if (require.main === module) {
  const [role = 'admin', picker] = process.argv.slice(2);
  open(role, { picker })
    .then(async ({ page, close }) => {
      console.log(`${role}: logged in -> ${kit.safeUrl(page.url()).replace(BASE, '')}`);
      await close();
    })
    .catch((e) => {
      console.error(`ERROR${e.category ? ` (${e.category})` : ''}:`, e.message);
      process.exit(1);
    });
}
