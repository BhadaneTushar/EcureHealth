#!/usr/bin/env node
'use strict';
/**
 * release-note.js — Releaser's backbone: Tracker-sourced bug figures, quality gates, Markdown backup,
 * and the Google Doc (primary deliverable). Run from the repo root.
 *
 *   bugs --snapshot <file|latest> (--release <fix version> | --project-wide)
 *        [--confirm-keys "KEY-1,KEY-2"] [--scale auto|priority|severity] [--priority-map "Lowest=P4"]
 *        [--max-age-days 3] [--accept-stale] [--project KEY] [--into <spec.json>]
 *                                         bug summary from a Tracker snapshot (tracker-snapshot/2)
 *   validate   <spec.json>                                          quality gates (read-only)
 *   render     <spec.json>                                          write ReleaseNote-M{n}-{date}.md
 *   publish    <spec.json> [--folder <URL|ID|My Drive>] [--dry-run] create the Google Doc + verify it
 *   update     <doc URL|ID> <spec.json>                             replace the SAME release's Doc + verify
 *   verify     <doc URL|ID> <spec.json>                             re-verify a Doc (read-only)
 *   review     <spec.json> [--doc <doc URL|ID>]                     [RV] gates + Markdown/Doc consistency (read-only)
 *
 * Exit codes: 0 ok · 1 usage/input error · 2 refused (Doc exists / different Doc) · 3 quality gate
 * failed · 4 Doc verification failed · 5 Google Docs unavailable (Markdown backup still saved).
 * No DOCX is produced — the Google Doc is the deliverable.
 * Writes only inside outputs/release-note-agent/. Never touches Jira, never sends anything to anyone.
 */
const fs = require('fs');
const path = require('path');
const BG = require('./lib/bugs');
const D = require('./lib/doc');
const V = require('./lib/verify');
const G = require('./lib/google');
const { START, END } = require('../jira-bug-tracker/lib/render');
const { upsertSection } = require('../jira-bug-tracker/lib/release-notes');

const REPO = path.resolve(__dirname, '../../..');
const ROOT = path.resolve(process.env.RELEASE_NOTE_ROOT || REPO);
const OUT = path.join(ROOT, 'outputs', 'release-note-agent');
const TRACKER = path.join(ROOT, 'outputs', 'jira-bug-tracker-agent');

function exit(code, msg) {
  if (msg) (code ? console.error : console.log)(msg);
  process.exit(code);
}

function args(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)$/);
    if (!m) o._.push(argv[i]);
    else if (['dry-run', 'project-wide', 'accept-stale'].includes(m[1])) o[m[1]] = true;
    else o[m[1]] = argv[++i];
  }
  return o;
}

function inOut(file) {
  const rel = path.relative(OUT, path.resolve(file));
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel))
    exit(1, `${file} must be inside outputs/release-note-agent/ (governance write boundary)`);
}

function loadSpec(file) {
  if (!file || !fs.existsSync(file)) exit(1, `spec not found: ${file || '(none)'}`);
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    return exit(1, `spec is not valid JSON: ${e.message}`);
  }
}

function writeAtomic(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(`${file}.tmp`, text, 'utf8');
  fs.renameSync(`${file}.tmp`, file);
}

/** All quality gates, including re-deriving the bug figures from the Tracker snapshot. */
function gates(spec) {
  const projectKey = spec.project && spec.project.jiraKey;
  const bugProblems = spec.bugs ? BG.recheck(spec.bugs, { repoRoot: ROOT, projectKey }) : [];
  const { errors, warnings } = D.validate(spec, { bugProblems });
  if (spec.bugs && spec.bugs.source && !bugProblems.length) {
    const age = Math.floor((Date.now() - new Date(spec.bugs.source.retrievedAt)) / 86400000);
    if (age > spec.bugs.params.maxAgeDays && !spec.bugs.params.acceptStale)
      errors.push(
        `bug data is now ${age} day(s) old (limit ${spec.bugs.params.maxAgeDays}) — rerun Tracker and \`bugs --into\``
      );
  }
  if (!errors.length) {
    const creds = D.scanCredentials(D.renderMarkdown(D.model(spec)));
    if (creds.length)
      errors.push(`rendered note contains credential-like text: ${creds.join(', ')}`);
  }
  return { errors, warnings };
}

function report({ errors, warnings }) {
  warnings.forEach((w) => console.log(`WARN  ${w}`));
  errors.forEach((e) => console.log(`FAIL  ${e}`));
  console.log(errors.length ? `Quality gates: FAILED (${errors.length})` : 'Quality gates: PASSED');
}

function mustPass(spec) {
  const g = gates(spec);
  report(g);
  if (g.errors.length) exit(3);
  return g;
}

/** Write the Markdown backup, keeping a Tracker "Bug Status Summary" block if one was upserted. */
function writeMarkdown(spec) {
  const m = D.model(spec);
  const file = path.join(OUT, `${m.base}.md`);
  let md = D.renderMarkdown(m);
  if (fs.existsSync(file)) {
    const old = fs.readFileSync(file, 'utf8');
    const si = old.indexOf(START);
    const ei = old.indexOf(END);
    if (si >= 0 && ei > si) {
      const r = upsertSection(md, old.slice(si, ei + END.length));
      if (r.text) md = r.text;
    }
  }
  writeAtomic(file, md);
  return { m, file, md };
}

const stripTracker = (t) => {
  const si = t.indexOf(START);
  const ei = t.indexOf(END);
  return (si >= 0 && ei > si ? t.slice(0, si) + t.slice(ei + END.length) : t)
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n');
};

async function verifyAndPrint(client, id, m) {
  const html = await G.exportHtml(client, id);
  const v = V.verifyDoc(html, m);
  v.checks
    .filter((c) => !c.ok)
    .forEach((c) =>
      console.log(`${c.mandatory ? 'FAIL' : 'WARN'}  ${c.name}${c.detail ? ` — ${c.detail}` : ''}`)
    );
  console.log(
    `Doc verification: ${v.ok ? 'PASSED' : 'FAILED'} (${v.checks.filter((c) => c.ok).length}/${v.checks.length} checks)`
  );
  return v;
}

function client() {
  const c = G.googleClient(REPO);
  if (c.error) return { error: c.error };
  return c;
}

function record(specFile, spec, doc) {
  spec.googleDoc = doc;
  writeAtomic(specFile, JSON.stringify(spec, null, 2) + '\n');
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const a = args(rest);

  if (cmd === 'bugs') {
    let spec = null;
    if (a.into) {
      inOut(a.into);
      spec = loadSpec(a.into);
    }
    const projectKey = a.project || (spec && spec.project && spec.project.jiraKey) || null;
    const snapFile =
      a.snapshot === 'latest' || !a.snapshot
        ? BG.latestSnapshot(path.join(TRACKER, 'snapshots'), projectKey, a.release || null)
        : path.resolve(a.snapshot);
    if (!snapFile || !fs.existsSync(snapFile))
      exit(
        1,
        'No complete, reconciled Tracker snapshot found — run /jira-bug-tracker-agent first (bug counts are never typed in).'
      );
    const text = fs.readFileSync(snapFile, 'utf8');
    let priorityMap;
    let confirmKeys;
    let snap;
    try {
      priorityMap = BG.parsePriorityMap(a['priority-map']);
      confirmKeys = BG.parseKeys(a['confirm-keys']);
      snap = JSON.parse(text);
    } catch (e) {
      exit(
        1,
        e instanceof SyntaxError
          ? `Tracker snapshot is not valid JSON: ${e.message} — rerun /jira-bug-tracker-agent`
          : e.message
      );
    }
    const r = BG.summarize(
      snap,
      {
        release: a.release,
        projectWide: a['project-wide'],
        confirmKeys,
        scale: a.scale,
        priorityMap,
        maxAgeDays: a['max-age-days'] !== undefined ? Number(a['max-age-days']) : undefined,
        acceptStale: a['accept-stale'],
        projectKey,
      },
      { repoRoot: ROOT, snapshotFile: snapFile, snapshotText: text }
    );
    r.warnings.forEach((w) => console.error(`WARN  ${w}`));
    if (r.errors.length) {
      r.errors.forEach((e) => console.error(`FAIL  ${e}`));
      exit(3, 'Bug summary NOT produced.');
    }
    if (spec) {
      spec.bugs = r.summary;
      spec.confirmed = { ...(spec.confirmed || {}), bugs: false, knownIssues: false };
      writeAtomic(a.into, JSON.stringify(spec, null, 2) + '\n');
      console.error(
        `Bug summary written to ${a.into} (bugs + knownIssues need user confirmation again).`
      );
    }
    return console.log(JSON.stringify(r.summary, null, 2));
  }

  if (cmd === 'validate') {
    const g = gates(loadSpec(a._[0]));
    report(g);
    return exit(g.errors.length ? 3 : 0);
  }

  if (cmd === 'render') {
    inOut(a._[0]);
    const spec = loadSpec(a._[0]);
    mustPass(spec);
    return console.log(`Markdown backup: ${path.relative(ROOT, writeMarkdown(spec).file)}`);
  }

  if (cmd === 'publish' || cmd === 'update') {
    const specFile = cmd === 'publish' ? a._[0] : a._[1];
    inOut(specFile);
    const spec = loadSpec(specFile);
    mustPass(spec);
    const { m, file } = writeMarkdown(spec);
    console.log(`Markdown backup: ${path.relative(ROOT, file)}`);
    const c = client();
    if (c.error)
      exit(
        5,
        `Google Docs unavailable: ${c.error}. No Google Doc was created. Fix the local .gdrive-mcp OAuth setup and publish again; the Markdown backup is saved.`
      );
    const footer = `${m.id} · Version ${spec.release.version}`;
    let id;
    if (cmd === 'publish') {
      const folder = a.folder
        ? /^my ?drive$/i.test(a.folder)
          ? 'root'
          : G.fileId(a.folder)
        : undefined;
      const existing = await G.findDocs(c, { name: m.title, folder });
      if (existing.length) {
        existing.forEach((d) => console.error(`  ${G.docUrl(d.id)}`));
        exit(
          2,
          `EXISTS: a Google Doc titled "${m.title}" already exists — not overwritten. Use \`update <doc> <spec>\` only after the user approves replacing it.`
        );
      }
      if (a['dry-run'])
        return console.log(
          `DRY RUN: would create Google Doc "${m.title}"${folder ? ` in folder ${folder}` : ' in My Drive'}`
        );
      id = await G.createDoc(c, { title: m.title, html: D.renderHtml(m), folder });
      console.log(`Created Google Doc: ${G.docUrl(id)}`);
    } else {
      id = G.fileId(a._[0]);
      const meta = await G.docName(c, id);
      if (meta.mimeType !== G.DOC_MIME || meta.name !== m.title)
        exit(
          2,
          `REFUSED: target is "${meta.name}" but this release note is "${m.title}" — a different document is never overwritten.`
        );
      await G.replaceDoc(c, id, D.renderHtml(m));
      console.log(`Updated Google Doc: ${G.docUrl(id)}`);
    }
    const f = await G.addFooter(c, id, footer);
    console.log(`Footer: ${f.reason}`);
    const v = await verifyAndPrint(c, id, m);
    record(specFile, spec, {
      id,
      url: G.docUrl(id),
      title: m.title,
      at: new Date().toISOString(),
      verified: v.ok,
      footer: f.reason,
    });
    return exit(
      v.ok ? 0 : 4,
      v.ok
        ? `Google Doc ready: ${G.docUrl(id)}`
        : `Google Doc ${G.docUrl(id)} FAILED verification — do not report success.`
    );
  }

  if (cmd === 'verify') {
    const spec = loadSpec(a._[1]);
    mustPass(spec);
    const c = client();
    if (c.error) exit(5, `Google Docs unavailable: ${c.error}`);
    const v = await verifyAndPrint(c, G.fileId(a._[0]), D.model(spec));
    return exit(v.ok ? 0 : 4);
  }

  if (cmd === 'review') {
    const spec = loadSpec(a._[0]);
    const g = gates(spec);
    report(g);
    let bad = g.errors.length > 0;
    if (!g.errors.length) {
      const m = D.model(spec);
      const file = path.join(OUT, `${m.base}.md`);
      if (!fs.existsSync(file)) {
        bad = true;
        console.log(`FAIL  Markdown backup ${path.relative(ROOT, file)} is missing`);
      } else if (
        stripTracker(fs.readFileSync(file, 'utf8')).trim() !==
        stripTracker(D.renderMarkdown(m)).trim()
      ) {
        bad = true;
        console.log(
          'FAIL  Markdown backup differs from the confirmed spec (edited by hand, or spec changed) — re-render after user approval'
        );
      } else console.log('OK    Markdown backup matches the confirmed spec');
      const doc = a.doc || (spec.googleDoc && spec.googleDoc.url);
      if (doc) {
        const c = client();
        if (c.error) console.log(`WARN  Google Doc not checked: ${c.error}`);
        else bad = !(await verifyAndPrint(c, G.fileId(doc), m)).ok || bad;
      } else console.log('WARN  no Google Doc recorded for this release note');
    }
    return exit(
      bad ? 4 : 0,
      bad
        ? 'Review: issues found (nothing was changed).'
        : 'Review: no issues found (nothing was changed).'
    );
  }

  exit(
    1,
    'Usage: release-note.js bugs | validate | render | publish | update | verify | review (see header)'
  );
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
