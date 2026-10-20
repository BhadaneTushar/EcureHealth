// results.json store for a Scenario Runner run folder: incremental, atomic writes, resume, reviewed verdicts.
//
//   node results.js pending <run-folder>                        resume plan: done / incomplete / not started
//   node results.js review  <run-folder> <id> --status <Fail|Unable to Execute|Invalid> --diagnosis <CATEGORY>
//                           --reason "<what the evidence shows>" [--evidence <path>]...
//   node results.js created <run-folder> '<json describing created test data>'
//
// File shape (schemaVersion 2): { schemaVersion, results: [...], createdData: [...] }.
// A legacy plain array (schemaVersion 1) is still read; it is rewritten in the object shape on the next put.
// sheet.js write accepts both shapes.
const fs = require('fs');
const path = require('path');
const { STATUSES, CATEGORIES } = require('./diagnosis');

const REPO = path.resolve(__dirname, '../../..');
const fileOf = (dir) => path.join(path.resolve(dir), 'results.json');

function readFile(file) {
  if (!fs.existsSync(file)) return { schemaVersion: 2, results: [], createdData: [] };
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (Array.isArray(raw)) return { schemaVersion: 1, results: raw, createdData: [] };
  return { schemaVersion: raw.schemaVersion || 1, ...raw, results: raw.results || [], createdData: raw.createdData || [] };
}

// Write to a temp file then rename, so an interrupted run never leaves half a JSON file.
function writeFile(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify({ ...data, schemaVersion: 2 }, null, 2));
  fs.renameSync(tmp, file);
}

const key = (r) => (r.id != null && r.id !== '' ? `id:${r.id}` : `row:${r.row}`);
const isComplete = (r) => !!r && STATUSES.includes(r.status) && r.complete !== false;

function open(dir) {
  const file = fileOf(dir);
  const upsert = (entry) => {
    const data = readFile(file);
    const i = data.results.findIndex((r) => key(r) === key(entry));
    if (i >= 0) data.results[i] = entry;
    else data.results.push(entry);
    writeFile(file, data);
    return entry;
  };
  return {
    file,
    read: () => readFile(file),
    get: (id) => readFile(file).results.find((r) => String(r.id) === String(id)),
    put: upsert,
    // In-progress marker: an interrupted scenario shows up as incomplete and is re-run on resume.
    markStarted(id, meta = {}) {
      const prev = readFile(file).results.find((r) => String(r.id) === String(id));
      return upsert({
        id,
        row: meta.row ?? prev?.row,
        description: meta.title || prev?.description || '',
        role: meta.role || prev?.role || '',
        complete: false,
        startedAt: new Date().toISOString(),
        previous: isComplete(prev) ? { ...prev, previous: undefined } : prev?.previous,
      });
    },
    addCreatedData(item) {
      const data = readFile(file);
      data.createdData.push({ ...item, at: new Date().toISOString() });
      writeFile(file, data);
    },
  };
}

// Which scenarios still need running: not started, or started but never completed.
function pending(scenarios, data) {
  const byKey = new Map(data.results.map((r) => [key(r), r]));
  const out = { total: scenarios.length, done: [], incomplete: [], notStarted: [] };
  for (const s of scenarios) {
    const r = byKey.get(key(s));
    if (isComplete(r)) out.done.push(s.id);
    else if (r) out.incomplete.push(s.id);
    else out.notStarted.push(s.id);
  }
  return out;
}

// A verdict decided by reviewing evidence (e.g. LOCATOR_OR_AUTOMATION_FAILURE confirmed as a missing
// feature). Keeps the automated verdict in `review.from`. Pass can never be set by review — re-run instead.
function applyReview(r, { status, diagnosis, reason, evidence = [] }) {
  if (!isComplete(r)) throw new Error(`${r ? r.id : 'scenario'} has no completed automated result to review`);
  if (!STATUSES.includes(status) || status === 'Pass')
    throw new Error(`review status must be Fail, Unable to Execute or Invalid (got "${status}")`);
  if (!CATEGORIES[diagnosis]) throw new Error(`unknown diagnosis "${diagnosis}"`);
  if (!reason || reason.trim().length < 10) throw new Error('review needs a reason describing the evidence');
  if (status === 'Fail' && diagnosis !== CATEGORIES.APPLICATION_FAILURE)
    throw new Error('Fail requires diagnosis APPLICATION_FAILURE');
  if (status === 'Invalid' && diagnosis !== CATEGORIES.SCENARIO_INVALID)
    throw new Error('Invalid requires diagnosis SCENARIO_INVALID');
  const ev = [...new Set([...(r.evidence || []), ...evidence])];
  if (status === 'Fail' && !ev.length) throw new Error('Fail requires at least one evidence file');
  const missing = ev.filter((p) => !fs.existsSync(path.resolve(REPO, p)));
  if (missing.length) throw new Error(`evidence not found: ${missing.join(', ')}`);
  return {
    ...r,
    review: { from: { status: r.status, diagnosis: r.diagnosis }, to: { status, diagnosis }, reason, evidence, at: new Date().toISOString() },
    status,
    diagnosis,
    evidence: ev,
    needsReview: false,
    comment:
      status === 'Fail'
        ? [`Reviewed: ${reason}`, r.expected ? `Expected: ${r.expected}` : '', r.actual ? `Actual: ${r.actual}` : '', r.role ? `Role: ${r.role}` : '', `Evidence: ${ev[0]}`].filter(Boolean).join('\n')
        : reason.split('\n')[0],
  };
}

function argValues(args, flag) {
  const out = [];
  args.forEach((a, i) => a === flag && args[i + 1] !== undefined && out.push(args[i + 1]));
  return out;
}

function main() {
  const [cmd, dir, ...rest] = process.argv.slice(2);
  if (!cmd || !dir) throw new Error('usage: node results.js pending|review|created <run-folder> ...');
  const store = open(dir);
  if (cmd === 'pending') {
    const sc = JSON.parse(fs.readFileSync(path.join(path.resolve(dir), 'scenarios.json'), 'utf8')).scenarios;
    return console.log(JSON.stringify(pending(sc, store.read()), null, 2));
  }
  if (cmd === 'review') {
    const [id] = rest;
    const r = store.get(id);
    const updated = applyReview(r, {
      status: argValues(rest, '--status')[0],
      diagnosis: argValues(rest, '--diagnosis')[0],
      reason: argValues(rest, '--reason')[0],
      evidence: argValues(rest, '--evidence'),
    });
    store.put(updated);
    return console.log(`${id}: ${updated.review.from.status} (${updated.review.from.diagnosis}) -> ${updated.status} (${updated.diagnosis})`);
  }
  if (cmd === 'created') {
    store.addCreatedData(JSON.parse(rest[0]));
    return console.log('created data recorded');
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

module.exports = { open, pending, applyReview, isComplete, readFile };
