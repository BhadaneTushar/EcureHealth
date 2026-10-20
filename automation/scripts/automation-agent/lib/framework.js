'use strict';
// CHECKPOINT 0 — framework profile of automation/. Read-only and static: playwright.config.js is parsed as
// text (never required, so no dotenv side effects), installed versions come from node_modules, and .env
// contributes key NAMES only. The profile feeds generation (module system, BasePage API, existing files)
// and is saved as a baseline so finalize can tell created files from reused ones.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

// FS-2 wrappers the agent YAML requires on BasePage. Missing ones are reported, not auto-created.
const FS2_METHODS = [
  'click',
  'fill',
  'sendKeys',
  'typeText',
  'pressKey',
  'scrollIntoView',
  'uploadFile',
  'selectOption',
  'selectMUIOption',
  'searchAndSelect',
  'selectFromDropdown',
  'selectFirstAvailableOption',
  'waitForToast',
  'waitForApiResponse',
  'clickAndWaitForApi',
  'waitForElement',
  'isVisible',
  'getText',
  'takeScreenshot',
  'captureDOM',
  'clickAndCaptureDOM',
  'fillAndCaptureDOM',
  'selectAndCaptureDOM',
];
const MODE_METHODS = { D: ['smartFillForm'], E: ['smartFillForm'] };
const SCAN_DIRS = ['pages', 'fixtures', 'utils', 'tests', 'api'];

const readJson = (f) => {
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return null;
  }
};
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 12);
const posix = (p) => p.replace(/\\/g, '/');

function walk(dir, root, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, root, out);
    else if (/\.(c|m)?js$/.test(e.name)) out.push(posix(path.relative(root, p)));
  }
  return out;
}

function parseConfig(text) {
  const testDir = (text.match(/testDir:\s*['"]([^'"]+)['"]/) || [])[1] || '.';
  const projects = [];
  const re = /name:\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(text))) projects.push(m[1]);
  const setupMatch = (text.match(/name:\s*['"]setup['"][\s\S]*?testMatch:\s*\/(.+?)\/[gimsuy]*,/) ||
    [])[1];
  return {
    testDir,
    projects,
    setupTestMatch: setupMatch || null,
    retries: /retries:\s*process\.env\.CI\s*\?\s*(\d+)\s*:\s*(\d+)/.test(text)
      ? { ci: +RegExp.$1, local: +RegExp.$2 }
      : null,
    trace: (text.match(/trace:\s*['"]([^'"]+)['"]/) || [])[1] || null,
    screenshot: (text.match(/screenshot:\s*['"]([^'"]+)['"]/) || [])[1] || null,
    video: (text.match(/video:\s*['"]([^'"]+)['"]/) || [])[1] || null,
    usesStorageState: /storageState/.test(text),
    loadsDotenv: /require\(['"]dotenv['"]\)/.test(text),
  };
}

// Class methods defined in a JS source (instance + static), e.g. BasePage.js.
function classMethods(src) {
  const names = new Set();
  const re = /^\s{2}(?:static\s+)?(?:async\s+)?([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{/gm;
  let m;
  while ((m = re.exec(src)))
    if (!['if', 'for', 'while', 'switch', 'catch', 'constructor'].includes(m[1])) names.add(m[1]);
  return [...names];
}
// Keys of an exported object literal (TestData / Helpers style).
function objectKeys(src) {
  const names = new Set();
  const re = /^\s{2}(?:async\s+)?(?:get\s+)?([A-Za-z_$][\w$]*)\s*(?:\(|:)/gm;
  let m;
  while ((m = re.exec(src))) names.add(m[1]);
  return [...names];
}

function scanFramework(root) {
  const pkg = readJson(path.join(root, 'package.json')) || {};
  const installed = readJson(
    path.join(root, 'node_modules', '@playwright', 'test', 'package.json')
  );
  const configText = read(path.join(root, 'playwright.config.js'));
  const config = parseConfig(configText);
  const files = SCAN_DIRS.flatMap((d) => walk(path.join(root, d), root)).sort();
  const hashes = {};
  for (const f of files) hashes[f] = sha(read(path.join(root, f)));

  // Module system: package.json "type" wins; otherwise infer from the foundation files.
  const sample = ['pages/BasePage.js', 'fixtures/test-data.js', 'utils/helpers.js']
    .map((f) => read(path.join(root, f)))
    .join('\n');
  const moduleSystem =
    pkg.type === 'module'
      ? 'esm'
      : /^\s*(import|export)\s/m.test(sample) && !/module\.exports/.test(sample)
        ? 'esm'
        : 'commonjs';

  const basePageSrc = read(path.join(root, 'pages', 'BasePage.js'));
  const basePageMethods = classMethods(basePageSrc);
  const exportName = (src) => (src.match(/module\.exports\s*=\s*\{\s*(\w+)/) || [])[1] || null;

  // Setup files and whether the setup project can discover them (must be under testDir + match testMatch).
  const testDirAbs = path.resolve(root, config.testDir);
  const setupRe = config.setupTestMatch ? new RegExp(config.setupTestMatch) : /\.setup\.js$/;
  const setupFiles = files
    .filter((f) => setupRe.test(f))
    .map((f) => ({
      file: f,
      discoverable: posix(path.resolve(root, f)).startsWith(posix(testDirAbs) + '/'),
    }));

  const envExample = read(path.join(root, '.env.example'));
  const envKeys = [...envExample.matchAll(/^\s*#?\s*([A-Z][A-Z0-9_]+)=/gm)].map((m) => m[1]);
  const nm = (p) => fs.existsSync(path.join(root, 'node_modules', p));

  const warnings = [];
  for (const s of setupFiles)
    if (!s.discoverable)
      warnings.push(
        `${s.file} is outside testDir (${config.testDir}) — the "setup" project never runs it, so no storageState is written. Specs must not rely on it until it is moved (user decision; see knowledge "setup project must live UNDER testDir").`
      );
  if (!installed)
    warnings.push(
      '@playwright/test is not installed (run npm install in automation/) — discovery and execution are unavailable.'
    );

  return {
    root: posix(root),
    package: {
      name: pkg.name || null,
      type: pkg.type || null,
      scripts: Object.keys(pkg.scripts || {}),
    },
    playwright: {
      declared:
        (pkg.devDependencies || {})['@playwright/test'] ||
        (pkg.dependencies || {})['@playwright/test'] ||
        null,
      installed: installed ? installed.version : null,
    },
    moduleSystem,
    config,
    lint: { eslint: nm('eslint'), prettier: nm('prettier') },
    deps: { faker: nm('@faker-js/faker'), dotenv: nm('dotenv') },
    basePage: {
      exists: !!basePageSrc,
      exportName: exportName(basePageSrc),
      methods: basePageMethods,
      missingFS2: FS2_METHODS.filter((m) => !basePageMethods.includes(m)),
      missingByMode: Object.fromEntries(
        Object.entries(MODE_METHODS).map(([k, v]) => [
          k,
          v.filter((m) => !basePageMethods.includes(m)),
        ])
      ),
    },
    fixtures: {
      testData: {
        exportName: exportName(read(path.join(root, 'fixtures', 'test-data.js'))),
        keys: objectKeys(read(path.join(root, 'fixtures', 'test-data.js'))),
      },
      helpers: {
        exportName: exportName(read(path.join(root, 'utils', 'helpers.js'))),
        keys: objectKeys(read(path.join(root, 'utils', 'helpers.js'))),
      },
    },
    setupFiles,
    envKeys,
    envFilePresent: fs.existsSync(path.join(root, '.env')),
    files,
    hashes,
    pages: files.filter((f) => f.startsWith('pages/')),
    specs: files.filter((f) => /\.spec\.(c|m)?js$/.test(f)),
    warnings,
  };
}

// Files created / modified / unchanged since a saved baseline (CHECKPOINT 0 scan).
function diffBaseline(baseline, current) {
  const before = (baseline && baseline.hashes) || {};
  const created = [];
  const modified = [];
  const reused = [];
  for (const [f, h] of Object.entries(current.hashes)) {
    if (!(f in before)) created.push(f);
    else if (before[f] !== h) modified.push(f);
    else reused.push(f);
  }
  const removed = Object.keys(before).filter((f) => !(f in current.hashes));
  return { created, modified, reused, removed };
}

// Existing-file protection: refuse a planned file list that would overwrite protected or existing files.
const PROTECTED = [
  /^playwright\.config\.js$/,
  /^package(-lock)?\.json$/,
  /^explorer\//,
  /^config\/qa-retest-config\.json$/,
  /(^|\/)\.env$/,
];
function checkPlannedWrites(profile, planned = []) {
  const problems = [];
  for (const raw of planned) {
    const f = posix(raw).replace(/^automation\//, '');
    if (PROTECTED.some((re) => re.test(f)))
      problems.push({
        file: f,
        reason: 'protected framework file — modify only on explicit user request',
      });
    else if (profile.files.includes(f))
      problems.push({ file: f, reason: 'already exists — extend it instead of recreating' });
    if (/^pages\/[^/]+\.js$/.test(f) && !/^pages\/[A-Z][A-Za-z0-9]*\.js$/.test(f))
      problems.push({ file: f, reason: 'page objects are PascalCase (pages/PageName.js)' });
    if (/^pages\/.+\/.+/.test(f))
      problems.push({ file: f, reason: 'page objects live flat in pages/ (FS-1)' });
    if (
      /^tests\/e2e\/.+\.js$/.test(f) &&
      !/^tests\/e2e\/(workflows\/)?[a-z0-9]+(-[a-z0-9]+)*(\.serial)?\.spec\.js$/.test(f)
    )
      problems.push({
        file: f,
        reason:
          'specs are kebab-case tests/e2e/<feature>.spec.js (serial chains: tests/e2e/workflows/<flow>.serial.spec.js)',
      });
  }
  return problems;
}

module.exports = {
  FS2_METHODS,
  scanFramework,
  diffBaseline,
  checkPlannedWrites,
  parseConfig,
  classMethods,
};
