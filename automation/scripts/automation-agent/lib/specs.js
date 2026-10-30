'use strict';
// Static spec reader + Regression Suite Builder. Extracts every test() declaration with its title, tags
// (title @tags, describe @tags, { tag } option), traced IDs (TC-/TS-/WF- in the title, options or a
// test.info().annotations.push in its own body) and line — without running Playwright. Suites are built
// only from what the files really contain; execution numbers come from a run ledger, never assumed.
const fs = require('fs');
const path = require('path');

const SUITE_TAGS = ['@smoke', '@regression', '@critical'];
const ID_RE = /\b(?:TC|TS)-[A-Z0-9]+(?:-[A-Z0-9]+)*-\d{2,}\b|\bWF-\d{3}\b/g;
const posix = (p) => p.replace(/\\/g, '/');

// Index of the ')' matching the '(' at `open`, skipping strings, template literals and comments.
function matchParen(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/')
      i = src.indexOf('\n', i) === -1 ? src.length : src.indexOf('\n', i);
    else if (c === '/' && src[i + 1] === '*') i = src.indexOf('*/', i + 2) + 1 || src.length;
    else if (c === '"' || c === "'" || c === '`') {
      for (i++; i < src.length && src[i] !== c; i++) if (src[i] === '\\') i++;
    } else if (c === '(') depth++;
    else if (c === ')' && --depth === 0) return i;
  }
  return src.length;
}
function firstString(s) {
  const m = s.match(/^\s*(['"`])((?:\\.|(?!\1)[\s\S])*)\1/);
  return m ? m[2] : null;
}
const tagsIn = (s) => [
  ...new Set(
    (s.match(/@[\w-]+/g) || []).filter((t) => !/^@(param|returns?|type|ts-check)$/.test(t))
  ),
];

// Blank out // and /* */ comments (same length, newlines kept) so commented-out tests are not counted.
function stripComments(text) {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      for (; j < text.length && text[j] !== c; j++) if (text[j] === '\\') j++;
      out += text.slice(i, j + 1);
      i = j;
    } else if (c === '/' && (text[i + 1] === '/' || text[i + 1] === '*')) {
      let stop;
      if (text[i + 1] === '/') stop = text.indexOf('\n', i) === -1 ? text.length : text.indexOf('\n', i);
      else stop = text.indexOf('*/', i + 2) === -1 ? text.length : text.indexOf('*/', i + 2) + 2;
      out += text.slice(i, stop).replace(/[^\n]/g, ' ');
      i = stop - 1;
    } else out += c;
  }
  return out;
}

function parseSpec(file, root) {
  const src = stripComments(fs.readFileSync(path.resolve(root, file), 'utf8'));
  const lineOf = (i) => src.slice(0, i).split('\n').length;
  const describes = [];
  const dre = /\btest\.describe(?:\.(?:serial|parallel|only|skip|fixme))?\s*\(/g;
  let m;
  while ((m = dre.exec(src))) {
    const open = m.index + m[0].length - 1;
    const close = matchParen(src, open);
    const inner = src.slice(open + 1, close);
    const title = firstString(inner) || '';
    const head = inner.slice(0, Math.max(0, inner.search(/(async\s*)?\(\s*\)\s*=>|function\s*\(/)));
    describes.push({ start: open, end: close, title, tags: tagsIn(title + ' ' + head) });
  }
  const tests = [];
  const tre = /(^|[^.\w$])test(?:\.(only|skip|fixme|fail|slow))?\s*\(/g;
  while ((m = tre.exec(src))) {
    const open = m.index + m[0].length - 1;
    const close = matchParen(src, open);
    const inner = src.slice(open + 1, close);
    const title = firstString(inner);
    if (title == null) continue; // test(fn)-style or not a declaration
    const bodyAt = inner.search(/async\s*\(\s*\{|async\s*\(\s*\)|async\s+function|\(\s*\{\s*page/);
    const head = bodyAt >= 0 ? inner.slice(0, bodyAt) : inner;
    const body = bodyAt >= 0 ? inner.slice(bodyAt) : '';
    const scopes = describes.filter((d) => d.start < open && d.end > close);
    const annot = (body.match(/annotations\.push\(\s*\{[^}]*\}/g) || []).join(' ');
    const tags = [...new Set([...scopes.flatMap((d) => d.tags), ...tagsIn(head)])];
    tests.push({
      file: posix(file),
      line: lineOf(m.index + m[1].length),
      title,
      titlePath: [...scopes.map((d) => d.title), title],
      modifier: m[2] || null,
      tags,
      ids: [...new Set([...(head.match(ID_RE) || []), ...(annot.match(ID_RE) || [])])],
      hasExpect: /\bexpect(\.soft)?\s*\(/.test(body),
      usesWaitForTimeout: /\bwaitForTimeout\s*\(/.test(body),
    });
  }
  return {
    file: posix(file),
    describes: describes.map((d) => d.title),
    tests,
    usesWaitForTimeout: /\bwaitForTimeout\s*\(/.test(src),
  };
}

function listSpecs(root, dir = 'tests/e2e') {
  const out = [];
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.spec\.(c|m)?js$/.test(e.name)) out.push(posix(path.relative(root, p)));
    }
  };
  walk(path.resolve(root, dir));
  return out.sort();
}

// Suites from real tags. results (optional) = { [file::titlePath]: { outcome, duration } } from the ledger.
function buildSuites(parsed, { projects = [], results = null } = {}) {
  const all = parsed.flatMap((p) => p.tests);
  const key = (t) => `${t.file}::${t.titlePath.join(' > ')}`;
  const execOf = (tests) => {
    if (!results)
      return {
        executed: 0,
        passed: 0,
        failed: 0,
        other: 0,
        duration: null,
        note: 'not executed (no run ledger)',
      };
    const rs = tests.map((t) => results[key(t)]).filter(Boolean);
    const passed = rs.filter((r) => r.outcome === 'passed').length;
    const failed = rs.filter((r) => r.outcome === 'failed').length;
    const dur = rs.reduce((s, r) => s + (r.duration || 0), 0);
    return {
      executed: rs.length,
      passed,
      failed,
      other: rs.length - passed - failed,
      duration: rs.length ? dur : null,
      note: rs.length < tests.length ? `${tests.length - rs.length} not executed` : '',
    };
  };
  const browserProjects = projects.filter((p) => !['setup', 'api'].includes(p));
  const suites = [];
  for (const tag of SUITE_TAGS) {
    const tests = all.filter(
      (t) => t.tags.includes(tag) && !['skip', 'fixme'].includes(t.modifier)
    );
    suites.push({
      name: tag.slice(1)[0].toUpperCase() + tag.slice(2),
      kind: 'tag',
      selector: tag,
      tests: tests.length,
      files: [...new Set(tests.map((t) => t.file))],
      command: tests.length ? `npx playwright test --grep ${tag}` : null,
      valid: tests.length > 0,
      problem: tests.length
        ? null
        : `no test carries ${tag} — the command would run 0 tests, so it is not offered`,
      execution: execOf(tests),
    });
  }
  for (const p of parsed) {
    const tests = p.tests.filter((t) => !['skip', 'fixme'].includes(t.modifier));
    if (!tests.length) continue;
    const rel = p.file.replace(/^automation\//, '');
    suites.push({
      name: path.basename(p.file).replace(/\.spec\.(c|m)?js$/, ''),
      kind: 'feature',
      selector: rel,
      tests: tests.length,
      files: [p.file],
      command: `npx playwright test ${rel}`,
      valid: true,
      problem: null,
      execution: execOf(tests),
    });
  }
  return {
    totalTests: all.length,
    untagged: all
      .filter((t) => !t.tags.some((g) => SUITE_TAGS.includes(g)))
      .map((t) => `${t.file}:${t.line} "${t.title}"`),
    skipped: all
      .filter((t) => ['skip', 'fixme'].includes(t.modifier))
      .map((t) => `${t.file}:${t.line} "${t.title}"`),
    browserProjects,
    suites,
  };
}

function renderSuites(s, { verified = null } = {}) {
  const dur = (e) =>
    e.duration == null ? 'not measured' : `${Math.round(e.duration / 1000)}s (measured)`;
  const out = [
    '# Regression Suites',
    '',
    `Generated: ${new Date().toISOString()} · ${s.totalTests} test(s) found by static scan of the spec files.`,
    '',
    `Run every command from \`automation/\`. Without \`--project\`, each test runs once per configured browser project (${s.browserProjects.join(', ') || 'none found'}); add \`--project=chromium\` for a single browser.`,
    '',
    '| Suite | Selector | Tests | Files | Command | Execution | Duration |',
    '|---|---|---|---|---|---|---|',
  ];
  for (const x of s.suites) {
    const e = x.execution;
    const exec = e.executed
      ? `${e.executed} run · ${e.passed} passed · ${e.failed} failed${e.other ? ` · ${e.other} other` : ''}${e.note ? ` · ${e.note}` : ''}`
      : e.note || 'not executed';
    out.push(
      `| ${x.name} | \`${x.selector}\` | ${x.tests} | ${x.files.length} | ${x.command ? '`' + x.command + '`' : '— ' + x.problem} | ${exec} | ${dur(e)} |`
    );
  }
  out.push('');
  if (verified) {
    out.push(
      '## Command verification (`npx playwright test --list --project=chromium`)',
      '',
      '| Suite | Static count | Playwright --list | Match |',
      '|---|---|---|---|'
    );
    for (const v of verified)
      out.push(
        `| ${v.name} | ${v.expected} | ${v.listed == null ? 'unavailable' : v.listed} | ${v.listed == null ? '—' : v.listed === v.expected ? 'yes' : '**NO**'} |`
      );
    out.push('');
  } else out.push('Commands were not verified with `playwright --list` in this run.', '');
  if (s.untagged.length)
    out.push(
      '## Untagged tests (not in any tag suite — add @smoke / @regression / @critical)',
      '',
      ...s.untagged.map((t) => `- ${t}`),
      ''
    );
  if (s.skipped.length)
    out.push(
      '## Skipped / fixme tests (excluded from suites)',
      '',
      ...s.skipped.map((t) => `- ${t}`),
      ''
    );
  return out.join('\n');
}

module.exports = { SUITE_TAGS, parseSpec, listSpecs, buildSuites, renderSuites, matchParen };
