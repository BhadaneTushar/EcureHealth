/* Advocate — measured contrast pass (WCAG 1.4.3 text, 1.4.11 non-text): input boundaries, focus rings,
 * status colours, and text axe could not resolve. Ratios computed from computed styles with alpha blending. */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../../../..");
const { chromium } = require(path.join(ROOT, "automation/node_modules/playwright"));
const OUT = path.join(__dirname, "..", "evidence");
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, "automation/.env"), "utf8").split(/\r?\n/)
  .filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.split("=")[0], l.slice(l.indexOf("=") + 1).replace(/^["']|["']$/g, "")]));
const W = env.WEBSITE_URL.replace(/\/$/, ""), P = env.PROVIDER_PORTAL_URL.replace(/\/$/, ""), PT = env.PATIENT_PORTAL_URL.replace(/\/$/, "");
const settle = async (page) => { await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {}); await page.locator("h1,main").first().waitFor({ timeout: 10000 }).catch(() => {}); };

const MEASURE = () => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] === undefined ? 1 : p[3]]; };
  const L = (c) => { const [r, g, b] = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const blend = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3])).concat(1);
  const ratio = (a, b) => { const x = L(a), y = L(b); return +((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)).toFixed(2); };
  const bgOf = (el) => { const stack = []; let e = el; while (e) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c[3] > 0) { stack.push(c); if (c[3] >= 1) break; } if (getComputedStyle(e).backgroundImage !== "none") return null; e = e.parentElement; } let bg = [255, 255, 255, 1]; for (const c of stack.reverse()) bg = blend(c, bg); return bg; };
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.opacity !== "0"; };
  const res = { inputs: [], text: [], status: [] };
  // input boundaries (MUI outlined -> fieldset; plain -> own border)
  for (const inp of document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, [role=combobox]")) {
    if (!vis(inp) && !inp.closest(".MuiInputBase-root")) continue;
    const box = inp.closest(".MuiOutlinedInput-root,.MuiInputBase-root") || inp;
    const fsEl = box.querySelector("fieldset") || box; const s = getComputedStyle(fsEl);
    const border = parse(s.borderTopColor); const bw = parseFloat(s.borderTopWidth);
    const fill = bgOf(box), outside = bgOf(box.parentElement);
    if (!border || !fill || !outside) continue;
    res.inputs.push({ name: (inp.getAttribute("aria-label") || inp.labels?.[0]?.textContent || inp.getAttribute("placeholder") || inp.id).trim().slice(0, 40), borderWidth: bw,
      borderVsOutside: ratio(blend(border, outside), outside), fillVsOutside: ratio(fill, outside) });
  }
  // text: every visible leaf text element
  const seen = new Set();
  for (const e of document.querySelectorAll("body *")) {
    if (!vis(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(e); const fg = parse(s.color); const bg = bgOf(e); if (!fg || !bg) continue;
    const r = ratio(blend(fg, bg), bg); const size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700;
    const large = size >= 24 || (bold && size >= 18.66); const need = large ? 3 : 4.5;
    const disabled = !!e.closest("[disabled],[aria-disabled=true],.Mui-disabled");
    const key = `${s.color}|${bg.join(",")}|${large}`;
    if (r < need && !disabled && !seen.has(key)) { seen.add(key); res.text.push({ text: e.textContent.trim().slice(0, 40), ratio: r, need, fg: s.color, bg: `rgb(${bg.slice(0, 3).map(Math.round)})`, size, ariaHidden: !!e.closest("[aria-hidden=true]") }); }
  }
  // status colours (success #00BC7D, warning #F0B100) used as meaningful non-text indicators
  for (const e of document.querySelectorAll("body *")) {
    if (!vis(e)) continue; const s = getComputedStyle(e);
    for (const prop of ["color", "backgroundColor", "borderTopColor", "fill"]) {
      const v = s[prop]; if (!/rgb\((0, 188, 125|240, 177, 0)\)/.test(v)) continue;
      const bg = bgOf(e.parentElement || e); if (!bg) continue;
      res.status.push({ el: `${e.tagName.toLowerCase()}${e.getAttribute("aria-label") ? "[" + e.getAttribute("aria-label") + "]" : ""}`, prop, color: v, text: (e.textContent || "").trim().slice(0, 30), ratio: ratio(parse(v), bg), parentText: (e.parentElement?.textContent || "").trim().slice(0, 40) });
    }
  }
  res.status = res.status.slice(0, 12);
  return res;
};

(async () => {
  const browser = await chromium.launch();
  const results = {};
  const wctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const indexHtml = await (await wctx.request.get(W + "/")).text();
  const wp = await wctx.newPage();
  await wp.route((u) => u.origin === new URL(W).origin && !/\.[a-z0-9]+$/i.test(u.pathname) && u.pathname !== "/", (r) =>
    r.request().resourceType() === "document" ? r.fulfill({ status: 200, contentType: "text/html", body: indexHtml }) : r.continue());
  for (const [n, p] of [["website-home", "/"], ["website-conditions", "/conditions"], ["website-physician-credentials", "/physician-credentials"]]) { await wp.goto(W + p); await settle(wp); results[n] = await wp.evaluate(MEASURE); }
  await wp.goto(W + "/conditions"); await settle(wp);
  const c = await wp.locator('a[href*="/conditions/"]').first().getAttribute("href"); await wp.goto(new URL(c, W).href); await settle(wp);
  results["website-condition-detail"] = await wp.evaluate(MEASURE);
  const v = await wp.locator('a[href*="/visit/"]').first().getAttribute("href"); await wp.goto(new URL(v, W).href); await settle(wp);
  results["website-visit-gate"] = await wp.evaluate(MEASURE);
  // focused MUI input ring
  await wp.locator("#visit-firstName").focus();
  results["website-visit-gate"].focusedInput = await wp.locator("#visit-firstName").evaluate((i) => { const f = i.closest(".MuiOutlinedInput-root")?.querySelector("fieldset"); const s = f ? getComputedStyle(f) : getComputedStyle(i); return { border: s.borderTopColor, width: s.borderTopWidth, outline: getComputedStyle(i).outlineStyle, shadow: getComputedStyle(i.closest(".MuiOutlinedInput-root") || i).boxShadow }; });
  await wp.locator("#visit-firstName").screenshot({ path: path.join(OUT, "website-visit-input-focused.png") });
  await wctx.close();

  const pctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const pp = await pctx.newPage();
  await pp.goto(PT + "/sign-in"); await settle(pp); results["patient-sign-in"] = await pp.evaluate(MEASURE);
  await pp.locator("input").first().screenshot({ path: path.join(OUT, "patient-sign-in-input-unfocused.png") });
  await pctx.close();

  const vctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }); const vp = await vctx.newPage();
  await vp.goto(P + "/sign-in"); await settle(vp);
  await vp.getByLabel(/email/i).first().fill(env.TEST_ADMIN_EMAIL); await vp.getByLabel(/password/i).first().fill(env.TEST_ADMIN_PASSWORD);
  await vp.getByRole("button", { name: /sign in/i }).first().click();
  const code = vp.getByLabel(/verification code/i).first(); await code.waitFor({ timeout: 15000 }); await code.click(); await vp.keyboard.type(env.TEST_ADMIN_OTP);
  const verify = vp.getByRole("button", { name: /verify/i }); if (await verify.isEnabled().catch(() => false)) await verify.click().catch(() => {});
  await vp.waitForURL((u) => !/sign-in/.test(u.pathname), { timeout: 20000 }); await settle(vp);
  for (const [n, p] of [["provider-queue", "/"], ["provider-patients", "/patients"], ["provider-config-conditions", "/configuration/conditions"], ["provider-review-hours", "/configuration/review-hours"], ["provider-team", "/configuration/team"], ["provider-medication-library", "/configuration/medication-library"], ["provider-account", "/account"]]) {
    await vp.goto(P + p); await settle(vp); results[n] = await vp.evaluate(MEASURE);
  }
  await vp.goto(P + "/configuration/conditions"); await settle(vp);
  await vp.screenshot({ path: path.join(OUT, "provider-config-conditions.png") });
  await vctx.close(); await browser.close();
  fs.writeFileSync(path.join(OUT, "contrast-results.json"), JSON.stringify(results, null, 2));
  for (const [k, r] of Object.entries(results)) {
    const inp = r.inputs.map((i) => i.borderVsOutside);
    console.log(`\n== ${k} | inputs: ${r.inputs.length} borderRatios=[${[...new Set(inp)].join(",")}] fillRatios=[${[...new Set(r.inputs.map((i) => i.fillVsOutside))].join(",")}]${r.focusedInput ? " focused=" + JSON.stringify(r.focusedInput) : ""}`);
    for (const t of r.text) console.log(`   TEXT ${t.ratio}<${t.need} "${t.text}" fg=${t.fg} bg=${t.bg} ${t.size}px${t.ariaHidden ? " aria-hidden" : ""}`);
    for (const s of r.status) console.log(`   STATUS ${s.ratio} ${s.el} ${s.prop}=${s.color} "${s.text || s.parentText}"`);
  }
})().catch((e) => { console.error("FATAL", e.message); process.exit(1); });
