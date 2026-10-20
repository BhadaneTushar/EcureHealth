#!/usr/bin/env node
'use strict';
/**
 * tracker.js — deterministic backbone of the Jira Bug Tracker agent (Tracker). Tracker retrieves the
 * bugs (Jira MCP first; this script's `fetch` is the approved REST fallback), then this script
 * validates pagination, builds ONE reconciled model, renders the dashboard + a history snapshot, and
 * — only on request — upserts the "Bug Status Summary" in the verified release note.
 * READ-ONLY toward Jira: the only network call is an HTTP GET search (`fetch`).
 *
 * Usage (repo root):  node automation/scripts/jira-bug-tracker/tracker.js <command> [--flags]
 *   plan          [--project KEY] [--changelog]          print the JQL / fields / MCP request path
 *   fetch         [--project KEY] [--changelog] [--max-pages 10] [--out <file>]
 *                                                        REST fallback (GET only) → raw/bugs-<ts>.json
 *   build         --input <file|dir> [--input ...] [--project KEY] [--source mcp|rest]
 *                 [--retrieved-at <ISO>] [--release <fixVersion>] [--now <ISO>]
 *                                                        validate → dashboard + snapshot           [BD]
 *   release-notes --snapshot <file|latest> [--release <name> | --file <ReleaseNote-*.md>] [--dry-run]
 *                                                        upsert the Bug Status Summary block
 *   review        --dashboard <md> [--snapshot <json>] [--release-notes <md>] [--write]          [RV]
 *   Common: [--context project-context.md] [--out-dir outputs/jira-bug-tracker-agent]
 *           [--release-dir outputs/release-note-agent]
 * Exit codes: 0 ok · 1 usage/invalid input · 2 incomplete or unreconciled data (nothing written)
 *             3 Jira retrieval failed · 4 release note not found/ambiguous/conflict (nothing written)
 *             5 review found discrepancies
 */
const fs = require('fs');
const path = require('path');
const { loadContext } = require('./lib/config');
const rest = require('./lib/jira-rest');
const M = require('./lib/model');
const { renderDashboard, renderReleaseSection, fmtDate, validTz } = require('./lib/render');
const RN = require('./lib/release-notes');
const { reviewDashboard, renderReview } = require('./lib/review');

const REPO = path.resolve(__dirname, '..', '..', '..');

function parseArgs(argv) {
  const a = { _: [], input: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (!t.startsWith('--')) a._.push(t);
    else {
      const k = t.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      if (k === 'input') a.input.push(v);
      else a[k] = v;
    }
  }
  return a;
}

function log(msg) {
  console.error(`[Tracker] ${msg}`);
}

function exit(code, msg, extra = {}) {
  if (msg) log(msg);
  console.log(JSON.stringify({ status: code === 0 ? 'ok' : 'stopped', exitCode: code, ...extra }));
  process.exit(code);
}

function ctx(a) {
  const cfg = loadContext(path.resolve(a.context || path.join(REPO, 'project-context.md')));
  const key = typeof a.project === 'string' ? a.project : cfg.projectKey;
  if (!key || !rest.PROJECT_KEY_RE.test(key))
    exit(
      1,
      `Invalid or missing project key "${key || ''}" — set Project Key in project-context.md or pass --project KEY`
    );
  return { cfg, key };
}

function stamp(d) {
  return d.toISOString().replace(/[:.]/g, '').replace('T', '-').slice(0, 17);
}

function relPosix(from, to) {
  return path.relative(from, to).split(path.sep).join('/');
}

// ─── commands ─────────────────────────────────────────────────

function plan(a) {
  const { cfg, key } = ctx(a);
  const jql = rest.buildJql(key);
  const fields = rest.fieldList(cfg);
  console.log(
    JSON.stringify(
      {
        projectKey: key,
        jql,
        fields,
        pageSize: rest.PAGE_SIZE,
        firstPage: rest.searchPath({ jql, fields, changelog: !!a.changelog }),
        legacyFirstPage: rest.searchPath({
          jql,
          fields,
          changelog: !!a.changelog,
          legacy: true,
          startAt: 0,
        }),
        paging:
          'Cloud: repeat with &nextPageToken=<token> until isLast=true. Server/DC: repeat with startAt += 100 until startAt >= total. Save every response verbatim, in order (page-001.json, page-002.json, …).',
      },
      null,
      2
    )
  );
}

async function fetchCmd(a) {
  const { cfg, key } = ctx(a);
  if (!a['no-dotenv']) {
    try {
      require('dotenv').config({ path: path.join(REPO, 'automation', '.env'), quiet: true });
      require('dotenv').config({ path: path.join(REPO, '.env'), quiet: true });
    } catch {
      /* dotenv optional — env may already be set */
    }
  }
  const outDir = path.resolve(a['out-dir'] || path.join(REPO, 'outputs', 'jira-bug-tracker-agent'));
  const startedAt = new Date();
  let res;
  try {
    res = await rest.fetchAllBugs({
      baseUrl: process.env.JIRA_URL,
      email: process.env.JIRA_EMAIL,
      token: process.env.JIRA_API_TOKEN,
      projectKey: key,
      cfg,
      changelog: !!a.changelog,
      maxPages: Number(a['max-pages']) || 10,
    });
  } catch (e) {
    exit(
      e.code === 'INVALID_KEY' ? 1 : 3,
      `REST retrieval failed (${e.code || 'ERROR'}): ${e.message}`,
      { method: 'rest', projectKey: key, error: e.code || 'ERROR' }
    );
  }
  const out = path.resolve(a.out || path.join(outDir, 'raw', `bugs-${stamp(startedAt)}.json`));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(
    out,
    JSON.stringify(
      { meta: { ...res.meta, retrievedAt: startedAt.toISOString() }, issues: res.issues },
      null,
      2
    )
  );
  const info = {
    method: 'rest',
    projectKey: key,
    pages: res.meta.pages,
    retrieved: res.issues.length,
    complete: res.meta.complete,
    raw: relPosix(REPO, out),
  };
  if (!res.meta.complete)
    exit(2, `Retrieval incomplete: ${res.meta.reason}. Raw data kept for diagnosis only.`, info);
  log(`Fetched ${res.issues.length} bugs in ${res.meta.pages} page(s) via REST fallback`);
  console.log(JSON.stringify({ status: 'ok', exitCode: 0, ...info }));
}

function build(a) {
  if (!a.input.length) exit(1, 'build needs --input <file|dir>');
  const { cfg, key } = ctx(a);
  const outDir = path.resolve(a['out-dir'] || path.join(REPO, 'outputs', 'jira-bug-tracker-agent'));
  const snapDir = path.join(outDir, 'snapshots');
  const notes = [];
  if (cfg.timezone && !validTz(cfg.timezone)) {
    notes.push(`Timezone "${cfg.timezone}" is not a valid IANA zone — UTC used`);
    cfg.timezone = 'UTC';
  }
  let ds;
  try {
    ds = M.loadDataset(a.input, { source: a.source, retrievedAt: a['retrieved-at'] });
  } catch (e) {
    exit(1, e.message);
  }
  if (!ds.meta.retrievedAt) {
    const newest = a.input.map((p) => fs.statSync(p).mtime).sort((x, y) => y - x)[0];
    ds.meta.retrievedAt = newest.toISOString();
    notes.push(
      'Retrieval time not supplied — the saved response time (file modified time) is used'
    );
  }
  ds.meta.notes.push(...notes);
  const info = {
    projectKey: key,
    source: ds.meta.source,
    pages: ds.meta.pages,
    retrieved: ds.meta.retrieved,
    expectedTotal: ds.meta.expectedTotal,
    complete: ds.meta.complete,
  };
  if (!ds.meta.complete)
    exit(
      2,
      `Dataset incomplete — ${ds.meta.reason}. No dashboard written; counts would not be current.`,
      info
    );

  const now = a.now ? new Date(a.now) : new Date();
  const model = M.buildModel(ds, cfg, {
    projectKey: key,
    now,
    release: typeof a.release === 'string' ? a.release : null,
    history: M.loadHistory(snapDir),
  });
  info.reconciled = model.reconciliation.reconciled;
  if (!model.reconciliation.reconciled || model.problems.length)
    exit(
      2,
      `Dataset failed validation — ${[...model.reconciliation.checks.filter((c) => !c.ok).map((c) => `${c.name}: expected ${c.expected}, got ${c.actual}`), ...model.problems].join('; ')}. No dashboard written.`,
      info
    );

  fs.mkdirSync(snapDir, { recursive: true });
  const dash = path.join(outDir, `bug-dashboard-${fmtDate(model.retrievedAt, model.timezone)}.md`);
  const snapFile = path.join(snapDir, `bug-snapshot-${stamp(model.retrievedAt)}.json`);
  fs.writeFileSync(
    dash,
    renderDashboard(model, {
      generatedAt: now,
      snapshotRel: relPosix(path.dirname(dash), snapFile),
    })
  );
  fs.writeFileSync(snapFile, JSON.stringify(M.snapshot(model, relPosix(REPO, dash)), null, 2));
  log(
    `Dashboard: ${relPosix(REPO, dash)} — total ${model.summary.total}, remaining ${model.summary.remaining}, completed ${model.summary.completed}, unmapped ${model.summary.unmapped}`
  );
  console.log(
    JSON.stringify({
      status: 'ok',
      exitCode: 0,
      ...info,
      summary: model.summary,
      release: model.release
        ? {
            name: model.release.name,
            verified: model.release.verified,
            reason: model.release.reason,
          }
        : null,
      comparison: model.comparison.available ? 'previous snapshot' : model.comparison.reason,
      dashboard: relPosix(REPO, dash),
      snapshot: relPosix(REPO, snapFile),
    })
  );
}

function latestSnapshot(snapDir) {
  const all = M.loadHistory(snapDir).filter((h) => h.data && h.data.complete && h.data.reconciled);
  all.sort((x, y) => new Date(y.data.retrievedAt) - new Date(x.data.retrievedAt));
  return all[0] ? all[0].file : null;
}

function releaseNotes(a) {
  const outDir = path.resolve(a['out-dir'] || path.join(REPO, 'outputs', 'jira-bug-tracker-agent'));
  const rnDir = path.resolve(a['release-dir'] || path.join(REPO, 'outputs', 'release-note-agent'));
  const snapPath =
    a.snapshot === 'latest'
      ? latestSnapshot(path.join(outDir, 'snapshots'))
      : typeof a.snapshot === 'string'
        ? path.resolve(a.snapshot)
        : null;
  if (!snapPath || !fs.existsSync(snapPath))
    exit(1, 'release-notes needs --snapshot <file|latest> pointing to an existing snapshot');
  let snap;
  try {
    snap = JSON.parse(fs.readFileSync(snapPath, 'utf8'));
  } catch (e) {
    exit(1, `Cannot read snapshot: ${e.message}`);
  }
  if (
    !M.SNAPSHOT_SCHEMAS.includes(snap.schema) ||
    snap.complete !== true ||
    snap.reconciled !== true
  )
    exit(2, 'Snapshot is not a complete, reconciled Tracker snapshot — release notes not touched');
  const release =
    typeof a.release === 'string' ? a.release : snap.release ? snap.release.name : null;
  const sel = RN.selectReleaseNotes({
    dir: rnDir,
    release,
    file: typeof a.file === 'string' ? a.file : null,
  });
  if (sel.status !== 'selected')
    exit(sel.status === 'invalid' ? 1 : 4, `Release note not updated — ${sel.reason}`, {
      selection: sel.status,
      candidates: sel.candidates || [],
    });
  const dashAbs = path.resolve(REPO, snap.dashboard);
  const link = relPosix(path.dirname(sel.file), dashAbs);
  const before = fs.readFileSync(sel.file, 'utf8');
  const res = RN.upsertSection(before, renderReleaseSection(snap, { dashboardLink: link }));
  const info = {
    selection: sel.by,
    file: relPosix(REPO, sel.file),
    result: res.status,
    scope: snap.release && snap.release.verified ? `release ${snap.release.name}` : 'project-wide',
  };
  if (res.status === 'conflict') exit(4, `Release note not updated — ${res.reason}`, info);
  if (a['dry-run']) {
    console.error(renderReleaseSection(snap, { dashboardLink: link }));
    return console.log(JSON.stringify({ status: 'ok', exitCode: 0, dryRun: true, ...info }));
  }
  if (res.status !== 'unchanged') RN.writeAtomic(sel.file, res.text);
  const spec = sel.file.replace(/\.md$/i, '.json');
  let gdoc = null;
  try {
    gdoc = JSON.parse(fs.readFileSync(spec, 'utf8')).googleDoc;
  } catch {
    gdoc = null;
  }
  if (res.status !== 'unchanged' && gdoc && gdoc.url)
    info.manualAction = `Bug Status Summary updated in the Markdown only — the Google Doc ${gdoc.url} is unchanged`;
  log(`Release note ${res.status}: ${info.file}`);
  console.log(JSON.stringify({ status: 'ok', exitCode: 0, ...info }));
}

function review(a) {
  if (typeof a.dashboard !== 'string' || !fs.existsSync(a.dashboard))
    exit(1, 'review needs --dashboard <existing bug-dashboard-*.md>');
  const md = fs.readFileSync(a.dashboard, 'utf8');
  let snapshot = null;
  if (typeof a.snapshot === 'string') {
    try {
      snapshot = JSON.parse(fs.readFileSync(a.snapshot, 'utf8'));
    } catch (e) {
      exit(1, `Cannot read snapshot: ${e.message}`);
    }
  }
  const releaseNote =
    typeof a['release-notes'] === 'string' ? fs.readFileSync(a['release-notes'], 'utf8') : null;
  const findings = reviewDashboard(md, { snapshot, releaseNote });
  const report = renderReview(findings, { dashboard: path.basename(a.dashboard) });
  let written = null;
  if (a.write) {
    const out = path.join(
      path.dirname(path.resolve(a.dashboard)),
      `review-${path.basename(a.dashboard)}`
    );
    fs.writeFileSync(out, report);
    written = relPosix(REPO, out);
  }
  console.error(report);
  console.log(
    JSON.stringify({
      status: findings.length ? 'findings' : 'ok',
      exitCode: findings.length ? 5 : 0,
      findings: findings.length,
      report: written,
    })
  );
  process.exit(findings.length ? 5 : 0);
}

async function main() {
  const a = parseArgs(process.argv.slice(2));
  const cmd = a._[0];
  if (cmd === 'plan') return plan(a);
  if (cmd === 'fetch') return fetchCmd(a);
  if (cmd === 'build') return build(a);
  if (cmd === 'release-notes') return releaseNotes(a);
  if (cmd === 'review') return review(a);
  exit(1, 'Usage: tracker.js plan|fetch|build|release-notes|review [--flags] — see header');
}

main().catch((e) => exit(1, e.message));
