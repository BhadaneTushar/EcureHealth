'use strict';
// scenario-approval.js — machine-checkable "finalized" marker for scenarios-milestone-N.json.
// Strategist stamps it at the final approval (test-scenario/gsheet.js finalize); Scriptor and the
// orchestrator check it (test-scenario/gsheet.js verify, test-case/gsheet.js validate --scenarios).
//   finalized: { by, at, scenarios, hash }
// hash = sha256 over every scenario field except the execution columns (Status / JIRA Link / Comments, which
// the Runner fills later), so any edit to an approved scenario after approval makes the marker stale.
const crypto = require('crypto');

const EXECUTION_KEYS = new Set(['status', 'jiraLink', 'comments']);

function canonical(v) {
  if (Array.isArray(v)) return v.map(canonical);
  if (v && typeof v === 'object')
    return Object.keys(v)
      .filter((k) => !EXECUTION_KEYS.has(k))
      .sort()
      .reduce((o, k) => ((o[k] = canonical(v[k])), o), {});
  return v;
}

const scenarioRows = (data) =>
  (data.tabs || []).flatMap((t) => (t.rows || []).filter((r) => !r.section));

function scenarioHash(data) {
  const tabs = (data.tabs || []).map((t) => ({ name: t.name, rows: t.rows || [] }));
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(canonical(tabs)))
    .digest('hex');
}

function finalize(data, by, now = new Date().toISOString()) {
  if (!String(by || '').trim()) throw new Error('--by "<approver name>" is required');
  return {
    ...data,
    finalized: {
      by: String(by).trim(),
      at: now,
      scenarios: scenarioRows(data).length,
      hash: scenarioHash(data),
    },
  };
}

// { ok, reason } — ok only when the marker exists and the scenarios are unchanged since approval.
function checkFinalized(data) {
  const f = data && data.finalized;
  if (!f || !f.hash)
    return { ok: false, reason: 'not finalized — Strategist has not recorded the final approval' };
  if (f.hash !== scenarioHash(data))
    return {
      ok: false,
      reason: `changed after approval (finalized by ${f.by} at ${f.at}) — re-approve and re-run finalize`,
    };
  return { ok: true, reason: `finalized by ${f.by} at ${f.at} (${f.scenarios} scenarios)` };
}

module.exports = { scenarioHash, finalize, checkFinalized, scenarioRows };
