#!/usr/bin/env node
/**
 * Tests for the qa-orchestrator backbone (routing, approvals, prerequisites, failures,
 * persistence, resumption) — run from repo root:
 *   node tests/qa-orchestrator/test-qa-orchestrator.js
 *
 * Each case builds a throw-away fixture repo in the OS temp dir (copies of the real
 * registries/config + synthetic artifacts) and drives the real CLI as separate processes,
 * so state persistence between invocations is exercised every step. Never touches the repo.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const CLI = path.join(REPO, 'automation', 'scripts', 'qa-orchestrator', 'qa-orch.js');
let PASS = 0;
let FAIL = 0;
const fixtures = [];

function check(name, cond, detail) {
  if (cond) {
    PASS++;
    console.log(`ok   ${name}`);
  } else {
    FAIL++;
    console.log(`FAIL ${name}${detail ? ' — ' + detail : ''}`);
  }
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function fixture(files = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-orch-'));
  fixtures.push(root);
  for (const d of ['_sdet/agents', '_sdet/config', '_sdet/skills', '.claude/commands']) {
    copyDir(path.join(REPO, d), path.join(root, d));
  }
  for (const [rel, content] of Object.entries(files)) write(root, rel, content);
  return root;
}

function write(root, rel, content = 'synthetic fixture content\n') {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), content);
}

function cli(root, ...args) {
  const r = spawnSync(process.execPath, [CLI, ...args], {
    env: { ...process.env, QA_ORCH_ROOT: root },
    encoding: 'utf8',
  });
  let json = null;
  try {
    json = JSON.parse(r.stdout);
  } catch (_) {
    json = null;
  }
  return { code: r.status, json, stderr: r.stderr };
}

const state = (root) =>
  JSON.parse(
    fs.readFileSync(path.join(root, 'outputs/_system/qa-orchestrator-state.json'), 'utf8')
  );
const jiraFlag = (root) => fs.existsSync(path.join(root, 'outputs/_system/flags/.jira-approved'));

// Run propose → approve → start for the routed step; returns the execution id.
function approveAndStart(root, extra = []) {
  const p = cli(root, 'propose', ...extra).json.proposal;
  cli(root, 'approve', '--proposal', p.id, '--quote', 'Approve and execute');
  return {
    proposal: p,
    exec: cli(root, 'start', '--proposal', p.id).json.execution,
  };
}

// --- Registry discovery ------------------------------------------------------------------
{
  const root = fixture();
  const manifest = fs.readFileSync(path.join(REPO, '_sdet/agents/agent-manifest.yaml'), 'utf8');
  const total = Number(manifest.match(/total_agents:\s*(\d+)/)[1]);
  const reg = cli(root, 'registry').json;
  check(
    'registry: agent count matches manifest total_agents',
    reg.total === total,
    `${reg.total} vs ${total}`
  );
  const alias = cli(root, 'registry', '--agent', 'boundary-test-agent').json;
  check(
    'registry: alias command resolves to destination agent',
    alias.id === 'test-design-agent' &&
      alias.command === '/boundary-test-agent' &&
      alias.wrapper_exists
  );
  check(
    'registry: persona name resolves to id',
    cli(root, 'registry', '--agent', 'Strategist').json.id === 'test-scenario-agent'
  );
  check(
    'registry: alias mangled by Git Bash path conversion still resolves',
    cli(root, 'registry', '--agent', 'C:/Program Files/Git/swagger-agent').json.id ===
      'api-analysis-agent'
  );
  check(
    'registry: unknown agent → exit 3',
    cli(root, 'registry', '--agent', 'ghost-agent').code === 3
  );
}

// --- Case A: new project from transcript + design docs -------------------------------------
const A = fixture({
  'project-docs/transcripts/2026-10-01-discovery-session-1.md': 'Synthetic discovery transcript\n',
  'project-docs/screenshots/scheduling-wireframe.png': 'png-bytes',
});
{
  cli(
    A,
    'init',
    '--objective',
    'Start QA for the scheduling module from discovery docs',
    '--intent',
    'discovery'
  );
  const rec = cli(A, 'recommend').json;
  check(
    'A: first recommendation is mom-agent',
    rec.status === 'PROPOSE' && rec.proposal.agent === 'mom-agent',
    JSON.stringify(rec).slice(0, 200)
  );
  check(
    'A: proposal lists source-docs input',
    rec.proposal.inputs.some((i) => i.artifact === 'source-docs')
  );
  const p = cli(A, 'propose');
  check(
    'A: propose → AWAITING_APPROVAL, nothing executed',
    p.json.status === 'AWAITING_APPROVAL' && state(A).executions.length === 0
  );
  const early = cli(A, 'start', '--proposal', p.json.proposal.id);
  check(
    'A: start without approval is refused',
    early.code === 2 && early.json.code === 'NOT_APPROVED'
  );
  const noQuote = cli(A, 'approve', '--proposal', p.json.proposal.id);
  check(
    'A: approval without the user quote is refused',
    noQuote.code === 2 && noQuote.json.code === 'NO_QUOTE'
  );
}

// --- Case B: approval → only that agent executes → output validated -----------------------
{
  const pid = state(A).pending.id;
  cli(A, 'approve', '--proposal', pid, '--quote', 'Approve and execute');
  const s = cli(A, 'start', '--proposal', pid).json;
  check(
    'B: start after approval → RUNNING mom-agent',
    s.status === 'RUNNING' && s.execution.agent === 'mom-agent'
  );
  check(
    'B: execution carries wrapper for inline invocation',
    s.execution.wrapper === '.claude/commands/mom-agent.md'
  );
  const again = cli(A, 'start', '--proposal', pid);
  check('B: the same approval cannot start a second run', again.code === 2);
  write(A, 'outputs/mom-agent/date-mom/2026-10-01-MOM.md', '# MOM\nDecisions and action items\n');
  const c = cli(A, 'complete', '--execution', s.execution.id, '--summary', 'MOM for session 1');
  check(
    'B: complete verifies the new MOM file',
    c.json.status === 'COMPLETED' &&
      c.json.verification.files.includes('outputs/mom-agent/date-mom/2026-10-01-MOM.md')
  );
  check(
    'B: exactly one execution recorded, for mom-agent',
    state(A).executions.length === 1 && state(A).executions[0].agent === 'mom-agent'
  );
  check(
    'B: next step is user-stories-agent (needs new approval)',
    c.json.next.status === 'PROPOSE' && c.json.next.proposal.agent === 'user-stories-agent'
  );
}

// --- Case C: rejection → no execution, asks what instead ----------------------------------
{
  const p = cli(A, 'propose').json.proposal;
  const r = cli(A, 'reject', '--proposal', p.id, '--reason', 'not now');
  const st = state(A);
  check(
    'C: reject → no new execution',
    r.json.status === 'REJECTED' && st.executions.length === 1 && st.pending === null
  );
  check(
    'C: workflow BLOCKED with a "what instead" question',
    st.status === 'BLOCKED' && st.blockers.some((b) => !b.resolved_at && /instead/.test(b.question))
  );
  check('C: rejected proposal cannot be started', cli(A, 'start', '--proposal', p.id).code === 2);
}

// --- Case D: user selects a different agent ------------------------------------------------
{
  const blocked = cli(A, 'propose', '--agent', 'test-case-agent');
  check(
    'D: alternate agent with unmet prerequisite is not proposed',
    blocked.code === 2 &&
      blocked.json.status === 'NOT_PROPOSED' &&
      blocked.json.route.blocker.resolvable_by === 'test-scenario-agent',
    JSON.stringify(blocked.json).slice(0, 300)
  );
  const alt = cli(A, 'propose', '--agent', 'srs-agent');
  check(
    'D: valid alternate (srs-agent) → AWAITING_APPROVAL',
    alt.json.status === 'AWAITING_APPROVAL' &&
      alt.json.proposal.agent === 'srs-agent' &&
      alt.json.proposal.entry_id === 'custom-srs-agent'
  );
  check(
    'D: rejection blocker resolved by the new proposal',
    state(A).blockers.every((b) => b.resolved_at)
  );
  const bad = cli(A, 'propose', '--agent', 'srs-agent', '--mode', 'ZZ');
  check('D: unknown mode for the agent is refused', bad.code === 2);
}

// --- Case E: missing input → ask, never fabricate ------------------------------------------
{
  const E = fixture();
  cli(E, 'init', '--objective', 'Create stories for billing', '--intent', 'discovery');
  const rec = cli(E, 'recommend').json;
  check(
    'E: no source docs → BLOCKED asking the user',
    rec.status === 'BLOCKED' &&
      rec.blocker.resolvable_by === null &&
      /source documents/i.test(rec.blocker.question)
  );
  const p = cli(E, 'propose');
  check('E: nothing proposed while input is missing', p.code === 2 && state(E).pending === null);
  const bad = cli(
    E,
    'input',
    '--artifact',
    'source-docs',
    '--path',
    'project-docs/transcripts/missing.md'
  );
  check('E: registering a non-existent input is refused', bad.code === 2);
  write(E, 'project-docs/client-documents/billing-brief.md');
  cli(
    E,
    'input',
    '--artifact',
    'source-docs',
    '--path',
    'project-docs/client-documents/billing-brief.md'
  );
  check(
    'E: once provided, mom-agent is proposed',
    cli(E, 'recommend').json.proposal.agent === 'mom-agent'
  );
}

// --- Case F: existing approved stories + AC → no rerun of requirements stages ---------------
{
  const F = fixture({
    'outputs/user-stories-agent/stories.md': '# Stories\n',
    'outputs/acceptance-criteria-agent/ac.md': '# AC\n',
    'project-docs/transcripts/t.md': 'x\n',
  });
  cli(F, 'init', '--objective', 'Design tests for scheduling', '--intent', 'test-design');
  const rec = cli(F, 'recommend').json;
  check(
    'F: skips user-stories-agent, proposes test-scenario-agent',
    rec.status === 'PROPOSE' && rec.proposal.agent === 'test-scenario-agent'
  );
  check(
    'F: skip reason recorded',
    rec.skipped.some((s) => s.entry_id === 'stories' && /already present/.test(s.why))
  );
  check('F: no AC warning when AC exists', rec.proposal.warnings.length === 0);
  const forced = cli(F, 'recommend', '--rerun', 'stories').json;
  check(
    'F: explicit rerun request re-proposes user-stories-agent',
    (forced.proposal || {}).agent === 'user-stories-agent'
  );
}

// --- Case G/H/K: Jira retest → failed retest reopen → regression ----------------------------
const G = fixture({
  'automation/config/qa-retest-config.json': '{"jira":{"status":"Ready for Testing"}}',
  'outputs/user-stories-agent/stories.md': '# Stories\n',
});
{
  cli(G, 'init', '--objective', 'Retest bugs moved to QA', '--intent', 'retest');
  const need = cli(G, 'recommend').json;
  check(
    'G: asks for Jira ready-for-QA discovery first',
    need.status === 'NEED_FACT' && need.blocker.fact === 'jira_ready_for_qa'
  );
  cli(G, 'fact', '--name', 'jira_ready_for_qa', '--value', '', '--source', 'jira read-only JQL');
  check(
    'G: empty Jira queue → BLOCKED (nothing to retest)',
    cli(G, 'recommend').json.status === 'BLOCKED'
  );
  cli(
    G,
    'fact',
    '--name',
    'jira_ready_for_qa',
    '--value',
    'QA-101,QA-102',
    '--source',
    'jira read-only JQL'
  );
  const rec = cli(G, 'recommend').json;
  check(
    'G: retest-agent recommended for Jira issues',
    rec.status === 'PROPOSE' && rec.proposal.agent === 'retest-agent'
  );
  check(
    'G: proposal flags Jira transition as an external write',
    rec.proposal.external_writes.includes('jira-transition')
  );
  check('G: Jira keys tracked in refs', state(G).refs.jira_keys.includes('QA-101'));
  const { exec } = approveAndStart(G);
  write(G, 'outputs/retest-agent/2026-10-19-retest.xlsx', 'xlsx-bytes');
  check(
    'G: retest run verified',
    cli(G, 'complete', '--execution', exec.id).json.status === 'COMPLETED'
  );
  check('H: approving the agent run never creates the Jira approval flag', !jiraFlag(G));

  const nf = cli(G, 'recommend').json;
  check(
    'H: asks which retests failed and are not yet reopened',
    nf.status === 'NEED_FACT' && nf.blocker.fact === 'reopen_pending'
  );
  cli(G, 'fact', '--name', 'reopen_pending', '--value', 'QA-102', '--source', 'retest results');
  const reopen = cli(G, 'recommend').json;
  check(
    'H: reopen of the SAME issue proposed via retest-agent (no new bug)',
    reopen.proposal.agent === 'retest-agent' &&
      reopen.proposal.entry_id === 'reopen' &&
      /QA-102/.test(reopen.proposal.scope)
  );
  const p = cli(G, 'propose').json.proposal;
  check(
    'H: reopen is not started without approval',
    cli(G, 'start', '--proposal', p.id).json.code === 'NOT_APPROVED'
  );
  cli(G, 'approve', '--proposal', p.id, '--quote', 'Yes, reopen QA-102');
  const ex = cli(G, 'start', '--proposal', p.id).json.execution;
  check('H: still no Jira flag — the agent asks for Jira approval itself', !jiraFlag(G));
  const ext = cli(
    G,
    'complete',
    '--execution',
    ex.id,
    '--evidence',
    'QA-102 reopened with comment and screenshots'
  );
  check('H: external-write step completes on recorded evidence', ext.json.status === 'COMPLETED');

  const kq = cli(G, 'recommend').json;
  check(
    'K: asks which fixes were verified',
    kq.status === 'NEED_FACT' && kq.blocker.fact === 'retest_passed'
  );
  cli(G, 'fact', '--name', 'retest_passed', '--value', 'QA-101');
  const k = cli(G, 'recommend').json;
  check(
    'K: regression scope via traceability impact analysis for the verified fix',
    k.proposal.agent === 'traceability-agent' &&
      k.proposal.mode === 'IA' &&
      /QA-101/.test(k.proposal.scope)
  );
  const kp = cli(G, 'propose').json.proposal;
  check(
    'K: regression is not executed before approval',
    cli(G, 'start', '--proposal', kp.id).code === 2 &&
      state(G).executions.filter((e) => e.agent === 'traceability-agent').length === 0
  );
  cli(G, 'approve', '--proposal', kp.id, '--quote', 'Approve and execute');
  const kx = cli(G, 'start', '--proposal', kp.id).json.execution;
  write(G, 'outputs/traceability-agent/impact-QA-101.md', '# Impact\n');
  cli(G, 'complete', '--execution', kx.id);
  const run = cli(G, 'recommend').json;
  check(
    'K: regression run blocked until scenarios and scenario-runner scripts exist',
    run.status === 'BLOCKED' && run.agent === 'scenario-runner-agent'
  );
  write(G, 'outputs/test-scenario-agent/m1/scenarios.md');
  write(G, 'automation/scripts/scenario-runner/sheet.js', '// fixture\n');
  write(G, 'automation/scripts/scenario-runner/session.js', '// fixture\n');
  const nb = cli(G, 'recommend').json;
  check(
    'K: then asks to confirm the build (never assumed)',
    nb.status === 'NEED_FACT' && nb.blocker.fact === 'build_available'
  );
}

// --- Case I: agent failure / invalid output --------------------------------------------------
{
  const I = fixture({ 'project-docs/transcripts/t1.md': 'x\n' });
  cli(I, 'init', '--objective', 'MOM for session 1', '--intent', 'mom');
  let { exec } = approveAndStart(I);
  const noOut = cli(I, 'complete', '--execution', exec.id);
  check(
    'I: completion without output evidence is refused',
    noOut.code === 2 && noOut.json.code === 'VERIFICATION_FAILED'
  );
  check(
    'I: execution stays RUNNING (not falsely advanced)',
    state(I).executions[0].status === 'RUNNING'
  );
  write(I, 'outputs/mom-agent/date-mom/empty.md', '');
  const empty = cli(I, 'complete', '--execution', exec.id);
  check('I: empty output file is invalid', empty.code === 2 && /empty/.test(empty.json.message));
  const f = cli(I, 'fail', '--execution', exec.id, '--reason', 'agent produced an empty MOM');
  check(
    'I: fail → FAILED and recovery re-proposes the same step',
    f.json.status === 'FAILED' &&
      f.json.next.proposal.agent === 'mom-agent' &&
      /retry 2/.test(f.json.next.proposal.reason)
  );
  ({ exec } = approveAndStart(I));
  cli(I, 'fail', '--execution', exec.id, '--reason', 'Google Docs MCP down');
  const cap = cli(I, 'recommend').json;
  check(
    'I: retry cap reached → BLOCKED, asks the user',
    cap.status === 'BLOCKED' && /Retry cap/.test(cap.blocker.question)
  );
}

// --- Case J: resume after restart ------------------------------------------------------------
{
  const J = fixture({
    'project-docs/transcripts/t1.md': 'x\n',
    'outputs/mom-agent/date-mom/m.md': '# MOM\n',
  });
  cli(J, 'init', '--objective', 'Stories for scheduling', '--intent', 'discovery');
  const p = cli(J, 'propose').json.proposal;
  check('J: completed upstream (MOM) is skipped on routing', p.agent === 'user-stories-agent');
  cli(J, 'approve', '--proposal', p.id, '--quote', 'Approve and execute');
  const act = cli(J, 'activate').json;
  check(
    'J: restart recovers the pending proposal',
    act.resume_point === 'AWAITING_APPROVAL' && act.pending.id === p.id
  );
  check(
    'J: approval is not carried across sessions',
    act.pending.approval === null &&
      cli(J, 'start', '--proposal', p.id).json.code === 'NOT_APPROVED'
  );
  cli(J, 'approve', '--proposal', p.id, '--quote', 'Approve and execute');
  const ex = cli(J, 'start', '--proposal', p.id).json.execution;
  const act2 = cli(J, 'activate').json;
  check(
    'J: interrupted run detected on restart',
    act2.resume_point === 'INTERRUPTED_RUN' && act2.running.id === ex.id
  );
  write(J, 'outputs/user-stories-agent/stories.md', '# Stories\n');
  cli(J, 'complete', '--execution', ex.id);
  const act3 = cli(J, 'activate').json;
  check(
    'J: resumes at the next step (acceptance-criteria-agent)',
    act3.next.proposal && act3.next.proposal.agent === 'acceptance-criteria-agent'
  );
  const dup = cli(J, 'init', '--objective', 'Something else', '--intent', 'mom');
  check(
    'J: init refuses to clobber an active workflow',
    dup.code === 2 && dup.json.code === 'ACTIVE_WORKFLOW'
  );
  cli(J, 'init', '--objective', 'Something else', '--intent', 'mom', '--new');
  check(
    'J: --new archives the previous workflow',
    fs.readdirSync(path.join(J, 'outputs/_system/qa-orchestrator-archive')).length === 1
  );
}

// --- Case L: unsupported invocation ----------------------------------------------------------
{
  const L = fixture({
    'outputs/user-stories-agent/s.md': '# s\n',
    'project-docs/transcripts/t.md': 'x\n',
  });
  cli(L, 'init', '--objective', 'Scenarios', '--intent', 'test-design');
  const ghost = cli(L, 'propose', '--agent', 'ghost-agent');
  check(
    'L: unregistered agent → UNSUPPORTED (exit 3)',
    ghost.code === 3 && ghost.json.status === 'UNSUPPORTED'
  );
  const sub = cli(L, 'propose', '--agent', 'test-scenario-agent', '--mechanism', 'subagent');
  check(
    'L: interactive agent as subagent → UNSUPPORTED',
    sub.code === 3 && /inline/.test(sub.json.reason)
  );
  fs.unlinkSync(path.join(L, '.claude/commands/srs-agent.md'));
  const nowrap = cli(L, 'propose', '--agent', 'srs-agent');
  check(
    'L: missing command wrapper → UNSUPPORTED, nothing pending',
    nowrap.code === 3 && /wrapper/.test(nowrap.json.reason) && state(L).pending === null
  );
  const okSub = cli(L, 'check', '--agent', 'traceability-agent', '--mechanism', 'subagent');
  check('L: read-only agent allowed as subagent', okSub.code === 0 && okSub.json.status === 'OK');
}

// --- Safety ------------------------------------------------------------------------------------
{
  const X = fixture({ 'project-docs/transcripts/t.md': 'x\n' });
  const sec = cli(X, 'init', '--objective', 'login with password=Hunter2!', '--intent', 'mom');
  check(
    'safety: credentials are refused in state',
    sec.code === 2 && sec.json.code === 'SECRET_REJECTED'
  );
  cli(X, 'init', '--objective', 'MOM', '--intent', 'mom');
  const p = cli(X, 'propose').json.proposal;
  cli(X, 'approve', '--proposal', p.id, '--quote', 'Approve and execute');
  const st = state(X);
  st.pending.scope = 'tampered scope';
  fs.writeFileSync(path.join(X, 'outputs/_system/qa-orchestrator-state.json'), JSON.stringify(st));
  check(
    'safety: approval bound to the exact action (changed scope refused)',
    cli(X, 'start', '--proposal', p.id).json.code === 'APPROVAL_MISMATCH'
  );
  write(X, 'outputs/_system/flags/.active-agent', 'mom-agent');
  const act = cli(X, 'activate').json;
  check(
    "safety: activate never overwrites another agent's fresh governance flag",
    act.governance_flag.claimed === false &&
      fs.readFileSync(path.join(X, 'outputs/_system/flags/.active-agent'), 'utf8') === 'mom-agent'
  );
  const log = fs
    .readdirSync(path.join(X, 'outputs/_system/logs'))
    .find((f) => f.endsWith('-qa-orchestrator.jsonl'));
  check('safety: decisions logged to the governance run log', !!log);
}

for (const f of fixtures) fs.rmSync(f, { recursive: true, force: true });
console.log('----');
console.log(`PASS=${PASS} FAIL=${FAIL}`);
process.exit(FAIL ? 1 : 0);
