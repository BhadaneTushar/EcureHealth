/* Advocate — targeted manual-equivalent probes (keyboard operation of custom widgets, focus visibility screenshots). */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../../../..");
const { chromium } = require(path.join(ROOT, "automation/node_modules/playwright"));
const OUT = path.join(__dirname, "..", "evidence");
fs.mkdirSync(OUT, { recursive: true });
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, "automation/.env"), "utf8").split(/\r?\n/)
  .filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1).replace(/^["']|["']$/g, "")]));
const W = env.WEBSITE_URL.replace(/\/$/, ""), P = env.PROVIDER_PORTAL_URL.replace(/\/$/, ""), PT = env.PATIENT_PORTAL_URL.replace(/\/$/, "");
const out = {};
const settle = async (page) => { await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {}); await page.locator("h1,main").first().waitFor({ timeout: 10000 }).catch(() => {}); };
const active = (page) => page.evaluate(() => { const e = document.activeElement; return e ? `${e.tagName.toLowerCase()}${e.getAttribute("role") ? "[" + e.getAttribute("role") + "]" : ""} "${(e.getAttribute("aria-label") || e.textContent || e.getAttribute("placeholder") || "").trim().replace(/\s+/g, " ").slice(0, 50)}"` : null; });

(async () => {
  const browser = await chromium.launch();
  /* ---------- Website (SPA fallback for deep links) ---------- */
  const wctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const indexHtml = await (await wctx.request.get(W + "/")).text();
  const wp = await wctx.newPage();
  await wp.route((u) => u.origin === new URL(W).origin && !/\.[a-z0-9]+$/i.test(u.pathname) && u.pathname !== "/", (r) =>
    r.request().resourceType() === "document" ? r.fulfill({ status: 200, contentType: "text/html", body: indexHtml }) : r.continue());

  // real category link
  await wp.goto(W + "/conditions"); await settle(wp);
  const catHref = await wp.locator('a[href*="category="]').first().getAttribute("href").catch(() => null);
  out.categoryToggle = await wp.evaluate(() => [...document.querySelectorAll("[role=group],[role=radiogroup],[role=tablist]")].map((g) => `${g.getAttribute("role")} "${g.getAttribute("aria-label") || ""}" children=${g.children.length} pressed=${[...g.querySelectorAll("[aria-pressed],[aria-checked],[aria-selected]")].map((b) => (b.getAttribute("aria-pressed") || b.getAttribute("aria-checked") || b.getAttribute("aria-selected"))).join(",")}`));
  if (catHref) {
    await wp.goto(new URL(catHref, W).href); await settle(wp);
    out.category = { href: new URL(catHref, W).pathname + new URL(catHref, W).search, h1: await wp.locator("h1").allTextContents(), status: await wp.locator("[role=status]").allTextContents() };
  }
  // invalid category -> stuck loading?
  await wp.goto(W + "/conditions?category=skin"); await settle(wp);
  await wp.locator("h1").first().waitFor({ timeout: 8000 }).catch(() => {});
  out.invalidCategory = { h1: await wp.locator("h1").allTextContents(), status: await wp.locator("[role=status]").allTextContents() };

  // Home @320 reflow screenshot
  await wp.setViewportSize({ width: 320, height: 800 }); await wp.goto(W + "/"); await settle(wp);
  await wp.screenshot({ path: path.join(OUT, "website-home-320.png") });
  out.home320 = await wp.evaluate(() => [...document.querySelectorAll("button,a")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1; })
    .map((e) => { const r = e.getBoundingClientRect(); let p = e.parentElement, clip = null; while (p) { const s = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(s.overflowX)) { clip = s.overflowX; break; } p = p.parentElement; } return `${(e.getAttribute("aria-label") || e.textContent).trim().slice(0, 30)} right=${Math.round(r.right)} container-overflowX=${clip}`; }));
  await wp.setViewportSize({ width: 1280, height: 900 });

  // Eligibility gate — keyboard-only
  await wp.goto(W + "/conditions"); await settle(wp);
  const condHref = await wp.locator('a[href*="/conditions/"]').first().getAttribute("href");
  await wp.goto(new URL(condHref, W).href); await settle(wp);
  const visitHref = await wp.locator('a[href*="/visit/"]').first().getAttribute("href");
  await wp.goto(new URL(visitHref, W).href); await settle(wp);
  fs.writeFileSync(path.join(OUT, "website-visit-gate.aria.yml"), await wp.locator("body").ariaSnapshot());
  const gate = { steps: [] };
  const dob = wp.locator("#visit-date_of_birth");
  if (await dob.count()) {
    await dob.focus(); gate.steps.push("focus DOB -> " + (await active(wp)));
    await wp.keyboard.press("Enter");
    const dlg = wp.locator("[role=dialog]:visible").first();
    gate.dobEnterOpens = await dlg.waitFor({ timeout: 3000 }).then(() => true).catch(() => false);
    if (!gate.dobEnterOpens) { await wp.keyboard.press("Space"); gate.dobSpaceOpens = await dlg.waitFor({ timeout: 3000 }).then(() => true).catch(() => false); }
    if (gate.dobEnterOpens || gate.dobSpaceOpens) {
      gate.pickerFocus = await active(wp);
      gate.pickerAria = (await dlg.ariaSnapshot()).split("\n").slice(0, 25).join("\n");
      await wp.screenshot({ path: path.join(OUT, "website-visit-dob-picker.png") });
      for (let i = 0; i < 6; i++) { await wp.keyboard.press("Tab"); gate.steps.push("Tab -> " + (await active(wp))); }
      await wp.keyboard.press("Escape");
      gate.escCloses = await dlg.waitFor({ state: "hidden", timeout: 3000 }).then(() => true).catch(() => false);
      gate.focusAfterEsc = await active(wp);
    }
    // typing allowed?
    gate.dobReadonly = await dob.getAttribute("readonly");
  }
  gate.continueDisabled = await wp.getByRole("button", { name: /continue/i }).isDisabled().catch(() => null);
  gate.fields = await wp.evaluate(() => [...document.querySelectorAll("main input, main select, main [role=combobox], main [role=radiogroup]")].map((e) => {
    const lb = e.getAttribute("aria-labelledby"); const name = e.getAttribute("aria-label") || (lb && lb.split(" ").map((i) => document.getElementById(i)?.textContent).join(" ")) || (e.labels && e.labels[0]?.textContent) || "";
    return `${e.tagName.toLowerCase()}${e.getAttribute("role") ? "[" + e.getAttribute("role") + "]" : ""} id=${e.id} name="${name.trim().slice(0, 50)}" required=${e.required || e.getAttribute("aria-required")} readonly=${e.readOnly || ""}`;
  }));
  out.gate = gate;
  await wctx.close();

  /* ---------- Patient sign-in carousel live region ---------- */
  const pctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const pp = await pctx.newPage(); await pp.goto(PT + "/sign-in"); await settle(pp);
  out.carousel = await pp.evaluate(() => [...document.querySelectorAll("[aria-live],[role=status],[role=alert]")].map((e) => `${e.tagName.toLowerCase()} role=${e.getAttribute("role")} live=${e.getAttribute("aria-live")} atomic=${e.getAttribute("aria-atomic")} text="${e.textContent.trim().slice(0, 60)}"`));
  const t0 = await pp.locator("aside").innerText().catch(() => "");
  await pp.waitForFunction((t) => document.querySelector("aside")?.innerText !== t, t0, { timeout: 15000 }).then(() => (out.carouselAutoAdvances = true)).catch(() => (out.carouselAutoAdvances = false));
  out.reducedMotion = "not tested";
  await pctx.close();

  /* ---------- Provider: code-step focus visibility + config sub-nav ---------- */
  const vctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const vp = await vctx.newPage();
  await vp.goto(P + "/sign-in"); await settle(vp);
  await vp.getByLabel(/email/i).first().fill(env.TEST_ADMIN_EMAIL);
  await vp.getByLabel(/password/i).first().fill(env.TEST_ADMIN_PASSWORD);
  await vp.getByRole("button", { name: /sign in/i }).first().click();
  const code = vp.getByLabel(/verification code/i).first();
  await code.waitFor({ timeout: 15000 });
  out.codeInput = await code.evaluate((e) => ({ type: e.type, autocomplete: e.autocomplete, inputmode: e.inputMode, maxlength: e.maxLength, describedby: e.getAttribute("aria-describedby"), required: e.required }));
  await vp.getByRole("button", { name: /back to sign in/i }).focus(); await vp.keyboard.press("Shift+Tab"); await vp.keyboard.press("Shift+Tab");
  out.codeFocusedVia = await active(vp);
  await code.screenshot({ path: path.join(OUT, "provider-code-input-focused.png") });
  out.codeFocusStyles = await code.evaluate((e) => { const box = e.closest(".MuiInputBase-root,.MuiOutlinedInput-root") || e.parentElement; const s = getComputedStyle(box); const f = box.querySelector("fieldset"); const fs_ = f ? getComputedStyle(f) : null; return { wrapperClass: box.className.split(" ").filter((c) => /Mui-focused|focus/i.test(c)), outline: s.outline, boxShadow: s.boxShadow, fieldsetBorder: fs_ ? `${fs_.borderWidth} ${fs_.borderColor}` : null }; });
  await vp.locator("body").click({ position: { x: 5, y: 5 } });
  await code.screenshot({ path: path.join(OUT, "provider-code-input-unfocused.png") });
  out.codeUnfocusStyles = await code.evaluate((e) => { const box = e.closest(".MuiInputBase-root,.MuiOutlinedInput-root") || e.parentElement; const s = getComputedStyle(box); const f = box.querySelector("fieldset"); const fs_ = f ? getComputedStyle(f) : null; return { outline: s.outline, boxShadow: s.boxShadow, fieldsetBorder: fs_ ? `${fs_.borderWidth} ${fs_.borderColor}` : null }; });
  await code.click(); await vp.keyboard.type(env.TEST_ADMIN_OTP);
  const verify = vp.getByRole("button", { name: /verify/i });
  if (await verify.isEnabled().catch(() => false)) await verify.click().catch(() => {});
  await vp.waitForURL((u) => !/sign-in/.test(u.pathname), { timeout: 20000 }); await settle(vp);

  await vp.goto(P + "/configuration/conditions"); await settle(vp);
  out.configUnreached = await vp.evaluate(() => {
    const sel = "a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]";
    return [...document.querySelectorAll(sel)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && e.tabIndex < 0 && !e.closest("[aria-hidden=true]"); })
      .map((e) => `${e.tagName.toLowerCase()}[role=${e.getAttribute("role")}] tabindex=${e.getAttribute("tabindex")} "${(e.getAttribute("aria-label") || e.textContent).trim().slice(0, 30)}" in=${e.closest("[role]")?.getAttribute("role")}`);
  });
  // arrow-key operation of the config sub-nav (tablist?)
  const tab = vp.locator("[role=tablist] [role=tab][aria-selected=true]").first();
  if (await tab.count()) {
    await tab.focus(); const seq = [await active(vp)];
    for (let i = 0; i < 3; i++) { await vp.keyboard.press("ArrowRight"); seq.push(await active(vp)); }
    await vp.keyboard.press("Home"); seq.push("Home -> " + (await active(vp)));
    out.configTabsArrow = seq;
  }
  // review-hours calendar out-of-month days
  await vp.goto(P + "/configuration/review-hours"); await settle(vp);
  out.calendarOutsideDays = await vp.evaluate(() => [...document.querySelectorAll('[aria-hidden="true"]')].filter((e) => /^\d{1,2}$/.test(e.textContent.trim())).slice(0, 6).map((e) => `${e.textContent.trim()} color=${getComputedStyle(e).color} parentRole=${e.parentElement.getAttribute("role")}`));
  await vp.locator("h2", { hasText: /December|January|November/ }).first().screenshot({ path: path.join(OUT, "provider-review-hours-month.png") }).catch(() => {});
  const cal = vp.locator('button[aria-current="date"]').first();
  if (await cal.count()) {
    await cal.focus(); const seq = [await active(vp)];
    await vp.keyboard.press("ArrowRight"); seq.push("ArrowRight -> " + (await active(vp)));
    await vp.keyboard.press("Tab"); seq.push("Tab -> " + (await active(vp)));
    out.calendarKeys = seq;
    out.calendarGrid = await vp.evaluate(() => { const b = document.querySelector('button[aria-current="date"]'); const g = b.closest("[role=grid],table,[role=group],[role=list]"); return g ? `${g.tagName.toLowerCase()} role=${g.getAttribute("role")} label=${g.getAttribute("aria-label")}` : "no grid/group container"; });
    out.calendarDayTabbable = await vp.evaluate(() => [...document.querySelectorAll('button[aria-label*=":"]')].filter((b) => b.tabIndex >= 0 && !b.disabled).length);
  }
  await vctx.close(); await browser.close();
  fs.writeFileSync(path.join(OUT, "probe-results.json"), JSON.stringify(out, null, 2));
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error("FATAL", e.message); process.exit(1); });
