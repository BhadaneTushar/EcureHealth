// Scenario-step maintenance for a run folder — kept separate from execution results (step-updates.json).
//
//   node steps.js compare  <run-folder> <id>                 documented steps vs steps observed in the last attempt (heuristic)
//   node steps.js nochange <run-folder> <id>                 record "No change needed"
//   node steps.js propose  <run-folder> <proposal.json>      add a proposal (refused unless the workflow was verified)
//   node steps.js list     <run-folder>                      proposals awaiting approval, original vs proposed
//   node steps.js decide   <run-folder> <id> approve|reject --note "<the user's words>"
//
// Writing approved steps to the sheet: node sheet.js steps <sheet> <tab> <run-folder>/step-updates.json
//
// proposal.json: { id, proposedSteps: ["..."], changes: [{ type, detail, reason }], evidence: ["outputs/..."],
//                  preconditionsAffected?: "...", questions?: ["..."], expectedStillValid: true|false }
// type: outdated | missing | reordered | redundant | wrong-route | wrong-label | wrong-interaction
//
// Maintenance status: No change needed | Update proposed | Update approved | Updated successfully |
//                     Update rejected | Update blocked
const fs = require('fs');
const path = require('path');
const results = require('./results');

const REPO = path.resolve(__dirname, '../../..');
const MAINTENANCE = [
  'No change needed',
  'Update proposed',
  'Update approved',
  'Updated successfully',
  'Update rejected',
  'Update blocked',
];
const CHANGE_TYPES = [
  'outdated',
  'missing',
  'reordered',
  'redundant',
  'wrong-route',
  'wrong-label',
  'wrong-interaction',
];
// Diagnoses where the run never proved the workflow — steps are never rewritten from these.
const UNVERIFIED = new Set([
  'PAGE_NOT_READY',
  'NAVIGATION_FAILURE',
  'SESSION_OR_AUTH_FAILURE',
  'ENVIRONMENT_FAILURE',
  'TEST_DATA_FAILURE',
  'LOCATOR_OR_AUTOMATION_FAILURE',
  'PARTIAL_EXECUTION',
  'UNRESOLVED',
]);

// "1. Open X\n2) Click Y" or "1. Open X 2. Click Y" -> ["Open X", "Click Y"]
function parseSteps(text) {
  const s = String(text || '')
    .replace(/\r\n/g, '\n')
    .trim();
  if (!s) return [];
  const lines = s.includes('\n') ? s.split('\n') : s.split(/\s+(?=(?:step\s*)?\d+[.):]\s)/i);
  return lines
    .map((l) => l.replace(/^\s*(?:[-*•]|(?:step\s*)?\d+\s*[.):])\s*/i, '').trim())
    .filter(Boolean);
}

// Keep the sheet's numbering style when writing proposed steps back.
function formatSteps(steps, originalText) {
  const first =
    String(originalText || '')
      .trim()
      .split('\n')[0] || '';
  const fmt = /^\s*step\s*\d+\s*:/i.test(first)
    ? (i) => `Step ${i}: `
    : /^\s*\d+\)/.test(first)
      ? (i) => `${i}) `
      : /^\s*[-*•]/.test(first)
        ? () => '- '
        : (i) => `${i}. `;
  return steps.map((st, i) => fmt(i + 1) + st).join('\n');
}

const STOP = new Set([
  'the',
  'a',
  'an',
  'to',
  'on',
  'in',
  'of',
  'and',
  'then',
  'button',
  'page',
  'screen',
  'tab',
  'field',
  'for',
  'with',
]);
const tokens = (s) =>
  new Set(
    String(s)
      .toLowerCase()
      .replace(/["'“”‘’`]/g, '')
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w && !STOP.has(w))
  );
const sim = (a, b) => {
  const A = tokens(a);
  const B = tokens(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  return A.size + B.size ? inter / (A.size + B.size - inter) : 1;
};

// Heuristic first pass only — the agent confirms every discrepancy against the UI before proposing.
function compareSteps(documented, observed) {
  const used = new Set();
  const pairs = documented.map((d, i) => {
    let best = -1;
    let score = 0;
    observed.forEach((o, j) => {
      const sc = sim(d, o);
      if (!used.has(j) && sc > score) [best, score] = [j, sc];
    });
    if (score >= 0.5) {
      used.add(best);
      return {
        documented: i + 1,
        observed: best + 1,
        similarity: Number(score.toFixed(2)),
        kind: score === 1 ? 'match' : 'changed',
      };
    }
    return {
      documented: i + 1,
      observed: null,
      similarity: Number(score.toFixed(2)),
      kind: 'not-observed',
    };
  });
  const order = pairs.filter((p) => p.observed).map((p) => p.observed);
  const reordered = order.some((v, i) => i && v < order[i - 1]);
  const missing = observed
    .map((o, j) => ({ observed: j + 1, step: o }))
    .filter((x) => !used.has(x.observed - 1));
  const discrepancy = reordered || missing.length > 0 || pairs.some((p) => p.kind !== 'match');
  return { pairs, missingInSheet: missing, reordered, discrepancy };
}

const fileOf = (dir) => path.join(path.resolve(dir), 'step-updates.json');
function read(dir) {
  const f = fileOf(dir);
  return fs.existsSync(f)
    ? JSON.parse(fs.readFileSync(f, 'utf8'))
    : { schemaVersion: 1, updates: [] };
}
function save(dir, data) {
  const f = fileOf(dir);
  const tmp = `${f}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, f);
}
function scenario(dir, id) {
  const sc = JSON.parse(fs.readFileSync(path.join(path.resolve(dir), 'scenarios.json'), 'utf8'));
  const s = sc.scenarios.find((x) => String(x.id) === String(id));
  if (!s) throw new Error(`scenario ${id} not in scenarios.json`);
  return { s, hasStepsColumn: sc.columns ? sc.columns.steps >= 0 : true };
}
function upsert(dir, entry) {
  const data = read(dir);
  const i = data.updates.findIndex((u) => String(u.id) === String(entry.id));
  if (i >= 0) {
    if (['Updated successfully'].includes(data.updates[i].maintenance))
      throw new Error(
        `${entry.id} was already updated in the sheet — re-read the sheet before proposing again`
      );
    entry.history = [...(data.updates[i].history || []), ...(entry.history || [])];
    data.updates[i] = entry;
  } else data.updates.push(entry);
  save(dir, data);
  return entry;
}
const now = () => new Date().toISOString();

function lastAttempt(r) {
  return r && r.attempts && r.attempts.length ? r.attempts[r.attempts.length - 1] : null;
}

// Was the workflow actually proven on the UI? Pass/Flaky, or a confirmed APPLICATION_FAILURE reached
// after the steps worked — never a timeout, locator problem, blocker or partial run.
function verification(r) {
  if (!r || !results.isComplete(r))
    return { ok: false, reason: 'scenario has no completed result' };
  if (UNVERIFIED.has(r.diagnosis))
    return { ok: false, reason: `workflow not verified (${r.diagnosis}) — flag for manual review` };
  if (r.status === 'Invalid')
    return { ok: false, reason: 'scenario judged Invalid — steps are not maintained' };
  if (!r.verifiedWorkflow)
    return { ok: false, reason: 'the last attempt did not reach the scenario state' };
  const a = lastAttempt(r);
  if (!a || !(a.observedSteps || []).length)
    return {
      ok: false,
      reason: 'no observed steps recorded (use step() in the probe) — flag for manual review',
    };
  if (a.observedSteps.some((s) => s.ok === false))
    return { ok: false, reason: 'an observed step failed' };
  return { ok: true, attempt: a.n, observedSteps: a.observedSteps.map((s) => s.step) };
}

function propose(dir, p) {
  const { s, hasStepsColumn } = scenario(dir, p.id);
  const r = results.open(dir).get(p.id);
  const base = {
    id: s.id,
    title: s.description,
    row: s.row,
    originalText: s.steps,
    originalSteps: parseSteps(s.steps),
    expectedStillValid: p.expectedStillValid,
    questions: p.questions || [],
    preconditionsAffected: p.preconditionsAffected || '',
    executionStatus: r ? r.status : null,
    executionDiagnosis: r ? r.diagnosis : null,
    approval: { status: 'pending' },
    sheetWrite: { status: 'not-started' },
  };
  const v = verification(r);
  const blockedEntry = (reason) =>
    upsert(dir, {
      ...base,
      maintenance: 'Update blocked',
      blockedReason: reason,
      history: [{ at: now(), event: 'blocked', reason }],
    });
  if (!hasStepsColumn) return blockedEntry('tab has no Steps column');
  if (!v.ok) return blockedEntry(v.reason);
  if (typeof p.expectedStillValid !== 'boolean')
    throw new Error('proposal needs expectedStillValid: true|false');
  if (!Array.isArray(p.proposedSteps) || !p.proposedSteps.length)
    throw new Error('proposal needs proposedSteps');
  if (
    !Array.isArray(p.changes) ||
    !p.changes.length ||
    p.changes.some((c) => !CHANGE_TYPES.includes(c.type) || !c.reason)
  )
    throw new Error(`each change needs type (${CHANGE_TYPES.join('|')}) and reason`);
  const ev = p.evidence || [];
  if (!ev.length)
    throw new Error(
      'proposal needs evidence (screenshots / aria snapshots of the verified workflow)'
    );
  const missing = ev.filter((e) => !fs.existsSync(path.resolve(REPO, e)));
  if (missing.length) throw new Error(`evidence not found: ${missing.join(', ')}`);
  const proposedText = formatSteps(p.proposedSteps, s.steps);
  if (parseSteps(proposedText).join('\n') === base.originalSteps.join('\n'))
    return upsert(dir, {
      ...base,
      maintenance: 'No change needed',
      history: [{ at: now(), event: 'no-change' }],
    });
  return upsert(dir, {
    ...base,
    proposedSteps: p.proposedSteps,
    proposedText,
    changes: p.changes,
    evidence: ev,
    verifiedBy: { attempt: v.attempt, observedSteps: v.observedSteps },
    heuristic: compareSteps(base.originalSteps, v.observedSteps),
    maintenance: 'Update proposed',
    history: [{ at: now(), event: 'proposed' }],
  });
}

function nochange(dir, id) {
  const { s } = scenario(dir, id);
  return upsert(dir, {
    id: s.id,
    title: s.description,
    originalText: s.steps,
    maintenance: 'No change needed',
    approval: { status: 'n/a' },
    sheetWrite: { status: 'not-needed' },
    history: [{ at: now(), event: 'no-change' }],
  });
}

// Record the user's decision. Run only after the user answered in the current turn; the note quotes them.
function decide(dir, id, decision, note) {
  if (!['approve', 'reject'].includes(decision))
    throw new Error('decision must be approve or reject');
  if (!note || !note.trim())
    throw new Error("--note with the user's decision is required (approval evidence)");
  const data = read(dir);
  const u = data.updates.find((x) => String(x.id) === String(id));
  if (!u) throw new Error(`no step update for ${id}`);
  if (u.maintenance !== 'Update proposed' && u.maintenance !== 'Update approved')
    throw new Error(`${id} is "${u.maintenance}" — only a proposed update can be decided`);
  const at = now();
  u.approval = { status: decision === 'approve' ? 'approved' : 'rejected', at, note };
  u.maintenance = decision === 'approve' ? 'Update approved' : 'Update rejected';
  (u.history = u.history || []).push({ at, event: u.approval.status, note });
  save(dir, data);
  return u;
}

function argValue(args, flag) {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
}

function main() {
  const [cmd, dir, a, b, ...rest] = process.argv.slice(2);
  if (!cmd || !dir)
    throw new Error('usage: node steps.js compare|nochange|propose|list|decide <run-folder> ...');
  if (cmd === 'compare') {
    const { s } = scenario(dir, a);
    const r = results.open(dir).get(a);
    const at = lastAttempt(r);
    const observed = at ? (at.observedSteps || []).map((x) => x.step) : [];
    return console.log(
      JSON.stringify(
        {
          id: a,
          documented: parseSteps(s.steps),
          observed,
          verification: verification(r),
          ...compareSteps(parseSteps(s.steps), observed),
        },
        null,
        2
      )
    );
  }
  if (cmd === 'nochange') return console.log(`${a}: ${nochange(dir, a).maintenance}`);
  if (cmd === 'propose') {
    const u = propose(dir, JSON.parse(fs.readFileSync(a, 'utf8')));
    return console.log(
      `${u.id}: ${u.maintenance}${u.blockedReason ? ` — ${u.blockedReason}` : ''}`
    );
  }
  if (cmd === 'list') {
    const ups = read(dir).updates.filter((u) => u.maintenance === 'Update proposed');
    if (!ups.length) return console.log('No proposals awaiting approval.');
    return ups.forEach((u) =>
      console.log(
        `\n## ${u.id} — ${u.title}\nOriginal:\n${u.originalText || '(empty)'}\nProposed:\n${u.proposedText}\nChanges:\n${u.changes
          .map((c) => `  - [${c.type}] ${c.detail || ''} — ${c.reason}`)
          .join(
            '\n'
          )}\nExpected result still valid: ${u.expectedStillValid ? 'yes' : 'NO — flag to the author'}\nEvidence: ${u.evidence.join(', ')}${
          u.questions.length ? `\nOpen questions: ${u.questions.join('; ')}` : ''
        }`
      )
    );
  }
  if (cmd === 'decide') {
    const u = decide(dir, a, b, argValue(rest, '--note'));
    return console.log(`${u.id}: ${u.maintenance}`);
  }
  throw new Error(`unknown command ${cmd}`);
}

if (require.main === module)
  try {
    main();
  } catch (e) {
    console.error('ERROR:', e.message);
    process.exit(1);
  }

module.exports = {
  MAINTENANCE,
  parseSteps,
  formatSteps,
  compareSteps,
  verification,
  propose,
  nochange,
  decide,
  read,
};
