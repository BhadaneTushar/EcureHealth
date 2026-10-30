#!/usr/bin/env node
/**
 * Runs every agent-system test suite under tests/ and prints one line per suite — run from repo root:
 *   node tests/run-all.js            all suites
 *   node tests/run-all.js retest     only suites whose path contains "retest"
 * Suites: tests/<area>/test-*.js, check-*.js (node) and test-*.sh (bash). Helpers (fake-*.js,
 * wire-governance.js) are not suites. Exit 1 if any suite fails, or if a filter matches nothing.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const DIR = path.join(process.cwd(), 'tests');
const filter = process.argv[2] || '';

function suites(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...suites(p));
    else if (/^(test-.*|check-.*)\.(js|sh)$/.test(e.name)) out.push(p);
  }
  return out.sort();
}

const list = suites(DIR).filter((p) => p.includes(filter));
if (!list.length) {
  console.log(`No suite matches "${filter}".`);
  process.exit(1);
}
let failed = 0;
for (const file of list) {
  const rel = path.relative(process.cwd(), file).replace(/\\/g, '/');
  const t0 = Date.now();
  const r = file.endsWith('.sh')
    ? spawnSync('bash', [rel], { encoding: 'utf8', timeout: 300000 })
    : spawnSync(process.execPath, [rel], { encoding: 'utf8', timeout: 300000 });
  const out = (r.stdout || '') + (r.stderr || '');
  const fails = out.split('\n').filter((l) => /^FAIL\b/.test(l));
  const ok = r.status === 0;
  if (!ok) failed++;
  const tally = (out.match(/(PASS=\d+ FAIL=\d+|\d+ passed, \d+ failed[^\n]*)/g) || []).pop() || '';
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${rel}  ${tally}  (${((Date.now() - t0) / 1000).toFixed(1)}s)`
  );
  if (!ok) {
    for (const l of fails) console.log('      ' + l);
    if (!fails.length)
      console.log(
        '      ' + (out.trim().split('\n').slice(-3).join('\n      ') || `exit ${r.status}`)
      );
  }
}
console.log('----');
console.log(`${list.length - failed}/${list.length} suites passed`);
process.exit(failed ? 1 : 0);
