'use strict';
// router.js — deterministic next-step routing. Read-only: never writes files.
// Statuses: PROPOSE | BLOCKED | NEED_FACT | UNSUPPORTED | AWAITING_APPROVAL | RUNNING | DONE
const fs = require('fs');
const path = require('path');

const IGNORED = new Set(['.gitkeep', '.DS_Store', 'Thumbs.db']);
const SCAN_LIMIT = 3000;

function scanPath(root, rel, match) {
  const abs = path.join(root, rel);
  const res = { path: rel, files: 0, newest: 0 };
  if (!fs.existsSync(abs)) return res;
  const re = match ? new RegExp(match) : null;
  const stack = [abs];
  let seen = 0;
  while (stack.length && seen < SCAN_LIMIT) {
    const cur = stack.pop();
    let st;
    try {
      st = fs.statSync(cur);
    } catch (_) {
      continue;
    }
    if (st.isDirectory()) {
      for (const e of fs.readdirSync(cur)) stack.push(path.join(cur, e));
      continue;
    }
    seen++;
    const base = path.basename(cur);
    if (IGNORED.has(base) || (re && !re.test(base))) continue;
    res.files++;
    if (st.mtimeMs > res.newest) res.newest = st.mtimeMs;
  }
  return res;
}

// Detect every configured artifact; inputs the user registered (state.provided_inputs) count too.
function scanArtifacts(root, config, state) {
  const out = {};
  for (const [key, def] of Object.entries(config.artifacts)) {
    const provided = ((state && state.provided_inputs) || {})[key] || [];
    const hits = def.paths.map((p) => scanPath(root, p, def.match)).filter((h) => h.files > 0);
    for (const p of provided) {
      const h = scanPath(root, p);
      if (h.files > 0) hits.push(h);
    }
    out[key] = {
      label: def.label,
      present: hits.length > 0,
      files: hits.reduce((n, h) => n + h.files, 0),
      newest: hits.reduce((n, h) => Math.max(n, h.newest), 0),
      paths: hits.map((h) => h.path),
      user_provided: !!def.user_provided,
      producer: def.producer || null,
    };
  }
  return out;
}

function factValue(state, name) {
  const f = ((state && state.facts) || {})[name];
  return f === undefined ? undefined : f.value;
}

// expectation: true/false (equality), "nonempty" (non-empty list), "known" (any real value).
// Returns undefined when the fact has not been established yet.
function factMatches(value, expectation) {
  if (value === undefined) return undefined;
  if (expectation === 'nonempty') return Array.isArray(value) ? value.length > 0 : !!value;
  if (expectation === 'known') return value !== null && value !== '' && value !== false;
  return value === expectation;
}

function fill(template, state) {
  return String(template || '').replace(/\{(\w+)\}/g, (_, k) => {
    const v = factValue(state, k);
    if (v === undefined) return '{' + k + '}';
    return Array.isArray(v) ? v.join(', ') : String(v);
  });
}

// Prerequisite check for one agent. Used by pipeline routing AND for user-selected agents (Case D).
function checkStep(ctx, agentRef, opts = {}) {
  const { registry, config, artifacts, state } = ctx;
  const agent = registry.resolve(agentRef);
  if (!agent) {
    return {
      status: 'UNSUPPORTED',
      reason: `"${agentRef}" is not registered in agent-manifest.yaml (or as a skill-manifest alias).`,
    };
  }
  if (!agent.yaml_exists || !agent.wrapper_exists) {
    const gaps = [];
    if (!agent.yaml_exists) gaps.push('agent YAML ' + agent.yaml + ' missing');
    if (!agent.wrapper_exists) gaps.push('command wrapper ' + agent.wrapper + ' missing');
    return {
      status: 'UNSUPPORTED',
      agent,
      reason: `Cannot invoke ${agent.id}: ${gaps.join(' and ')}.`,
    };
  }
  const step = config.steps[agent.id] || {};
  if (opts.mechanism === 'subagent' && !step.subagent_ok) {
    return {
      status: 'UNSUPPORTED',
      agent,
      reason:
        `${agent.id} is interactive or has external side effects. An isolated subagent cannot reach ` +
        'the user for its own approval gates, so it must run with mechanism "inline".',
    };
  }
  const missing = [];
  const unmetFacts = [];
  const unknownFacts = [];
  const warnings = [];
  const inputs = [];
  const use = (k) =>
    inputs.push({
      artifact: k,
      paths: artifacts[k].paths,
      files: artifacts[k].files,
    });

  for (const key of step.requires || []) {
    if (artifacts[key] && artifacts[key].present) use(key);
    else missing.push(key);
  }
  if (step.requires_any) {
    const ok = step.requires_any.find((g) => g.every((k) => artifacts[k] && artifacts[k].present));
    if (ok) ok.forEach(use);
    else missing.push(step.requires_any.map((g) => g.join('+')).join(' | '));
  }
  // Hard prerequisites already declared for the governance decision gate.
  for (const p of agent.governance_requires) {
    if (!fs.existsSync(path.join(ctx.root, p))) missing.push('path:' + p);
  }
  for (const key of step.recommended || []) {
    if (!(artifacts[key] && artifacts[key].present)) {
      warnings.push(
        `Recommended input "${key}" (${(artifacts[key] || {}).label || key}) is not available — ` +
          'expected results may not trace to approved criteria.'
      );
    }
  }
  for (const [name, exp] of Object.entries(step.facts || {})) {
    const m = factMatches(factValue(state, name), exp);
    if (m === undefined) unknownFacts.push(name);
    else if (!m) unmetFacts.push(name);
  }
  const base = {
    agent,
    step,
    inputs,
    warnings,
    missing,
    unmet_facts: unmetFacts,
    unknown_facts: unknownFacts,
  };
  if (missing.length)
    return {
      ...base,
      status: 'BLOCKED',
      blocker: blockerFor(ctx, { ...base }),
    };
  if (unknownFacts.length)
    return {
      ...base,
      status: 'NEED_FACT',
      blocker: blockerFor(ctx, { ...base }),
    };
  if (unmetFacts.length)
    return {
      ...base,
      status: 'BLOCKED',
      blocker: blockerFor(ctx, { ...base }),
    };
  return { ...base, status: 'OK' };
}

// Turn the first unmet prerequisite into "run the producer agent" or "ask the user".
function blockerFor(ctx, check) {
  const { config, artifacts, state } = ctx;
  const present = (k) => !!(artifacts[k] && artifacts[k].present);
  for (const m of check.missing) {
    if (m.startsWith('path:')) {
      return {
        question: `Required file ${m.slice(5)} is missing for ${check.agent.id}. Please provide or configure it.`,
        missing: m,
        resolvable_by: null,
      };
    }
    const groups = m.split(' | ').map((g) => g.split('+'));
    // If any alternative depends on a user-provided source that is absent, ask for it first.
    for (const g of groups) {
      for (const k of g) {
        const def = config.artifacts[k] || {};
        if (def.user_provided && !present(k) && groups.length === 1) {
          return {
            question: def.ask || `${def.label} is missing — please provide it.`,
            missing: k,
            resolvable_by: null,
          };
        }
      }
    }
    for (const g of groups) {
      const k = g.find((x) => !present(x));
      const def = config.artifacts[k] || {};
      if (def.producer && def.producer !== check.agent.id) {
        const prodCheck = def.producer;
        const sourceGroup = groups.find((gg) =>
          gg.every((x) => (config.artifacts[x] || {}).user_provided)
        );
        if (sourceGroup && !sourceGroup.every(present) && groups.length > 1) {
          const src = config.artifacts[sourceGroup[0]];
          return {
            question: src.ask,
            missing: sourceGroup[0],
            resolvable_by: null,
          };
        }
        return {
          question: `${def.label} is missing. It can be produced by ${prodCheck}.`,
          missing: k,
          resolvable_by: prodCheck,
        };
      }
    }
    return {
      question: `Missing input "${m}" for ${check.agent.id}.`,
      missing: m,
      resolvable_by: null,
    };
  }
  const f = check.unknown_facts[0] || check.unmet_facts[0];
  const def = config.facts[f] || {};
  if (check.unknown_facts.length)
    return {
      question: def.question || `Need fact "${f}".`,
      fact: f,
      discover: def.discover,
    };
  return {
    question:
      `Prerequisite not met: ${f} = ${JSON.stringify(factValue(state, f))}. ${def.question || ''}`.trim(),
    fact: f,
  };
}

function executionsFor(state, entryId) {
  return (state.executions || []).filter(
    (e) => e.entry_id === entryId && e.workflow_id === state.workflow_id
  );
}

function proposalFrom(ctx, entry, check, reason) {
  const { config, state } = ctx;
  const step = check.step;
  const intent = config.intents[state.objective.intent] || {};
  const proposal = {
    entry_id: entry.id,
    agent: check.agent.id,
    name: check.agent.name,
    command: check.agent.command,
    wrapper: check.agent.wrapper,
    mode: entry.mode || step.default_mode || null,
    scope: fill(entry.scope, state) || state.objective.text,
    stage: step.stage || null,
    reason,
    inputs: check.inputs,
    expected_outputs: check.agent.writes_to,
    expects: step.expects || check.agent.description,
    external_writes: step.external_writes || [],
    mechanisms: step.subagent_ok ? ['inline', 'subagent'] : ['inline'],
    warnings: check.warnings,
  };
  if (intent.final_note) proposal.note = intent.final_note;
  return proposal;
}

function route(ctx, opts = {}) {
  const { config, state, artifacts } = ctx;
  const rerun = new Set(opts.rerun || []);
  if (!state || !state.objective) {
    return {
      status: 'BLOCKED',
      blocker: {
        question: 'No objective set. What QA outcome do you want? (run init)',
      },
    };
  }
  const running = (state.executions || []).find((e) => e.status === 'RUNNING');
  if (running) {
    return {
      status: 'RUNNING',
      execution: running,
      note: 'Verify its outputs (complete) or record the failure (fail) before routing further.',
    };
  }
  if (state.pending) return { status: 'AWAITING_APPROVAL', pending: state.pending };

  const intent = config.intents[state.objective.intent];
  if (!intent) {
    return {
      status: 'BLOCKED',
      blocker: {
        question: `Unknown intent "${state.objective.intent}". Valid: ${Object.keys(config.intents).join(', ')}`,
      },
    };
  }

  const skipped = [];
  for (const entry of intent.pipeline) {
    const step = config.steps[entry.step] || {};
    // Conditional entries depend on facts established from earlier results.
    if (entry.when) {
      let undetermined = null;
      let applies = true;
      for (const [name, exp] of Object.entries(entry.when)) {
        const m = factMatches(factValue(state, name), exp);
        if (m === undefined) undetermined = undetermined || name;
        else if (!m) applies = false;
      }
      if (!applies) {
        skipped.push({
          entry_id: entry.id,
          why: 'condition not met: ' + JSON.stringify(entry.when),
        });
        continue;
      }
      if (undetermined) {
        const def = config.facts[undetermined] || {};
        return {
          status: 'NEED_FACT',
          entry_id: entry.id,
          skipped,
          blocker: {
            question: def.question,
            fact: undetermined,
            discover: def.discover,
          },
        };
      }
    }

    const history = executionsFor(state, entry.id);
    const done = history.filter((e) => e.status === 'COMPLETED');
    const failed = history.filter((e) => e.status === 'FAILED');
    const produced = artifacts[step.produces];
    // A failed attempt may leave partial files behind — they must not count as the step's output.
    const lastFailed = history.length > 0 && history[history.length - 1].status === 'FAILED';
    if (!rerun.has(entry.id) && !rerun.has(entry.step) && !lastFailed) {
      if (done.length) {
        skipped.push({
          entry_id: entry.id,
          why: 'completed in this workflow (' + done[done.length - 1].id + ')',
        });
        continue;
      }
      if (step.kind === 'document' && produced && produced.present) {
        const deps = (step.requires || []).concat(...(step.requires_any || []));
        const stale = deps.some((k) => artifacts[k] && artifacts[k].newest > produced.newest);
        skipped.push({
          entry_id: entry.id,
          why:
            `${produced.label} already present (${produced.paths.join(', ')})` +
            (stale ? ' — NOTE: its inputs are newer; rerun only if the user asks' : ''),
        });
        continue;
      }
    }
    if (failed.length >= config.max_failed_attempts_per_step) {
      return {
        status: 'BLOCKED',
        entry_id: entry.id,
        skipped,
        blocker: {
          question:
            `${entry.step} failed ${failed.length} times in this workflow (last: ${failed[failed.length - 1].failure}). ` +
            'Retry cap reached — how do you want to proceed?',
        },
      };
    }

    const check = checkStep(ctx, entry.step);
    if (check.status === 'UNSUPPORTED')
      return {
        status: 'UNSUPPORTED',
        entry_id: entry.id,
        skipped,
        reason: check.reason,
      };
    if (check.status !== 'OK') {
      return {
        status: check.status,
        entry_id: entry.id,
        agent: entry.step,
        skipped,
        blocker: check.blocker,
      };
    }
    const why = [
      `${intent.label}: the next pipeline step is "${entry.id}".`,
      skipped.length ? `Skipped: ${skipped.map((s) => s.entry_id).join(', ')}.` : '',
      check.inputs.length
        ? `Inputs available: ${check.inputs.map((i) => i.artifact).join(', ')}.`
        : '',
      failed.length
        ? `Previous attempt failed (${failed[failed.length - 1].failure}); this is retry ${failed.length + 1}.`
        : '',
    ]
      .filter(Boolean)
      .join(' ');
    return {
      status: 'PROPOSE',
      proposal: proposalFrom(ctx, entry, check, why),
      skipped,
      alternatives: (intent.optional || []).filter((a) => ctx.registry.resolve(a)),
    };
  }
  return {
    status: 'DONE',
    skipped,
    note:
      intent.final_note ||
      'Every pipeline step for this objective is complete or not applicable. Confirm with the user, then finish.',
  };
}

module.exports = { scanArtifacts, checkStep, route, factMatches, fill };
