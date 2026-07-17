#!/usr/bin/env node
'use strict';

/**
 * wire-governance.js
 *
 * Task 6 (v4.0, 74-agent roster) transform script.
 *
 * Part A — regenerates `_sdet/config/governance.json`, the hook-consumed
 *          boundary mirror, from the `writes_to:` list declared in every
 *          `_sdet/agents/*.yaml` file's `context:` section.
 *
 * Part B — wires the 3-line governance protocol pointer (ACTIVATION / GATE /
 *          CLOSE) into each agent's `critical_actions:` list, and appends a
 *          `governance:` block at the end of the file, so every agent knows
 *          where to find the governance config and its own memory file.
 *
 * Usage:
 *   node tests/governance/wire-governance.js
 *
 * Safety properties (see .superpowers/sdd/task-6-brief-v2.md):
 *   - Idempotent: a file that already contains "GOVERNANCE ACTIVATION" is
 *     left untouched and reported as `skipped`.
 *   - Never guesses: a file with no line exactly matching
 *     `/^  critical_actions:$/` is left untouched and reported as
 *     `NEEDS-MANUAL: <file>` — it must be fixed by hand.
 *   - Byte-preserving: files are edited by line splice only (read -> splice
 *     -> write). No trimming, no reformatting, no line-ending changes. Each
 *     file's own EOL style (LF or CRLF) and trailing-newline presence are
 *     detected and reused for the inserted lines.
 *   - `agent-manifest.yaml` is never read or written by the Part B loop and
 *     is not a source file for Part A either (it is not an agent).
 */

const fs = require('fs');
const path = require('path');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const AGENTS_DIR = path.join(REPO_ROOT, '_sdet', 'agents');
const GOVERNANCE_JSON_PATH = path.join(REPO_ROOT, '_sdet', 'config', 'governance.json');
const MANIFEST_FILE = 'agent-manifest.yaml';

const ACTIVATION_MARKER = 'GOVERNANCE ACTIVATION';
const CRITICAL_ACTIONS_RE = /^  critical_actions:$/;

// Agents that write screenshot/helper scripts under automation/scripts/ but
// may not (yet) declare it in their own writes_to: list. Preserved from the
// v3.3 post-processing rule.
const FORCE_SCRIPTS_ALLOWLIST = ['bug-report-agent', 'simple-bug-report-agent'];
const SCRIPTS_PATH = 'automation/scripts/';

function listAgentFiles() {
  return fs
    .readdirSync(AGENTS_DIR)
    .filter((f) => f.endsWith('.yaml') && f !== MANIFEST_FILE)
    .sort();
}

function agentIdFromFilename(filename) {
  return filename.replace(/\.yaml$/, '');
}

// ---------------------------------------------------------------------------
// Part A — governance.json regeneration
// ---------------------------------------------------------------------------

/**
 * Extract the writes_to: list from an agent YAML's context: section.
 * Line parser per the brief: after a line matching /^\s*writes_to:/, collect
 * subsequent /^\s*-\s*"(.+)"/ lines until a line that is neither a list item
 * nor blank. `writes_to: []` (inline empty array) -> [].
 */
function extractWritesTo(lines) {
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].replace(/\r$/, '');
    if (/^\s*writes_to:/.test(line)) {
      if (/^\s*writes_to:\s*\[\s*\]\s*$/.test(line)) {
        return [];
      }
      const result = [];
      for (let j = i + 1; j < lines.length; j++) {
        const candidate = lines[j].replace(/\r$/, '');
        const m = candidate.match(/^\s*-\s*"(.+)"\s*$/);
        if (m) {
          result.push(m[1]);
          continue;
        }
        if (candidate.trim() === '') {
          continue;
        }
        break;
      }
      return result;
    }
  }
  return [];
}

function buildGovernanceJson(agentFiles) {
  const existingRaw = fs.readFileSync(GOVERNANCE_JSON_PATH, 'utf8');
  const existing = JSON.parse(existingRaw);

  const agents = {};
  for (const filename of agentFiles) {
    const id = agentIdFromFilename(filename);
    const raw = fs.readFileSync(path.join(AGENTS_DIR, filename), 'utf8');
    const lines = raw.split(/\r\n|\n/);
    const writesTo = extractWritesTo(lines);
    agents[id] = { writes_to: writesTo };
  }

  // Post-processing rule: force automation/scripts/ for the bug-report agents.
  for (const id of FORCE_SCRIPTS_ALLOWLIST) {
    if (!agents[id]) continue;
    if (!agents[id].writes_to.includes(SCRIPTS_PATH)) {
      agents[id].writes_to = agents[id].writes_to.concat([SCRIPTS_PATH]);
    }
  }

  // Sort keys alphabetically.
  const sortedAgents = {};
  for (const id of Object.keys(agents).sort()) {
    sortedAgents[id] = agents[id];
  }

  const output = {
    _comment: existing._comment,
    caps: existing.caps,
    agents: sortedAgents,
  };

  return output;
}

function writeGovernanceJson(obj) {
  const json = JSON.stringify(obj, null, 2) + '\n';
  fs.writeFileSync(GOVERNANCE_JSON_PATH, json, 'utf8');
}

// ---------------------------------------------------------------------------
// Part B — per-agent YAML wiring
// ---------------------------------------------------------------------------

function activationLines(agentId) {
  return [
    `    - "GOVERNANCE ACTIVATION: On activation, write '${agentId}' to outputs/_system/flags/.active-agent, reset outputs/_system/flags/.tool-count-${agentId} to 0, read outputs/_system/memory/${agentId}.md and outputs/_system/memory/shared.md, apply matching lessons, and log run_start (protocol: _sdet/knowledge/shared.md 'Governance Protocol')"`,
    `    - "GOVERNANCE GATE: Before each major step, run the decision gate (memory / inputs / route) and append a 'decision' event to outputs/_system/logs/<YYYY-MM-DD>-${agentId}.jsonl"`,
    `    - 'GOVERNANCE CLOSE: On any resolved failure, append a Failure/Fix/Rule lesson to your memory file. At run end, log run_end, then delete outputs/_system/flags/.active-agent and .jira-approved if present'`,
  ];
}

function governanceBlockLines(agentId) {
  return [
    '',
    '  governance:',
    `    config: '_sdet/config/governance.yaml'`,
    `    memory: 'outputs/_system/memory/${agentId}.md'`,
  ];
}

/**
 * Wire a single agent YAML file. Returns { status: 'wired'|'skipped'|'needs-manual' }.
 * Never throws on structural mismatch — reports NEEDS-MANUAL instead.
 */
function wireAgentFile(filePath, agentId) {
  const raw = fs.readFileSync(filePath, 'utf8');

  if (raw.includes(ACTIVATION_MARKER)) {
    return { status: 'skipped' };
  }

  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const hasTrailingNewline = raw.endsWith('\n');
  const lines = raw.split(/\r\n|\n/);

  const criticalActionsIdx = lines.findIndex((l) => CRITICAL_ACTIONS_RE.test(l));
  if (criticalActionsIdx === -1) {
    return { status: 'needs-manual' };
  }

  // Edit 1: splice the 3 governance lines immediately after critical_actions:.
  let newLines = lines
    .slice(0, criticalActionsIdx + 1)
    .concat(activationLines(agentId), lines.slice(criticalActionsIdx + 1));

  // Edit 2: append the governance: block at the end of the file.
  // If the split produced a trailing '' element (because the file ended with
  // a newline), drop it before appending so we don't leave a stray blank
  // line, then restore the trailing newline on write.
  let trailingEmptyRemoved = false;
  if (hasTrailingNewline && newLines[newLines.length - 1] === '') {
    newLines = newLines.slice(0, -1);
    trailingEmptyRemoved = true;
  }

  newLines = newLines.concat(governanceBlockLines(agentId));

  let output = newLines.join(eol);
  if (hasTrailingNewline || trailingEmptyRemoved) {
    output += eol;
  }

  fs.writeFileSync(filePath, output, 'utf8');
  return { status: 'wired' };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  const agentFiles = listAgentFiles();

  // Part B first (does not affect writes_to extraction, but run in a
  // deterministic order: wiring, then regenerate the boundary mirror from
  // the now-current state of the YAMLs).
  const wired = [];
  const skipped = [];
  const needsManual = [];

  for (const filename of agentFiles) {
    const agentId = agentIdFromFilename(filename);
    const filePath = path.join(AGENTS_DIR, filename);
    const result = wireAgentFile(filePath, agentId);
    if (result.status === 'wired') {
      wired.push(filename);
    } else if (result.status === 'skipped') {
      skipped.push(filename);
    } else {
      needsManual.push(filename);
    }
  }

  // Part A: regenerate governance.json from the current YAML state.
  const governanceJson = buildGovernanceJson(agentFiles);
  writeGovernanceJson(governanceJson);

  console.log(`Agent files scanned: ${agentFiles.length}`);
  console.log(`Wired:   ${wired.length}`);
  console.log(`Skipped (already wired): ${skipped.length}`);
  console.log(`NEEDS-MANUAL: ${needsManual.length}`);
  for (const f of needsManual) {
    console.log(`NEEDS-MANUAL: ${f}`);
  }
  console.log(`governance.json agents: ${Object.keys(governanceJson.agents).length}`);

  if (needsManual.length > 0) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  extractWritesTo,
  buildGovernanceJson,
  wireAgentFile,
  listAgentFiles,
  agentIdFromFilename,
};
