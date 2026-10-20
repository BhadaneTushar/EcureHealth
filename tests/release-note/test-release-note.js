#!/usr/bin/env node
/**
 * Tests for the Release Note (Releaser) backbone — Tracker-sourced bug figures, quality gates,
 * Markdown backup, Google Doc creation + verification — run from repo root:
 *   node tests/release-note/test-release-note.js
 *
 * Synthetic data only. Every CLI case runs in a throw-away fixture root (RELEASE_NOTE_ROOT) in the OS
 * temp dir with its own outputs/, and Google is a file-backed fake (RELEASE_NOTE_GOOGLE_CLIENT) —
 * no network, no Drive, no Jira.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const DIR = path.join(REPO, 'automation', 'scripts', 'release-note');
const CLI = path.join(DIR, 'release-note.js');
const BG = require(path.join(DIR, 'lib', 'bugs.js'));
const D = require(path.join(DIR, 'lib', 'doc.js'));
const V = require(path.join(DIR, 'lib', 'verify.js'));
const { selectReleaseNotes, upsertSection } = require(
  path.join(REPO, 'automation', 'scripts', 'jira-bug-tracker', 'lib', 'release-notes.js')
);
const { START, END } = require(
  path.join(REPO, 'automation', 'scripts', 'jira-bug-tracker', 'lib', 'render.js')
);
const FAKE = path.join(REPO, 'tests', 'release-note', 'fake-gdocs.js');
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

const NOW = new Date();
const iso = (daysAgo) => new Date(NOW - daysAgo * 86400000).toISOString();

function bug(key, priority, category, status, extra = {}) {
  return {
    key,
    summary: `Visit summary PDF misses vitals (${key})`,
    priority,
    category,
    status,
    severity: null,
    resolution: category === 'completed' ? 'Fixed' : null,
    created: iso(10),
    updated: iso(1),
    resolved: category === 'completed' ? iso(2) : null,
    age: 10,
    releases: [],
    labels: [],
    components: [],
    links: [],
    description: null,
    descriptionTruncated: false,
    fallbacks: [],
    ...extra,
  };
}
const BUGS = [
  bug('CARE-1', 'Highest', 'completed', 'Done'),
  bug('CARE-2', 'Highest', 'open', 'Open'),
  bug('CARE-3', 'High', 'in_progress', 'In Progress'),
  bug('CARE-4', 'High', 'completed', 'Done'),
  bug('CARE-5', 'Medium', 'ready_for_testing', 'Ready for Testing'),
  bug('CARE-6', 'Low', 'completed', 'Done'),
];

/** A consistent tracker-snapshot/2 whose counts are derived from its bug records. */
function snapshot(over = {}) {
  const bugs = over.bugs || BUGS;
  const retrievedAt = over.retrievedAt || iso(0.1);
  const n = (c) => bugs.filter((b) => b.category === c).length;
  const tally = (k) =>
    Object.entries(bugs.reduce((a, b) => ((a[b[k]] = (a[b[k]] || 0) + 1), a), {}));
  return {
    schema: 'tracker-snapshot/2',
    projectKey: 'CARE',
    retrievedAt,
    timezone: 'UTC',
    source: 'mcp',
    complete: true,
    reconciled: true,
    dashboard: `outputs/jira-bug-tracker-agent/bug-dashboard-${retrievedAt.slice(0, 10)}.md`,
    summary: {
      total: bugs.length,
      remaining: n('open') + n('in_progress') + n('ready_for_testing'),
      open: n('open'),
      in_progress: n('in_progress'),
      ready_for_testing: n('ready_for_testing'),
      completed: n('completed'),
      unmapped: n('unmapped'),
    },
    priorities: tally('priority').map(([priority, total]) => ({ priority, total })),
    statuses: tally('status').map(([status, count]) => ({ status, count })),
    release: null,
    remainingKeys: bugs
      .filter((b) => ['open', 'in_progress', 'ready_for_testing'].includes(b.category))
      .map((b) => b.key),
    severities: { field: null, available: false, counts: null },
    fields: { release: 'fixVersions', severity: null, retrieved: { releases: true } },
    dataQuality: { fallbacks: {}, notes: [] },
    bugs,
    ...over,
  };
}

/** Snapshot built for a release: `keys` carry it in fixVersions; `other` maps key → other release. */
function releaseSnapshot(name, keys, { other = {}, bugs = BUGS, ...over } = {}) {
  const list = bugs.map((b) => ({
    ...b,
    releases: keys.includes(b.key) ? [name] : other[b.key] ? [other[b.key]] : [],
  }));
  const inRel = list.filter((b) => keys.includes(b.key));
  return snapshot({
    bugs: list,
    release: {
      name,
      field: 'fixVersions',
      verified: keys.length > 0,
      reason: keys.length ? null : `no bug carries fixVersions "${name}"`,
      totals: keys.length ? { total: keys.length } : null,
      keys: keys.length ? keys : null,
      knownIssueKeys: keys.length
        ? inRel.filter((b) => b.category !== 'completed').map((b) => b.key)
        : null,
      unassociatedKeys: list.filter((b) => !b.releases.length).map((b) => b.key),
      multiReleaseKeys: [],
    },
    ...over,
  });
}

function fixture(snap = snapshot(), extra = []) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rn-'));
  fixtures.push(root);
  const tr = path.join(root, 'outputs', 'jira-bug-tracker-agent');
  fs.mkdirSync(path.join(tr, 'snapshots'), { recursive: true });
  fs.mkdirSync(path.join(root, 'outputs', 'release-note-agent'), { recursive: true });
  [snap, ...extra].forEach((s, i) => {
    const dash =
      s && s.dashboard ? path.basename(s.dashboard) : `bug-dashboard-${iso(0).slice(0, 10)}.md`;
    fs.writeFileSync(path.join(tr, dash), '# Jira Bug Dashboard Report\n');
    if (s)
      fs.writeFileSync(
        path.join(tr, 'snapshots', `bug-snapshot-2026102${i}T000000Z.json`),
        JSON.stringify(s)
      );
  });
  return root;
}

function spec(over = {}) {
  const s = JSON.parse(fs.readFileSync(path.join(DIR, 'spec.example.json'), 'utf8'));
  delete s._comment;
  for (const k of Object.keys(s.confirmed)) s.confirmed[k] = true;
  return { ...s, ...over };
}

function run(root, argv, env = {}) {
  const r = spawnSync(process.execPath, [CLI, ...argv], {
    cwd: REPO,
    encoding: 'utf8',
    env: {
      ...process.env,
      RELEASE_NOTE_ROOT: root,
      RELEASE_NOTE_GOOGLE_CLIENT: FAKE,
      RELEASE_NOTE_FAKE_STATE: path.join(root, 'fake-state.json'),
      ...env,
    },
  });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
}

const specPath = (root) =>
  path.join(root, 'outputs', 'release-note-agent', 'ReleaseNote-M2-2026-10-30.json');
const mdPath = (root) =>
  path.join(root, 'outputs', 'release-note-agent', 'ReleaseNote-M2-2026-10-30.md');
function writeSpec(root, s) {
  fs.writeFileSync(specPath(root), JSON.stringify(s, null, 2));
}
/** Fixture with a spec whose bugs came from the snapshot (project-wide) and are confirmed. */
function ready(over = {}, snap) {
  const root = fixture(snap);
  writeSpec(root, spec(over));
  const r = run(root, ['bugs', '--snapshot', 'latest', '--project-wide', '--into', specPath(root)]);
  const s = JSON.parse(fs.readFileSync(specPath(root), 'utf8'));
  s.confirmed.bugs = true;
  s.confirmed.knownIssues = true;
  writeSpec(root, s);
  return { root, bugsRun: r };
}
const readSpec = (root) => JSON.parse(fs.readFileSync(specPath(root), 'utf8'));
const fakeState = (root) => JSON.parse(fs.readFileSync(path.join(root, 'fake-state.json'), 'utf8'));

// ─── Bug figures (Tracker snapshot is the only source) ─────────
{
  const s = snapshot();
  const r = BG.summarize(s, { projectWide: true }, { repoRoot: fixture(s) });
  check('bugs: project-wide summary produced', r.summary && !r.errors.length, r.errors.join('; '));
  const row = (l) => r.summary.rows.find((x) => x.label === l);
  check(
    'bugs: priority scale when no severity (never S labels)',
    r.summary.scale === 'priority' && r.summary.rows.map((x) => x.label).join() === 'P1,P2,P3,P4'
  );
  check(
    'bugs: P1 = 2 total, 1 fixed, 1 pending',
    row('P1').total === 2 && row('P1').fixed === 1 && row('P1').pending === 1
  );
  check(
    'bugs: Ready for Testing counts as pending, not fixed',
    row('P3').pending === 1 && row('P3').fixed === 0
  );
  check(
    'bugs: totals reconcile 6 = 3 fixed + 3 pending',
    r.summary.totals.total === 6 && r.summary.totals.fixed === 3 && r.summary.totals.pending === 3
  );
  check('bugs: project-wide scope labelled', r.summary.scope.type === 'project');
}
{
  const root = fixture();
  const r = BG.summarize(snapshot(), {}, { repoRoot: root });
  check(
    'bugs: scope must be chosen explicitly',
    r.errors.some((e) => /scope not chosen/.test(e))
  );
}
{
  const sev = BUGS.map((b, i) => ({
    ...b,
    severity: ['S0 - Blocker', 'Critical', 'S2', 'Minor', 'S1', 'S3'][i],
  }));
  const s = snapshot({ bugs: sev });
  const r = BG.summarize(s, { projectWide: true }, { repoRoot: fixture(s) });
  check(
    'bugs: severity scale only when every bug has S0–S3',
    r.summary.scale === 'severity' && r.summary.rows.map((x) => x.label).join() === 'S0,S1,S2,S3'
  );
  const part = snapshot({ bugs: sev.map((b, i) => (i ? b : { ...b, severity: null })) });
  const r2 = BG.summarize(part, { projectWide: true }, { repoRoot: fixture(part) });
  check(
    'bugs: partial severity → priority table + warning',
    r2.summary.scale === 'priority' && r2.warnings.length === 1
  );
  const r3 = BG.summarize(
    part,
    { projectWide: true, scale: 'severity' },
    { repoRoot: fixture(part) }
  );
  check(
    'bugs: forced severity with gaps is refused',
    r3.errors.some((e) => /severity requested/.test(e))
  );
}
{
  const s = snapshot({ bugs: [...BUGS, bug('CARE-7', 'Medium', 'unmapped', 'Blocked')] });
  const r = BG.summarize(s, { projectWide: true }, { repoRoot: fixture(s) });
  check(
    'bugs: unmapped workflow status is an error, never classified',
    r.errors.some((e) => /Blocked/.test(e)) && !r.summary
  );
}
{
  const s = snapshot({ bugs: [...BUGS, bug('CARE-8', 'Lowest', 'open', 'Open')] });
  const root = fixture(s);
  const r = BG.summarize(s, { projectWide: true }, { repoRoot: root });
  check(
    'bugs: unmapped Jira priority is an error',
    r.errors.some((e) => /Lowest/.test(e))
  );
  const r2 = BG.summarize(
    s,
    { projectWide: true, priorityMap: BG.parsePriorityMap('Lowest=P4') },
    { repoRoot: root }
  );
  check(
    'bugs: user-confirmed --priority-map resolves it',
    r2.summary && r2.summary.rows[3].total === 2
  );
}
{
  const s = snapshot({ retrievedAt: iso(10) });
  const root = fixture(s);
  check(
    'bugs: stale snapshot refused',
    BG.summarize(s, { projectWide: true }, { repoRoot: root }).errors.some((e) => /old/.test(e))
  );
  const r = BG.summarize(s, { projectWide: true, acceptStale: true }, { repoRoot: root });
  check(
    'bugs: --accept-stale records the acceptance',
    r.summary && r.summary.freshness.accepted === true
  );
}
{
  // Release 2 = CARE-1, CARE-2, CARE-5 · CARE-3 on Release 1 · CARE-4, CARE-6 carry no fixVersions
  const s = releaseSnapshot('Release 2', ['CARE-1', 'CARE-2', 'CARE-5'], {
    other: { 'CARE-3': 'Release 1' },
  });
  const root = fixture(s);
  const r = BG.summarize(s, { release: 'release 2' }, { repoRoot: root });
  check(
    'bugs: release-specific counts from verified release keys',
    r.summary && r.summary.totals.total === 3 && r.summary.scope.type === 'release',
    r.errors.join('; ')
  );
  check(
    'bugs: release counts exclude unrelated project bugs; project-wide kept separate',
    r.summary.pendingBugs.map((b) => b.key).join() === 'CARE-2,CARE-5' &&
      r.summary.fixedBugs.map((b) => b.key).join() === 'CARE-1' &&
      r.summary.projectTotals.total === 6
  );
  check(
    'bugs: issue keys + summaries + resolution carried for traceability',
    r.summary.fixedBugs[0].summary.includes('CARE-1') &&
      r.summary.fixedBugs[0].resolution === 'Fixed' &&
      r.summary.fixedBugs[0].association === 'release-field'
  );
  check(
    'bugs: bugs with no release association reported, not counted',
    r.warnings.some((w) => /2 project bug\(s\) \(0 unresolved\) have no fixVersions/.test(w))
  );
  check(
    'bugs: other release refused',
    BG.summarize(s, { release: 'Release 3' }, { repoRoot: root }).errors.length > 0
  );
  const c = BG.summarize(s, { release: 'Release 2', confirmKeys: ['CARE-4'] }, { repoRoot: root });
  check(
    'bugs: user-confirmed unassociated bug joins the release, labelled user-confirmed',
    c.summary &&
      c.summary.totals.total === 4 &&
      c.summary.scope.confirmedKeys.join() === 'CARE-4' &&
      c.summary.fixedBugs.find((b) => b.key === 'CARE-4').association === 'user-confirmed',
    c.errors.join('; ')
  );
  check(
    'bugs: confirming a bug that carries ANOTHER release is refused',
    BG.summarize(
      s,
      { release: 'Release 2', confirmKeys: ['CARE-3'] },
      { repoRoot: root }
    ).errors.some((e) => /CARE-3 carries fixVersions "Release 1"/.test(e))
  );
  check(
    'bugs: --confirm-keys without a release refused',
    BG.summarize(s, { projectWide: true, confirmKeys: ['CARE-4'] }, { repoRoot: root }).errors
      .length > 0
  );
  const old = releaseSnapshot('Release 2', ['CARE-1']);
  old.release.keys = null;
  check(
    'bugs: snapshot without release keys refused',
    BG.summarize(old, { release: 'Release 2' }, { repoRoot: fixture(old) }).errors.some((e) =>
      /no bug keys|predates/.test(e)
    )
  );
  const unv = releaseSnapshot('Release 2', []);
  check(
    'bugs: unverified release refused with reason',
    BG.summarize(unv, { release: 'Release 2' }, { repoRoot: fixture(unv) }).errors.some((e) =>
      /could not be verified/.test(e)
    )
  );
  const bad = releaseSnapshot('Release 2', ['CARE-1', 'CARE-2']);
  bad.bugs = bad.bugs.map((b) => (b.key === 'CARE-6' ? { ...b, releases: ['Release 2'] } : b));
  check(
    'bugs: release keys inconsistent with bug fixVersions detected',
    BG.summarize(bad, { release: 'Release 2' }, { repoRoot: fixture(bad) }).errors.some((e) =>
      /missing from release keys: CARE-6/.test(e)
    )
  );
}
{
  // Contract validation: old schema, malformed records, counts that don't match the records
  const v1 = { ...snapshot(), schema: 'tracker-snapshot/1' };
  check(
    'bugs: old tracker-snapshot/1 refused → rerun Tracker',
    BG.summarize(v1, { projectWide: true }, { repoRoot: fixture(v1) }).errors.some((e) =>
      /tracker-snapshot\/1.*jira-bug-tracker-agent/.test(e)
    )
  );
  const noSummary = snapshot({ bugs: BUGS.map((b, i) => (i ? b : { ...b, summary: undefined })) });
  check(
    'bugs: malformed bug record (missing summary) detected',
    BG.summarize(noSummary, { projectWide: true }, { repoRoot: fixture(noSummary) }).errors.some(
      (e) => /CARE-1: missing or malformed field\(s\) summary/.test(e)
    )
  );
  const off = snapshot();
  off.summary = { ...off.summary, total: 9 };
  check(
    'bugs: summary total that does not match the bug records detected',
    BG.summarize(off, { projectWide: true }, { repoRoot: fixture(off) }).errors.some((e) =>
      /summary total 9/.test(e)
    )
  );
  const dup = snapshot({ bugs: [...BUGS, BUGS[0]] });
  check(
    'bugs: duplicate bug records detected',
    BG.summarize(dup, { projectWide: true }, { repoRoot: fixture(dup) }).errors.some((e) =>
      /duplicate bug CARE-1/.test(e)
    )
  );
  const wrongDate = snapshot({
    dashboard: 'outputs/jira-bug-tracker-agent/bug-dashboard-2020-01-01.md',
  });
  check(
    'bugs: dashboard date ≠ snapshot retrieval date detected',
    BG.summarize(wrongDate, { projectWide: true }, { repoRoot: fixture(wrongDate) }).errors.some(
      (e) => /dashboard date 2020-01-01/.test(e)
    )
  );
  const fb = snapshot({
    bugs: BUGS.map((b, i) => (i === 1 ? { ...b, priority: 'Medium', fallbacks: ['priority'] } : b)),
  });
  check(
    'bugs: priority Tracker substituted (no Jira priority) is never reported as P3',
    BG.summarize(fb, { projectWide: true }, { repoRoot: fixture(fb) }).errors.some((e) =>
      /no Jira priority \(CARE-2\)/.test(e)
    )
  );
  const pri = snapshot({
    bugs: BUGS.map((b) => ({ ...b, priority: 'Highest', severity: null })),
  });
  const rp = BG.summarize(
    pri,
    { projectWide: true, scale: 'severity' },
    { repoRoot: fixture(pri) }
  );
  check(
    'bugs: priority is never relabelled as severity',
    !rp.summary && rp.errors.some((e) => /only 0 of 6/.test(e))
  );
}
{
  // `latest` prefers the newest snapshot for the requested release over a newer project-wide one
  const relSnap = releaseSnapshot('Release 2', ['CARE-1'], { retrievedAt: iso(0.5) });
  const pwSnap = snapshot({ retrievedAt: iso(0.1) });
  const root = fixture(relSnap, [pwSnap]);
  const dir = path.join(root, 'outputs', 'jira-bug-tracker-agent', 'snapshots');
  const pick = (rel) => JSON.parse(fs.readFileSync(BG.latestSnapshot(dir, 'CARE', rel), 'utf8'));
  check(
    'bugs: latest picks the release snapshot for a release, newest for project-wide',
    pick('Release 2').release.name === 'Release 2' && pick(null).release === null
  );
}
{
  const s = snapshot({ complete: false });
  check(
    'bugs: incomplete snapshot refused',
    BG.summarize(s, { projectWide: true }, { repoRoot: fixture(s) }).errors.some((e) =>
      /INCOMPLETE/.test(e)
    )
  );
  const root = fixture(s);
  const r = run(root, ['bugs', '--snapshot', 'latest', '--project-wide']);
  check(
    'cli bugs: latest ignores incomplete snapshots → asks for Tracker run',
    r.code === 1 && /jira-bug-tracker-agent/.test(r.out),
    r.out
  );
  const none = fixture(null);
  const r2 = run(none, ['bugs', '--snapshot', 'latest', '--project-wide']);
  check(
    'cli bugs: no dashboard → exit 1, no manual counts',
    r2.code === 1 && /never typed in/.test(r2.out)
  );
  const wrong = snapshot({ projectKey: 'OTHER' });
  check(
    'bugs: snapshot of another Jira project refused',
    BG.summarize(
      wrong,
      { projectWide: true, projectKey: 'CARE' },
      { repoRoot: fixture(wrong) }
    ).errors.some((e) => /OTHER/.test(e))
  );
}

// ─── Quality gates ──────────────────────────────────────────────
{
  const { root, bugsRun } = ready();
  check(
    'cli bugs --into writes spec.bugs and resets bug confirmations',
    bugsRun.code === 0 && /need user confirmation/.test(bugsRun.out),
    bugsRun.out
  );
  const r = run(root, ['validate', specPath(root)]);
  check('validate: complete confirmed spec passes', r.code === 0 && /PASSED/.test(r.out), r.out);
  check(
    'validate: mandatory checklist "No" is flagged, not hidden',
    /readiness NOT confirmed/.test(r.out)
  );
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.testSummary[0].modules[0].pass = 35;
  writeSpec(root, s);
  const r = run(root, ['validate', specPath(root)]);
  check(
    'validate: module arithmetic mismatch blocks (never adjusted)',
    r.code === 3 && /Passed 35 \+ Failed 4 \+ Not Developed 2 = 41, not Total 40/.test(r.out),
    r.out
  );
  check(
    'validate: spec numbers left untouched',
    readSpec(root).testSummary[0].modules[0].pass === 35
  );
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.testSummary[0].expectedTotal = 70;
  s.testSummary[1].modules[0].total = 18.5;
  writeSpec(root, s);
  const r = run(root, ['validate', specPath(root)]);
  check(
    'validate: portal total reconciliation',
    /modules add up to 65, user-stated portal total is 70/.test(r.out),
    r.out
  );
  check('validate: non-integer counts rejected', /whole numbers/.test(r.out));
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.configuration.environments[0].roles = ['Provider (dr.ravi@carebridge.example)'];
  s.configuration.installation = ['Password: Winter2026'];
  s.configuration.environments[1].url = 'https://admin:secret@admin.qa.carebridge.example';
  writeSpec(root, s);
  const r = run(root, ['validate', specPath(root)]);
  check('validate: email username in config blocked', r.code === 3 && /email address/.test(r.out));
  check('validate: password value blocked', /credential label/.test(r.out));
  check('validate: credentials in URL blocked', /without credentials/.test(r.out));
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.project.client = '[Client name]';
  s.team.designLead = '';
  s.confirmed.testSummary = false;
  s.checklist[0].answer = 'probably';
  writeSpec(root, s);
  const r = run(root, ['validate', specPath(root)]);
  check(
    'validate: template placeholder blocked',
    /unresolved placeholder "\[Client name\]"/.test(r.out)
  );
  check(
    'validate: missing stakeholder asked for, not invented',
    /team.designLead is missing/.test(r.out)
  );
  check(
    'validate: unconfirmed step blocks',
    /not confirmed by the user yet: testSummary/.test(r.out)
  );
  check('validate: checklist answer must be Y/N', /answer must be Y or N/.test(r.out));
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.bugs.rows[0].fixed += 1;
  s.bugs.totals.fixed += 1;
  writeSpec(root, s);
  const r = run(root, ['validate', specPath(root)]);
  check(
    'validate: hand-edited bug counts detected against snapshot',
    r.code === 3 && /differ from the Tracker snapshot/.test(r.out),
    r.out
  );
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.knownIssues.issues = [{ key: 'CARE-1', description: 'Resolved one' }];
  writeSpec(root, s);
  check(
    'validate: known issue must be a pending bug in scope',
    /CARE-1 is not a pending bug/.test(run(root, ['validate', specPath(root)]).out)
  );
}
{
  const { root } = ready({ scope: [{ portal: 'Patient Mobile App', features: ['Login'] }] });
  check(
    'validate: mobile portal warned (web-only)',
    /mobile app/.test(run(root, ['validate', specPath(root)]).out)
  );
}

// ─── Markdown backup ────────────────────────────────────────────
{
  const { root } = ready();
  const r = run(root, ['render', specPath(root)]);
  const md = fs.readFileSync(mdPath(root), 'utf8');
  check('render: Markdown backup written', r.code === 0 && fs.existsSync(mdPath(root)), r.out);
  const heads = md
    .split('\n')
    .filter((l) => /^#{2,3} /.test(l))
    .map((l) => l.replace(/^#+ /, ''));
  check(
    'render: every required section exactly once',
    D.REQUIRED_HEADINGS.every((h) => heads.filter((x) => x === h).length === 1),
    heads.join(' / ')
  );
  check(
    'render: credentials statement present, no credentials',
    md.includes(D.CREDENTIAL_NOTE) && !D.scanCredentials(md).length
  );
  check('render: document identifier pattern', md.includes('CareBridge_Release_Note_M2'));
  check(
    'render: grand total row',
    /\| \*\*Grand Total\*\* \| \*\*83\*\* \| \*\*74\*\* \| \*\*7\*\* \| \*\*2\*\* \|/.test(md)
  );
  check(
    'render: bug table labelled Priority with scope',
    /\| Priority \| Total \| Fixed \| Pending \|/.test(md) && /Project-wide/.test(md)
  );
  check(
    'render: readiness not declared when checklist has No',
    /Release readiness is not confirmed: checklist item\(s\) 3/.test(md)
  );
  run(root, ['render', specPath(root)]);
  check(
    'render: idempotent (same bytes, no duplicate sections)',
    fs.readFileSync(mdPath(root), 'utf8') === md
  );
  const sel = selectReleaseNotes({ dir: path.dirname(mdPath(root)), release: 'Release_02' });
  check('render: Tracker can select the note by Release ID', sel.status === 'selected');
  const up = upsertSection(md, `${START}\n## Bug Status Summary\n\nx\n${END}`);
  fs.writeFileSync(mdPath(root), up.text);
  run(root, ['render', specPath(root)]);
  const again = fs.readFileSync(mdPath(root), 'utf8');
  check(
    'render: Tracker Bug Status Summary block preserved on re-render',
    again.split(START).length === 2 && again.indexOf(START) < again.indexOf('## Release Checklist')
  );
}
{
  // Release-specific note end-to-end: CLI bugs (with a user-confirmed key) → gates → Markdown
  const s = releaseSnapshot('Release 2', ['CARE-1', 'CARE-2', 'CARE-5'], {
    other: { 'CARE-3': 'Release 1' },
  });
  const root = fixture(s);
  const before = spec();
  writeSpec(root, before);
  const b = run(root, [
    'bugs',
    '--snapshot',
    'latest',
    '--release',
    'Release 2',
    '--confirm-keys',
    'CARE-4',
    '--into',
    specPath(root),
  ]);
  const after = readSpec(root);
  check(
    'cli bugs --release: scope, user-confirmed key and no-fixVersions warning',
    b.code === 0 &&
      after.bugs.totals.total === 4 &&
      after.bugs.scope.confirmedKeys.join() === 'CARE-4' &&
      /WARN .*1 project bug\(s\) \(0 unresolved\) have no fixVersions/.test(b.out),
    b.out
  );
  check(
    'cli bugs: test execution metrics untouched (never inferred from bug counts)',
    JSON.stringify(after.testSummary) === JSON.stringify(before.testSummary) &&
      after.expectedGrandTotal === before.expectedGrandTotal
  );
  after.confirmed.bugs = true;
  after.confirmed.knownIssues = true;
  after.fixedIssues = {
    issues: [{ key: 'CARE-1', description: 'Visit summary PDF now includes vitals.' }],
  };
  after.knownIssues.issues = [{ key: 'CARE-2', description: 'Vitals chart may load slowly.' }];
  writeSpec(root, after);
  const v = run(root, ['validate', specPath(root)]);
  check('validate: release note with fixed + known issue keys passes', v.code === 0, v.out);
  run(root, ['render', specPath(root)]);
  const md = fs.readFileSync(mdPath(root), 'utf8');
  check(
    'render: release scope names user-confirmed keys; fixed key table with resolution',
    /Release 2 \(verified via Jira fixVersions; plus 1 bug\(s\) without a fixVersions value confirmed for this release: CARE-4\)/.test(
      md
    ) && /\| CARE-1 \| P1 \| Fixed \| Visit summary PDF now includes vitals\. \|/.test(md),
    md.split('Issues / Bugs / Defects Fixed')[1]
  );
  const heads = md
    .split('\n')
    .filter((l) => /^#{2,3} /.test(l))
    .map((l) => l.replace(/^#+ /, ''));
  check(
    'render: template sections intact with fixed-issue list',
    D.REQUIRED_HEADINGS.every((h) => heads.filter((x) => x === h).length === 1)
  );
  const pub = run(root, ['publish', specPath(root), '--folder', 'My Drive']);
  check(
    'publish: release note with fixed-issue keys created and PASSED verification (fake Docs)',
    pub.code === 0 && /PASSED/.test(pub.out),
    pub.out
  );
  after.fixedIssues.issues = [{ key: 'CARE-3', description: 'Fixed in another release.' }];
  writeSpec(root, after);
  check(
    'validate: a bug fixed outside the release cannot be listed as fixed',
    /fixedIssues: CARE-3 is not a fixed bug in the confirmed release scope/.test(
      run(root, ['validate', specPath(root)]).out
    )
  );
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.fixedIssues = {
    issues: [{ key: 'CARE-1', description: 'Visit summary PDF now includes vitals.' }],
  };
  writeSpec(root, s);
  const v = run(root, ['validate', specPath(root)]);
  check(
    'validate: project-wide resolved bugs are never listed as fixed in this release',
    v.code === 3 && /only for a release-specific bug summary/.test(v.out),
    v.out
  );
  s.fixedIssues = { issues: [] };
  writeSpec(root, s);
  run(root, ['render', specPath(root)]);
  check(
    'render: project-wide pending bugs not presented as known issues of this release',
    /project-wide, not confirmed to affect this release/.test(fs.readFileSync(mdPath(root), 'utf8'))
  );
}
{
  const { root } = ready();
  const outside = path.join(root, 'spec.json');
  fs.copyFileSync(specPath(root), outside);
  check(
    'render: spec outside outputs/release-note-agent refused',
    run(root, ['render', outside]).code === 1
  );
}

// ─── Google Doc ─────────────────────────────────────────────────
{
  const { root } = ready();
  const dry = run(root, ['publish', specPath(root), '--dry-run']);
  check(
    'publish --dry-run creates nothing',
    dry.code === 0 && /DRY RUN/.test(dry.out) && !fs.existsSync(path.join(root, 'fake-state.json')),
    dry.out
  );
  const r = run(root, ['publish', specPath(root), '--folder', 'My Drive']);
  const st = fakeState(root);
  check(
    'publish: Google Doc created via integration',
    r.code === 0 && Object.keys(st.docs).length === 1,
    r.out
  );
  check(
    'publish: doc titled {DocId} - {Release Name}',
    st.docs.doc1.name === 'CareBridge_Release_Note_M2 - Release 2'
  );
  check(
    'publish: verification passed against the Doc export',
    /Doc verification: PASSED/.test(r.out)
  );
  check(
    'publish: reports the URL returned for the created Doc',
    /https:\/\/docs\.google\.com\/document\/d\/doc1\/edit/.test(r.out)
  );
  check(
    'publish: footer added',
    st.docs.doc1.footer === 'CareBridge_Release_Note_M2 · Version 1.0'
  );
  const sp = readSpec(root);
  check(
    'publish: Doc id/url recorded in spec',
    sp.googleDoc && sp.googleDoc.id === 'doc1' && sp.googleDoc.verified === true
  );
  check('publish: Markdown backup saved alongside', fs.existsSync(mdPath(root)));
  const again = run(root, ['publish', specPath(root)]);
  check(
    'publish: second publish refused (no duplicate Doc)',
    again.code === 2 && Object.keys(fakeState(root).docs).length === 1,
    again.out
  );
  const rv = run(root, ['review', specPath(root)]);
  check(
    'review: clean note → no issues',
    rv.code === 0 &&
      /Markdown backup matches/.test(rv.out) &&
      /Doc verification: PASSED/.test(rv.out),
    rv.out
  );
  fs.appendFileSync(mdPath(root), '\nExtra hand edit\n');
  const rv2 = run(root, ['review', specPath(root)]);
  check(
    'review: hand-edited Markdown detected, nothing changed',
    rv2.code === 4 && /differs from the confirmed spec/.test(rv2.out)
  );
  const s = readSpec(root);
  s.release.version = '1.1';
  s.revisions.push({
    description: 'Updated known issues',
    preparedBy: 'Meera Kulkarni',
    version: '1.1',
    date: '2026-10-31',
    approvedBy: 'Arjun Desai',
  });
  writeSpec(root, s);
  const up = run(root, ['update', 'https://docs.google.com/document/d/doc1/edit', specPath(root)]);
  check(
    'update: same release Doc replaced and re-verified',
    up.code === 0 &&
      /Updated Google Doc/.test(up.out) &&
      fakeState(root).log.includes('update doc1'),
    up.out
  );
  const st2 = fakeState(root);
  st2.docs.doc9 = { name: 'Someone Else Doc', html: '<p></p>' };
  fs.writeFileSync(path.join(root, 'fake-state.json'), JSON.stringify(st2));
  const wrong = run(root, ['update', 'doc9', specPath(root)]);
  check(
    'update: a different Doc is never overwritten',
    wrong.code === 2 && !fakeState(root).log.includes('update doc9')
  );
}
{
  const { root } = ready();
  const r = run(root, ['publish', specPath(root)], { RELEASE_NOTE_FAKE_CORRUPT: '1' });
  check(
    'publish: incomplete Doc fails verification (exit 4, no success claim)',
    r.code === 4 && /FAILED verification/.test(r.out) && !/Google Doc ready/.test(r.out),
    r.out
  );
  check(
    'publish: failed verification recorded as not verified',
    readSpec(root).googleDoc.verified === false
  );
}
{
  const { root } = ready();
  const r = run(root, ['publish', specPath(root)], { RELEASE_NOTE_FAKE_DOWN: '1' });
  check(
    'publish: Google unavailable → exit 5, Markdown kept, no URL invented',
    r.code === 5 && fs.existsSync(mdPath(root)) && !/docs\.google\.com/.test(r.out),
    r.out
  );
}
{
  const { root } = ready();
  const s = readSpec(root);
  s.testSummary[0].modules[0].fail = 99;
  writeSpec(root, s);
  const r = run(root, ['publish', specPath(root)]);
  check(
    'publish: failing quality gate creates no Doc',
    r.code === 3 && !fs.existsSync(path.join(root, 'fake-state.json'))
  );
}

// ─── Verifier unit checks ───────────────────────────────────────
{
  check(
    'verify: unwraps Google redirect links',
    V.unwrap('https://www.google.com/url?q=https%3A%2F%2Fa.example%2Fx&amp;sa=D') ===
      'https://a.example/x'
  );
  const p = V.parseHtml(
    '<h1><span>Index</span></h1><table><tr><td><p><span>A&amp;B</span></p></td></tr></table>'
  );
  check(
    'verify: parses headings and table cells',
    p.headings[0].text === 'Index' && p.tables[0][0][0] === 'A&B'
  );
}

// ─── No Jira writes / no client delivery ────────────────────────
{
  const src = ['release-note.js', 'lib/bugs.js', 'lib/doc.js', 'lib/verify.js', 'lib/google.js']
    .map((f) => fs.readFileSync(path.join(DIR, f), 'utf8'))
    .join('\n');
  check(
    'static: no Jira client or write calls',
    !/jira-rest|jira_post|jira_put|\/rest\/api/i.test(src)
  );
  check('static: no email/chat sending', !/sendMail|send_message|webhook/i.test(src));
}

for (const f of fixtures) fs.rmSync(f, { recursive: true, force: true });
console.log(`\n${PASS} passed, ${FAIL} failed`);
process.exit(FAIL ? 1 : 0);
