const fs = require('fs');
const [, , file, needle, before = '900', after = '900'] = process.argv;
const t = fs.readFileSync(file, 'utf8');
let i = -1, n = 0;
while ((i = t.indexOf(needle, i + 1)) !== -1 && n < 4) {
  console.log('--- @' + i + '\n' + t.slice(Math.max(0, i - +before), i + +after).replace(/\(0,[a-zA-Z.]+\)\(/g, '(').replace(/className:"[^"]*"/g, ''));
  n++;
}
if (!n) console.log('not found: ' + needle);
