#!/usr/bin/env node
// Session store for Explorer (exploratory-test-agent): one session-state.json per SBTM session, the single
// source of truth for the charter, live timeline, coverage map, findings and debrief. The three session
// documents are rendered FROM this state after every change, so they always agree.
//
//   node sbtm.js init      <session-dir> <charter-json|@file>   Draft Charter (refuses an existing session)
//   node sbtm.js charter   <session-dir> <charter-json|@file>   revise a Draft charter
//   node sbtm.js approve   <session-dir> --by "<name>"          Draft Charter -> Charter Approved
//   node sbtm.js verify    <session-dir>                        [RS] pre-check: charter exists, valid, runnable
//   node sbtm.js readiness <session-dir> <json|@file>           environment / access readiness record
//   node sbtm.js start     <session-dir> [--bucket setup|test|bug]
//   node sbtm.js note      <session-dir> <json|@file>           chronological note, timestamped NOW
//   node sbtm.js objective <session-dir> <OBJ-id> <status> [--evidence N3]... [--reason "..."]
//   node sbtm.js finding   <session-dir> <json|@file>           add, or update by "id" (F-NN)
//   node sbtm.js pause|block <session-dir> --reason "..."      stops the clock
//   node sbtm.js resume    <session-dir> [--bucket ...]         also recovers an interrupted Active session
//   node sbtm.js end       <session-dir>                        Session Completed
//   node sbtm.js debrief   <session-dir> <json|@file>           PROOF debrief (Completed -> Debriefed)
//   node sbtm.js status|metrics|summary|check|render <session-dir>
//
// <session-dir> is outputs/exploratory-test-agent/session-<id>/. Timestamps always come from the system
// clock — there is no way to back-date a note, so a timeline cannot be reconstructed after the fact.
// Exit codes: 0 ok, 1 refused / check failed, 2 usage error.
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../..');
const STATE = 'session-state.json';

const S = {
  DRAFT: 'Draft Charter',
  APPROVED: 'Charter Approved',
  ACTIVE: 'Session Active',
  PAUSED: 'Session Paused',
  BLOCKED: 'Session Blocked',
  COMPLETED: 'Session Completed',
  DEBRIEFED: 'Debriefed',
};
const DURATIONS = [60, 90, 120];
const BUCKETS = ['test', 'bug', 'setup'];
const BUCKET_LABEL = {
  test: 'Test design & execution',
  bug: 'Bug investigation & reporting',
  setup: 'Session setup',
};
const OBJ = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  explored: 'Explored — Evidence Recorded',
  partial: 'Partially Covered',
  blocked: 'Blocked',
  'not-reached': 'Not Reached',
};
const TOURS = [
  'Feature',
  'Complexity',
  'Money',
  'Landmark',
  'Back Alley',
  'FedEx',
  "Garbage Collector's",
  'Bad-Neighborhood',
  'Museum',
  'Supermodel',
  'Saboteur',
  'All-Nighter',
  'Obsessive-Compulsive',
  'Intellectual',
];
const PRIORITY = ['High', 'Medium', 'Low'];
const REPRO = ['reproduced', 'single-observation'];
const CONFIDENCE = ['High', 'Medium', 'Low'];

class Refused extends Error {}
const refuse = (msg) => {
  throw new Refused(msg);
};

// ---------- storage ----------

const stateFile = (dir) => path.join(path.resolve(dir), STATE);
const idOf = (dir) => {
  const m = path.basename(path.resolve(dir)).match(/^session-([A-Za-z0-9][A-Za-z0-9-]*)$/);
  if (!m) refuse(`session folder must be named session-<id> (letters, digits, dashes): ${dir}`);
  return m[1];
};

function load(dir) {
  const f = stateFile(dir);
  if (!fs.existsSync(f))
    refuse(`no session at ${dir} — create the charter first (sbtm.js init / [NC])`);
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

// Write to a temp file then rename, so an interrupted run never leaves half a JSON file.
function save(dir, state) {
  const f = stateFile(dir);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const tmp = `${f}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, f);
}

function mutate(dir, fn) {
  const state = load(dir);
  const out = fn(state);
  save(dir, state);
  render(dir, state);
  return out;
}

const iso = (ms) => new Date(ms).toISOString();
const transition = (state, to, now, reason) => {
  state.history.push({ ts: iso(now), from: state.status, to, ...(reason ? { reason } : {}) });
  state.status = to;
};

// ---------- guards ----------

// Secrets and identifiers that must never land in notes, findings or reports. Synthetic emails/names are fine.
const SENSITIVE = [
  [/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, 'a JWT / session token'],
  [/\bbearer\s+[A-Za-z0-9._~+/-]{16,}/i, 'a bearer token'],
  [
    /\b(password|passwd|pwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*\S+/i,
    'a credential value',
  ],
  [/\b\d{3}-\d{2}-\d{4}\b/, 'an SSN-shaped number'],
];
function assertClean(obj) {
  const text = JSON.stringify(obj);
  for (const [re, what] of SENSITIVE) {
    if (re.test(text))
      refuse(`input contains ${what} — redact it (synthetic data only, never secrets) and retry`);
  }
}

const str = (v) => typeof v === 'string' && v.trim().length > 0;
const arr = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);
const need = (cond, msg) => cond || refuse(msg);

function tourName(t) {
  const n = String(t || '')
    .replace(/\s+tour$/i, '')
    .trim()
    .toLowerCase();
  return TOURS.find((x) => x.toLowerCase() === n);
}

function validateCharter(c) {
  need(c && typeof c === 'object', 'charter must be a JSON object');
  need(
    str(c.mission) && /^explore\s+.+,\s*with\s+.+,\s*to discover\s+.+/i.test(c.mission.trim()),
    'mission must read "Explore <area>, with <resources>, to discover <information>"'
  );
  for (const k of ['environment', 'portal', 'feature', 'tester'])
    need(str(c[k]), `charter.${k} is required`);
  need(
    DURATIONS.includes(Number(c.durationMin)),
    `durationMin must be 60, 90 or 120 (got ${c.durationMin})`
  );
  // Client-facing environments need explicit, recorded confirmation (QA floor).
  if (/\b(prod|production|stag|staging|uat)\b/i.test(c.environment)) {
    need(
      c.authorization && str(c.authorization.clientFacingConfirmedBy),
      `environment "${c.environment}" is client-facing — record authorization.clientFacingConfirmedBy or target the QA environment`
    );
  }
  need(arr(c.areas).length > 0, 'charter.areas (in scope) needs at least one entry');
  for (const n of arr(c.notAreas))
    need(str(n.area) && str(n.reason), 'every notAreas entry needs area and reason');
  const tours = arr(c.tours);
  need(tours.length >= 1 && tours.length <= 2, 'pick 1-2 tours');
  for (const t of tours) {
    need(
      tourName(t.name),
      `unknown tour "${t.name}" — use the 14-tour catalog (${TOURS.join(', ')})`
    );
    need(str(t.why), `tour "${t.name}" needs a "why" tied to the mission`);
  }
  for (const r of arr(c.risks)) {
    need(
      str(r.risk) && PRIORITY.includes(r.priority) && str(r.basis),
      'every risk needs risk, priority (High/Medium/Low) and basis'
    );
  }
  const objs = arr(c.objectives);
  need(objs.length > 0, 'charter.objectives needs at least one objective');
  for (const o of objs) {
    need(
      str(o.title) && str(o.discover) && str(o.activity) && str(o.evidenceNeeded),
      'every objective needs title, discover (information to find), activity and evidenceNeeded'
    );
  }
  need(arr(c.completionCriteria).length > 0, 'charter.completionCriteria needs at least one entry');
  need(
    arr(c.safety).length > 0,
    'charter.safety (access and data boundaries) needs at least one entry'
  );
  need(
    c.inputs && Array.isArray(c.inputs.used) && Array.isArray(c.inputs.unavailable),
    'charter.inputs needs used[] and unavailable[] (list what was missing, even if empty)'
  );
  for (const u of c.inputs.unavailable)
    need(str(u.input) && str(u.impact), 'every unavailable input needs input and impact');
  assertClean(c);
}

function normalizeCharter(c, prev) {
  const objectives = arr(c.objectives).map((o, i) => {
    const old = prev && prev.find((p) => p.title === o.title);
    return {
      id: o.id || `OBJ-${String(i + 1).padStart(2, '0')}`,
      title: o.title,
      feature: o.feature || null,
      requirement: o.requirement || null,
      scenarioIds: arr(o.scenarioIds),
      risk: o.risk || null,
      surface: o.surface || null,
      discover: o.discover,
      activity: o.activity,
      evidenceNeeded: o.evidenceNeeded,
      status: old ? old.status : OBJ['not-started'],
      evidence: old ? old.evidence : [],
      reason: old ? old.reason : null,
    };
  });
  const charter = {
    ...c,
    durationMin: Number(c.durationMin),
    tours: arr(c.tours).map((t) => ({ name: tourName(t.name), why: t.why })),
  };
  delete charter.objectives;
  return { charter, objectives };
}

// ---------- lifecycle ----------

function init(dir, c, now = Date.now()) {
  const sessionId = idOf(dir);
  if (fs.existsSync(stateFile(dir)))
    refuse(
      `session ${sessionId} already exists — use "charter" to revise a draft, or pick a new id`
    );
  validateCharter(c);
  const { charter, objectives } = normalizeCharter(c);
  const state = {
    schemaVersion: 1,
    sessionId,
    status: S.DRAFT,
    createdAt: iso(now),
    charter: { date: iso(now).slice(0, 10), ...charter },
    objectives,
    approval: null,
    readiness: null,
    timeline: [],
    findings: [],
    debrief: null,
    history: [{ ts: iso(now), from: null, to: S.DRAFT }],
  };
  save(dir, state);
  render(dir, state);
  return state;
}

function reviseCharter(dir, c) {
  return mutate(dir, (s) => {
    need(
      s.status === S.DRAFT,
      `charter is locked once approved (status: ${s.status}) — write a new charter with [NC]`
    );
    validateCharter(c);
    const { charter, objectives } = normalizeCharter(c, s.objectives);
    s.charter = { date: s.charter.date, ...charter };
    s.objectives = objectives;
  });
}

function approve(dir, by, now = Date.now()) {
  return mutate(dir, (s) => {
    need(s.status === S.DRAFT, `only a Draft Charter can be approved (status: ${s.status})`);
    need(str(by), 'approve needs --by "<who approved>"');
    s.approval = { by, ts: iso(now) };
    transition(s, S.APPROVED, now);
  });
}

// [RS] pre-check. Never creates or repairs a charter.
function verify(dir) {
  const s = load(dir);
  const problems = [];
  try {
    validateCharter({ ...s.charter, objectives: s.objectives });
  } catch (e) {
    problems.push(e.message);
  }
  const runnable = [S.APPROVED, S.PAUSED, S.BLOCKED, S.ACTIVE];
  if (!runnable.includes(s.status))
    problems.push(`status is "${s.status}" — runnable states: ${runnable.join(', ')}`);
  if (s.status === S.DRAFT)
    problems.push('charter is not approved yet — get approval before running the session');
  return { ok: problems.length === 0, status: s.status, sessionId: s.sessionId, problems };
}

function readiness(dir, r, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      [S.APPROVED, S.BLOCKED, S.PAUSED].includes(s.status),
      `readiness is recorded before start or while paused/blocked (status: ${s.status})`
    );
    for (const k of ['environment', 'portal', 'access'])
      need(str(r[k]), `readiness.${k} is required`);
    need(
      typeof r.interactive === 'boolean',
      'readiness.interactive must be true or false (can the app actually be driven?)'
    );
    assertClean(r);
    s.readiness = { ...r, problems: arr(r.problems), checkedAt: iso(now) };
  });
}

function lastTs(s) {
  return s.timeline.length ? Date.parse(s.timeline[s.timeline.length - 1].ts) : null;
}

function push(s, ev, now) {
  const seq = s.timeline.length + 1;
  s.timeline.push({ seq, ref: `N${seq}`, ts: iso(now), ...ev });
  return `N${seq}`;
}

function bucketOpt(b, fallback) {
  const v = b || fallback;
  need(BUCKETS.includes(v), `bucket must be one of ${BUCKETS.join(', ')}`);
  return v;
}

function start(dir, opts = {}, now = Date.now()) {
  return mutate(dir, (s) => {
    need(s.status === S.APPROVED, `start needs an approved charter (status: ${s.status})`);
    need(s.readiness, 'record environment readiness first (sbtm.js readiness)');
    need(
      s.readiness.interactive === true,
      'readiness says the application cannot be driven — record a blocker with "block" instead of starting'
    );
    push(s, { kind: 'start', bucket: bucketOpt(opts.bucket, 'setup'), onCharter: true }, now);
    transition(s, S.ACTIVE, now);
  });
}

function stopClock(kind, to) {
  return (dir, reason, now = Date.now()) =>
    mutate(dir, (s) => {
      const from = kind === 'block' ? [S.ACTIVE, S.APPROVED, S.PAUSED] : [S.ACTIVE];
      need(from.includes(s.status), `${kind} is not valid from "${s.status}"`);
      need(str(reason), `${kind} needs --reason "..."`);
      assertClean({ reason });
      const last = s.timeline.filter((e) => e.kind === 'note').pop();
      push(s, { kind, reason, lastActivity: last ? last.action || last.observed : null }, now);
      transition(s, to, now, reason);
    });
}
const pause = stopClock('pause', S.PAUSED);
const block = stopClock('block', S.BLOCKED);

function resume(dir, opts = {}, now = Date.now()) {
  return mutate(dir, (s) => {
    if (s.status === S.ACTIVE) {
      // The previous run died while the clock was running. The gap since the last recorded event is unknown
      // time: stop the clock at that event, never count the gap as measured.
      const at = lastTs(s);
      push(
        s,
        {
          kind: 'interrupted',
          untrackedMs: now - at,
          reason: 'run interrupted — gap since last recorded event not tracked',
        },
        at
      );
    } else {
      need(
        [S.PAUSED, S.BLOCKED].includes(s.status),
        `resume is valid from Paused/Blocked (status: ${s.status})`
      );
    }
    const started = s.timeline.some((e) => e.kind === 'start');
    if (!started) {
      need(
        s.readiness && s.readiness.interactive === true,
        'still blocked before start — update readiness (interactive: true) first'
      );
      push(s, { kind: 'start', bucket: bucketOpt(opts.bucket, 'setup'), onCharter: true }, now);
    } else {
      const prev = s.timeline.filter((e) => e.bucket).pop();
      push(
        s,
        {
          kind: 'resume',
          bucket: bucketOpt(opts.bucket, prev ? prev.bucket : 'test'),
          onCharter: true,
        },
        now
      );
    }
    transition(s, S.ACTIVE, now);
  });
}

function end(dir, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      [S.ACTIVE, S.PAUSED].includes(s.status),
      `end is valid from Active/Paused (status: ${s.status}); a Blocked session stays Blocked`
    );
    push(s, { kind: 'end' }, now);
    // Objectives never worked on are Not Reached; in-progress ones keep their evidence as Partially Covered.
    for (const o of s.objectives) {
      if (o.status === OBJ['not-started'])
        Object.assign(o, { status: OBJ['not-reached'], reason: 'not reached within the timebox' });
      if (o.status === OBJ['in-progress']) {
        const observed = s.timeline
          .filter((e) => e.kind === 'note' && e.objective === o.id && e.noteKind === 'observation' && e.observed)
          .map((e) => e.ref);
        o.evidence = [...new Set([...o.evidence, ...observed])];
        Object.assign(
          o,
          o.evidence.length
            ? { status: OBJ.partial, reason: 'session ended while in progress' }
            : { status: OBJ['not-reached'], reason: 'session ended before evidence was recorded' }
        );
      }
    }
    transition(s, S.COMPLETED, now);
  });
}

// ---------- notes, coverage, findings ----------

function evidencePaths(dir, list) {
  for (const p of arr(list)) {
    const abs = [path.resolve(dir, p), path.resolve(REPO, p)].find((x) => fs.existsSync(x));
    need(
      abs,
      `evidence file not found: ${p} — reference only files that exist (never invent artifacts)`
    );
  }
  return arr(list);
}

function note(dir, n, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      s.status === S.ACTIVE,
      `notes are captured live during an active session only (status: ${s.status})`
    );
    need(str(n.action) || str(n.observed), 'a note needs action and/or observed');
    need(
      !n.kind || ['observation', 'assumption', 'hypothesis'].includes(n.kind),
      'kind is observation | assumption | hypothesis'
    );
    if (n.objective)
      need(
        s.objectives.some((o) => o.id === n.objective),
        `unknown objective ${n.objective}`
      );
    if (n.onCharter === false)
      need(str(n.offCharterReason), 'an off-charter note needs offCharterReason');
    if (n.finding)
      need(
        s.findings.some((f) => f.id === n.finding),
        `unknown finding ${n.finding}`
      );
    assertClean(n);
    const prev = s.timeline.filter((e) => e.bucket).pop();
    const ev = {
      kind: 'note',
      noteKind: n.kind || 'observation',
      bucket: bucketOpt(n.bucket, prev ? prev.bucket : 'test'),
      onCharter: n.onCharter !== false,
      objective: n.objective || null,
      surface: n.surface || null,
      action: n.action || null,
      data: n.data || null,
      observed: n.observed || null,
      expected: n.expected || null,
      expectedSource: n.expectedSource || null,
      evidence: evidencePaths(dir, n.evidence),
      finding: n.finding || null,
      next: n.next || null,
      offCharterReason: n.offCharterReason || null,
      scenarioGap: n.scenarioGap || null,
      crossPortal: n.crossPortal === true,
    };
    const ref = push(s, ev, now);
    if (ev.objective) {
      const o = s.objectives.find((x) => x.id === ev.objective);
      if (o.status === OBJ['not-started']) o.status = OBJ['in-progress'];
    }
    const t = metrics(s, now);
    return {
      ref,
      elapsedMin: t.time.activeMin,
      remainingMin: t.time.remainingMin,
      overTimebox: t.time.remainingMin < 0,
    };
  });
}

function objective(dir, id, key, opts = {}, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      [S.ACTIVE, S.PAUSED, S.BLOCKED, S.COMPLETED].includes(s.status),
      `objectives are updated during or right after a session (status: ${s.status})`
    );
    const o = s.objectives.find((x) => x.id === id);
    need(o, `unknown objective ${id}`);
    const status = OBJ[key];
    need(status, `status must be one of ${Object.keys(OBJ).join(', ')}`);
    const ev = arr(opts.evidence);
    for (const r of ev) {
      const n = s.timeline.find((e) => e.ref === r && e.kind === 'note');
      need(n, `evidence ${r} is not a recorded note`);
    }
    const all = [...new Set([...o.evidence, ...ev])];
    if (key === 'explored' || key === 'partial') {
      // A visit is not coverage: the evidence must be observations recorded against this objective.
      need(
        all.length > 0,
        `${status} needs --evidence <note ref> pointing at recorded observations`
      );
      need(
        all.some((r) => {
          const n = s.timeline.find((e) => e.ref === r);
          return n.objective === id && n.noteKind === 'observation' && str(n.observed);
        }),
        `${status} needs at least one observation note (with "observed") recorded against ${id}`
      );
    }
    if (key === 'blocked' || key === 'not-reached')
      need(str(opts.reason), `${status} needs --reason`);
    Object.assign(o, {
      status,
      evidence: all,
      reason: opts.reason || o.reason,
      updatedAt: iso(now),
    });
  });
}

function validateFinding(s, f) {
  need(['Bug', 'Issue'].includes(f.type), 'type must be exactly "Bug" or "Issue"');
  need(str(f.title), 'finding needs a title');
  const notes = arr(f.notes);
  need(notes.length > 0, 'finding needs notes: [refs of the session notes where it was observed]');
  for (const r of notes)
    need(
      s.timeline.some((e) => e.ref === r && e.kind === 'note'),
      `note ${r} not found in the timeline`
    );
  if (f.objective)
    need(
      s.objectives.some((o) => o.id === f.objective),
      `unknown objective ${f.objective}`
    );
  if (f.type === 'Bug') {
    for (const k of [
      'surface',
      'expected',
      'expectedSource',
      'actual',
      'reproduction',
      'duplicateCheck',
    ]) {
      need(
        str(f[k]),
        `a Bug needs ${k} — if the expected behavior has no source, record it as an Issue`
      );
    }
    need(arr(f.steps).length > 0, 'a Bug needs steps (or an observation trail)');
    need(
      REPRO.includes(f.reproduction),
      `reproduction must be ${REPRO.join(' | ')} — a defect that could not be reproduced stays an Issue`
    );
    if (f.reproduction === 'single-observation')
      need(str(f.reproNote), 'single-observation needs reproNote (why it was not repeated)');
    const observed = notes.some((r) => {
      const n = s.timeline.find((e) => e.ref === r);
      return n.noteKind === 'observation' && str(n.observed);
    });
    need(
      observed,
      'a Bug must link at least one observation note with "observed" text — assumptions are Issues'
    );
    if (f.severity || f.priority) {
      if (f.severity) need(/^S[0-3]\b/.test(f.severity), 'severity uses S0-S3 (shared.md)');
      if (f.priority) need(/^P[1-4]\b/.test(f.priority), 'priority uses P1-P4 (shared.md)');
      need(
        str(f.severityBasis),
        'severity/priority need severityBasis — omit them rather than guess'
      );
    }
  } else {
    need(
      str(f.uncertainty) && str(f.nextAction),
      'an Issue needs uncertainty (what is unknown) and nextAction'
    );
  }
  assertClean(f);
}

function finding(dir, f, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      [S.ACTIVE, S.PAUSED, S.BLOCKED, S.COMPLETED].includes(s.status),
      `findings are recorded during or right after a session (status: ${s.status})`
    );
    if (f.id) {
      const cur = s.findings.find((x) => x.id === f.id);
      need(cur, `unknown finding ${f.id}`);
      const next = { ...cur, ...f, history: cur.history };
      validateFinding(s, next);
      if (next.type !== cur.type) {
        need(
          str(f.reclassifyReason),
          `changing ${cur.type} -> ${next.type} needs reclassifyReason`
        );
        next.history = [
          ...cur.history,
          { ts: iso(now), from: cur.type, to: next.type, reason: f.reclassifyReason },
        ];
      }
      delete next.reclassifyReason;
      Object.assign(cur, next, { updatedAt: iso(now) });
      return { id: cur.id, updated: true };
    }
    const dup = s.findings.find(
      (x) =>
        x.title.trim().toLowerCase() ===
        String(f.title || '')
          .trim()
          .toLowerCase()
    );
    need(
      !dup,
      `finding "${f.title}" already exists as ${dup && dup.id} — update it by id instead of adding a duplicate`
    );
    validateFinding(s, f);
    const id = `F-${String(s.findings.length + 1).padStart(2, '0')}`;
    const rec = {
      id,
      ...f,
      notes: arr(f.notes),
      steps: arr(f.steps),
      scenarioIds: arr(f.scenarioIds),
      createdAt: iso(now),
      history: [],
    };
    delete rec.reclassifyReason;
    s.findings.push(rec);
    return { id, updated: false };
  });
}

function debrief(dir, d, now = Date.now()) {
  return mutate(dir, (s) => {
    need(
      [S.COMPLETED, S.PAUSED, S.BLOCKED].includes(s.status),
      `debrief needs a completed, paused or blocked session (status: ${s.status})`
    );
    for (const k of ['past', 'results', 'obstacles', 'outlook'])
      need(arr(d[k]).length > 0, `debrief.${k} is required`);
    need(
      CONFIDENCE.includes(d.confidence) && str(d.confidenceWhy),
      'debrief needs confidence (High/Medium/Low) and confidenceWhy'
    );
    if (d.confidence === 'High') {
      const m = metrics(s, now);
      need(
        m.objectives.explored === m.objectives.total &&
          m.time.untrackedMin === 0 &&
          s.status === S.COMPLETED,
        'High confidence needs a completed session with every objective Explored — Evidence Recorded and no untracked time; ' +
          'a clean bug list alone is not a reason for High'
      );
    }
    assertClean(d);
    s.debrief = { ...d, interim: s.status !== S.COMPLETED, ts: iso(now) };
    if (s.status === S.COMPLETED) transition(s, S.DEBRIEFED, now);
  });
}

// ---------- metrics ----------

// Largest-remainder rounding: integer percentages that always sum to exactly 100.
function pct(parts) {
  const total = Object.values(parts).reduce((a, b) => a + b, 0);
  if (!total) return null;
  const raw = Object.entries(parts).map(([k, v]) => [k, (v * 100) / total]);
  const out = Object.fromEntries(raw.map(([k, v]) => [k, Math.floor(v)]));
  let left = 100 - Object.values(out).reduce((a, b) => a + b, 0);
  for (const [k] of [...raw].sort((a, b) => (b[1] % 1) - (a[1] % 1))) {
    if (left-- <= 0) break;
    out[k] += 1;
  }
  return out;
}

const min = (ms) => Math.round(ms / 600) / 100;

function metrics(s, now = Date.now()) {
  const bucket = { test: 0, bug: 0, setup: 0 };
  const charter = { on: 0, off: 0 };
  let running = false;
  let cur = null;
  let prevTs = null;
  let paused = 0;
  let untracked = 0;
  let firstStart = null;
  let endTs = null;
  for (const e of s.timeline) {
    const ts = Date.parse(e.ts);
    if (running) {
      bucket[cur.bucket] += ts - prevTs;
      charter[cur.onCharter ? 'on' : 'off'] += ts - prevTs;
    } else if (prevTs !== null && firstStart !== null) {
      paused += ts - prevTs;
    }
    if (e.kind === 'interrupted') {
      untracked += e.untrackedMs;
    }
    if (e.kind === 'start' || e.kind === 'resume') {
      if (e.kind === 'start' && firstStart === null) firstStart = ts;
      running = true;
      cur = { bucket: e.bucket, onCharter: e.onCharter !== false };
    } else if (e.kind === 'note') {
      cur = { bucket: e.bucket, onCharter: e.onCharter };
    } else if (['pause', 'block', 'end', 'interrupted'].includes(e.kind)) {
      running = false;
      if (e.kind === 'end') endTs = ts;
    }
    prevTs = ts;
  }
  if (running && prevTs !== null) {
    bucket[cur.bucket] += now - prevTs;
    charter[cur.onCharter ? 'on' : 'off'] += now - prevTs;
  }
  // The resume after an interruption is stamped later than the interrupted marker: that span is untracked, not paused.
  paused = Math.max(0, paused - untracked);
  const active = bucket.test + bucket.bug + bucket.setup;
  const counts = {};
  for (const label of Object.values(OBJ))
    counts[label] = s.objectives.filter((o) => o.status === label).length;
  const total = s.objectives.length;
  const explored = counts[OBJ.explored];
  const notes = s.timeline.filter((e) => e.kind === 'note');
  const bugs = s.findings.filter((f) => f.type === 'Bug');
  const issues = s.findings.filter((f) => f.type === 'Issue');
  return {
    time: {
      plannedMin: s.charter.durationMin,
      activeMin: min(active),
      pausedMin: min(paused),
      untrackedMin: min(untracked),
      remainingMin: min(s.charter.durationMin * 60000 - active),
      startedAt: firstStart ? iso(firstStart) : null,
      endedAt: endTs ? iso(endTs) : null,
      bucketMin: { test: min(bucket.test), bug: min(bucket.bug), setup: min(bucket.setup) },
      bucketPct: pct(bucket),
      charterMin: { on: min(charter.on), off: min(charter.off) },
      charterPct: pct(charter),
      basis:
        'denominator = active (unpaused) elapsed time; paused and untracked time are excluded and reported separately',
    },
    objectives: {
      total,
      explored,
      partial: counts[OBJ.partial],
      blocked: counts[OBJ.blocked],
      notReached: counts[OBJ['not-reached']],
      inProgress: counts[OBJ['in-progress']],
      notStarted: counts[OBJ['not-started']],
      coveragePct: total ? Math.round((explored * 100) / total) : null,
      basis: `objective coverage = ${explored} Explored — Evidence Recorded / ${total} charter objectives × 100`,
    },
    findings: {
      bugs: bugs.length,
      issues: issues.length,
      followUpReady:
        bugs.length +
        issues.filter((f) =>
          arr(f.notes).some((r) => (notes.find((n) => n.ref === r) || {}).evidence?.length)
        ).length,
      openQuestions: issues.length + arr(s.charter.questions).length,
    },
    notes: notes.length,
    scenarioGaps: notes.filter((n) => n.scenarioGap).length,
    crossPortal: notes.filter((n) => n.crossPortal).length,
  };
}

// ---------- rendering ----------

const docNames = (id) => ({
  charter: `charter-session-${id}.md`,
  notes: `session-notes-session-${id}.md`,
  debrief: `debrief-session-${id}.md`,
});
const list = (xs, f = (x) => x) =>
  arr(xs).length
    ? arr(xs)
        .map((x) => `- ${f(x)}`)
        .join('\n')
    : '- none';
const cell = (v) =>
  v == null || v === '' ? '—' : String(v).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const fmtPct = (p, k) => (p ? `${p[k]}%` : 'unavailable');

function header(s) {
  return [
    `| Field | Value |`,
    `|---|---|`,
    `| Session ID | ${s.sessionId} |`,
    `| Status | ${s.status} |`,
    `| Mission | ${cell(s.charter.mission)} |`,
    `| Environment | ${cell(s.charter.environment)} |`,
    `| Portal / module / feature | ${cell(s.charter.portal)} / ${cell(s.charter.module)} / ${cell(s.charter.feature)} |`,
    `| Planned duration | ${s.charter.durationMin} min |`,
    `| Tester | ${cell(s.charter.tester)} |`,
    `| Date | ${s.charter.date} |`,
  ].join('\n');
}

function objectiveTable(s, full) {
  const head = full
    ? '| ID | Objective | Feature / requirement | Scenarios | Risk | Surface | Discover | Activity | Evidence needed | Status |\n|---|---|---|---|---|---|---|---|---|---|'
    : '| ID | Objective | Status | Evidence | Reason |\n|---|---|---|---|---|';
  const rows = s.objectives.map((o) =>
    full
      ? `| ${o.id} | ${cell(o.title)} | ${cell([o.feature, o.requirement].filter(Boolean).join(' / '))} | ${cell(o.scenarioIds.join(', '))} | ${cell(o.risk)} | ${cell(o.surface)} | ${cell(o.discover)} | ${cell(o.activity)} | ${cell(o.evidenceNeeded)} | ${o.status} |`
      : `| ${o.id} | ${cell(o.title)} | ${o.status} | ${cell(o.evidence.join(', '))} | ${cell(o.reason)} |`
  );
  return [head, ...rows].join('\n');
}

function renderCharter(s) {
  const c = s.charter;
  return `# Exploratory Charter — ${s.sessionId}

${header(s)}

## Mission
${c.mission}

## Scope
**Areas (in scope)**
${list(c.areas)}

**Not areas (out of scope)**
${list(c.notAreas, (n) => `${n.area} — ${n.reason}`)}

## Tours
${list(c.tours, (t) => `**${t.name} Tour** — ${t.why}`)}

## Risks (qualitative priority)
${list(c.risks, (r) => `[${r.priority}] ${r.risk} — basis: ${r.basis}${r.evidence ? ` (evidence: ${r.evidence})` : ''}`)}

## Scenario / coverage gaps targeted
${list(c.scenarioGaps)}

## Known defects in area
${list(c.knownDefects)}

## Exploration map (objectives)
${objectiveTable(s, true)}

## Test data & resources (synthetic only)
${list(c.testData)}

## Completion criteria
${list(c.completionCriteria)}

## Safety & access boundaries
${list(c.safety)}

## Inputs
**Used:** ${arr(c.inputs.used).join(', ') || 'none'}

**Unavailable:**
${list(c.inputs.unavailable, (u) => `${u.input} — impact: ${u.impact}`)}

## Limitations & open questions
${list([...arr(c.limitations), ...arr(c.questions).map((q) => `Question: ${q}`)])}

## Expected artifacts
- ${docNames(s.sessionId).charter}
- ${docNames(s.sessionId).notes}
- ${docNames(s.sessionId).debrief}

## Approval
${s.approval ? `Approved by ${s.approval.by} at ${s.approval.ts}` : 'Not approved — the session must not start until this charter is approved.'}
`;
}

function noteLine(e) {
  if (e.kind !== 'note') {
    const why = e.reason ? ` — ${e.reason}` : '';
    const extra =
      e.kind === 'interrupted'
        ? ` (untracked ${min(e.untrackedMs)} min)`
        : e.bucket
          ? ` [${e.bucket}]`
          : '';
    return `- **${e.ref}** ${e.ts} — _${e.kind.toUpperCase()}_${extra}${why}`;
  }
  const bits = [
    `- **${e.ref}** ${e.ts} · ${e.bucket} · ${e.onCharter ? 'on-charter' : `OFF-charter (${e.offCharterReason})`}${e.objective ? ` · ${e.objective}` : ''}${e.noteKind !== 'observation' ? ` · _${e.noteKind}_` : ''}`,
    e.surface && `  - Surface: ${e.surface}`,
    e.action && `  - Action: ${e.action}`,
    e.data && `  - Data: ${e.data}`,
    e.observed && `  - Observed: ${e.observed}`,
    e.expected &&
      `  - Expected: ${e.expected}${e.expectedSource ? ` (source: ${e.expectedSource})` : ' (source: not established)'}`,
    e.evidence.length && `  - Evidence: ${e.evidence.join(', ')}`,
    e.finding && `  - Finding: ${e.finding}`,
    e.scenarioGap && `  - Scenario gap: ${e.scenarioGap}`,
    e.crossPortal && `  - Cross-portal / cross-module observation`,
    e.next && `  - Next: ${e.next}`,
  ];
  return bits.filter(Boolean).join('\n');
}

function bugBlock(f, env) {
  return `### ${f.id} — ${f.title} (Bug)
- Surface: ${f.surface}
- Environment / build: ${cell(f.environment || env)} / ${cell(f.build)}
- Preconditions: ${cell(f.preconditions)}
- Steps / observation trail:
${arr(f.steps)
  .map((x, i) => `  ${i + 1}. ${x}`)
  .join('\n')}
- Expected: ${f.expected} (source: ${f.expectedSource})
- Actual: ${f.actual}
- Reproduction: ${f.reproduction}${f.reproNote ? ` — ${f.reproNote}` : ''}
- Test data: ${cell(f.data)}
- Objective / scenarios: ${cell(f.objective)} / ${cell(arr(f.scenarioIds).join(', '))}
- Notes: ${arr(f.notes).join(', ')} · Evidence: ${cell(arr(f.evidence).join(', '))}
- Duplicate check: ${f.duplicateCheck}${arr(f.duplicates).length ? ` (possible duplicates: ${arr(f.duplicates).join(', ')})` : ''}
- Impact: ${cell(f.impact)}${f.severity || f.priority ? ` · ${[f.severity, f.priority].filter(Boolean).join(' / ')} (basis: ${f.severityBasis})` : ''}
${f.history.length ? `- Classification history: ${f.history.map((h) => `${h.from}→${h.to} (${h.reason})`).join('; ')}` : ''}`.trim();
}

function issueBlock(f) {
  return `### ${f.id} — ${f.title} (Issue)
- Uncertainty: ${f.uncertainty}
- Impact: ${cell(f.impact)}
- Notes: ${arr(f.notes).join(', ')} · Evidence: ${cell(arr(f.evidence).join(', '))}
- Next action / owner: ${f.nextAction} / ${cell(f.owner)}
${f.history.length ? `- Classification history: ${f.history.map((h) => `${h.from}→${h.to} (${h.reason})`).join('; ')}` : ''}`.trim();
}

function metricsBlock(s, m) {
  const t = m.time;
  return `| Metric | Value |
|---|---|
| Planned duration | ${t.plannedMin} min |
| Active elapsed | ${t.activeMin} min (${t.startedAt || 'not started'} → ${t.endedAt || 'open'}) |
| Paused / untracked | ${t.pausedMin} min / ${t.untrackedMin} min |
| Test design & execution | ${t.bucketMin.test} min (${fmtPct(t.bucketPct, 'test')}) |
| Bug investigation & reporting | ${t.bucketMin.bug} min (${fmtPct(t.bucketPct, 'bug')}) |
| Session setup | ${t.bucketMin.setup} min (${fmtPct(t.bucketPct, 'setup')}) |
| On-charter / off-charter | ${fmtPct(t.charterPct, 'on')} / ${fmtPct(t.charterPct, 'off')} |
| Objectives explored (evidence) | ${m.objectives.explored}/${m.objectives.total} (${m.objectives.coveragePct ?? 'unavailable'}%) |
| Partially covered / blocked / not reached | ${m.objectives.partial} / ${m.objectives.blocked} / ${m.objectives.notReached} |
| Bugs / Issues | ${m.findings.bugs} / ${m.findings.issues} |
| Findings with follow-up evidence | ${m.findings.followUpReady} |
| Open questions | ${m.findings.openQuestions} |
| Scenario gaps noted | ${m.scenarioGaps} |
| Cross-portal / cross-module observations | ${m.crossPortal} |

Basis: ${t.basis}. Percentages use largest-remainder rounding (each set sums to exactly 100%). ${m.objectives.basis}. This is session coverage only — not application coverage.`;
}

function renderNotes(s, m) {
  const r = s.readiness;
  const bugs = s.findings.filter((f) => f.type === 'Bug');
  const issues = s.findings.filter((f) => f.type === 'Issue');
  const offs = s.timeline.filter((e) => e.kind === 'note' && !e.onCharter);
  const pending = s.objectives.filter((o) => ![OBJ.explored].includes(o.status));
  return `# Session Notes — ${s.sessionId}

${header(s)}

## Charter
${s.charter.mission}

Tours: ${s.charter.tours.map((t) => `${t.name} Tour`).join(', ')}

## Setup & environment readiness
${
  r
    ? `- Environment: ${r.environment}
- Portal / feature: ${r.portal}${r.feature ? ` / ${r.feature}` : ''}
- Access: ${r.access}
- Build / config: ${cell(r.build)}
- Application interaction possible: ${r.interactive ? 'yes' : 'NO — no application testing was executed'}
- Tools: ${cell(arr(r.tools).join(', '))}
- Problems: ${arr(r.problems).join('; ') || 'none'}
- Checked: ${r.checkedAt}`
    : '- Not recorded yet'
}

## Test Notes (chronological, captured live)
${s.timeline.length ? s.timeline.map(noteLine).join('\n') : '- No session activity recorded.'}

## Bugs
${bugs.length ? bugs.map((f) => bugBlock(f, s.charter.environment)).join('\n\n') : 'No Bugs identified during the recorded session.'}

## Issues
${issues.length ? issues.map(issueBlock).join('\n\n') : 'No Issues logged.'}

## Metrics
${metricsBlock(s, m)}

## On-charter / off-charter
${offs.length ? list(offs, (e) => `${e.ref}: ${e.offCharterReason}`) : '- No off-charter activity recorded.'}

## Objective coverage
${objectiveTable(s, false)}

## Data files & evidence
${list([...new Set(s.timeline.flatMap((e) => e.evidence || []))])}

## Limitations & pending work
${list([
  ...arr(s.charter.limitations),
  ...(r && !r.interactive
    ? ['Environment could not be driven — no observations exist for this session.']
    : []),
  ...(m.time.untrackedMin ? [`${m.time.untrackedMin} min untracked after an interruption`] : []),
  ...pending.map((o) => `${o.id} ${o.status}${o.reason ? ` — ${o.reason}` : ''}`),
])}
`;
}

function renderDebrief(s, m) {
  const d = s.debrief;
  const gaps = s.timeline.filter((e) => e.scenarioGap);
  const bugs = s.findings.filter((f) => f.type === 'Bug');
  const issues = s.findings.filter((f) => f.type === 'Issue');
  const notReached = s.objectives.filter((o) =>
    [OBJ['not-reached'], OBJ.blocked, OBJ.partial].includes(o.status)
  );
  return `# Debrief (PROOF) — ${s.sessionId}

${header(s)}
${d.interim ? '\n> Interim debrief — the session is not completed (status above).\n' : ''}
## P — Past
${list(d.past)}

## R — Results
${list(d.results)}

**Findings:** ${
    bugs
      .map((f) => `${f.id} (Bug)`)
      .concat(issues.map((f) => `${f.id} (Issue)`))
      .join(', ') || 'No Bugs or Issues identified during the recorded session.'
  }

## O — Obstacles
${list(d.obstacles)}

## O — Outlook
${list(d.outlook)}

## F — Feelings
Confidence: **${d.confidence}** — ${d.confidenceWhy}

## Final metrics
${metricsBlock(s, m)}

## Objectives
${objectiveTable(s, false)}

## Scripted scenario gaps (for /test-scenario-agent)
${list(gaps, (e) => `${e.ref}: ${e.scenarioGap}`)}

## Recommended follow-up (user-initiated — agents do not hand off automatically)
${list([
  ...(bugs.length
    ? [
        `/bug-report-agent — session ${s.sessionId}, findings ${bugs.map((f) => f.id).join(', ')} (Bugs section of ${docNames(s.sessionId).notes})`,
      ]
    : []),
  ...(gaps.length ? [`/test-scenario-agent — ${gaps.length} scenario gap(s) listed above`] : []),
  ...(issues.length
    ? [`Clarify with the requirements owner — ${issues.map((f) => f.id).join(', ')}`]
    : []),
  ...(notReached.length ? [`[NC] new charter for: ${notReached.map((o) => o.id).join(', ')}`] : []),
])}

## Suggested next charter objectives
${list(arr(d.nextObjectives).length ? d.nextObjectives : notReached.map((o) => `${o.id} ${o.title} (${o.status})`))}
`;
}

function render(dir, state) {
  const s = state || load(dir);
  const m = metrics(s);
  const n = docNames(s.sessionId);
  const out = path.resolve(dir);
  fs.writeFileSync(path.join(out, n.charter), renderCharter(s));
  if (s.timeline.length || s.readiness)
    fs.writeFileSync(path.join(out, n.notes), renderNotes(s, m));
  if (s.debrief) fs.writeFileSync(path.join(out, n.debrief), renderDebrief(s, m));
}

// ---------- check & summary ----------

function check(dir) {
  const s = load(dir);
  const m = metrics(s);
  const n = docNames(s.sessionId);
  const fail = [];
  const expect = [
    ['charter', true],
    ['notes', s.timeline.length > 0 || !!s.readiness],
    ['debrief', !!s.debrief],
  ];
  for (const [k, required] of expect) {
    const f = path.join(path.resolve(dir), n[k]);
    if (!fs.existsSync(f)) {
      if (required) fail.push(`missing ${n[k]}`);
      continue;
    }
    const text = fs.readFileSync(f, 'utf8');
    // Every occurrence of a key row must carry the state's value — one stale copy is a mismatch.
    for (const [label, val] of [
      ['Session ID', s.sessionId],
      ['Status', s.status],
      ['Planned duration', `${s.charter.durationMin} min`],
      ['Environment', cell(s.charter.environment)],
      ['Mission', cell(s.charter.mission)],
    ]) {
      const rows = [...text.matchAll(new RegExp(`^\\| ${label} \\| (.*) \\|$`, 'gm'))].map((x) => x[1]);
      if (!rows.length || rows.some((r) => r !== val)) fail.push(`${n[k]}: ${label} does not match session-state.json`);
    }
    if (k !== 'charter') {
      for (const fd of s.findings) {
        if (!text.includes(`${fd.id}`)) fail.push(`${n[k]}: finding ${fd.id} missing`);
        if (k === 'notes' && !text.includes(`### ${fd.id} — ${fd.title} (${fd.type})`))
          fail.push(`${n[k]}: ${fd.id} not listed as ${fd.type}`);
      }
      if (!text.includes(`| Bugs / Issues | ${m.findings.bugs} / ${m.findings.issues} |`))
        fail.push(`${n[k]}: finding counts stale`);
    }
  }
  const ids = s.findings.map((f) => f.id);
  if (new Set(ids).size !== ids.length) fail.push('duplicate finding ids');
  for (const f of s.findings)
    if (!['Bug', 'Issue'].includes(f.type)) fail.push(`${f.id} is neither Bug nor Issue`);
  for (const p of [m.time.bucketPct, m.time.charterPct]) {
    if (p && Object.values(p).reduce((a, b) => a + b, 0) !== 100)
      fail.push('percentages do not sum to 100');
  }
  for (const o of s.objectives) {
    if ([OBJ.explored, OBJ.partial].includes(o.status) && !o.evidence.length)
      fail.push(`${o.id} marked covered without evidence`);
  }
  if (s.status === S.COMPLETED || s.status === S.DEBRIEFED) {
    if (!s.timeline.some((e) => e.kind === 'end')) fail.push('completed without an end event');
  }
  return { ok: fail.length === 0, failures: fail };
}

function summary(s) {
  const m = metrics(s);
  const t = m.time;
  const by = (label) =>
    s.objectives.filter((o) => o.status === label).map((o) => `${o.id} ${o.title}`);
  const executed = s.timeline.some((e) => e.kind === 'note');
  const n = docNames(s.sessionId);
  const dir = `outputs/exploratory-test-agent/session-${s.sessionId}`;
  const docs = [
    n.charter,
    ...(s.timeline.length || s.readiness ? [n.notes] : []),
    ...(s.debrief ? [n.debrief] : []),
  ];
  return `EXPLORATORY SESSION — ${s.status.toUpperCase()}
=============================
Session ID: ${s.sessionId}
Execution: ${executed ? 'application exploration recorded' : s.status === S.DRAFT || s.status === S.APPROVED ? 'planning only — no testing executed' : 'no observations recorded (blocked / not executed)'}
Charter: ${s.charter.mission}
Target: ${s.charter.environment} · ${s.charter.portal} · ${s.charter.feature}
Tour(s): ${s.charter.tours.map((x) => `${x.name} — ${x.why}`).join('; ')}
Duration: planned ${t.plannedMin} min · active ${t.activeMin} min · paused ${t.pausedMin} · untracked ${t.untrackedMin}

TBS breakdown: Test ${fmtPct(t.bucketPct, 'test')} / Bug ${fmtPct(t.bucketPct, 'bug')} / Setup ${fmtPct(t.bucketPct, 'setup')}
%-on-charter: ${fmtPct(t.charterPct, 'on')} (off-charter: ${fmtPct(t.charterPct, 'off')})

Bugs found: ${m.findings.bugs}${m.findings.bugs ? '' : ' (none identified during the recorded session — not a claim the area is defect-free)'}
Issues logged: ${m.findings.issues}
Covered (evidence): ${by(OBJ.explored).join('; ') || 'none'}
Partially covered: ${by(OBJ.partial).join('; ') || 'none'}
Blocked: ${by(OBJ.blocked).join('; ') || 'none'}
Not reached: ${[...by(OBJ['not-reached']), ...by(OBJ['not-started']), ...by(OBJ['in-progress'])].join('; ') || 'none'}
Cross-portal observations: ${m.crossPortal}
Scenario gaps: ${m.scenarioGaps}

Inputs used: ${arr(s.charter.inputs.used).join(', ') || 'none'}
Inputs unavailable: ${
    arr(s.charter.inputs.unavailable)
      .map((u) => u.input)
      .join(', ') || 'none'
  }
Limitations: ${[...arr(s.charter.limitations), ...(s.readiness ? arr(s.readiness.problems) : [])].join('; ') || 'none'}
Confidence: ${s.debrief ? `${s.debrief.confidence} — ${s.debrief.confidenceWhy}` : 'not debriefed'}

Output:
${docs.map((d) => `- ${dir}/${d}`).join('\n')}
`;
}

// ---------- CLI ----------

function parseArgs(argv) {
  const pos = [];
  const opt = { evidence: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[++i];
      if (k === 'evidence') opt.evidence.push(v);
      else opt[k] = v;
    } else pos.push(a);
  }
  return { pos, opt };
}

function json(arg) {
  if (!arg) refuse('missing JSON argument');
  const raw = arg.startsWith('@') ? fs.readFileSync(arg.slice(1), 'utf8') : arg;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return refuse(`invalid JSON: ${e.message}`);
  }
}

function main(argv) {
  const [cmd, dir, ...rest] = argv;
  const { pos, opt } = parseArgs(rest);
  if (!cmd || !dir) {
    console.error(
      'usage: node sbtm.js <command> <session-dir> [...] — see the header of this file'
    );
    return 2;
  }
  const say = (x) => console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2));
  try {
    switch (cmd) {
      case 'init':
        init(dir, json(pos[0]));
        say(`Draft Charter saved: ${dir}`);
        break;
      case 'charter':
        reviseCharter(dir, json(pos[0]));
        say('Draft Charter revised');
        break;
      case 'approve':
        approve(dir, opt.by);
        say('Charter Approved');
        break;
      case 'verify': {
        const v = verify(dir);
        say(v);
        return v.ok ? 0 : 1;
      }
      case 'readiness':
        readiness(dir, json(pos[0]));
        say('readiness recorded');
        break;
      case 'start':
        start(dir, opt);
        say(`Session Active — timebox ${load(dir).charter.durationMin} min`);
        break;
      case 'note': {
        const r = note(dir, json(pos[0]));
        say(
          `${r.ref} recorded · ${r.elapsedMin}/${load(dir).charter.durationMin} min${r.overTimebox ? ' · TIMEBOX REACHED — wrap up and end the session' : ''}`
        );
        break;
      }
      case 'objective':
        objective(dir, pos[0], pos[1], { evidence: opt.evidence, reason: opt.reason });
        say(`${pos[0]} → ${OBJ[pos[1]]}`);
        break;
      case 'finding':
        say(finding(dir, json(pos[0])));
        break;
      case 'pause':
        pause(dir, opt.reason);
        say('Session Paused');
        break;
      case 'block':
        block(dir, opt.reason);
        say('Session Blocked');
        break;
      case 'resume':
        resume(dir, opt);
        say('Session Active (resumed)');
        break;
      case 'end':
        end(dir);
        say('Session Completed');
        break;
      case 'debrief':
        debrief(dir, json(pos[0]));
        say(`debrief saved — ${load(dir).status}`);
        break;
      case 'status': {
        const s = load(dir);
        const t = metrics(s).time;
        say({
          sessionId: s.sessionId,
          status: s.status,
          activeMin: t.activeMin,
          remainingMin: t.remainingMin,
          objectives: s.objectives.map((o) => `${o.id} ${o.status}`),
        });
        break;
      }
      case 'metrics':
        say(metrics(load(dir)));
        break;
      case 'summary':
        say(summary(load(dir)));
        break;
      case 'render':
        render(dir);
        say('documents rendered');
        break;
      case 'check': {
        const r = check(dir);
        say(
          r.ok
            ? 'CHECK OK — documents agree with session-state.json'
            : `CHECK FAILED\n- ${r.failures.join('\n- ')}`
        );
        return r.ok ? 0 : 1;
      }
      default:
        console.error(`unknown command: ${cmd}`);
        return 2;
    }
    return 0;
  } catch (e) {
    if (e instanceof Refused) {
      console.error(`REFUSED: ${e.message}`);
      return 1;
    }
    throw e;
  }
}

module.exports = {
  STATUSES: S,
  OBJECTIVE_STATUSES: OBJ,
  TOURS,
  DURATIONS,
  Refused,
  init,
  reviseCharter,
  approve,
  verify,
  readiness,
  start,
  pause,
  block,
  resume,
  end,
  note,
  objective,
  finding,
  debrief,
  metrics,
  render,
  check,
  summary,
  load,
  pct,
};

if (require.main === module) process.exit(main(process.argv.slice(2)));
