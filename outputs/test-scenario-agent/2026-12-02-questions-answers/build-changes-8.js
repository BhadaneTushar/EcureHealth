// Batch 8 (2026-12-07): scenario changes for the Sprint 2 stories whose AC changed after the question answers.
// Same build as batch 7; stories come from stories-8a/b/c.js.  node build-changes-8.js
const fs = require('fs');
let src = fs.readFileSync(__dirname + '/build-changes-7.js', 'utf8');
const swap = (from, to) => { if (!src.includes(from)) throw new Error('missing ' + from.slice(0, 60)); src = src.split(from).join(to); };
const a = src.indexOf("const stories = require('./stories-7.js')"), b = src.indexOf('// ---------------------------------------------------------------- build\n');
if (a < 0 || b < 0) throw new Error('markers');
src = src.slice(0, a) + `const only = process.argv[2];
const parts = only ? [only] : ['a', 'b', 'c'];
const stories = parts.flatMap((p) => require('./stories-8' + p + '.js')({ M, A, C, P, T, cell, rowsOf, COL }));
const input = parts.flatMap((p) => require('./input-8' + p + '.json'));
const problems = [];
for (const k of input) if (!stories.some((s) => s.key === k.key)) problems.push(k.key + ' has no entry');
for (const s of stories) if (stories.filter((x) => x.key === s.key).length !== 1) problems.push(s.key + ' listed twice');
for (const s of stories) for (const q of s.qs) if (!q.items.length) problems.push(s.key + ' "' + q.q + '" has no items');
if (problems.length) throw new Error('coverage: ' + problems.join('; '));
const fp = ''; const summaryOfInput = (k) => (input.find((x) => x.key === k) || {}).summary || '';
` + src.slice(b);
swap("'scenario-changes.batch7.json'", "(only ? 'scenario-changes.8' + only + '.json' : 'scenario-changes.batch8.json')");
swap("'scenario-preview-7.md'", "(only ? 'scenario-preview-8' + only + '.md' : 'scenario-preview-8.md')");
swap("fs.writeFileSync(path.join(__dirname, 'scenario-changes.json')", "if (!only) fs.writeFileSync(path.join(__dirname, 'scenario-changes.json')");
const h = src.indexOf("L.push('# Scenario changes"), h2 = src.indexOf('let covered = 0;');
src = src.slice(0, h) + "L.push('# Scenario changes from the Sprint 2 question answers, batch 8 preview (2026-12-07)', '');\n" + src.slice(h2);
swap('const summaryOf = (k) => {', 'const summaryOf = (k) => summaryOfInput(k).slice(0, 90); const unused = (k) => {');
new Function('require', '__dirname', 'process', 'console', src)(require, __dirname, process, console);
