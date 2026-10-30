// Google Sheet writer for the Test Case agent (Scriptor) — Google Sheets only (never .xlsx / .csv).
//
//   node gsheet.js validate <testcases.json> [file.md ...]   offline checks: IDs, traceability, steps, coverage,
//                                                            and that every Test Case ID appears in each .md given
//   node gsheet.js md       <testcases.json> [out.md]        render TestCases-[Portal]-Milestone-N.md from the JSON
//   node gsheet.js create   <testcases.json>                 create "[Portal]_TestCases - Milestone N", print the URL
//                                                            and store it as sheetUrl in the JSON
//   node gsheet.js update   <sheet> <testcases.json> [--dry-run] [--allow-remove]
//                                                            replace the same-named module tabs + Scenario Coverage and
//                                                            rebuild the Dashboard; STATUS / Jira Link / Regression Status /
//                                                            Comments already in the sheet are kept for the same Test Case ID
//   node gsheet.js read     <sheet> [out.json]               export the module tabs + Scenario Coverage as JSON ([RV] / resume)
//
// testcases.json = {
//   title: "Provider Portal_TestCases - Milestone 1", folderId: "<optional Drive folder ID>",
//   portal: "Provider Portal", milestone: "Milestone 1", mode: "scenario-driven" | "story-driven" | "hybrid",
//   sheetUrl: "<set by create>",
//   tabs: [{ name: "Patient Onboarding", rows: [{                 // one tab per feature/module
//     id: "TC-ONB-001", module: "Add Patient",                    // module = MODULE column (sub-module)
//     userStories: ["EPIC-ONB-US-004"], acIds: ["AC-EPIC-ONB-US-004.2"], scenarioIds: ["TS-ONB-003"], techniques: ["BVA"],
//     (IDs per _sdet/knowledge/shared.md "Traceability IDs"; every AC's parent story must be in userStories)
//     source: "scenario" | "story",                               // story = no finalized parent scenario
//     category, risk, priority, automation,                       // Markdown only (not sheet columns)
//     description: "Verify that ...",                             // [US][TS][TECH] prefix is added by this script
//     type: "Functional|Validation|UI|API", severity: "S0|S1|S2|S3",
//     preconditions, testData,
//     steps: [{ action, expected }],                              // expected is optional per step
//     expectedResult: "overall expected outcome",
//     status, jiraLink, regressionStatus, regressionJiraLink, comments   // normally blank on generation
//   }]}],
//   coverage: [{ refId, refType: "Scenario|Requirement|Test Case", title, category, technique, priority,
//                testCaseIds: [], status: "Covered|Partial|Skipped|Blocked|Orphan|No Scenario|Uncovered", reason }]
// }
// Tabs: "Dashboard" FIRST (live COUNTIF formulas over every test-case tab + Scenario Coverage counts),
// then one tab per module, then "Scenario Coverage". read returns sheet columns only — acIds, category,
// risk, priority and automation live in the local JSON.
// Auth: the local gdrive MCP OAuth files in .gdrive-mcp/ (never the claude.ai connector). Auth/connection
// errors print "BLOCKED (Google Sheets): ..." and exit 1 before anything is written.
const fs = require('fs');
const path = require('path');
const traceIds = require('../lib/trace-ids');
const approval = require('../lib/scenario-approval');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');

const COLUMNS = [
  { key: 'srNo', header: 'Sr. No', width: 60 },
  { key: 'id', header: 'Test Case ID', width: 120 },
  { key: 'module', header: 'MODULE', width: 140 },
  { key: 'description', header: 'DESCRIPTION', width: 360 },
  { key: 'type', header: 'TYPE', width: 95 },
  { key: 'severity', header: 'SEVERITY', width: 80 },
  { key: 'preconditions', header: 'PRE-REQUISITE', width: 220 },
  { key: 'testData', header: 'TEST DATA', width: 220 },
  { key: 'steps', header: 'TEST STEPS', width: 340 },
  { key: 'expectations', header: 'EXPECTATIONS/VERIFICATION POINTS', width: 340 },
  { key: 'status', header: 'STATUS', width: 120 },
  { key: 'jiraLink', header: 'Jira Link', width: 150 }, // bug logged during execution
  { key: 'regressionStatus', header: 'Regression Status', width: 120 },
  { key: 'regressionJiraLink', header: 'Jira Link', width: 150 }, // bug logged during regression
  { key: 'comments', header: 'Comments', width: 240 },
];
const WRAP = ['description', 'preconditions', 'testData', 'steps', 'expectations', 'comments'];
const EXEC_KEYS = ['status', 'jiraLink', 'regressionStatus', 'regressionJiraLink', 'comments'];

const COVERAGE_COLUMNS = [
  { key: 'refId', header: 'Ref ID', width: 130 },
  { key: 'refType', header: 'Ref Type', width: 100 },
  { key: 'title', header: 'Title', width: 320 },
  { key: 'category', header: 'Category', width: 110 },
  { key: 'technique', header: 'Technique', width: 90 },
  { key: 'priority', header: 'Priority', width: 70 },
  { key: 'testCaseIds', header: 'Test Case IDs', width: 260 },
  { key: 'count', header: '# Test Cases', width: 90 },
  { key: 'status', header: 'Coverage Status', width: 120 },
  { key: 'reason', header: 'Reason / Open Question', width: 320 },
];

const TYPES = ['Functional', 'Validation', 'UI', 'API'];
const SEVERITIES = ['S0', 'S1', 'S2', 'S3'];
// Not Executed on generation; the rest match the Scenario Runner's status dropdown.
const STATUSES = ['Not Executed', 'Pass', 'Fail', 'Unable to Execute', 'Invalid'];
const TECHNIQUES = ['EP', 'BVA', 'DT', 'ST', 'UC', 'PW', 'EG', 'EX', 'CE', 'SY'];
const MULTI_CASE_TECHNIQUES = ['BVA', 'DT', 'ST', 'PW'];
const COVERAGE_STATUSES = [
  'Covered',
  'Partial',
  'Skipped',
  'Blocked',
  'Orphan',
  'No Scenario',
  'Uncovered',
];
const REF_TYPES = ['Scenario', 'Requirement', 'Test Case'];
const MODES = ['scenario-driven', 'story-driven', 'hybrid'];
// Parent scenario Risk (or its P1-P4 Priority) -> test case SEVERITY.
const SEVERITY_BY_RISK = {
  Critical: 'S0',
  High: 'S1',
  Medium: 'S2',
  Low: 'S3',
  P1: 'S0',
  P2: 'S1',
  P3: 'S2',
  P4: 'S3',
};
const DROPDOWNS = {
  type: TYPES,
  severity: SEVERITIES,
  status: STATUSES,
  regressionStatus: STATUSES,
};

const DASHBOARD = 'Dashboard';
const COVERAGE_TAB = 'Scenario Coverage';
const RESERVED = [DASHBOARD, COVERAGE_TAB];

// Same patterns as the traceability script: TC-MODULE-NNN; scenarios TS-MODULE-NNN (legacy SC-).
const TC_ID = /^TC-[A-Z0-9]+-\d{3,}$/;
const TC_ID_G = /\bTC-[A-Z0-9]+-\d{3,}\b/g;
const SCENARIO_ID = /^(?:TS|SC)-[A-Z0-9]+-\d{3,}$/;

class Blocked extends Error {}

const rgb = (hex) => ({
  red: parseInt(hex.slice(1, 3), 16) / 255,
  green: parseInt(hex.slice(3, 5), 16) / 255,
  blue: parseInt(hex.slice(5, 7), 16) / 255,
});
const HEADER_BG = rgb('#1F3864');
const TOTAL_BG = rgb('#D9E1F2');
const WHITE = rgb('#FFFFFF');

const str = (v) => (v == null ? '' : String(v).trim());
const list = (v) =>
  (Array.isArray(v) ? v : str(v) ? str(v).split(/\s*,\s*/) : []).map(str).filter(Boolean);
const quote = (name) => `'${name.replace(/'/g, "''")}'`;
const colLetter = (i) =>
  (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') +
  String.fromCharCode(65 + (i % 26));
const COL = Object.fromEntries(COLUMNS.map((c, i) => [c.key, colLetter(i)]));
const COV_COL = Object.fromEntries(COVERAGE_COLUMNS.map((c, i) => [c.key, colLetter(i)]));
const gridRange = (sheetId, r0, r1, c0, c1) => ({
  sheetId,
  startRowIndex: r0,
  endRowIndex: r1,
  startColumnIndex: c0,
  endColumnIndex: c1,
});
const sheetIdOf = (arg) => (str(arg).match(/\/d\/([\w-]+)/) || [])[1] || str(arg);
const executed = (row, k) => str(row[k]) && !(k === 'status' && row[k] === 'Not Executed');

// ---------- cell <-> JSON ----------

function describe(row) {
  const tags = [...list(row.userStories), ...list(row.scenarioIds), ...list(row.techniques)];
  return `${tags.map((t) => `[${t}]`).join('')} ${str(row.description)}`.trim();
}

function parseDescription(text) {
  const out = { userStories: [], scenarioIds: [], techniques: [], description: str(text) };
  const m = str(text).match(/^((?:\[[^\]]+\]\s*)+)([\s\S]*)$/);
  if (!m) return out;
  for (const t of m[1].match(/\[[^\]]+\]/g).map((x) => x.slice(1, -1).trim())) {
    if (TECHNIQUES.includes(t)) out.techniques.push(t);
    else if (/^(?:TS|SC)-/i.test(t)) out.scenarioIds.push(t);
    else out.userStories.push(t);
  }
  out.description = m[2].trim();
  return out;
}

const stepAction = (s) => str(typeof s === 'string' ? s : s && s.action);
const stepList = (steps) =>
  Array.isArray(steps) ? steps : str(steps) ? parseSteps(steps, '').steps : [];

function stepsText(steps) {
  return stepList(steps)
    .map((s, i) => `${i + 1}. ${stepAction(s)}`)
    .join('\n');
}

function expectationsText(row) {
  const lines = stepList(row.steps)
    .map((s, i) => (s && str(s.expected) ? `Step ${i + 1}: ${str(s.expected)}` : null))
    .filter(Boolean);
  const overall = str(row.expectedResult);
  if (overall) lines.push(lines.length ? `Overall: ${overall}` : overall);
  return lines.join('\n');
}

function parseSteps(stepsCell, expectCell) {
  const steps = [];
  for (const line of str(stepsCell).split(/\r?\n/)) {
    const t = line.trim();
    const m = t.match(/^(\d+)[.)]\s*(.*)$/);
    if (m) steps.push({ action: m[2].trim() });
    else if (t && steps.length) steps[steps.length - 1].action += `\n${t}`;
    else if (t) steps.push({ action: t });
  }
  let expectedResult = '';
  let target = null;
  const rest = [];
  for (const line of str(expectCell).split(/\r?\n/)) {
    const t = line.trim();
    const m = t.match(/^Step\s+(\d+)\s*:\s*(.*)$/i);
    const o = t.match(/^Overall\s*:\s*(.*)$/i);
    if (m && steps[m[1] - 1]) {
      target = steps[m[1] - 1];
      target.expected = m[2].trim();
    } else if (o) {
      target = 'overall';
      expectedResult = o[1].trim();
    } else if (!t) continue;
    else if (target === 'overall') expectedResult += `\n${t}`;
    else if (target) target.expected += `\n${t}`;
    else rest.push(t);
  }
  if (!expectedResult) expectedResult = rest.join('\n');
  return { steps, expectedResult };
}

// MODULE is filled on the first row of each group and blank on the rows below it.
function tabValues(tab) {
  let prev = null;
  const rows = tab.rows.map((r, i) => {
    const v = {
      ...r,
      srNo: str(r.srNo) || `${i + 1}.0`,
      module: str(r.module) === prev ? '' : str(r.module),
      description: describe(r),
      steps: stepsText(r.steps),
      expectations: expectationsText(r),
      status: str(r.status) || 'Not Executed',
    };
    prev = str(r.module);
    return COLUMNS.map((c) => str(v[c.key]));
  });
  return [COLUMNS.map((c) => c.header), ...rows];
}

const isCaseTab = (values) => {
  const h = (values[0] || []).map((x) => str(x).toLowerCase());
  return h[0] === 'sr. no' && h[1] === 'test case id';
};

function rowsFromValues(values) {
  const out = [];
  let module = '';
  for (const r of values.slice(1)) {
    const cell = (k) => str(r[COLUMNS.findIndex((c) => c.key === k)]);
    if (!cell('id') && !cell('description')) continue;
    if (cell('module')) module = cell('module');
    const d = parseDescription(cell('description'));
    const s = parseSteps(cell('steps'), cell('expectations'));
    out.push({
      srNo: cell('srNo'),
      id: cell('id'),
      module,
      userStories: d.userStories,
      scenarioIds: d.scenarioIds,
      techniques: d.techniques,
      source: d.scenarioIds.length ? 'scenario' : 'story',
      description: d.description,
      type: cell('type'),
      severity: cell('severity'),
      preconditions: cell('preconditions'),
      testData: cell('testData'),
      steps: s.steps,
      expectedResult: s.expectedResult,
      ...Object.fromEntries(EXEC_KEYS.map((k) => [k, cell(k)])),
    });
  }
  return out;
}

function coverageValues(coverage) {
  return [
    COVERAGE_COLUMNS.map((c) => c.header),
    ...(coverage || []).map((r) => {
      const ids = list(r.testCaseIds);
      const v = {
        ...r,
        technique: list(r.technique).join(', '),
        testCaseIds: ids.join(', '),
        count: String(ids.length),
      };
      return COVERAGE_COLUMNS.map((c) => str(v[c.key]));
    }),
  ];
}

function coverageFromValues(values) {
  return values
    .slice(1)
    .filter((r) => str(r[0]))
    .map((r) => {
      const o = Object.fromEntries(COVERAGE_COLUMNS.map((c, i) => [c.key, str(r[i])]));
      delete o.count;
      o.testCaseIds = list(o.testCaseIds);
      return o;
    });
}

// ---------- Dashboard ----------

function dashboardGroups() {
  const rng = (t, k) => `${t}!${COL[k]}2:${COL[k]}`;
  const countIf = (k, v) => (t) => `=COUNTIF(${rng(t, k)},"${v}")`;
  return [
    {
      title: 'Test Cases',
      items: [{ label: 'Total', f: (t) => `=COUNTA(${rng(t, 'id')})` }],
    },
    { title: 'Type', items: TYPES.map((v) => ({ label: v, f: countIf('type', v) })) },
    { title: 'Severity', items: SEVERITIES.map((v) => ({ label: v, f: countIf('severity', v) })) },
    {
      title: 'Execution Status',
      items: STATUSES.map((v) => ({
        label: v,
        f:
          v === 'Not Executed'
            ? (t) =>
                `=COUNTIF(${rng(t, 'status')},"Not Executed")+COUNTIFS(${rng(t, 'id')},"<>",${rng(t, 'status')},"")`
            : countIf('status', v),
      })),
    },
    {
      title: 'Regression Status',
      items: ['Pass', 'Fail'].map((v) => ({ label: v, f: countIf('regressionStatus', v) })),
    },
    {
      title: 'Technique',
      items: TECHNIQUES.map((v) => ({ label: v, f: countIf('description', `*[${v}]*`) })),
    },
  ];
}

function dashboardValues(tabNames) {
  const groups = dashboardGroups();
  const row1 = [''];
  const row2 = ['Sheet Name'];
  for (const g of groups)
    g.items.forEach((it, i) => {
      row1.push(i === 0 ? g.title : '');
      row2.push(it.label);
    });
  const first = 4;
  const last = 3 + tabNames.length;
  const total = [
    'TOTAL',
    ...row2.slice(1).map((_, j) => {
      const c = colLetter(j + 1);
      return tabNames.length ? `=SUM(${c}${first}:${c}${last})` : 0;
    }),
  ];
  const rows = tabNames.map((n) => [
    n,
    ...groups.flatMap((g) => g.items.map((it) => it.f(quote(n)))),
  ]);
  const cov = `${quote(COVERAGE_TAB)}!${COV_COL.status}2:${COV_COL.status}`;
  return [
    row1,
    row2,
    total,
    ...rows,
    [],
    ['Scenario Coverage', ...COVERAGE_STATUSES],
    ['Count', ...COVERAGE_STATUSES.map((s) => `=COUNTIF(${cov},"${s}")`)],
  ];
}

function dashboardFormat(sheetId, nTabs) {
  const groups = dashboardGroups();
  const nCols = 1 + groups.reduce((n, g) => n + g.items.length, 0);
  const covRow = 3 + nTabs + 1;
  const range = (r0, r1, c0, c1) => gridRange(sheetId, r0, r1, c0, c1);
  const head = (r0, r1, c1) => ({
    repeatCell: {
      range: range(r0, r1, 0, c1),
      cell: {
        userEnteredFormat: {
          backgroundColor: HEADER_BG,
          horizontalAlignment: 'CENTER',
          textFormat: { bold: true, foregroundColor: WHITE },
        },
      },
      fields: 'userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)',
    },
  });
  const reqs = [
    {
      updateSheetProperties: {
        properties: { sheetId, gridProperties: { frozenRowCount: 2, frozenColumnCount: 1 } },
        fields: 'gridProperties.frozenRowCount,gridProperties.frozenColumnCount',
      },
    },
    head(0, 2, nCols),
    {
      repeatCell: {
        range: range(2, 3, 0, nCols),
        cell: { userEnteredFormat: { backgroundColor: TOTAL_BG, textFormat: { bold: true } } },
        fields: 'userEnteredFormat(backgroundColor,textFormat)',
      },
    },
    {
      repeatCell: {
        range: range(2, covRow + 2, 1, nCols),
        cell: { userEnteredFormat: { horizontalAlignment: 'CENTER' } },
        fields: 'userEnteredFormat.horizontalAlignment',
      },
    },
    head(covRow, covRow + 1, COVERAGE_STATUSES.length + 1),
    {
      updateDimensionProperties: {
        range: { sheetId, dimension: 'COLUMNS', startIndex: 0, endIndex: 1 },
        properties: { pixelSize: 220 },
        fields: 'pixelSize',
      },
    },
    {
      updateDimensionProperties: {
        range: { sheetId, dimension: 'COLUMNS', startIndex: 1, endIndex: nCols },
        properties: { pixelSize: 85 },
        fields: 'pixelSize',
      },
    },
  ];
  let c = 1;
  for (const g of groups) {
    if (g.items.length > 1)
      reqs.push({
        mergeCells: { range: range(0, 1, c, c + g.items.length), mergeType: 'MERGE_ALL' },
      });
    c += g.items.length;
  }
  return reqs;
}

// ---------- tab formatting ----------

function dropdown(range, values) {
  return {
    setDataValidation: {
      range,
      rule: {
        condition: { type: 'ONE_OF_LIST', values: values.map((v) => ({ userEnteredValue: v })) },
        showCustomUi: true,
        strict: false,
      },
    },
  };
}

function tableFormat(sheetId, columns, nRows, dropdowns, wrap) {
  const nCols = columns.length;
  const range = (r0, r1, c0, c1) => gridRange(sheetId, r0, r1, c0, c1);
  const reqs = [
    {
      updateSheetProperties: {
        properties: { sheetId, gridProperties: { frozenRowCount: 1 } },
        fields: 'gridProperties.frozenRowCount',
      },
    },
    {
      repeatCell: {
        range: range(0, 1, 0, nCols),
        cell: {
          userEnteredFormat: {
            backgroundColor: HEADER_BG,
            horizontalAlignment: 'CENTER',
            verticalAlignment: 'MIDDLE',
            wrapStrategy: 'WRAP',
            textFormat: { bold: true, foregroundColor: WHITE },
          },
        },
        fields:
          'userEnteredFormat(backgroundColor,horizontalAlignment,verticalAlignment,wrapStrategy,textFormat)',
      },
    },
    {
      repeatCell: {
        range: range(1, Math.max(nRows, 2), 0, nCols),
        cell: { userEnteredFormat: { verticalAlignment: 'TOP' } },
        fields: 'userEnteredFormat.verticalAlignment',
      },
    },
    { setBasicFilter: { filter: { range: range(0, Math.max(nRows, 2), 0, nCols) } } },
  ];
  columns.forEach((c, i) => {
    reqs.push({
      updateDimensionProperties: {
        range: { sheetId, dimension: 'COLUMNS', startIndex: i, endIndex: i + 1 },
        properties: { pixelSize: c.width },
        fields: 'pixelSize',
      },
    });
    if (wrap.includes(c.key))
      reqs.push({
        repeatCell: {
          range: range(1, Math.max(nRows, 2), i, i + 1),
          cell: { userEnteredFormat: { wrapStrategy: 'WRAP' } },
          fields: 'userEnteredFormat.wrapStrategy',
        },
      });
    if (dropdowns[c.key])
      reqs.push(dropdown(range(1, Math.max(nRows, 1000), i, i + 1), dropdowns[c.key]));
  });
  return reqs;
}

// ---------- validation ----------

function validate(data, mdFiles = []) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);
  if (!data || !Array.isArray(data.tabs) || !data.tabs.length)
    return { errors: ['tabs: at least one module tab is required'], warnings };
  if (data.mode && !MODES.includes(data.mode))
    err(`mode "${data.mode}" must be one of ${MODES.join(' / ')}`);

  const names = new Set();
  const ids = new Map();
  const cases = [];
  for (const t of data.tabs) {
    const name = str(t.name);
    if (!name) err('a tab has no name');
    else if (RESERVED.includes(name)) err(`tab name "${name}" is reserved`);
    else if (/[[\]:*?/\\]/.test(name) || name.length > 100)
      err(`tab name "${name}" is not a valid sheet name`);
    if (names.has(name)) err(`duplicate tab "${name}"`);
    names.add(name);
    if (!Array.isArray(t.rows) || !t.rows.length) err(`tab "${name}" has no test cases`);
    for (const r of t.rows || []) {
      const id = str(r.id);
      const where = `${name} > ${id || '(no id)'}`;
      if (!TC_ID.test(id)) err(`${where}: Test Case ID must match TC-MODULE-NNN`);
      else if (ids.has(id)) err(`${where}: duplicate Test Case ID (also in "${ids.get(id)}")`);
      else ids.set(id, name);

      if (!str(r.description)) err(`${where}: description is empty`);
      else if (str(r.description).startsWith('['))
        err(`${where}: put IDs in userStories / scenarioIds / techniques, not in the description`);
      if (!list(r.userStories).length) err(`${where}: no user story ID`);
      traceIds
        .refProblems(list(r.userStories), list(r.acIds))
        .forEach((p) => err(`${where}: ${p}`));
      const techs = list(r.techniques);
      if (!techs.length) err(`${where}: no test design technique`);
      techs
        .filter((x) => !TECHNIQUES.includes(x))
        .forEach((x) => err(`${where}: unknown technique "${x}"`));
      const scs = list(r.scenarioIds);
      scs
        .filter((x) => !SCENARIO_ID.test(x))
        .forEach((x) => err(`${where}: "${x}" is not a scenario ID (TS-MODULE-NNN)`));
      const source = str(r.source) || (scs.length ? 'scenario' : 'story');
      if (!['scenario', 'story'].includes(source))
        err(`${where}: source must be "scenario" or "story"`);
      if (source === 'scenario' && !scs.length)
        err(`${where}: source "scenario" but no scenarioIds`);
      if (source === 'story' && scs.length) err(`${where}: source "story" but has scenarioIds`);
      if (data.mode === 'story-driven' && scs.length)
        err(`${where}: a story-driven run cannot cite scenario IDs`);
      if (data.mode === 'scenario-driven' && source === 'story')
        warn(`${where}: story-sourced case in a scenario-driven run — use mode "hybrid"`);

      if (!TYPES.includes(str(r.type))) err(`${where}: TYPE must be ${TYPES.join(' / ')}`);
      const sev = str(r.severity);
      if (sev && !SEVERITIES.includes(sev))
        err(`${where}: SEVERITY must be ${SEVERITIES.join(' / ')}`);
      if (!sev && !str(r.comments))
        err(`${where}: SEVERITY is blank — add a "severity for review" note in comments`);
      const parent = str(r.risk) || str(r.priority);
      const mapped = SEVERITY_BY_RISK[parent];
      if (mapped && sev && mapped !== sev && !str(r.comments))
        warn(
          `${where}: SEVERITY ${sev} differs from ${parent} -> ${mapped}; explain the override in comments`
        );

      const steps = stepList(r.steps);
      if (!steps.length) err(`${where}: no execution steps`);
      steps.forEach((s, i) => {
        if (!stepAction(s)) err(`${where}: step ${i + 1} has no action`);
      });
      const overall = str(r.expectedResult);
      if (!overall && !steps.some((s) => s && str(s.expected))) err(`${where}: no expected result`);
      if (/^(verify (that )?(the )?feature works|works as expected|as expected)\.?$/i.test(overall))
        err(`${where}: expected result is not verifiable ("${overall}")`);
      if (!str(r.preconditions)) warn(`${where}: no preconditions`);
      if (!str(r.testData)) warn(`${where}: no test data (use "N/A" when none is needed)`);
      for (const k of ['status', 'regressionStatus'])
        if (str(r[k]) && !STATUSES.includes(str(r[k])))
          err(`${where}: ${k} "${r[k]}" must be ${STATUSES.join(' / ')}`);
      cases.push({ id, where, scenarioIds: scs });
    }
  }

  const coverage = data.coverage == null ? [] : data.coverage;
  if (!Array.isArray(coverage)) err('coverage must be an array');
  const scenarioRows = new Map();
  const listedIn = new Map();
  const seen = new Set();
  for (const c of Array.isArray(coverage) ? coverage : []) {
    const id = str(c.refId);
    const type = str(c.refType);
    const st = str(c.status);
    const tcs = list(c.testCaseIds);
    const where = `coverage ${type || '?'} ${id || '(no ref)'}`;
    if (!id) err(`${where}: refId is empty`);
    if (!REF_TYPES.includes(type)) err(`${where}: refType must be ${REF_TYPES.join(' / ')}`);
    if (!COVERAGE_STATUSES.includes(st))
      err(`${where}: status must be ${COVERAGE_STATUSES.join(' / ')}`);
    if (seen.has(`${type}:${id}`)) err(`${where}: listed twice`);
    seen.add(`${type}:${id}`);
    for (const tc of tcs) {
      if (!ids.has(tc)) err(`${where}: lists ${tc}, which is not in the JSON`);
      listedIn.set(tc, [...(listedIn.get(tc) || []), c]);
    }
    const needsReason = ['Partial', 'Skipped', 'Blocked', 'Orphan', 'Uncovered'];
    if (needsReason.includes(st) && !str(c.reason)) err(`${where}: ${st} needs a reason`);
    if (type === 'Scenario') {
      scenarioRows.set(id, c);
      if (!['Covered', 'Partial', 'Skipped', 'Blocked'].includes(st))
        err(`${where}: a scenario is Covered / Partial / Skipped / Blocked`);
      if (['Covered', 'Partial'].includes(st) && !tcs.length)
        err(`${where}: ${st} needs at least one test case`);
      const tech = list(c.technique).find((t) => MULTI_CASE_TECHNIQUES.includes(t));
      if (st === 'Covered' && tech && tcs.length === 1)
        warn(
          `${where}: ${tech} scenario covered by one case — confirm every condition is exercised`
        );
    }
    if (type === 'Test Case') {
      if (st !== 'Orphan') err(`${where}: a Test Case row is always Orphan`);
      if (!ids.has(id)) err(`${where}: ${id} is not in the JSON`);
      listedIn.set(id, [...(listedIn.get(id) || []), c]);
    }
    if (type === 'Requirement' && !['No Scenario', 'Uncovered', 'Blocked'].includes(st))
      err(`${where}: a Requirement row is No Scenario / Uncovered / Blocked`);
  }
  for (const k of cases) {
    for (const sc of k.scenarioIds) {
      const row = scenarioRows.get(sc);
      if (!row) err(`${k.where}: parent ${sc} has no Scenario row in coverage`);
      else if (!list(row.testCaseIds).includes(k.id))
        err(`${k.where}: Scenario row ${sc} does not list ${k.id}`);
    }
    if (!k.scenarioIds.length) {
      const ok = (listedIn.get(k.id) || []).some(
        (c) =>
          (c.refType === 'Test Case' && c.status === 'Orphan') ||
          (c.refType === 'Requirement' && c.status === 'No Scenario')
      );
      if (!ok)
        err(
          `${k.where}: no parent scenario — list it as an Orphan Test Case row or under a "No Scenario" Requirement row`
        );
    }
  }

  for (const md of mdFiles) {
    const found = new Set(md.text.match(TC_ID_G) || []);
    for (const id of ids.keys()) if (!found.has(id)) err(`${md.file}: ${id} is missing`);
    if (/^TestCases-/i.test(path.basename(md.file)))
      for (const id of found) if (!ids.has(id)) err(`${md.file}: ${id} is not in the JSON`);
  }
  return { errors, warnings };
}

// ---------- Markdown ----------

const mdCell = (v) => str(v).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');

function renderMarkdown(data) {
  const all = data.tabs.flatMap((t) => t.rows.map((r) => ({ ...r, tab: t.name })));
  const countTable = (title, values, pick) => {
    const rows = values.map((v) => [v, all.filter((r) => pick(r).includes(v)).length]);
    return [`| ${title} | Count |`, '|---|---|', ...rows.map(([v, n]) => `| ${v} | ${n} |`), ''];
  };
  const source = (r) => (list(r.scenarioIds).length ? 'Scenario-driven' : 'Story-driven');
  const out = [
    `# Test Cases: ${str(data.portal) || 'Portal'} — ${str(data.milestone) || 'Milestone'}`,
    '',
    '> Generated by test-case-agent (Scriptor). Rendered from the testcases JSON — the Google Sheet holds the same IDs, counts and statuses.',
    '',
    '| Field | Value |',
    '|---|---|',
    `| Portal | ${mdCell(data.portal)} |`,
    `| Milestone | ${mdCell(data.milestone)} |`,
    `| Mode | ${mdCell(data.mode)} |`,
    `| Google Sheet | ${mdCell(data.sheetUrl) || 'not published yet'} |`,
    `| Total test cases | ${all.length} |`,
    '',
    '## Summary',
    '',
    ...countTable('Source', ['Scenario-driven', 'Story-driven'], (r) => [source(r)]),
    ...countTable('Type', TYPES, (r) => [str(r.type)]),
    ...countTable('Severity', SEVERITIES, (r) => [str(r.severity)]),
    ...countTable('Status', STATUSES, (r) => [str(r.status) || 'Not Executed']),
    ...countTable('Technique', TECHNIQUES, (r) => list(r.techniques)),
  ];
  for (const t of data.tabs) {
    out.push(`## ${t.name}`, '');
    t.rows.forEach((r, i) => {
      const steps = stepList(r.steps);
      out.push(
        `### ${r.id}: ${str(r.description)}`,
        '',
        '| Field | Value |',
        '|---|---|',
        `| ID | ${r.id} |`,
        `| Sr. No | ${str(r.srNo) || `${i + 1}.0`} |`,
        `| Portal | ${mdCell(data.portal)} |`,
        `| Module | ${mdCell(t.name)} > ${mdCell(r.module)} |`,
        `| Parent Scenario | ${list(r.scenarioIds).join(', ') || 'None — story-driven (no finalized scenario)'} |`,
        `| User Story | ${list(r.userStories).join(', ')} |`,
        `| Acceptance Criteria | ${list(r.acIds).join(', ') || '—'} |`,
        `| Category | ${mdCell(r.category) || '—'} |`,
        `| Technique | ${list(r.techniques).join(', ')} |`,
        `| Type | ${mdCell(r.type)} |`,
        `| Severity | ${mdCell(r.severity) || 'For review'} |`,
        `| Priority | ${mdCell(r.priority) || '—'} |`,
        `| Automatable | ${mdCell(r.automation) || '—'} |`,
        `| Preconditions | ${mdCell(r.preconditions)} |`,
        `| Status | ${mdCell(r.status) || 'Not Executed'} |`,
        `| Jira Link | ${mdCell(r.jiraLink)} |`,
        `| Regression Status | ${mdCell(r.regressionStatus)} |`,
        `| Regression Jira Link | ${mdCell(r.regressionJiraLink)} |`,
        '',
        `**Test Data**: ${mdCell(r.testData) || 'N/A'}`,
        '',
        '**Steps**:',
        '',
        '| Step | Action | Expected Result |',
        '|---|---|---|',
        ...steps.map(
          (s, j) => `| ${j + 1} | ${mdCell(stepAction(s))} | ${mdCell(s && s.expected)} |`
        ),
        '',
        `**Overall Expected Result**: ${mdCell(r.expectedResult)}`,
        ''
      );
      if (str(r.comments)) out.push(`**Comments**: ${mdCell(r.comments)}`, '');
      out.push('---', '');
    });
  }
  return out.join('\n');
}

// ---------- update planning (pure) ----------

// existing = { tabTitle: values[][] } for the sheet's current tabs.
function planUpdate(existing, data, opts = {}) {
  const replaced = new Set(data.tabs.map((t) => t.name));
  const old = new Map();
  const keptIds = new Map();
  const keptTabs = [];
  for (const [title, values] of Object.entries(existing)) {
    if (!isCaseTab(values)) continue;
    if (!replaced.has(title)) keptTabs.push(title);
    for (const r of rowsFromValues(values))
      if (r.id) (replaced.has(title) ? old : keptIds).set(r.id, replaced.has(title) ? r : title);
  }
  const newIds = new Set();
  const added = [];
  const preserved = [];
  for (const t of data.tabs)
    for (const row of t.rows) {
      newIds.add(row.id);
      const prev = old.get(row.id);
      if (!prev) {
        added.push(row.id);
        continue;
      }
      for (const k of EXEC_KEYS)
        if (!executed(row, k) && executed(prev, k)) {
          row[k] = prev[k];
          preserved.push(`${row.id}.${k}`);
        }
    }
  const removed = [...old.keys()].filter((id) => !newIds.has(id));
  const removedWithResults = removed.filter((id) =>
    EXEC_KEYS.some((k) => executed(old.get(id), k))
  );
  const blockers = [
    ...[...newIds]
      .filter((id) => keptIds.has(id))
      .map((id) => `${id} is also in tab "${keptIds.get(id)}", which this JSON does not replace`),
    ...(opts.allowRemove
      ? []
      : removedWithResults.map(
          (id) =>
            `${id} has execution data in the sheet but is not in the JSON (re-run with --allow-remove only after the user approves removing it)`
        )),
  ];
  return { added, removed, removedWithResults, preserved, keptTabs, blockers };
}

function planText(plan, data) {
  const total = data.tabs.reduce((n, t) => n + t.rows.length, 0);
  return [
    `Tabs written: ${DASHBOARD}, ${data.tabs.map((t) => t.name).join(', ')}, ${COVERAGE_TAB}`,
    `Test cases: ${total} (new ${plan.added.length}, removed ${plan.removed.length})`,
    `Execution values kept from the sheet: ${plan.preserved.length}`,
    plan.removed.length ? `Removed IDs: ${plan.removed.join(', ')}` : null,
    plan.keptTabs.length
      ? `Other test-case tabs kept on the Dashboard: ${plan.keptTabs.join(', ')}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');
}

// ---------- Google API ----------

function google() {
  let keys;
  let creds;
  try {
    keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
    creds = JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8'));
  } catch (e) {
    throw new Blocked(
      `Google OAuth files missing or unreadable in .gdrive-mcp/ (${e.code || e.message}) — see Google-Drive-Local-MCP-Team-Setup-2.md`
    );
  }
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(creds);
  g.options({ auth });
  return { sheets: g.sheets('v4'), drive: g.drive('v3') };
}

async function readTabs(sheets, spreadsheetId, titles) {
  if (!titles.length) return {};
  const got = await sheets.spreadsheets.values.batchGet({
    spreadsheetId,
    ranges: titles.map((t) => `${quote(t)}!A1:Z`),
  });
  return Object.fromEntries(got.data.valueRanges.map((vr, i) => [titles[i], vr.values || []]));
}

async function writeSheet(sheets, spreadsheetId, data, opts = {}) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const props = meta.data.sheets.map((s) => s.properties);
  const existing = await readTabs(
    sheets,
    spreadsheetId,
    props.map((p) => p.title).filter((t) => !RESERVED.includes(t))
  );
  const plan = planUpdate(existing, data, opts);
  const summary = planText(plan, data);
  if (plan.blockers.length)
    throw new Error(`nothing written:\n- ${plan.blockers.join('\n- ')}\n${summary}`);
  if (opts.dryRun) return `DRY RUN — nothing written\n${summary}`;

  const names = [DASHBOARD, ...data.tabs.map((t) => t.name), COVERAGE_TAB];
  const dashTabs = [...data.tabs.map((t) => t.name), ...plan.keptTabs];
  const tmp = `tmp-${Date.now()}`;
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: { requests: [{ addSheet: { properties: { title: tmp } } }] },
  });
  const added = await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        ...props
          .filter((p) => names.includes(p.title))
          .map((p) => ({ deleteSheet: { sheetId: p.sheetId } })),
        ...names.map((title, index) => ({
          addSheet: {
            properties: {
              title,
              index,
              gridProperties: {
                rowCount: 1000,
                columnCount: title === COVERAGE_TAB ? COVERAGE_COLUMNS.length : 40,
              },
            },
          },
        })),
      ],
    },
  });
  const ids = {};
  for (const r of added.data.replies)
    if (r.addSheet) ids[r.addSheet.properties.title] = r.addSheet.properties.sheetId;

  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    requestBody: {
      valueInputOption: 'RAW',
      data: [
        ...data.tabs.map((t) => ({ range: `${quote(t.name)}!A1`, values: tabValues(t) })),
        { range: `${quote(COVERAGE_TAB)}!A1`, values: coverageValues(data.coverage) },
      ],
    },
  });
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${quote(DASHBOARD)}!A1`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: dashboardValues(dashTabs) },
  });

  // Default "Sheet1" tabs are dropped only when empty.
  const leftovers = props.filter(
    (p) =>
      /^Sheet\d*$/.test(p.title) && !names.includes(p.title) && !(existing[p.title] || []).length
  );
  const tmpId = (await sheets.spreadsheets.get({ spreadsheetId })).data.sheets.find(
    (s) => s.properties.title === tmp
  ).properties.sheetId;
  const covDropdowns = { refType: REF_TYPES, status: COVERAGE_STATUSES };
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        ...dashboardFormat(ids[DASHBOARD], dashTabs.length),
        ...data.tabs.flatMap((t) =>
          tableFormat(ids[t.name], COLUMNS, t.rows.length + 1, DROPDOWNS, WRAP)
        ),
        ...tableFormat(
          ids[COVERAGE_TAB],
          COVERAGE_COLUMNS,
          (data.coverage || []).length + 1,
          covDropdowns,
          ['title', 'testCaseIds', 'reason']
        ),
        { deleteSheet: { sheetId: tmpId } },
        ...leftovers.map((p) => ({ deleteSheet: { sheetId: p.sheetId } })),
      ],
    },
  });
  return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit\n${summary}`;
}

async function readSheet(sheets, spreadsheetId) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const titles = meta.data.sheets.map((s) => s.properties.title).filter((t) => t !== DASHBOARD);
  const values = await readTabs(sheets, spreadsheetId, titles);
  const out = {
    title: meta.data.properties.title,
    sheetUrl: `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
    tabs: [],
    coverage: [],
  };
  for (const t of titles) {
    if (t === COVERAGE_TAB) out.coverage = coverageFromValues(values[t]);
    else if (isCaseTab(values[t])) out.tabs.push({ name: t, rows: rowsFromValues(values[t]) });
  }
  return out;
}

// ---------- CLI ----------

function load(file) {
  if (!file) throw new Error('missing <testcases.json>');
  if (/\.(xlsx|xlsm|xls|csv)$/i.test(file))
    throw new Error(`"${file}" is a spreadsheet file — test cases are JSON + Google Sheets only`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function report({ errors, warnings }) {
  warnings.forEach((w) => console.log(`WARN  ${w}`));
  errors.forEach((e) => console.log(`ERROR ${e}`));
  console.log(`${errors.length} error(s), ${warnings.length} warning(s)`);
  return errors.length === 0;
}

function apiError(e) {
  const code = e.code || e.status || (e.response && e.response.status);
  const msg = (e.response && e.response.data && JSON.stringify(e.response.data.error)) || e.message;
  if (
    e instanceof Blocked ||
    [401, 403].includes(code) ||
    /invalid_grant|ENOTFOUND|ECONNREFUSED|ETIMEDOUT/.test(msg)
  )
    return new Blocked(`${msg} — fix auth (Google-Drive-Local-MCP-Team-Setup-2.md) and re-run`);
  return e;
}

// Scenario-driven cases may only come from Strategist's FINALIZED scenarios, and every cited scenario ID
// must exist in that approved set (shared marker: automation/scripts/lib/scenario-approval.js).
function scenarioSourceErrors(data, scenarios) {
  const errors = [];
  const v = approval.checkFinalized(scenarios);
  if (!v.ok)
    errors.push(`scenarios file ${v.reason} — ask Strategist to finalize before generating cases`);
  const approved = new Set(approval.scenarioRows(scenarios).map((r) => str(r.scenarioId)));
  for (const t of data.tabs || [])
    for (const r of t.rows || [])
      list(r.scenarioIds)
        .filter((x) => !approved.has(x))
        .forEach((x) =>
          errors.push(`${t.name} > ${str(r.id)}: ${x} is not in the finalized scenario set`)
        );
  return errors;
}

async function main() {
  const raw = process.argv.slice(2);
  const scAt = raw.indexOf('--scenarios');
  const scenariosFile = scAt >= 0 ? raw[scAt + 1] : null;
  const args = scAt >= 0 ? raw.filter((_, i) => i !== scAt && i !== scAt + 1) : raw;
  const flags = new Set(args.filter((a) => a.startsWith('--')));
  const [cmd, a, b, ...rest] = args.filter((x) => !x.startsWith('--'));
  const usage =
    'usage: node gsheet.js validate <json> [md...] [--scenarios <scenarios-milestone-N.json>] | md <json> [out.md] | create <json> | update <sheet> <json> [--dry-run] [--allow-remove] | read <sheet> [out.json]';

  if (cmd === 'validate') {
    const mds = [b, ...rest]
      .filter(Boolean)
      .map((f) => ({ file: f, text: fs.readFileSync(f, 'utf8') }));
    const data = load(a);
    const result = validate(data, mds);
    if (scenariosFile)
      result.errors.push(
        ...scenarioSourceErrors(data, JSON.parse(fs.readFileSync(scenariosFile, 'utf8')))
      );
    if (!report(result)) process.exitCode = 1;
    return;
  }
  if (cmd === 'md') {
    const text = renderMarkdown(load(a));
    if (b) fs.writeFileSync(b, text);
    else process.stdout.write(text);
    if (b) console.log(`Wrote ${b}`);
    return;
  }
  if (!['create', 'update', 'read'].includes(cmd)) throw new Error(usage);

  if (cmd === 'read') {
    if (b && !/\.json$/i.test(b))
      throw new Error('read writes JSON only (out file must end in .json)');
    const { sheets } = google();
    const data = await readSheet(sheets, sheetIdOf(a)).catch((e) => {
      throw apiError(e);
    });
    const text = JSON.stringify(data, null, 2);
    if (b) {
      fs.writeFileSync(b, text);
      console.log(`Wrote ${b} (${data.tabs.length} tabs, ${data.coverage.length} coverage rows)`);
    } else process.stdout.write(text + '\n');
    return;
  }

  const file = cmd === 'create' ? a : b;
  const data = load(file);
  if (!report(validate(data))) throw new Error('validation failed — nothing written');
  const { sheets, drive } = google();
  try {
    if (cmd === 'update') {
      const res = await writeSheet(sheets, sheetIdOf(a), data, {
        dryRun: flags.has('--dry-run'),
        allowRemove: flags.has('--allow-remove'),
      });
      if (!flags.has('--dry-run')) fs.writeFileSync(file, JSON.stringify(data, null, 2));
      return console.log(flags.has('--dry-run') ? res : `Updated: ${res}`);
    }
    const title =
      str(data.title) ||
      `${str(data.portal) || 'Portal'}_TestCases - ${str(data.milestone)}`.trim();
    const created = await sheets.spreadsheets.create({ requestBody: { properties: { title } } });
    const id = created.data.spreadsheetId;
    if (data.folderId) {
      const f = await drive.files.get({ fileId: id, fields: 'parents' });
      await drive.files.update({
        fileId: id,
        addParents: data.folderId,
        removeParents: (f.data.parents || []).join(','),
        fields: 'id',
      });
    }
    const res = await writeSheet(sheets, id, data);
    data.sheetUrl = `https://docs.google.com/spreadsheets/d/${id}/edit`;
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
    console.log(`Created: ${res}`);
  } catch (e) {
    throw apiError(e);
  }
}

if (require.main === module)
  main().catch((e) => {
    console.error(
      e instanceof Blocked ? `BLOCKED (Google Sheets): ${e.message}` : `ERROR: ${e.message}`
    );
    process.exit(1);
  });

module.exports = {
  COLUMNS,
  COVERAGE_COLUMNS,
  DROPDOWNS,
  STATUSES,
  TECHNIQUES,
  COVERAGE_STATUSES,
  SEVERITY_BY_RISK,
  describe,
  parseDescription,
  stepsText,
  expectationsText,
  parseSteps,
  tabValues,
  rowsFromValues,
  coverageValues,
  coverageFromValues,
  dashboardValues,
  validate,
  scenarioSourceErrors,
  renderMarkdown,
  planUpdate,
};
