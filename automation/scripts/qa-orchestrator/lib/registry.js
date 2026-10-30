'use strict';
// registry.js — discovers agents from the real registries (never a hardcoded list):
//   _sdet/agents/agent-manifest.yaml  → ids, persona names, files, commands
//   _sdet/skills/skill-manifest.yaml  → alias commands (command → destination agent)
//   _sdet/config/governance.json      → writes_to per agent
//   _sdet/config/governance.yaml      → decision_gate.requires (hard prerequisites)
const fs = require('fs');
const path = require('path');

function readIf(root, rel) {
  const p = path.join(root, rel);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

function field(block, key) {
  const m = block.match(new RegExp('\\n\\s*' + key + ':\\s*"([^"]*)"'));
  return m ? m[1] : undefined;
}

function parseAgentManifest(text) {
  const agents = [];
  for (const block of ('\n' + text).split(/\n\s*- id:\s*/).slice(1)) {
    const id = (block.match(/^"?([\w-]+)"?/) || [])[1];
    if (!id) continue;
    agents.push({
      id,
      name: field(block, 'name'),
      title: field(block, 'title'),
      file: field(block, 'file'),
      command: field(block, 'command'),
      type: field(block, 'type'),
      status: field(block, 'status') || 'core',
      description: field(block, 'description'),
      model_tier: field(block, 'model_tier') || 'sonnet',
    });
  }
  return agents;
}

function parseSkillManifest(text) {
  const skills = [];
  for (const block of ('\n' + text).split(/\n\s*- command:\s*/).slice(1)) {
    const command = (block.match(/^"([^"]+)"/) || [])[1];
    const agent = field(block, 'agent');
    if (command && agent) skills.push({ command, agent, description: field(block, 'description') });
  }
  return skills;
}

function parseGovernanceRequires(text) {
  const out = {};
  const m = text.match(/\n\s*requires:\s*\n([\s\S]*?)(?:\n\s*#[^\n]*\n)?\n\s{2}\w/);
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const lm = line.match(/^\s+([\w-]+):\s*\[(.*)\]/);
    if (lm) out[lm[1]] = [...lm[2].matchAll(/'([^']+)'|"([^"]+)"/g)].map((x) => x[1] || x[2]);
  }
  return out;
}

function menuModes(root, yamlFile) {
  const text = readIf(root, yamlFile);
  const menu = text.split(/\n  menu:\s*\n/)[1] || '';
  return [...menu.matchAll(/description:\s*["']\[([A-Z]+)\]\s*([^"']*)/g)].map((m) => ({
    mode: m[1],
    label: m[2].trim(),
  }));
}

function load(root) {
  const agents = parseAgentManifest(readIf(root, '_sdet/agents/agent-manifest.yaml'));
  const skills = parseSkillManifest(readIf(root, '_sdet/skills/skill-manifest.yaml'));
  let gov = {};
  try {
    gov = JSON.parse(readIf(root, '_sdet/config/governance.json') || '{}');
  } catch (_) {
    gov = {};
  }
  const requires = parseGovernanceRequires(readIf(root, '_sdet/config/governance.yaml'));
  const byId = new Map(agents.map((a) => [a.id, a]));
  const aliases = skills.filter((s) => s.command !== '/' + s.agent && byId.has(s.agent));

  function describe(agent, command) {
    const cmd = command || agent.command || '/' + agent.id;
    const wrapper = '.claude/skills/' + cmd.replace(/^\//, '') + '/SKILL.md';
    return {
      id: agent.id,
      name: agent.name,
      title: agent.title,
      description: agent.description,
      type: agent.type,
      status: agent.status,
      model_tier: agent.model_tier,
      yaml: agent.file,
      yaml_exists: !!agent.file && fs.existsSync(path.join(root, agent.file)),
      command: cmd,
      wrapper,
      wrapper_exists: fs.existsSync(path.join(root, wrapper)),
      writes_to: ((gov.agents || {})[agent.id] || {}).writes_to || [],
      governance_requires: requires[agent.id] || [],
      aliases: aliases.filter((s) => s.agent === agent.id).map((s) => s.command),
    };
  }

  // Resolve an id, alias command, or persona name to a described agent; null if unknown.
  function resolve(ref) {
    if (!ref) return null;
    // basename: Git Bash on Windows rewrites "/alias-agent" into "C:/.../Git/alias-agent".
    const key = path.basename(String(ref).trim().replace(/\\/g, '/'));
    if (byId.has(key)) return describe(byId.get(key));
    const alias = aliases.find((s) => s.command === '/' + key);
    if (alias)
      return { ...describe(byId.get(alias.agent), alias.command), via_alias: alias.command };
    const byName = agents.find((a) => (a.name || '').toLowerCase() === key.toLowerCase());
    return byName ? describe(byName) : null;
  }

  return {
    agents,
    aliases,
    resolve,
    list: () => agents.map((a) => describe(a)),
    modes: (agent) => menuModes(root, agent.yaml),
  };
}

module.exports = { load, parseAgentManifest, parseSkillManifest, parseGovernanceRequires };
