// Consolidate open questions from both portals' scenario runs and the 2026-11-06 screen check.
const fs = require('fs');
const rows = [];
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
const parse = (file, portal) => {
  const seen = new Set();
  fs.readFileSync(file, 'utf8').split('\n').forEach((l) => {
    const m = l.match(/^\|\s*\**(OQ-[sw]\d-\d+)\**\s*\|(.*)$/);
    if (!m || seen.has(m[1])) return;
    seen.add(m[1]);
    const c = m[2].split('|').map(clean);
    if (c[c.length - 1] === '') c.pop();
    rows.push({ id: m[1], portal, ac: c[0] || '', q: c[1] || '', blocks: c[2] || '', src: 'scenario run' });
  });
};
parse('patient-portal/test-scenarios-patient-portal.md', 'Patient');
['w1', 'w2', 'w3', 'w4', 'w5', 'w6'].forEach((w) => parse(`provider-portal/sections/${w}.md`, 'Provider'));
const W = { PA: 'Patient', PB: 'Patient', PC: 'Patient', PD: 'Patient', VA: 'Provider', VB: 'Provider' };
for (const w in W) {
  const j = JSON.parse(fs.readFileSync(`screen-check-2026-11-06/deltas/${w}.json`, 'utf8'));
  (j.oq || []).forEach((o) => rows.push({ id: o.id, portal: W[w], ac: clean(o.ac), q: clean(o.question), blocks: clean(o.route), src: 'screen check' }));
}
const THEMES = [
  ['Design vs AC conflict', /\bdesign\b|not yet in design|prototype|screen shows/i],
  ['Roles & permissions', /permission|\brole|\bstaff\b|super admin|\bA9\b|who (may|can)|access to/i],
  ['Pricing, payments & refunds', /price|\$\d|\bfee\b|charge|refund|\bcard\b|payment|stripe|receipt/i],
  ['Clinical rules & CIF', /\bCIF\b|red flag|yellow flag|\bflag|clinical|medication|allerg|dose|\blab|refill|contraindic|pregnan|triage|emergency|911|988/i],
  ['Limits, timings & thresholds', /limit|how many|maximum|minimum|\bdays?\b|\bhours?\b|minutes|threshold|timeout|expir|window|length|radius|retention|years|time zone|boundary/i],
  ['Messages, wording & notifications', /\btext\b|wording|message|copy|label|email|\bsms\b|notification|template/i],
  ['Accessibility & non-functional', /accessib|wcag|screen reader|browser|device|performance|encrypt|mobile|viewport/i],
];
rows.forEach((r) => {
  const t = `${r.q} ${r.blocks}`;
  r.theme = r.src === 'screen check' && /design|shows|conflict|screen/i.test(t) ? 'Design vs AC conflict' : (THEMES.slice(1).find(([, re]) => re.test(t)) || ['Other'])[0];
});
const by = (k, list = rows) => list.reduce((a, r) => ((a[r[k]] = (a[r[k]] || 0) + 1), a), {});
const esc = (s) => String(s).replace(/\|/g, '/');
const order = [...THEMES.map((t) => t[0]), 'Other'];
let md = `# Open Questions — Patient & Provider Portal test scenarios (2026-11-06)\n\n`;
md += `Total **${rows.length}**: Patient ${by('portal').Patient} · Provider ${by('portal').Provider}.\n`;
md += `Sources: the scenario runs (OQ-s1…s6 Patient, OQ-w1…w6 Provider) and the 2026-11-06 screen check against the live design (OQ-PA/PB/PC/PD Patient, OQ-VA/VB Provider).\n`;
md += `Some questions repeat across portals or sections (e.g. refill price, Staff permissions, review hours). They are kept separate so each one keeps the scenarios it blocks.\n\n`;
md += `| Theme | Patient | Provider | Total |\n|---|---|---|---|\n`;
for (const th of order) {
  const l = rows.filter((r) => r.theme === th);
  if (l.length) md += `| ${th} | ${l.filter((r) => r.portal === 'Patient').length} | ${l.filter((r) => r.portal === 'Provider').length} | ${l.length} |\n`;
}
for (const p of ['Patient', 'Provider']) {
  md += `\n## ${p} Portal\n`;
  for (const th of order) {
    const rs = rows.filter((r) => r.portal === p && r.theme === th);
    if (!rs.length) continue;
    md += `\n### ${th} (${rs.length})\n\n| # | OQ | AC | Question | Affects / route |\n|---|---|---|---|---|\n`;
    md += rs.map((r, i) => `| ${i + 1} | ${r.id} | ${esc(r.ac)} | ${esc(r.q)} | ${esc(r.blocks)} |`).join('\n') + '\n';
  }
}
fs.writeFileSync('open-questions-2026-11-06.md', md);
fs.writeFileSync('open-questions-2026-11-06.json', JSON.stringify(rows, null, 1));
console.log('total', rows.length, JSON.stringify(by('portal')));
for (const th of order) { const l = rows.filter((r) => r.theme === th); if (l.length) console.log(th.padEnd(36), l.length); }
