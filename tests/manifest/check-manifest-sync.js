#!/usr/bin/env node
/**
 * Read-only consistency check for the agent system — run from repo root:
 *   node tests/manifest/check-manifest-sync.js
 *
 * Verifies that agent-manifest.yaml, skill-manifest.yaml, agent YAMLs, knowledge
 * files, and the .claude command/skill wrappers agree, and that every _sdet/ path
 * referenced by a wrapper exists. Exits 1 on any FAIL. Never writes files.
 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const rel = (p) => path.join(ROOT, p);
const exists = (p) => fs.existsSync(rel(p));
const read = (p) => fs.readFileSync(rel(p), 'utf8');

let PASS = 0;
let FAIL = 0;
const fail = (msg) => {
  FAIL++;
  console.log(`FAIL ${msg}`);
};
const ok = (msg) => {
  PASS++;
  console.log(`ok   ${msg}`);
};

// --- agent-manifest.yaml -----------------------------------------------------
const agentManifest = read('_sdet/agents/agent-manifest.yaml');
const declaredTotal = Number((agentManifest.match(/total_agents:\s*(\d+)/) || [])[1]);
const entries = [];
for (const block of agentManifest.split(/\n\s*- id:\s*/).slice(1)) {
  const id = block.match(/^"?([\w-]+)"?/)[1];
  const file = (block.match(/\n\s*file:\s*"([^"]+)"/) || [])[1];
  const command = (block.match(/\n\s*command:\s*"([^"]+)"/) || [])[1];
  entries.push({ id, file, command });
}
const ids = new Set(entries.map((e) => e.id));

if (entries.length === declaredTotal)
  ok(`agent-manifest total_agents=${declaredTotal} matches entries`);
else fail(`agent-manifest total_agents=${declaredTotal} but ${entries.length} entries`);

for (const { id, file, command } of entries) {
  const missing = [];
  if (!file || !exists(file)) missing.push(`yaml ${file}`);
  if (command !== `/${id}`) missing.push(`command "${command}" != "/${id}"`);
  if (!exists(`_sdet/knowledge/${id}.md`)) missing.push('knowledge');
  if (!exists(`.claude/commands/${id}.md`)) missing.push('command wrapper');
  if (!exists(`.claude/skills/${id}/SKILL.md`)) missing.push('skill wrapper');
  if (missing.length) fail(`${id}: missing ${missing.join(', ')}`);
}
ok(`checked ${entries.length} manifest agents for yaml/knowledge/command/skill`);

// --- orphans (files with no manifest entry) ----------------------------------
const yamlIds = fs
  .readdirSync(rel('_sdet/agents'))
  .filter((f) => f.endsWith('.yaml') && f !== 'agent-manifest.yaml')
  .map((f) => f.replace(/\.yaml$/, ''));
for (const y of yamlIds)
  if (!ids.has(y)) fail(`orphan agent yaml (not in agent-manifest): _sdet/agents/${y}.yaml`);

// --- skill-manifest.yaml -----------------------------------------------------
const skillManifest = read('_sdet/skills/skill-manifest.yaml');
const skillAgents = [...skillManifest.matchAll(/\n\s*agent:\s*"([\w-]+)"/g)].map((m) => m[1]);
for (const a of skillAgents)
  if (!ids.has(a)) fail(`skill-manifest agent "${a}" not in agent-manifest`);
for (const id of ids)
  if (!skillAgents.includes(id)) fail(`agent "${id}" missing from skill-manifest`);
ok(`skill-manifest cross-checked (${skillAgents.length} entries)`);

// --- every _sdet/ path referenced by a wrapper exists ------------------------
const wrappers = [
  ...fs.readdirSync(rel('.claude/commands')).map((f) => `.claude/commands/${f}`),
  ...fs
    .readdirSync(rel('.claude/skills'))
    .map((d) => `.claude/skills/${d}/SKILL.md`)
    .filter(exists),
];
const missingRefs = new Map(); // path -> count
for (const w of wrappers) {
  for (const m of read(w).matchAll(/_sdet\/[\w./-]+[\w/]/g)) {
    const p = m[0].replace(/\.$/, '');
    if (/[<{]/.test(p) || exists(p)) continue;
    missingRefs.set(p, (missingRefs.get(p) || 0) + 1);
  }
}
for (const [p, n] of missingRefs) fail(`referenced path does not exist: ${p} (${n} wrapper refs)`);
ok(`checked _sdet/ path references in ${wrappers.length} wrappers`);

console.log('----');
console.log(`PASS=${PASS} FAIL=${FAIL}`);
process.exit(FAIL ? 1 : 0);
