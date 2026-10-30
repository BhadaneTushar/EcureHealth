#!/usr/bin/env node
/**
 * Tests for the Jira Bug Tracker backbone (pagination, reconciliation, fallbacks, release notes,
 * aging/trends, history, review, read-only REST) — run from repo root:
 *   node tests/jira-bug-tracker/test-jira-bug-tracker.js
 *
 * Synthetic data only. Each CLI case runs in a throw-away fixture dir in the OS temp dir with its own
 * project-context, outputs and release-note folders, so the repo is never touched. REST cases use an
 * injected fake fetch — no network, no Jira.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const DIR = path.join(REPO, 'automation', 'scripts', 'jira-bug-tracker');
const CLI = path.join(DIR, 'tracker.js');
const rest = require(path.join(DIR, 'lib', 'jira-rest.js'));
const { parseContext } = require(path.join(DIR, 'lib', 'config.js'));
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

const CONTEXT = `# Project Context

## Jira / Project Management

- **Project Key**: CLIN
- **Bug Workflow**: Open → In Progress → Ready for Testing → Done
- **Bug Reopened Status**: Reopened
- **Timezone**: Asia/Kolkata
- **Sprint Duration**: [2 weeks]

## Current Phase
`;

const NOW = '2026-10-20T06:30:00Z';

function bug(
  n,
  {
    status = 'Open',
    priority = 'High',
    assignee = 'Priya Raman',
    created = '2026-10-01T05:00:00Z',
    resolved = null,
    versions,
    summary,
  } = {}
) {
  const fields = {
    summary: summary || `Appointment reminder shows wrong slot time (${n})`,
    status: { name: status, statusCategory: { name: status === 'Done' ? 'Done' : 'In Progress' } },
    priority: priority === null ? null : { name: priority },
    assignee: assignee === null ? null : { displayName: assignee },
    created,
    updated: created,
    resolutiondate: resolved,
    issuetype: { name: 'Bug' },
  };
  if (versions !== undefined) fields.fixVersions = versions.map((v) => ({ name: v }));
  if (priority === undefined) delete fields.priority;
  return { key: `CLIN-${n}`, fields };
}

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tracker-test-'));
  fixtures.push(root);
  fs.writeFileSync(path.join(root, 'project-context.md'), CONTEXT);
  fs.mkdirSync(path.join(root, 'pages'));
  fs.mkdirSync(path.join(root, 'rn'));
  return root;
}

function run(root, args) {
  const r = spawnSync(
    process.execPath,
    [
      CLI,
      ...args,
      '--context',
      path.join(root, 'project-context.md'),
      '--out-dir',
      path.join(root, 'out'),
      '--release-dir',
      path.join(root, 'rn'),
    ],
    { encoding: 'utf8' }
  );
  const lastLine = (r.stdout || '').trim().split(/\r?\n/).pop();
  let json = null;
  try {
    json = JSON.parse(lastLine);
  } catch {
    /* no json */
  }
  return { code: r.status, json, stdout: r.stdout, stderr: r.stderr };
}

function writePages(root, pages) {
  pages.forEach((p, i) =>
    fs.writeFileSync(
      path.join(root, 'pages', `page-${String(i + 1).padStart(3, '0')}.json`),
      JSON.stringify(p)
    )
  );
}

function build(root, extra = []) {
  return run(root, [
    'build',
    '--input',
    path.join(root, 'pages'),
    '--source',
    'mcp',
    '--retrieved-at',
    NOW,
    '--now',
    NOW,
    ...extra,
  ]);
}

function read(root, rel) {
  return fs.readFileSync(path.join(root, rel), 'utf8');
}

const STANDARD = [
  bug(1, {
    status: 'Open',
    priority: 'Highest',
    created: '2026-08-01T05:00:00Z',
    versions: ['Release_01'],
  }),
  bug(2, {
    status: 'In Progress',
    priority: 'High',
    assignee: 'Daniel Okafor',
    created: '2026-10-15T05:00:00Z',
    versions: ['Release_01'],
  }),
  bug(3, {
    status: 'Ready for Testing',
    priority: 'Medium',
    created: '2026-10-10T05:00:00Z',
    versions: ['Release_01'],
  }),
  bug(4, {
    status: 'Done',
    priority: 'Low',
    created: '2026-10-05T05:00:00Z',
    resolved: '2026-10-18T05:00:00Z',
    versions: ['Release_01'],
  }),
  bug(5, {
    status: 'Done',
    priority: 'High',
    created: '2026-09-01T05:00:00Z',
    resolved: '2026-09-20T05:00:00Z',
    versions: ['Release_02'],
  }),
  bug(6, { status: 'Blocked', priority: 'Medium', created: '2026-10-12T05:00:00Z', versions: [] }),
  bug(7, {
    status: 'Open',
    priority: null,
    assignee: null,
    created: '2026-10-19T05:00:00Z',
    versions: [],
  }),
  bug(8, {
    status: 'Reopened',
    priority: 'High',
    created: '2026-10-02T05:00:00Z',
    versions: ['Release_01'],
  }),
];

function releaseNote(id, name) {
  return `# Release Notes\n## For\n## Clinic Scheduling\n\n## SUMMARY\n\n| Field | Value |\n|-------|-------|\n| Release ID | ${id} |\n| Release Name | ${name} |\n\n## ISSUES / BUGS / DEFECTS FIXED\n\n| Priority | Total | Fixed | Pending |\n|----------|-------|-------|---------|\n| P1 | 1 | 0 | 1 |\n\n## RELEASE CHECKLIST\n\n| # | Description | Y/N |\n|---|-------------|-----|\n| 1 | Code reviewed? | Y |\n`;
}

async function main() {
  // ── config ──
  {
    const c = parseContext(CONTEXT);
    check(
      'config: project key + canonical status mapping from Bug Workflow',
      c.projectKey === 'CLIN' &&
        c.statusMap['ready for testing'] === 'ready_for_testing' &&
        c.statusMap.done === 'completed' &&
        c.statusMap.reopened === 'open'
    );
    check(
      'config: placeholders and unknown statuses are not mapped',
      !c.statusMap.blocked && Object.keys(c.sla).length === 0 && c.timezone === 'Asia/Kolkata'
    );
    const c2 = parseContext(
      CONTEXT.replace(
        '- **Sprint',
        '- **Bug Status Mapping**: Triage=open · QA Verified=completed · Closed=wrongcat\n- **Sprint'
      )
    );
    check(
      'config: explicit Bug Status Mapping wins, invalid category reported',
      c2.statusMap.triage === 'open' &&
        c2.statusMap['qa verified'] === 'completed' &&
        !c2.statusMap.done &&
        c2.problems.length === 1
    );
  }

  // ── 1. pagination (REST fallback, fake fetch) + 16. GET only ──
  {
    const methods = [];
    const all = Array.from({ length: 250 }, (_, i) => bug(i + 1));
    const fake = async (url, opts) => {
      methods.push(opts.method);
      const u = new URL(url);
      const tok = Number(u.searchParams.get('nextPageToken') || 0);
      const slice = all.slice(tok, tok + 100);
      const last = tok + 100 >= all.length;
      return {
        status: 200,
        ok: true,
        json: async () => ({
          issues: slice,
          isLast: last,
          nextPageToken: last ? undefined : String(tok + 100),
        }),
      };
    };
    const r = await rest.fetchAllBugs({
      baseUrl: 'https://jira.example.test',
      email: 'qa@example.test',
      token: 'x',
      projectKey: 'CLIN',
      fetchImpl: fake,
      sleep: async () => {},
    });
    check(
      '1 pagination: Cloud nextPageToken paging retrieves all 250 bugs',
      r.issues.length === 250 && r.meta.complete && r.meta.pages === 3
    );
    check(
      '16 read-only: every REST request is GET',
      methods.length === 3 && methods.every((m) => m === 'GET')
    );

    const legacyCalls = [];
    const legacy = async (url) => {
      legacyCalls.push(url);
      if (url.includes('/rest/api/3/')) return { status: 404, ok: false };
      const startAt = Number(new URL(url).searchParams.get('startAt'));
      return {
        status: 200,
        ok: true,
        json: async () => ({ issues: all.slice(startAt, startAt + 100), total: 250, startAt }),
      };
    };
    const r2 = await rest.fetchAllBugs({
      baseUrl: 'https://jira.example.test',
      email: 'a',
      token: 'b',
      projectKey: 'CLIN',
      fetchImpl: legacy,
      sleep: async () => {},
    });
    check(
      '1 pagination: Server/DC fallback pages by startAt to total',
      r2.issues.length === 250 && r2.meta.complete && r2.meta.endpoint === '/rest/api/2/search'
    );

    const capped = await rest.fetchAllBugs({
      baseUrl: 'https://jira.example.test',
      email: 'a',
      token: 'b',
      projectKey: 'CLIN',
      fetchImpl: fake,
      maxPages: 2,
      sleep: async () => {},
    });
    check(
      '1 pagination: max-pages cap marks result incomplete',
      !capped.meta.complete && capped.issues.length === 200 && /max-pages/.test(capped.meta.reason)
    );
    check(
      'JQL keeps original semantics and rejects injection',
      rest.buildJql('CLIN') ===
        'issuetype = Bug AND project = CLIN ORDER BY priority ASC, created DESC' &&
        (() => {
          try {
            rest.buildJql('CLIN OR 1=1');
            return false;
          } catch (e) {
            return e.code === 'INVALID_KEY';
          }
        })()
    );
  }

  // ── 5. retry once then succeed; auth failure surfaces ──
  {
    let n = 0;
    const flaky = async () => {
      n++;
      if (n === 1) throw new Error('ECONNRESET');
      return { status: 200, ok: true, json: async () => ({ issues: [bug(1)], isLast: true }) };
    };
    const r = await rest.fetchAllBugs({
      baseUrl: 'https://jira.example.test',
      email: 'a',
      token: 'b',
      projectKey: 'CLIN',
      fetchImpl: flaky,
      sleep: async () => {},
    });
    check(
      '5 fallback: REST network error is retried once and succeeds',
      r.issues.length === 1 && n === 2
    );
    let code = null;
    try {
      await rest.fetchAllBugs({
        baseUrl: 'https://jira.example.test',
        email: 'a',
        token: 'secret-token-value',
        projectKey: 'CLIN',
        fetchImpl: async () => ({ status: 401, ok: false }),
        sleep: async () => {},
      });
    } catch (e) {
      code = e.code;
      check(
        '5 fallback: auth error message never contains the token',
        !/secret-token-value/.test(e.message)
      );
    }
    check('5 fallback: 401 reported as AUTH failure', code === 'AUTH');
  }

  // ── 6. total retrieval failure → exit 3, nothing written ──
  {
    const root = fixture();
    const r = spawnSync(
      process.execPath,
      [
        CLI,
        'fetch',
        '--no-dotenv',
        '--context',
        path.join(root, 'project-context.md'),
        '--out-dir',
        path.join(root, 'out'),
      ],
      // no JIRA_* vars and no .env loading → the fetch can never reach a real Jira
      {
        encoding: 'utf8',
        env: { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot },
        cwd: root,
      }
    );
    check(
      '6 failure: REST failure exits 3 with no raw/dashboard output',
      r.status === 3 && !fs.existsSync(path.join(root, 'out')),
      `exit ${r.status} ${r.stderr}`
    );
  }

  // ── 2/3/12/14/7 standard build ──
  const root = fixture();
  writePages(root, [
    { issues: STANDARD.slice(0, 5), total: 8, startAt: 0 },
    { issues: STANDARD.slice(5), total: 8, startAt: 5 },
  ]);
  const b = build(root, ['--release', 'Release_09']);
  check(
    'build: complete legacy pages build successfully',
    b.code === 0 && b.json && b.json.status === 'ok',
    b.stderr
  );
  const s = b.json && b.json.summary;
  check(
    '2 reconcile: remaining + completed + unmapped = total',
    s && s.total === 8 && s.remaining + s.completed + s.unmapped === 8
  );
  check(
    '2 reconcile: categories counted per configured mapping',
    s &&
      s.open === 3 &&
      s.in_progress === 1 &&
      s.ready_for_testing === 1 &&
      s.completed === 2 &&
      s.unmapped === 1
  );
  const dashText = b.json ? fs.readFileSync(path.resolve(REPO, b.json.dashboard), 'utf8') : '';
  check(
    '2 reconcile: every reconciliation check OK',
    /Counts reconciled/.test(dashText) && !/MISMATCH/.test(dashText)
  );
  check(
    '3 unmapped: "Blocked" reported separately, not as open or completed',
    /## Unmapped Status Bugs \(1\)/.test(dashText) &&
      /\| Blocked \| Unmapped/.test(dashText) &&
      /Map "Blocked"/.test(dashText)
  );
  check(
    '3 fallbacks: missing priority counted as Medium and disclosed',
    /1 bug\(s\) had no priority — counted as Medium/.test(dashText)
  );
  check(
    '3 fallbacks: genuinely unassigned bug shown as Unassigned',
    /CLIN-7 \|[^\n]*\| Unassigned \|/.test(dashText)
  );
  check(
    '12 aging: oldest unresolved CLIN-1 is 80 days old',
    /Oldest unresolved bug:\*\* CLIN-1 — .*\(80 days\)/.test(dashText)
  );
  check(
    '12 trends: 7-day created/resolved event counts',
    /Bugs created this week:\*\* 2 /.test(dashText) &&
      /Bugs resolved this week:\*\* 1 /.test(dashText)
  );
  check(
    '12 dates: retrieval time shown in configured timezone',
    /Data retrieved:\*\* 2026-10-20 12:00 \(Asia\/Kolkata\)/.test(dashText)
  );
  check(
    '14 history: no snapshots → comparison unavailable, no invented baseline',
    /Comparison with Previous Dashboard\n\nUnavailable — no prior dashboard snapshots/.test(
      dashText
    ) && /Net change in unresolved bugs \(7 days\):\*\* Unavailable/.test(dashText)
  );
  check(
    '7 labelling: unknown release → project-wide label, not release-specific',
    /Release context:\*\* Project-wide — release-specific counts for `Release_09` could not be verified/.test(
      dashText
    ) && b.json.release.verified === false
  );
  check(
    'risk: reopened status + awaiting retest + no severity → unavailable',
    /Currently reopened:\*\* 1 in status "Reopened"/.test(dashText) &&
      /Awaiting retest \(Ready for Testing\):\*\* 1 — CLIN-3/.test(dashText) &&
      /Blocker\/Critical unresolved:\*\* Unavailable/.test(dashText)
  );
  check(
    'risk: no SLA configured → no breach claimed',
    /Age SLA:\*\* none configured/.test(dashText) && !/exceed/.test(dashText)
  );
  check(
    'assignees: ownership disclaimer present',
    /not a measure of individual performance/.test(dashText)
  );

  // ── 13 history: valid snapshot used; incomplete / other-project ignored ──
  {
    const snapDir = path.join(root, 'out', 'snapshots');
    const valid = JSON.parse(fs.readFileSync(path.resolve(REPO, b.json.snapshot), 'utf8'));
    const older = {
      ...valid,
      retrievedAt: '2026-10-13T06:00:00Z',
      summary: { ...valid.summary, remaining: 3, highPriorityRemaining: 1 },
      remainingKeys: ['CLIN-1', 'CLIN-9'],
    };
    fs.writeFileSync(
      path.join(snapDir, 'bug-snapshot-2026-10-13-060000.json'),
      JSON.stringify(older)
    );
    fs.writeFileSync(
      path.join(snapDir, 'bug-snapshot-2026-10-19-000000.json'),
      JSON.stringify({
        ...valid,
        retrievedAt: '2026-10-19T00:00:00Z',
        complete: false,
        summary: { ...valid.summary, remaining: 99 },
      })
    );
    fs.writeFileSync(
      path.join(snapDir, 'bug-snapshot-2026-10-19-010000.json'),
      JSON.stringify({ ...valid, projectKey: 'OTHR', retrievedAt: '2026-10-19T01:00:00Z' })
    );
    // b's own snapshot (same retrieval time) stays — a same-time rerun is neither a baseline nor "invalid"
    const b2 = build(root);
    const d2 = fs.readFileSync(path.resolve(REPO, b2.json.dashboard), 'utf8');
    check(
      '13 history: compares against latest VALID snapshot (incomplete/other project skipped)',
      /Baseline: snapshot retrieved 2026-10-13 11:30/.test(d2) &&
        /\(2 invalid\/incomplete snapshot\(s\) ignored\)/.test(d2) &&
        !/\| 99 \|/.test(d2)
    );
    check(
      '13 history: 7-day net change uses the 7-day-old snapshot',
      /Net change in unresolved bugs \(7 days\):\*\* \+2 \(3 → 5/.test(d2)
    );
    check(
      '13 history: newly / no-longer unresolved keys listed',
      /No longer unresolved since previous: 1 — CLIN-9/.test(d2)
    );
  }

  // ── 1. incomplete pagination refused ──
  {
    const r = fixture();
    writePages(r, [{ issues: STANDARD.slice(0, 5), total: 8, startAt: 0 }]);
    const x = build(r);
    check(
      '1 incomplete: missing page → exit 2 and no dashboard',
      x.code === 2 && !fs.existsSync(path.join(r, 'out'))
    );
    const r2 = fixture();
    writePages(r2, [{ issues: STANDARD.slice(0, 5), nextPageToken: 'abc' }]);
    const y = build(r2);
    check('1 incomplete: Cloud page without isLast → exit 2', y.code === 2);
    const r3 = fixture();
    writePages(r3, [{ issues: STANDARD.slice(0, 5) }]);
    check(
      '1 incomplete: no total/no last-page marker → refused (unverifiable)',
      build(r3).code === 2
    );
  }

  // ── 4. zero bugs ──
  {
    const r = fixture();
    writePages(r, [{ issues: [], total: 0, startAt: 0 }]);
    const x = build(r);
    const d =
      x.json && x.json.dashboard
        ? fs.readFileSync(path.resolve(REPO, x.json.dashboard), 'utf8')
        : '';
    check(
      '4 zero bugs: valid dashboard with "No bugs found"',
      x.code === 0 &&
        /\*\*Total Bugs:\*\* 0/.test(d) &&
        /No bugs found\./.test(d) &&
        /Counts reconciled/.test(d)
    );
  }

  // ── wrong project rejected ──
  {
    const r = fixture();
    writePages(r, [{ issues: [{ ...bug(1), key: 'OTHR-1' }], total: 1, startAt: 0 }]);
    check('invalid data: issue from another project → exit 2', build(r).code === 2);
    check(
      'invalid key: bad --project reported with exit 1',
      run(r, ['build', '--input', path.join(r, 'pages'), '--project', 'bad key']).code === 1
    );
  }

  // ── 7/8/9/10/11 release notes ──
  {
    const r = fixture();
    writePages(r, [{ issues: STANDARD, total: 8, startAt: 0 }]);
    const x = build(r, ['--release', 'Release_01']);
    check(
      '7 release: fix version present → release-specific counts verified',
      x.json.release.verified === true
    );
    const d = fs.readFileSync(path.resolve(REPO, x.json.dashboard), 'utf8');
    check(
      '7 release: release table counts only Release_01 bugs',
      /\| Bugs on release \| 5 \|/.test(d) &&
        /\| Unresolved \| 4 \|/.test(d) &&
        /\| Highest\/High unresolved \| 3 \|/.test(d)
    );

    const rn = path.join(r, 'rn');
    fs.writeFileSync(
      path.join(rn, 'ReleaseNote-M1-2026-10-01.md'),
      releaseNote('Release_01', 'Release 1')
    );
    fs.writeFileSync(
      path.join(rn, 'ReleaseNote-M2-2026-10-19.md'),
      releaseNote('Release_02', 'Release 2')
    );
    const m2Before = fs.readFileSync(path.join(rn, 'ReleaseNote-M2-2026-10-19.md'), 'utf8');
    const snap = path.resolve(REPO, x.json.snapshot);
    const u1 = run(r, ['release-notes', '--snapshot', snap]);
    check(
      '8 selection: Release_01 note chosen (not the newest file)',
      u1.code === 0 && /ReleaseNote-M1/.test(u1.json.file) && u1.json.result === 'inserted',
      u1.stderr
    );
    const after1 = fs.readFileSync(path.join(rn, 'ReleaseNote-M1-2026-10-01.md'), 'utf8');
    check(
      '8 selection: other release note untouched',
      fs.readFileSync(path.join(rn, 'ReleaseNote-M2-2026-10-19.md'), 'utf8') === m2Before
    );
    check(
      'release block: verified scope + project key + dashboard link + no readiness claim',
      /\*\*Scope:\*\* Release `Release_01`/.test(after1) &&
        /Jira project: `CLIN`/.test(after1) &&
        /bug-dashboard-2026-10-20\.md/.test(after1) &&
        /not a release-readiness decision/.test(after1)
    );
    check(
      'release block: inserted before RELEASE CHECKLIST',
      after1.indexOf('## Bug Status Summary') < after1.indexOf('## RELEASE CHECKLIST')
    );
    const stripped = after1.replace(
      /\n<!-- tracker:bug-status-summary:start -->[\s\S]*<!-- tracker:bug-status-summary:end -->\n/,
      ''
    );
    check(
      '10 preservation: content outside the block is byte-identical',
      stripped === releaseNote('Release_01', 'Release 1')
    );
    const u2 = run(r, ['release-notes', '--snapshot', snap]);
    const after2 = fs.readFileSync(path.join(rn, 'ReleaseNote-M1-2026-10-01.md'), 'utf8');
    check(
      '9 idempotent: second run unchanged, single block',
      u2.json.result === 'unchanged' &&
        after2 === after1 &&
        after2.split('tracker:bug-status-summary:start').length === 2
    );

    // a newer run replaces the block in place
    writePages(r, [{ issues: STANDARD.slice(0, 7), total: 7, startAt: 0 }]);
    const x2 = build(r, ['--release', 'Release_01', '--retrieved-at', '2026-10-20T07:00:00Z']);
    const u3 = run(r, ['release-notes', '--snapshot', path.resolve(REPO, x2.json.snapshot)]);
    const after3 = fs.readFileSync(path.join(rn, 'ReleaseNote-M1-2026-10-01.md'), 'utf8');
    check(
      '9 update: newer snapshot replaces block, still one block',
      u3.json.result === 'updated' &&
        after3.split('tracker:bug-status-summary:start').length === 2 &&
        /\| Total bugs \| 7 \| 4 \|/.test(after3)
    );

    // 7: unverified release keeps project-wide label in release notes
    const r9 = fixture();
    writePages(r9, [{ issues: STANDARD, total: 8, startAt: 0 }]);
    const snap9 = path.resolve(REPO, build(r9, ['--release', 'Release_09']).json.snapshot);
    const note9 = path.join(r9, 'rn', 'ReleaseNote-M9-2026-10-20.md');
    fs.writeFileSync(note9, releaseNote('Release_09', 'Release 9'));
    const u4 = run(r9, ['release-notes', '--snapshot', snap9]);
    const m9After = fs.readFileSync(note9, 'utf8');
    check(
      '7 labelling: unverified release written as project-wide in release notes',
      u4.code === 0 &&
        u4.json.scope === 'project-wide' &&
        /\*\*Scope:\*\* Project-wide counts\. Release-specific counts for `Release_09` could not be verified/.test(
          m9After
        ) &&
        !/\| Release Release_09 \|/.test(m9After),
      u4.stderr
    );

    // 11 ambiguous
    fs.writeFileSync(
      path.join(rn, 'ReleaseNote-M1-2026-10-15.md'),
      releaseNote('Release_01', 'Release 1 rev')
    );
    const snapshotFiles = ['ReleaseNote-M1-2026-10-01.md', 'ReleaseNote-M1-2026-10-15.md'].map(
      (f) => fs.readFileSync(path.join(rn, f), 'utf8')
    );
    const u5 = run(r, ['release-notes', '--snapshot', snap]);
    check(
      '11 ambiguous: two matching notes → exit 4, both unchanged',
      u5.code === 4 &&
        u5.json.candidates.length === 2 &&
        ['ReleaseNote-M1-2026-10-01.md', 'ReleaseNote-M1-2026-10-15.md'].every(
          (f, i) => fs.readFileSync(path.join(rn, f), 'utf8') === snapshotFiles[i]
        )
    );

    // conflict: manual section without markers
    fs.writeFileSync(
      path.join(rn, 'ReleaseNote-M3-2026-10-20.md'),
      releaseNote('Release_03', 'Release 3') + '\n## Bug Status Summary\n\nWritten by hand.\n'
    );
    const before3 = fs.readFileSync(path.join(rn, 'ReleaseNote-M3-2026-10-20.md'), 'utf8');
    const u6 = run(r, [
      'release-notes',
      '--snapshot',
      snap,
      '--file',
      path.join(rn, 'ReleaseNote-M3-2026-10-20.md'),
    ]);
    check(
      'safeguard: hand-written Bug Status Summary is not overwritten',
      u6.code === 4 &&
        fs.readFileSync(path.join(rn, 'ReleaseNote-M3-2026-10-20.md'), 'utf8') === before3
    );

    // CRLF preserved
    fs.writeFileSync(
      path.join(rn, 'ReleaseNote-M4-2026-10-20.md'),
      releaseNote('Release_04', 'Release 4').replace(/\n/g, '\r\n')
    );
    run(r, [
      'release-notes',
      '--snapshot',
      snap,
      '--file',
      path.join(rn, 'ReleaseNote-M4-2026-10-20.md'),
    ]);
    const crlf = fs.readFileSync(path.join(rn, 'ReleaseNote-M4-2026-10-20.md'), 'utf8');
    check(
      'safeguard: CRLF line endings preserved',
      !/[^\r]\n/.test(crlf) && /tracker:bug-status-summary:end/.test(crlf)
    );

    // release with no matching note in r's folder → no write
    const rnState = fs
      .readdirSync(rn)
      .map((f) => fs.readFileSync(path.join(rn, f), 'utf8'))
      .join('\0');
    const u7 = run(r, ['release-notes', '--snapshot', snap9]);
    check(
      '8 selection: release with no matching note → exit 4, nothing written',
      u7.code === 4 &&
        fs
          .readdirSync(rn)
          .map((f) => fs.readFileSync(path.join(rn, f), 'utf8'))
          .join('\0') === rnState
    );

    // incomplete snapshot never written
    const bad = JSON.parse(fs.readFileSync(snap, 'utf8'));
    bad.complete = false;
    const badPath = path.join(r, 'bad-snapshot.json');
    fs.writeFileSync(badPath, JSON.stringify(bad));
    check(
      '6 failure: incomplete snapshot never reaches release notes',
      run(r, [
        'release-notes',
        '--snapshot',
        badPath,
        '--file',
        path.join(rn, 'ReleaseNote-M2-2026-10-19.md'),
      ]).code === 2
    );

    // ── 15 review ── (x2 is the latest run: it rewrote today's dashboard, so pair it with x2's snapshot)
    const snap2 = path.resolve(REPO, x2.json.snapshot);
    const dash2 = path.resolve(REPO, x2.json.dashboard);
    const clean = run(r, ['review', '--dashboard', dash2, '--snapshot', snap2]);
    check(
      '15 review: freshly built dashboard + its snapshot → no findings',
      clean.code === 0,
      clean.stderr
    );
    const stale = run(r, ['review', '--dashboard', dash2, '--snapshot', snap]);
    check(
      '15 review: dashboard paired with another run’s snapshot is flagged',
      stale.code === 5 && /Dashboard vs snapshot/.test(stale.stderr)
    );
    const tampered = path.join(r, 'tampered.md');
    fs.writeFileSync(
      tampered,
      fs
        .readFileSync(dash2, 'utf8')
        .replace('**Total Bugs:** 7', '**Total Bugs:** 9')
        .replace('## Recommendations\n', '## Recommendations\n\n- Fix CLIN-404 first.\n')
    );
    const t = run(r, ['review', '--dashboard', tampered, '--snapshot', snap2]);
    check(
      '15 review: tampered total and unsupported recommendation detected',
      t.code === 5 &&
        /Totals/.test(t.stderr) &&
        /Unsupported recommendation/.test(t.stderr) &&
        /Dashboard vs snapshot/.test(t.stderr)
    );
    const dup = path.join(r, 'dup.md');
    fs.writeFileSync(dup, after3 + '\n## Bug Status Summary\n');
    const d2 = run(r, [
      'review',
      '--dashboard',
      path.resolve(REPO, x.json.dashboard),
      '--release-notes',
      dup,
    ]);
    check(
      '15 review: duplicate summary sections in release notes detected',
      d2.code === 5 && /Release notes duplicates/.test(d2.stderr)
    );
    const legacy = path.join(r, 'legacy.md');
    fs.writeFileSync(
      legacy,
      '# Jira Bug Dashboard Report\n\n**Project:** CLIN\n**Total Bugs:** 3\n\n## Remaining Bugs (1)\n\n| Priority | To Do | In Progress | Total |\n|---|---|---|---|\n| High | 1 | 0 | 1 |\n| **Total** | **1** | **0** | **1** |\n'
    );
    const l = run(r, ['review', '--dashboard', legacy]);
    check(
      '15 review: legacy dashboard flagged for missing completeness/release labels',
      l.code === 5 && /Completeness disclosure/.test(l.stderr) && /Release labelling/.test(l.stderr)
    );
    check('15 review: read-only unless --write', !fs.existsSync(path.join(r, 'review-legacy.md')));
  }

  // ── 17 release-note contract (snapshot tracker-snapshot/2 consumed by Releaser) ──
  {
    const r = fixture();
    fs.writeFileSync(
      path.join(r, 'project-context.md'),
      CONTEXT.replace(
        '- **Timezone**',
        '- **Bug Severity Field**: customfield_10050\n- **Timezone**'
      )
    );
    const detailed = STANDARD.map((b) => JSON.parse(JSON.stringify(b)));
    // CLIN-1: every detail field present (Cloud ADF description, links both directions)
    Object.assign(detailed[0].fields, {
      resolution: null,
      labels: ['scheduling', 'reminders'],
      components: [{ name: 'Appointments' }],
      issuelinks: [
        {
          type: { name: 'Blocks', outward: 'blocks', inward: 'is blocked by' },
          outwardIssue: { key: 'CLIN-2', fields: { status: { name: 'In Progress' } } },
        },
        {
          type: { name: 'Relates', outward: 'relates to', inward: 'relates to' },
          inwardIssue: { key: 'CLIN-40' },
        },
      ],
      description: {
        type: 'doc',
        content: [
          { type: 'paragraph', content: [{ type: 'text', text: 'Reminder SMS shows UTC time.' }] },
          { type: 'paragraph', content: [{ type: 'text', text: 'Expected clinic local time.' }] },
        ],
      },
      customfield_10050: { value: 'S1 - Critical' },
    });
    // CLIN-4: resolved with a resolution; Server/DC plain-text description
    Object.assign(detailed[3].fields, {
      resolution: { name: 'Fixed' },
      labels: [],
      components: [],
      issuelinks: [],
      description: 'Waitlist count off by one.',
      customfield_10050: null,
    });
    // CLIN-5: other release; CLIN-2,3,6,7,8: detail fields not returned at all
    writePages(r, [{ issues: detailed, total: detailed.length, isLast: true }]);
    const res = build(r, ['--release', 'Release_01']);
    check('17 contract: build ok', res.code === 0, res.stderr);
    const snapRel = res.json && res.json.snapshot;
    const snap = JSON.parse(fs.readFileSync(path.resolve(REPO, snapRel), 'utf8'));
    const by = Object.fromEntries(snap.bugs.map((b) => [b.key, b]));
    check('17 contract: schema tracker-snapshot/2', snap.schema === 'tracker-snapshot/2');
    check(
      '17 contract: key, summary, status, priority, dates per bug',
      snap.bugs.every((b) => b.key && b.summary && b.status && b.priority && b.created && b.updated)
    );
    const c1 = by['CLIN-1'];
    check(
      '17 contract: labels, components, links, release, description carried',
      c1.labels.join() === 'scheduling,reminders' &&
        c1.components.join() === 'Appointments' &&
        c1.releases.join() === 'Release_01' &&
        c1.links.length === 2 &&
        c1.links[0].relation === 'blocks' &&
        c1.links[0].key === 'CLIN-2' &&
        c1.links[1].relation === 'relates to' &&
        /UTC time\.\nExpected clinic local time\./.test(c1.description),
      JSON.stringify(c1)
    );
    check(
      '17 contract: resolution + resolved date for completed bug',
      by['CLIN-4'].resolution === 'Fixed' &&
        by['CLIN-4'].resolved === '2026-10-18T05:00:00.000Z' &&
        by['CLIN-4'].description === 'Waitlist count off by one.'
    );
    check(
      '17 contract: fields not returned by Jira stay null (never invented)',
      ['resolution', 'labels', 'components', 'links', 'description'].every(
        (k) => by['CLIN-2'][k] === null
      ) && by['CLIN-2'].severity === null,
      JSON.stringify(by['CLIN-2'])
    );
    check(
      '17 contract: substituted priority disclosed per bug',
      by['CLIN-7'].fallbacks.includes('priority') && by['CLIN-1'].fallbacks.length === 0
    );
    check(
      '17 contract: severity kept separate from priority (raw Jira value, no P→S mapping)',
      c1.severity === 'S1 - Critical' &&
        by['CLIN-5'].severity === null &&
        snap.severities.available &&
        snap.severities.counts.find((x) => x.severity === 'S1 - Critical').count === 1 &&
        snap.severities.counts.find((x) => x.severity === '(none)').count === 7
    );
    check(
      '17 contract: release keys exclude other-release and unassociated bugs',
      snap.release.verified &&
        snap.release.keys.slice().sort().join() === 'CLIN-1,CLIN-2,CLIN-3,CLIN-4,CLIN-8' &&
        snap.release.unassociatedKeys.join() === 'CLIN-6,CLIN-7' &&
        snap.release.knownIssueKeys.slice().sort().join() === 'CLIN-1,CLIN-2,CLIN-3,CLIN-8'
    );
    check(
      '17 contract: project-wide counts kept separately',
      snap.summary.total === 8 && snap.release.totals.total === 5
    );
    check(
      '17 contract: data-quality limitations recorded',
      snap.dataQuality.fallbacks.priority === 1 &&
        snap.dataQuality.notes.some((n) => /no priority/.test(n)) &&
        snap.fields.retrieved.labels === true
    );
    const dash = read(r, path.join('out', `bug-dashboard-2026-10-20.md`));
    check(
      '17 dashboard: links its snapshot and lists release bugs with detail',
      dash.includes(`snapshots/${path.basename(snapRel)}`) &&
        /### All Bugs on Release_01 \(5\)/.test(dash) &&
        /\| CLIN-4 \| .* \| Fixed \|/.test(dash) &&
        /Bugs by Severity/.test(dash) &&
        /no `fixVersions` \(release association unknown/.test(dash)
    );

    // Releaser consumes this exact artifact — no second count
    const BG = require(path.join(REPO, 'automation', 'scripts', 'release-note', 'lib', 'bugs.js'));
    const text = fs.readFileSync(path.resolve(REPO, snapRel), 'utf8');
    const rs = BG.summarize(
      snap,
      { release: 'Release_01', projectKey: 'CLIN' },
      {
        now: new Date(NOW),
        repoRoot: REPO,
        snapshotFile: path.resolve(REPO, snapRel),
        snapshotText: text,
      }
    );
    check(
      '17 releaser: release figures = Tracker release keys (5), unrelated bugs excluded',
      rs.summary &&
        rs.summary.totals.total === 5 &&
        rs.summary.totals.fixed === 1 &&
        rs.summary.projectTotals.total === 8 &&
        rs.summary.fixedBugs[0].key === 'CLIN-4' &&
        rs.summary.fixedBugs[0].resolution === 'Fixed' &&
        rs.warnings.some((w) => /2 project bug\(s\).*no fixVersions/.test(w)),
      rs.errors.join('; ')
    );
    const pw = BG.summarize(
      snap,
      { projectWide: true, projectKey: 'CLIN' },
      { now: new Date(NOW), repoRoot: REPO }
    );
    check(
      '17 releaser: project-wide refuses unmapped status and substituted priority',
      !pw.summary && pw.errors.some((e) => /Blocked/.test(e))
    );
    check(
      '17 fields: fetch/plan request the detail fields',
      ['resolution', 'labels', 'components', 'issuelinks', 'description'].every((f) =>
        rest.fieldList({ releaseField: 'fixVersions' }).includes(f)
      )
    );
  }

  // ── 16 static: no Jira write verbs anywhere in the backbone ──
  {
    const files = [
      CLI,
      ...fs.readdirSync(path.join(DIR, 'lib')).map((f) => path.join(DIR, 'lib', f)),
    ];
    const hits = files.filter((f) =>
      /method:\s*['"](POST|PUT|PATCH|DELETE)['"]/i.test(fs.readFileSync(f, 'utf8'))
    );
    check(
      '16 read-only: no POST/PUT/PATCH/DELETE request in tracker code',
      hits.length === 0,
      hits.join(', ')
    );
  }

  for (const f of fixtures) fs.rmSync(f, { recursive: true, force: true });
  console.log(`\n${PASS} passed, ${FAIL} failed`);
  process.exit(FAIL ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
