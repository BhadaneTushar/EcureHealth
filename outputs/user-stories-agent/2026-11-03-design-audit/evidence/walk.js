// Walks a visit flow step by step with synthetic answers; records every step. Usage: walk.js OUT name url [opts json]
const { chromium } = require("playwright");
const fs = require("fs");
const [OUT, NAME, URL, OPTS] = process.argv.slice(2);
const o = Object.assign(
  {
    state: "Connecticut",
    year: "1990",
    sex: "Female",
    pick: "safe",
    maxSteps: 45,
  },
  JSON.parse(OPTS || "{}"),
);
const lines = (t) => [
  ...new Set(
    t
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean),
  ),
];
const SAFE = [
  /^none of (the|these)/i,
  /^none$/i,
  /^no$/i,
  /^no,/i,
  /^not /i,
  /less than 2 days/i,
  /^yes, (i|it)/i,
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("https://erica-khaki.vercel.app" + URL, {
    waitUntil: "networkidle",
  });
  const steps = [];
  let last = "";
  let same = 0;
  for (let s = 0; s < o.maxSteps; s++) {
    const main = p.locator("main").first();
    const txt = lines(await main.innerText());
    const sig = txt.join("|");
    const ctl = await main
      .locator(
        "button:visible, [role=radio]:visible, [role=checkbox]:visible, [role=combobox]:visible, input:visible, textarea:visible, a:visible",
      )
      .evaluateAll((es) =>
        es.map(
          (e) =>
            `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.type ? "/" + e.type : ""}:${(e.innerText || e.getAttribute("aria-label") || e.placeholder || e.id || "").trim().replace(/\s+/g, " ").slice(0, 70)}${e.disabled ? "(disabled)" : ""}`,
        ),
      );
    steps.push({
      step: s,
      url: p.url().replace("https://erica-khaki.vercel.app", ""),
      text: txt,
      controls: [...new Set(ctl)],
    });
    if (sig === last) {
      if (++same >= 2) {
        steps.push({ stop: "stuck" });
        break;
      }
    } else same = 0;
    last = sig;
    for (const inp of await main
      .locator(
        'input:visible:not([type=checkbox]):not([type=radio]):not([type=file]):not([tabindex="-1"]), textarea:visible',
      )
      .all()) {
      if (await inp.inputValue().catch(() => "x")) continue;
      const id = (await inp.getAttribute("id")) || "";
      const ty = (await inp.getAttribute("type")) || "";
      const ph = (await inp.getAttribute("placeholder")) || "";
      const lab = id
        ? await p
            .locator(`label[for="${id}"]`)
            .innerText()
            .catch(() => "")
        : "";
      const L = (lab + " " + id + " " + ph).toLowerCase();
      let v = "Synthetic test answer";
      if (/first/.test(L)) v = "Jordan";
      else if (/last/.test(L)) v = "Ellis";
      else if (ty === "email" || /email/.test(L))
        v = "jordan.ellis@example.com";
      else if (ty === "tel" || /phone|mobile/.test(L)) v = "2035550164";
      else if (/zip/.test(L)) v = "06510";
      else if (/code|otp/.test(L)) v = "123456";
      else if (/password/.test(L) || ty === "password") v = "Synth3tic!Pass";
      else if (/address|street/.test(L)) v = "123 Main St";
      else if (/city/.test(L)) v = "New Haven";
      else if (
        ty === "number" ||
        /systolic|diastolic|reading|tsh|ldl|value|mmhg/.test(L)
      )
        v = /diastolic/.test(L) ? "78" : /systolic/.test(L) ? "122" : "5";
      else if (ty === "date") v = "2026-11-02";
      await inp.fill(v).catch(() => {});
    }
    for (const cb of await main.locator("[role=combobox]:visible").all()) {
      const t = (await cb.innerText()).trim();
      if (!/choose|select|…|\.\.\./i.test(t)) continue;
      await cb.click().catch(() => {});
      await p.waitForTimeout(300);
      const opts = p.locator("[role=option]:visible");
      const n = await opts.count();
      if (!n) {
        await p.keyboard.press("Escape");
        continue;
      }
      const all = await opts.allInnerTexts();
      let idx = all.findIndex((x) => x.trim() === o.state);
      if (idx < 0) idx = all.findIndex((x) => x.trim() === o.sex);
      if (idx < 0) idx = 0;
      await opts
        .nth(idx)
        .click()
        .catch(() => {});
      await p.waitForTimeout(200);
    }
    const dob = main.locator("button[aria-haspopup=dialog]:visible", {
      hasText: /date of birth|select your date/i,
    });
    if (await dob.count()) {
      await dob.first().click();
      await p.waitForTimeout(300);
      await p
        .locator('select[aria-label="Choose the Year"]')
        .selectOption(o.year)
        .catch(() => {});
      await p
        .locator('select[aria-label="Choose the Month"]')
        .selectOption("4")
        .catch(() => {});
      await p
        .locator("[data-slot=popover-content] button", { hasText: /^15$/ })
        .first()
        .click()
        .catch(() => {});
      await p.waitForTimeout(200);
      await p.keyboard.press("Escape").catch(() => {});
    }
    for (const g of await main
      .locator(
        "[role=radiogroup]:visible, fieldset:visible, [role=group]:visible:has([role=checkbox]), [role=group]:visible:has([role=radio])",
      )
      .all()) {
      const opts = g.locator(
        "[role=radio], [role=checkbox], input[type=radio], input[type=checkbox], button[aria-pressed]",
      );
      const n = await opts.count();
      if (!n) continue;
      const checked = await g
        .locator(
          "[aria-checked=true], [data-checked], input:checked, [aria-pressed=true]",
        )
        .count();
      if (checked) continue;
      const texts = [];
      for (let i = 0; i < n; i++)
        texts.push(
          (
            (await opts
              .nth(i)
              .innerText()
              .catch(() => "")) ||
            (await opts.nth(i).getAttribute("aria-label")) ||
            (await opts.nth(i).getAttribute("value")) ||
            ""
          ).trim(),
        );
      let idx = 0;
      if (o.pick === "safe") {
        for (const re of SAFE) {
          const k = texts.findIndex((x) => re.test(x));
          if (k >= 0) {
            idx = k;
            break;
          }
        }
      } else if (o.pick === "last") idx = n - 1;
      await opts
        .nth(idx)
        .click({ force: true })
        .catch(() => {});
    }
    for (const c of await main
      .locator(
        "input[type=checkbox]:visible:not(:checked), [role=checkbox][aria-checked=false]:visible",
      )
      .all()) {
      const lab = await c.evaluate(
        (e) => (e.closest("label") || e.parentElement).innerText || "",
      );
      if (/agree|consent|acknowledge|understand|confirm|certify/i.test(lab))
        await c.click({ force: true }).catch(() => {});
    }
    for (const fi of await main.locator('input[type=file]').all()) { await fi.setInputFiles({ name: 'synthetic.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64') }).catch(() => {}); }
    await p.waitForTimeout(250);
    const next = main.locator("button:visible:not([disabled])", {
      hasText:
        /^(continue|next|check eligibility|submit|verify code|verify|create account|save and continue|set password|confirm|review|pay|start|get started|i understand|agree|send|done|skip|upload|use this|save)/i,
    });
    if (!(await next.count())) {
      steps.push({ stop: "no next button", at: s });
      break;
    }
    const label = (await next.last().innerText()).trim();
    steps[steps.length - 1].clicked = label;
    await next
      .last()
      .click()
      .catch(() => {});
    await p.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => {});
    await p.waitForTimeout(500);
  }
  fs.writeFileSync(`${OUT}/walk-${NAME}.json`, JSON.stringify(steps, null, 1));
  for (const st of steps)
    console.log(
      st.stop
        ? "STOP " + st.stop
        : `#${st.step} ${st.url} → ${st.clicked || ""}\n   ${st.text.slice(0, 14).join(" ¦ ").slice(0, 400)}`,
    );
  await b.close();
})();
