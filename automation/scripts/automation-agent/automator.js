#!/usr/bin/env node
'use strict';
/**
 * automator.js — Automator's (automation-agent) deterministic backbone, shared by all six modes. Mode-specific
 * generation (crawl, source analysis, workflow chains, recording, Chrome Live, codegen) stays in the agent;
 * this CLI owns the parts that must not depend on judgement: framework profile, input validation, file
 * protection, syntax/discovery checks, controlled execution with a bounded retry policy, failure
 * classification, regression suites and the reconciled coverage/handoff contract. It never writes to Jira,
 * sends notifications or touches the network beyond the Playwright run the user approved.
 *
 *   node automation/scripts/automation-agent/automator.js scan [--save]                     CHECKPOINT 0 profile (+ baseline)
 *   node automation/scripts/automation-agent/automator.js plan-check --files a.js,b.js      refuse overwrites of existing/protected files
 *   node automation/scripts/automation-agent/automator.js gate --mode B --test-cases f.json [--scenarios s.json] [--ids TC-..]
 *        Mode A: --exploration-report r.json --review-approved · Mode C: --workflow-map Workflows-x.md
 *   node automation/scripts/automation-agent/automator.js check [--specs a.spec.js,...]      syntax + Playwright discovery + conventions
 *   node automation/scripts/automation-agent/automator.js run --specs ... --approved --run-id R [--project chromium] [--repair "..."]
 *   node automation/scripts/automation-agent/automator.js ingest --results pw.json --run-id R [--repair "..."]   record an attempt
 *   node automation/scripts/automation-agent/automator.js status --run-id R
 *   node automation/scripts/automation-agent/automator.js suites [--run-id R] [--verify]       regression-suites.md from real tags
 *   node automation/scripts/automation-agent/automator.js finalize --gate g.json --module M [--check c.json] [--run-id R] [--extra e.json]
 *   node automation/scripts/automation-agent/automator.js validate-handoff <handoff.json>
 *
 * Common: --repo <dir> (default: this repo) · --out <dir> (default outputs/automation-agent)
 * Exit codes: 0 ok · 1 usage/IO error · 2 refused (gate BLOCKED, check failed, contract invalid, run not approved/permitted).
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { scanFramework, diffBaseline, checkPlannedWrites } = require('./lib/framework');
const { runGate, renderGate, resolveMode } = require('./lib/inputs');
const { parseSpec, listSpecs, buildSuites, renderSuites } = require('./lib/specs');
const exec = require('./lib/execution');
const { buildHandoff, validateHandoff, renderCoverage } = require('./lib/contract');
const { secretValues, makeRedactor, redactDeep, readEnvFile } = require('./lib/redact');

function args(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)$/);
    if (!m) a._.push(argv[i]);
    else if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) a[m[1]] = true;
    else a[m[1]] = argv[++i];
  }
  return a;
}
const csv = (v) => (typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);
const today = () => new Date().toISOString().slice(0, 10);
const posix = (p) => p.replace(/\\/g, '/');

const A = args(process.argv.slice(2));
const cmd = A._[0];
const REPO = path.resolve(A.repo || path.resolve(__dirname, '../../..'));
const AUTO = path.join(REPO, 'automation');
const OUT = path.resolve(REPO, A.out || 'outputs/automation-agent');
const ENV_FILE = path.join(AUTO, '.env');
const redact = makeRedactor(secretValues([ENV_FILE]));
const rel = (p) => posix(path.relative(REPO, path.resolve(REPO, p)));

// Everything printed goes through redact() — error text and titles can carry secrets.
const say = (msg) => console.log(redact(msg));
function die(msg, code = 1) {
  console.error(redact(msg));
  process.exit(code);
}
function writeOut(name, content) {
  fs.mkdirSync(OUT, { recursive: true });
  const f = path.join(OUT, name);
  fs.writeFileSync(f, typeof content === 'string' ? redact(content) : JSON.stringify(redactDeep(content, redact), null, 2));
  return rel(f);
}
function readJson(f) {
  try {
    return JSON.parse(fs.readFileSync(path.resolve(REPO, f), 'utf8'));
  } catch (e) {
    die(`cannot read JSON ${f}: ${e.message}`);
  }
}
function baseline() {
  const f = path.join(OUT, 'framework-baseline.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}
function playwrightCli() {
  try {
    return require.resolve('@playwright/test/cli', { paths: [AUTO] });
  } catch {
    return null;
  }
}
function runDir(id) {
  if (!id || !/^[\w.-]+$/.test(id)) die('--run-id <id> is required (letters, digits, . _ -)');
  return path.join(OUT, 'runs', id);
}

// ---------- scan ----------
function cmdScan() {
  const p = scanFramework(AUTO);
  const out = {
    playwright: p.playwright, moduleSystem: p.moduleSystem, testDir: p.config.testDir, projects: p.config.projects,
    basePage: { exportName: p.basePage.exportName, methods: p.basePage.methods.length, missingFS2: p.basePage.missingFS2, missingByMode: p.basePage.missingByMode },
    fixtures: p.fixtures, setupFiles: p.setupFiles, lint: p.lint, envKeys: p.envKeys, envFilePresent: p.envFilePresent,
    existing: { pages: p.pages, specs: p.specs, files: p.files.length }, warnings: p.warnings,
  };
  say(JSON.stringify(out, null, 2));
  if (A.save) say('baseline: ' + writeOut('framework-baseline.json', { savedAt: new Date().toISOString(), ...p }));
}

// ---------- plan-check ----------
function cmdPlanCheck() {
  const files = csv(A.files);
  if (!files.length) die('plan-check needs --files a.js,b.js (paths under automation/)');
  const problems = checkPlannedWrites(scanFramework(AUTO), files);
  for (const p of problems) say(`REFUSE ${p.file} — ${p.reason}`);
  if (!problems.length) say(`OK ${files.length} planned file(s) are new and follow naming rules`);
  process.exit(problems.length ? 2 : 0);
}

// ---------- gate ----------
function cmdGate() {
  const mode = resolveMode(A.mode);
  const gate = runGate({
    mode: A.mode,
    testCases: csv(A['test-cases']).map((f) => path.resolve(REPO, f)),
    scenarios: csv(A.scenarios).map((f) => path.resolve(REPO, f)),
    workflowMap: A['workflow-map'] ? path.resolve(REPO, A['workflow-map']) : null,
    explorationReport: A['exploration-report'] ? path.resolve(REPO, A['exploration-report']) : null,
    reviewApproved: !!A['review-approved'],
    filter: csv(A.ids),
  });
  // Store repo-relative source paths.
  const s = gate.sources;
  for (const k of Object.keys(s)) s[k] = Array.isArray(s[k]) ? s[k].map(rel) : s[k] ? rel(s[k]) : s[k];
  const name = `validation-gate-${mode || 'X'}-${today()}`;
  const j = writeOut(name + '.json', gate);
  writeOut(name + '.md', renderGate(gate));
  say(`${gate.verdict}  received=${gate.counts.received} ready=${gate.counts.ready} blocked=${gate.counts.blocked} not-automatable=${gate.counts.notAutomatable}`);
  for (const i of gate.issues) say(`${i.level.toUpperCase()}  ${i.msg}`);
  for (const it of gate.items.filter((x) => x.errors.length)) say(`BLOCKED ${it.id}: ${it.errors.join('; ')}`);
  say('gate: ' + j);
  process.exit(gate.verdict === 'BLOCKED' ? 2 : 0);
}

// ---------- check ----------
const CRED = /(password|passwd|secret|token)\s*[:=]\s*['"`][^'"`\s]{3,}['"`]/i;
const URL_LITERAL = /['"`]https?:\/\/(?!localhost|127\.0\.0\.1)[^'"`]+['"`]/;
function conventions(files) {
  const out = [];
  const profile = scanFramework(AUTO);
  for (const f of files) {
    const src = fs.readFileSync(path.join(REPO, f), 'utf8');
    if (/\b(test|describe)\.only\s*\(/.test(src)) out.push({ file: f, rule: 'no-only', msg: '.only left in a spec — it silently narrows every run (forbidOnly fails CI)' });
    if (/\bwaitForTimeout\s*\(/.test(src)) out.push({ file: f, rule: 'no-fixed-sleep', msg: 'page.waitForTimeout() is forbidden — use auto-waiting / expect().toPass() / waitForResponse' });
    if (CRED.test(src)) out.push({ file: f, rule: 'no-hardcoded-credentials', msg: 'credential-like literal — read it from process.env' });
    if (URL_LITERAL.test(src)) out.push({ file: f, rule: 'no-hardcoded-url', msg: 'absolute URL literal — use baseURL / process.env' });
    if (profile.moduleSystem === 'commonjs' && /^\s*import\s.+from\s/m.test(src)) out.push({ file: f, rule: 'module-system', msg: 'ES import in a CommonJS framework — use require()' });
    const pageReq = [...src.matchAll(/const\s+(\w+)\s*=\s*require\(['"][./]+\/pages\/(\w+)['"]\)/g)];
    for (const m of pageReq) out.push({ file: f, rule: 'named-export', msg: `pages export named classes — use const { ${m[2]} } = require(...) (found default-style ${m[1]})` });
    if (/^automation\/pages\//.test(f) && !/BasePage\.js$/.test(f) && !/extends\s+BasePage\b/.test(src)) out.push({ file: f, rule: 'extends-basepage', msg: 'page object must extend BasePage' });
    if (/\.spec\.(c|m)?js$/.test(f)) {
      const spec = parseSpec(f, REPO);
      for (const t of spec.tests) {
        if (!t.tags.some((g) => ['@smoke', '@regression', '@critical'].includes(g))) out.push({ file: f, rule: 'tagged', msg: `line ${t.line} "${t.title}" has no @smoke/@regression/@critical tag` });
        if (!/^should .+ when .+/i.test(t.title.replace(/\s*@[\w-]+/g, '').replace(/^(TC|TS)-[A-Z0-9-]+\s*[:|-]?\s*/, ''))) out.push({ file: f, rule: 'test-name', msg: `line ${t.line} "${t.title}" is not "should … when …"`, level: 'warning' });
        if (!t.ids.length) out.push({ file: f, rule: 'traceability', msg: `line ${t.line} "${t.title}" cites no TC/TS/WF ID (title or test.info().annotations)` });
        if (!t.hasExpect) out.push({ file: f, rule: 'assertion', msg: `line ${t.line} "${t.title}" has no expect()` });
        if (/\bpage\.(locator|fill|click|getBy\w+)\s*\(/.test(src.split('\n').slice(t.line - 1).join('\n').split(/\n\s*test(\.\w+)?\s*\(/)[0])) out.push({ file: f, rule: 'pom-only', msg: `line ${t.line} "${t.title}" uses raw page.* interactions — call page-object methods`, level: 'warning' });
      }
    }
  }
  return out;
}

function discover(specFiles) {
  const cli = playwrightCli();
  if (!cli) return { performed: false, reason: '@playwright/test not installed in automation/', perFile: {}, missing: [] };
  const relToAuto = specFiles.map((f) => posix(path.relative(AUTO, path.join(REPO, f))));
  const r = spawnSync(process.execPath, [cli, 'test', '--list', '--reporter=json', '--project=chromium', ...relToAuto], { cwd: AUTO, encoding: 'utf8', timeout: 180000, env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: '' } });
  let report;
  try {
    report = JSON.parse(r.stdout.slice(r.stdout.indexOf('{')));
  } catch {
    return { performed: true, ok: false, reason: redact(((r.stderr || '') + (r.stdout || '')).trim().split('\n').slice(-5).join(' | ')) || `exit ${r.status}`, perFile: {}, missing: specFiles };
  }
  const rootDir = posix(path.relative(REPO, report.config && report.config.rootDir ? report.config.rootDir : path.join(AUTO, 'tests')));
  const perFile = {};
  for (const t of exec.flattenReport(report, rootDir)) perFile[t.file] = (perFile[t.file] || 0) + 1;
  const errors = (report.errors || []).map((e) => redact(e.message || String(e)).split('\n')[0]);
  const missing = specFiles.filter((f) => !perFile[f]);
  return { performed: true, ok: !missing.length && !errors.length, project: 'chromium', discovered: Object.values(perFile).reduce((a, b) => a + b, 0), perFile, missing, errors };
}

function cmdCheck() {
  const base = baseline();
  const cur = scanFramework(AUTO);
  let files;
  if (A.specs) files = csv(A.specs).map(rel);
  else if (base) {
    const d = diffBaseline(base, cur);
    files = [...d.created, ...d.modified].map((f) => 'automation/' + f);
  } else die('check needs --specs or a saved baseline (scan --save at CHECKPOINT 0)');
  files = files.filter((f) => /\.(c|m)?js$/.test(f) && fs.existsSync(path.join(REPO, f)));
  if (!files.length) die('nothing to check — no generated/changed JS files', 2);
  const syntax = { checked: files, failed: [] };
  for (const f of files) {
    const r = spawnSync(process.execPath, ['--check', path.join(REPO, f)], { encoding: 'utf8' });
    if (r.status !== 0) syntax.failed.push({ file: f, error: redact((r.stderr || '').trim().split('\n').slice(0, 4).join(' | ')) });
  }
  const specFiles = files.filter((f) => /\.spec\.(c|m)?js$/.test(f) && !syntax.failed.some((x) => x.file === f));
  const discovery = specFiles.length ? discover(specFiles) : { performed: false, reason: 'no spec files among the checked files', perFile: {}, missing: [] };
  const lint = cur.lint.eslint ? { available: true, performed: false, reason: 'eslint installed but not configured for this run' } : { available: false, reason: 'eslint is not installed in automation/ (package.json is protected — not added)' };
  const conv = conventions(files.filter((f) => !syntax.failed.some((x) => x.file === f)));
  const result = { checkedAt: new Date().toISOString(), syntax, discovery, lint, conventions: conv };
  const out = writeOut(`check-${today()}.json`, result);
  say(`syntax: ${files.length - syntax.failed.length}/${files.length} ok`);
  for (const f of syntax.failed) say(`FAIL syntax ${f.file}: ${f.error}`);
  if (discovery.performed) {
    say(`discovery (chromium): ${discovery.discovered || 0} test(s) in ${Object.keys(discovery.perFile).length} file(s)`);
    for (const m of discovery.missing) say(`FAIL discovery ${m}: Playwright found no tests (outside testDir/testMatch or load error)`);
    for (const e of discovery.errors || []) say(`FAIL discovery error: ${e}`);
    if (discovery.reason) say(`discovery: ${discovery.reason}`);
  } else say(`discovery: not performed — ${discovery.reason}`);
  say(`lint: ${lint.available ? 'available' : 'not available'} — ${lint.reason}`);
  for (const c of conv) say(`${c.level === 'warning' ? 'WARN' : 'FAIL'} ${c.rule} ${c.file}: ${c.msg}`);
  say('check: ' + out);
  const hard = syntax.failed.length || (discovery.performed && !discovery.ok) || conv.some((c) => c.level !== 'warning');
  process.exit(hard ? 2 : 0);
}

// ---------- run / ingest ----------
function guardRerun(dir, keys, repair) {
  const ledger = exec.readLedger(dir);
  const hist = new Map();
  for (const a of ledger.attempts)
    for (const r of a.results) {
      if (keys && !keys.has(r.key)) continue;
      const k = `${r.key}@@${r.project}`;
      if (!hist.has(k)) hist.set(k, []);
      hist.get(k).push({ ...r, repair: a.repair });
    }
  const refused = [];
  for (const [k, h] of hist) {
    const p = exec.rerunPermitted(h, repair);
    if (!p.ok) refused.push(`${k.replace('@@', ' [')}] — ${p.reason}`);
  }
  return refused;
}

function ingest(reportPath, dir, repair) {
  const report = readJson(reportPath);
  const rootDir = posix(path.relative(REPO, report.config && report.config.rootDir ? report.config.rootDir : path.join(AUTO, 'tests')));
  const records = exec.flattenReport(report, rootDir).map((r) => ({
    ...r,
    evidence: r.evidence.map((e) => (path.isAbsolute(e) ? rel(e) : e)),
  }));
  if (!records.length) die('the Playwright report contains no test results — nothing executed', 2);
  const refused = guardRerun(dir, new Set(records.map((r) => r.key)), repair);
  if (refused.length) die('REFUSED rerun (bounded retry policy):\n  ' + refused.join('\n  '), 2);
  const ledger = exec.recordAttempt(dir, records, { repair, redact });
  printStatus(ledger);
}

function printStatus(ledger) {
  const tests = exec.summarize(ledger);
  const n = (v) => tests.filter((t) => t.verdict === v).length;
  say(`attempts=${ledger.attempts.length} tests=${tests.length} passed=${n('passed')} failed=${n('failed')} blocked=${n('blocked')} flaky=${n('flaky')} skipped=${n('skipped')}`);
  for (const t of tests.filter((x) => x.verdict !== 'passed'))
    say(`${t.verdict.toUpperCase()}  ${t.key} [${t.project}] ${t.classification || ''}${t.confirmed ? ' (confirmed)' : ''} — ${t.needs || ''}${t.rerunAllowed ? ' · rerun allowed' : ''}`);
}

function cmdRun() {
  if (!A.approved) die('REFUSED: a live run needs explicit user approval of the exact command — re-run with --approved only after the user says so', 2);
  const env = readEnvFile(ENV_FILE);
  if (!env.BASE_URL && !process.env.BASE_URL) die('REFUSED: BASE_URL is not set in automation/.env — execution not performed (configure the test environment first)', 2);
  const specs = csv(A.specs).map(rel);
  if (!specs.length) die('run needs --specs (targeted execution only — never the whole suite by default)');
  const cli = playwrightCli();
  if (!cli) die('@playwright/test is not installed in automation/ — execution not performed', 2);
  const dir = runDir(A['run-id']);
  const repair = typeof A.repair === 'string' ? A.repair : null;
  const ledger = exec.readLedger(dir);
  const keys = new Set(ledger.attempts.flatMap((a) => a.results).filter((r) => specs.includes(r.file)).map((r) => r.key));
  if (keys.size) {
    const refused = guardRerun(dir, keys, repair);
    if (refused.length) die('REFUSED rerun (bounded retry policy):\n  ' + refused.join('\n  '), 2);
  }
  fs.mkdirSync(dir, { recursive: true });
  const reportFile = path.join(dir, `playwright-attempt-${ledger.attempts.length + 1}.json`);
  const argv = [cli, 'test', '--reporter=json', '--retries=0', `--project=${A.project || 'chromium'}`, ...specs.map((f) => posix(path.relative(AUTO, path.join(REPO, f))))];
  say(`running: npx playwright test --retries=0 --project=${A.project || 'chromium'} ${specs.join(' ')}`);
  spawnSync(process.execPath, argv, { cwd: AUTO, encoding: 'utf8', timeout: 1800000, env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: reportFile } });
  if (!fs.existsSync(reportFile)) die('Playwright produced no JSON report — execution status unknown (treat as not performed)', 2);
  ingest(reportFile, dir, repair);
}

// ---------- suites ----------
function cmdSuites() {
  const specs = listSpecs(REPO, 'automation/tests/e2e');
  const parsed = specs.map((f) => parseSpec(f, REPO));
  let results = null;
  if (A['run-id']) {
    results = {};
    for (const t of exec.summarize(exec.readLedger(runDir(A['run-id']))))
      if (!results[t.key] || t.verdict !== 'passed') results[t.key] = { outcome: t.verdict === 'passed' ? 'passed' : t.verdict === 'skipped' ? 'skipped' : 'failed', duration: t.duration };
  }
  const s = buildSuites(parsed, { projects: scanFramework(AUTO).config.projects, results });
  let verified = null;
  if (A.verify) {
    const cli = playwrightCli();
    verified = s.suites.filter((x) => x.valid).map((x) => {
      if (!cli) return { name: x.name, expected: x.tests, listed: null };
      const sel = x.kind === 'tag' ? ['--grep', x.selector] : [x.selector];
      const r = spawnSync(process.execPath, [cli, 'test', '--list', '--project=chromium', ...sel], { cwd: AUTO, encoding: 'utf8', timeout: 180000 });
      const m = (r.stdout || '').match(/Total:\s*(\d+)\s+tests?/);
      return { name: x.name, expected: x.tests, listed: m ? +m[1] : null };
    });
  }
  const out = writeOut('regression-suites.md', renderSuites(s, { verified }));
  for (const x of s.suites) say(`${x.valid ? 'SUITE' : 'SKIP '} ${x.name.padEnd(14)} ${String(x.tests).padStart(3)} test(s)  ${x.command || x.problem}`);
  if (s.untagged.length) say(`WARN ${s.untagged.length} untagged test(s) — listed in the manifest`);
  if (verified) for (const v of verified) if (v.listed !== null && v.listed !== v.expected) say(`FAIL verify ${v.name}: static ${v.expected} vs playwright --list ${v.listed}`);
  say('suites: ' + out);
  process.exit(verified && verified.some((v) => v.listed !== null && v.listed !== v.expected) ? 2 : 0);
}

// ---------- finalize / validate ----------
function cmdFinalize() {
  if (!A.gate || !A.module) die('finalize needs --gate <validation-gate.json> --module <name>');
  const gate = readJson(A.gate);
  const base = baseline();
  const cur = scanFramework(AUTO);
  const extra = A.extra ? readJson(A.extra) : {};
  if (A['run-id']) extra.runId = A['run-id'];
  const check = A.check ? readJson(A.check) : null;
  const ledger = A['run-id'] ? exec.readLedger(runDir(A['run-id'])) : null;
  const parsedSpecs = listSpecs(REPO, 'automation/tests/e2e').map((f) => parseSpec(f, REPO));
  const h = redactDeep(
    buildHandoff({ gate, gatePath: A.gate, baselineDiff: base ? diffBaseline(base, cur) : null, parsedSpecs, check, ledger, extra, module: A.module, root: REPO }),
    redact
  );
  if (!base) h.limitations.unshift('no CHECKPOINT 0 baseline — created vs reused files could not be separated');
  if (!check) h.limitations.push('syntax/discovery check not run — no test counts as validated');
  const errors = validateHandoff(h, REPO);
  if (errors.length) die('REFUSED: handoff violates the output contract:\n  ' + errors.join('\n  '), 2);
  const slug = String(A.module).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const hf = writeOut(`handoff-${slug}-${today()}.json`, h);
  const cf = writeOut('automation-coverage-report.md', renderCoverage(h));
  const c = h.coverage;
  say(`items: ${c.items.automated} automated · ${c.items.partial} partial · ${c.items.notAutomated} not automated (of ${c.items.received})`);
  say(`tests: ${c.tests.generated} generated · ${c.tests.validated} validated · ${c.tests.executed} executed · ${c.tests.passed} passed · ${c.tests.failed} failed · ${c.tests.blocked} blocked · ${c.tests.flaky} flaky · ${c.tests.skipped} skipped`);
  say(`defects for /bug-report-agent: ${h.defects.length}`);
  say(`next: ${h.nextAction}`);
  say(`handoff: ${hf}\ncoverage: ${cf}`);
}

function cmdValidate() {
  const f = A._[1];
  if (!f) die('validate-handoff <handoff.json>');
  const errors = validateHandoff(readJson(f), REPO);
  for (const e of errors) say('FAIL ' + e);
  if (!errors.length) say('OK handoff matches the output contract');
  process.exit(errors.length ? 2 : 0);
}

const COMMANDS = {
  scan: cmdScan,
  'plan-check': cmdPlanCheck,
  gate: cmdGate,
  check: cmdCheck,
  run: cmdRun,
  ingest: () => ingest(A.results || die('ingest needs --results <playwright-json>'), runDir(A['run-id']), typeof A.repair === 'string' ? A.repair : null),
  status: () => printStatus(exec.readLedger(runDir(A['run-id']))),
  suites: cmdSuites,
  finalize: cmdFinalize,
  'validate-handoff': cmdValidate,
};
if (!COMMANDS[cmd]) die(`usage: automator.js <${Object.keys(COMMANDS).join('|')}> [options] — see the header of this file`);
COMMANDS[cmd]();
