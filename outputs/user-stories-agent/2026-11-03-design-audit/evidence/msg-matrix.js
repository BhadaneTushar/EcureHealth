// Enumerates the patient New message wizard: every topic × reason, through detail and review to send, recording the routing outcome.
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
const dlg = (p) => p.locator("[role=dialog]:visible").last();
async function open(p) {
  await p.goto(`${BASE}/portal/messages?new=1&demo=patient`, {
    waitUntil: "networkidle",
  });
  await dlg(p).locator("[role=radio]").first().click({ force: true });
  await dlg(p).getByRole("button", { name: "Continue" }).click();
  await p.waitForTimeout(400);
}
async function options(p) {
  const d = dlg(p);
  const n = await d.locator("[role=radio]").count();
  const out = [];
  for (let i = 0; i < n; i++)
    out.push(
      (await d
        .locator("[role=radio]")
        .nth(i)
        .evaluate(
          (e) =>
            (e.closest("label") || e.parentElement.parentElement || e).innerText
              .trim()
              .split("\n")[0],
        )) || `#${i}`,
    );
  return out;
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const res = [];
  await open(p);
  const topics = await options(p);
  console.log("TOPICS:", topics.join(" | "));
  for (let ti = 0; ti < topics.length; ti++) {
    await open(p);
    await dlg(p).locator("[role=radio]").nth(ti).click({ force: true });
    const stepTxt = lines(await dlg(p).innerText());
    await dlg(p)
      .getByRole("button", { name: "Continue" })
      .click()
      .catch(() => {});
    await p.waitForTimeout(500);
    const hasD = await dlg(p).count();
    let after = lines(hasD ? await dlg(p).innerText() : await p.locator('body').innerText());
    const reasons =
      (await dlg(p).count()) && /Step 3 of 5/.test(after.join(" "))
        ? await options(p)
        : [];
    if (!reasons.length) {
      res.push({ topic: topics[ti], direct: after.join(" ¦ ").slice(0, 1500) });
      console.log(
        `\n## ${topics[ti]} → (no reason step) ${after.join(" ¦ ").slice(0, 800)}`,
      );
      continue;
    }
    for (let ri = 0; ri < reasons.length; ri++) {
      await open(p);
      await dlg(p).locator("[role=radio]").nth(ti).click({ force: true });
      await dlg(p).getByRole("button", { name: "Continue" }).click();
      await p.waitForTimeout(400);
      await dlg(p).locator("[role=radio]").nth(ri).click({ force: true });
      const reasonScreen = lines(await dlg(p).innerText());
      await dlg(p)
        .getByRole("button", { name: "Continue" })
        .click()
        .catch(() => {});
      await p.waitForTimeout(500);
      const trail = [];
      for (let k = 0; k < 4; k++) {
        const has = await dlg(p).count();
        const t = lines(
          has ? await dlg(p).innerText() : await p.locator("body").innerText(),
        );
        const ctl = has
          ? await dlg(p).locator("button:visible").allInnerTexts()
          : [];
        trail.push({
          text: t.join(" ¦ ").slice(0, 1200),
          buttons: ctl.map((x) => x.trim()).filter(Boolean),
        });
        if (!has) break;
        const nextBtn = dlg(p)
          .locator("button:visible", {
            hasText:
              /^(Send|Send message|Continue|Skip|Call 911|I understand|Got it|Done|Start a new visit)$/,
          })
          .last();
        if (!(await nextBtn.count())) break;
        const name = (await nextBtn.innerText()).trim();
        if (/Send/.test(name)) {
          for (const ta of await dlg(p).locator("textarea:visible").all())
            await ta.fill("Synthetic detail").catch(() => {});
        }
        await nextBtn.click().catch(() => {});
        await p.waitForTimeout(700);
        trail[trail.length - 1].clicked = name;
        if (/Call 911|Start a new visit|Done|Got it/.test(name)) {
          const t2 = lines(await p.locator("body").innerText());
          trail.push({
            text: t2.slice(0, 60).join(" ¦ ").slice(0, 800),
            final: true,
          });
          break;
        }
      }
      res.push({
        topic: topics[ti],
        reason: reasons[ri],
        reasonScreen: reasonScreen.join(" ¦ ").slice(0, 600),
        trail,
      });
      console.log(`\n## ${topics[ti]} → ${reasons[ri]}`);
      for (const s of trail)
        console.log(
          `   [${s.clicked || (s.final ? "FINAL" : "end")}] ${s.text.slice(0, 700)}${s.buttons ? "\n     BTN " + s.buttons.join(" | ") : ""}`,
        );
    }
  }
  fs.writeFileSync(OUT + "/msg-matrix.json", JSON.stringify(res, null, 1));
  await b.close();
})();
