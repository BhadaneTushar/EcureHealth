'use strict';
// Pre-generation validation gate. Loads the selected input source and decides, per test case / workflow,
// whether it is detailed enough to automate. It REPORTS gaps — it never fills in expected results,
// preconditions or data (a gap is an open question for the producing agent, not something to guess).
//
// Inputs understood (real producer formats):
//   testcases-*.json   test-case-agent canonical JSON (format at the top of automation/scripts/test-case/gsheet.js)
//   TestCases-*.md     rendered by gsheet.js md (also the layout Mode A writes test-cases-from-exploration.md in)
//   scenarios-*.json   test-scenario-agent JSON (tabs[].rows[] with scenarioId)
//   Workflows-*.md     workflow-agent map: | # | Module | Sub-Module | Workflow Name | End-to-End Flow | Priority | Automatable | Route/API |
const fs = require('fs');

const MODES = ['A', 'B', 'C', 'D', 'E', 'F'];
const MODE_CODES = { EX: 'A', WA: 'B', WF: 'C', RC: 'D', CH: 'E', CG: 'F' };
const TC_ID = /^TC-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d{2,}$/;
const TS_ID = /^TS-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d{2,}$/;
const VAGUE =
  /^(it\s+)?(works|should work|works (fine|correctly|as expected)|as expected|ok|correct(ly)?|pass(es)?|success(ful)?|tbd|todo|n\/?a|-|—)\.?$/i;

const str = (v) => (v == null ? '' : String(v)).trim();
const list = (v) =>
  (Array.isArray(v) ? v : str(v) ? str(v).split(/\s*,\s*/) : []).map(str).filter(Boolean);
const norm = (s) => str(s).toLowerCase().replace(/\s+/g, ' ');

function resolveMode(m) {
  const k = str(m).toUpperCase();
  return MODES.includes(k) ? k : MODE_CODES[k] || null;
}

// ---------- loaders ----------
function loadTestCasesJson(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!data || !Array.isArray(data.tabs))
    throw new Error(`${file}: not a testcases JSON (missing tabs[])`);
  return data.tabs.flatMap((t) =>
    (t.rows || [])
      .filter((r) => r && r.id)
      .map((r) => ({
        id: str(r.id),
        module: str(t.name) + (str(r.module) ? ' > ' + str(r.module) : ''),
        description: str(r.description),
        scenarioIds: list(r.scenarioIds),
        userStories: list(r.userStories),
        acIds: list(r.acIds),
        source: str(r.source) || (list(r.scenarioIds).length ? 'scenario' : 'story'),
        priority: str(r.priority),
        automation: str(r.automation),
        preconditions: str(r.preconditions),
        testData: str(r.testData),
        steps: (Array.isArray(r.steps) ? r.steps : []).map((s) =>
          typeof s === 'string'
            ? { action: s }
            : { action: str(s && s.action), expected: str(s && s.expected) }
        ),
        expectedResult: str(r.expectedResult),
        file,
      }))
  );
}

function mdField(block, name) {
  const m = block.match(new RegExp(`^\\|\\s*${name}\\s*\\|\\s*(.*?)\\s*\\|\\s*$`, 'mi'));
  return m ? m[1].trim() : '';
}
function loadTestCasesMd(file) {
  const text = fs.readFileSync(file, 'utf8');
  const cases = [];
  for (const b of text.split(/^###\s+/m).slice(1)) {
    const head = b.match(/^(TC-[A-Z0-9-]+)\s*:?\s*(.*)$/m);
    if (!head) continue;
    const steps = [];
    const stepRe = /^\|\s*\d+\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$/gm;
    let m;
    while ((m = stepRe.exec(b))) steps.push({ action: m[1], expected: m[2] });
    const tsIds = mdField(b, 'Parent Scenario').match(/TS-[A-Z0-9-]+-\d+/g) || [];
    cases.push({
      id: head[1].trim(),
      module: mdField(b, 'Module'),
      description: head[2].trim(),
      scenarioIds: tsIds,
      userStories: list(mdField(b, 'User Story')),
      acIds: list(mdField(b, 'Acceptance Criteria').replace(/^—$/, '')),
      source: tsIds.length ? 'scenario' : 'story',
      priority: mdField(b, 'Priority').replace(/^—$/, ''),
      automation: mdField(b, 'Automatable').replace(/^—$/, ''),
      preconditions: mdField(b, 'Preconditions'),
      testData: ((b.match(/^\*\*Test Data\*\*:\s*(.*)$/m) || [])[1] || '').trim(),
      steps,
      expectedResult: (
        (b.match(/^\*\*Overall Expected Result\*\*:\s*(.*)$/m) || [])[1] || ''
      ).trim(),
      file,
    });
  }
  return cases;
}

function loadScenarios(file) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const rows = Array.isArray(data.tabs)
    ? data.tabs.flatMap((t) => t.rows || [])
    : Array.isArray(data)
      ? data
      : [];
  return rows
    .filter((r) => r && r.scenarioId)
    .map((r) => ({
      id: str(r.scenarioId),
      title: str(r.scenario),
      automation: str(r.automation),
      file,
    }));
}

function mdTables(text) {
  const tables = [];
  let cur = null;
  for (const line of text.split(/\r?\n/)) {
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const cells = line
        .trim()
        .replace(/^\||\|$/g, '')
        .split('|')
        .map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      if (!cur) tables.push((cur = { header: cells, rows: [] }));
      else cur.rows.push(cells);
    } else cur = null;
  }
  return tables;
}
function loadWorkflowMap(file) {
  const flows = [];
  for (const t of mdTables(fs.readFileSync(file, 'utf8'))) {
    const h = t.header.map((c) => c.toLowerCase());
    const col = (re) => h.findIndex((c) => re.test(c));
    const iName = col(/^(workflow|journey) name$/);
    const iFlow = col(/flow$/);
    if (iName < 0 || iFlow < 0) continue;
    const iMod = col(/^module( covered)?$/);
    const iPri = col(/^priority$/);
    const iAuto = col(/^automatable$/);
    const iRoute = col(/^route\/api$/);
    for (const r of t.rows) {
      if (!str(r[iName])) continue;
      flows.push({
        module: iMod >= 0 ? str(r[iMod]) : '',
        name: str(r[iName]),
        flow: str(r[iFlow]),
        priority: iPri >= 0 ? str(r[iPri]) : '',
        automation: iAuto >= 0 ? str(r[iAuto]) : '',
        routeApi: iRoute >= 0 ? str(r[iRoute]) : null,
        file,
      });
    }
  }
  flows.forEach((f, i) => (f.id = `WF-${String(i + 1).padStart(3, '0')}`));
  return flows;
}

function loadTestCases(file) {
  if (/\.json$/i.test(file)) return loadTestCasesJson(file);
  if (/\.md$/i.test(file)) return loadTestCasesMd(file);
  throw new Error(`${file}: unsupported test-case format (use testcases-*.json or TestCases-*.md)`);
}

// ---------- per-item checks ----------
function feasibility(auto) {
  const a = auto.toLowerCase();
  return /^(no|manual)/.test(a) ? 'no' : /^partial/.test(a) ? 'partial' : a ? 'yes' : 'unknown';
}

function checkCase(tc, ctx) {
  const errors = [];
  const warnings = [];
  if (!TC_ID.test(tc.id)) errors.push(`ID "${tc.id}" is not TC-[MODULE]-[NNN]`);
  if (!tc.steps.length || tc.steps.some((s) => !str(s.action))) errors.push('no actionable steps');
  const expected =
    tc.expectedResult ||
    tc.steps
      .map((s) => s.expected)
      .filter(Boolean)
      .pop() ||
    '';
  if (!expected) errors.push('no expected result (overall or per step)');
  else if (VAGUE.test(expected)) errors.push(`expected result is not verifiable ("${expected}")`);
  if (!tc.preconditions) warnings.push('no preconditions (role, portal, data state, start page)');
  if (!tc.testData) warnings.push('no test data (use "N/A" when none is needed)');
  if (tc.source !== 'story' && !tc.scenarioIds.length)
    errors.push('no parent scenario ID (source is scenario)');
  for (const ts of tc.scenarioIds) {
    if (!TS_ID.test(ts)) errors.push(`parent scenario ID "${ts}" is not TS-[MODULE]-[NNN]`);
    else if (ctx.scenarioIds && !ctx.scenarioIds.has(ts))
      errors.push(`parent scenario ${ts} not found in the scenario file(s) — broken traceability`);
  }
  if (!tc.scenarioIds.length && !tc.userStories.length)
    errors.push('no traceability (no scenario and no user story)');
  const automatable = feasibility(tc.automation);
  if (automatable === 'unknown')
    warnings.push('automation feasibility not stated — treated as automatable');
  return { errors, warnings, automatable };
}

function checkWorkflow(wf) {
  const errors = [];
  const warnings = [];
  if (wf.flow.split(/\s*(?:→|->)\s*/).filter(Boolean).length < 2)
    errors.push('End-to-End Flow is not an arrow chain (A → B → ...)');
  if (!/\bverify\b/i.test(wf.flow))
    errors.push('flow has no "Verify ..." step — expected outcome missing');
  if (!wf.priority) warnings.push('no priority');
  else if (!/^P[0-3]$/i.test(wf.priority)) warnings.push(`priority "${wf.priority}" is not P0–P3`);
  if (wf.routeApi === null) warnings.push('map has no Route/API column — limited traceability');
  else if (!wf.routeApi) warnings.push('no Route/API — limited traceability');
  const automatable = feasibility(wf.automation);
  return { errors, warnings, automatable: automatable === 'unknown' ? 'yes' : automatable };
}

const itemStatus = (r) =>
  r.errors.length ? 'blocked' : r.automatable === 'no' ? 'not-automatable' : 'ready';

// ---------- the gate ----------
// opts: { mode, testCases: [files], scenarios: [files], workflowMap, explorationReport, reviewApproved, filter: [ids] }
function runGate(opts) {
  const mode = resolveMode(opts.mode);
  const gate = {
    mode,
    generatedAt: new Date().toISOString(),
    sources: {},
    items: [],
    issues: [],
    verdict: 'BLOCKED',
  };
  const issue = (level, msg) => gate.issues.push({ level, msg });
  if (!mode) {
    issue('error', `unknown mode "${opts.mode}" — use A–F or EX/WA/WF/RC/CH/CG`);
    return finish(gate);
  }

  if (mode === 'C') {
    // Mode C skips CHECKPOINT 1 — the workflow map is the input, and it is validated here instead.
    gate.sources.workflowMap = opts.workflowMap || null;
    if (!opts.workflowMap || !fs.existsSync(opts.workflowMap)) {
      issue(
        'error',
        'Mode C needs the workflow map (outputs/workflow-agent/Workflows-<role>-<date>.md) — run /workflow-agent first'
      );
      return finish(gate);
    }
    const flows = loadWorkflowMap(opts.workflowMap);
    if (!flows.length)
      issue(
        'error',
        `${opts.workflowMap}: no workflow table found (needs "Workflow Name" and "End-to-End Flow" columns)`
      );
    const seen = new Map();
    for (const wf of flows) {
      const r = checkWorkflow(wf);
      const key = norm(wf.flow);
      if (seen.has(key)) r.errors.push(`duplicate flow of ${seen.get(key)} ("${wf.name}")`);
      else seen.set(key, wf.id);
      gate.items.push({
        id: wf.id,
        kind: 'workflow',
        title: wf.name,
        module: wf.module,
        priority: wf.priority,
        parents: [],
        ...r,
        status: itemStatus(r),
      });
    }
    return finish(gate);
  }

  gate.sources.testCases = opts.testCases || [];
  gate.sources.scenarios = opts.scenarios || [];
  if (mode === 'A') {
    gate.sources.explorationReport = opts.explorationReport || null;
    if (!opts.explorationReport || !fs.existsSync(opts.explorationReport))
      issue(
        'error',
        'Mode A needs the site-explorer report (exploration-report.json) — run step A2 first'
      );
    if (!opts.reviewApproved)
      issue(
        'error',
        'Mode A test cases need the user review at step A5 before generation (pass --review-approved only after the user approves)'
      );
  }
  const files = (opts.testCases || []).filter(Boolean);
  if (!files.length) {
    issue(
      'error',
      mode === 'A'
        ? 'no test cases — write outputs/automation-agent/test-cases-from-exploration.md (A4) first'
        : 'no test cases — STOP and recommend /test-case-agent (never generate them here)'
    );
    return finish(gate);
  }
  let cases = [];
  for (const f of files) {
    if (!fs.existsSync(f)) {
      issue('error', `missing input file: ${f}`);
      continue;
    }
    try {
      cases = cases.concat(loadTestCases(f));
    } catch (e) {
      issue('error', e.message);
    }
  }
  let scenarioIds = null;
  if ((opts.scenarios || []).length) {
    scenarioIds = new Set();
    for (const f of opts.scenarios) {
      if (!fs.existsSync(f))
        issue(
          'warning',
          `scenario file not found: ${f} — parent-scenario traceability not verified`
        );
      else
        try {
          loadScenarios(f).forEach((s) => scenarioIds.add(s.id));
        } catch (e) {
          issue('warning', `${f}: ${e.message}`);
        }
    }
    if (!scenarioIds.size) scenarioIds = null;
  } else
    issue(
      'warning',
      'no scenario file given — parent TS IDs are format-checked only, not resolved'
    );
  if (opts.filter && opts.filter.length) cases = cases.filter((c) => opts.filter.includes(c.id));
  if (files.some((f) => /\.md$/i.test(f)) && !files.some((f) => /\.json$/i.test(f)))
    issue(
      'warning',
      'Markdown-only input — prefer the canonical testcases-*.json (MD tables can drop fields)'
    );

  const byId = new Map();
  const byContent = new Map();
  for (const tc of cases) {
    const r = checkCase(tc, { scenarioIds });
    if (byId.has(tc.id)) r.errors.push(`duplicate test case ID (also in ${byId.get(tc.id)})`);
    else byId.set(tc.id, tc.file);
    const sig = [
      norm(tc.description),
      tc.steps.map((s) => norm(s.action)).join('>'),
      norm(tc.expectedResult),
    ].join('|');
    if (byContent.has(sig))
      r.warnings.push(`duplicate content of ${byContent.get(sig)} — automate once`);
    else byContent.set(sig, tc.id);
    gate.items.push({
      id: tc.id,
      kind: 'test-case',
      title: tc.description,
      module: tc.module,
      priority: tc.priority,
      parents: tc.scenarioIds,
      userStories: tc.userStories,
      ...r,
      status: itemStatus(r),
    });
  }
  if (!cases.length) issue('error', 'no test cases found in the input file(s)');
  return finish(gate);
}

function finish(gate) {
  const n = (s) => gate.items.filter((i) => i.status === s).length;
  gate.counts = {
    received: gate.items.length,
    ready: n('ready'),
    blocked: n('blocked'),
    notAutomatable: n('not-automatable'),
    partialFeasibility: gate.items.filter(
      (i) => i.automatable === 'partial' && i.status === 'ready'
    ).length,
  };
  const hasError = gate.issues.some((i) => i.level === 'error');
  gate.verdict =
    hasError || !gate.counts.ready
      ? 'BLOCKED'
      : gate.counts.blocked || gate.counts.notAutomatable
        ? 'PARTIAL'
        : 'PASS';
  return gate;
}

function renderGate(gate) {
  const c = gate.counts;
  const out = [
    `# Validation Gate — Mode ${gate.mode || '?'} — ${gate.verdict}`,
    '',
    `Generated: ${gate.generatedAt}`,
    '',
  ];
  out.push(
    '| Received | Ready | Blocked | Not automatable | Ready (partial feasibility) |',
    '|---|---|---|---|---|',
    `| ${c.received} | ${c.ready} | ${c.blocked} | ${c.notAutomatable} | ${c.partialFeasibility} |`,
    ''
  );
  if (gate.issues.length)
    out.push('## Input issues', '', ...gate.issues.map((i) => `- **${i.level}** — ${i.msg}`), '');
  const flagged = gate.items.filter((i) => i.errors.length || i.warnings.length);
  if (flagged.length) {
    out.push(
      '## Ambiguities and missing requirements (ask the producing agent — do not guess)',
      '',
      '| ID | Status | Errors | Warnings |',
      '|---|---|---|---|'
    );
    for (const i of flagged)
      out.push(
        `| ${i.id} | ${i.status} | ${i.errors.join('; ') || '—'} | ${i.warnings.join('; ') || '—'} |`
      );
    out.push('');
  }
  return out.join('\n');
}

module.exports = {
  MODES,
  MODE_CODES,
  resolveMode,
  loadTestCases,
  loadScenarios,
  loadWorkflowMap,
  runGate,
  renderGate,
  TC_ID,
};
