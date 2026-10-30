/* Shared harness for the client-facing feature demo videos.
 *
 * Every demo recorder is HAPPY PATH ONLY — the successful journey, end to end. Validation
 * errors, rejected input and alternate branches belong in automation/tests/e2e/, never here.
 *
 * Output format (fixed for client delivery):
 *   real Google Chrome, 1920x1080, silent H.264 MP4, no captions
 *   -> outputs/demo-videos/NN-<slug>.mp4
 *
 * These are recorders, not tests, and they deliberately break the framework's
 * "never use waitForTimeout" rule: pacing IS the deliverable here. Playwright's
 * auto-waiting advances the moment the DOM is ready, which produces a video far too
 * fast for a human to follow. Correctness still comes from real waits (waitForResponse,
 * waitFor) — the timeouts only add watchable dwell time on top.
 *
 * Usage:
 *   const { recordDemo, loginAsAdmin, openNavPath, pause, typeInto, HOLD } = require('./demo-lib');
 *   recordDemo({ out: '02-master-offerings' }, async (page) => { ... });
 */
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const narrate = require('./narrate');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

// ---------------------------------------------------------------- config
const SITE = (process.env.BASE_URL || '').replace(
  /\/$/,
  ''
);
const EMAIL = process.env.TEST_ADMIN_EMAIL || process.env.TEST_USER_EMAIL;
const PASSWORD = process.env.TEST_ADMIN_PASSWORD || process.env.TEST_USER_PASSWORD;
// Post-login program/tenant picker (if the app has one): which option to choose, 0-based.
const PROGRAM_INDEX = Number(process.env.TEST_PROGRAM_INDEX ?? 0);

const VIEWPORT = { width: 1920, height: 1080 }; // Full HD — the client-delivery format
// Record in real Google Chrome, not bundled Chromium, so the demo matches the browser
// the client actually uses. Override with DEMO_BROWSER_CHANNEL=msedge / chromium.
const BROWSER_CHANNEL = process.env.DEMO_BROWSER_CHANNEL || 'chrome';
const OUT_DIR = path.resolve(__dirname, '../../../outputs/demo-videos');

// Demo pacing (ms). Deliberately slower than a test run so the video is watchable.
const TYPE_DELAY = 55;
const BEAT = 900; // short pause between actions
const HOLD = 2200; // pause to let the viewer read a screen

const pause = (page, ms) => page.waitForTimeout(ms);

// ---------------------------------------------------------------- head trim
// A recorded context starts filming the instant its page exists, which is long before there is
// anything to film: the actor is still being signed in inside a throwaway context, the SPA has
// not booted, and the first list is still loading. That opening was 25 BLANK WHITE seconds on
// the first session-notes cut, and 15s of a loading table on the next.
//
// Every storyboard spends that time navigating and waiting — none of them demonstrate anything
// before their first narration line — so the film properly starts a beat before the first line
// is spoken. Trim to there and shift the cues by the same amount, which keeps the audio and the
// picture locked together.
const LEAD_IN_MS = 1200; // breathing room kept in front of the first narration line

/**
 * Draw a synthetic cursor. Playwright's recorder does not capture the real pointer,
 * so without this the video shows fields filling themselves with no visible cause.
 * Registered via addInitScript so it survives SPA navigations.
 */
const CURSOR_OVERLAY = () => {
  const draw = () => {
    if (document.getElementById('__demo_cursor__')) return;
    const dot = document.createElement('div');
    dot.id = '__demo_cursor__';
    dot.style.cssText = [
      'position:fixed',
      'z-index:2147483647',
      'left:0',
      'top:0',
      'width:22px',
      'height:22px',
      'margin:-11px 0 0 -11px',
      'border-radius:50%',
      'background:rgba(37,99,235,.35)',
      'border:2px solid rgba(37,99,235,.9)',
      'pointer-events:none',
      'transition:transform .08s linear',
    ].join(';');
    document.body.appendChild(dot);
    document.addEventListener(
      'mousemove',
      (e) => {
        dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      },
      true
    );
  };
  if (document.body) draw();
  else document.addEventListener('DOMContentLoaded', draw);
};

/**
 * Keep the screencast alive.
 *
 * Playwright records by asking Chrome for a frame whenever the compositor paints. Headless
 * Chrome skips painting aggressively when nothing is animating, and it gets it WRONG on this
 * app: a table that swaps its skeletons for real rows repaints in the DOM but produces no
 * frame, so the recording holds the grey placeholder while the finished list is already on the
 * page. Measured on the Unsigned Sessions list — real rows in the DOM at 6s, still skeletons in
 * the video at 20s — and it is what put a loading table under the opening narration of takes 7,
 * 10 and 11.
 *
 * A requestAnimationFrame loop nudging one pixel gives the compositor something to do every
 * tick, so frames keep flowing and the video stays level with the page. The pixel sits in the
 * top-left corner at 1% opacity, over the navy sidebar — invisible in the encode.
 */
const REPAINT_TICK = () => {
  const start = () => {
    if (document.getElementById('__demo_tick__')) return;
    const el = document.createElement('div');
    el.id = '__demo_tick__';
    el.style.cssText = [
      'position:fixed',
      'left:0',
      'top:0',
      'width:1px',
      'height:1px',
      'opacity:0.01',
      'background:#000',
      'pointer-events:none',
      'z-index:2147483647',
    ].join(';');
    document.body.appendChild(el);
    let flip = 0;
    const step = () => {
      el.style.transform = `translateX(${(flip = flip ? 0 : 1)}px)`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
};

/** Click a field, then type into it at human speed so the cursor is visibly involved. */
async function typeInto(page, locator, text) {
  await locator.click();
  await locator.fill('');
  await locator.pressSequentially(String(text), { delay: TYPE_DELAY });
  await pause(page, BEAT);
}

/**
 * Pick an option from one of the FormField multi-autocompletes (Offering Category,
 * Enrollments, Organizations, ...). These are comboboxes whose accessible name is the
 * placeholder, e.g. 'Search Category'. Options load asynchronously, so wait for the
 * listbox rather than clicking blind.
 *
 * Menus with many options prepend an in-menu search row that is ALSO role="option", and
 * some fields prepend "Select All" — skip both when picking the first real option.
 *
 * @param {import('@playwright/test').Page} page
 * @param {string} placeholder combobox accessible name, e.g. 'Search Category'
 * @param {string} [label] exact option to pick; omit to take the first real option
 */
async function pickFromAutocomplete(page, placeholder, label) {
  const combo = page.getByRole('combobox', { name: placeholder });
  // Some of these fields are gated by another field and only become enabled later
  // (Enrollments reads "Select an organization first" until an Organization is picked).
  await combo.waitFor({ state: 'visible', timeout: 20000 });
  await combo.click();

  // With a target label, type it so the field's server-side search narrows the list —
  // these lists are paged, so the wanted row is often not in the first page of options.
  if (label) await combo.pressSequentially(label, { delay: 25 });

  const option = label
    ? page.getByRole('option', { name: label, exact: true })
    : page
        .getByRole('option')
        .filter({ hasNotText: /^\s*(Select All|Search)/i })
        .first();

  // Wait on the option itself, not the listbox: the popup only mounts once the async
  // option query resolves. If the click alone did not open it, nudge with ArrowDown.
  try {
    await option.waitFor({ state: 'visible', timeout: 8000 });
  } catch {
    await combo.press('ArrowDown');
    await option.waitFor({ state: 'visible', timeout: 15000 });
  }
  await option.click();

  // Multi-selects keep the popup open; Escape closes just the listbox.
  if (await page.getByRole('listbox').count()) await combo.press('Escape');
  await pause(page, BEAT);
}

/**
 * Set a MUI v7 time picker.
 *
 * These render as a list of contenteditable `spinbutton` sections (Hours / Minutes /
 * Meridiem); the `input[name=...]` behind them is inert and its own sections intercept
 * every click, so neither fill() nor clicking the input works. Click the Hours section
 * and type — MUI auto-advances through the sections as digits land.
 *
 * @param {import('@playwright/test').Page} page
 * @param {string} name the field name, e.g. 'operatingHours.monday.start'
 * @param {string} digits e.g. '0900AM'
 */
async function fillTimeField(page, name, digits) {
  const field = page
    .locator(`input[name="${name}"]`)
    .locator('xpath=ancestor::div[contains(@class,"MuiPickersInputBase-root")][1]');
  await field.getByRole('spinbutton', { name: 'Hours' }).click();
  await page.keyboard.type(digits, { delay: 90 });
  await pause(page, BEAT);
}

const API = (process.env.API_BASE_URL || '').replace(/\/$/, '');
// API verification calls: login path, tenant header and its value (leave TENANT unset for single-tenant apps).
const API_LOGIN_PATH = process.env.API_LOGIN_PATH || '/auth/login';
const TENANT_HEADER = process.env.API_TENANT_HEADER || 'X-Tenant-ID';
const TENANT = process.env.API_TENANT || process.env.TENANT_ID || '';
const apiHeaders = () => ({ 'Content-Type': 'application/json', ...(TENANT ? { [TENANT_HEADER]: TENANT } : {}) });
const tokenFrom = (j) => j?.data?.access_token ?? j?.access_token ?? j?.data?.token ?? j?.token;
let tokenCache = null;

/**
 * GET a resource from the QA API as the demo admin, for verifying that what the UI
 * showed actually persisted. Read-only. Returns null on any failure — verification must
 * never take down a recording.
 * @param {string} pathname e.g. '/master/offerings/<uuid>'
 */
async function apiGet(pathname) {
  try {
    const headers = apiHeaders();
    if (!tokenCache) {
      const res = await fetch(`${API}${API_LOGIN_PATH}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ username: EMAIL, password: PASSWORD }),
      });
      tokenCache = tokenFrom(await res.json());
    }
    const res = await fetch(`${API}${pathname}`, {
      headers: { ...headers, Authorization: `Bearer ${tokenCache}` },
    });
    return (await res.json())?.data ?? null;
  } catch (err) {
    console.log(`NOTE verification GET ${pathname} failed: ${err.message}`);
    return null;
  }
}

/**
 * Call the QA API as the demo admin with any verb, returning the STATUS as well as the body.
 *
 * `apiGet` swallows everything and hands back `data`, which is right for verification but useless
 * for a pre-flight that needs to know WHY the server said no. Use this when a recorder wants to
 * rehearse a write before filming it — the block-time cut probes its override booking this way,
 * because a failed take still leaves a block behind and a block cannot be deleted.
 *
 * @param {string} method  'POST' | 'PATCH' | 'PUT' | 'DELETE' | 'GET'
 * @param {string} pathname e.g. '/master/appointments'
 * @param {object} [body]
 * @returns {Promise<{status: number, body: any}>}
 */
async function apiSend(method, pathname, body) {
  const headers = apiHeaders();
  if (!tokenCache) {
    const res = await fetch(`${API}${API_LOGIN_PATH}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ username: EMAIL, password: PASSWORD }),
    });
    tokenCache = tokenFrom(await res.json());
  }
  const res = await fetch(`${API}${pathname}`, {
    method,
    headers: { ...headers, Authorization: `Bearer ${tokenCache}` },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  let parsed = null;
  try {
    parsed = await res.json();
  } catch {
    /* empty or non-JSON body */
  }
  return { status: res.status, body: parsed };
}

// ---------------------------------------------------------------- login form (configurable)
// Defaults fit a typical email/password form; override in automation/.env when the app differs.
const LOGIN_PATH = process.env.LOGIN_PATH || '/login';
const LOGIN_REQUEST_MATCH = process.env.LOGIN_REQUEST_MATCH || API_LOGIN_PATH;
const loginReady = (page) =>
  (process.env.LOGIN_READY_TEXT
    ? page.getByText(process.env.LOGIN_READY_TEXT)
    : page.locator('input[type=password]')
  ).first().waitFor({ state: 'visible', timeout: 30000 });
const emailField = (page) =>
  process.env.LOGIN_EMAIL_SELECTOR
    ? page.locator(process.env.LOGIN_EMAIL_SELECTOR).first()
    : page.locator('input[type=email], input[name*=email i], input[name*=user i], input[type=text]').first();
const passwordField = (page) => page.locator(process.env.LOGIN_PASSWORD_SELECTOR || 'input[type=password]').first();
const submitButton = (page) =>
  process.env.LOGIN_SUBMIT_SELECTOR
    ? page.locator(process.env.LOGIN_SUBMIT_SELECTOR).first()
    : page.getByRole('button', { name: /log ?in|sign ?in/i }).first();

/**
 * Sign in as the admin and clear the post-login program/tenant picker, if the app has one.
 * This is the fast on-ramp for non-auth demos — the login feature itself gets its
 * own slow storyboard in demo-video-login.js.
 */
async function loginAsAdmin(page) {
  await page.goto(`${SITE}${LOGIN_PATH}`, { waitUntil: 'domcontentloaded' });
  await loginReady(page);
  await pause(page, BEAT);

  await typeInto(page, emailField(page), EMAIL);
  await typeInto(page, passwordField(page), PASSWORD);
  await Promise.all([
    page.waitForResponse(
      (r) => r.url().includes(LOGIN_REQUEST_MATCH) && r.request().method() === 'POST',
      { timeout: 30000 }
    ),
    submitButton(page).click(),
  ]);

  const continueBtn = page.getByRole('button', { name: /Continue/i });
  const sawPicker = await continueBtn
    .waitFor({ state: 'visible', timeout: 20000 })
    .then(() => true)
    .catch(() => false);
  if (sawPicker) {
    await pause(page, BEAT);
    await page.locator('button[role="radio"]').nth(PROGRAM_INDEX).click();
    await pause(page, BEAT);
    await continueBtn.click();
  }
  await page.waitForFunction(() => !window.location.pathname.includes('/login'), null, {
    timeout: 30000,
  });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await pause(page, HOLD);
}

/**
 * Sign in inside a throwaway, UN-RECORDED context and return its storage state.
 *
 * Video is captured per browser context, so authenticating here and handing the state to
 * the recorded context keeps the sign-in out of the finished video entirely — each feature
 * demo then opens directly on its own module. Login has its own dedicated video.
 *
 * A fresh pass per run rather than the shared .auth/admin.json, because QA's post-login
 * program/tenant picker can make that stored state unreliable.
 */
async function preAuthenticate(browser, email = EMAIL, password = PASSWORD) {
  const context = await browser.newContext({ viewport: VIEWPORT, baseURL: SITE });
  const page = await context.newPage();

  // Wait for the form to finish mounting before touching it. Filling on `domcontentloaded`
  // alone races React: the inputs exist but the submit handler may not be attached yet, so the
  // click lands, no request is ever sent, and waitForResponse times out. Retry once, because a
  // single flaky sign-in should not sink a batch of recordings.
  const signIn = async () => {
    await page.goto(`${SITE}${LOGIN_PATH}`, { waitUntil: 'domcontentloaded' });
    await loginReady(page);
    await emailField(page).fill(email);
    await passwordField(page).fill(password);
    await Promise.all([
      page.waitForResponse(
        (r) => r.url().includes(LOGIN_REQUEST_MATCH) && r.request().method() === 'POST',
        { timeout: 30000 }
      ),
      submitButton(page).click(),
    ]);
  };

  try {
    await signIn();
  } catch (err) {
    console.log(`NOTE pre-auth sign-in retry (${err.message.split('\n')[0]})`);
    await signIn();
  }

  const continueBtn = page.getByRole('button', { name: /Continue/i });
  const sawPicker = await continueBtn
    .waitFor({ state: 'visible', timeout: 20000 })
    .then(() => true)
    .catch(() => false);
  if (sawPicker) {
    await page.locator('button[role="radio"]').nth(PROGRAM_INDEX).click();
    await continueBtn.click();
  }
  await page.waitForFunction(() => !window.location.pathname.includes('/login'), null, {
    timeout: 30000,
  });

  // The session is split across two stores: localStorage holds `tenantSessions` (tokens),
  // but the ACTIVE tenant lives in sessionStorage as `tenantId` — and storageState() does
  // not capture sessionStorage. Without carrying it over, the recorded context boots with
  // tokens but no active tenant and the app bounces straight back to /login.
  const state = await context.storageState();
  const session = await page.evaluate(() => JSON.stringify(window.sessionStorage));
  await context.close();
  return { state, session };
}

/**
 * Hand the recorded browser over to a DIFFERENT user, mid-video, without filming a sign-in.
 *
 * Session Notes is the first two-actor demo: the clinician writes and submits the note, then
 * the supervisor reviews and approves it. Playwright records video per CONTEXT, so opening a
 * second context would produce a second file — instead we sign the new actor in inside a
 * throwaway un-recorded context, copy BOTH halves of their session into the recorded page
 * (localStorage `tenantSessions` for the tokens, sessionStorage `tenantId` for the active
 * tenant — see preAuthenticate) and reload onto the landing route.
 *
 * On camera this reads as a scene cut, which keeps the house rule that only the login video
 * ever shows a sign-in form.
 *
 * @param {import('@playwright/test').Page} page  the recorded page
 * @param {{email: string, password: string, landing: string, label?: string}} actor
 */
async function switchActor(page, { email, password, landing, label }) {
  if (!email || !password)
    throw new Error(`switchActor: missing credentials for ${label ?? email}`);
  const browser = page.context().browser();
  const { state, session } = await preAuthenticate(browser, email, password);
  const origin = state.origins.find((o) => o.origin === SITE) ?? state.origins[0];

  // localStorage is per-ORIGIN and `about:blank` has none — reading it there throws
  // SecurityError. A recorded context's first page has never navigated, so land on the app
  // origin before writing the session. (Cost a take when switchActor opened the video.)
  if (!page.url().startsWith(SITE)) {
    await page.goto(`${SITE}${LOGIN_PATH}`, { waitUntil: 'domcontentloaded' });
  }

  await page.evaluate(
    ({ ls, ss }) => {
      window.localStorage.clear();
      window.sessionStorage.clear();
      for (const { name, value } of ls) window.localStorage.setItem(name, value);
      for (const [k, v] of Object.entries(JSON.parse(ss))) window.sessionStorage.setItem(k, v);
    },
    { ls: origin?.localStorage ?? [], ss: session }
  );

  await page.goto(`${SITE}${landing}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !window.location.pathname.includes('/login'), null, {
    timeout: 30000,
  });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  console.log(`… actor switched to ${label ?? email} -> ${landing}`);
}

/**
 * Navigate through the app's own menus, the way an operator would, rather than deep-linking.
 * Falls back to the direct route if any nav label is not visible.
 * @param {import('@playwright/test').Page} page
 * @param {string[]} labels nav labels in click order, e.g. ['Settings', 'Master', 'Offerings']
 * @param {string} route    the direct fallback route, e.g. '/settings/master/offerings'
 */
async function openNavPath(page, labels, route) {
  const clickIfVisible = async (locator, wait = BEAT) => {
    if (!(await locator.first().isVisible().catch(() => false))) return false;
    await locator.first().click();
    await pause(page, wait);
    return true;
  };
  let viaNav = true;
  for (let i = 0; i < labels.length && viaNav; i++) {
    const exact = new RegExp(`^${labels[i]}$`, 'i');
    viaNav = await clickIfVisible(
      page.getByRole('link', { name: exact }).or(page.getByText(exact).first()),
      i === labels.length - 1 ? HOLD : BEAT
    );
  }
  if (!viaNav || !page.url().includes(route)) {
    await page.goto(`${SITE}${route}`, { waitUntil: 'domcontentloaded' });
    await pause(page, HOLD);
  }
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
}

/**
 * Run a demo storyboard with video recording, then convert to MP4.
 * The .webm is only flushed to disk once the context closes, so the conversion
 * happens after teardown. A storyboard failure still produces the partial video
 * (useful for diagnosing) and sets a non-zero exit code.
 *
 * @param {{out: string, narration?: object, authenticated?: boolean, timezoneId?: string}} opts
 *   `out`        output basename, e.g. '02-master-offerings'
 *   `timezoneId` IANA zone to render the browser in, e.g. 'America/Los_Angeles'. Set it whenever
 *                the feature displays stored instants, so the cut does not depend on where the
 *                recording machine happens to be.
 * @param {(page: import('@playwright/test').Page) => Promise<void>} storyboard
 */
function recordDemo(opts, storyboard) {
  const rawDir = path.join(OUT_DIR, `.raw-${opts.out}`);
  const mp4 = path.join(OUT_DIR, `${opts.out}.mp4`);

  return (async () => {
    if (!EMAIL || !PASSWORD) {
      throw new Error('TEST_ADMIN_EMAIL / TEST_ADMIN_PASSWORD missing from automation/.env');
    }
    if (!SITE) {
      throw new Error('BASE_URL missing from automation/.env');
    }
    fs.rmSync(rawDir, { recursive: true, force: true });
    fs.mkdirSync(rawDir, { recursive: true });

    // Pass 1 of narration: synthesise and measure every line before the browser opens.
    const clips = opts.narration
      ? narrate.synthesizeAll(opts.narration, path.join(rawDir, 'vo'))
      : {};

    const browser = await chromium.launch({
      headless: true,
      channel: BROWSER_CHANNEL === 'chromium' ? undefined : BROWSER_CHANNEL,
    });
    // Sign in outside the recorded context so the finished video opens on the feature
    // itself. Only the login demo records its own sign-in (opts.authenticated === false).
    const auth = opts.authenticated === false ? null : await preAuthenticate(browser);

    const context = await browser.newContext({
      viewport: VIEWPORT,
      // Page objects navigate with relative paths (BasePage.goto), which need a baseURL —
      // playwright.config.js supplies one for tests, but these recorders launch their own.
      baseURL: SITE,
      storageState: auth?.state,
      // Every booking surface stores UTC but RENDERS in the viewer's browser zone, while the
      // Scheduling drawer books in its own Timezone field (Pacific). Recording on an IST machine
      // therefore shows a 4:30 PM booking as a 5:00 AM card on the following day — correct
      // behaviour, but it reads as a bug to a client. Pin the recording to the programme's own
      // zone so the drawer and the calendar agree on screen.
      ...(opts.timezoneId ? { timezoneId: opts.timezoneId } : {}),
      recordVideo: { dir: rawDir, size: VIEWPORT },
    });
    if (auth?.session) {
      await context.addInitScript((raw) => {
        for (const [k, v] of Object.entries(JSON.parse(raw))) {
          window.sessionStorage.setItem(k, v);
        }
      }, auth.session);
    }
    await context.addInitScript(CURSOR_OVERLAY);
    await context.addInitScript(REPAINT_TICK);
    const page = await context.newPage();

    // Narration cue recorder.
    //
    // say() is NON-BLOCKING by design: it marks where the line starts and returns immediately,
    // so the actions that follow animate WHILE the line is being spoken. An earlier version
    // held the screen for the whole line, which meant every line was narrated over a frozen
    // screen and the action then happened in silence — the voice and picture never lined up.
    //
    // Lines still cannot overlap each other: the next say() first waits out whatever is left
    // of the previous line. If the actions took longer than the line, that wait is zero.
    const cues = [];
    const t0 = Date.now();
    let speakingUntil = 0;

    const awaitSilence = async () => {
      const remaining = speakingUntil - Date.now();
      if (remaining > 0) await page.waitForTimeout(remaining);
    };

    // `hold: true` keeps the current screen up until the line finishes. Use it when the line
    // describes something already on screen that the NEXT step would dismiss (an open drawer,
    // a confirm dialog). Default (non-blocking) is right when the line introduces what happens
    // next, so the action plays underneath the voice.
    const say = async (key, { hold = false } = {}) => {
      const clip = clips[key];
      if (!clip) throw new Error(`narration line "${key}" is not defined`);
      await awaitSilence();
      cues.push({ atMs: Date.now() - t0, file: clip.file });
      speakingUntil = Date.now() + clip.ms + narrate.TAIL_MS;
      if (hold) await awaitSilence();
    };

    let failure = null;
    try {
      await storyboard(page, say);
      // Do not stop recording mid-sentence — let the closing line finish.
      await awaitSilence();
    } catch (err) {
      failure = err;
      console.error('FAIL during recording:', err.message);
    }

    const video = page.video();
    await context.close();
    await browser.close();
    const webm = video ? await video.path() : null;
    if (!webm || !fs.existsSync(webm)) throw failure || new Error('no video produced');

    // Cut the dead head off the front — see LEAD_IN_MS.
    const headMs = cues.length ? Math.max(0, cues[0].atMs - LEAD_IN_MS) : 0;
    if (headMs > 0) {
      console.log(`… trimming ${(headMs / 1000).toFixed(1)}s of blank head`);
      for (const cue of cues) cue.atMs = Math.max(0, cue.atMs - headMs);
    }

    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        webm,
        // Output-side seek: frame-accurate (we are re-encoding anyway) and it restamps from 0,
        // which is what keeps the shifted narration cues lined up with the picture.
        '-ss',
        (headMs / 1000).toFixed(3),
        // Playwright writes a VARIABLE-frame-rate webm: it emits a frame only when the
        // compositor paints, so a cold SPA boot leaves a multi-second gap near the start.
        // Converted with ffmpeg's default frame-rate handling, that gap gets padded from the
        // stream's nominal rate rather than from the frame timestamps, and the finished mp4
        // comes out longer than the session that produced it — ~9s longer on a 4-minute
        // recording, all of it inserted at the front. Narration is muxed at WALL-CLOCK offsets,
        // so every line then plays several seconds ahead of the picture it describes; the
        // billing cut narrated a loaded table over a still-loading one for exactly this reason.
        // Anchoring CFR output on the input PTS keeps the mp4 the same length as the session.
        '-fps_mode',
        'cfr',
        '-r',
        '25',
        '-c:v',
        'libx264',
        '-preset',
        'medium',
        '-crf',
        '23',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        mp4,
      ],
      { stdio: 'ignore' }
    );

    // Pass 2 of narration: lay each clip onto the silent video at its recorded cue offset.
    if (cues.length) {
      const narrated = path.join(OUT_DIR, `${opts.out}.narrated.mp4`);
      narrate.muxNarration(mp4, cues, narrated);
      // On Windows the rename fails with EBUSY if the previous cut is still open in a media
      // player. Retry briefly, then keep the narrated file under its own name rather than
      // throwing away a good recording.
      let renamed = false;
      for (let attempt = 0; attempt < 5 && !renamed; attempt++) {
        try {
          fs.renameSync(narrated, mp4);
          renamed = true;
        } catch (err) {
          if (err.code !== 'EBUSY' && err.code !== 'EPERM') throw err;
          await new Promise((r) => setTimeout(r, 1000));
        }
      }
      if (!renamed) {
        console.log(
          `WARN ${path.basename(mp4)} is locked (open in a player?) — kept as ${path.basename(narrated)}`
        );
      }
      console.log(`… narration: ${cues.length} cues muxed`);
    }

    fs.rmSync(rawDir, { recursive: true, force: true });

    const { size } = fs.statSync(mp4);
    const secs = execFileSync('ffprobe', [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=nw=1:nk=1',
      mp4,
    ])
      .toString()
      .trim();
    console.log(`OK ${mp4}  (${(size / 1e6).toFixed(1)} MB, ${Number(secs).toFixed(1)}s)`);

    if (failure) process.exitCode = 1;
  })();
}

module.exports = {
  SITE,
  EMAIL,
  PASSWORD,
  VIEWPORT,
  OUT_DIR,
  TYPE_DELAY,
  BEAT,
  HOLD,
  pause,
  typeInto,
  loginAsAdmin,
  switchActor,
  openNavPath,
  pickFromAutocomplete,
  fillTimeField,
  apiGet,
  apiSend,
  recordDemo,
};
