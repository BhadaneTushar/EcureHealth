#!/usr/bin/env node
'use strict';
/**
 * rtm.js — deterministic backbone of the traceability agent (Weaver).
 * Weaver extracts explicit ID references from upstream outputs into an inventory JSON; this script
 * validates it, builds ONE model (links, coverage, orphans, metrics), renders the Markdown RTM and
 * the Google Sheet tab payload from that model, verifies both agree, and only then promotes them
 * locally (previous files archived). `publish` is the only command that writes outside the repo —
 * Weaver runs it after the user approves. It never reads Jira, runs tests, or invokes other agents.
 *
 * Usage (repo root):  node automation/scripts/traceability/rtm.js <command> [--flags]
 *   build   --inventory <file> --milestone N [--previous auto|<model.json>]               [FR]/[UR]
 *   gaps    --milestone N                      read-only gap/orphan view of the latest model  [CG]
 *   impact  --milestone N --id <ID> [--write] [--scope]  impact analysis; --write logs it into the RTM  [IA]
 *                                              --scope writes regression-scope-<IA id>.json (confirmed scenarios)
 *                                              for the Scenario Runner (sheet.js read ... --scope <file>)
 *   target  --milestone N [--sheet <url|id>]   show where publish would write (read-only)
 *   publish --milestone N [--sheet <url|id>] [--folder <driveFolderId>] [--confirm-overwrite-tabs]
 *                                              write the verified payload to a Google Sheet
 *   check   --milestone N                      re-verify the promoted Markdown/payload/model agree
 *   Common: [--out <dir>] (default outputs/traceability-agent/milestone-N)  [--now <ISO>] (tests)
 * Exit codes: 0 ok · 1 usage/invalid input · 2 verification failed (nothing promoted / sheet differs)
 *             3 Google Sheets client unavailable or refused · 4 model, ID or target not found
 */
const fs = require('fs');
const path = require('path');
const M = require('./lib/model');
const {
  renderMarkdown,
  sheetPayload,
  sheetTabs,
  compareTabs,
  verifyOutputs,
} = require('./lib/render');
const { impactAnalysis, changeLog, regressionScope } = require('./lib/analysis');
const G = require('./lib/gsheet');

const ROOT = process.env.RTM_ROOT || path.resolve(__dirname, '..', '..', '..');
const UPSTREAM_DIRS = [
  'requirements-agent',
  'srs-agent',
  'user-stories-agent',
  'acceptance-criteria-agent',
  'test-scenario-agent',
  'test-case-agent',
  'scenario-runner-agent',
  'retest-agent',
  'bug-report-agent',
  'jira-bug-tracker-agent',
].map((d) => path.join('outputs', d));
const FILES = ['md', 'sheet', 'model', 'inventory'];

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) out[a.slice(2)] = true;
      else out[a.slice(2)] = argv[++i];
    } else out._.push(a);
  }
  return out;
}

function fail(code, msg) {
  console.error(msg);
  process.exit(code);
}

const str = (v) => (v && v !== true ? String(v) : '');

function paths(args) {
  const n = args.milestone;
  if (!n || n === true) fail(1, '--milestone N is required');
  const dir = path.resolve(
    ROOT,
    str(args.out) || path.join('outputs', 'traceability-agent', `milestone-${n}`)
  );
  const base = `rtm-milestone-${n}`;
  return {
    dir,
    md: path.join(dir, `${base}.md`),
    sheet: path.join(dir, `${base}.sheet.json`),
    model: path.join(dir, `${base}.model.json`),
    inventory: path.join(dir, `${base}.inventory.json`),
  };
}

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const rel = (f) => path.relative(ROOT, f);
function loadModel(p) {
  if (!fs.existsSync(p.model))
    fail(4, `No RTM model at ${rel(p.model)} — run [FR] Full RTM first.`);
  return readJson(p.model);
}

/** Write outputs to .staging, verify, archive what they replace, then promote. Local only. */
function promote(model, p, { inventory, now }) {
  const stage = path.join(p.dir, '.staging');
  fs.rmSync(stage, { recursive: true, force: true });
  fs.mkdirSync(stage, { recursive: true });
  const staged = Object.fromEntries(FILES.map((k) => [k, path.join(stage, path.basename(p[k]))]));
  fs.writeFileSync(staged.model, JSON.stringify(model, null, 2));
  if (inventory) fs.writeFileSync(staged.inventory, JSON.stringify(inventory, null, 2));
  fs.writeFileSync(staged.md, renderMarkdown(model));
  fs.writeFileSync(staged.sheet, JSON.stringify(sheetPayload(model), null, 2));

  const problems = verifyOutputs(model, staged);
  if (problems.length) {
    console.log(`VERIFICATION FAILED — nothing promoted; staged files left in ${rel(stage)}`);
    problems.forEach((x) => console.log(`  - ${x}`));
    return 2;
  }
  const replace = FILES.filter((k) => fs.existsSync(staged[k]));
  const existing = replace.filter((k) => fs.existsSync(p[k]));
  let archive = '';
  if (existing.length) {
    archive = path.join(p.dir, 'archive', now.replace(/[-:]/g, '').replace(/\..*$/, ''));
    fs.mkdirSync(archive, { recursive: true });
    existing.forEach((k) => fs.copyFileSync(p[k], path.join(archive, path.basename(p[k]))));
  }
  replace.forEach((k) => fs.renameSync(staged[k], p[k]));
  fs.rmSync(stage, { recursive: true, force: true });
  console.log(
    'VERIFIED — Markdown and Google Sheet payload agree with the model (metrics, findings, every tab cell).'
  );
  replace.forEach((k) => console.log(`  wrote ${rel(p[k])}`));
  if (archive) console.log(`  previous files archived to ${rel(archive)}`);
  return 0;
}

function printSummary(model) {
  const v = (k) => model.metrics.find((m) => m.key === k).value;
  const R = M.TYPE_LABEL[model.rootType];
  const f = model.findings;
  console.log(
    `RTM milestone ${model.milestone} — root: ${R} · chain: ${model.chainEff.map((t) => M.TYPE_LABEL[t]).join(' → ')}`
  );
  console.log(
    `  ${R}s ${v('roots_total')}: Covered ${v('covered')} · Partial ${v('partial')} · Gap ${v('gap')} · Unverified ${v('unverified')}`
  );
  console.log(
    `  Coverage ${v('coverage_pct')} of all · ${v('coverage_verifiable_pct')} of verifiable`
  );
  console.log(
    `  Findings: gaps ${f.gaps.length} · orphans ${f.orphans.length} · integrity ${f.integrity.length} · execution ${f.execution.length} · advisory ${f.advisory.length}`
  );
  const bad = model.sources.filter((s) => !['found', 'empty'].includes(s.status));
  if (bad.length)
    console.log(`  Sources unavailable: ${bad.map((s) => `${s.path} (${s.status})`).join(', ')}`);
  console.log(`  Google Sheet: ${model.sheet ? model.sheet.url : 'not published'}`);
}

function cmdBuild(args) {
  if (!str(args.inventory)) fail(1, '--inventory <file> is required');
  const p = paths(args);
  const invFile = path.resolve(ROOT, args.inventory);
  if (!fs.existsSync(invFile)) fail(1, `Inventory not found: ${invFile}`);
  let inv;
  try {
    inv = readJson(invFile);
  } catch (e) {
    fail(1, `Inventory is not valid JSON: ${e.message}`);
  }
  const errors = M.validateInventory(inv);
  if (errors.length)
    fail(
      1,
      `Inventory rejected (${errors.length} problem(s)):\n${errors.map((e) => `  - ${e}`).join('\n')}`
    );
  if (inv.milestone != null && String(inv.milestone) !== String(args.milestone))
    fail(1, `Inventory milestone "${inv.milestone}" does not match --milestone ${args.milestone}`);
  const now = str(args.now) || new Date().toISOString();
  const model = M.buildModel({ ...inv, milestone: args.milestone }, { now });

  // Keep the published sheet link so [UR] updates the same Google Sheet in place.
  let current = null;
  try {
    current = fs.existsSync(p.model) ? readJson(p.model) : null;
  } catch (_) {
    /* unreadable current model — handled below for [UR] */
  }
  if (current && current.sheet) model.sheet = { ...current.sheet, stale: true };

  if (args.previous) {
    const prevFile =
      args.previous === true || args.previous === 'auto'
        ? p.model
        : path.resolve(ROOT, args.previous);
    if (!fs.existsSync(prevFile))
      fail(
        4,
        `Previous RTM model not found (${rel(prevFile)}) — [UR] needs it; ask the user before switching to [FR].`
      );
    let prev;
    try {
      prev = readJson(prevFile);
    } catch (e) {
      fail(
        4,
        `Previous RTM model is unreadable (${e.message}) — ask the user before switching to [FR].`
      );
    }
    if (prev.schemaVersion !== model.schemaVersion)
      fail(
        4,
        `Previous RTM model has schemaVersion ${prev.schemaVersion}, expected ${model.schemaVersion} — a full rebuild is needed; ask the user.`
      );
    model.changeLog = changeLog(prev, model);
    model.impacts = []; // impact results belong to the RTM they were computed on
  }
  printSummary(model);
  if (model.changeLog)
    console.log(
      `  Change log: ${model.changeLog.entries.length} change(s) vs build ${model.changeLog.previousBuiltAt}`
    );
  const code = promote(model, p, { inventory: inv, now });
  if (code === 0)
    console.log(
      `  Google Sheet NOT updated yet — run "publish" after the user approves${model.sheet ? ` (target: ${model.sheet.url})` : ''}.`
    );
  process.exit(code);
}

function cmdGaps(args) {
  const p = paths(args);
  const model = loadModel(p);
  printSummary(model);
  const f = model.findings;
  console.log(`\nCOVERAGE GAPS (${f.gaps.length})`);
  f.gaps.forEach((g) =>
    console.log(`  ${g.id} [${g.priority}] ${g.coverage} — ${g.evidence}\n      → ${g.action}`)
  );
  console.log(`\nORPHANS (${f.orphans.length})`);
  f.orphans.forEach((o) =>
    console.log(
      `  ${o.id} ${M.TYPE_LABEL[o.type]} — ${M.ORPHAN_CATEGORY[o.category]}; parent: ${o.parentRef}\n      → ${o.action}`
    )
  );
  const blocking = f.integrity.filter((i) => /broken|invalid|conflicting/.test(i.kind));
  console.log(`\nBROKEN CHAINS (${blocking.length})`);
  blocking.forEach((i) => console.log(`  ${i.id} — ${i.evidence}`));

  // Freshness: has anything upstream changed since this model was built?
  const built = Date.parse(model.builtAt);
  const stale = [];
  const known = new Set(model.sources.map((s) => s.path.replace(/\\/g, '/')));
  model.sources.forEach((s) => {
    if (/^https?:/.test(s.path)) return;
    const abs = path.resolve(ROOT, s.path);
    if (!fs.existsSync(abs))
      ['found', 'empty'].includes(s.status) && stale.push(`${s.path} no longer exists`);
    else if (fs.statSync(abs).mtimeMs > built) stale.push(`${s.path} modified after the RTM build`);
  });
  const walk = (dir) =>
    fs.existsSync(dir)
      ? fs
          .readdirSync(dir, { withFileTypes: true })
          .flatMap((e) =>
            e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]
          )
      : [];
  UPSTREAM_DIRS.flatMap((d) => walk(path.join(ROOT, d))).forEach((abs) => {
    const relp = rel(abs).replace(/\\/g, '/');
    if (!known.has(relp) && fs.statSync(abs).mtimeMs > built)
      stale.push(`${relp} is new since the RTM build`);
  });
  console.log(
    `\nFRESHNESS: ${stale.length ? `RTM may be stale — run [UR]:\n${stale.map((s) => `  - ${s}`).join('\n')}` : 'no upstream file changed since the build.'}`
  );
}

function cmdImpact(args) {
  if (!str(args.id)) fail(1, '--id <changed ID> is required');
  const p = paths(args);
  const model = loadModel(p);
  const now = str(args.now) || new Date().toISOString();
  const ia = impactAnalysis(model, String(args.id).trim(), now);
  if (ia.error) fail(4, `${ia.error}. Ask the user for the correct ID or source — do not guess.`);
  console.log(
    `IMPACT ANALYSIS ${ia.id}: ${ia.changedId} (${M.TYPE_LABEL[ia.changedType]}) — ${ia.changedTitle}`
  );
  console.log(
    `  Upstream ${M.TYPE_LABEL[model.rootType]}(s): ${ia.upstream.join(', ') || '—'} · Portals: ${ia.portals.join(', ') || '—'}`
  );
  console.log(
    `  Confirmed: ${ia.summary.confirmedTestcases} test case(s), ${ia.summary.confirmedScenarios} scenario(s), ${ia.summary.defects} historical defect(s) · Needs review: ${ia.summary.potential}`
  );
  ia.items.forEach((i) =>
    console.log(
      `  [${i.dependency}] ${i.id} (${M.TYPE_LABEL[i.type] || i.type}) ${i.lastResult ? `last: ${i.lastResult} ` : ''}— ${i.recommendation}\n      via ${i.path}`
    )
  );
  ia.limitations.forEach((l) => console.log(`  LIMITATION: ${l}`));
  if (args.scope) {
    const scope = regressionScope(ia, rel(p.model).replace(/\\/g, '/'));
    const file = path.join(p.dir, `regression-scope-${ia.id}.json`);
    fs.writeFileSync(file, JSON.stringify(scope, null, 2) + '\n');
    console.log(
      `  REGRESSION SCOPE: ${scope.scenarios.length} confirmed scenario(s) → ${rel(file).replace(/\\/g, '/')}` +
        ' (Scenario Runner: sheet.js read <sheet> <tab> <out> --scope <file>)'
    );
  }
  if (!args.write) return;
  model.impacts = [...(model.impacts || []), ia];
  if (model.sheet) model.sheet.stale = true;
  const code = promote(model, p, { now });
  if (code === 0 && model.sheet)
    console.log(
      `  Google Sheet NOT updated yet — run "publish" after the user approves (target: ${model.sheet.url}).`
    );
  process.exit(code);
}

/** Where publish would write, and which existing tabs it would overwrite. */
async function resolveTarget(args, model, client) {
  const explicit = str(args.sheet);
  const id = explicit ? G.sheetIdFrom(explicit) : model.sheet && model.sheet.id;
  if (!id) return { create: true };
  let meta;
  try {
    meta = await G.existingTabs(client, id);
  } catch (e) {
    fail(
      4,
      `Cannot open Google Sheet ${id}: ${e.message}. Ask the user for the correct sheet URL — do not create a new one silently.`
    );
  }
  const names = new Set(sheetTabs(model).map((t) => t.name));
  return {
    create: false,
    id,
    title: meta.title,
    recorded: !!(model.sheet && model.sheet.id === id),
    overwrite: meta.tabs.map((t) => t.title).filter((n) => names.has(n)),
    untouched: meta.tabs.map((t) => t.title).filter((n) => !names.has(n)),
  };
}

function clientOrFail() {
  const client = G.googleClient(ROOT);
  if (!client || client.error)
    fail(
      3,
      `Google Sheets unavailable: ${client ? client.error : 'no client'}. Fix the local gdrive MCP (.gdrive-mcp/) and retry — the local RTM is unaffected.`
    );
  return client;
}

async function cmdTarget(args) {
  const p = paths(args);
  const model = loadModel(p);
  const t = await resolveTarget(args, model, clientOrFail());
  const tabs = sheetTabs(model);
  if (t.create)
    console.log(
      `TARGET: new Google Sheet "RTM - Milestone ${model.milestone}"${str(args.folder) ? ` in Drive folder ${args.folder}` : ' (My Drive root)'}`
    );
  else {
    console.log(
      `TARGET: existing sheet "${t.title}" ${G.sheetUrl(t.id)}${t.recorded ? " (this RTM's recorded sheet)" : " (NOT this RTM's recorded sheet)"}`
    );
    console.log(`  Tabs rewritten in place: ${t.overwrite.join(', ') || '—'}`);
    console.log(`  Tabs left untouched: ${t.untouched.join(', ') || '—'}`);
  }
  console.log(
    `  Payload tabs: ${tabs.map((x) => `${x.name} (${x.values.length - 1})`).join(', ')}`
  );
}

async function cmdPublish(args) {
  const p = paths(args);
  const model = loadModel(p);
  if (!fs.existsSync(p.sheet)) fail(4, `No sheet payload at ${rel(p.sheet)} — run build first.`);
  const payload = readJson(p.sheet);
  const drift = compareTabs(
    sheetTabs(model),
    Object.fromEntries(payload.tabs.map((t) => [t.name, t.values]))
  );
  if (drift.length)
    fail(
      2,
      `Sheet payload does not match the model — rebuild before publishing:\n${drift.map((x) => `  - ${x}`).join('\n')}`
    );

  const client = clientOrFail();
  const t = await resolveTarget(args, model, client);
  if (!t.create && !t.recorded && t.overwrite.length && !args['confirm-overwrite-tabs'])
    fail(
      3,
      `Sheet "${t.title}" is not this RTM's recorded sheet and already has tab(s) ${t.overwrite.join(', ')} that would be overwritten. Show the user and re-run with --confirm-overwrite-tabs only after they approve.`
    );

  const res = await G.publishSheet(client, payload, {
    spreadsheetId: t.create ? null : t.id,
    folderId: str(args.folder) || null,
  });
  console.log(`${res.created ? 'CREATED' : 'UPDATED'} ${res.url}`);
  if (res.untouched.length)
    console.log(`  Tabs not part of this RTM, left untouched: ${res.untouched.join(', ')}`);
  if (res.problems.length) {
    console.log(
      `READ-BACK FAILED — the sheet was written but does not match the payload (${res.problems.length}):`
    );
    res.problems.forEach((x) => console.log(`  - ${x}`));
    process.exit(2);
  }
  console.log(
    `  READ-BACK VERIFIED — every cell of ${payload.tabs.length} tab(s) matches the payload.`
  );
  const now = str(args.now) || new Date().toISOString();
  model.sheet = { id: res.spreadsheetId, url: res.url, publishedAt: now, builtAt: model.builtAt };
  process.exit(promote(model, p, { now }));
}

function cmdCheck(args) {
  const p = paths(args);
  const model = loadModel(p);
  const problems = verifyOutputs(model, { md: p.md, sheet: p.sheet });
  if (problems.length) {
    console.log(`INCONSISTENT (${problems.length}):`);
    problems.forEach((x) => console.log(`  - ${x}`));
    process.exit(2);
  }
  console.log('CONSISTENT — Markdown and Google Sheet payload match the model.');
  if (model.sheet)
    console.log(
      `  Google Sheet: ${model.sheet.url}${model.sheet.stale ? ' — OUT OF DATE, publish pending' : ''}`
    );
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];
const COMMANDS = {
  build: cmdBuild,
  gaps: cmdGaps,
  impact: cmdImpact,
  target: cmdTarget,
  publish: cmdPublish,
  check: cmdCheck,
};
if (!COMMANDS[cmd])
  fail(
    1,
    'Usage: rtm.js <build|gaps|impact|target|publish|check> --milestone N [...] (see header of rtm.js)'
  );
Promise.resolve(COMMANDS[cmd](args)).catch((e) => fail(1, `ERROR: ${e.message}`));
