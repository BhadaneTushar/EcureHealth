'use strict';
/**
 * notify.js — Google Chat notifications for the retest sweep. Optional integration: when the
 * webhook is missing/invalid the send is SKIPPED (not failed). Delivery is reported only on an
 * HTTP 2xx. The webhook URL and any configured secret are never included in a message or result,
 * and a notification failure never changes the sweep outcome — it is recorded separately.
 */

function redact(text, secrets = []) {
  let s = String(text);
  for (const v of secrets) if (v) s = s.split(v).join('***');
  return s;
}

function summaryText(state, totals, status, reportPath, plan) {
  const o = totals.outcomes;
  const d = totals.deployment;
  const ts = Object.values(state.tickets || {}).filter((t) => !t.excluded);
  const keys = (pred) => ts.filter(pred).map((t) => t.key).join(', ') || 'none';
  const ledger = Object.values(state.ledger || {});
  const lines = [
    `*QA Retest Sweep — ${status}*`,
    `Run: ${state.runId}`,
    `PASS ${o.PASS} · FAIL ${o.FAIL} · REGRESSION ${o.REGRESSION} · BLOCKED ${o.BLOCKED} · NOT TESTED ${o['NOT TESTED']}`,
    `Deployment: DEPLOYED ${d.DEPLOYED} · NOT_DEPLOYED ${d.NOT_DEPLOYED} · UNKNOWN ${d.UNKNOWN}`,
    `Skipped/blocked: ${keys((t) => (t.retest || {}).outcome === 'BLOCKED' || ((t.deployment || {}).state && t.deployment.state !== 'DEPLOYED'))}`,
    `Jira ops verified: ${ledger.filter((l) => l.status === 'SUCCESS').length} · failed/unverified: ${ledger.filter((l) => l.status !== 'SUCCESS' && l.status !== 'SKIPPED').length}${plan ? ` · proposed: ${plan.ops.length}` : ''}`,
  ];
  if (state.halt) lines.push(`⛔ Halted: ${state.halt.reason}`);
  lines.push(`Report: ${reportPath}`);
  return lines.join('\n');
}

/**
 * @returns {Promise<{result:'DELIVERED'|'FAILED'|'SKIPPED', detail:string}>}
 */
async function send(webhookUrl, text, { fetchImpl = globalThis.fetch, secrets = [], enabled = true } = {}) {
  if (!enabled || !webhookUrl) return { result: 'SKIPPED', detail: 'Google Chat webhook not configured' };
  const body = JSON.stringify({ text: redact(text, [webhookUrl, ...secrets]) });
  try {
    const res = await fetchImpl(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8' }, body });
    if (res && res.ok) return { result: 'DELIVERED', detail: `HTTP ${res.status}` };
    return { result: 'FAILED', detail: `HTTP ${res ? res.status : 'no response'}` };
  } catch (err) {
    // Error messages can embed the URL — strip it.
    return { result: 'FAILED', detail: redact(err.message || 'network error', [webhookUrl, ...secrets]) };
  }
}

module.exports = { redact, summaryText, send };
