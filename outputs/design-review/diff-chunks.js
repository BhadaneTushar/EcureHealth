const fs = require('fs');
const pairs = [['v2/bundle2/3l-wlee1y7yxa.js', 'bundle3/2_pkf4l55_4ag.js', 'case review'], ['v2/bundle2/3zsld_05_n_7v.js', 'bundle3/3xl29o7q5vbua.js', 'intake']];
const re = /"((?:[^"\\]|\\.){3,500})"|`((?:[^`\\]|\\.){3,500})`/g;
const strs = f => new Set([...fs.readFileSync(f, 'utf8').matchAll(re)].map(m => m[1] || m[2]).filter(s => /[A-Za-z]{3}/.test(s) && !/\.i\(|=>|function/.test(s)));
for (const [a, b, n] of pairs) {
  const A = strs(a), B = strs(b);
  const add = [...B].filter(x => !A.has(x)), rem = [...A].filter(x => !B.has(x));
  console.log('## ' + n, fs.statSync(a).size, fs.statSync(b).size, 'added', add.length, 'removed', rem.length);
  console.log('+ ' + add.slice(0, 40).map(s => s.slice(0, 140)).join('\n+ '));
  console.log('- ' + rem.slice(0, 40).map(s => s.slice(0, 140)).join('\n- '));
}
