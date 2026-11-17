// Purpose-built driver for the in-portal visit questionnaire dialog (/portal?new-visit=<condition>&demo=patient).
// Usage: qwalk.js OUT name condition [pick=safe|flag|last|first] [state]
const { chromium } = require("playwright");
const fs = require("fs");
const [OUT, NAME, COND, PICK = "safe", STATE = "Connecticut"] =
  process.argv.slice(2);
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
  /^no[,.\s—-]/i,
  /^no note/i,
  /^not sure/i,
  /^not /i,
  /less than 2 days/i,
  /1 to 3 days/i,
  /^yes[,.\s—-]*(i|it|my)?/i,
  /^i (take|have)/i,
  /^once/i,
  /^general/i,
  /^let my physician/i,
  /standard/i,
];
const FLAG = [
  /fever|chill|flank|blood|pregnan|vomit|kidney|severe|chest|breath|faint|suicid|worst|confus|stiff neck|unable|worsen|180|110/i,
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto("about:blank");
  const BIG = Buffer.from((await p.evaluate(() => { const c = document.createElement("canvas"); c.width = 1200; c.height = 1200; const g = c.getContext("2d"); g.fillStyle = "#d9a078"; g.fillRect(0, 0, 1200, 1200); g.fillStyle = "#b3553c"; g.fillRect(400, 400, 300, 300); return c.toDataURL("image/png"); })).split(",")[1], "base64");
  await p.goto(`${BASE}/portal?new-visit=${COND}&demo=patient`, {
    waitUntil: "networkidle",
  });
  await p.waitForTimeout(800);
  const d = () => p.locator("[role=dialog]:visible").last();
  const start = d()
    .locator("button:visible, a:visible", {
      hasText:
        /^(Start visit|Start refill visit|Request a note|Start a new visit)$/,
    })
    .first();
  if (await start.count()) {
    await start.click();
    await p.waitForTimeout(600);
  }
  const steps = [];
  let lastSig = "";
  let same = 0;
  for (let s = 0; s < 80; s++) {
    if (!(await d().count())) {
      const alert = (
        await p
          .locator("[role=alertdialog]:visible, [data-sonner-toast]")
          .allInnerTexts()
          .catch(() => [])
      ).join(" ¦ ");
      const bodyAll = lines(await p.locator("body").innerText());
      steps.push({ stop: "dialog closed", alert, body: bodyAll.slice(0, 80) });
      console.log(
        "DIALOG CLOSED. ALERT:",
        alert.slice(0, 600),
        "\nBODY:",
        bodyAll
          .filter(
            (x) =>
              !/^(Home|Visits|Messages|Prescriptions|Payments|Account|New visit|Patient portal)$/.test(
                x,
              ),
          )
          .slice(0, 45)
          .join(" ¦ ")
          .slice(0, 1500),
      );
      break;
    }
    const dl = d();
    const txt = lines(await dl.innerText());
    const sig = txt.join("|");
    if (sig === lastSig) {
      if (++same >= 2) {
        steps.push({ stop: "stuck" });
        break;
      }
    } else same = 0;
    lastSig = sig;
    const rec = {
      step: s,
      header: txt.slice(0, 8).join(" ¦ "),
      question: txt.find((x) => /\?$/.test(x)) || "",
      text: txt,
      actions: [],
    };
    // 1. comboboxes (state etc.)
    for (const cb of await dl.locator("[role=combobox]:visible").all()) {
      const t = (await cb.innerText()).trim();
      if (t && !/choose|select|…/i.test(t)) continue;
      await cb.click().catch(() => {});
      await p.waitForTimeout(300);
      const opts = p.locator("[role=option]:visible");
      const n = await opts.count();
      if (!n) {
        await p.keyboard.press("Escape");
        continue;
      }
      const all = (await opts.allInnerTexts()).map((x) => x.trim());
      let idx = all.indexOf(STATE);
      if (idx < 0) idx = all.findIndex((x) => /^yes/i.test(x));
      if (idx < 0) idx = 0;
      await opts
        .nth(idx)
        .click()
        .catch(() => {});
      rec.actions.push(`combobox → ${all[idx]}`);
      await p.waitForTimeout(200);
    }
    // 2. text / number / date inputs
    for (const inp of await dl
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
            .first()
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
      if (/zip/.test(L)) v = "06510";
      else if (/employer|school/.test(L)) v = "Northfield Logistics";
      else if (/supervisor|attn|attention/.test(L)) v = "M. Rivera";
      else if (/card number|^card/.test(L) || /4242/.test(ph))
        v = "4242424242424242";
      else if (/expir|mm\s*\/\s*yy/.test(L) || /mm/.test(ph)) v = "08/29";
      else if (/cvc|cvv|security/.test(L)) v = "123";
      else if (/name on card|cardholder/.test(L)) v = "Jordan Ellis";
      else if (/diastolic/.test(L)) v = "78";
      else if (/systolic/.test(L)) v = "122";
      else if (/tsh/.test(L)) v = "2.1";
      else if (/ldl|cholesterol/.test(L)) v = "110";
      else if (/potassium|creatinine|bmp/.test(L)) v = "4.0";
      else if (
        ty === "number" ||
        /reading|value|mmhg|weight|height|dose|mg/.test(L)
      )
        v = "10";
      else if (ty === "date" || /date/.test(L)) v = "2026-11-02";
      else if (/address|street/.test(L)) v = "123 Main St";
      else if (/city/.test(L)) v = "New Haven";
      else if (/medication|drug|name/.test(L)) v = "Lisinopril";
      else if (/allerg/.test(L)) v = "Penicillin";
      await inp.fill(v).catch(() => {});
      rec.actions.push(`fill[${lab || ph || id || ty}]=${v}`);
    }
    // 3. DOB popover
    const dob = dl.locator("button[aria-haspopup=dialog]:visible", {
      hasText: /date of birth|select your date/i,
    });
    if (await dob.count()) {
      await dob.first().click();
      await p.waitForTimeout(300);
      await p
        .locator('select[aria-label="Choose the Year"]')
        .selectOption("1990")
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
      await p.keyboard.press("Escape").catch(() => {});
      rec.actions.push("dob=1990-05-15");
    }
    // 4. radio groups: click the option label (two passes: a choice can reveal a second group)
    for (let pass = 0; pass < 2; pass++)
      for (const g of await dl.locator("[role=radiogroup]:visible").all()) {
        if (await g.locator("[role=radio][aria-checked=true]").count())
          continue;
        let labels = g.locator("label:visible");
        let n = await labels.count();
        if (!n) {
          // medication cards etc.: radios without label elements — click the radio's closest card
          labels = g.locator("[role=radio]:visible");
          n = await labels.count();
          if (!n) continue;
        }
        const texts = [];
        for (let i = 0; i < n; i++)
          texts.push(
            (
              (await labels.nth(i).innerText()) ||
              (await labels
                .nth(i)
                .evaluate(
                  (e) =>
                    (
                      e.closest(
                        "[data-slot=field], [role=group], label, li, div",
                      ) || e
                    ).innerText ||
                    e.getAttribute("aria-label") ||
                    "",
                ))
            )
              .trim()
              .split("\n")[0],
          );
        rec.options = (rec.options || []).concat(texts);
        let idx = 0;
        const find = (res) => {
          for (const re of res) {
            const k = texts.findIndex((x) => re.test(x));
            if (k >= 0) return k;
          }
          return -1;
        };
        const yesQ =
          /diagnosed|prescribed|currently tak|still tak|do you take|have you taken|symptoms match|consistent with/i.test(
            rec.question || "",
          );
        if (PICK === "safe")
          idx =
            yesQ && texts.findIndex((x) => /^yes/i.test(x)) >= 0
              ? texts.findIndex((x) => /^yes/i.test(x))
              : Math.max(find(SAFE), 0);
        else if (PICK === "flag") {
          idx = find(FLAG);
          if (idx < 0) idx = Math.max(find(SAFE), 0);
        } else if (PICK === "last") idx = n - 1;
        else if (PICK === "first") idx = 0;
        await labels
          .nth(idx)
          .click({ force: true })
          .catch(() => {});
        rec.actions.push(`radio → ${texts[idx]}`);
        await p.waitForTimeout(250);
      }
    // 5. checkbox groups (multiple choice): pick one per group, unless a consent-style checkbox
    const roleCbs = dl.locator("[role=checkbox]:visible");
    const cbs = (await roleCbs.count())
      ? roleCbs
      : dl.locator("input[type=checkbox]:visible");
    const ncb = await cbs.count();
    if (ncb) {
      const anyChecked = await dl
        .locator(
          "[role=checkbox][aria-checked=true], input[type=checkbox]:checked",
        )
        .count();
      const noneChosen = rec.actions.some((a) => /^radio → None/i.test(a));
      const symptomQ =
        /which symptoms|symptoms are you experiencing|what symptoms/i.test(
          rec.question || "",
        );
      if (
        anyChecked ||
        ((PICK === "safe" || (PICK === "happy" && !symptomQ)) && noneChosen)
      ) {
        if (!anyChecked) rec.actions.push("checkboxes skipped (None chosen)");
      } else {
        const texts = [];
        for (let i = 0; i < ncb; i++)
          texts.push(
            (
              await cbs
                .nth(i)
                .evaluate(
                  (e) =>
                    (
                      e.closest("label") ||
                      e.parentElement?.closest("label") ||
                      e.parentElement
                    ).innerText || "",
                )
            )
              .trim()
              .split("\n")[0],
          );
        rec.options = (rec.options || []).concat(texts.map((t) => "[ ] " + t));
        const consent = texts
          .map((t, i) => [t, i])
          .filter(([t]) =>
            /agree|consent|acknowledge|understand|confirm|certify|accept|i have read/i.test(
              t,
            ),
          );
        if (consent.length) {
          for (const [t, i] of consent) {
            await cbs
              .nth(i)
              .click({ force: true })
              .catch(() => {});
            rec.actions.push(`consent ✓ ${t.slice(0, 60)}`);
          }
        } else {
          let idx = 0;
          const find = (res) => {
            for (const re of res) {
              const k = texts.findIndex((x) => re.test(x));
              if (k >= 0) return k;
            }
            return -1;
          };
          if (PICK === "safe" || PICK === "happy")
            idx = PICK === "happy" && symptomQ ? 0 : Math.max(find(SAFE), 0);
          else if (PICK === "flag") {
            idx = find(FLAG);
            if (idx < 0) idx = Math.max(find(SAFE), 0);
          } else if (PICK === "last") idx = ncb - 1;
          await cbs
            .nth(idx)
            .click({ force: true })
            .catch(() => {});
          rec.actions.push(`checkbox → ${texts[idx]}`);
        }
        await p.waitForTimeout(250);
      }
    }
    // 6. option cards that are plain buttons with aria-pressed / data-state
    const pills = dl.locator(
      "button:visible[aria-pressed], button:visible[data-state=off], button:visible[data-state=on]",
    );
    if (
      (await pills.count()) &&
      !(await dl
        .locator("button[aria-pressed=true], button[data-state=on]")
        .count())
    ) {
      const texts = (await pills.allInnerTexts()).map(
        (x) => x.trim().split("\n")[0],
      );
      rec.options = (rec.options || []).concat(texts.map((t) => "(pill) " + t));
      let idx = 0;
      for (const re of PICK === "flag" ? FLAG.concat(SAFE) : SAFE) {
        const k = texts.findIndex((x) => re.test(x));
        if (k >= 0) {
          idx = k;
          break;
        }
      }
      if (PICK === "last") idx = texts.length - 1;
      await pills
        .nth(idx)
        .click()
        .catch(() => {});
      rec.actions.push(`pill → ${texts[idx]}`);
    }
    // 6b. date pickers
    for (let dp = 0; dp < 4; dp++) {
      const pd = dl.locator("button:visible", { hasText: /^Pick a date$/ }).first();
      if (!(await pd.count())) break;
      await pd.click().catch(() => {});
      await p.waitForTimeout(300);
      const cal = p
        .locator(
          "[data-slot=popover-content]:visible, [role=dialog]:visible [data-slot=calendar]",
        )
        .last();
      let day = cal
        .locator("button[data-today], button[aria-label*='Today']")
        .first();
      if (!(await day.count())) {
        const days = cal.locator(
          "button:not([disabled]):not([aria-disabled=true])",
          { hasText: /^d{1,2}$/ },
        );
        const c = await days.count();
        day = days.nth(Math.max(c - 1, 0));
      }
      await day.click().catch(() => {});
      await p.waitForTimeout(200);
      if (await p.locator("[data-slot=popover-content]:visible").count()) await dl.locator("h1, h2, [data-slot=dialog-title]").first().click({ force: true }).catch(() => {});
      rec.actions.push("date picked");
    }
    // 7a. clinical photos: "Choose file" opens a real file chooser
    for (let k = 0; k < 3; k++) {
      const cf = dl
        .locator("button:visible:not([disabled])", {
          hasText: /^(Choose file|Choose files|Add another photo)$/,
        })
        .first();
      if (!(await cf.count())) break;
      const fc = p
        .waitForEvent("filechooser", { timeout: 3000 })
        .catch(() => null);
      await cf.click().catch(() => {});
      const ch = await fc;
      if (ch) {
        await ch
          .setFiles({
            name: "synthetic.png",
            mimeType: "image/png",
            buffer: BIG,
          })
          .catch(() => {});
        rec.actions.push("clinical photo chosen");
        await p.waitForTimeout(1500);
      } else {
        rec.actions.push("Choose file: no file chooser");
        break;
      }
    }
    // 7. photo Add → Upload photo (simulated)
    for (let k = 0; k < 4; k++) {
      const add = dl
        .locator("button:visible:not([disabled])", {
          hasText: /^(Add|Add photo|Take photo|Upload a photo|Upload photo)$/,
        })
        .first();
      if (!(await add.count())) break;
      await add.click().catch(() => {});
      await p.waitForTimeout(500);
      const up = p
        .locator("button:visible", { hasText: /^Upload photo$/ })
        .last();
      if (await up.count()) {
        await up.click().catch(() => {});
        await p.waitForTimeout(3000);
        rec.actions.push("photo uploaded (simulated)");
      } else {
        rec.actions.push("Add clicked (no upload option)");
        break;
      }
    }
    // 8. pharmacy search
    if (
      await dl
        .locator("button:visible", { hasText: /^Find pharmacies$/ })
        .count()
    ) {
      await dl
        .locator("input:visible")
        .first()
        .fill("06510")
        .catch(() => {});
      await dl
        .locator("button:visible", { hasText: /^Find pharmacies$/ })
        .first()
        .click()
        .catch(() => {});
      await p.waitForTimeout(1500);
      const ph = dl
        .locator("[role=radio]:visible, button:visible", {
          hasText: /Pharmacy|Walgreens|CVS|Rite Aid|Costco|Walmart/,
        })
        .first();
      if (await ph.count()) {
        await ph.click({ force: true }).catch(() => {});
        rec.actions.push(
          "pharmacy → " + (await ph.innerText()).trim().split("\n")[0],
        );
      }
      await p.waitForTimeout(400);
    }
    // next
    let nx = dl.locator("button:visible:not([disabled])", {
      hasText:
        /^(Continue|Next|Submit|Submit visit|Submit questionnaire|Review|Pay|Pay & submit|Confirm|Confirm & submit|Save and continue|Done|Finish|Agree|I understand|Skip|No note|Use this|Send)/,
    });
    if (!(await nx.count())) {
      await p.waitForTimeout(2500);
      nx = d().locator("button:visible:not([disabled])", {
        hasText:
          /^(Continue|Next|Submit|Submit visit|Submit questionnaire|Review|Pay|Confirm|Done|Finish|Skip)/,
      });
    }
    // retry: Continue still disabled and unchecked checkboxes remain → tick up to two more (e.g. "confirm at least two symptoms")
    for (let extra = 0; extra < 2 && !(await nx.count()); extra++) {
      const more = dl.locator("[role=checkbox][aria-checked=false]:visible");
      const cnt = await more.count();
      if (!cnt) break;
      let pick = more.first();
      const lab0 = await pick.evaluate(
        (e) =>
          ((e.closest("label") || e.parentElement).innerText || "")
            .trim()
            .split("\n")[0],
      );
      if (/none of|no known|no current/i.test(lab0)) {
        if (cnt < 2) break;
        pick = more.nth(1);
      }
      const lab = await pick.evaluate(
        (e) =>
          ((e.closest("label") || e.parentElement).innerText || "")
            .trim()
            .split("\n")[0],
      );
      await pick.click({ force: true }).catch(() => {});
      rec.actions.push("extra checkbox → " + lab);
      await p.waitForTimeout(300);
      nx = dl.locator("button:visible:not([disabled])", {
        hasText:
          /^(Continue|Next|Submit|Submit visit|Submit questionnaire|Review|Pay|Confirm|Done|Finish|Skip)/,
      });
    }
    const dis = await dl
      .locator("button:visible[disabled]")
      .allInnerTexts()
      .catch(() => []);
    rec.buttons = (await dl.locator("button:visible").allInnerTexts())
      .map((x) => x.trim())
      .filter(Boolean);
    const errs = txt.filter((x) =>
      /required|please (select|answer|enter|choose)|invalid|must/i.test(x),
    );
    if (errs.length) rec.validation = errs;
    if (rec.options) rec.options = [...new Set(rec.options)];
    steps.push(rec);
    console.log(
      `#${s} ${rec.header.slice(0, 140)}\n   Q: ${rec.question}\n   OPTIONS: ${(rec.options || []).join(" | ").slice(0, 500)}\n   ACTIONS: ${rec.actions.join("; ").slice(0, 300)}\n   BUTTONS: ${rec.buttons.join(" | ").slice(0, 200)}${dis.length ? "  DISABLED: " + dis.join(" | ") : ""}`,
    );
    if (!(await nx.count())) {
      steps.push({ stop: "no enabled next button", disabled: dis });
      console.log("STOP no enabled next;", dis.join(" | "));
      break;
    }
    const label = (await nx.last().innerText()).trim();
    rec.clicked = label;
    await nx
      .last()
      .click()
      .catch(() => {});
    await p.waitForTimeout(900);
    const toast = (
      await p
        .locator("[data-sonner-toast]")
        .allInnerTexts()
        .catch(() => [])
    ).join(" ¦ ");
    if (toast) {
      rec.toast = toast;
      console.log("   TOAST:", toast.slice(0, 200));
    }
  }
  if (!(await d().count())) {
    const bodyTxt = lines(await p.locator("body").innerText());
    console.log(
      "\nAFTER DIALOG CLOSED:",
      bodyTxt.slice(0, 50).join(" ¦ ").slice(0, 1500),
    );
    steps.push({ final: bodyTxt.slice(0, 80) });
  }
  fs.writeFileSync(`${OUT}/qwalk-${NAME}.json`, JSON.stringify(steps, null, 1));
  await b.close();
})();
