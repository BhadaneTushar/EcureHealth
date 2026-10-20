'use strict';
/**
 * plan.js — Phase 5 Jira change plan. This module NEVER talks to Jira: it builds the exact
 * operations Gatekeeper proposes, binds the user's approval to a content hash of each operation,
 * and keeps the execution ledger. The agent performs the writes itself through the Jira MCP
 * (or the curl fallback), both gated by the agent-guard hook, then records each result here.
 *
 *   - An op is executable only if it was approved with the SAME hash it has now (changed content
 *     → re-approval), the ticket passed a post-approval status precheck, and its dependencies
 *     (attachments + comment before transition) succeeded.
 *   - An op already recorded SUCCESS is never returned again → no duplicate writes on resume.
 *   - BLOCKED-ticket comments are proposed but need to be approved by op id, never via "all".
 *   - NOT TESTED / NOT_DEPLOYED / UNKNOWN tickets get no ops; no ticket gets a transition its
 *     Jira workflow does not offer.
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const OP_STATUSES = ['SUCCESS', 'FAILED', 'SKIPPED', 'NOT VERIFIED'];

function sha(s) {
  return crypto.createHash('sha256').update(s).digest('hex');
}

function fileDigest(p, read = (f) => fs.readFileSync(f)) {
  try {
    return sha(read(p));
  } catch {
    return 'unreadable';
  }
}

function opHash(op) {
  const { kind, ticket, body, file, fileDigest: fd, to, fields } = op;
  return sha(JSON.stringify({ kind, ticket, body, file, fd, to, fields })).slice(0, 16);
}

function marker(runId) {
  return `[gatekeeper-retest:${runId}]`;
}

function list(items, empty = '- none') {
  const xs = (items || []).filter(Boolean);
  return xs.length ? xs.map((x) => `- ${x}`).join('\n') : empty;
}

function steps(xs) {
  const a = Array.isArray(xs) ? xs : String(xs || '').split(/\r?\n/).filter(Boolean);
  return a.length ? a.map((s, i) => `${i + 1}. ${String(s).replace(/^\d+[.)]\s*/, '')}`).join('\n') : '- not recorded';
}

function regressionLines(t) {
  const done = (t.regression.checksPerformed || []).map(
    (c) => `${c.area}: ${c.result === 'FAILED' ? '❌ FAILED' : '✅ OK'}${c.note ? ` — ${c.note}` : ''}`
  );
  const notDone = (t.regression.checksNotPerformed || []).map((c) => `${c.area}: not checked — ${c.reason}`);
  return list([...done, ...notDone], '- No targeted regression checks recorded');
}

function commentBody(t, ctx) {
  const r = t.retest;
  const head = {
    PASS: '✅ Verified by QA Retest Agent',
    FAIL: '❌ Verification Failed by QA Retest Agent',
    REGRESSION: '⚠️ Regression Found by QA Retest Agent',
    BLOCKED: '⛔ Retest Blocked — QA Retest Agent',
  }[r.outcome];
  const result = {
    PASS: 'PASS — original defect no longer reproducible; expected behaviour verified.',
    FAIL: 'FAIL — original defect still reproducible.',
    REGRESSION: 'REGRESSION — new defect introduced in an impacted area (details below).',
    BLOCKED: `BLOCKED — retest could not be completed: ${r.blockedReason}. This is NOT a verification result.`,
  }[r.outcome];
  const commits = (t.deployment.commits || []).map((c) => `${c.repo || ''} ${c.sha || ''} ${c.branch ? `(${c.branch})` : ''}`.trim());
  const parts = [
    head,
    '',
    `**Verification Date:** ${r.executedAt || ctx.date}`,
    `**QA Environment:** ${ctx.qaUrl || 'QA'}`,
    '**Tested By:** QA Retest Agent (Gatekeeper)',
    `**Result:** ${result}`,
    '',
    '---',
    '',
    '**Steps Performed (original reproduction steps):**',
    steps(r.steps && r.steps.length ? r.steps : t.original.reproSteps),
    '',
    `**Expected Behavior:** ${t.original.expected || 'not stated in the ticket'}`,
    `**Actual Behavior:** ${r.actualResult || 'not recorded'}`,
    '',
    '**Targeted Regression Check (not full regression):**',
    regressionLines(t),
  ];
  if (r.outcome === 'REGRESSION') {
    parts.push('', '**New defect(s) — separate from the original bug:**');
    for (const d of t.regression.newDefects) parts.push(`- ${d.title}: ${d.actual}`);
  }
  parts.push(
    '',
    '**Evidence (attached to this ticket):**',
    list((t.evidenceVerified || []).map((p) => path.basename(p))),
    '',
    `**Deployment Evidence:** ${t.deployment.state}${commits.length ? ` — ${commits.join('; ')}` : ''}`
  );
  if ((r.limitations || []).length) parts.push('', '**Limitations:**', list(r.limitations));
  parts.push('', marker(ctx.runId));
  return parts.join('\n');
}

function findTransition(available, wanted) {
  if (!wanted) return null;
  const hit = (available || []).find((n) => String(n).trim().toLowerCase() === wanted.trim().toLowerCase());
  return hit || null;
}

/**
 * @param {object} state run state (tickets with records + jiraSnapshot {status, availableTransitions})
 * @returns {{runId, createdAt, tickets: object[], ops: object[]}}
 */
function buildPlan(state, opts = {}) {
  const ctx = {
    runId: state.runId,
    qaUrl: state.config && state.config.qaUrl,
    date: (opts.now || new Date().toISOString()).slice(0, 10),
  };
  const passT = state.statusMap && state.statusMap.passTransition;
  const failT = state.statusMap && state.statusMap.failTransition;
  const ops = [];
  const tickets = [];
  for (const t of Object.values(state.tickets || {})) {
    if (t.excluded) continue;
    const outcome = (t.retest && t.retest.outcome) || 'NOT TESTED';
    const snap = t.jiraSnapshot || {};
    const entry = { key: t.key, outcome, statusAtPreview: snap.status || null, notes: [] };
    tickets.push(entry);
    if (!['PASS', 'FAIL', 'REGRESSION', 'BLOCKED'].includes(outcome)) {
      entry.notes.push(
        t.deployment && ['NOT_DEPLOYED', 'UNKNOWN'].includes(t.deployment.state)
          ? `No Jira change proposed — deployment ${t.deployment.state}`
          : 'No Jira change proposed — not tested'
      );
      continue;
    }
    if (!snap.status) entry.notes.push('Current Jira status not captured — fetch it read-only before preview');
    const explicit = outcome === 'BLOCKED';
    const mk = (kind, extra, reason) => {
      const op = { id: '', ticket: t.key, kind, ...extra, reason, requiresExplicitApproval: explicit };
      op.id = `${t.key}:${kind}${extra.file ? `:${path.basename(extra.file)}` : ''}${extra.n !== undefined ? `:${extra.n}` : ''}`;
      op.hash = opHash(op);
      ops.push(op);
      return op;
    };
    const deps = [];
    if (outcome !== 'BLOCKED') {
      for (const f of t.evidenceVerified || [])
        deps.push(mk('attach', { file: f, fileDigest: fileDigest(f, opts.readFile) }, 'Evidence for the retest result').id);
    }
    deps.push(mk('comment', { body: commentBody(t, ctx) }, `Record the ${outcome} retest result with evidence`).id);
    if (outcome === 'BLOCKED') {
      entry.notes.push('BLOCKED: comment only, approve by op id; no transition is ever proposed');
      continue;
    }
    const wanted = outcome === 'PASS' ? passT : failT;
    const to = findTransition(snap.availableTransitions, wanted);
    if (!wanted) entry.notes.push(`No ${outcome === 'PASS' ? 'pass' : 'fail'} transition confirmed in Phase 1 — comment only`);
    else if (!to)
      entry.notes.push(`Transition "${wanted}" is not available for ${t.key} (available: ${(snap.availableTransitions || []).join(', ') || 'none captured'}) — comment only`);
    else mk('transition', { to, dependsOn: deps.slice() }, outcome === 'PASS' ? 'Verified fixed' : 'Fix did not hold — reopen');
    if (outcome === 'REGRESSION') {
      t.regression.newDefects.forEach((d, n) =>
        mk(
          'create_issue',
          {
            n,
            fields: {
              summary: d.title,
              description: [
                `Regression found while retesting ${t.key}.`,
                '',
                '**Steps:**',
                steps(d.steps),
                '',
                `**Expected:** ${d.expected || 'not recorded'}`,
                `**Actual:** ${d.actual}`,
                '',
                marker(state.runId),
              ].join('\n'),
              linkTo: t.key,
              issuetype: 'Bug',
            },
          },
          'Separate defect for the regression (created only if this op is explicitly approved)'
        )
      );
    }
  }
  // create_issue always needs explicit per-op approval, like BLOCKED comments.
  for (const op of ops) if (op.kind === 'create_issue') op.requiresExplicitApproval = true;
  return { runId: state.runId, createdAt: opts.now || new Date().toISOString(), tickets, ops };
}

function renderPreview(plan) {
  const out = [`# Jira Change Preview — run ${plan.runId}`, '', `Generated: ${plan.createdAt}`, ''];
  out.push('| Ticket | Outcome | Status now | Proposed ops | Notes |', '|---|---|---|---|---|');
  for (const t of plan.tickets) {
    const ops = plan.ops.filter((o) => o.ticket === t.key).map((o) => o.kind + (o.to ? ` → ${o.to}` : ''));
    out.push(`| ${t.key} | ${t.outcome} | ${t.statusAtPreview || '?'} | ${ops.join(', ') || '—'} | ${t.notes.join('; ') || ''} |`);
  }
  out.push('');
  for (const op of plan.ops) {
    out.push(`## ${op.id}  \`${op.hash}\`${op.requiresExplicitApproval ? '  (approve by id only)' : ''}`, '', `Reason: ${op.reason}`);
    if (op.kind === 'attach') out.push(`Attach file: \`${op.file}\``);
    if (op.kind === 'transition') out.push(`Transition to: **${op.to}** (after: ${op.dependsOn.join(', ')})`);
    if (op.kind === 'comment') out.push('', '```text', op.body, '```');
    if (op.kind === 'create_issue')
      out.push(`Create Bug "${op.fields.summary}" linked to ${op.fields.linkTo}`, '', '```text', op.fields.description, '```');
    out.push('');
  }
  return out.join('\n');
}

/**
 * Records the user's decision. selection: 'all' | 'reject' | array of op ids / ticket keys.
 * 'all' never includes ops that require explicit approval.
 */
function approve(state, plan, selection, now = new Date().toISOString()) {
  state.approvals = state.approvals || {};
  state.approvalLog = state.approvalLog || [];
  if (selection === 'reject') {
    state.approvalLog.push({ at: now, decision: 'rejected', planCreatedAt: plan.createdAt });
    return { approved: [], skipped: plan.ops.map((o) => o.id) };
  }
  const wanted = new Set(Array.isArray(selection) ? selection : []);
  const approved = [];
  const unknown = [...wanted].filter((w) => !plan.ops.some((o) => o.id === w || o.ticket === w));
  for (const op of plan.ops) {
    const byId = wanted.has(op.id);
    const byTicket = wanted.has(op.ticket) && !op.requiresExplicitApproval;
    const byAll = selection === 'all' && !op.requiresExplicitApproval;
    if (byId || byTicket || byAll) {
      state.approvals[op.id] = { hash: op.hash, at: now };
      approved.push(op.id);
    }
  }
  state.approvalLog.push({ at: now, decision: 'approved', ops: approved, planCreatedAt: plan.createdAt });
  return { approved, skipped: plan.ops.filter((o) => !approved.includes(o.id)).map((o) => o.id), unknown };
}

/** Post-approval read-only status recheck. A changed status blocks that ticket's pending ops. */
function precheck(state, plan, key, currentStatus, now = new Date().toISOString()) {
  const t = plan.tickets.find((x) => x.key === key);
  if (!t) throw new Error(`${key} is not in the plan`);
  const changed = !!t.statusAtPreview && currentStatus.trim().toLowerCase() !== t.statusAtPreview.trim().toLowerCase();
  state.prechecks = state.prechecks || {};
  state.prechecks[key] = { at: now, status: currentStatus, changed };
  return { key, changed, statusAtPreview: t.statusAtPreview, currentStatus };
}

function nextOps(state, plan) {
  const ledger = state.ledger || {};
  const approvals = state.approvals || {};
  const prechecks = state.prechecks || {};
  const result = { ready: [], done: [], needsReapproval: [], needsPrecheck: [], blocked: [], waiting: [], notApproved: [] };
  for (const op of plan.ops) {
    const a = approvals[op.id];
    if ((ledger[op.id] || {}).status === 'SUCCESS') result.done.push(op.id);
    else if (!a) result.notApproved.push(op.id);
    else if (a.hash !== op.hash) result.needsReapproval.push(op.id);
    else if (!prechecks[op.ticket] || prechecks[op.ticket].at < a.at) result.needsPrecheck.push(op.ticket);
    else if (prechecks[op.ticket].changed) result.blocked.push({ id: op.id, reason: 'ticket status changed after preview' });
    else if ((op.dependsOn || []).some((d) => (ledger[d] || {}).status !== 'SUCCESS')) result.waiting.push(op.id);
    else result.ready.push(op);
  }
  result.needsPrecheck = [...new Set(result.needsPrecheck)];
  return result;
}

function markOp(state, plan, opId, status, verification, now = new Date().toISOString()) {
  const op = plan.ops.find((o) => o.id === opId);
  if (!op) throw new Error(`Unknown op ${opId}`);
  if (!OP_STATUSES.includes(status)) throw new Error(`status must be one of ${OP_STATUSES.join(', ')}`);
  state.ledger = state.ledger || {};
  if ((state.ledger[opId] || {}).status === 'SUCCESS')
    return { id: opId, status: 'SUCCESS', note: 'already SUCCESS — not changed (no duplicate write)' };
  if (status === 'SUCCESS' && !(state.approvals || {})[opId]) throw new Error(`${opId} was never approved — refusing to record a write`);
  const final = status === 'SUCCESS' && !String(verification || '').trim() ? 'NOT VERIFIED' : status;
  state.ledger[opId] = { status: final, verification: verification || null, at: now, hash: op.hash };
  return { id: opId, status: final };
}

/** Per-ticket Jira outcome for the report: UPDATED / PARTIAL / FAILED / NOT APPROVED / NO CHANGES. */
function ticketJiraResult(state, plan, key) {
  const ops = plan ? plan.ops.filter((o) => o.ticket === key) : [];
  if (!ops.length) return 'NO CHANGES PROPOSED';
  const approved = ops.filter((o) => (state.approvals || {})[o.id]);
  if (!approved.length) return 'NOT APPROVED';
  const st = approved.map((o) => ((state.ledger || {})[o.id] || {}).status || 'PENDING');
  if (st.every((s) => s === 'SUCCESS')) return 'UPDATED (verified)';
  if (st.some((s) => s === 'SUCCESS')) return 'PARTIAL';
  if (st.every((s) => s === 'PENDING')) return 'APPROVED, NOT EXECUTED';
  return 'FAILED';
}

module.exports = {
  OP_STATUSES,
  marker,
  commentBody,
  buildPlan,
  renderPreview,
  approve,
  precheck,
  nextOps,
  markOp,
  ticketJiraResult,
};
