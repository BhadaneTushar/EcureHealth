// Tab-driven explorer for /admin and /physician/profile: navigates by clicking the section tab (hash routes lose state on reload), then clicks every unique control in main and records dialogs/changes.
const { chromium } = require("playwright");
const fs = require("fs");
const OUT = process.argv[2];
const BASE = "https://erica-khaki.vercel.app";
const SECTIONS = [
  "Conditions",
  "Questionnaires",
  "Eligibility",
  "Review hours",
  "Content libraries",
  "Medication library",
  "Restrictions",
  "Team & access",
  "Audit log",
];
const lines = (t) => [
  ...new Set(
    t
      .split("\n")
      .map((x) => x.trim())
      .filter(Boolean),
  ),
];
const SEL =
  "main button:visible, main [role=tab]:visible, main [role=switch]:visible, main [role=checkbox]:visible, main [role=combobox]:visible, main a:visible, main summary:visible, main tbody tr:visible";
const DLG =
  "[role=dialog]:visible, [role=alertdialog]:visible, [data-slot=sheet-content]:visible, [data-slot=popover-content]:visible, [role=menu]:visible, [role=listbox]:visible, [data-sonner-toast]";
async function goSection(p, sec, sub) {
  await p.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  if (sec) {
    await p
      .getByRole("tab", { name: sec, exact: true })
      .or(
        p.locator("main button, main a", {
          hasText: new RegExp("^" + sec + "$"),
        }),
      )
      .first()
      .click();
    await p.waitForTimeout(500);
  }
  if (sub)
    for (const s of sub) {
      await p
        .locator("main button:visible, main a:visible, main tbody tr:visible", {
          hasText: new RegExp(
            "^" + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$",
          ),
        })
        .first()
        .click({ timeout: 4000 })
        .catch(() => {});
      await p.waitForTimeout(500);
    }
}
async function controls(p) {
  return p
    .locator(SEL)
    .evaluateAll((es) =>
      es.map((e, i) => ({
        i,
        txt: (
          e.innerText ||
          e.getAttribute("aria-label") ||
          e.getAttribute("title") ||
          ""
        )
          .trim()
          .replace(/\s+/g, " ")
          .slice(0, 80),
        role: e.getAttribute("role") || e.tagName.toLowerCase(),
        disabled: e.disabled || e.getAttribute("aria-disabled") === "true",
      })),
    );
}
async function explore(p, name, sec, sub, max) {
  await goSection(p, sec, sub);
  const rec = {
    name,
    url: p.url().replace(BASE, ""),
    text: lines(await p.locator("main").innerText()),
    inputs: await p
      .locator("main input:visible, main select:visible, main textarea:visible")
      .evaluateAll((es) =>
        es.map((e) => {
          const l = e.id && document.querySelector(`label[for="${e.id}"]`);
          return `${e.type || e.tagName}:${(l && l.innerText.trim()) || e.placeholder || e.getAttribute("aria-label") || e.name || ""}`;
        }),
      ),
    clicks: [],
  };
  const ctl = await controls(p);
  rec.controls = ctl.map(
    (c) => `${c.role}:${c.txt}${c.disabled ? "(disabled)" : ""}`,
  );
  const base = new Set(rec.text);
  const seen = new Set();
  let n = 0;
  for (const c of ctl) {
    if (SECTIONS.includes(c.txt) && c.role === "tab") continue;
    const key = c.role + "|" + c.txt;
    if (seen.has(key)) continue;
    seen.add(key);
    if (c.disabled) {
      rec.clicks.push({ label: key, effect: "DISABLED" });
      continue;
    }
    if (n++ >= max) {
      rec.truncated = true;
      break;
    }
    try {
      await goSection(p, sec, sub);
      const all = await controls(p);
      const t = all.find((x) => x.role + "|" + x.txt === key);
      if (!t) {
        rec.clicks.push({ label: key, effect: "NOT FOUND" });
        continue;
      }
      await p.locator(SEL).nth(t.i).click({ timeout: 4000 });
      await p
        .waitForLoadState("networkidle", { timeout: 4000 })
        .catch(() => {});
      await p.waitForTimeout(500);
      const pop = (
        await p
          .locator(DLG)
          .allInnerTexts()
          .catch(() => [])
      ).join("\n");
      const dctl = await p
        .locator(
          "[role=dialog]:visible button:visible, [role=dialog]:visible input:visible, [role=dialog]:visible textarea:visible, [role=dialog]:visible [role=combobox]:visible, [role=dialog]:visible [role=switch]:visible, [data-slot=sheet-content]:visible button:visible, [data-slot=sheet-content]:visible input:visible",
        )
        .evaluateAll((es) => [
          ...new Set(
            es.map(
              (e) =>
                `${e.getAttribute("role") || e.tagName.toLowerCase()}${e.type ? "/" + e.type : ""}:${(e.innerText || e.placeholder || e.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 70)}`,
            ),
          ),
        ])
        .catch(() => []);
      const now = lines(await p.locator("main").innerText());
      const added = now.filter((x) => !base.has(x));
      rec.clicks.push({
        label: key,
        url:
          p.url().replace(BASE, "") !== rec.url
            ? p.url().replace(BASE, "")
            : undefined,
        popup: pop ? lines(pop).join(" ¦ ").slice(0, 1800) : undefined,
        dialogControls: dctl.length ? dctl : undefined,
        added: added.length ? added.join(" ¦ ").slice(0, 1200) : undefined,
      });
    } catch (e) {
      rec.clicks.push({
        label: key,
        effect: "ERR " + e.message.split("\n")[0].slice(0, 100),
      });
    }
  }
  return rec;
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const out = [];
  const jobs = [
    ["Conditions", "Conditions", [], 40],
    ["Conditions → UTI editor", "Conditions", ["UTI"], 60],
    ["Questionnaires", "Questionnaires", [], 30],
    [
      "Questionnaires → Women's Health",
      "Questionnaires",
      ["Open Women's Health"],
      40,
    ],
    [
      "Questionnaires → UTI editor",
      "Questionnaires",
      ["Open Women's Health", "UTI"],
      80,
    ],
    ["Eligibility", "Eligibility", [], 50],
    ["Review hours", "Review hours", [], 30],
    ["Content libraries", "Content libraries", [], 50],
    ["Medication library", "Medication library", [], 45],
    ["Restrictions", "Restrictions", [], 40],
    ["Team & access", "Team & access", [], 30],
    ["Team → Add user", "Team & access", ["Add user"], 30],
    ["Audit log", "Audit log", [], 45],
  ];
  for (const [name, sec, sub, max] of jobs) {
    const r = await explore(p, name, sec, sub, max);
    out.push(r);
    console.log(
      `\n# ${name} ${r.url}\nTEXT: ${r.text.join(" ¦ ").slice(0, 1800)}\nINPUTS: ${r.inputs.join(" | ")}\nCTL: ${r.controls.join(" | ").slice(0, 1500)}`,
    );
    for (const c of r.clicks)
      console.log(
        `  • ${c.label} ⇒ ${c.effect || [c.url ? "URL " + c.url : "", c.popup ? "POPUP " + c.popup.slice(0, 700) : "", c.dialogControls ? "DCTL " + c.dialogControls.join(" | ").slice(0, 500) : "", c.added ? "ADDED " + c.added.slice(0, 500) : ""].filter(Boolean).join(" || ") || "(no change)"}`,
      );
    fs.writeFileSync(OUT + "/admin-explore.json", JSON.stringify(out, null, 1));
  }
  // physician profile
  await p.goto(`${BASE}/physician/profile`, { waitUntil: "networkidle" });
  const prof = {
    name: "Physician profile",
    text: lines(await p.locator("main").innerText()),
    clicks: [],
  };
  for (const lab of [
    "Public page",
    "Upload photo",
    "Upload signature",
    "Add licence",
    "Save changes",
    "Cancel",
  ]) {
    await p.goto(`${BASE}/physician/profile`, { waitUntil: "networkidle" });
    const before = lines(await p.locator("body").innerText());
    await p
      .locator("main button:visible, main a:visible", {
        hasText: new RegExp("^" + lab + "$"),
      })
      .first()
      .click({ timeout: 3000 })
      .catch(() => {});
    await p.waitForTimeout(600);
    const pop = (
      await p
        .locator(DLG)
        .allInnerTexts()
        .catch(() => [])
    ).join("\n");
    const now = lines(await p.locator("body").innerText());
    prof.clicks.push({
      label: lab,
      url: p.url().replace(BASE, ""),
      popup: lines(pop).join(" ¦ ").slice(0, 1200),
      added: now
        .filter((x) => !new Set(before).has(x))
        .join(" ¦ ")
        .slice(0, 800),
    });
    console.log(
      `  • profile ${lab} ⇒ ${p.url().replace(BASE, "")} ${pop ? "POPUP " + lines(pop).join(" ¦ ").slice(0, 500) : ""} ${prof.clicks.at(-1).added ? "ADDED " + prof.clicks.at(-1).added.slice(0, 400) : ""}`,
    );
  }
  // licence row actions + public toggle
  await p.goto(`${BASE}/physician/profile`, { waitUntil: "networkidle" });
  await p
    .locator("main tbody tr")
    .first()
    .locator("button")
    .last()
    .click({ timeout: 3000 })
    .catch(() => {});
  await p.waitForTimeout(400);
  console.log(
    "  • profile licence row menu ⇒ " +
      (
        await p
          .locator(DLG)
          .allInnerTexts()
          .catch(() => [])
      )
        .join(" ¦ ")
        .slice(0, 400),
  );
  out.push(prof);
  fs.writeFileSync(OUT + "/admin-explore.json", JSON.stringify(out, null, 1));
  await b.close();
})();
