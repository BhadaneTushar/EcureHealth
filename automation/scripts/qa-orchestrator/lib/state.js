'use strict';
// state.js — persisted workflow state + approval-bound transitions for qa-orchestrator.
// Every transition validates the current state and throws a StateError (exit 2) when refused.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const AGENT_ID = 'qa-orchestrator';
const STATUSES = [
  'NOT_STARTED',
  'AWAITING_APPROVAL',
  'RUNNING',
  'BLOCKED',
  'COMPLETED',
  'FAILED',
  'CANCELLED',
];

class StateError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

// Refuse anything that looks like a credential — state and logs must never hold secrets.
const SECRET_RE =
  /(pass(word)?|passwd|secret|token|api[_-]?key|authorization)\s*[:=]\s*\S+|bearer\s+[a-z0-9._-]{12,}|ATATT[a-z0-9_-]{10,}/i;
function clean(value, field) {
  if (value === undefined || value === null) return value;
  const s = typeof value === 'string' ? value : JSON.stringify(value);
  if (SECRET_RE.test(s))
    throw new StateError(
      'SECRET_REJECTED',
      `Refused: "${field}" looks like it contains a credential.`
    );
  return value;
}

const now = () => new Date().toISOString();
const shortId = (prefix) => prefix + '-' + crypto.randomBytes(3).toString('hex');

class Store {
  constructor(root, config) {
    this.root = root;
    this.file = path.join(root, config.state_file);
    this.archiveDir = path.join(root, config.archive_dir);
    this.config = config;
  }

  load() {
    if (!fs.existsSync(this.file)) return null;
    try {
      return JSON.parse(fs.readFileSync(this.file, 'utf8'));
    } catch (e) {
      throw new StateError(
        'STATE_CORRUPT',
        `State file ${this.file} is not valid JSON (${e.message}). Fix or archive it.`
      );
    }
  }

  save(state) {
    if (!STATUSES.includes(state.status))
      throw new StateError('BAD_STATUS', 'Invalid status ' + state.status);
    state.updated_at = now();
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    const tmp = this.file + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(state, null, 2) + '\n');
    fs.renameSync(tmp, this.file);
    return state;
  }

  log(event, detail) {
    const dir = path.join(this.root, 'outputs', '_system', 'logs');
    fs.mkdirSync(dir, { recursive: true });
    const line = JSON.stringify({
      ts: now(),
      agent: AGENT_ID,
      event,
      detail: String(detail).slice(0, 500),
    });
    fs.appendFileSync(path.join(dir, now().slice(0, 10) + '-' + AGENT_ID + '.jsonl'), line + '\n');
  }

  require() {
    const s = this.load();
    if (!s)
      throw new StateError('NO_STATE', 'No workflow state. Run init with the objective first.');
    return s;
  }
}

function history(state, event, detail) {
  state.history = state.history || [];
  state.history.push({ ts: now(), event, detail });
  if (state.history.length > 200) state.history = state.history.slice(-200);
}

function init(store, { objective, intent, project, force }) {
  if (!objective) throw new StateError('USAGE', 'init needs --objective');
  if (!store.config.intents[intent]) {
    throw new StateError(
      'USAGE',
      `Unknown intent "${intent}". Valid: ${Object.keys(store.config.intents).join(', ')}`
    );
  }
  clean(objective, 'objective');
  const prev = store.load();
  if (prev && !['COMPLETED', 'CANCELLED'].includes(prev.status) && !force) {
    throw new StateError(
      'ACTIVE_WORKFLOW',
      `Workflow ${prev.workflow_id} ("${prev.objective && prev.objective.text}") is ${prev.status}. ` +
        'Resume it, cancel it, or re-run init with --new to archive it and start over.'
    );
  }
  if (prev) {
    fs.mkdirSync(store.archiveDir, { recursive: true });
    fs.writeFileSync(
      path.join(store.archiveDir, prev.workflow_id + '.json'),
      JSON.stringify(prev, null, 2) + '\n'
    );
  }
  const state = {
    schema: 1,
    project: project || (prev && prev.project) || null,
    workflow_id:
      'wf-' + now().slice(0, 10).replace(/-/g, '') + '-' + crypto.randomBytes(2).toString('hex'),
    objective: { text: objective, intent, set_at: now() },
    stage: null,
    status: 'NOT_STARTED',
    facts: {},
    provided_inputs: {},
    pending: null,
    // Executions from earlier workflows are kept so completed work is visible after a new objective.
    executions: prev ? prev.executions || [] : [],
    blockers: [],
    next_recommendation: null,
    refs: { jira_keys: [], builds: [], test_runs: [] },
    history: [],
    created_at: now(),
  };
  history(state, 'init', `${intent}: ${objective}`);
  store.log('decision', `init workflow ${state.workflow_id} intent=${intent}`);
  return store.save(state);
}

function actionHash(p) {
  const basis = JSON.stringify([
    p.agent,
    p.command,
    p.mode,
    p.scope,
    p.mechanism,
    (p.inputs || []).map((i) => i.artifact),
  ]);
  return crypto.createHash('sha256').update(basis).digest('hex').slice(0, 16);
}

// Record a proposal. It replaces any earlier un-started proposal (which is then void).
function propose(store, proposal) {
  const state = store.require();
  if (['COMPLETED', 'CANCELLED'].includes(state.status)) {
    throw new StateError(
      'WORKFLOW_CLOSED',
      `Workflow is ${state.status}. Run init for a new objective.`
    );
  }
  if ((state.executions || []).some((e) => e.status === 'RUNNING')) {
    throw new StateError(
      'ALREADY_RUNNING',
      'An execution is still RUNNING. Complete or fail it before proposing the next step.'
    );
  }
  clean(proposal.scope, 'scope');
  clean(proposal.reason, 'reason');
  if (state.pending) history(state, 'superseded', state.pending.id);
  const p = {
    ...proposal,
    id: shortId('p'),
    proposed_at: now(),
    approval: null,
  };
  p.action_hash = actionHash(p);
  // A new proposal is the user's answer to "what instead?" after a rejection.
  for (const b of state.blockers) {
    if (b.kind === 'rejection' && !b.resolved_at) {
      b.resolved_at = now();
      b.resolution = 'superseded by proposal ' + p.id;
    }
  }
  state.pending = p;
  state.status = 'AWAITING_APPROVAL';
  state.stage = p.stage || state.stage;
  state.next_recommendation = {
    agent: p.agent,
    entry_id: p.entry_id,
    reason: p.reason,
  };
  history(state, 'proposed', `${p.id} ${p.agent} [${p.mode || '-'}] via ${p.mechanism}`);
  store.log('decision', `proposed ${p.agent} (${p.id}); awaiting approval`);
  return store.save(state);
}

function pendingOrThrow(state, proposalId) {
  if (!state.pending) throw new StateError('NO_PENDING', 'There is no pending proposal.');
  if (state.pending.id !== proposalId) {
    throw new StateError(
      'STALE_PROPOSAL',
      `Proposal ${proposalId} is not the pending one (${state.pending.id}). Re-present the current proposal.`
    );
  }
  return state.pending;
}

// Approval binds to one proposal id + action hash, quoting the user's own words.
function approve(store, { proposal, quote }) {
  const state = store.require();
  const p = pendingOrThrow(state, proposal);
  if (!quote || !String(quote).trim()) {
    throw new StateError(
      'NO_QUOTE',
      'Approval must quote the user\'s explicit decision (e.g. "Approve and execute").'
    );
  }
  clean(quote, 'quote');
  p.approval = {
    status: 'APPROVED',
    quote: String(quote).slice(0, 300),
    at: now(),
    action_hash: p.action_hash,
  };
  history(state, 'approved', `${p.id} ${p.agent}: "${p.approval.quote}"`);
  store.log('decision', `approved ${p.agent} (${p.id})`);
  return store.save(state);
}

function reject(store, { proposal, reason }) {
  const state = store.require();
  const p = pendingOrThrow(state, proposal);
  clean(reason, 'reason');
  state.pending = null;
  state.status = 'BLOCKED';
  state.blockers.push({
    id: shortId('b'),
    kind: 'rejection',
    question: `User declined ${p.agent} (${p.id})${reason ? ': ' + reason : ''}. What should happen instead?`,
    raised_at: now(),
    resolved_at: null,
  });
  history(state, 'rejected', `${p.id} ${p.agent}${reason ? ': ' + reason : ''}`);
  store.log('decision', `rejected ${p.agent} (${p.id}); no execution`);
  return store.save(state);
}

// Snapshot the files under the agent's writes_to so completion can prove something new was produced.
function snapshot(root, paths) {
  const snap = {};
  for (const rel of paths) {
    const abs = path.join(root, rel);
    if (!fs.existsSync(abs)) continue;
    const stack = [abs];
    while (stack.length) {
      const cur = stack.pop();
      const st = fs.statSync(cur);
      if (st.isDirectory()) {
        for (const e of fs.readdirSync(cur)) stack.push(path.join(cur, e));
      } else {
        snap[path.relative(root, cur).replace(/\\/g, '/')] = st.mtimeMs;
      }
    }
  }
  return snap;
}

function start(store, { proposal }) {
  const state = store.require();
  const p = pendingOrThrow(state, proposal);
  if (!p.approval || p.approval.status !== 'APPROVED') {
    throw new StateError(
      'NOT_APPROVED',
      `Proposal ${p.id} has not been approved. Ask the user first.`
    );
  }
  if (p.approval.action_hash !== actionHash(p)) {
    throw new StateError(
      'APPROVAL_MISMATCH',
      'The proposal changed after approval. Re-propose and ask again.'
    );
  }
  const exec = {
    id: shortId('x'),
    workflow_id: state.workflow_id,
    proposal_id: p.id,
    entry_id: p.entry_id,
    agent: p.agent,
    command: p.command,
    wrapper: p.wrapper,
    mode: p.mode,
    scope: p.scope,
    mechanism: p.mechanism,
    inputs: p.inputs,
    expected_outputs: p.expected_outputs,
    external_writes: p.external_writes,
    approval: p.approval,
    status: 'RUNNING',
    started_at: now(),
    baseline: snapshot(
      store.root,
      (p.expected_outputs || []).filter((x) => !x.startsWith('outputs/_system'))
    ),
  };
  state.executions.push(exec);
  state.pending = null;
  state.status = 'RUNNING';
  history(state, 'started', `${exec.id} ${exec.agent} via ${exec.mechanism}`);
  store.log('decision', `started ${exec.agent} (${exec.id}) via ${exec.mechanism}`);
  return store.save(state);
}

const PLACEHOLDER_RE = /\{\{[^}]+\}\}|lorem ipsum|\[TBD\]|\bTODO: fill/i;

// Completion requires evidence: new/changed files under the agent's writes_to (or explicit
// --outputs created during the run). External-only results need --evidence AND a step that
// declares external writes. Nothing is ever marked COMPLETED just because it was approved/started.
function verify(store, exec, { outputs, evidence }) {
  const root = store.root;
  const startedMs = Date.parse(exec.started_at) - 2000;
  const after = snapshot(
    root,
    (exec.expected_outputs || []).filter((x) => !x.startsWith('outputs/_system'))
  );
  const changed = Object.keys(after).filter(
    (f) => !(f in exec.baseline) || after[f] > exec.baseline[f]
  );
  const explicit = [];
  const problems = [];
  for (const o of outputs || []) {
    const abs = path.resolve(root, o);
    const rel = path.relative(root, abs).replace(/\\/g, '/');
    if (rel.startsWith('..')) problems.push(`${o} is outside the repository`);
    else if (!fs.existsSync(abs)) problems.push(`${o} does not exist`);
    else if (fs.statSync(abs).mtimeMs < startedMs)
      problems.push(`${o} was not written during this run`);
    else explicit.push(rel);
  }
  const files = [...new Set(changed.concat(explicit))];
  const warnings = [];
  for (const f of files) {
    const abs = path.join(root, f);
    let st;
    try {
      st = fs.statSync(abs);
    } catch (_) {
      continue;
    }
    if (st.isFile() && st.size === 0) problems.push(`${f} is empty`);
    if (st.isFile() && st.size < 2e6 && /\.(md|json|csv|txt|js)$/.test(f)) {
      if (PLACEHOLDER_RE.test(fs.readFileSync(abs, 'utf8')))
        warnings.push(`${f} contains placeholder text`);
    }
  }
  const externalOk = !!evidence && (exec.external_writes || []).length > 0;
  const ok = problems.length === 0 && (files.length > 0 || externalOk);
  if (!files.length && !externalOk) {
    problems.push(
      `No new or changed files under ${(exec.expected_outputs || []).join(', ') || '(no writes_to)'} since ${exec.started_at}` +
        (evidence && !(exec.external_writes || []).length
          ? '; --evidence alone is only accepted for steps with external writes'
          : '')
    );
  }
  return { ok, files, warnings, problems, evidence: evidence || null };
}

function runningOrThrow(state, execution) {
  const exec = (state.executions || []).find((e) => e.id === execution);
  if (!exec) throw new StateError('NO_EXECUTION', `Execution ${execution} not found.`);
  if (exec.status !== 'RUNNING')
    throw new StateError('NOT_RUNNING', `Execution ${execution} is ${exec.status}, not RUNNING.`);
  return exec;
}

function complete(store, { execution, outputs, evidence, summary }) {
  const state = store.require();
  const exec = runningOrThrow(state, execution);
  clean(summary, 'summary');
  clean(evidence, 'evidence');
  const v = verify(store, exec, { outputs, evidence });
  if (!v.ok) {
    store.log(
      'decision',
      `verification failed for ${exec.agent} (${exec.id}): ${v.problems.join('; ')}`
    );
    const err = new StateError(
      'VERIFICATION_FAILED',
      'Output verification failed: ' + v.problems.join('; ')
    );
    err.verification = v;
    throw err;
  }
  exec.status = 'COMPLETED';
  exec.ended_at = now();
  exec.outputs = v.files;
  exec.verification = v;
  exec.summary = summary || null;
  delete exec.baseline;
  state.status = 'NOT_STARTED';
  history(
    state,
    'completed',
    `${exec.id} ${exec.agent}: ${v.files.length} file(s)${evidence ? ' + external evidence' : ''}`
  );
  store.log('decision', `completed ${exec.agent} (${exec.id}) verified ${v.files.length} file(s)`);
  return { state: store.save(state), verification: v };
}

function fail(store, { execution, reason }) {
  const state = store.require();
  const exec = runningOrThrow(state, execution);
  if (!reason) throw new StateError('USAGE', 'fail needs --reason');
  clean(reason, 'reason');
  exec.status = 'FAILED';
  exec.ended_at = now();
  exec.failure = String(reason).slice(0, 300);
  delete exec.baseline;
  state.status = 'FAILED';
  history(state, 'failed', `${exec.id} ${exec.agent}: ${exec.failure}`);
  store.log('failure', `${exec.agent} (${exec.id}): ${exec.failure}`);
  return store.save(state);
}

function block(store, { question, missing }) {
  const state = store.require();
  if (!question) throw new StateError('USAGE', 'block needs --question');
  clean(question, 'question');
  const b = {
    id: shortId('b'),
    question,
    missing: missing || null,
    raised_at: now(),
    resolved_at: null,
  };
  state.blockers.push(b);
  state.status = 'BLOCKED';
  history(state, 'blocked', question);
  store.log('decision', 'blocked: ' + question);
  return store.save(state);
}

function resolve(store, { blocker, answer }) {
  const state = store.require();
  const b = state.blockers.find((x) => x.id === blocker);
  if (!b) throw new StateError('NO_BLOCKER', `Blocker ${blocker} not found.`);
  clean(answer, 'answer');
  b.resolved_at = now();
  b.resolution = answer || null;
  if (state.status === 'BLOCKED' && !state.blockers.some((x) => !x.resolved_at))
    state.status = 'NOT_STARTED';
  history(state, 'resolved', `${b.id}: ${answer || ''}`);
  return store.save(state);
}

function parseFactValue(raw) {
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (raw === '' || raw === '[]' || raw === 'none') return [];
  if (/^\[.*\]$/.test(raw)) return JSON.parse(raw);
  if (raw.includes(','))
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  return raw;
}

function setFact(store, { name, value, source }) {
  const state = store.require();
  if (!store.config.facts[name]) {
    throw new StateError(
      'USAGE',
      `Unknown fact "${name}". Known: ${Object.keys(store.config.facts).join(', ')}`
    );
  }
  clean(value, 'fact');
  state.facts[name] = {
    value: parseFactValue(String(value)),
    source: source || 'user',
    at: now(),
  };
  if (/^jira_|reopen_pending|retest_passed/.test(name) && Array.isArray(state.facts[name].value)) {
    state.refs.jira_keys = [...new Set(state.refs.jira_keys.concat(state.facts[name].value))];
  }
  history(
    state,
    'fact',
    `${name}=${JSON.stringify(state.facts[name].value)} (${state.facts[name].source})`
  );
  return store.save(state);
}

function addInput(store, { artifact, file }) {
  const state = store.require();
  if (!store.config.artifacts[artifact])
    throw new StateError('USAGE', `Unknown artifact "${artifact}".`);
  const abs = path.resolve(store.root, file);
  const rel = path.relative(store.root, abs).replace(/\\/g, '/');
  if (rel.startsWith('..') || !fs.existsSync(abs)) {
    throw new StateError(
      'BAD_INPUT',
      `${file} must exist inside the repository (copy it under project-docs/ first).`
    );
  }
  state.provided_inputs[artifact] = [
    ...new Set((state.provided_inputs[artifact] || []).concat(rel)),
  ];
  history(state, 'input', `${artifact} <- ${rel}`);
  return store.save(state);
}

function addRef(store, { kind, value }) {
  const state = store.require();
  const key = { jira: 'jira_keys', build: 'builds', run: 'test_runs' }[kind];
  if (!key) throw new StateError('USAGE', 'ref kind must be jira | build | run');
  clean(value, 'ref');
  state.refs[key] = [...new Set(state.refs[key].concat(value))];
  return store.save(state);
}

function cancel(store, { reason }) {
  const state = store.require();
  for (const e of state.executions) {
    if (e.status === 'RUNNING') {
      e.status = 'CANCELLED';
      e.ended_at = now();
      delete e.baseline;
    }
  }
  state.pending = null;
  state.status = 'CANCELLED';
  history(state, 'cancelled', reason || 'stopped by user');
  store.log('decision', 'workflow cancelled: ' + (reason || 'stopped by user'));
  return store.save(state);
}

function finish(store, { summary }) {
  const state = store.require();
  if (state.executions.some((e) => e.status === 'RUNNING')) {
    throw new StateError('ALREADY_RUNNING', 'An execution is still RUNNING.');
  }
  clean(summary, 'summary');
  state.pending = null;
  state.status = 'COMPLETED';
  state.next_recommendation = null;
  history(state, 'finished', summary || 'objective complete');
  store.log('decision', 'workflow completed: ' + (summary || ''));
  return store.save(state);
}

// Called on every /qa-orchestrator start. Approvals never survive a restart: an approved-but-not-
// started proposal is re-opened for approval. An interrupted RUNNING execution is reported.
function resume(store) {
  const state = store.load();
  if (!state) return { state: null, resume_point: 'NO_STATE' };
  let point = state.status;
  if (state.pending && state.pending.approval) {
    state.pending.approval = null;
    state.status = 'AWAITING_APPROVAL';
    history(
      state,
      'approval_reset',
      `${state.pending.id}: approval from a previous session is not carried over`
    );
    store.save(state);
    point = 'AWAITING_APPROVAL';
  }
  const running = state.executions.find((e) => e.status === 'RUNNING');
  if (running) point = 'INTERRUPTED_RUN';
  store.log('decision', `resume ${state.workflow_id} at ${point}`);
  return { state, resume_point: point, running: running || null };
}

module.exports = {
  AGENT_ID,
  STATUSES,
  StateError,
  Store,
  init,
  propose,
  approve,
  reject,
  start,
  complete,
  fail,
  block,
  resolve,
  setFact,
  addInput,
  addRef,
  cancel,
  finish,
  resume,
  actionHash,
};
