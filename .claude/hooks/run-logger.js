#!/usr/bin/env node
// run-logger.js — PostToolUse observability for _sdet agent runs.
// Appends a tool_call event to the day's run log. NEVER blocks, never exits non-zero.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const ACTIVE = path.join(ROOT, 'outputs', '_system', 'flags', '.active-agent');
const LOGS = path.join(ROOT, 'outputs', '_system', 'logs');

let input = '';
process.stdin.on('data', (d) => {
  input += d;
});
process.stdin.on('end', () => {
  try {
    if (!fs.existsSync(ACTIVE)) return;
    const agentId = fs.readFileSync(ACTIVE, 'utf8').trim();
    if (!agentId) return;
    const hook = JSON.parse(input);
    const ti = hook.tool_input || {};
    let detail = ti.file_path || ti.command || ti.pattern || '';
    detail = String(detail).replace(/\s+/g, ' ').slice(0, 200);
    fs.mkdirSync(LOGS, { recursive: true });
    const day = new Date().toISOString().slice(0, 10);
    const line =
      JSON.stringify({
        ts: new Date().toISOString(),
        agent: agentId,
        event: 'tool_call',
        tool: hook.tool_name || 'unknown',
        detail: detail,
      }) + '\n';
    fs.appendFileSync(path.join(LOGS, day + '-' + agentId + '.jsonl'), line);
  } catch (_) {
    /* fail open — observability must never break work */
  }
});
