#!/usr/bin/env node
/**
 * Read-only regression check for api-analysis-agent (Inspector) — run from repo root:
 *   node tests/api-analysis/check-api-analysis-agent.js
 *
 * Verifies that the modes, sub-modes, removal of the /swagger-agent alias, output paths, governance
 * wiring, checklist dimensions, evidence vocabulary and boundary rules are still present
 * in the agent YAML, knowledge files and wrappers. Exits 1 on any FAIL. Never writes files.
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const rel = (p) => path.join(ROOT, p);
const exists = (p) => fs.existsSync(rel(p));
const read = (p) => fs.readFileSync(rel(p), 'utf8');

let PASS = 0;
let FAIL = 0;
const check = (cond, msg) => {
  if (cond) {
    PASS++;
    console.log(`ok   ${msg}`);
  } else {
    FAIL++;
    console.log(`FAIL ${msg}`);
  }
};

const YAML = '_sdet/agents/api-analysis-agent.yaml';
const KNOW = '_sdet/knowledge/api-analysis-agent.md';
const SPEC = '_sdet/knowledge/api-analysis-agent/spec-lint.md';
const ALIAS = '.claude/commands/swagger-agent.md';

for (const f of [
  YAML,
  KNOW,
  SPEC,
  '.claude/commands/api-analysis-agent.md',
  '.claude/skills/api-analysis-agent/SKILL.md',
]) {
  check(exists(f), `file exists: ${f}`);
}
const yaml = read(YAML);
const know = read(KNOW);
const spec = read(SPEC);

// --- modes & sub-modes --------------------------------------------------------
for (const m of ['SW', 'PM', 'SC', 'MA', 'GA', 'SPEC']) {
  check(new RegExp(`trigger: "${m} or fuzzy match`).test(yaml), `menu mode [${m}] present`);
}
for (const s of ['LT', 'MX', 'DC', 'DR', 'FA']) {
  check(spec.includes(`- [${s}]`), `[SPEC] sub-mode [${s}] present`);
}

// --- no alias: [SPEC] runs only via /api-analysis-agent ------------------------
const skillManifest = read('_sdet/skills/skill-manifest.yaml');
check(
  !/command: "\/swagger-agent"/.test(skillManifest),
  '/swagger-agent alias removed from skill-manifest'
);
check(!exists(ALIAS), '/swagger-agent alias wrapper removed');

// --- workflow steps in order -----------------------------------------------------
const steps = [...yaml.matchAll(/^ {4}(step_\d+)_\w+:/gm)].map((m) => m[1]);
check(
  steps.join(',') === 'step_1,step_2,step_3,step_4,step_5,step_6,step_7',
  `steps 1-7 in order (found ${steps.join(',')})`
);
check(spec.includes('Steps 2–7'), 'spec-lint.md replaces inventory Steps 2–7');

// --- outputs & governance --------------------------------------------------------
check(
  yaml.includes('api-inventory-and-testability-report.md'),
  'inventory report filename retained'
);
check(spec.includes('spec-lint-report.md'), 'spec-lint report filename retained');
const writesTo = (yaml.match(/writes_to:\s*\n((?:\s+- ".*"\n?)+)/) || [])[1] || '';
const yamlWrites = [...writesTo.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const gov = JSON.parse(read('_sdet/config/governance.json'));
const govWrites = ((gov.agents || {})['api-analysis-agent'] || {}).writes_to || [];
check(
  JSON.stringify(yamlWrites) === JSON.stringify(govWrites),
  `writes_to matches governance.json (${yamlWrites.join(', ')})`
);
check(
  yamlWrites.every((p) => p.startsWith('outputs/')),
  'writes_to stays inside outputs/ (read-only toward source/specs/tests)'
);
for (const g of ['GOVERNANCE ACTIVATION', 'GOVERNANCE GATE', 'GOVERNANCE CLOSE']) {
  check(yaml.includes(g), `critical action ${g} present`);
}
check(
  /loads_on_demand:[\s\S]*?_sdet\/knowledge\/api-analysis-agent\/spec-lint\.md/.test(yaml),
  'spec-lint.md registered in loads_on_demand'
);

// --- content rules --------------------------------------------------------------
for (const d of [
  '**Auth**',
  '**Pagination**',
  '**Error Codes**',
  '**Idempotency**',
  '**Versioning**',
  '**Rate Limits**',
]) {
  check(know.includes(d), `checklist dimension ${d} present`);
}
for (const s of [
  'verified',
  'unverified',
  'undocumented',
  'not-found',
  'not-inspected',
  'conflicting',
  'n/a',
]) {
  check(know.includes(`| \`${s}\` |`), `evidence status \`${s}\` defined`);
}
for (const id of ['SRC-NN', 'EP-NNN', 'CM-NNN', 'TG-NNN']) {
  check(yaml.includes(id) && know.includes(id), `stable ID ${id} defined in YAML and knowledge`);
}
check(
  know.includes('Reconciliation check') && spec.includes('Reconciliation: PASS'),
  'metrics reconciliation defined for inventory and [SPEC]'
);
check(
  spec.includes('SW-<RESOURCE>-<NNN>') && /Descriptions only/.test(spec),
  '[DC] keeps SW-<RESOURCE>-<NNN> IDs and descriptions-only rule'
);
check(/Never run another agent/.test(yaml), 'never auto-runs the next agent');
check(
  /NO UNAUTHORIZED LIVE CALLS/.test(yaml) && /REDACT SECRETS/.test(yaml),
  'live-call and redaction rules present'
);
check(!/less than either/.test(yaml), 'garbled evidence-hierarchy wording removed');
check(
  !/source of truth/i.test(yaml) && !/is the source of truth|sole source of truth/i.test(spec),
  'no "spec is the source of truth" wording left (spec = reference contract)'
);
check(
  !spec.includes('_sdet/knowledge/swagger-agent.md`)') &&
    !exists('_sdet/knowledge/swagger-agent.md'),
  'no stale pointer to the removed swagger-agent knowledge file'
);

console.log('----');
console.log(`PASS=${PASS} FAIL=${FAIL}`);
process.exit(FAIL ? 1 : 0);
