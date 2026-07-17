#!/usr/bin/env node
// agent-guard.js — PreToolUse governance enforcement for _sdet agent runs.
// stdin: Claude Code hook JSON. Exit 0 = allow, exit 2 = block (reason on stderr).
// Fails OPEN on any error: governance must never break normal work.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const FLAGS = path.join(ROOT, 'outputs', '_system', 'flags');
const ACTIVE = path.join(FLAGS, '.active-agent');
const JIRA_OK = path.join(FLAGS, '.jira-approved');
const GOV = path.join(ROOT, '_sdet', 'config', 'governance.json');

function allow() {
  process.exit(0);
}
function block(msg) {
  console.error('GOVERNANCE BLOCK: ' + msg);
  process.exit(2);
}
function warn(msg) {
  console.log(JSON.stringify({ systemMessage: 'GOVERNANCE WARNING: ' + msg }));
  process.exit(0);
}

let input = '';
process.stdin.on('data', (d) => {
  input += d;
});
process.stdin.on('end', () => {
  let hook;
  try {
    hook = JSON.parse(input);
  } catch (_) {
    allow();
    return;
  }
  try {
    main(hook);
  } catch (_) {
    allow();
  }
});

function main(hook) {
  let gov = {};
  try {
    gov = JSON.parse(fs.readFileSync(GOV, 'utf8'));
  } catch (_) {
    gov = {};
  }
  const caps = gov.caps || {};

  if (!fs.existsSync(ACTIVE)) {
    allow();
    return;
  }

  // A stale flag (agent crashed / forgot to clean up) must not brick normal work.
  try {
    const activeStat = fs.statSync(ACTIVE);
    const flagAgeMin = (Date.now() - activeStat.mtimeMs) / 60000;
    const maxFlagAge =
      caps.active_flag_max_age_minutes != null ? caps.active_flag_max_age_minutes : 240;
    if (flagAgeMin > maxFlagAge) {
      allow();
      return;
    }
  } catch (_) {
    allow();
    return;
  }

  const agentId = fs.readFileSync(ACTIVE, 'utf8').trim();
  if (!agentId) {
    allow();
    return;
  }

  const warnAt = caps.tool_calls_warn || 150;
  const stopAt = caps.tool_calls_stop || 250;

  const tool = hook.tool_name || '';
  const ti = hook.tool_input || {};

  // --- Cost cap: per-run tool-call counter ---
  const counter = path.join(FLAGS, '.tool-count-' + agentId);
  let count = 0;
  try {
    count = parseInt(fs.readFileSync(counter, 'utf8').trim(), 10) || 0;
  } catch (_) {
    count = 0;
  }
  count += 1;
  fs.mkdirSync(FLAGS, { recursive: true });
  fs.writeFileSync(counter, String(count));
  if (count >= stopAt) {
    block(
      `Agent '${agentId}' hit the hard cap of ${stopAt} tool calls this run. ` +
        'Stop, summarize progress and remaining work, and ask the user how to proceed. (governance cost_caps)'
    );
    return;
  }

  // --- Jira write gate (Bash commands only) ---
  if (tool === 'Bash') {
    const cmd = String(ti.command || '');
    const jiraTarget =
      /atlassian\.net\/rest\/api|\$JIRA_URL[^\n]*\/rest\/api|\/rest\/api\/[23]\//i.test(cmd);
    const writeVerb = /(-X|--request)[\s='"]*(POST|PUT|DELETE)/i.test(cmd);
    const impliedWrite = /(^|\s)(-d|--data(-[a-z]+)?|--json)\b/i.test(cmd);
    if (jiraTarget && (writeVerb || impliedWrite)) {
      let approved = false;
      try {
        const st = fs.statSync(JIRA_OK);
        const ageMin = (Date.now() - st.mtimeMs) / 60000;
        approved = ageMin <= (caps.jira_flag_max_age_minutes || 60);
      } catch (_) {
        approved = false;
      }
      if (!approved) {
        block(
          'Jira write API call blocked — no valid approval flag. Get explicit user approval in THIS turn, ' +
            'then create outputs/_system/flags/.jira-approved and retry. Delete the flag at run end. ' +
            'A flag older than 60 minutes is treated as expired.'
        );
        return;
      }
    }
  }

  // --- Write boundary (Edit/Write inside the repo) ---
  if (tool === 'Edit' || tool === 'Write') {
    const fpRaw = String(ti.file_path || '');
    if (fpRaw) {
      const rel = path.relative(ROOT, path.resolve(ROOT, fpRaw)).replace(/\\/g, '/');
      if (!rel.startsWith('..')) {
        // only police paths inside the repo
        const agentCfg = (gov.agents || {})[agentId] || {};
        const allowed = (agentCfg.writes_to || []).concat(['outputs/_system/']);
        const okWrite = allowed.some((p) => rel.startsWith(String(p).replace(/\\/g, '/')));
        if (!okWrite) {
          block(
            `Agent '${agentId}' may not write to '${rel}'. Allowed paths: ${allowed.join(', ')}. ` +
              '(governance boundaries — see _sdet/config/governance.json) ' +
              'If no agent run is actually active, delete outputs/_system/flags/.active-agent to clear a stale flag.'
          );
          return;
        }
      }
    }
  }

  if (count === warnAt) {
    warn(
      `Agent '${agentId}' has used ${count} tool calls this run (warn threshold). Hard stop at ${stopAt}.`
    );
    return;
  }
  allow();
}
