// Stepper walker v2: drives any multi-step flow (website eligibility, sign-in, in-portal questionnaire) with synthetic answers.
// Usage: walk2.js OUT name url [opts json]   opts: state, year, sex, pick(safe|flag|last|first), maxSteps, startClicks:[labels]
const { chromium } = require("playwright");
const fs = require("fs");
const [OUT, NAME, URL, OPTS] = process.argv.slice(2);
const o = Object.assign(
  {
    state: "Connecticut",
    year: "1990",
    sex: "Female",
    pick: "safe",
    maxSteps: 60,
    startClicks: [],
  },
  JSON.parse(OPTS || "{}"),
);
const BASE = "https://erica-khaki.vercel.app";
const lines = (t) => [
  ...new Set(
    t
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean),
  ),
];
const SAFE = [
  /^none of (the|these|those)/i,
  /^none$/i,
  /^no$/i,
  /^no[,.]/i,
  /^no note/i,
  /^not /i,
  /less than 2 days/i,
  /^yes, (i|it|my)/i,
  /^i (take|have) (it|them) (as|every)/i,
  /^1 to 3/i,
  /^once/i,
];
const FLAG = [
  /fever|chill|flank|blood|pregnan|vomit|kidney|severe|chest|breath|faint|suicid|worst|confus|stiff neck|unable/i,
];
const NEXT =
  /^(sign in|continue|next|check eligibility|submit|verify code|verify|create account|save and continue|set password|confirm|review|pay|start|get started|i understand|agree|send|done|skip|upload|use this|save|finish|place|proceed|yes, |looks good|accept)/i;
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
  "base64",
);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + URL, { waitUntil: "networkidle" });
  for (const lab of o.startClicks) {
    await p
      .getByRole("button", { name: lab })
      .first()
      .click()
      .catch(() => {});
    await p.waitForTimeout(600);
  }
  const steps = [];
  let last = "";
  let same = 0;
  const scope = () => {
    const d = p
      .locator(
        "[role=dialog]:visible, [data-slot=sheet-content]:visible, [data-slot=drawer-content]:visible",
      )
      .last();
    return d;
  };
  for (let s = 0; s < o.maxSteps; s++) {
    const dlg = scope();
    const inDlg = (await dlg.count()) > 0;
    const sc = inDlg ? dlg : p.locator("main").first();
    const txt = lines(await sc.innerText().catch(() => ""));
    const sig = txt.join("|");
    const ctl = await sc
      .locator(
        "button:visible, [role=radio]:visible, [role=checkbox]:visible, [role=combobox]:visible, input:visible, textarea:visible, a:visible",
      )
      .evaluateAll((es) =>
        es.map(
          (e) =>
            `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.type ? "/" + e.type : ""}:${(e.innerText || e.getAttribute("aria-label") || e.placeholder || e.id || "").trim().replace(/\s+/g, " ").slice(0, 70)}${e.disabled ? "(disabled)" : ""}`,
        ),
      )
      .catch(() => []);
    steps.push({
      step: s,
      url: p.url().replace(BASE, ""),
      scope: inDlg ? "dialog" : "main",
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
    // text inputs
    for (const inp of await sc
      .locator(
        "input:visible:not([type=checkbox]):not([type=radio]):not([type=file]):not([tabindex='-1']), textarea:visible",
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
      const L = (
        lab +
        " " +
        id +
        " " +
        ph +
        " " +
        ((await inp.getAttribute("aria-label")) || "")
      ).toLowerCase();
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
      else if (/card number|card/.test(L)) v = "4242424242424242";
      else if (/expir|mm/.test(L)) v = "0829";
      else if (/cvc|cvv|security/.test(L)) v = "123";
      else if (/name on card|cardholder/.test(L)) v = "Jordan Ellis";
      else if (/employer|school/.test(L)) v = "Northfield Logistics";
      else if (/supervisor|attn|attention/.test(L)) v = "M. Rivera";
      else if (/diastolic/.test(L)) v = "78";
      else if (/systolic/.test(L)) v = "122";
      else if (
        ty === "number" ||
        /reading|tsh|ldl|value|mmhg|weight|height/.test(L)
      )
        v = "5";
      else if (ty === "date" || /date/.test(L)) v = "2026-11-02";
      await inp.fill(v).catch(() => {});
    }
    // comboboxes
    for (const cb of await sc.locator("[role=combobox]:visible").all()) {
      const t = (await cb.innerText()).trim();
      if (!/choose|select|…|\.\.\./i.test(t) && t) continue;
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
      if (idx < 0) idx = all.findIndex((x) => /^yes/i.test(x.trim()));
      if (idx < 0) idx = 0;
      await opts
        .nth(idx)
        .click()
        .catch(() => {});
      await p.waitForTimeout(200);
    }
    // DOB popover
    const dob = sc.locator("button[aria-haspopup=dialog]:visible", {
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
    // choice groups (radio / checkbox / pressed-button pills)
    const groups = await sc
      .locator(
        "[role=radiogroup]:visible, fieldset:visible, [role=group]:visible, [data-slot=toggle-group]:visible",
      )
      .all();
    const picked = new Set();
    for (const g of groups) {
      const opts = g.locator(
        "[role=radio], [role=checkbox], input[type=radio], input[type=checkbox], button[aria-pressed], [role=option]",
      );
      const n = await opts.count();
      if (!n) continue;
      const checked = await g
        .locator(
          "[aria-checked=true], [data-checked], input:checked, [aria-pressed=true], [data-state=checked], [data-state=on]",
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
      if (texts.every((t) => picked.has(t))) continue;
      let idx = 0;
      const find = (res) => {
        for (const re of res) {
          const k = texts.findIndex((x) => re.test(x));
          if (k >= 0) return k;
        }
        return -1;
      };
      if (o.pick === "safe") idx = Math.max(find(SAFE), 0);
      else if (o.pick === "flag") {
        idx = find(FLAG);
        if (idx < 0) idx = Math.max(find(SAFE), 0);
      } else if (o.pick === "last") idx = n - 1;
      await opts
        .nth(idx)
        .click({ force: true })
        .catch(() => {});
      picked.add(texts[idx]);
    }
    // pill buttons (single-choice cards without a group role)
    if (!groups.length) {
      const pills = sc.locator(
        "button:visible[data-state], button:visible[aria-pressed], button:visible[data-selected]",
      );
      const n = await pills.count();
      if (
        n &&
        !(await sc
          .locator(
            "[aria-pressed=true], [data-state=on], [data-state=checked], [data-selected=true]",
          )
          .count())
      ) {
        const texts = await pills.allInnerTexts();
        let idx = 0;
        for (const re of o.pick === "flag" ? FLAG.concat(SAFE) : SAFE) {
          const k = texts.findIndex((x) => re.test(x));
          if (k >= 0) {
            idx = k;
            break;
          }
        }
        await pills
          .nth(idx)
          .click()
          .catch(() => {});
      }
    }
    // consent checkboxes
    for (const c of await sc
      .locator(
        "input[type=checkbox]:visible:not(:checked), [role=checkbox][aria-checked=false]:visible",
      )
      .all()) {
      const lab = await c.evaluate(
        (e) => (e.closest("label") || e.parentElement).innerText || "",
      );
      if (
        /agree|consent|acknowledge|understand|confirm|certify|accept|i have read/i.test(
          lab,
        )
      )
        await c.click({ force: true }).catch(() => {});
    }
    // pharmacy step: ZIP search then pick the first pharmacy
    if (await sc.locator("button:visible", { hasText: /^Find pharmacies$/ }).count()) {
      const zip = sc.locator("input:visible").first(); await zip.fill("06510").catch(() => {});
      await sc.locator("button:visible", { hasText: /^Find pharmacies$/ }).first().click().catch(() => {}); await p.waitForTimeout(1500);
      const ph = sc.locator("[role=radio]:visible, button:visible, label:visible", { hasText: /Pharmacy|Walgreens|CVS|Rite Aid|Costco|Walmart/ }).first();
      if (await ph.count()) await ph.click({ force: true }).catch(() => {});
      await p.waitForTimeout(400);
    }
    // photo "Add" buttons open a file chooser
    for (let k = 0; k < 4; k++) {
      const addBtn = sc.locator("button:visible:not([disabled])", { hasText: /^(Add|Add photo|Take photo|Upload|Retake)$/ }).first();
      if (!(await addBtn.count())) break;
      const fc = p.waitForEvent("filechooser", { timeout: 3000 }).catch(() => null);
      await addBtn.click().catch(() => {});
      let chooser = await fc;
      if (!chooser) {
        const up = p.locator("button:visible, [role=menuitem]:visible", { hasText: /^(Upload photo|Choose file|Upload)$/ }).first();
        if (await up.count()) { const fc2 = p.waitForEvent("filechooser", { timeout: 3000 }).catch(() => null); await up.click().catch(() => {}); chooser = await fc2; await p.waitForTimeout(3000); }
      }
      if (chooser) await chooser.setFiles({ name: "synthetic.png", mimeType: "image/png", buffer: PNG }).catch(() => {});
      else { for (const fi of await p.locator("input[type=file]").all()) await fi.setInputFiles({ name: "synthetic.png", mimeType: "image/png", buffer: PNG }).catch(() => {}); }
      await p.waitForTimeout(700);
      const use = p.locator("button:visible", { hasText: /^(Use this photo|Use photo|Looks good|Keep|Done|Confirm)$/ }).first();
      if (await use.count()) { await use.click().catch(() => {}); await p.waitForTimeout(400); }
    }
    // file uploads
    for (const fi of await sc.locator("input[type=file]").all())
      await fi
        .setInputFiles({
          name: "synthetic.png",
          mimeType: "image/png",
          buffer: PNG,
        })
        .catch(() => {});
    await p.waitForTimeout(300);
    // next
    let next = sc.locator("button:visible:not([disabled])", { hasText: NEXT });
    if (!(await next.count())) {
      await p.waitForTimeout(3000);
      next = scope()
        .or(p.locator("main").first())
        .locator("button:visible:not([disabled])", { hasText: NEXT });
    }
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
    await p.waitForTimeout(600);
  }
  fs.writeFileSync(`${OUT}/walk-${NAME}.json`, JSON.stringify(steps, null, 1));
  for (const st of steps)
    console.log(
      st.stop
        ? "STOP " + st.stop
        : `#${st.step} [${st.scope}] ${st.url} → ${st.clicked || ""}\n   ${st.text.slice(0, 16).join(" ¦ ").slice(0, 420)}`,
    );
  await b.close();
})();
