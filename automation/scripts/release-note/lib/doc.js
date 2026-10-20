'use strict';
/**
 * doc.js — the confirmed release-note spec (outputs/release-note-agent/ReleaseNote-M{n}-{date}.json)
 * → quality gates → ONE document model → Markdown backup and Google-Docs HTML.
 *
 * Both outputs render from the same model, so the Google Doc and the Markdown backup cannot drift.
 * The Markdown keeps `## Release Checklist` and the two-column SUMMARY rows that Tracker's
 * release-notes upsert relies on (jira-bug-tracker/lib/release-notes.js).
 */
const STEPS = [
  'initialize',
  'scope',
  'summary',
  'configuration',
  'testsPerformed',
  'testSummary',
  'bugs',
  'knownIssues',
  'checklist',
];
const SECTIONS = [
  'Summary',
  'Scope & Features',
  'Configuration Management',
  'Tests Performed',
  'Test Summary',
  'Issues / Bugs / Defects Fixed',
  'Known Issues / Bugs / Defects',
  'Release Checklist',
];
const REQUIRED_HEADINGS = [
  'Document Control Information',
  'Revision History',
  'Index',
  ...SECTIONS,
];
const CREDENTIAL_NOTE = 'Credentials are shared separately through a secure channel.';
const SCALE_LEGEND = {
  priority: 'P1 Immediate · P2 High · P3 Medium · P4 Low (Jira priority)',
  severity: 'S0 Blocker · S1 Critical · S2 Major · S3 Minor',
};

const CREDENTIAL_PATTERNS = [
  [
    /\b(pass(word)?|pwd|passcode|secret|api[ _-]?key|access[ _-]?token|auth[ _-]?token|session[ _-]?token|client[ _-]?secret)\s*[:=]/i,
    'credential label with a value',
  ],
  [/\bBearer\s+[A-Za-z0-9._~+/-]{10,}/, 'bearer token'],
  [/\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/, 'JWT'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'AWS access key'],
  [/\bprocess\.env\.[A-Z0-9_]+/, 'environment-variable credential reference'],
  [/https?:\/\/[^\s/:@]+:[^\s/@]+@/, 'credentials embedded in a URL'],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, 'email address (possible login username)'],
];
const PLACEHOLDER_PATTERNS = [
  /^\s*\[[^\]]*\]\s*$/,
  /\{[A-Za-z_][\w.]*\}/,
  /\b(TBD|TBC|TODO|FIXME|XXX)\b/,
  /lorem ipsum/i,
  /\bfill in\b/i,
  /\?\?/,
];

const isoDate = (s) =>
  /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !Number.isNaN(new Date(`${s}T00:00:00Z`).getTime());
const showDate = (s) => (isoDate(s) ? s.split('-').reverse().join('-') : String(s || ''));
const blank = (v) => v === undefined || v === null || String(v).trim() === '';
const yn = (a) => {
  const s = String(a ?? '')
    .trim()
    .toLowerCase();
  return s === 'y' || s === 'yes' ? 'Y' : s === 'n' || s === 'no' ? 'N' : null;
};

function documentId(spec) {
  return `${String(spec.project.name).replace(/\s+/g, '')}_Release_Note_${spec.release.milestone}`;
}
function fileBase(spec) {
  return `ReleaseNote-${spec.release.milestone}-${spec.release.date}`;
}
function docTitle(spec) {
  return `${documentId(spec)} - ${spec.release.name}`;
}

function testTotals(spec) {
  const portals = (spec.testSummary || []).map((p) => {
    const t = { total: 0, pass: 0, fail: 0, notDeveloped: 0 };
    for (const m of p.modules || []) for (const k of Object.keys(t)) t[k] += Number(m[k]) || 0;
    return { portal: p.portal, ...t };
  });
  const grand = { total: 0, pass: 0, fail: 0, notDeveloped: 0 };
  for (const p of portals) for (const k of Object.keys(grand)) grand[k] += p[k];
  return { portals, grand };
}

/** Every string value of the user-confirmed parts of the spec, with its path. */
function strings(obj, at = '', out = []) {
  if (typeof obj === 'string') out.push([at, obj]);
  else if (Array.isArray(obj)) obj.forEach((v, i) => strings(v, `${at}[${i}]`, out));
  else if (obj && typeof obj === 'object')
    for (const [k, v] of Object.entries(obj)) strings(v, at ? `${at}.${k}` : k, out);
  return out;
}

function scanCredentials(text) {
  return CREDENTIAL_PATTERNS.filter(([re]) => re.test(text)).map(([, what]) => what);
}

/** Quality gates. errors block generation; warnings are shown to the user. */
function validate(spec, { bugProblems = [] } = {}) {
  const errors = [];
  const warnings = [];
  const need = (cond, msg) => cond || errors.push(msg);
  if (!spec || typeof spec !== 'object') return { errors: ['spec is not a JSON object'], warnings };
  const pr = spec.project || {};
  const rl = spec.release || {};
  const tm = spec.team || {};

  for (const [k, v] of Object.entries({
    'project.name': pr.name,
    'project.client': pr.client,
    'project.jiraKey': pr.jiraKey,
  }))
    need(!blank(v), `${k} is missing — take it from project-context.md or ask the user`);
  need(/^M\d+$/.test(rl.milestone || ''), 'release.milestone must look like M1, M2 …');
  for (const k of ['id', 'name', 'version', 'preparedBy', 'approvedBy'])
    need(!blank(rl[k]), `release.${k} is missing — ask the user (never invent it)`);
  need(isoDate(rl.date), 'release.date must be a confirmed date in YYYY-MM-DD');
  need(/^\d+(\.\d+)*$/.test(rl.version || ''), 'release.version must look like 1.0');
  for (const k of ['projectManager', 'developmentLead', 'qaLead', 'designLead'])
    need(!blank(tm[k]), `team.${k} is missing — take it from project-context.md or ask the user`);

  const conf = spec.confirmed || {};
  const unconfirmed = STEPS.filter((s) => conf[s] !== true);
  need(!unconfirmed.length, `not confirmed by the user yet: ${unconfirmed.join(', ')}`);

  const rev = spec.revisions || [];
  need(rev.length > 0, 'revisions: at least one Revision History row is required');
  rev.forEach((r, i) => {
    for (const k of ['description', 'preparedBy', 'version', 'date', 'approvedBy'])
      need(!blank(r[k]), `revisions[${i}].${k} is missing`);
    if (!blank(r.date)) need(isoDate(r.date), `revisions[${i}].date must be YYYY-MM-DD`);
  });
  if (rev.length)
    need(
      rev[rev.length - 1].version === rl.version,
      'latest revision version must equal release.version'
    );

  const scope = spec.scope || [];
  need(scope.length > 0, 'scope: at least one portal with features is required');
  scope.forEach((p, i) => {
    need(!blank(p.portal), `scope[${i}].portal is missing`);
    need((p.features || []).length > 0, `scope[${i}] (${p.portal}) has no features`);
    if (/\b(mobile|ios|android)\b/i.test(p.portal || '') && spec.includeMobile !== true)
      warnings.push(
        `scope portal "${p.portal}" looks like a mobile app — release notes are web-only unless the user asked for mobile`
      );
  });

  const envs = (spec.configuration && spec.configuration.environments) || [];
  need(envs.length > 0, 'configuration.environments: at least one portal URL is required');
  envs.forEach((e, i) => {
    need(!blank(e.portal), `configuration.environments[${i}].portal is missing`);
    let ok = false;
    try {
      const u = new URL(e.url);
      ok = /^https?:$/.test(u.protocol) && !u.username && !u.password;
    } catch {
      ok = false;
    }
    need(
      ok,
      `configuration.environments[${i}].url must be a plain http(s) URL without credentials`
    );
    need(
      (e.roles || []).length > 0,
      `configuration.environments[${i}] (${e.portal}) has no login role names`
    );
  });

  need(
    (spec.testsPerformed || []).length > 0,
    'testsPerformed: at least one test type is required'
  );
  (spec.testsPerformed || []).forEach((t, i) =>
    need(
      !blank(t.type) && !blank(t.description),
      `testsPerformed[${i}] needs a type and a description`
    )
  );

  const ts = spec.testSummary || [];
  need(ts.length > 0, 'testSummary: at least one portal with module counts is required');
  ts.forEach((p, i) => {
    need(!blank(p.portal), `testSummary[${i}].portal is missing`);
    need((p.modules || []).length > 0, `testSummary[${i}] (${p.portal}) has no modules`);
    const seen = new Set();
    (p.modules || []).forEach((m, j) => {
      const at = `testSummary[${i}].modules[${j}] (${p.portal} › ${m.module})`;
      need(!blank(m.module), `${at}: module name is missing`);
      if (seen.has(m.module)) errors.push(`${at}: duplicate module`);
      seen.add(m.module);
      const nums = ['total', 'pass', 'fail', 'notDeveloped'];
      const bad = nums.filter((k) => !Number.isInteger(m[k]) || m[k] < 0);
      if (bad.length)
        return errors.push(`${at}: ${bad.join(', ')} must be whole numbers ≥ 0 — ask the user`);
      need(
        m.pass + m.fail + m.notDeveloped === m.total,
        `${at}: Passed ${m.pass} + Failed ${m.fail} + Not Developed ${m.notDeveloped} = ${m.pass + m.fail + m.notDeveloped}, not Total ${m.total} — ask the user to correct (never adjust)`
      );
    });
  });
  const totals = testTotals(spec);
  ts.forEach((p, i) => {
    if (p.expectedTotal !== undefined)
      need(
        p.expectedTotal === totals.portals[i].total,
        `testSummary[${i}] (${p.portal}): modules add up to ${totals.portals[i].total}, user-stated portal total is ${p.expectedTotal}`
      );
  });
  if (spec.expectedGrandTotal !== undefined)
    need(
      spec.expectedGrandTotal === totals.grand.total,
      `test grand total is ${totals.grand.total}, user-stated grand total is ${spec.expectedGrandTotal}`
    );

  errors.push(...bugProblems);
  const b = spec.bugs;
  if (b && b.rows) {
    const pend = new Set((b.pendingBugs || []).map((x) => x.key));
    for (const k of ((spec.knownIssues || {}).issues || []).map((x) => x.key))
      need(pend.has(k), `knownIssues: ${k} is not a pending bug in the confirmed Tracker scope`);
    // Fixed-issue keys: only bugs Tracker shows as completed IN the release — a project-wide
    // resolved bug is never presented as fixed in this release.
    const fixedList = (spec.fixedIssues || {}).issues || [];
    if (fixedList.length && (!b.scope || b.scope.type !== 'release'))
      errors.push(
        'fixedIssues: individual fixed bugs can be listed only for a release-specific bug summary (project-wide resolved bugs are not confirmed to belong to this release)'
      );
    else {
      const fixed = new Set((b.fixedBugs || []).map((x) => x.key));
      fixedList.forEach((x, i) => {
        need(
          fixed.has(x.key),
          `fixedIssues: ${x.key} is not a fixed bug in the confirmed release scope`
        );
        need(!blank(x.description), `fixedIssues[${i}] (${x.key}): description is missing`);
      });
    }
    if (b.freshness && b.freshness.stale && !b.freshness.accepted)
      errors.push('bug data is stale and not accepted by the user');
  } else if (!bugProblems.length)
    errors.push('bugs: missing — run `release-note.js bugs … --into <spec>`');

  const cl = spec.checklist || [];
  need(cl.length > 0, 'checklist: the release checklist is required');
  cl.forEach((c, i) => {
    need(!blank(c.item), `checklist[${i}].item is missing`);
    need(
      yn(c.answer) !== null,
      `checklist[${i}] (${c.item}): answer must be Y or N as the user stated — never inferred`
    );
  });
  const no = cl.filter((c) => c.mandatory !== false && yn(c.answer) === 'N');
  if (no.length)
    warnings.push(
      `release readiness NOT confirmed — mandatory checklist item(s) answered No: ${no.map((c) => c.item).join(' | ')}`
    );

  // No credentials / placeholders anywhere the user typed text
  const typed = {
    project: pr,
    release: rl,
    team: tm,
    revisions: rev,
    scope,
    configuration: spec.configuration,
    testsPerformed: spec.testsPerformed,
    testSummary: ts,
    knownIssues: spec.knownIssues,
    fixedIssues: spec.fixedIssues,
    checklist: cl,
  };
  for (const [at, s] of strings(typed)) {
    if (at === 'knownIssues.dashboardUrl' || /\.url$/.test(at)) continue;
    const creds = scanCredentials(s);
    if (creds.length)
      errors.push(
        `${at}: looks like a credential (${creds.join(', ')}) — remove it; the note is client-facing`
      );
    if (PLACEHOLDER_PATTERNS.some((re) => re.test(s)))
      errors.push(`${at}: unresolved placeholder "${s}"`);
  }
  if (spec.knownIssues && !blank(spec.knownIssues.dashboardUrl)) {
    try {
      new URL(spec.knownIssues.dashboardUrl);
    } catch {
      errors.push('knownIssues.dashboardUrl is not a valid URL');
    }
  }
  return { errors, warnings };
}

// ─── Document model ─────────────────────────────────────────────
// blocks: {t:'title'|'subtitle'|'p'|'note', text} · {t:'h', level, text} · {t:'table', head, rows, total}
//         {t:'ul'|'ol', items} · {t:'break'} · text may be a string or [{text, href, bold}]

function model(spec) {
  const pr = spec.project;
  const rl = spec.release;
  const tm = spec.team;
  const b = spec.bugs;
  const id = documentId(spec);
  const B = [];
  const n = (x) => String(x);

  B.push({ t: 'title', text: `${pr.name} — Release Note` });
  B.push({ t: 'subtitle', text: `${rl.name} · Milestone ${rl.milestone}` });
  B.push({
    t: 'table',
    head: ['Field', 'Value'],
    rows: [
      ['Prepared For', pr.client],
      ['Document Identifier', id],
      ['Version', rl.version],
      ['Date', showDate(rl.date)],
      ['Prepared By', rl.preparedBy],
    ],
  });
  B.push({ t: 'break' });

  B.push({ t: 'h', level: 1, text: 'Document Control Information' });
  B.push({
    t: 'table',
    head: ['Field', 'Value'],
    rows: [
      ['Document Identifier', id],
      ['Document Title', docTitle(spec)],
      ['Project', pr.name],
      ['Client', pr.client],
      ['Document Version', rl.version],
      ['Release Date', showDate(rl.date)],
      ['Prepared By', rl.preparedBy],
      ['Approved By', rl.approvedBy],
    ],
  });
  B.push({ t: 'h', level: 2, text: 'Revision History' });
  B.push({
    t: 'table',
    head: ['Sl. No.', 'Description', 'Prepared By', 'Version', 'Date', 'Approved By'],
    rows: spec.revisions.map((r, i) => [
      n(i + 1),
      r.description,
      r.preparedBy,
      r.version,
      showDate(r.date),
      r.approvedBy,
    ]),
  });
  B.push({ t: 'break' });

  B.push({ t: 'h', level: 1, text: 'Index' });
  B.push({ t: 'ol', items: SECTIONS });
  B.push({ t: 'break' });

  B.push({ t: 'h', level: 1, text: 'Summary' });
  B.push({
    t: 'table',
    head: ['Field', 'Value'],
    rows: [
      ['Release ID', rl.id],
      ['Release Name', rl.name],
      ['Client Name', pr.client],
      ['Project Manager', tm.projectManager],
      ['Development Lead', tm.developmentLead],
      ['QA Lead', tm.qaLead],
      ['Design Lead', tm.designLead],
    ],
  });

  B.push({ t: 'h', level: 1, text: 'Scope & Features' });
  B.push({ t: 'p', text: `Features delivered in Milestone ${rl.milestone}, grouped by portal.` });
  for (const p of spec.scope) {
    B.push({ t: 'h', level: 2, text: p.portal });
    B.push({ t: 'ul', items: p.features });
  }

  B.push({ t: 'h', level: 1, text: 'Configuration Management' });
  B.push({
    t: 'table',
    head: ['Portal', 'URL', 'Login Role(s)'],
    rows: spec.configuration.environments.map((e) => [
      e.portal,
      [{ text: e.url, href: e.url }],
      e.roles.join(', '),
    ]),
  });
  B.push({ t: 'p', text: CREDENTIAL_NOTE });
  for (const line of [].concat(spec.configuration.installation || []))
    B.push({ t: 'p', text: line });

  B.push({ t: 'h', level: 1, text: 'Tests Performed' });
  B.push({
    t: 'table',
    head: ['#', 'Test Type', 'Description'],
    rows: spec.testsPerformed.map((x, i) => [n(i + 1), x.type, x.description]),
  });

  const tt = testTotals(spec);
  B.push({ t: 'h', level: 1, text: 'Test Summary' });
  spec.testSummary.forEach((p, i) => {
    B.push({ t: 'h', level: 2, text: p.portal });
    B.push({
      t: 'table',
      head: ['Module', 'Total', 'Passed', 'Failed', 'Not Developed'],
      rows: [
        ...p.modules.map((m) => [m.module, n(m.total), n(m.pass), n(m.fail), n(m.notDeveloped)]),
        [
          'Total',
          n(tt.portals[i].total),
          n(tt.portals[i].pass),
          n(tt.portals[i].fail),
          n(tt.portals[i].notDeveloped),
        ],
      ],
      total: true,
    });
  });
  B.push({ t: 'h', level: 2, text: 'Overall' });
  B.push({
    t: 'table',
    head: ['Portal', 'Total', 'Passed', 'Failed', 'Not Developed'],
    rows: [
      ...tt.portals.map((p) => [p.portal, n(p.total), n(p.pass), n(p.fail), n(p.notDeveloped)]),
      [
        'Grand Total',
        n(tt.grand.total),
        n(tt.grand.pass),
        n(tt.grand.fail),
        n(tt.grand.notDeveloped),
      ],
    ],
    total: true,
  });

  const scopeText =
    b.scope.type === 'release'
      ? `${b.scope.release} (verified via Jira ${b.scope.field}${(b.scope.confirmedKeys || []).length ? `; plus ${b.scope.confirmedKeys.length} bug(s) without a ${b.scope.field} value confirmed for this release: ${b.scope.confirmedKeys.join(', ')}` : ''})`
      : `Project-wide — all bugs in Jira project ${b.source.projectKey}; not limited to this release`;
  const retrieved = `${b.source.retrievedAt.slice(0, 16).replace('T', ' ')} UTC`;
  B.push({ t: 'h', level: 1, text: 'Issues / Bugs / Defects Fixed' });
  B.push({ t: 'p', text: `Scope: ${scopeText}.` });
  B.push({
    t: 'p',
    text: `Source: Jira Bug Tracker dashboard ${b.source.dashboard.split('/').pop()} · data retrieved ${retrieved}${b.freshness.accepted ? ` (${b.freshness.ageDays} days old at confirmation)` : ''}.`,
  });
  const axis = b.scale === 'severity' ? 'Severity' : 'Priority';
  B.push({
    t: 'table',
    head: [axis, 'Total', 'Fixed', 'Pending'],
    rows: [
      ...b.rows.map((r) => [r.label, n(r.total), n(r.fixed), n(r.pending)]),
      ['Total', n(b.totals.total), n(b.totals.fixed), n(b.totals.pending)],
    ],
    total: true,
  });
  B.push({
    t: 'note',
    text: `${axis}: ${SCALE_LEGEND[b.scale]}. Fixed = Completed in Jira; Pending = Open, In Progress or Ready for Testing.`,
  });
  const fixedList = (spec.fixedIssues || {}).issues || [];
  if (fixedList.length) {
    const fixedBy = Object.fromEntries((b.fixedBugs || []).map((x) => [x.key, x]));
    B.push({
      t: 'table',
      head: ['Jira Key', axis, 'Resolution', 'Description'],
      rows: fixedList.map((x) => [
        x.key,
        fixedBy[x.key].label,
        fixedBy[x.key].resolution || fixedBy[x.key].status,
        x.description,
      ]),
    });
  }

  const ki = spec.knownIssues || {};
  const pb = b.pendingBreakdown;
  B.push({ t: 'h', level: 1, text: 'Known Issues / Bugs / Defects' });
  B.push({
    t: 'p',
    text: b.totals.pending
      ? `${b.totals.pending} bug(s) remain pending (${pb.open} open, ${pb.in_progress} in progress, ${pb.ready_for_testing} ready for testing)${b.scope.type === 'release' ? '' : ` across Jira project ${b.source.projectKey} — project-wide, not confirmed to affect this release`}.`
      : 'No pending bugs in the reported scope.',
  });
  if ((ki.issues || []).length) {
    const byKey = Object.fromEntries(b.pendingBugs.map((x) => [x.key, x]));
    B.push({
      t: 'table',
      head: ['Jira Key', axis, 'Status', 'Description'],
      rows: ki.issues.map((x) => [
        x.key,
        byKey[x.key].label,
        byKey[x.key].status,
        x.description || '',
      ]),
    });
  }
  if (ki.includeDashboardReference)
    B.push({
      t: 'p',
      text: ki.dashboardUrl
        ? [
            { text: 'Detailed bug list: ' },
            { text: 'Jira Bug Tracker dashboard', href: ki.dashboardUrl },
          ]
        : `Detailed bug list: Jira Bug Tracker dashboard ${b.source.dashboard.split('/').pop()} (shared on request).`,
    });

  B.push({ t: 'h', level: 1, text: 'Release Checklist' });
  B.push({
    t: 'table',
    head: ['#', 'Description', 'Y/N'],
    rows: spec.checklist.map((c, i) => [n(i + 1), c.item, yn(c.answer)]),
  });
  const no = spec.checklist
    .map((c, i) => [c, i + 1])
    .filter(([c]) => c.mandatory !== false && yn(c.answer) === 'N');
  if (no.length)
    B.push({
      t: 'note',
      text: `Release readiness is not confirmed: checklist item(s) ${no.map(([, i]) => i).join(', ')} answered No.`,
    });
  return { id, title: docTitle(spec), base: fileBase(spec), blocks: B };
}

// ─── Renderers ─────────────────────────────────────────────────
const segs = (t) => (Array.isArray(t) ? t : [{ text: String(t) }]);
const plain = (t) =>
  segs(t)
    .map((s) => s.text)
    .join('');

function mdInline(t) {
  return segs(t)
    .map((s) => {
      const x = String(s.text).replace(/\|/g, '\\|');
      if (s.href) return `[${x}](${s.href})`;
      return s.bold ? `**${x}**` : x;
    })
    .join('');
}

function renderMarkdown(m) {
  const L = [];
  const row = (cells) => `| ${cells.map(mdInline).join(' | ')} |`;
  for (const b of m.blocks) {
    if (b.t === 'title') L.push(`# ${plain(b.text)}`, '');
    else if (b.t === 'subtitle') L.push(`**${plain(b.text)}**`, '');
    else if (b.t === 'h') L.push(`${'#'.repeat(b.level + 1)} ${plain(b.text)}`, '');
    else if (b.t === 'p') L.push(mdInline(b.text), '');
    else if (b.t === 'note') L.push(`_${mdInline(b.text)}_`, '');
    else if (b.t === 'ul') L.push(...b.items.map((x) => `- ${mdInline(x)}`), '');
    else if (b.t === 'ol') L.push(...b.items.map((x, i) => `${i + 1}. ${mdInline(x)}`), '');
    else if (b.t === 'break') L.push('---', '');
    else if (b.t === 'table') {
      L.push(row(b.head), `|${b.head.map(() => '---').join('|')}|`);
      b.rows.forEach((r, i) =>
        L.push(
          b.total && i === b.rows.length - 1
            ? row(r.map((c) => [{ text: plain(c), bold: true }]))
            : row(r)
        )
      );
      L.push('');
    }
  }
  return L.join('\n').replace(/\n+$/, '\n');
}

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
function htmlInline(t) {
  return segs(t)
    .map((s) => {
      const x = esc(s.text);
      if (s.href) return `<a href="${esc(s.href)}">${x}</a>`;
      return s.bold ? `<b>${x}</b>` : x;
    })
    .join('');
}

const FONT = 'font-family:Arial,sans-serif;';
const ACCENT = '#1F4E79';
const CELL = `border:1px solid #8EA9C1;padding:5pt 6pt;vertical-align:top;${FONT}font-size:10pt;`;

function renderHtml(m) {
  const H = [];
  for (const b of m.blocks) {
    if (b.t === 'title')
      H.push(
        `<p style="${FONT}font-size:26pt;font-weight:bold;color:${ACCENT};margin-top:120pt;">${htmlInline(b.text)}</p>`
      );
    else if (b.t === 'subtitle')
      H.push(
        `<p style="${FONT}font-size:15pt;color:#404040;margin-bottom:24pt;">${htmlInline(b.text)}</p>`
      );
    else if (b.t === 'h') {
      const size = b.level === 1 ? '16pt' : '13pt';
      H.push(
        `<h${b.level} style="${FONT}font-size:${size};color:${ACCENT};">${htmlInline(b.text)}</h${b.level}>`
      );
    } else if (b.t === 'p') H.push(`<p style="${FONT}font-size:11pt;">${htmlInline(b.text)}</p>`);
    else if (b.t === 'note')
      H.push(
        `<p style="${FONT}font-size:9pt;font-style:italic;color:#595959;">${htmlInline(b.text)}</p>`
      );
    else if (b.t === 'ul' || b.t === 'ol')
      H.push(
        `<${b.t} style="${FONT}font-size:11pt;">${b.items.map((x) => `<li>${htmlInline(x)}</li>`).join('')}</${b.t}>`
      );
    else if (b.t === 'break') H.push('<hr style="page-break-before:always;display:none;">');
    else if (b.t === 'table') {
      const head = `<tr>${b.head.map((c) => `<td style="${CELL}background-color:#DCE6F1;font-weight:bold;">${htmlInline(c)}</td>`).join('')}</tr>`;
      const rows = b.rows
        .map((r, i) => {
          const bold =
            b.total && i === b.rows.length - 1 ? 'font-weight:bold;background-color:#F2F2F2;' : '';
          return `<tr>${r.map((c) => `<td style="${CELL}${bold}">${htmlInline(c)}</td>`).join('')}</tr>`;
        })
        .join('');
      H.push(`<table style="border-collapse:collapse;width:100%;">${head}${rows}</table><p></p>`);
    }
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(m.title)}</title></head><body>${H.join('\n')}</body></html>`;
}

/** Expected tables (as plain-text cell grids) and links, for verifying the created Google Doc. */
function expectations(m) {
  const tables = m.blocks
    .filter((b) => b.t === 'table')
    .map((b) => [b.head, ...b.rows].map((r) => r.map(plain)));
  const links = [];
  for (const b of m.blocks) {
    const parts =
      b.t === 'table' ? b.rows.flat() : b.t === 'ul' || b.t === 'ol' ? b.items : [b.text];
    for (const p of parts) for (const s of segs(p)) if (s.href) links.push(s.href);
  }
  return { tables, links, breaks: m.blocks.filter((b) => b.t === 'break').length };
}

module.exports = {
  STEPS,
  SECTIONS,
  REQUIRED_HEADINGS,
  CREDENTIAL_NOTE,
  PLACEHOLDER_PATTERNS,
  documentId,
  fileBase,
  docTitle,
  testTotals,
  validate,
  scanCredentials,
  model,
  renderMarkdown,
  renderHtml,
  expectations,
  plain,
  yn,
};
