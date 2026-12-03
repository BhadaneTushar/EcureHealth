/*
 * Advocate (accessibility-agent) — hands-on a11y scan harness for Ecura dev QA environment.
 * Per screen: axe-core WCAG 2.2 A/AA scan, keyboard Tab walk (focus order, focus visibility, traps),
 * accessibility-tree (ARIA) snapshot, structure (title/lang/headings/landmarks/skip link),
 * 320px reflow check, empty-submit form-error check, and one safe dialog focus check.
 * Never submits data. Credentials come from automation/.env and are never printed.
 *
 * Usage: node a11y-scan.cjs <axe.min.js path> [website|patient|provider ...]
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../../../..");
const { chromium } = require(path.join(ROOT, "automation/node_modules/playwright"));

const AXE_PATH = process.argv[2];
const PORTALS = process.argv.slice(3).length ? process.argv.slice(3) : ["website", "patient", "provider"];
const OUT = path.join(__dirname, "..", "raw");
fs.mkdirSync(OUT, { recursive: true });

const env = Object.fromEntries(
  fs.readFileSync(path.join(ROOT, "automation/.env"), "utf8").split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1).replace(/^["']|["']$/g, "")])
);
const URLS = { website: env.WEBSITE_URL, patient: env.PATIENT_PORTAL_URL, provider: env.PROVIDER_PORTAL_URL };
const AXE_SRC = fs.readFileSync(AXE_PATH, "utf8");
const UNSAFE = /delete|remove|approve|sign\b|send|reject|refund|publish|archive|deactivat|submit|save|log ?out|sign ?out|prescri|cancel visit|confirm/i;
const SAFE_DIALOG = /^(\+\s*)?(add|new|create|invite)\b/i;

const slug = (s) => s.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();

async function settle(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.locator("h1, main, form, [role=main]").first().waitFor({ timeout: 10000 }).catch(() => {});
}

async function axe(page, extra = {}) {
  return page.evaluate(async ([opts, src]) => {
    if (!window.axe || !window.axe.run) (0, eval)(src);
    const r = await window.axe.run(document, opts);
    const map = (arr) => arr.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, tags: v.tags.filter((t) => /^wcag\d|best-practice/.test(t)),
      nodes: v.nodes.length,
      samples: v.nodes.slice(0, 4).map((n) => ({ target: n.target.join(" "), html: n.html.slice(0, 180), summary: (n.failureSummary || "").slice(0, 300) })),
    }));
    return { violations: map(r.violations), incomplete: map(r.incomplete), passes: r.passes.length };
  }, [{ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }, ...extra }, AXE_SRC]);
}

async function structure(page) {
  return page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden"; };
    const first = [...document.querySelectorAll("a[href]")].slice(0, 3).map((a) => (a.textContent || "").trim().slice(0, 40));
    return {
      title: document.title, lang: document.documentElement.lang,
      headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6,[role=heading]")].filter(vis)
        .map((h) => `${h.tagName === "DIV" || h.getAttribute("role") ? "aria" + (h.getAttribute("aria-level") || "") : h.tagName}: ${(h.textContent || "").trim().slice(0, 70)}`),
      landmarks: [...document.querySelectorAll("main,nav,header,footer,aside,[role=main],[role=navigation],[role=banner],[role=contentinfo],[role=complementary],[role=search],form[aria-label],section[aria-label]")]
        .map((e) => `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.getAttribute("aria-label") ? `(${e.getAttribute("aria-label")})` : ""}`),
      skipLinkCandidates: first.filter((t) => /skip/i.test(t)),
      imgsNoAlt: [...document.querySelectorAll("img:not([alt])")].length,
      svgIconButtons: [...document.querySelectorAll("button,a[href],[role=button]")].filter((b) => vis(b) && !(b.textContent || "").trim() && !b.getAttribute("aria-label") && !b.getAttribute("aria-labelledby") && !b.getAttribute("title")).map((b) => b.outerHTML.slice(0, 140)).slice(0, 5),
    };
  });
}

async function keyboardWalk(page, max = 70) {
  await page.evaluate(() => { window.scrollTo(0, 0); const s = document.createElement("span"); s.tabIndex = -1; s.id = "__a11y_sentinel"; document.body.prepend(s); s.focus(); });
  await page.keyboard.press("Tab"); await page.keyboard.press("Shift+Tab"); // move starting point to sentinel region
  await page.evaluate(() => { const s = document.getElementById("__a11y_sentinel"); s.focus(); });
  const tabbable = await page.evaluate(() => {
    const sel = "a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex='-1']),[contenteditable=true],summary";
    return [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && !e.closest("[inert],[aria-hidden=true]"); }).length;
  });
  const steps = []; let stuck = 0; let prev = null;
  for (let i = 0; i < max; i++) {
    await page.keyboard.press("Tab");
    const d = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body) return { body: true };
      const s = getComputedStyle(e);
      const focusedSig = [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecorationLine].join("|");
      // also check a focused wrapper (MUI renders focus ring on parent .Mui-focused / .Mui-focusVisible)
      const ring = e.closest(".Mui-focusVisible,.Mui-focused");
      const r = e.getBoundingClientRect();
      const name = (e.getAttribute("aria-label") || (e.labels && e.labels[0] && e.labels[0].textContent) || e.textContent || e.getAttribute("placeholder") || e.getAttribute("title") || "").trim().replace(/\s+/g, " ").slice(0, 60);
      const outline = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
      const shadow = s.boxShadow && s.boxShadow !== "none";
      return {
        tag: e.tagName.toLowerCase(), role: e.getAttribute("role") || "", type: e.getAttribute("type") || "", name,
        id: e.id || "", sig: focusedSig, outline, shadow, muiRing: !!ring, focusVisible: e.matches(":focus-visible"),
        inViewport: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth, zeroSize: r.width < 2 || r.height < 2,
        ariaHiddenAncestor: !!e.closest("[aria-hidden=true]"), y: Math.round(r.top + scrollY), x: Math.round(r.left),
      };
    });
    if (d.body) { steps.push({ i, body: true }); if (i > 0) break; else continue; }
    // compare with unfocused styles to see whether ANY visual focus change exists
    d.visualChange = await page.evaluate((sig) => {
      const e = document.activeElement; e.blur();
      const s = getComputedStyle(e);
      const un = [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecorationLine].join("|");
      e.focus({ preventScroll: true });
      return un !== sig;
    }, d.sig);
    delete d.sig;
    if (d.id === "__a11y_sentinel") continue;
    const key = `${d.tag}|${d.id}|${d.name}|${d.x}|${d.y}`;
    if (key === prev) { stuck++; if (stuck >= 3) { steps.push({ ...d, i, trap: true }); break; } } else stuck = 0;
    prev = key; steps.push({ i, ...d });
    if (steps.length > 2 && key === `${steps[0].tag}|${steps[0].id}|${steps[0].name}|${steps[0].x}|${steps[0].y}`) break; // wrapped
  }
  const els = steps.filter((s) => !s.body);
  return {
    tabbableInDom: tabbable, stops: els.length,
    noVisibleFocus: els.filter((s) => !s.visualChange && !s.muiRing).map((s) => `${s.tag}${s.role ? "[" + s.role + "]" : ""} "${s.name}"`),
    offscreenOrHidden: els.filter((s) => s.zeroSize || s.ariaHiddenAncestor).map((s) => `${s.tag} "${s.name}" zero=${s.zeroSize} ariaHidden=${s.ariaHiddenAncestor}`),
    trap: els.some((s) => s.trap),
    firstStop: els[0] ? `${els[0].tag} "${els[0].name}"` : null,
    backwardJumps: els.slice(1).filter((s, k) => s.inViewport && els[k].y - s.y > 400).map((s) => `${s.tag} "${s.name}" y=${s.y}`),
    order: els.map((s) => `${s.tag}${s.role ? "[" + s.role + "]" : ""}${s.type ? ":" + s.type : ""} "${s.name}"`),
  };
}

async function reflow(page) {
  const vp = page.viewportSize();
  await page.setViewportSize({ width: 320, height: 800 });
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  const r = await page.evaluate(() => {
    const over = [...document.querySelectorAll("body *")].filter((e) => { const b = e.getBoundingClientRect(); return b.right > innerWidth + 2 && b.width > 0 && getComputedStyle(e).position !== "fixed"; })
      .slice(0, 5).map((e) => `${e.tagName.toLowerCase()}.${(e.className && e.className.baseVal === undefined ? e.className : "").toString().split(" ")[0]} right=${Math.round(e.getBoundingClientRect().right)}`);
    return { scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, overflowing: over };
  });
  await page.setViewportSize(vp);
  return { ...r, horizontalScroll: r.scrollWidth > r.clientWidth + 1 };
}

async function formErrors(page) {
  const btn = page.locator("form button[type=submit], form button:not([type=button])").first();
  if (!(await btn.count())) return null;
  const label = ((await btn.textContent()) || "").trim();
  if (await btn.isDisabled()) return { submitLabel: label, submitDisabledWhenEmpty: true };
  await btn.click();
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await page.locator("[aria-invalid=true], [role=alert], .Mui-error").first().waitFor({ timeout: 4000 }).catch(() => {});
  return page.evaluate((label) => {
    const inv = [...document.querySelectorAll("input,select,textarea")].filter((e) => e.offsetParent !== null);
    const invalid = inv.filter((e) => e.getAttribute("aria-invalid") === "true");
    const visuallyErr = inv.filter((e) => e.closest(".Mui-error") || e.matches(":invalid"));
    return {
      submitLabel: label,
      fields: inv.length,
      requiredAttr: inv.filter((e) => e.required || e.getAttribute("aria-required") === "true").length,
      visuallyErrored: visuallyErr.length,
      ariaInvalid: invalid.length,
      describedByLinked: invalid.filter((e) => (e.getAttribute("aria-describedby") || "").split(" ").some((id) => { const d = document.getElementById(id); return d && d.textContent.trim(); })).length,
      liveOrAlert: [...document.querySelectorAll("[role=alert],[aria-live=assertive],[aria-live=polite]")].map((e) => (e.textContent || "").trim().slice(0, 80)).filter(Boolean),
      focusAfterSubmit: document.activeElement ? `${document.activeElement.tagName.toLowerCase()} ${document.activeElement.getAttribute("name") || document.activeElement.id || ""}` : null,
      errorTexts: [...document.querySelectorAll(".Mui-error.MuiFormHelperText-root,.MuiFormHelperText-root.Mui-error,[id$=-helper-text]")].map((e) => e.textContent.trim()).filter(Boolean).slice(0, 8),
    };
  }, label);
}

async function dialogCheck(page) {
  const buttons = page.getByRole("button");
  const n = await buttons.count();
  for (let i = 0; i < Math.min(n, 60); i++) {
    const b = buttons.nth(i);
    const name = ((await b.getAttribute("aria-label")) || (await b.textContent()) || "").trim();
    if (!SAFE_DIALOG.test(name) || UNSAFE.test(name) || !(await b.isVisible())) continue;
    await b.focus(); await page.keyboard.press("Enter");
    const dlg = page.locator("[role=dialog]:visible, [role=alertdialog]:visible").first();
    const opened = await dlg.waitFor({ timeout: 4000 }).then(() => true).catch(() => false);
    if (!opened) return { trigger: name, opened: false, note: "no role=dialog after activation (may be page nav or drawer without dialog role)" };
    const res = await page.evaluate(() => {
      const d = [...document.querySelectorAll("[role=dialog],[role=alertdialog]")].find((x) => x.offsetParent !== null || getComputedStyle(x).position === "fixed");
      const lab = d.getAttribute("aria-labelledby"); const name = d.getAttribute("aria-label") || (lab && document.getElementById(lab)?.textContent) || "";
      return { name: name.trim().slice(0, 60), ariaModal: d.getAttribute("aria-modal"), focusInside: d.contains(document.activeElement) };
    });
    let escaped = false;
    for (let k = 0; k < 25; k++) { await page.keyboard.press("Tab"); if (!(await page.evaluate(() => { const d = document.querySelector("[role=dialog],[role=alertdialog]"); return d && d.contains(document.activeElement); }))) { escaped = true; break; } }
    const axeIn = await axe(page, { include: [["[role=dialog]"]] }).catch(() => null);
    await page.keyboard.press("Escape");
    const closed = await dlg.waitFor({ state: "hidden", timeout: 3000 }).then(() => true).catch(() => false);
    const returned = await page.evaluate((nm) => { const a = document.activeElement; return a ? ((a.getAttribute("aria-label") || a.textContent || "").trim() === nm) : false; }, name);
    return { trigger: name, opened: true, ...res, focusEscapesWithTab: escaped, escCloses: closed, focusReturnsToTrigger: returned, axe: axeIn && axeIn.violations };
  }
  return null;
}

/* Website deep links 403 on dev (S3, no SPA fallback): load "/" then route client-side. */
async function go(page, url, opts = {}) {
  if (!opts.spa) { await page.goto(url); return settle(page); }
  const u = new URL(url);
  if (new URL(page.url()).origin !== u.origin || !/<title>|\S/.test(await page.title())) { await page.goto(u.origin + "/"); await settle(page); }
  await page.evaluate((p) => { window.history.pushState({}, "", p); window.dispatchEvent(new PopStateEvent("popstate")); window.scrollTo(0, 0); }, u.pathname + u.search);
  await settle(page);
}

async function audit(page, portal, name, url, opts = {}) {
  const rec = { portal, name, url: url ? url.replace(/\/\/[^/]+/, "//<host>") : "(in-flow)", finalPath: null };
  try {
    if (url) await go(page, url, opts);
    rec.finalPath = new URL(page.url()).pathname + new URL(page.url()).search;
    rec.structure = await structure(page);
    rec.axe = await axe(page);
    rec.keyboard = await keyboardWalk(page);
    rec.reflow = await reflow(page);
    try { fs.writeFileSync(path.join(OUT, `${portal}-${slug(name)}.aria.yml`), await page.locator("body").ariaSnapshot({ timeout: 10000 })); } catch (e) { rec.ariaSnapshotError = e.message.slice(0, 100); }
    if (opts.dialog) rec.dialog = await dialogCheck(page).catch((e) => ({ error: e.message.slice(0, 120) }));
    if (opts.form) { if (url) await go(page, url, opts); rec.form = await formErrors(page).catch((e) => ({ error: e.message.slice(0, 120) })); if (rec.form && rec.form.fields) rec.formAxe = (await axe(page)).violations; }
  } catch (e) { rec.error = e.message.slice(0, 200); }
  console.log(`${portal} | ${name} | axe:${rec.axe ? rec.axe.violations.length : "-"} | tabstops:${rec.keyboard ? rec.keyboard.stops : "-"} | ${rec.error || "ok"}`);
  return rec;
}

(async () => {
  const browser = await chromium.launch();
  const results = [];
  for (const portal of PORTALS) {
    const base = URLS[portal].replace(/\/$/, "");
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, bypassCSP: true });
    const page = await ctx.newPage();
    if (portal === "website") {
      /* Dev hosting returns S3 403 for deep links (no SPA fallback) — serve index.html for document requests, as the host should. */
      const indexHtml = await (await ctx.request.get(base + "/")).text();
      await page.route((u) => u.origin === new URL(base).origin && !/\.[a-z0-9]+$/i.test(u.pathname) && u.pathname !== "/", (route) =>
        route.request().resourceType() === "document" ? route.fulfill({ status: 200, contentType: "text/html", body: indexHtml }) : route.continue());
      await page.goto(base + "/"); await settle(page);
      const condHref = await page.locator('a[href*="/conditions/"]').first().getAttribute("href").catch(() => null);
      let visitHref = null;
      if (condHref) { await go(page, new URL(condHref, base).href, {}); visitHref = await page.locator('a[href*="/visit/"]').first().getAttribute("href", { timeout: 5000 }).catch(() => null); }
      const pages = [["Home", "/"], ["Conditions (browse all)", "/conditions"], ["Conditions (category filter)", "/conditions?category=skin"],
        condHref && ["Condition detail", new URL(condHref, base).pathname], visitHref && ["Start visit / eligibility gate", new URL(visitHref, base).pathname],
        ["Coming soon", "/coming-soon"], ["Privacy", "/privacy"], ["Terms", "/terms"], ["HIPAA notice", "/hipaa-notice"],
        ["Physician credentials", "/physician-credentials"], ["Contact", "/contact"], ["Not found (404)", "/no-such-page"]].filter(Boolean);
      for (const [n, p] of pages) results.push(await audit(page, portal, n, base + p, { form: /visit|contact|coming/i.test(n), dialog: true }));
    }
    if (portal === "patient") {
      for (const [n, p] of [["Sign in", "/sign-in"], ["Forgot password", "/forgot-password"], ["Reset password (no token)", "/reset-password"], ["Activate (no token)", "/activate"], ["Home (unauthenticated)", "/"]])
        results.push(await audit(page, portal, n, base + p, { form: true }));
    }
    if (portal === "provider") {
      results.push(await audit(page, portal, "Sign in", base + "/sign-in", { form: true }));
      results.push(await audit(page, portal, "Forgot password", base + "/forgot-password", { form: true }));
      // log in (dev QA env, Super Admin) — values never printed
      await page.goto(base + "/sign-in"); await settle(page);
      await page.getByLabel(/email/i).first().fill(env.TEST_ADMIN_EMAIL);
      await page.getByLabel(/password/i).first().fill(env.TEST_ADMIN_PASSWORD);
      await page.getByRole("button", { name: /sign in|log in|continue/i }).first().click();
      const otp = page.locator('input[autocomplete="one-time-code"], input[inputmode="numeric"], input[name*=code i], input[aria-label*=digit i], input[aria-label*=code i]').first();
      await otp.waitFor({ timeout: 15000 });
      results.push(await audit(page, portal, "Sign in - code step", null, {}));
      await otp.click(); await page.keyboard.type(env.TEST_ADMIN_OTP);
      const verify = page.getByRole("button", { name: /verify|continue|sign in/i }).first();
      if (await verify.isEnabled().catch(() => false)) await verify.click().catch(() => {});
      await page.waitForURL((u) => !/sign-in/.test(u.pathname), { timeout: 20000 });
      await settle(page);
      const caseHref = await page.locator('a[href*="/cases/"]').first().getAttribute("href", { timeout: 8000 }).catch(() => null);
      const routes = [["Queue", "/"], ["Dashboard", "/dashboard"], ["Messages", "/messages"], ["Patients", "/patients"],
        caseHref && ["Case review", new URL(caseHref, base).pathname],
        ["Configuration", "/configuration"], ["Config - Conditions", "/configuration/conditions"], ["Config - Questionnaires", "/configuration/questionnaires"],
        ["Config - Eligibility", "/configuration/eligibility"], ["Config - Review hours", "/configuration/review-hours"], ["Config - Content libraries", "/configuration/content-libraries"],
        ["Config - Message routing", "/configuration/message-routing"], ["Config - Rejection library", "/configuration/rejection-library"], ["Config - Pharmacy notes", "/configuration/pharmacy-notes"],
        ["Config - FAQ", "/configuration/faq"], ["Config - Medication library", "/configuration/medication-library"], ["Config - Practice", "/configuration/practice"],
        ["Config - Team", "/configuration/team"], ["Config - Audit log", "/configuration/audit-log"], ["Account", "/account"]].filter(Boolean);
      for (const [n, p] of routes) results.push(await audit(page, portal, n, base + p, { dialog: true }));
      // questionnaire category + builder (first link)
      await page.goto(base + "/configuration/questionnaires"); await settle(page);
      const qCat = await page.locator('a[href*="/configuration/questionnaires/"]').first().getAttribute("href").catch(() => null);
      if (qCat) {
        results.push(await audit(page, portal, "Config - Questionnaire category", new URL(qCat, base).href, {}));
        const qb = await page.locator(`a[href^="${new URL(qCat, base).pathname}/"]`).first().getAttribute("href").catch(() => null);
        if (qb) results.push(await audit(page, portal, "Config - Questionnaire builder", new URL(qb, base).href, {}));
      }
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, `results-${PORTALS.join("-")}.json`), JSON.stringify(results, null, 2));
  console.log("saved", results.length, "screens");
})().catch((e) => { console.error("FATAL", e.message); process.exit(1); });
