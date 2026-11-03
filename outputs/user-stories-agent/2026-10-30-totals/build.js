// Clears FE and BE on Removed rows so the sheet totals stop counting them. Original values stay in before.json.
const fs = require('fs'), path = require('path');
const b = JSON.parse(fs.readFileSync(path.join(__dirname, 'before.json')));
const ops = [];
for (const t of b.tabs.filter((x) => /Portal/.test(x.name))) for (const r of t.rows) {
  const v = r.values || {};
  if (v.storyId && v.status === 'Removed' && (v.frontend !== '' || v.backend !== '')) ops.push({ op: 'modify', tab: t.name, match: { row: r.row }, expect: { capability: v.capability, userStory: v.userStory }, set: { frontend: '', backend: '' } });
}
let n = 0; for (let i = 0; i < ops.length; i += 10) fs.writeFileSync(path.join(__dirname, `batch-${String(++n).padStart(2, '0')}.json`), JSON.stringify({ changes: ops.slice(i, i + 10) }, null, 1));
console.log('ops', ops.length, 'batches', n);
