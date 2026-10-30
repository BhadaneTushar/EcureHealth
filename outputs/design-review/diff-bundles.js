const fs = require('fs'), crypto = require('crypto');
const a = 'v2/bundle2', b = 'bundle3';
const h = f => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex');
const list = d => fs.readdirSync(d).filter(f => /\.(js|css)$/.test(f));
const A = list(a), B = list(b), sa = new Set(A), sb = new Set(B);
const same = B.filter(f => sa.has(f) && h(a + '/' + f) === h(b + '/' + f));
const chg = B.filter(f => sa.has(f) && h(a + '/' + f) !== h(b + '/' + f));
const nw = B.filter(f => !sa.has(f)), gone = A.filter(f => !sb.has(f));
console.log('same', same.length, 'changed', chg.length, 'new', nw.length, 'not-in-crawl', gone.length);
console.log('NEW', nw.map(f => f + ':' + fs.statSync(b + '/' + f).size).join(' '));
const re = /"((?:[^"\\]|\\.){12,400})"|`((?:[^`\\]|\\.){12,400})`/g;
const noise = /className|flex |px-|text-|rounded|bg-|hover:|data-\[|items-center/;
const strs = d => {
  const s = new Set();
  for (const f of fs.readdirSync(d).filter(f => f.endsWith('.js'))) {
    const t = fs.readFileSync(d + '/' + f, 'utf8');
    for (const m of t.matchAll(re)) { const v = m[1] || m[2]; if (/[a-z] [a-z]/.test(v) && !noise.test(v)) s.add(v); }
  }
  return s;
};
const S1 = strs(a), S2 = strs(b);
const add = [...S2].filter(x => !S1.has(x)), rem = [...S1].filter(x => !S2.has(x));
fs.writeFileSync('v3-strings-added.txt', add.join('\n'));
fs.writeFileSync('v3-strings-removed.txt', rem.join('\n'));
console.log('strings added', add.length, 'removed', rem.length);
