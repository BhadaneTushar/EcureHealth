#!/usr/bin/env node
/**
 * Cross-agent integration checks for the SDET ecosystem — run from repo root:
 *   node tests/ecosystem/test-ecosystem.js
 *
 * Covers what the per-agent suites cannot see on their own:
 *   A. registration: manifest ↔ agent YAML ↔ wrapper ↔ governance mirror ↔ orchestrator registry
 *   B. orchestrator config integrity: steps / intents / artifacts / facts / modes all resolve
 *   C. producer → consumer contracts: real producer filenames and sheet columns vs consumer parsers
 *   D. boundaries: no agent instructs a save into another agent's output folder; hook wiring covers
 *      every write-capable tool (Bash, PowerShell, Edit, Write, NotebookEdit, Jira MCP)
 *   E. end-to-end routing through the real orchestrator CLI in throw-away fixture repos
 * Never touches the repo's outputs/ or any external service.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = process.cwd();
const CLI = path.join(REPO, 'automation', 'scripts', 'qa-orchestrator', 'qa-orch.js');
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
const read = (rel) => fs.readFileSync(path.join(REPO, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(REPO, rel));

// ---------- A. registration ----------
const registry = require(
  path.join(REPO, 'automation/scripts/qa-orchestrator/lib/registry.js')
).load(REPO);
const config = JSON.parse(read('_sdet/config/qa-orchestrator.json'));
const gov = JSON.parse(read('_sdet/config/governance.json'));
const agents = registry.list();
const ids = new Set(agents.map((a) => a.id));

check(
  'A1 registry discovers 67 agents (66 + orchestrator)',
  agents.length === 67,
  `got ${agents.length}`
);
const unreachable = agents.filter((a) => !a.yaml_exists || !a.wrapper_exists).map((a) => a.id);
check(
  'A2 every agent has its YAML and command wrapper',
  unreachable.length === 0,
  unreachable.join(', ')
);
const resolveFail = agents
  .filter((a) => {
    const byId = registry.resolve(a.id);
    const byName = a.name ? registry.resolve(a.name) : byId;
    const byCmd = registry.resolve(a.command);
    return !byId || !byName || !byCmd || byName.id !== a.id || byCmd.id !== a.id;
  })
  .map((a) => a.id);
check(
  'A3 every agent resolves by id, persona name and slash command',
  resolveFail.length === 0,
  resolveFail.join(', ')
);
const govIds = Object.keys(gov.agents);
check(
  'A4 governance.json covers exactly the manifest agents',
  govIds.length === ids.size && govIds.every((id) => ids.has(id)),
  `extra: ${govIds.filter((i) => !ids.has(i))}; missing: ${[...ids].filter((i) => !gov.agents[i])}`
);

// YAML writes_to is the source of truth; governance.json is the hook's mirror.
function yamlList(text, key) {
  // Spaces only: \s would let the indent capture swallow newlines and silently match nothing.
  const m = text
    .replace(/\r\n/g, '\n')
    .match(new RegExp('\\n( +)' + key + ':[ \\t]*\\n((?:\\1 +-[^\\n]*\\n|[ \\t]*#[^\\n]*\\n)+)'));
  if (!m) return null;
  return [...m[2].matchAll(/^ *- *["']?([^"'#\n]+?)["']? *(?:#.*)?$/gm)].map((x) => x[1].trim());
}
const parsedWrites = agents.filter(
  (a) => (yamlList(read(a.yaml), 'writes_to') || []).length
).length;
const parsedReads = agents.filter(
  (a) => (yamlList(read(a.yaml), 'reads_from') || []).length
).length;
check(
  'A0 YAML list parser sees writes_to/reads_from (guards A5 and C11 against passing vacuously)',
  parsedWrites >= 60 && parsedReads >= 30,
  `writes_to in ${parsedWrites} agents, reads_from in ${parsedReads}`
);
const mirrorDrift = [];
for (const a of agents) {
  const list = yamlList(read(a.yaml), 'writes_to');
  if (!list) continue; // agent declares no writes_to block (read-only)
  const g = (gov.agents[a.id] || {}).writes_to || [];
  const same = list.length === g.length && list.every((p) => g.includes(p));
  if (!same) mirrorDrift.push(`${a.id}: yaml [${list}] vs json [${g}]`);
}
check(
  'A5 governance.json writes_to mirrors each agent YAML writes_to',
  mirrorDrift.length === 0,
  mirrorDrift.join(' | ')
);

// ---------- B. orchestrator config integrity ----------
const art = config.artifacts;
const problems = [];
for (const [id, s] of Object.entries(config.steps)) {
  if (!ids.has(id)) problems.push(`step ${id} not registered`);
  for (const k of [
    ...(s.requires || []),
    ...(s.recommended || []),
    ...(s.requires_any || []).flat(),
    s.produces,
  ])
    if (k && !art[k]) problems.push(`step ${id} references unknown artifact ${k}`);
  for (const f of Object.keys(s.facts || {}))
    if (!config.facts[f]) problems.push(`step ${id} unknown fact ${f}`);
  if (s.default_mode) {
    const modes = registry.modes(registry.resolve(id)).map((m) => m.mode);
    if (!modes.includes(s.default_mode))
      problems.push(`step ${id} default_mode ${s.default_mode} not in menu`);
  }
}
for (const [name, intent] of Object.entries(config.intents)) {
  for (const p of intent.pipeline) {
    if (!config.steps[p.step]) problems.push(`intent ${name} step ${p.step} has no steps entry`);
    for (const f of Object.keys(p.when || {}))
      if (!config.facts[f]) problems.push(`intent ${name} unknown fact ${f}`);
    if (p.mode) {
      const modes = registry.modes(registry.resolve(p.step)).map((m) => m.mode);
      if (!modes.includes(p.mode))
        problems.push(`intent ${name} mode ${p.mode} not in ${p.step} menu`);
    }
  }
  for (const o of intent.optional || [])
    if (!ids.has(o)) problems.push(`intent ${name} optional ${o} not registered`);
}
for (const [k, a] of Object.entries(art)) {
  if (a.producer && !ids.has(a.producer))
    problems.push(`artifact ${k} producer ${a.producer} not registered`);
  if (a.match) {
    try {
      new RegExp(a.match);
    } catch (e) {
      problems.push(`artifact ${k} bad match regex`);
    }
  }
  // An artifact may aggregate several producers' folders; each outputs/<agent>/ path must be
  // a registered agent that is allowed to write it.
  for (const p of a.paths) {
    const m = p.match(/^outputs\/([\w-]+)\//);
    if (!m) continue;
    const w = (gov.agents[m[1]] || {}).writes_to || [];
    if (!w.some((x) => p.startsWith(x) || x.startsWith(p)))
      problems.push(`artifact ${k} path ${p} is not written by any registered agent`);
  }
}
check(
  'B1 orchestrator steps/intents/artifacts/facts/modes all resolve',
  problems.length === 0,
  problems.join(' | ')
);

// Agents that are pipeline steps elsewhere or write externally must declare prerequisites and side effects.
const rn = config.steps['release-note-agent'] || {};
check(
  'B2 release-note-agent requires the Tracker bug dashboard and declares its Google Docs write',
  (rn.requires || []).includes('bug-dashboard') &&
    (rn.external_writes || []).includes('google-docs')
);
const br = config.steps['bug-report-agent'] || {};
check(
  'B3 bug-report-agent accepts runner results OR exploratory sessions, and declares jira-create',
  JSON.stringify(br.requires_any) ===
    JSON.stringify([['execution-results'], ['exploratory-sessions']]) &&
    (br.external_writes || []).includes('jira-create')
);
const decl = config.steps;
const extWriteMissing = [
  'retest-agent',
  'acceptance-criteria-agent',
  'scenario-runner-agent',
  'mom-agent',
].filter((id) => !(decl[id] && (decl[id].external_writes || []).length));
check(
  'B4 external-writing pipeline agents declare external_writes',
  extWriteMissing.length === 0,
  extWriteMissing.join(', ')
);
const subagentWriters = Object.entries(decl)
  .filter(([, s]) => s.subagent_ok && (s.external_writes || []).length)
  .map(([id]) => id);
check(
  'B5 no step with external writes may run as an isolated subagent (approval gates need the user)',
  subagentWriters.length === 0,
  subagentWriters.join(', ')
);

// ---------- C. producer → consumer contracts ----------
const matches = (key, name) => new RegExp(art[key].match).test(name);
check(
  'C1 test-scenario canonical files are detected as test-scenarios',
  matches('test-scenarios', 'scenarios-milestone-3.json') &&
    matches('test-scenarios', 'test-scenarios-milestone-3.md')
);
check(
  'C2 stray files in the scenario folder do not satisfy test-scenarios',
  !matches('test-scenarios', 'bva.md') && !matches('test-scenarios', 'notes.txt')
);
check(
  'C3 test-case canonical files are detected; drafts are not',
  matches('test-cases', 'testcases-Admin-milestone-3.json') &&
    matches('test-cases', 'TestCases-Admin-Milestone-3.md') &&
    !matches('test-cases', 'scratch.md')
);
// Tracker and exploratory filenames come from the producer code itself.
const trackerSrc = read('automation/scripts/jira-bug-tracker/tracker.js');
const snapTpl = (trackerSrc.match(/`(bug-snapshot-)\$\{[^}]+\}(\.json)`/) || [])
  .slice(1)
  .join('20261020T090000');
const dashTpl = (trackerSrc.match(/`(bug-dashboard-)\$\{[^}]+\}\)?\}?(\.md)`/) || [])
  .slice(1)
  .join('2026-10-20');
check(
  'C4 Tracker snapshot and dashboard filenames satisfy bug-dashboard; raw pages do not',
  !!snapTpl &&
    matches('bug-dashboard', snapTpl) &&
    (!dashTpl || matches('bug-dashboard', dashTpl)) &&
    !matches('bug-dashboard', 'page-1.json'),
  `snapshot="${snapTpl}" dashboard="${dashTpl}"`
);
const sbtm = read('automation/scripts/exploratory/sbtm.js');
const notesTpl = /`session-notes-session-\$\{id\}\.md`/.test(sbtm);
const debriefTpl = /`debrief-session-\$\{id\}\.md`/.test(sbtm);
check(
  'C5 Explorer session notes / debrief filenames satisfy exploratory-sessions',
  notesTpl &&
    debriefTpl &&
    matches('exploratory-sessions', 'session-notes-session-S01.md') &&
    matches('exploratory-sessions', 'debrief-session-S01.md') &&
    !matches('exploratory-sessions', 'session-state.json')
);

// Scenario sheet columns written by Strategist must all be mapped by the Runner.
const tsSheet = require(path.join(REPO, 'automation/scripts/test-scenario/gsheet.js'));
const runnerSheet = require(path.join(REPO, 'automation/scripts/scenario-runner/sheet.js'));
const header = tsSheet.COLUMNS.map((c) => c.header);
const cols = runnerSheet.mapColumns(header, -1);
const want = {
  id: 'Scenario ID',
  module: 'Sub-Module',
  type: 'Scenario Category',
  userStory: 'User Story',
  description: 'Test Scenario',
  preconditions: 'Pre-Conditions',
  steps: 'Test Steps',
  testData: 'Test Data',
  expectations: 'Expected Result',
  layer: 'Test Layer',
  priority: 'Priority',
  status: 'Status',
  jira: 'JIRA Link',
  comment: 'Comments',
};
const colMiss = Object.entries(want)
  .filter(([k, h]) => header[cols[k]] !== h)
  .map(([k, h]) => `${k}→${header[cols[k]]} (want ${h})`);
check(
  'C6 Runner maps every Strategist scenario-sheet column',
  colMiss.length === 0,
  colMiss.join(', ')
);

const row = header.map(
  (h) =>
    ({
      'Scenario ID': 'TS-AUTH-001',
      'Sub-Module': 'Login',
      'User Story': 'US-001 · AC-001.2',
      'Scenario Category': 'Negative',
      'Test Scenario': 'Reject login with an expired password',
      'Test Data': 'clinician.harper@example.test',
      'Expected Result': 'Password-expired message is shown',
      'Test Layer': 'UI',
      Status: '',
    })[h] || ''
);
const sc = runnerSheet.scenarios({ rows: [header, row], cols })[0] || {};
check(
  'C7 Runner scenario carries User Story, Test Data and Test Layer from the sheet',
  sc.id === 'TS-AUTH-001' &&
    sc.userStory === 'US-001 · AC-001.2' &&
    sc.testData &&
    sc.layer === 'UI' &&
    sc.module === 'Login' &&
    sc.type === 'Negative'
);

// Runner failed-scenarios.md → failed-json.js → bug-report input keeps the story trace.
const report = require(path.join(REPO, 'automation/scripts/scenario-runner/report.js'));
const runDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eco-run-'));
fixtures.push(runDir);
const md = report.failedSkeleton({
  fails: [
    {
      id: 'TS-AUTH-001',
      description: 'Reject login with an expired password',
      diagnosis: 'APPLICATION_FAILURE',
      confirmation: 'confirmed',
      steps: ['Open login', 'Submit an expired password'],
      expected: 'Password-expired message is shown',
      actual: 'Dashboard opens',
      evidence: ['outputs/scenario-runner-agent/run/TS-AUTH-001.png'],
      attempts: [{}],
    },
  ],
  sc: { tab: 'Admin', sheet: 'sheet-id', scenarios: [sc] },
  byStatus: {},
  notRun: 0,
  dir: runDir,
});
fs.writeFileSync(path.join(runDir, 'failed-scenarios.md'), md);
const fj = spawnSync(
  process.execPath,
  [path.join(REPO, 'automation/scripts/scenario-runner/failed-json.js'), runDir],
  {
    encoding: 'utf8',
  }
);
let failedJson = {};
try {
  failedJson = JSON.parse(fs.readFileSync(path.join(runDir, 'failed-scenarios.json'), 'utf8'));
} catch (_) {}
const f0 = (failedJson.failed || [])[0] || {};
check(
  'C8 failed-scenarios.json hands the User Story / AC to the bug report agent',
  fj.status === 0 && f0.id === 'TS-AUTH-001' && f0.userStory === 'US-001 · AC-001.2' && f0.expected,
  fj.stderr
);

// Scenario IDs: producer refuses what the test-case consumer would reject.
const tcSrc = read('automation/scripts/test-case/gsheet.js');
const tcRe = (tcSrc.match(/const SCENARIO_ID = (\/.+\/);/) || [])[1];
check(
  'C9 Strategist and Scriptor use the same Scenario ID pattern',
  tcRe === String(tsSheet.SCENARIO_ID),
  `${tcRe} vs ${tsSheet.SCENARIO_ID}`
);
const throws = (data) => {
  try {
    tsSheet.checkScenarioIds(data);
    return false;
  } catch (_) {
    return true;
  }
};
check(
  'C10 malformed and duplicate Scenario IDs are refused before any sheet write',
  throws({ tabs: [{ name: 'Admin', rows: [{ scenarioId: 'TS-USER-MGMT-001' }] }] }) &&
    throws({ tabs: [{ name: 'Admin', rows: [{ scenarioId: 'ts-auth-001' }] }] }) &&
    throws({
      tabs: [
        { name: 'Admin', rows: [{ scenarioId: 'TS-AUTH-001' }, { scenarioId: 'TS-AUTH-001' }] },
      ],
    }) &&
    !throws({
      tabs: [
        {
          name: 'Admin',
          rows: [
            { section: 'Login' },
            { scenarioId: 'TS-AUTH-001' },
            { scenarioId: 'SC-AUTH-002' },
          ],
        },
      ],
    })
);

// Every outputs/<x>/ an agent declares in reads_from must be written by agent x.
const readsBad = [];
for (const a of agents) {
  for (const p of yamlList(read(a.yaml), 'reads_from') || []) {
    const m = p.match(/^outputs\/([\w-]+)\//);
    if (!m || m[1] === '_system') continue;
    const producer = gov.agents[m[1]];
    if (!producer || !(producer.writes_to || []).some((w) => p.startsWith(w) || w.startsWith(p)))
      readsBad.push(`${a.id} reads ${p}`);
  }
}
check(
  'C11 every reads_from outputs/<agent>/ has a producer that writes it',
  readsBad.length === 0,
  readsBad.join(' | ')
);

// ---------- D. boundaries and hook wiring ----------
const leaks = [];
for (const a of agents) {
  const text = read(a.yaml);
  const own = (gov.agents[a.id] || {}).writes_to || [];
  for (const m of text.matchAll(/save (?:it )?to\s+`?(outputs\/([\w-]+)\/)/gi)) {
    if (m[2] === a.id || m[2] === '_system') continue;
    if (!own.some((w) => m[1].startsWith(w))) leaks.push(`${a.id} → ${m[1]}`);
  }
}
check(
  "D1 no agent instructs a save into another agent's output folder",
  leaks.length === 0,
  leaks.join(' | ')
);
const auto = read('_sdet/agents/automation-agent.yaml');
check(
  'D2 automation-agent stops and recommends the producer instead of generating scenarios/test cases',
  /STOP and recommend `\/test-scenario-agent`/.test(auto) &&
    /STOP and recommend `\/test-case-agent`/.test(auto)
);

const settings = JSON.parse(read('.claude/settings.json'));
const pre = (settings.hooks && settings.hooks.PreToolUse) || [];
const matcherFor = (script) =>
  (pre.find((h) => (h.hooks || []).some((x) => String(x.command).includes(script))) || {})
    .matcher || '';
const covers = (matcher, tool) => new RegExp('^(?:' + matcher + ')$').test(tool);
const guardM = matcherFor('agent-guard');
const guardMiss = [
  'Bash',
  'PowerShell',
  'Edit',
  'Write',
  'NotebookEdit',
  'mcp__jira-hopenotes__jira_post',
].filter((t) => !covers(guardM, t));
check(
  'D3 agent-guard hook fires for every write-capable tool',
  guardMiss.length === 0,
  `not covered: ${guardMiss.join(', ')}`
);
const pushM = matcherFor('block-main-push');
check(
  'D4 block-main-push hook fires for Bash and PowerShell',
  covers(pushM, 'Bash') && covers(pushM, 'PowerShell'),
  `matcher "${pushM}"`
);
const guardSrc = read('.claude/hooks/agent-guard.js');
check(
  'D5 agent-guard inspects PowerShell commands for Jira writes',
  /tool === 'PowerShell'/.test(guardSrc)
);

// No agent sends Google Chat messages on its own (user decision 2026-10-20; rule in shared.md "Google Chat").
const chatFiles = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(path.join(REPO, dir), { withFileTypes: true })) {
    const rel = dir + '/' + e.name;
    if (e.isDirectory()) walk(rel);
    else if (/\.(ya?ml|md)$/.test(e.name)) chatFiles.push(rel);
  }
};
[
  '_sdet/agents',
  '_sdet/workflows',
  '_sdet/knowledge',
  '.claude/commands',
  '.claude/skills',
].forEach(walk);
const autoChat = [];
for (const f of chatFiles)
  read(f)
    .split('\n')
    .forEach((l, i) => {
      if (
        /(send|post)\w*\s+(a |the )?(google )?chat\s+(webhook\s+)?(notification|alert|approval|message)|chat (alert|notification) if (configured|notifications)|webhook notification sent/i.test(
          l
        ) &&
        !/never|no automatic|only (when|if|on)|unless the user|no google chat/i.test(l)
      )
        autoChat.push(`${f}:${i + 1}`);
    });
check(
  'D6 no agent, workflow or wrapper sends Google Chat messages automatically',
  autoChat.length === 0,
  autoChat.join(', ')
);

// ---------- F. ID conventions, scenario approval, regression scope, workflow wiring ----------
const traceIds = require(path.join(REPO, 'automation/scripts/lib/trace-ids.js'));
check(
  'F1 AC ID maps to exactly one story (convention and legacy)',
  traceIds.acStory('AC-EPIC-AUTH-US-001.2') === 'EPIC-AUTH-US-001' &&
    traceIds.acStory('AC-001.2') === 'US-001' &&
    traceIds.acStory('AC 1') === null &&
    traceIds.acStory('AC-EPIC-AUTH-US-001') === null
);
const ref = traceIds.parseRef(
  'EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.2, EPIC-AUTH-US-002 · AC-EPIC-AUTH-US-002.1'
);
check(
  'F2 trace reference splits into stories and ACs; every AC is cited with its story',
  ref.stories.length === 2 &&
    ref.acs.length === 2 &&
    traceIds.refProblems(ref.stories, ref.acs).length === 0
);
check(
  'F3 an AC without its parent story, or a non-ID AC, is a problem',
  traceIds.refProblems(['EPIC-AUTH-US-001'], ['AC-EPIC-AUTH-US-002.1']).length === 1 &&
    traceIds.refProblems(['EPIC-AUTH-US-001'], ['AC 1']).length === 1 &&
    traceIds.refProblems(['US-004'], ['AC-004.2']).length === 0
);
const scThrows = (fn, data) => {
  try {
    fn(data);
    return false;
  } catch (_) {
    return true;
  }
};
const scRow = (userStory, scenarioId = 'TS-AUTH-001') => ({
  tabs: [{ name: 'Admin', rows: [{ scenarioId, userStory }] }],
});
check(
  'F4 Strategist refuses a scenario whose AC is not cited with its story',
  scThrows(tsSheet.checkTraceRefs, scRow('EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-009.1')) &&
    scThrows(tsSheet.checkTraceRefs, scRow('EPIC-AUTH-US-001 · AC 1')) &&
    !scThrows(tsSheet.checkTraceRefs, scRow('EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.2')) &&
    !scThrows(tsSheet.checkTraceRefs, scRow('US-001 · AC-001.2'))
);
const tcSheet = require(path.join(REPO, 'automation/scripts/test-case/gsheet.js'));
const tcErrs = (userStories, acIds) =>
  tcSheet
    .validate({
      tabs: [
        {
          name: 'Login',
          rows: [
            {
              id: 'TC-AUTH-001',
              description: 'Verify login',
              userStories,
              acIds,
              scenarioIds: ['TS-AUTH-001'],
              techniques: ['EP'],
            },
          ],
        },
      ],
    })
    .errors.filter((e) => /belongs to|not an AC ID/.test(e));
check(
  'F5 Scriptor refuses an AC whose story is not in userStories',
  tcErrs(['EPIC-AUTH-US-001'], ['AC-EPIC-AUTH-US-002.1']).length === 1 &&
    tcErrs(['EPIC-AUTH-US-001'], ['AC-EPIC-AUTH-US-001.1']).length === 0
);

// H-11: finalized marker
const approval = require(path.join(REPO, 'automation/scripts/lib/scenario-approval.js'));
const scData = {
  tabs: [
    {
      name: 'Admin',
      rows: [
        { section: 'Login' },
        {
          scenarioId: 'TS-AUTH-001',
          userStory: 'EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.1',
          scenario: 'Valid login',
        },
        {
          scenarioId: 'TS-AUTH-002',
          userStory: 'EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.2',
          scenario: 'Password rules',
        },
      ],
    },
  ],
};
const fin = approval.finalize(scData, 'Priya Raman', '2026-10-20T10:00:00Z');
const edited = JSON.parse(JSON.stringify(fin));
edited.tabs[0].rows[1].scenario = 'Valid login (changed)';
const runnerFilled = JSON.parse(JSON.stringify(fin));
Object.assign(runnerFilled.tabs[0].rows[1], { status: 'Pass', comments: 'ok', jiraLink: 'APP-1' });
check(
  'F6 finalize stamps approver, time, count and hash; any scenario edit makes it stale; Runner columns do not',
  !approval.checkFinalized(scData).ok &&
    approval.checkFinalized(fin).ok &&
    fin.finalized.scenarios === 2 &&
    !approval.checkFinalized(edited).ok &&
    approval.checkFinalized(runnerFilled).ok &&
    scThrows(() => approval.finalize(scData, ''), null)
);
check(
  'F7 Scriptor refuses unfinalized scenarios and TS IDs outside the finalized set',
  tcSheet.scenarioSourceErrors(
    { tabs: [{ name: 'Login', rows: [{ id: 'TC-AUTH-001', scenarioIds: ['TS-AUTH-001'] }] }] },
    scData
  ).length === 1 &&
    tcSheet.scenarioSourceErrors(
      { tabs: [{ name: 'Login', rows: [{ id: 'TC-AUTH-001', scenarioIds: ['TS-AUTH-009'] }] }] },
      fin
    ).length === 1 &&
    tcSheet.scenarioSourceErrors(
      { tabs: [{ name: 'Login', rows: [{ id: 'TC-AUTH-001', scenarioIds: ['TS-AUTH-002'] }] }] },
      fin
    ).length === 0
);
{
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'eco-fin-'));
  fixtures.push(d);
  const f = path.join(d, 'scenarios-milestone-1.json');
  fs.writeFileSync(f, JSON.stringify(scData));
  const g = (...a) =>
    spawnSync(
      process.execPath,
      [path.join(REPO, 'automation/scripts/test-scenario/gsheet.js'), ...a],
      { encoding: 'utf8' }
    );
  const v0 = g('verify', f);
  const noBy = g('finalize', f);
  const fz = g('finalize', f, '--by', 'Priya Raman');
  const v1 = g('verify', f);
  const tcFile = path.join(d, 'tc.json');
  fs.writeFileSync(
    tcFile,
    JSON.stringify({
      tabs: [{ name: 'Login', rows: [{ id: 'TC-AUTH-001', scenarioIds: ['TS-AUTH-009'] }] }],
    })
  );
  const tcv = spawnSync(
    process.execPath,
    [
      path.join(REPO, 'automation/scripts/test-case/gsheet.js'),
      'validate',
      tcFile,
      '--scenarios',
      f,
    ],
    { encoding: 'utf8' }
  );
  check(
    'F8 CLI: verify exits 3 before finalize, finalize needs --by, then verify exits 0; validate --scenarios flags unknown TS',
    v0.status === 3 &&
      noBy.status !== 0 &&
      fz.status === 0 &&
      v1.status === 0 &&
      tcv.status === 1 &&
      /TS-AUTH-009 is not in the finalized scenario set/.test(tcv.stdout),
    [v0.status, noBy.status, fz.status, v1.status, tcv.status].join(',')
  );
}

// H-12: traceability regression scope → Scenario Runner
const { regressionScope } = require(
  path.join(REPO, 'automation/scripts/traceability/lib/analysis.js')
);
const scopeJson = regressionScope(
  {
    id: 'IA-EPIC-BOOK-US-009-202610201000',
    at: '2026-10-20T10:00:00Z',
    changedId: 'EPIC-BOOK-US-009',
    changedType: 'story',
    limitations: [],
    items: [
      { id: 'TS-BOOK-002', type: 'scenario', dependency: 'Confirmed' },
      { id: 'TS-BOOK-007', type: 'scenario', dependency: 'Confirmed' },
      { id: 'TC-BOOK-002', type: 'testcase', dependency: 'Confirmed' },
      { id: 'TS-BOOK-020', type: 'scenario', dependency: 'Needs review' },
    ],
  },
  'outputs/traceability-agent/milestone-1/rtm-milestone-1.model.json'
);
const scopeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'eco-scope-'));
fixtures.push(scopeDir);
const scopePath = path.join(scopeDir, `regression-scope-${scopeJson.impactId}.json`);
fs.writeFileSync(scopePath, JSON.stringify(scopeJson));
const tab = [
  { id: 'TS-BOOK-001', description: 'a' },
  { id: 'TS-BOOK-002', description: 'b' },
  { id: 'TS-BOOK-020', description: 'c' },
];
const fromFile = runnerSheet.applyScope(tab, runnerSheet.loadScope(scopePath));
const fromIds = runnerSheet.applyScope(tab, runnerSheet.loadScope('TS-BOOK-001, TS-BOOK-002'));
check(
  'F9 Runner runs only the confirmed regression scope; IDs not in the tab are reported, Needs-review stays out',
  fromFile.scenarios.map((s) => s.id).join() === 'TS-BOOK-002' &&
    fromFile.scope.missing.join() === 'TS-BOOK-007' &&
    fromFile.scope.impactId === scopeJson.impactId &&
    !fromFile.scenarios.some((s) => s.id === 'TS-BOOK-020') &&
    fromIds.scenarios.length === 2 &&
    runnerSheet.applyScope(tab, null).scenarios.length === 3
);
const badScope = path.join(scopeDir, 'not-scope.json');
fs.writeFileSync(badScope, '{"scenarios":[]}');
check(
  'F10 Runner rejects a file that is not a regression scope',
  scThrows(runnerSheet.loadScope, badScope)
);
const regSteps = Object.values(config.intents)
  .flatMap((i) => i.pipeline)
  .filter((p) => p.id === 'regression-run' || p.id === 'regression-scope');
check(
  'F11 orchestrator regression steps hand off through the regression-scope file',
  regSteps.length === 4 && regSteps.every((p) => /regression-scope|--scope/.test(p.scope || ''))
);

// D-1: every workflow package is referenced by the agent it names, and every agent workflow link resolves
const wfProblems = [];
for (const w of fs.readdirSync(path.join(REPO, '_sdet/workflows'))) {
  const wy = path.join('_sdet/workflows', w, 'workflow.yaml');
  if (!exists(wy)) continue;
  const owner = (read(wy).match(/\n\s*agent:\s*"?([\w-]+)"?/) || [])[1];
  if (!owner || !registry.resolve(owner))
    wfProblems.push(`${w}: agent ${owner} not registered`);
  else if (!new RegExp(`workflow:\\s*"?workflows/${w}"?`).test(read(registry.resolve(owner).yaml)))
    wfProblems.push(`${w}: not linked from ${owner} menu`);
}
for (const a of agents)
  for (const m of read(a.yaml).matchAll(/workflow:\s*"?workflows\/([\w-]+)"?/g))
    if (!exists(path.join('_sdet/workflows', m[1], 'workflow.yaml')))
      wfProblems.push(`${a.id}: links missing workflows/${m[1]}`);
check(
  'F12 every workflow package is linked from its agent menu, and every link resolves',
  wfProblems.length === 0,
  wfProblems.join(' | ')
);

// H-2 / H-3: producers and examples use the convention
const acAgent = read('_sdet/agents/acceptance-criteria-agent.yaml');
check(
  'F13 acceptance-criteria-agent emits AC-{Story ID}.N headings, not bare "AC N"',
  /### AC-\{Story ID\}\.1 — /.test(acAgent) &&
    !/#{3,4} AC \d+ — /.test(acAgent) &&
    !/\(### AC N — /.test(acAgent)
);
check(
  'F14 the ID rule is defined once in shared.md and in project-context',
  /### Traceability IDs/.test(read('_sdet/knowledge/shared.md')) &&
    /Acceptance Criterion IDs\*\*: AC-\{User Story ID\}\.N/.test(read('project-context.md')) &&
    /Acceptance Criterion IDs\*\*: AC-\{User Story ID\}\.N/.test(
      read('_sdet/data/project-context.template.md')
    )
);
const legacyExamples = [];
for (const f of chatFiles)
  read(f)
    .split('\n')
    .forEach((l, i) => {
      if (/(^|[^A-Za-z0-9\]-])US-\d{3}\b|\bAC-\d{3}\.\d/.test(l) && !/legacy/i.test(l))
        legacyExamples.push(`${f}:${i + 1}`);
    });
check(
  'F15 no agent or workflow example uses bare US-NNN / AC-NNN.N IDs',
  legacyExamples.length === 0,
  legacyExamples.join(', ')
);

// ---------- E. end-to-end routing through the real CLI ----------
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'eco-orch-'));
  fixtures.push(root);
  for (const d of ['_sdet/agents', '_sdet/config', '_sdet/skills', '.claude/commands'])
    copyDir(path.join(REPO, d), path.join(root, d));
  return root;
}
function put(root, rel, content = 'synthetic fixture content\n') {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), content);
}
function cli(root, ...args) {
  const r = spawnSync(process.execPath, [CLI, ...args], {
    env: { ...process.env, QA_ORCH_ROOT: root },
    encoding: 'utf8',
  });
  let json = null;
  try {
    json = JSON.parse(r.stdout);
  } catch (_) {}
  return { code: r.status, json };
}
const st = (r) => (r.json && (r.json.status || (r.json.route && r.json.route.status))) || '';

// E1: test-design chain — stories → scenarios → cases, gated by the real producer filenames.
{
  const R = fixture();
  put(R, 'outputs/user-stories-agent/2026-10-20-auth/user-stories.md');
  cli(R, 'init', '--objective', 'design tests for login', '--intent', 'test-design');
  const r1 = cli(R, 'recommend');
  const tcBlocked = cli(R, 'check', '--agent', 'test-case-agent');
  put(R, 'outputs/test-scenario-agent/milestone-1/scratch-notes.txt');
  const tcStillBlocked = cli(R, 'check', '--agent', 'test-case-agent');
  put(R, 'outputs/test-scenario-agent/milestone-1/scenarios-milestone-1.json', '{"tabs":[]}');
  const tcOk = cli(R, 'check', '--agent', 'test-case-agent');
  const autoBlocked = cli(R, 'check', '--agent', 'automation-agent');
  check(
    'E1 test-design: scenarios proposed after stories; test-case blocked until a real scenario file exists',
    st(r1) === 'PROPOSE' &&
      r1.json.proposal.agent === 'test-scenario-agent' &&
      st(tcBlocked) === 'BLOCKED' &&
      st(tcStillBlocked) === 'BLOCKED' &&
      st(tcOk) === 'OK' &&
      st(autoBlocked) === 'BLOCKED',
    [r1, tcBlocked, tcStillBlocked, tcOk, autoBlocked].map(st).join(',')
  );
}
// E2: Tracker → Releaser — release-note blocked without a snapshot, proposed with one, Google Docs write declared.
{
  const R = fixture();
  cli(
    R,
    'init',
    '--objective',
    'release readiness for milestone 4',
    '--intent',
    'release-readiness'
  );
  const noSnap = cli(R, 'check', '--agent', 'release-note-agent');
  put(R, 'outputs/jira-bug-tracker-agent/raw/page-1.json', '{}');
  const rawOnly = cli(R, 'check', '--agent', 'release-note-agent');
  put(R, 'outputs/jira-bug-tracker-agent/snapshots/bug-snapshot-20261020T090000.json', '{}');
  const withSnap = cli(R, 'propose', '--agent', 'release-note-agent');
  const p = (withSnap.json && withSnap.json.proposal) || {};
  check(
    'E2 release-note: blocked without (or with only raw) Tracker output; proposal lists bug-dashboard input and google-docs write',
    st(noSnap) === 'BLOCKED' &&
      noSnap.json.blocker.resolvable_by === 'jira-bug-tracker-agent' &&
      st(rawOnly) === 'BLOCKED' &&
      p.agent === 'release-note-agent' &&
      (p.inputs || []).some((i) => i.artifact === 'bug-dashboard') &&
      (p.external_writes || []).includes('google-docs'),
    [noSnap, rawOnly, withSnap].map(st).join(',')
  );
}
// E3: Explorer → Catcher — bug-report routable from exploratory session notes alone.
{
  const R = fixture();
  cli(
    R,
    'init',
    '--objective',
    'log defects from exploratory session S01',
    '--intent',
    'log-defects'
  );
  const before = cli(R, 'recommend');
  put(R, 'outputs/exploratory-test-agent/session-S01/session-notes-session-S01.md');
  const after = cli(R, 'recommend');
  check(
    'E3 log-defects: blocked with no evidence source, proposed once exploratory notes exist (Jira write declared)',
    st(before) === 'BLOCKED' &&
      st(after) === 'PROPOSE' &&
      after.json.proposal.agent === 'bug-report-agent' &&
      after.json.proposal.external_writes.includes('jira-create'),
    [before, after].map(st).join(',')
  );
}
// E4: approval to run an agent is not approval for its Jira writes.
{
  const R = fixture();
  put(R, 'outputs/scenario-runner-agent/run-1/failed-scenarios.md');
  cli(R, 'init', '--objective', 'log defects', '--intent', 'log-defects');
  const prop = cli(R, 'propose').json.proposal;
  cli(R, 'approve', '--proposal', prop.id, '--quote', 'Approve and execute');
  cli(R, 'start', '--proposal', prop.id);
  check(
    'E4 approving bug-report-agent does not create the Jira approval flag',
    !fs.existsSync(path.join(R, 'outputs/_system/flags/.jira-approved'))
  );
}
// E5: unknown agent and unknown intent are refused, not guessed.
{
  const R = fixture();
  cli(R, 'init', '--objective', 'x', '--intent', 'test-design');
  const unk = cli(R, 'check', '--agent', 'stress-test-agent');
  const badIntent = cli(R, 'init', '--objective', 'x', '--intent', 'deploy-to-prod', '--new');
  check(
    'E5 removed/unknown agent → UNSUPPORTED (exit 3); unknown intent refused',
    unk.code === 3 && st(unk) === 'UNSUPPORTED' && badIntent.code !== 0,
    `agent exit ${unk.code}, intent exit ${badIntent.code}`
  );
}

for (const f of fixtures) fs.rmSync(f, { recursive: true, force: true });
console.log('----');
console.log(`PASS=${PASS} FAIL=${FAIL}`);
process.exit(FAIL ? 1 : 0);
