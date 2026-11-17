// Drives every decision action on provider case pages, the queue refund dialog, the profile menu, and the first-visit outcome previews.
const { chromium } = require("playwright");
const fs = require("fs");
const OUT = process.argv[2];
const BASE = "https://erica-khaki.vercel.app";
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
async function snap(p, label, before) {
  await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await p.waitForTimeout(500);
  const d = p.locator(DLG);
  const popup = (await d.allInnerTexts().catch(() => [])).join("\n");
  const dctl = await p
    .locator(
      "[role=dialog]:visible button, [role=dialog]:visible [role=radio], [role=dialog]:visible [role=checkbox], [role=dialog]:visible input, [role=dialog]:visible textarea, [role=dialog]:visible [role=combobox], [data-slot=sheet-content]:visible button",
    )
    .evaluateAll((es) =>
      es.map(
        (e) =>
          `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.type ? "/" + e.type : ""}:${(e.innerText || e.getAttribute("aria-label") || e.placeholder || "").trim().replace(/\s+/g, " ").slice(0, 80)}${e.disabled ? "(disabled)" : ""}`,
      ),
    )
    .catch(() => []);
  const now = lines(await p.locator("body").innerText());
  const bs = new Set(before);
  const r = {
    label,
    url: p.url().replace(BASE, ""),
    popup: popup ? lines(popup).join(" ¦ ").slice(0, 2500) : "",
    dialogControls: [...new Set(dctl)],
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
async function casePage(p, id) {
  await p.goto(`${BASE}/physician/cases/${id}`, { waitUntil: "networkidle" });
  const cb = p
    .locator("input[type=checkbox], [role=checkbox]")
    .filter({ hasText: /reviewed this patient/i })
    .or(
      p.locator(
        "label:has-text('I have reviewed') input, label:has-text('I have reviewed') [role=checkbox]",
      ),
    );
  await p
    .locator("text=I have reviewed this patient")
    .first()
    .click({ force: true })
    .catch(() => {});
  await p.waitForTimeout(300);
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const id of ["EH-Q-1001", "EH-Q-1002", "EH-Q-1038", "EH-Q-1032"]) {
    // record acknowledgment effect
    await p.goto(`${BASE}/physician/cases/${id}`, { waitUntil: "networkidle" });
    const before0 = lines(await p.locator("body").innerText());
    const btnsBefore = await p
      .locator("main button:visible, aside button:visible")
      .evaluateAll((es) =>
        es
          .map((e) => e.innerText.trim() + (e.disabled ? "(disabled)" : ""))
          .filter(Boolean),
      );
    await p
      .locator("text=I have reviewed this patient")
      .first()
      .click({ force: true })
      .catch(() => {});
    await p.waitForTimeout(400);
    const btnsAfter = await p
      .locator("main button:visible, aside button:visible")
      .evaluateAll((es) =>
        es
          .map((e) => e.innerText.trim() + (e.disabled ? "(disabled)" : ""))
          .filter(Boolean),
      );
    console.log(
      `\n## ${id} acknowledgment\nBEFORE: ${btnsBefore.join(" | ")}\nAFTER: ${btnsAfter.join(" | ")}`,
    );
    for (const action of [
      "Approve & Prescribe",
      "Edit Rx",
      "Request Clarification",
      "Refer — In-Person",
      "Escalate / Flag",
      "Reject Visit",
      "Change",
      "Verify identity",
      "Edit note",
      "Save to chart",
      "Zoom",
      "Issue refund",
      "Correct prescription",
      "Reopen visit",
      "Decline",
    ]) {
      await casePage(p, id);
      if (action === "Verify identity" || action === "Zoom") {
        await p
          .getByRole("tab", { name: /Photos/ })
          .click()
          .catch(() => {});
        await p.waitForTimeout(300);
      }
      if (action === "Edit note" || action === "Save to chart") {
        await p
          .getByRole("tab", { name: /Chart Note/ })
          .click()
          .catch(() => {});
        await p.waitForTimeout(300);
      }
      const before = lines(await p.locator("body").innerText());
      const btn = p
        .locator("button:visible", {
          hasText: new RegExp(
            "^" + action.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$",
          ),
        })
        .first();
      if (!(await btn.count())) {
        res.push({ label: `${id} ${action}`, missing: true });
        continue;
      }
      if (await btn.isDisabled()) {
        res.push({ label: `${id} ${action}`, disabled: true });
        console.log(`\n## ${id} ${action}: DISABLED`);
        continue;
      }
      await btn
        .click()
        .catch((e) => console.log("click err", e.message.slice(0, 80)));
      const r = await snap(p, `${id} ${action}`, before);
      // second-level: try to complete the dialog with its primary button to see the result (fictional demo data)
      const prim = p
        .locator(
          "[role=dialog]:visible button:visible, [data-slot=sheet-content]:visible button:visible",
        )
        .filter({
          hasText:
            /^(approve|send|confirm|refer|reject|submit|save|flag|escalate|request|apply|verify|mark|continue|issue|refund|cancel & send|decline)/i,
        })
        .last();
      if (await prim.count()) {
        // fill any required textarea/select first
        for (const ta of await p
          .locator(
            "[role=dialog]:visible textarea:visible, [role=dialog]:visible input[type=text]:visible",
          )
          .all())
          await ta.fill("Synthetic test note").catch(() => {});
        for (const rd of await p
          .locator(
            "[role=dialog]:visible [role=radio]:visible, [role=dialog]:visible [role=checkbox]:visible",
          )
          .all()) {
          await rd.click({ force: true }).catch(() => {});
          break;
        }
        for (const cb of await p
          .locator("[role=dialog]:visible [role=combobox]:visible")
          .all()) {
          await cb.click().catch(() => {});
          await p.waitForTimeout(200);
          await p
            .locator("[role=option]:visible")
            .first()
            .click()
            .catch(() => {});
        }
        const name = (await prim.innerText()).trim();
        const b2 = lines(await p.locator("body").innerText());
        await prim.click().catch(() => {});
        await snap(p, `${id} ${action} → ${name}`, b2);
      }
    }
  }
  // Queue: Refunds tab → Issue refund; header profile menu; search
  await p.goto(`${BASE}/physician?tab=refunds`, { waitUntil: "networkidle" });
  let bf = lines(await p.locator("body").innerText());
  await p
    .getByRole("button", { name: "Issue refund" })
    .first()
    .click()
    .catch(() => {});
  await snap(p, "queue Refunds → Issue refund", bf);
  await p.goto(`${BASE}/physician?tab=refunds`, { waitUntil: "networkidle" });
  bf = lines(await p.locator("body").innerText());
  await p
    .locator("tbody tr")
    .first()
    .click()
    .catch(() => {});
  await snap(p, "queue Refunds → row click", bf);
  await p.goto(`${BASE}/physician`, { waitUntil: "networkidle" });
  bf = lines(await p.locator("body").innerText());
  await p
    .getByRole("button", { name: /Dr\. Erica Perez/ })
    .first()
    .click()
    .catch(() => {});
  await p.waitForTimeout(300);
  await p
    .getByText("Decline card on approval", { exact: false })
    .first()
    .click()
    .catch(() => {});
  await snap(p, "profile menu → Decline card on approval", bf);
  await p.goto(`${BASE}/physician`, { waitUntil: "networkidle" });
  bf = lines(await p.locator("body").innerText());
  await p
    .getByRole("button", { name: /Dr\. Erica Perez/ })
    .first()
    .click()
    .catch(() => {});
  await p.waitForTimeout(300);
  await p
    .getByText("Sign out", { exact: true })
    .first()
    .click()
    .catch(() => {});
  await snap(p, "profile menu → Sign out", bf);
  await p.goto(`${BASE}/physician`, { waitUntil: "networkidle" });
  bf = lines(await p.locator("body").innerText());
  await p.keyboard.press("Control+K");
  await p.waitForTimeout(500);
  await p.keyboard.type("Sarah");
  await snap(p, "queue ⌘K search 'Sarah'", bf);
  await p.goto(`${BASE}/physician`, { waitUntil: "networkidle" });
  bf = lines(await p.locator("body").innerText());
  await p
    .locator("input[placeholder*='Patient, condition']")
    .fill("Nina")
    .catch(() => {});
  await snap(p, "queue filter 'Nina'", bf);
  // first-visit outcome previews
  for (const o of [
    "Approved",
    "Payment failed",
    "Rejected",
    "Refer",
    "Clarification",
  ]) {
    await p.goto(`${BASE}/portal?demo=first-visit`, {
      waitUntil: "networkidle",
    });
    const b0 = lines(await p.locator("body").innerText());
    await p.getByRole("button", { name: "Preview outcome" }).click();
    await p.waitForTimeout(300);
    await p
      .getByText(o, { exact: true })
      .last()
      .click()
      .catch(() => {});
    await p.waitForTimeout(800);
    const txt = lines(await p.locator("body").innerText());
    const ctl = await p
      .locator(
        "main button:visible, main a:visible, main [role=tab]:visible, main input:visible, main textarea:visible, body > div button:visible",
      )
      .evaluateAll((es) => [
        ...new Set(
          es
            .map((e) =>
              (e.innerText || e.placeholder || "").trim().replace(/\s+/g, " "),
            )
            .filter(Boolean),
        ),
      ]);
    res.push({ label: "first-visit outcome " + o, text: txt, controls: ctl });
    console.log(
      `\n## first-visit outcome ${o}\nTEXT: ${txt.join(" ¦ ").slice(0, 2500)}\nCTL: ${ctl.join(" | ")}`,
    );
    // click each non-nav control once to see secondary screens
    for (const c of ctl
      .filter((x) => !/^(Preview outcome|Patient portal|Close)$/.test(x))
      .slice(0, 8)) {
      await p.goto(`${BASE}/portal?demo=first-visit`, {
        waitUntil: "networkidle",
      });
      await p.getByRole("button", { name: "Preview outcome" }).click();
      await p.waitForTimeout(300);
      await p
        .getByText(o, { exact: true })
        .last()
        .click()
        .catch(() => {});
      await p.waitForTimeout(600);
      const bb = lines(await p.locator("body").innerText());
      await p
        .locator("button:visible, a:visible", {
          hasText: new RegExp(
            "^" + c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$",
          ),
        })
        .first()
        .click({ timeout: 3000 })
        .catch(() => {});
      await snap(p, `first-visit ${o} → ${c}`, bb);
    }
  }
  fs.writeFileSync(OUT + "/case-actions.json", JSON.stringify(res, null, 1));
  await b.close();
})();
