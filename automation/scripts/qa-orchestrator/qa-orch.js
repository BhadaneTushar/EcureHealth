#!/usr/bin/env node
'use strict';
/**
 * qa-orch.js — deterministic backbone of the qa-orchestrator agent (Maestro).
 * Discovers agents from the real registries, scans project artifacts, routes the next step,
 * and keeps an approval-bound workflow state in outputs/_system/qa-orchestrator-state.json.
 * It NEVER runs an agent itself — the orchestrator session does that after approval.
 *
 * Usage (repo root):  node automation/scripts/qa-orchestrator/qa-orch.js <command> [--flags]
 *   activate                          governance activation + resume summary (run first, every session)
 *   status | scan | intents           read-only views
 *   registry [--agent X]              list agents / resolve id, alias command, or persona name
 *   init --objective "..." --intent I [--project P] [--new]
 *   recommend [--rerun a,b]           next step for the objective (read-only)
 *   check --agent X [--mechanism M]   prerequisites for any agent (user-selected alternative)
 *   propose [--agent X] [--mode M] [--scope "..."] [--mechanism inline|subagent] [--reason "..."]
 *           [--ack-missing "<user's words>"]
 *   approve --proposal P --quote "<user's words>"     reject --proposal P [--reason "..."]
 *   start --proposal P                complete --execution E [--outputs a,b] [--evidence "..."] [--summary "..."]
 *   fail --execution E --reason "..." block --question "..."   resolve --blocker B --answer "..."
 *   fact --name N --value V [--source S]    input --artifact A --path P    ref --kind jira|build|run --value V
 *   cancel [--reason "..."]           finish [--summary "..."]    close
 * Exit codes: 0 ok · 1 usage/internal error · 2 refused by a state/approval rule · 3 unsupported invocation
 */
const fs = require('fs');
const path = require('path');
const registryLib = require('./lib/registry');
const router = require('./lib/router');
const S = require('./lib/state');

const ROOT = process.env.QA_ORCH_ROOT || path.resolve(__dirname, '..', '..', '..');
const CONFIG_PATH = path.join(ROOT, '_sdet', 'config', 'qa-orchestrator.json');
const FLAGS = path.join(ROOT, 'outputs', '_system', 'flags');
const ACTIVE = path.join(FLAGS, '.active-agent');
const ACTIVE_MAX_AGE_MIN = 240;

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) out[key] = true;
      else out[key] = argv[++i];
    } else out._.push(a);
  }
  return out;
}

const list = (v) =>
  v && v !== true
    ? String(v)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

function context(store) {
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const registry = registryLib.load(ROOT);
  const state = store ? store.load() : null;
  return {
    root: ROOT,
    config,
    registry,
    state,
    artifacts: router.scanArtifacts(ROOT, config, state),
  };
}

function print(obj) {
  process.stdout.write(JSON.stringify(obj, null, 2) + '\n');
}

function activeFlag() {
  if (!fs.existsSync(ACTIVE)) return null;
  const ageMin = (Date.now() - fs.statSync(ACTIVE).mtimeMs) / 60000;
  return {
    agent: fs.readFileSync(ACTIVE, 'utf8').trim(),
    age_min: Math.round(ageMin),
    stale: ageMin > ACTIVE_MAX_AGE_MIN,
  };
}

// Take the governance flag only when no other agent holds a fresh one (it is repo-wide and may
// belong to another session or to a delegated run that has not closed yet).
function claimFlag() {
  const cur = activeFlag();
  if (cur && cur.agent !== S.AGENT_ID && !cur.stale) return { claimed: false, held_by: cur };
  fs.mkdirSync(FLAGS, { recursive: true });
  fs.writeFileSync(ACTIVE, S.AGENT_ID);
  if (!cur || cur.agent !== S.AGENT_ID)
    fs.writeFileSync(path.join(FLAGS, '.tool-count-' + S.AGENT_ID), '0');
  return { claimed: true };
}

function summary(ctx, extra = {}) {
  const st = ctx.state;
  if (!st)
    return {
      state: null,
      hint: 'No workflow yet — ask for the objective, then run init.',
      ...extra,
    };
  const mine = st.executions.filter((e) => e.workflow_id === st.workflow_id);
  return {
    workflow_id: st.workflow_id,
    project: st.project,
    objective: st.objective,
    status: st.status,
    stage: st.stage,
    pending: st.pending,
    running: mine.find((e) => e.status === 'RUNNING') || null,
    executions: mine.map((e) => ({
      id: e.id,
      entry_id: e.entry_id,
      agent: e.agent,
      status: e.status,
      outputs: e.outputs,
      failure: e.failure,
    })),
    open_blockers: st.blockers.filter((b) => !b.resolved_at),
    facts: st.facts,
    provided_inputs: st.provided_inputs,
    refs: st.refs,
    next: router.route(ctx),
    ...extra,
  };
}

function buildProposal(ctx, args) {
  const mechanism = args.mechanism && args.mechanism !== true ? args.mechanism : 'inline';
  if (!['inline', 'subagent'].includes(mechanism))
    throw new S.StateError('USAGE', 'mechanism must be inline or subagent');
  const routed = router.route(ctx);
  let proposal;
  if (!args.agent) {
    if (routed.status !== 'PROPOSE') return { refused: routed };
    proposal = { ...routed.proposal };
    const chk = router.checkStep(ctx, proposal.agent, { mechanism });
    if (chk.status === 'UNSUPPORTED') return { unsupported: chk };
  } else {
    const chk = router.checkStep(ctx, args.agent, { mechanism });
    if (chk.status === 'UNSUPPORTED') return { unsupported: chk };
    const same = routed.status === 'PROPOSE' && routed.proposal.agent === chk.agent.id;
    if (chk.status !== 'OK' && !args['ack-missing']) {
      return {
        refused: {
          status: chk.status,
          agent: chk.agent.id,
          blocker: chk.blocker,
          hint: 'Resolve the prerequisite, or re-run with --ack-missing quoting the user if they explicitly accept the gap.',
        },
      };
    }
    proposal = same
      ? { ...routed.proposal }
      : {
          entry_id: 'custom-' + chk.agent.id,
          agent: chk.agent.id,
          name: chk.agent.name,
          command: chk.agent.command,
          wrapper: chk.agent.wrapper,
          mode: chk.agent.via_alias ? null : (chk.step && chk.step.default_mode) || null,
          scope: ctx.state.objective.text,
          stage: (chk.step && chk.step.stage) || null,
          reason: 'User-selected agent.',
          inputs: chk.inputs,
          expected_outputs: chk.agent.writes_to,
          expects: (chk.step && chk.step.expects) || chk.agent.description,
          external_writes: (chk.step && chk.step.external_writes) || [],
          warnings: chk.warnings,
        };
    if (chk.status !== 'OK') {
      proposal.prereq_override = {
        missing: chk.missing.concat(chk.unknown_facts, chk.unmet_facts),
        user_quote: String(args['ack-missing']),
      };
      proposal.warnings = (proposal.warnings || []).concat(
        'Prerequisite gap accepted by the user: ' + chk.blocker.question
      );
    }
  }
  if (args.mode && args.mode !== true) {
    const agent = ctx.registry.resolve(proposal.agent);
    const modes = ctx.registry.modes(agent).map((m) => m.mode);
    if (modes.length && !modes.includes(args.mode)) {
      throw new S.StateError(
        'USAGE',
        `${proposal.agent} has no mode [${args.mode}]. Modes: ${modes.join(', ')}`
      );
    }
    proposal.mode = args.mode;
  }
  if (args.scope && args.scope !== true) proposal.scope = args.scope;
  if (args.reason && args.reason !== true) proposal.reason = args.reason;
  proposal.mechanism = mechanism;
  delete proposal.mechanisms;
  return { proposal };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const cmd = args._[0];
  const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  const store = new S.Store(ROOT, config);

  switch (cmd) {
    case 'activate': {
      const flag = claimFlag();
      const r = S.resume(store);
      store.log('run_start', `activate; resume point ${r.resume_point}`);
      const read = (p) =>
        fs.existsSync(path.join(ROOT, p)) ? fs.readFileSync(path.join(ROOT, p), 'utf8') : null;
      return print(
        summary(context(store), {
          resume_point: r.resume_point,
          governance_flag: flag,
          memory: {
            own: read('outputs/_system/memory/qa-orchestrator.md'),
            shared: read('outputs/_system/memory/shared.md'),
          },
        })
      );
    }
    case 'status':
      return print(
        summary(context(store), {
          resume_point: (store.load() || {}).status || 'NO_STATE',
        })
      );
    case 'scan': {
      const ctx = context(store);
      return print(
        Object.fromEntries(
          Object.entries(ctx.artifacts).map(([k, v]) => [
            k,
            { present: v.present, files: v.files, paths: v.paths },
          ])
        )
      );
    }
    case 'intents':
      return print(
        Object.fromEntries(
          Object.entries(config.intents).map(([k, v]) => [
            k,
            {
              label: v.label,
              pipeline: v.pipeline.map(
                (p) => p.step + (p.when ? ' (if ' + Object.keys(p.when).join(',') + ')' : '')
              ),
              optional: v.optional || [],
            },
          ])
        )
      );
    case 'registry': {
      const reg = registryLib.load(ROOT);
      if (args.agent) {
        const a = reg.resolve(args.agent);
        if (!a) {
          print({
            status: 'UNSUPPORTED',
            reason: `"${args.agent}" is not a registered agent, alias, or persona.`,
          });
          process.exitCode = 3;
          return;
        }
        return print({
          ...a,
          modes: reg.modes(a),
          routing: config.steps[a.id] || null,
        });
      }
      return print({
        total: reg.agents.length,
        agents: reg.list().map((a) => ({
          id: a.id,
          name: a.name,
          command: a.command,
          wrapper_exists: a.wrapper_exists,
          type: a.type,
        })),
        aliases: reg.aliases,
      });
    }
    case 'init':
      S.init(store, {
        objective: args.objective,
        intent: args.intent,
        project: args.project,
        force: !!args.new,
      });
      return print(summary(context(store)));
    case 'recommend': {
      const ctx = context(store);
      return print(router.route(ctx, { rerun: list(args.rerun) }));
    }
    case 'check': {
      const ctx = context(store);
      if (!ctx.state) throw new S.StateError('NO_STATE', 'Run init first.');
      const c = router.checkStep(ctx, args.agent, {
        mechanism: args.mechanism,
      });
      if (c.status === 'UNSUPPORTED') process.exitCode = 3;
      return print({
        status: c.status,
        agent: c.agent && c.agent.id,
        reason: c.reason,
        inputs: c.inputs,
        missing: c.missing,
        blocker: c.blocker,
        warnings: c.warnings,
      });
    }
    case 'propose': {
      const ctx = context(store);
      if (!ctx.state) throw new S.StateError('NO_STATE', 'Run init first.');
      const r = buildProposal(ctx, args);
      if (r.unsupported) {
        store.log('decision', 'unsupported invocation: ' + r.unsupported.reason);
        print({ status: 'UNSUPPORTED', reason: r.unsupported.reason });
        process.exitCode = 3;
        return;
      }
      if (r.refused) {
        print({ status: 'NOT_PROPOSED', route: r.refused });
        process.exitCode = 2;
        return;
      }
      const st = S.propose(store, r.proposal);
      return print({ status: 'AWAITING_APPROVAL', proposal: st.pending });
    }
    case 'approve':
      return print({
        status: 'APPROVED',
        proposal: S.approve(store, {
          proposal: args.proposal,
          quote: args.quote === true ? '' : args.quote,
        }).pending,
      });
    case 'reject':
      S.reject(store, {
        proposal: args.proposal,
        reason: args.reason === true ? '' : args.reason,
      });
      return print({
        status: 'REJECTED',
        note: 'No execution. Ask the user what they want instead.',
      });
    case 'start': {
      const st = S.start(store, { proposal: args.proposal });
      const ex = st.executions[st.executions.length - 1];
      return print({
        status: 'RUNNING',
        execution: {
          id: ex.id,
          agent: ex.agent,
          command: ex.command,
          wrapper: ex.wrapper,
          mode: ex.mode,
          scope: ex.scope,
          mechanism: ex.mechanism,
        },
      });
    }
    case 'complete': {
      const r = S.complete(store, {
        execution: args.execution,
        outputs: list(args.outputs),
        evidence: args.evidence === true ? '' : args.evidence,
        summary: args.summary,
      });
      claimFlag();
      return print({
        status: 'COMPLETED',
        verification: r.verification,
        next: router.route(context(store)),
      });
    }
    case 'fail':
      S.fail(store, {
        execution: args.execution,
        reason: args.reason === true ? '' : args.reason,
      });
      claimFlag();
      return print({ status: 'FAILED', next: router.route(context(store)) });
    case 'block':
      return print({
        status: 'BLOCKED',
        blockers: S.block(store, {
          question: args.question,
          missing: args.missing,
        }).blockers.filter((b) => !b.resolved_at),
      });
    case 'resolve':
      return print({
        status: S.resolve(store, { blocker: args.blocker, answer: args.answer }).status,
      });
    case 'fact':
      S.setFact(store, {
        name: args.name,
        value: args.value === true ? 'true' : args.value,
        source: args.source,
      });
      return print({
        facts: store.load().facts,
        next: router.route(context(store)),
      });
    case 'input':
      S.addInput(store, { artifact: args.artifact, file: args.path });
      return print({ provided_inputs: store.load().provided_inputs });
    case 'ref':
      return print({
        refs: S.addRef(store, { kind: args.kind, value: args.value }).refs,
      });
    case 'cancel':
      return print({ status: S.cancel(store, { reason: args.reason }).status });
    case 'finish':
      return print({
        status: S.finish(store, { summary: args.summary }).status,
      });
    case 'close': {
      store.log(
        'run_end',
        args.summary && args.summary !== true ? args.summary : 'orchestrator session closed'
      );
      const cur = activeFlag();
      if (cur && cur.agent === S.AGENT_ID) fs.unlinkSync(ACTIVE);
      return print({
        closed: true,
        state_status: (store.load() || {}).status || 'NO_STATE',
      });
    }
    default:
      process.stderr.write(fs.readFileSync(__filename, 'utf8').split('*/')[0] + '*/\n');
      process.exitCode = 1;
  }
}

try {
  main();
} catch (e) {
  if (e instanceof S.StateError) {
    print({
      status: 'REFUSED',
      code: e.code,
      message: e.message,
      verification: e.verification,
    });
    process.exitCode = 2;
  } else {
    process.stderr.write('qa-orch error: ' + (e && e.stack ? e.stack : e) + '\n');
    process.exitCode = 1;
  }
}
