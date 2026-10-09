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
const path = require('path');
const AUTO = path.resolve(__dirname, '../..');
require(AUTO + '/node_modules/dotenv').config({ path: AUTO + '/.env' });
const { chromium } = require(AUTO + '/node_modules/playwright');

const env = process.env;
const BASE = (env.BASE_URL || '').replace(/\/$/, '');
const SUCCESS = new RegExp(env.LOGIN_SUCCESS_URL_REGEX || 'dashboard|home');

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
  if (!email || !password) throw new Error(`Missing ${keys.join('/')} in automation/.env`);
  return { email, password };
}

const field = (page, css, fallback) => (css ? page.locator(css).first() : fallback);

async function login(page, role, { picker, email, password } = {}) {
  if (!BASE) throw new Error('BASE_URL missing in automation/.env');
  const creds = email ? { email, password } : credentials(role);
  await page.goto(BASE + (env.LOGIN_PATH || '/login'));
  await field(
    page,
    env.LOGIN_EMAIL_SELECTOR,
    page
      .locator('input[type=email], input[name*=email i], input[name*=user i], input[type=text]')
      .first()
  ).fill(creds.email);
  await field(page, env.LOGIN_PASSWORD_SELECTOR, page.locator('input[type=password]').first()).fill(
    creds.password
  );
  await field(
    page,
    env.LOGIN_SUBMIT_SELECTOR,
    page.getByRole('button', { name: /log ?in|sign ?in|continue|submit/i }).first()
  ).click();

  const pickerText = env.LOGIN_PICKER_TEXT;
  const pickerEl = pickerText ? page.getByText(pickerText).first() : null;
  await Promise.race([
    page.waitForURL(SUCCESS, { timeout: 20000 }),
    pickerEl ? pickerEl.waitFor({ timeout: 20000 }) : new Promise(() => {}),
  ]).catch(() => {});
  if (pickerEl && (await pickerEl.isVisible().catch(() => false))) {
    if (picker) await page.getByText(picker, { exact: true }).last().click();
    await page.getByRole('button', { name: env.LOGIN_PICKER_CONTINUE || 'Continue' }).click();
    await page.waitForURL(SUCCESS, { timeout: 20000 });
  }
  if (!SUCCESS.test(page.url())) {
    const msg = await page.locator('body').innerText();
    throw new Error(
      `Login failed for role "${role}": ${(msg.match(/invalid[^\n]*|incorrect[^\n]*|inactive[^\n]*|locked[^\n]*/i) || ['still on ' + page.url()])[0]}`
    );
  }
  return page.url();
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
  return { browser, context, page, BASE, close: () => browser.close() };
}

module.exports = { open, login, logout, credentials, roles, BASE };

if (require.main === module) {
  const [role = 'admin', picker] = process.argv.slice(2);
  open(role, { picker })
    .then(async ({ page, close }) => {
      console.log(`${role}: logged in -> ${page.url().replace(BASE, '')}`);
      await close();
    })
    .catch((e) => {
      console.error('ERROR:', e.message);
      process.exit(1);
    });
}
