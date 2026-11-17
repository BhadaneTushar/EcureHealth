// node build-changes.js <AC md> <tab> <out changes.json> — sheet cell text per story from the "### C." block.
const fs = require('fs');
const [md, tab, out] = process.argv.slice(2);
const changes = [{ op: 'addColumn', tab, key: 'acceptanceCriteria', header: 'Acceptance Criteria' }];
for (const part of fs.readFileSync(md, 'utf8').split(/^## Story: /m).slice(1)) {
  const storyId = part.split(' ')[0];
  const c = part.match(/### C\. Acceptance Criteria\n([\s\S]*?)\n### G\./);
  if (!c) continue; // Covered stories have no AC block
  const text = c[1].trim().replace(/^#### /gm, '').replace(/\n{3,}/g, '\n\n');
  changes.push({ op: 'modify', tab, match: { storyId }, set: { acceptanceCriteria: text } });
}
fs.writeFileSync(out, JSON.stringify({ changes }, null, 2));
console.log(`${changes.length - 1} cells + addColumn -> ${out}`);
