// Work-note approval with signature, refund approve/decline, remaining case states, returning sign-in.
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
let p;
async function snap(label, before) {
  await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  await p.waitForTimeout(600);
  const popup = (
    await p
      .locator(DLG)
      .allInnerTexts()
      .catch(() => [])
  ).join("\n");
  const dctl = await p
    .locator(
      "[role=dialog]:visible button, [role=dialog]:visible [role=radio], [role=dialog]:visible [role=tab], [role=dialog]:visible input, [role=dialog]:visible textarea, [role=dialog]:visible [role=combobox]",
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
  await p.waitForTimeout(300);
  return body();
}
async function ack() {
  await p
    .locator("text=I have reviewed this patient")
    .first()
    .click({ force: true })
    .catch(() => {});
  await p.waitForTimeout(300);
}
(async () => {
  const b = await chromium.launch();
  p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  // Work note: approve & issue with typed signature
  let bf = await go("/physician/cases/EH-Q-1035");
  await ack();
  await p.getByRole("button", { name: "Approve & Issue Note" }).click();
  await snap("work note → Approve & Issue Note", bf);
  await p
    .locator("[role=dialog]:visible [role=tab], [role=dialog]:visible button", {
      hasText: /^Type$/,
    })
    .first()
    .click()
    .catch(() => {});
  await p.waitForTimeout(300);
  for (const inp of await p
    .locator("[role=dialog]:visible input[type=text]:visible")
    .all())
    await inp.fill("Erica Perez, DO").catch(() => {});
  await snap("work note → signature typed", bf);
  const appr = p
    .locator("[role=dialog]:visible button:visible", { hasText: /^Approve/ })
    .last();
  if ((await appr.count()) && !(await appr.isDisabled())) {
    await appr.click();
    await snap("work note → approve clicked", bf);
    await p.waitForTimeout(4000);
    await snap("work note → after processing", bf);
  }
  // Work note: Edit note? Request clarification already covered. Capture the Visit History/Chart note tabs for note case
  bf = await go("/physician/cases/EH-Q-1035");
  await p
    .getByRole("tab", { name: /Chart Note/ })
    .click()
    .catch(() => {});
  await snap("work note case → Chart Note tab", bf);
  // Acute visit approval with drawn signature? (EH-Q-1038 had Draw/Type) — type path
  bf = await go("/physician/cases/EH-Q-1038");
  await ack();
  await p.getByRole("button", { name: "Approve & Prescribe" }).click();
  await p.waitForTimeout(400);
  await p
    .locator("[role=dialog]:visible [role=tab], [role=dialog]:visible button", {
      hasText: /^Type$/,
    })
    .first()
    .click()
    .catch(() => {});
  for (const inp of await p
    .locator("[role=dialog]:visible input[type=text]:visible")
    .all())
    await inp.fill("Erica Perez, DO").catch(() => {});
  const ap2 = p
    .locator("[role=dialog]:visible button:visible", {
      hasText: /^Approve & transmit/,
    })
    .last();
  if ((await ap2.count()) && !(await ap2.isDisabled())) {
    await ap2.click();
    await p.waitForTimeout(4500);
    await snap("visit+note → approve & transmit after signature", bf);
  }
  // Remaining case states
  for (const id of [
    "EH-Q-1012",
    "EH-Q-1014",
    "EH-Q-1036",
    "EH-Q-1037",
    "EH-Q-1016",
    "EH-Q-1009",
  ]) {
    bf = await go(`/physician/cases/${id}`);
    const t = await body();
    const btns = (
      await p
        .locator("main button:visible, aside button:visible")
        .allInnerTexts()
    )
      .map((x) => x.trim())
      .filter(Boolean);
    res.push({ label: `case ${id}`, text: t, buttons: btns });
    console.log(
      `\n## case ${id}\nTEXT: ${t.slice(10, 90).join(" ¦ ").slice(0, 1800)}\nBTN: ${btns.join(" | ")}`,
    );
  }
  // Refund request: approve and decline
  bf = await go("/physician?tab=refunds&id=RF-1001");
  await p
    .getByRole("button", { name: "Approve refund" })
    .click()
    .catch(() => {});
  await snap("refund RF-1001 → Approve refund", bf);
  const conf = p
    .locator("[role=dialog]:visible button:visible", {
      hasText: /^(Approve|Refund|Confirm)/,
    })
    .last();
  if ((await conf.count()) && !(await conf.isDisabled())) {
    await conf.click();
    await snap("refund → confirm", bf);
  }
  bf = await go("/physician?tab=refunds&id=RF-1002");
  await p
    .getByRole("button", { name: "Decline" })
    .click()
    .catch(() => {});
  await snap("refund RF-1002 → Decline", bf);
  for (const ta of await p
    .locator("[role=dialog]:visible textarea:visible")
    .all())
    await ta.fill("Synthetic decline note").catch(() => {});
  const dec = p
    .locator("[role=dialog]:visible button:visible", { hasText: /^Decline/ })
    .last();
  if ((await dec.count()) && !(await dec.isDisabled())) {
    await dec.click();
    await snap("refund decline → confirm", bf);
  }
  bf = await go("/physician?tab=refunds");
  await p
    .getByRole("tab", { name: "Refunded" })
    .click()
    .catch(() => {});
  await snap("refunds → Refunded tab", bf);
  // Issue refund dialog: pick a visit + reason
  bf = await go("/physician?tab=refunds");
  await p.getByRole("button", { name: "Issue refund" }).first().click();
  await p
    .locator("[role=dialog]:visible [role=radio]")
    .first()
    .click({ force: true })
    .catch(() => {});
  await p
    .locator("[role=dialog]:visible [role=combobox]")
    .first()
    .click()
    .catch(() => {});
  await snap("Issue refund → reason options", bf);
  await p
    .locator("[role=option]:visible")
    .first()
    .click()
    .catch(() => {});
  await snap("Issue refund → reason chosen", bf);
  // Returning sign-in
  bf = await go("/sign-in?returning=1&next=%2Fportal");
  await p.fill("input[type=email]", "sarah.monroe@example.com");
  await p.fill("input[type=password]", "Synth3tic!Pass");
  await p.getByRole("button", { name: "Sign in" }).click();
  await p.waitForTimeout(3000);
  await snap("returning sign-in → Sign in", bf);
  bf = await go("/sign-in?returning=1&next=%2Fportal");
  await p.getByRole("button", { name: "Sign in" }).click();
  await snap("returning sign-in → empty submit", bf);
  const links = await p.locator("a:visible, button:visible").allInnerTexts();
  console.log(
    "SIGN-IN LINKS/BUTTONS:",
    links
      .map((x) => x.trim())
      .filter(Boolean)
      .join(" | "),
  );
  bf = await go("/sign-in");
  await p.fill("input", "000000");
  await p.getByRole("button", { name: "Verify code" }).click();
  await snap("activation → wrong code", bf);
  bf = await go("/sign-in");
  await p.fill("input", "123456");
  await p.getByRole("button", { name: "Verify code" }).click();
  await p.waitForTimeout(500);
  for (const i of await p.locator("input[type=password]").all())
    await i.fill("short");
  await p
    .getByRole("button", { name: /Set password/ })
    .click()
    .catch(() => {});
  await snap("set password → weak/short", bf);
  // Patient sign-out
  bf = await go("/portal?demo=patient");
  await p
    .getByRole("button", { name: /Sarah Monroe/ })
    .first()
    .click();
  await p.waitForTimeout(300);
  await p
    .getByText("Log out", { exact: true })
    .click()
    .catch(() => {});
  await p.waitForTimeout(1500);
  await snap("patient → Log out", bf);
  fs.writeFileSync(OUT + "/extras2.json", JSON.stringify(res, null, 1));
  await b.close();
})();
