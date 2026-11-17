const fs = require('fs'); const S = process.argv[2];
const e = JSON.parse(fs.readFileSync(S + '/explore.json')); const out = [];
let pages = 0, ctrls = 0, clicks = 0, links = 0;
for (const [u, r] of Object.entries(e)) {
  pages++; ctrls += (r.controls || []).length; clicks += r.clicks.length; links += (r.links || []).length;
  out.push(`\n# ${u}  →  ${r.final}${r.truncated ? '  (TRUNCATED)' : ''}${r.error ? '  ERROR ' + r.error : ''}`);
  out.push(`TEXT: ${r.text.join(' ¦ ').slice(0, 2500)}`);
  if (r.inputs && r.inputs.length) out.push(`INPUTS: ${r.inputs.join(' | ')}`);
  out.push(`LINKS: ${(r.links || []).filter(l => !/^#|^\/design-system/.test(l)).join(' | ').slice(0, 1500)}`);
  for (const c of r.clicks) {
    const eff = c.effect ? c.effect : [c.url ? 'URL ' + c.url : '', c.popup ? 'POPUP ' + c.popup.slice(0, 600) : '', c.added ? 'ADDED ' + c.added.slice(0, 500) : ''].filter(Boolean).join(' || ') || '(no visible change)';
    out.push(`  • ${c.label}  ⇒  ${eff}`);
  }
}
fs.writeFileSync(S + '/inventory.md', out.join('\n'));
console.log({ pages, ctrls, clicks, links, bytes: out.join('\n').length });
