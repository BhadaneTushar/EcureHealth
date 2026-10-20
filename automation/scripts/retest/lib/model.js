'use strict';
/**
 * model.js — Gatekeeper's evidence rules. A ticket record is accepted only when its claimed
 * deployment state and retest outcome are backed by the evidence it carries:
 *   - DEPLOYED needs QA-environment deployment evidence (build info / deploy record / user-confirmed);
 *     a commit on a branch or a merged PR alone is never enough → UNKNOWN.
 *   - PASS needs a deployed fix, the original repro steps, the defect NOT reproduced, the expected
 *     behaviour verified, and at least one evidence file that exists on disk.
 *   - FAIL needs the original defect reproduced + evidence. REGRESSION needs a separately described
 *     new defect + evidence. BLOCKED needs a reason. Anything else is NOT TESTED.
 * Deployment states and retest outcomes are kept apart and never counted as each other.
 */
const fs = require('fs');

const DEPLOYMENT_STATES = ['DEPLOYED', 'NOT_DEPLOYED', 'UNKNOWN'];
const OUTCOMES = ['PASS', 'FAIL', 'REGRESSION', 'BLOCKED', 'NOT TESTED'];
// Evidence that ties the fix to the deployed QA build/environment.
const QA_DEPLOY_EVIDENCE = new Set(['build_info', 'deploy_record', 'user_confirmed']);
// Evidence that only shows the code exists somewhere — never proof of deployment on its own.
const CODE_ONLY_EVIDENCE = new Set(['branch_contains_commit', 'pr_merged', 'jira_status', 'commit_found']);

function nonEmpty(v) {
  if (Array.isArray(v)) return v.some((x) => nonEmpty(x));
  return v !== undefined && v !== null && String(v).trim() !== '';
}

function checkEvidenceFiles(paths, exists = (p) => fs.existsSync(p) && fs.statSync(p).size > 0) {
  const verified = [];
  const missing = [];
  for (const p of paths || []) (exists(p) ? verified : missing).push(p);
  return { verified, missing };
}

function validateDeployment(dep) {
  const errors = [];
  const d = dep || {};
  const state = d.state;
  if (!DEPLOYMENT_STATES.includes(state)) {
    errors.push(`deployment.state must be one of ${DEPLOYMENT_STATES.join(', ')}`);
    return errors;
  }
  const ev = Array.isArray(d.evidence) ? d.evidence : [];
  if (state === 'DEPLOYED') {
    const qaProof = ev.filter(
      (e) => e && QA_DEPLOY_EVIDENCE.has(e.type) && e.qaEnvironment === true && nonEmpty(e.detail)
    );
    if (!qaProof.length) {
      const codeOnly = ev.some((e) => e && CODE_ONLY_EVIDENCE.has(e.type));
      errors.push(
        codeOnly
          ? 'DEPLOYED rejected: a commit on a branch / merged PR does not prove the fix is in QA — add build_info, deploy_record or user_confirmed evidence for the QA environment, or record UNKNOWN'
          : 'DEPLOYED requires at least one evidence item of type build_info, deploy_record or user_confirmed with qaEnvironment: true and a detail'
      );
    }
  } else if (!nonEmpty(d.reason)) {
    errors.push(`deployment.reason is required for ${state}`);
  }
  return errors;
}

/**
 * Validates and normalizes one ticket record.
 * @param {object} rec ticket record (see knowledge file for the shape)
 * @param {{halted?: boolean, exists?: Function}} ctx
 * @returns {{errors: string[], record: object}}
 */
function validateRecord(rec, ctx = {}) {
  const errors = [];
  const r = JSON.parse(JSON.stringify(rec || {}));
  if (!/^[A-Z][A-Z0-9_]*-\d+$/.test(r.key || '')) errors.push('key must be a Jira key such as PROJ-123');

  r.deployment = r.deployment || {};
  r.retest = r.retest || {};
  r.regression = r.regression || {};
  r.original = r.original || {};
  r.regression.checksPerformed = r.regression.checksPerformed || [];
  r.regression.checksNotPerformed = r.regression.checksNotPerformed || [];
  r.regression.newDefects = r.regression.newDefects || [];
  r.retest.limitations = r.retest.limitations || [];

  if (r.deployment.state) errors.push(...validateDeployment(r.deployment));

  const files = checkEvidenceFiles(r.evidence, ctx.exists);
  r.evidenceVerified = files.verified;
  r.evidenceMissing = files.missing;

  const outcome = r.retest.outcome || 'NOT TESTED';
  if (!OUTCOMES.includes(outcome)) errors.push(`retest.outcome must be one of ${OUTCOMES.join(', ')}`);
  r.retest.outcome = outcome;

  const tested = ['PASS', 'FAIL', 'REGRESSION'].includes(outcome);
  if (tested) {
    if (ctx.halted) errors.push(`${outcome} cannot be recorded — the sweep was halted (${ctx.haltReason || 'global blocker'})`);
    if (r.deployment.state !== 'DEPLOYED')
      errors.push(`${outcome} requires deployment.state DEPLOYED (got ${r.deployment.state || 'none'}) — skipped tickets stay NOT TESTED`);
    if (!nonEmpty(r.original.reproSteps)) errors.push(`${outcome} requires original.reproSteps (the primary retest criteria)`);
    if (!nonEmpty(r.retest.executedAt)) errors.push(`${outcome} requires retest.executedAt`);
    if (!nonEmpty(r.retest.actualResult)) errors.push(`${outcome} requires retest.actualResult`);
    if (!files.verified.length) errors.push(`${outcome} requires at least one evidence file that exists on disk`);
  }
  if (outcome === 'PASS') {
    if (r.retest.originalDefectReproduced !== false)
      errors.push('PASS requires retest.originalDefectReproduced: false (original steps executed, defect gone)');
    if (r.retest.expectedBehaviorVerified !== true)
      errors.push('PASS requires retest.expectedBehaviorVerified: true — a page load or a 200 response is not proof');
    if (!nonEmpty(r.original.expected)) errors.push('PASS requires original.expected (what fixed behaviour looks like)');
    if (r.regression.checksPerformed.some((c) => c.result === 'FAILED') || r.regression.newDefects.length)
      errors.push('PASS conflicts with a failed regression check / new defect — record REGRESSION');
  }
  if (outcome === 'FAIL' && r.retest.originalDefectReproduced !== true)
    errors.push('FAIL requires retest.originalDefectReproduced: true');
  if (outcome === 'REGRESSION') {
    const good = r.regression.newDefects.filter((d) => nonEmpty(d.title) && nonEmpty(d.actual));
    if (!good.length)
      errors.push('REGRESSION requires regression.newDefects[] with title and actual — recorded separately from the original defect');
  }
  if (outcome === 'BLOCKED' && !nonEmpty(r.retest.blockedReason))
    errors.push('BLOCKED requires retest.blockedReason (environment, access, dependency or test data)');

  return { errors, record: r };
}

/** Ticket-level totals. Every selected ticket lands in exactly one outcome bucket and one deployment bucket. */
function reconcile(state) {
  const tickets = Object.values(state.tickets || {});
  const selected = tickets.filter((t) => !t.excluded);
  const excluded = tickets.filter((t) => t.excluded);
  const outcomes = Object.fromEntries(OUTCOMES.map((o) => [o, 0]));
  const deployment = { DEPLOYED: 0, NOT_DEPLOYED: 0, UNKNOWN: 0, 'NOT CHECKED': 0 };
  for (const t of selected) {
    const o = (t.retest && t.retest.outcome) || 'NOT TESTED';
    outcomes[OUTCOMES.includes(o) ? o : 'NOT TESTED']++;
    const d = (t.deployment && t.deployment.state) || 'NOT CHECKED';
    deployment[d in deployment ? d : 'NOT CHECKED']++;
  }
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  const problems = [];
  if (sum(outcomes) !== selected.length) problems.push('outcome totals do not match selected tickets');
  if (sum(deployment) !== selected.length) problems.push('deployment totals do not match selected tickets');
  for (const t of selected) {
    const o = (t.retest && t.retest.outcome) || 'NOT TESTED';
    if (o === 'PASS' && (t.deployment || {}).state !== 'DEPLOYED')
      problems.push(`${t.key}: PASS without a DEPLOYED state`);
  }
  return {
    total: tickets.length,
    selected: selected.length,
    excluded: excluded.length,
    outcomes,
    deployment,
    reconciled: problems.length === 0,
    problems,
  };
}

function sweepStatus(state, totals) {
  if (state.halt) return 'INCOMPLETE';
  if (!totals.selected) return 'NO_TICKETS';
  const o = totals.outcomes;
  const clean = o['NOT TESTED'] === 0 && o.BLOCKED === 0;
  return clean ? 'COMPLETED' : 'COMPLETED_WITH_GAPS';
}

module.exports = {
  DEPLOYMENT_STATES,
  OUTCOMES,
  QA_DEPLOY_EVIDENCE,
  CODE_ONLY_EVIDENCE,
  checkEvidenceFiles,
  validateDeployment,
  validateRecord,
  reconcile,
  sweepStatus,
};
