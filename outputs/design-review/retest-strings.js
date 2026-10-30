// Presence checks in the current bundle for strings tied to headline findings, plus readable string changes.
const fs = require('fs');
const all = fs.readdirSync('bundle3').filter(f => f.endsWith('.js')).map(f => fs.readFileSync('bundle3/' + f, 'utf8')).join('\n');
const checks = {
  'SPEC-020 pregnancy status in ack': /medical history, pregnancy status, state eligibility/,
  'GOV-031 Rules cannot assess': /Rules cannot assess/,
  'GOV-015 Change my answer': /Change my answer/,
  'GOV-016 Pay for your visit': /Pay for your visit/,
  'REJ-001 rejection library uti-only': /c=\{uti:\[/,
  'REJ-007 opener fallback': /message:[A-Za-z]+\?\.message\?\?/,
  'PRP-033 charge after pharmacy': /charged only after the pharmacy confirms/,
  'PRI-027 backdating 3 days': /up to 3 days before today/,
  'PRP-027 Ledger': /Ledger/,
  'PRP-027 Analytics': /Analytics/,
  'BA-040 card entry provider': /Add card/,
  'MSG-001 heavy rectal bleeding': /[Hh]eavy rectal bleeding/,
  'MSG-001 tarry': /tarry/,
  'MSG-006 U-7 thank you': /U-7/,
  'skeleton note': /This prototype runs the standard question set/,
  'Privacy page route': /"\/privacy"/,
  'Terms page route': /"\/terms"/,
  'What brings you in today': /What brings you in today/,
  'Where Care Meets Clarity': /Where Care Meets Clarity/,
  'SMS consent in intake': /consent to receive SMS/i,
};
for (const [k, re] of Object.entries(checks)) console.log((re.test(all) ? 'PRESENT ' : 'ABSENT  ') + k);
for (const f of ['added', 'removed']) {
  const L = fs.readFileSync('v3-strings-' + f + '.txt', 'utf8').split('\n')
    .filter(s => /^[A-Z][a-z]/.test(s) && !/[=>{}\[\]\\]|function|\(0,|\.i\(/.test(s) && s.includes(' '));
  console.log('## ' + f + ' ' + L.length);
  console.log([...new Set(L)].map(s => s.slice(0, 180)).slice(0, 70).join('\n'));
}
