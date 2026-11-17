// Second-level interactions the generic explorer could not reach: patient dialogs (refund request, AVS, cards, security, consents,
// reopen, new-visit chooser, pay-again), the clarification answer stepper, and provider message extras (CDS audit, new template).
const { chromium } = require("playwright");
const fs = require("fs");
const OUT = process.argv[2];
const BASE = "https://erica-khaki.vercel.app";
const P = "demo=patient";
const lines = (t) => [
  ...new Set(
    t
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean),
  ),
];
const DLG =
  "[role=dialog]:visible, [role=alertdialog]:visible, [data-slot=sheet-content]:visible, [data-slot=popover-content]:visible, [role=menu]:visible, [data-sonner-toast]";
const res = [];
let p;
async function snap(label, before) {
  await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await p.waitForTimeout(500);
  const popup = (
    await p
      .locator(DLG)
      .allInnerTexts()
      .catch(() => [])
  ).join("\n");
  const dctl = await p
    .locator(
      "[role=dialog]:visible button, [role=dialog]:visible [role=radio], [role=dialog]:visible [role=checkbox], [role=dialog]:visible input, [role=dialog]:visible textarea, [role=dialog]:visible [role=combobox], [role=dialog]:visible [role=switch], [data-slot=sheet-content]:visible button",
    )
    .evaluateAll((es) => [
      ...new Set(
        es.map(
          (e) =>
            `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.type ? "/" + e.type : ""}:${(e.innerText || e.getAttribute("aria-label") || e.placeholder || "").trim().replace(/\s+/g, " ").slice(0, 80)}${e.disabled ? "(disabled)" : ""}`,
        ),
      ),
    ])
    .catch(() => []);
  const now = lines(await p.locator("body").innerText());
  const bs = new Set(before || []);
  const r = {
    label,
    url: p.url().replace(BASE, ""),
    popup: lines(popup).join(" ¦ ").slice(0, 2500),
    dialogControls: dctl,
    added: now
      .filter((x) => !bs.has(x))
      .join(" ¦ ")
      .slice(0, 1500),
  };
  res.push(r);
  console.log(
    `\n## ${label} ${r.url}\nPOPUP: ${r.popup}\nCTL: ${r.dialogControls.join(" | ")}\nADDED: ${r.added}`,
  );
  return r;
}
const body = async () => lines(await p.locator("body").innerText());
async function go(u) {
  await p.goto(BASE + u, { waitUntil: "networkidle" });
  return body();
}
async function click(name, opts = {}) {
  const l = p
    .locator(
      "button:visible, a:visible, [role=tab]:visible, [role=menuitem]:visible, [role=radio]:visible, label:visible",
      {
        hasText:
          opts.exact === false
            ? name
            : new RegExp(
                "^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$",
              ),
      },
    )
    .last();
  await l
    .click({ timeout: 4000, force: !!opts.force })
    .catch((e) =>
      console.log(
        "  (click failed:",
        name,
        e.message.split("\n")[0].slice(0, 60),
        ")",
      ),
    );
  await p.waitForTimeout(500);
}
(async () => {
  const b = await chromium.launch();
  p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  // ---- Patient: visit drawer actions on an approved visit
  let bf = await go(`/portal/visits?visit=EH-20260112-0218&${P}`);
  await click("Request a refund");
  await snap("patient visit → Request a refund", bf);
  for (const r of [
    "I was charged more than once",
    "My prescription didn't reach my pharmacy",
  ]) {
    bf = await go(`/portal/visits?visit=EH-20260112-0218&${P}`);
    await click("Request a refund");
    await click(r, { force: true });
    await snap(`refund reason: ${r}`, bf);
    const btn = p
      .locator("[role=dialog]:visible button:visible", {
        hasText: /^(Send request|Submit|Request refund|Continue|Send)$/,
      })
      .last();
    if (await btn.count()) {
      const n = (await btn.innerText()).trim();
      await btn.click({ timeout: 3000 }).catch(() => {});
      await snap(`refund reason: ${r} → ${n}`, bf);
    }
  }
  bf = await go(`/portal/visits?visit=EH-20260112-0218&${P}`);
  await click("After-visit summary");
  await snap("patient visit → After-visit summary", bf);
  bf = await go(`/portal/visits?visit=EH-20261020-0388&${P}`);
  await click("Print or save as PDF");
  await snap("patient note visit → Print or save as PDF", bf);
  bf = await go(`/portal/visits?visit=EH-20261020-0388&${P}`);
  await snap("patient note visit drawer (work note)", []);
  bf = await go(`/portal/visits?visit=EH-20261029-0951&${P}`);
  await snap("patient in-queue visit drawer", []);
  bf = await go(`/portal/visits?visit=EH-20261101-0274&${P}`);
  await snap("patient referred-at-intake drawer", []);
  bf = await go(`/portal/visits?visit=EH-20261103-0102&${P}`);
  await click("Try again");
  await snap("payment failed → Try again", bf);
  await click("Add card");
  await snap("Try again → Add card", bf);
  bf = await go(`/portal/visits?visit=EH-20261103-0102&${P}`);
  await click("Try again");
  await p
    .locator(
      "[role=dialog]:visible [role=radio], [role=dialog]:visible input[type=radio]",
    )
    .last()
    .click({ force: true })
    .catch(() => {});
  await click("Proceed payment");
  await snap("Try again → pick Mastercard → Proceed payment", bf);
  // ---- Patient: portal home widgets
  bf = await go(`/portal?${P}`);
  await click("New visit");
  await snap("portal New visit chooser", bf);
  await click("Work or school note", { exact: false });
  await snap("New visit chooser → Work or school note", bf);
  bf = await go(`/portal?${P}`);
  await click("New visit");
  await p
    .locator("[role=dialog]:visible button:visible", { hasText: /^New visit/ })
    .first()
    .click()
    .catch(() => {});
  await snap("New visit chooser → New visit", bf);
  bf = await go(`/portal?${P}`);
  await click("Finish your visit");
  await snap("portal → Finish your visit", bf);
  bf = await go(`/portal?${P}`);
  await click("SM Sarah Monroe", { exact: false });
  await click("Log out");
  await snap("portal → Log out", bf);
  // ---- Patient: account tabs and dialogs
  for (const [tab, actions] of [
    ["Pharmacy", ["Change"]],
    ["Cards", ["Add card", "Set as default"]],
    ["Notifications", []],
    ["Sign-in & security", ["Change"]],
    ["Consents", ["View"]],
  ]) {
    bf = await go(`/portal/account?${P}`);
    await click(tab);
    const r0 = await snap(`account tab ${tab}`, bf);
    const sw = await p
      .locator("main [role=switch]:visible, main input[type=checkbox]:visible")
      .evaluateAll((es) =>
        es.map(
          (e) =>
            (e.getAttribute("aria-label") ||
              e.closest("label")?.innerText ||
              e.id ||
              "switch") +
            "=" +
            (e.getAttribute("aria-checked") || e.checked),
        ),
      );
    if (sw.length) console.log("  SWITCHES:", sw.join(" | "));
    for (const a of actions) {
      bf = await go(`/portal/account?${P}`);
      await click(tab);
      await click(a);
      await snap(`account ${tab} → ${a}`, bf);
    }
    if (tab === "Cards") {
      bf = await go(`/portal/account?${P}`);
      await click(tab);
      const del = p
        .locator("main button:visible", { hasText: /remove|delete/i })
        .first();
      if (await del.count()) {
        await del.click();
        await snap("account Cards → Remove card", bf);
      } else {
        const menu = p.locator("main button[aria-haspopup]:visible").first();
        if (await menu.count()) {
          await menu.click();
          await snap("account Cards → card menu", bf);
        }
      }
    }
    if (tab === "Sign-in & security") {
      bf = await go(`/portal/account?${P}`);
      await click(tab);
      const sw2 = p.locator("main [role=switch]:visible").first();
      if (await sw2.count()) {
        await sw2.click();
        await snap("security → toggle 2FA", bf);
      }
    }
    if (tab === "Notifications") {
      bf = await go(`/portal/account?${P}`);
      await click(tab);
      const sw2 = p.locator("main [role=switch]:visible").first();
      if (await sw2.count()) {
        await sw2.click();
        await snap("notifications → toggle first switch", bf);
      }
    }
  }
  bf = await go(`/portal/account?${P}`);
  await click("Edit");
  await snap("account Profile → Edit", bf);
  const save = p
    .locator("[role=dialog]:visible button:visible", {
      hasText: /^(Save|Save changes|Continue)$/,
    })
    .last();
  if (await save.count()) {
    await save.click({ timeout: 3000 }).catch(() => {});
    await snap("account Edit → Save", bf);
  }
  // ---- Patient: messages reopen flow
  bf = await go(`/portal/messages?thread=th-1&${P}`);
  await click("Reopen");
  await snap("thread → Reopen", bf);
  for (const r of [
    "The answer doesn't match my situation",
    "I still have the same problem",
    "I need my physician to look at this",
    "I have a new problem",
  ]) {
    bf = await go(`/portal/messages?thread=th-1&${P}`);
    await click("Reopen");
    await click(r, { force: true });
    await click("Continue");
    await snap(`Reopen → ${r} → Continue`, bf);
  }
  // ---- Patient: pharmacy change from prescriptions
  bf = await go(`/portal/account?${P}#pharmacy`);
  await click("Change");
  await snap("account Pharmacy → Change", bf);
  // ---- Clarification answer stepper (first-visit demo)
  await go(`/portal?demo=first-visit`);
  await click("Preview outcome");
  await p.getByText("Clarification", { exact: true }).last().click();
  await p.waitForTimeout(700);
  for (let i = 0; i < 6; i++) {
    const t = await body();
    const ctl = await p
      .locator(
        "main button:visible, main [role=radio]:visible, main textarea:visible, main input:visible",
      )
      .evaluateAll((es) => [
        ...new Set(
          es
            .map((e) =>
              (
                e.innerText ||
                e.placeholder ||
                e.getAttribute("aria-label") ||
                ""
              )
                .trim()
                .replace(/\s+/g, " "),
            )
            .filter(Boolean),
        ),
      ]);
    console.log(
      `\n## clarification step ${i}\nTEXT: ${t
        .filter((x) =>
          /Question|reply|Next|Submit|answer|Thank|sent|Dr\. Erica|detail|Yes|No$|not sure|photo|state|dose/i.test(
            x,
          ),
        )
        .join(" ¦ ")
        .slice(0, 1200)}\nCTL: ${ctl.join(" | ")}`,
    );
    res.push({ label: `clarification step ${i}`, text: t, controls: ctl });
    const radio = p.locator("main [role=radio]:visible").first();
    if (await radio.count()) await radio.click({ force: true }).catch(() => {});
    for (const fi of await p.locator("main input[type=file]").all())
      await fi
        .setInputFiles({
          name: "s.png",
          mimeType: "image/png",
          buffer: Buffer.from(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
            "base64",
          ),
        })
        .catch(() => {});
    const nx = p
      .locator("main button:visible:not([disabled])", {
        hasText: /^(Next|Submit|Send answers|Send|Done|Continue)$/,
      })
      .last();
    if (!(await nx.count())) break;
    await nx.click();
    await p.waitForTimeout(700);
  }
  // ---- Provider messages extras
  bf = await go(`/physician/messages`);
  await click("Intake-routed");
  await click("Monthly CDS audit", { exact: false });
  await snap("provider messages → Monthly CDS audit", bf);
  bf = await go(`/physician/messages`);
  await click("Templates");
  await click("New template");
  await snap("provider Templates → New template", bf);
  bf = await go(`/physician/messages`);
  await click("Templates");
  await p
    .locator("[role=dialog]:visible button:visible", { hasText: /^U-1/ })
    .first()
    .click()
    .catch(() => {});
  await snap("provider Templates → open U-1", bf);
  bf = await go(`/physician/messages?thread=th-3`);
  await click("Open case");
  await snap("provider thread → Open case", bf);
  bf = await go(`/physician/messages`);
  await click("Reopen requests");
  await p
    .locator("main button:visible", { hasText: /Ella Brooks/ })
    .first()
    .click()
    .catch(() => {});
  await snap("provider Reopen requests → Ella thread", bf);
  const act = await p.locator("main button:visible").allInnerTexts();
  console.log(
    "  THREAD BUTTONS:",
    act
      .map((x) => x.trim())
      .filter(Boolean)
      .join(" | "),
  );
  // ---- Provider patients: open a patient facesheet from the list
  bf = await go(`/physician/patients`);
  await p
    .locator("main tbody tr")
    .first()
    .click()
    .catch(() => {});
  await snap("patients → row click", bf);
  bf = await go(`/physician/patients`);
  await p
    .locator("input[placeholder*='Name, email']")
    .fill("Sarah")
    .catch(() => {});
  await snap("patients → search Sarah", bf);
  // ---- Provider queue: clarification tab actions, declined tab row, completed row
  for (const tab of [
    "Awaiting clarification",
    "Referral issued",
    "Declined",
    "Completed",
  ]) {
    bf = await go(`/physician`);
    await click(tab);
    await p
      .locator("main tbody tr")
      .first()
      .click()
      .catch(() => {});
    await snap(`queue ${tab} → first row`, bf);
  }
  bf = await go(`/physician`);
  await click("Search patients ⌘K", { exact: false });
  await snap("queue → Search patients button", bf);
  fs.writeFileSync(OUT + "/extras.json", JSON.stringify(res, null, 1));
  await b.close();
})();
