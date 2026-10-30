'use strict';
/**
 * render.js — renders the validated RTM model to Markdown and to the Google Sheet tab payload
 * (rtm-milestone-N.sheet.json, published by lib/gsheet.js), and verifies that both agree with the
 * model (cross-output consistency check). Neither renderer computes metrics: every number comes
 * from model.metrics / model.findings.
 */
const fs = require('fs');
const { TYPE_LABEL, ORPHAN_CATEGORY, uniq } = require('./model');

const FIXED_SHEETS = [
  'Summary',
  'Sources',
  'Inventory',
  'Coverage-Gaps',
  'Orphans',
  'Integrity',
  'Execution-Defects',
];
const NO_PORTAL = 'No Portal';
const CELL_MAX = 45000; // Google Sheets hard limit is 50,000 characters per cell

// ---- shared helpers ----------------------------------------------------------------------------

/** Rows of the forward matrix that belong on a portal sheet / Markdown portal group. */
function portalGroups(model) {
  const groups = model.portals.map((p) => ({
    name: p,
    rows: model.rows.filter((r) => r.portals.includes(p)),
  }));
  const unassigned = model.rows.filter((r) => !r.portals.some((p) => model.portals.includes(p)));
  if (unassigned.length || !groups.length) groups.push({ name: NO_PORTAL, rows: unassigned });
  return groups;
}

function forwardHeader(model) {
  const R = TYPE_LABEL[model.rootType];
  return [
    `${R} ID`,
    R,
    ...model.chainEff.slice(1).map((t) => `${TYPE_LABEL[t]} ID(s)`),
    'AC ID(s)',
    'Test Case Exec',
    'Scenario Exec',
    'Defect ID(s)',
    'Coverage',
    'Priority',
    'Coverage Reason',
    'Broken Links',
    'Source',
  ];
}

function forwardRow(model, r) {
  return [
    r.rootId,
    r.title,
    ...model.chainEff.slice(1).map((t) => r.linked[t].join(', ') || '—'),
    r.acs.join(', ') || '—',
    r.exec || '—',
    r.scenarioExec || '—',
    r.defects.map((d) => defectLabel(model, d)).join(', ') || '—',
    r.coverage,
    r.priority,
    r.reason,
    r.brokenLinks.join(', ') || '—',
    r.source,
  ];
}

const recordOf = (model, id) => model.records.find((n) => n.id === id);
function defectLabel(model, id) {
  const d = recordOf(model, id);
  return d && d.defect ? `${id} (${d.defect.status}${d.defect.stale ? ', stale' : ''})` : id;
}

const GAP_HEADER = [
  'Finding ID',
  'Record ID',
  'Type',
  'Title',
  'Coverage',
  'Priority',
  'Evidence',
  'Impact',
  'Recommended Action',
  'Source',
];
const gapRow = (f) => [
  f.id,
  f.recordId,
  TYPE_LABEL[f.type],
  f.title,
  f.coverage,
  f.priority,
  f.evidence,
  f.impact,
  f.action,
  f.source,
];
const ORPHAN_HEADER = [
  'Finding ID',
  'Record ID',
  'Type',
  'Title',
  'Category',
  'Cited / Missing Parent',
  'Impact',
  'Recommended Action',
  'Source',
];
const orphanRow = (f) => [
  f.id,
  f.recordId,
  TYPE_LABEL[f.type],
  f.title,
  ORPHAN_CATEGORY[f.category],
  f.parentRef,
  f.impact,
  f.action,
  f.source,
];
const INTEGRITY_HEADER = [
  'Finding ID',
  'Kind',
  'Record ID',
  'Type',
  'Title',
  'Evidence',
  'Impact',
  'Recommended Action',
  'Source',
];
const integrityRow = (f) => [
  f.id,
  f.kind,
  f.recordId,
  TYPE_LABEL[f.type] || f.type,
  f.title,
  f.evidence,
  f.impact,
  f.action,
  f.source,
];
const EXEC_HEADER = [
  'Finding ID',
  'Record ID',
  'Type',
  'Title',
  'Status',
  'Evidence',
  'Impact',
  'Recommended Action',
  'Source',
];
const execRow = (f) => [
  f.id,
  f.recordId,
  TYPE_LABEL[f.type],
  f.title,
  f.status || '',
  f.evidence,
  f.impact,
  f.action,
  f.source,
];
const SOURCE_HEADER = ['Source', 'Record Types', 'Status', 'Records Extracted', 'As Of', 'Note'];
const sourceRow = (s) => [
  s.path,
  s.types.map((t) => TYPE_LABEL[t] || t).join(', '),
  s.status,
  s.records,
  s.asOf,
  s.note,
];
const INVENTORY_HEADER = [
  'ID',
  'Type',
  'Title',
  'Source File',
  'Locator',
  'Milestone',
  'Portal',
  'Risk',
  'Parents (confirmed)',
  'Status',
  'Verification',
];
function inventoryRow(n) {
  // Scenarios rarely carry results; show their status only when a result exists.
  const status =
    n.exec && !(n.type === 'scenario' && n.exec.noResult)
      ? `${n.exec.status}${n.exec.noResult ? ' (no result)' : ''}${n.exec.stale ? ' (stale)' : ''}`
      : n.defect
        ? `${n.defect.status}${n.defect.raw && n.defect.raw !== n.defect.status ? ` (${n.defect.raw})` : ''}${n.defect.stale ? ' (stale)' : ''}`
        : '';
  return [
    n.id,
    TYPE_LABEL[n.type],
    n.title,
    n.sources.join(', '),
    n.locators.join(', '),
    n.milestone,
    n.portals.join(', '),
    n.risk,
    (n.parents || []).join(', '),
    status,
    n.flags.length ? uniq(n.flags).join('; ') : 'ok',
  ];
}
const IMPACT_HEADER = [
  'Impact ID',
  'Changed ID',
  'Affected ID',
  'Type',
  'Dependency',
  'Reason / Path',
  'Last Result',
  'Recommendation',
];
function impactRows(ia) {
  return ia.items.map((i) => [
    ia.id,
    ia.changedId,
    i.id,
    TYPE_LABEL[i.type] || i.type,
    i.dependency,
    i.path,
    i.lastResult || '',
    i.recommendation,
  ]);
}
const CHANGE_HEADER = ['Change', 'Item', 'Previous', 'Current', 'Note'];
const changeRows = (cl) => cl.entries.map((e) => [e.change, e.item, e.previous, e.current, e.note]);

function allFindingIds(model) {
  const f = model.findings;
  return [...f.gaps, ...f.orphans, ...f.integrity, ...f.execution, ...f.advisory].map((x) => x.id);
}

// ---- Markdown ----------------------------------------------------------------------------------

const mdCell = (v) =>
  String(v == null ? '' : v)
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .replace(/</g, '&lt;');
function mdTable(header, rows) {
  if (!rows.length) return '_None._\n';
  return (
    [
      `| ${header.map(mdCell).join(' | ')} |`,
      `|${header.map(() => '---').join('|')}|`,
      ...rows.map((r) => `| ${r.map(mdCell).join(' | ')} |`),
    ].join('\n') + '\n'
  );
}
const metric = (model, key) => (model.metrics.find((m) => m.key === key) || {}).value;

function renderMarkdown(model) {
  const R = TYPE_LABEL[model.rootType];
  const f = model.findings;
  const missing = model.sources.filter((s) => !['found', 'empty'].includes(s.status));
  const out = [];
  out.push(`# Requirements Traceability Matrix — Milestone ${model.milestone}`);
  out.push('');
  out.push(
    `- **Built:** ${model.builtAt} · **Data as of:** ${model.asOf}${model.staleBefore ? ` · **Stale before:** ${model.staleBefore}` : ''}`
  );
  out.push(
    `- **Google Sheet:** ${model.sheet ? `${model.sheet.url} (last published ${model.sheet.publishedAt}${model.sheet.stale ? ' — OUT OF DATE: this build has not been published yet' : ''})` : '_not published yet — publish runs only after approval_'}`
  );
  out.push(
    `- **Chain:** ${model.chainEff.map((t) => TYPE_LABEL[t]).join(' → ')} → Execution → Defect${
      model.rootType !== model.chain[0]
        ? ` _(no ${model.chain
            .slice(0, model.chain.indexOf(model.rootType))
            .map((t) => TYPE_LABEL[t])
            .join('/')} records found — ${R}s are the top of the chain)_`
        : ''
    }`
  );
  if (model.allowedSkips.length)
    out.push(
      `- **Documented chain bypasses:** ${model.allowedSkips.map((s) => `${TYPE_LABEL[s.from]} → ${TYPE_LABEL[s.to]}${s.reason ? ` (${s.reason})` : ''}`).join('; ')}`
    );
  out.push('');

  out.push('## 1. Executive Summary');
  out.push('');
  out.push(
    `- ${metric(model, 'roots_total')} ${R}s: **${metric(model, 'covered')} Covered**, ${metric(model, 'partial')} Partial, ${metric(model, 'gap')} Gap, ${metric(model, 'unverified')} Unverified.`
  );
  out.push(
    `- Coverage: **${metric(model, 'coverage_pct')}** of all ${R}s; ${metric(model, 'coverage_verifiable_pct')} of verifiable ${R}s. Unverified ${R}s stay in the first denominator.`
  );
  out.push(
    `- Findings: ${f.gaps.length} coverage gaps · ${f.orphans.length} orphans · ${f.integrity.length} integrity findings · ${f.execution.length} execution findings · ${f.advisory.length} advisories.`
  );
  out.push(
    `- Sources: ${missing.length ? `**${missing.length} missing/unusable** (${missing.map((s) => s.path).join(', ')}) — affected records are Unverified, not Gap.` : 'all listed sources were readable.'}`
  );
  out.push(
    '- Coverage measures traceability only. It does not prove the tests pass and is not a release-readiness verdict on its own.'
  );
  out.push('');
  out.push('### Metrics');
  out.push('');
  out.push(
    mdTable(
      ['Metric', 'Value'],
      model.metrics.map((m) => [m.label, m.value])
    )
  );

  out.push('## 2. Milestone & Portal Scope');
  out.push('');
  out.push(`- Milestone: ${model.milestone}`);
  out.push(`- Portals: ${model.portals.length ? model.portals.join(', ') : '_none configured_'}`);
  out.push('');

  out.push('## 3. Source Inventory & Completeness');
  out.push('');
  out.push(mdTable(SOURCE_HEADER, model.sources.map(sourceRow)));

  out.push('## 4. ID Inventory');
  out.push('');
  out.push(mdTable(INVENTORY_HEADER, model.records.map(inventoryRow)));
  if (model.candidates.length) {
    out.push('### Unlinked candidates (NOT traceability links)');
    out.push('');
    out.push(
      mdTable(
        ['Record', 'Possible Related ID', 'Why it looks related'],
        model.candidates.map((c) => [c.id, c.possible || c.possibleParent || '', c.reason || ''])
      )
    );
  }

  out.push('## 5. Forward Traceability Matrix');
  out.push('');
  portalGroups(model).forEach((g) => {
    out.push(`### ${g.name} (${g.rows.length})`);
    out.push('');
    out.push(
      mdTable(
        forwardHeader(model),
        g.rows.map((r) => forwardRow(model, r))
      )
    );
  });

  out.push('## 6. Backward Traceability & Orphan Report');
  out.push('');
  out.push(mdTable(ORPHAN_HEADER, f.orphans.map(orphanRow)));
  out.push('### Reference integrity (broken links, conventions, duplicates, sources)');
  out.push('');
  out.push(mdTable(INTEGRITY_HEADER, f.integrity.map(integrityRow)));

  out.push('## 7. Coverage-Gap Report');
  out.push('');
  out.push(
    `Sorted by priority (Critical → Low → ${'Needs prioritization'}), then Gap → Partial → Unverified. Priority comes only from the source risk field or a documented riskMap.`
  );
  out.push('');
  out.push(mdTable(GAP_HEADER, f.gaps.map(gapRow)));
  if (f.advisory.length) {
    out.push('### Advisories');
    out.push('');
    out.push(
      mdTable(
        ['Finding ID', 'Record ID', 'Title', 'Evidence', 'Impact', 'Recommended Action'],
        f.advisory.map((a) => [a.id, a.recordId, a.title, a.evidence, a.impact, a.action])
      )
    );
  }

  out.push('## 8. Execution & Defect Status');
  out.push('');
  out.push(
    'Execution, defect status and traceability coverage are reported separately. A Covered row can still have failing or unrun tests, and a closed defect does not show that its test passes now.'
  );
  out.push('');
  out.push(mdTable(EXEC_HEADER, f.execution.map(execRow)));

  out.push('## 9. Impact Analysis Log');
  out.push('');
  if (!model.impacts.length) out.push('_No impact analysis run against this RTM._\n');
  model.impacts.forEach((ia) => {
    out.push(`### ${ia.id} — ${ia.changedId} changed (${ia.at})`);
    out.push('');
    out.push(
      `- Changed record: ${ia.changedId} (${TYPE_LABEL[ia.changedType]}) — ${ia.changedTitle} @ ${ia.changedSource}`
    );
    out.push(
      `- Upstream ${R}(s): ${ia.upstream.join(', ') || '—'} · Portals: ${ia.portals.join(', ') || '—'}`
    );
    out.push(
      `- Confirmed: ${ia.summary.confirmedTestcases} test case(s), ${ia.summary.confirmedScenarios} scenario(s), ${ia.summary.defects} historical defect(s); needs review: ${ia.summary.potential}`
    );
    ia.limitations.forEach((l) => out.push(`- Limitation: ${l}`));
    out.push('');
    out.push(mdTable(IMPACT_HEADER, impactRows(ia)));
  });

  out.push('## 10. Change Log');
  out.push('');
  if (!model.changeLog) out.push('_Full build — no previous RTM compared._\n');
  else {
    out.push(
      `Compared with previous RTM built ${model.changeLog.previousBuiltAt}. ${model.changeLog.entries.length} change(s).`
    );
    out.push('');
    out.push(mdTable(CHANGE_HEADER, changeRows(model.changeLog)));
  }

  out.push('## 11. Recommendations & Limitations');
  out.push('');
  recommendations(model).forEach((r) => out.push(`- ${r}`));
  out.push('');
  return out.join('\n');
}

/** Next steps derived from actual findings — never a fixed boilerplate list. */
function recommendations(model) {
  const f = model.findings;
  const recs = [];
  const hi = f.gaps.filter(
    (g) => ['Critical', 'High'].includes(g.priority) && g.coverage !== 'Unverified'
  );
  const unprio = f.gaps.filter((g) => g.priority === 'Needs prioritization');
  const unver = f.gaps.filter(
    (g) => g.coverage === 'Unverified' && /source missing/.test(g.evidence)
  );
  const missing = model.sources.filter((s) => !['found', 'empty'].includes(s.status));
  if (hi.length)
    recs.push(
      `Close ${hi.length} Critical/High coverage gap(s) first: ${hi.map((g) => g.recordId).join(', ')}.`
    );
  if (unprio.length)
    recs.push(
      `${unprio.length} gap(s) have no source risk rating — prioritise them with the Test Lead: ${unprio.map((g) => g.recordId).join(', ')}.`
    );
  if (missing.length)
    recs.push(
      `Provide or repair ${missing.length} missing/unusable source(s) (${missing.map((s) => s.path).join(', ')}), then run [UR]${unver.length ? ` — ${unver.length} item(s) are Unverified because of them` : ''}.`
    );
  const brk = f.integrity.filter((i) =>
    ['broken-reference', 'invalid-type-reference', 'conflicting-duplicate'].includes(i.kind)
  );
  if (brk.length)
    recs.push(
      `Fix ${brk.length} broken/wrong-type reference(s) or conflicting ID(s) in their source documents.`
    );
  const orph = f.orphans.filter((o) => o.category === 'orphan');
  if (orph.length)
    recs.push(
      `Resolve ${orph.length} genuine orphan(s): add the parent ID or confirm the record is obsolete.`
    );
  if (f.execution.length)
    recs.push(
      `${f.execution.length} test case(s) are Fail/Blocked/conflicting — investigate and retest before relying on their coverage.`
    );
  const noRun = model.records.filter(
    (n) => n.type === 'testcase' && ['Not Run', 'Unknown'].includes(n.exec.status)
  ).length;
  if (noRun)
    recs.push(
      `${noRun} test case(s) have no current result (Not Run / Unknown) — coverage is not execution evidence.`
    );
  if (!recs.length)
    recs.push(
      'No significant traceability gaps found. Next: confirm execution evidence is current, then run the release-readiness checks (test-summary-agent / retest-agent) — traceability alone is not a release decision.'
    );
  recs.push(
    'Run [IA] when a requirement, story or scenario changes; run [UR] after any upstream agent produces new output.'
  );
  if (model.rootType !== model.chain[0])
    recs.push(
      `Limitation: no ${TYPE_LABEL[model.chain[0]]} records — ${TYPE_LABEL[model.rootType]}s were used as the top of the chain, so requirement-level coverage is not measured.`
    );
  if (!model.staleBefore)
    recs.push(
      'Limitation: no staleBefore date set, so execution and defect statuses were not checked for staleness.'
    );
  return recs;
}
// ---- Google Sheet tab payload --------------------------------------------------------------------

/** Text values only — the sheet is written with valueInputOption RAW, so nothing is parsed as a formula. */
function cellValue(v) {
  if (v == null) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  const s = String(v);
  return s.length > CELL_MAX ? `${s.slice(0, CELL_MAX)}… [truncated]` : s;
}

function sheetName(name, used) {
  const base =
    String(name)
      .replace(/[[\]:*?/\\]/g, '-')
      .replace(/^'+|'+$/g, '')
      .trim()
      .slice(0, 100) || 'Sheet';
  let n = base;
  let i = 2;
  while (used.has(n.toLowerCase())) {
    const suffix = ` (${i++})`;
    n = base.slice(0, 100 - suffix.length) + suffix;
  }
  used.add(n.toLowerCase());
  return n;
}

/** The Google Sheet tabs, in order — Summary first, then sources/inventory, one tab per portal, findings. */
function sheetTabs(model) {
  const f = model.findings;
  const used = new Set();
  const tabs = [];
  const tab = (name, header, rows, role) => ({
    name: sheetName(name, used),
    role,
    values: [header, ...rows].map((r) => r.map(cellValue)),
  });
  // Reserve fixed names first so a portal called "Summary" cannot collide with the Summary tab.
  FIXED_SHEETS.forEach((n) => used.add(n.toLowerCase()));
  const portal = portalGroups(model).map((g) => ({
    ...tab(
      g.name,
      forwardHeader(model),
      g.rows.map((r) => forwardRow(model, r)),
      'portal'
    ),
    portal: g.name,
  }));
  FIXED_SHEETS.forEach((n) => used.delete(n.toLowerCase()));
  const add = (...a) => tabs.push(tab(...a));
  add(
    'Summary',
    ['Metric', 'Value'],
    model.metrics.map((m) => [m.label, m.value]),
    'summary'
  );
  add('Sources', SOURCE_HEADER, model.sources.map(sourceRow), 'sources');
  add('Inventory', INVENTORY_HEADER, model.records.map(inventoryRow), 'inventory');
  tabs.push(...portal);
  add('Coverage-Gaps', GAP_HEADER, f.gaps.map(gapRow), 'gaps');
  add('Orphans', ORPHAN_HEADER, f.orphans.map(orphanRow), 'orphans');
  add('Integrity', INTEGRITY_HEADER, f.integrity.map(integrityRow), 'integrity');
  add('Execution-Defects', EXEC_HEADER, [...f.execution, ...f.advisory].map(execRow), 'execution');
  if (model.impacts.length)
    add('Impact-Analysis', IMPACT_HEADER, model.impacts.flatMap(impactRows), 'impact');
  if (model.changeLog) add('Change-Log', CHANGE_HEADER, changeRows(model.changeLog), 'changelog');
  return tabs;
}

/** Payload written next to the Markdown; `rtm.js publish` sends exactly this to Google Sheets. */
function sheetPayload(model) {
  return {
    title: `RTM - Milestone ${model.milestone}`,
    milestone: model.milestone,
    builtAt: model.builtAt,
    tabs: sheetTabs(model),
  };
}

// ---- consistency checks ----------------------------------------------------------------------------

/**
 * Compare tab contents cell by cell. `got` maps tab name → 2-D values as read back (Google drops
 * trailing empty cells/rows and returns numbers as text, so both sides are normalised).
 */
function compareTabs(expectedTabs, got) {
  const problems = [];
  const norm = (rows) =>
    rows
      .map((r) => {
        const out = r.map((v) => (v == null ? '' : String(v)));
        while (out.length && out[out.length - 1] === '') out.pop();
        return out;
      })
      .filter((r, i, all) => r.length || all.slice(i).some((x) => x.length));
  expectedTabs.forEach((t) => {
    if (!got[t.name]) return problems.push(`Sheet is missing tab "${t.name}"`);
    const want = norm(t.values);
    const have = norm(got[t.name]);
    if (want.length !== have.length)
      problems.push(
        `Tab "${t.name}" has ${have.length - 1} data rows, expected ${want.length - 1}`
      );
    const bad = [];
    want.forEach((row, r) =>
      row.forEach((v, c) => {
        if ((have[r] || [])[c] !== v) bad.push(`R${r + 1}C${c + 1}`);
      })
    );
    if (bad.length)
      problems.push(
        `Tab "${t.name}" differs in ${bad.length} cell(s): ${bad.slice(0, 5).join(', ')}${bad.length > 5 ? '…' : ''}`
      );
  });
  return problems;
}

/** Local check: Markdown and sheet payload both carry every metric, finding and row of the model. */
function verifyOutputs(model, files) {
  const problems = [];
  const ids = allFindingIds(model);
  if (!fs.existsSync(files.md)) problems.push(`Markdown missing: ${files.md}`);
  else {
    const md = fs.readFileSync(files.md, 'utf8');
    model.metrics.forEach((m) => {
      if (!md.includes(`| ${mdCell(m.label)} | ${mdCell(m.value)} |`))
        problems.push(`Markdown metric mismatch: ${m.label} ≠ ${m.value}`);
    });
    ids.forEach(
      (id) => !md.includes(mdCell(id)) && problems.push(`Markdown is missing finding ${id}`)
    );
    model.impacts.forEach(
      (ia) => !md.includes(ia.id) && problems.push(`Markdown is missing impact ${ia.id}`)
    );
  }
  if (!fs.existsSync(files.sheet)) problems.push(`Sheet payload missing: ${files.sheet}`);
  else {
    let payload;
    try {
      payload = JSON.parse(fs.readFileSync(files.sheet, 'utf8'));
    } catch (e) {
      problems.push(`Sheet payload is not valid JSON: ${e.message}`);
    }
    if (payload) {
      const names = payload.tabs.map((t) => t.name);
      if (names.length !== new Set(names.map((n) => n.toLowerCase())).size)
        problems.push('Sheet payload has duplicate tab names');
      const got = Object.fromEntries(payload.tabs.map((t) => [t.name, t.values]));
      problems.push(...compareTabs(sheetTabs(model), got));
      const firstCol = (role) =>
        new Set(
          ((payload.tabs.find((t) => t.role === role) || {}).values || []).slice(1).map((r) => r[0])
        );
      [
        ['gaps', model.findings.gaps],
        ['orphans', model.findings.orphans],
        ['integrity', model.findings.integrity],
      ].forEach(([role, list]) => {
        const have = firstCol(role);
        list.forEach(
          (x) => !have.has(x.id) && problems.push(`Sheet tab "${role}" is missing ${x.id}`)
        );
      });
    }
  }
  return problems;
}

module.exports = {
  renderMarkdown,
  sheetPayload,
  sheetTabs,
  sheetName,
  cellValue,
  compareTabs,
  verifyOutputs,
  recommendations,
  NO_PORTAL,
};
