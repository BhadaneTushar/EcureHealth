'use strict';
// Controlled execution model: read a Playwright JSON report, classify every non-passing result, keep an
// attempt ledger per run and decide — with a bounded policy — whether a rerun is allowed. Pure functions
// apart from ledger I/O, so the rules are unit-testable without a browser.
//
// Classifications:
//   APPLICATION_DEFECT       the app contradicted an expected value (confirmed only when the same mismatch
//                            reproduces on an independent attempt — a single observation needs review)
//   AUTOMATION_DEFECT        script error, bad/ambiguous locator, element never resolved
//   ENVIRONMENT_OR_AUTH      host down, 5xx gateway, browser missing, login/401/403, storageState missing
//   TEST_DATA_OR_DEPENDENCY  missing env var / seed data / duplicate record / prerequisite not created
//   FLAKY_OR_INCONCLUSIVE    passed only on a retry without a repair, or the cause could not be established
const fs = require('fs');
const path = require('path');

const C = {
  APPLICATION_DEFECT: 'APPLICATION_DEFECT',
  AUTOMATION_DEFECT: 'AUTOMATION_DEFECT',
  ENVIRONMENT_OR_AUTH: 'ENVIRONMENT_OR_AUTH',
  TEST_DATA_OR_DEPENDENCY: 'TEST_DATA_OR_DEPENDENCY',
  FLAKY_OR_INCONCLUSIVE: 'FLAKY_OR_INCONCLUSIVE',
};
const MAX_ATTEMPTS = 3; // initial run + at most 2 reruns per test, whatever the reason

const RULES = [
  [
    C.ENVIRONMENT_OR_AUTH,
    /net::ERR_|ECONNREFUSED|ECONNRESET|ENOTFOUND|getaddrinfo|\b50[234]\b|Bad Gateway|Service Unavailable|Gateway Time-?out|Executable doesn't exist|browserType\.launch|Target page, context or browser has been closed/i,
  ],
  [
    C.ENVIRONMENT_OR_AUTH,
    /\b40[13]\b|Unauthori[sz]ed|Forbidden|login failed|invalid (credentials|username or password)|session expired|storageState|\.auth[\\/][\w.-]+\.json/i,
  ],
  [
    C.TEST_DATA_OR_DEPENDENCY,
    /(env(ironment)? var(iable)?|TEST_[A-Z_]+|BASE_URL|API_BASE_URL)[^\n]*(is not set|missing|undefined|required)|is not set in \.env|\b409\b|already exists|duplicate (key|record|entry)|no (available )?(options?|slots?|records?) (available|found)|seed data|precondition (data )?(missing|not (met|created))|sharedState\.\w+/i,
  ],
  [
    C.AUTOMATION_DEFECT,
    /SyntaxError|ReferenceError|is not a function|is not defined|Cannot find module|Cannot read propert(y|ies) of (undefined|null)|strict mode violation|resolved to \d+ elements|Unknown engine|Invalid selector|is not a valid selector/i,
  ],
  [
    C.AUTOMATION_DEFECT,
    /element\(s\) not found|waiting for (getBy\w+|locator)\(|locator\.\w+: (Timeout|Test timeout)|element is not (visible|attached|enabled|editable)|intercepts pointer events/i,
  ],
];
// An expect() value mismatch where the element WAS found: Expected/Received both present.
const MISMATCH =
  /expect\([^)]*\)\.(?:not\.)?(toHaveText|toContainText|toHaveValue|toHaveURL|toHaveTitle|toHaveCount|toBe|toEqual|toStrictEqual|toBeTruthy|toBeFalsy|toHaveAttribute|toBeChecked|toBeEnabled|toBeDisabled|toBeGreaterThan\w*|toBeLessThan\w*|toMatch\w*|toContain)\b[\s\S]*?Expected[\s\S]*?Received/i;

function classify(message) {
  const text = String(message || '');
  if (!text.trim()) return C.FLAKY_OR_INCONCLUSIVE;
  for (const [cls, re] of RULES) if (re.test(text)) return cls;
  if (MISMATCH.test(text) && !/Received:?\s*<element\(s\) not found>/i.test(text))
    return C.APPLICATION_DEFECT;
  return C.FLAKY_OR_INCONCLUSIVE;
}

// Stable failure signature: first error line with volatile numbers/ids/paths stripped.
function signature(message) {
  const first =
    String(message || '')
      .split('\n')
      .find((l) => l.trim()) || '';
  return first
    .replace(/\x1b\[[0-9;]*m/g, '')
    .replace(/\b\d+(\.\d+)?(ms|s)?\b/g, 'N')
    .replace(/[0-9a-f]{8,}/gi, 'H')
    .trim()
    .slice(0, 160);
}

// Flatten a Playwright JSON report (reporter=json) into one record per test × project.
function flattenReport(report, rootDir = '') {
  const out = [];
  const visit = (suite, titles) => {
    const t =
      suite.title && !/\.spec\.(c|m)?js$/.test(suite.title) ? [...titles, suite.title] : titles;
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const results = test.results || [];
        const last = results[results.length - 1] || {};
        const errors = results.flatMap((r) =>
          r.errors && r.errors.length ? r.errors : r.error ? [r.error] : []
        );
        const lastErr =
          (last.errors && last.errors[0]) || last.error || errors[errors.length - 1] || null;
        const message = lastErr ? [lastErr.message, lastErr.stack].filter(Boolean).join('\n') : '';
        const file = (
          rootDir
            ? path.posix.join(rootDir, spec.file || suite.file || '')
            : spec.file || suite.file || ''
        ).replace(/\\/g, '/');
        // status: expected | unexpected | flaky | skipped
        const outcome =
          test.status === 'skipped'
            ? 'skipped'
            : test.status === 'expected'
              ? 'passed'
              : test.status === 'flaky'
                ? 'flaky'
                : 'failed';
        out.push({
          key: `${file}::${[...t, spec.title].join(' > ')}`,
          project: test.projectName || '',
          file,
          line: spec.line || null,
          title: spec.title,
          outcome,
          duration: results.reduce((s, r) => s + (r.duration || 0), 0),
          playwrightRetries: Math.max(0, results.length - 1),
          message,
          evidence: results.flatMap((r) =>
            (r.attachments || []).filter((a) => a.path).map((a) => a.path.replace(/\\/g, '/'))
          ),
        });
      }
    }
    for (const s of suite.suites || []) visit(s, t);
  };
  for (const s of (report && report.suites) || []) visit(s, []);
  return out;
}

// ---------- ledger ----------
function ledgerPath(runDir) {
  return path.join(runDir, 'attempts.json');
}
function readLedger(runDir) {
  const f = ledgerPath(runDir);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : { attempts: [] };
}

// Record one attempt. repair = short description of a code/data/env fix applied since the last attempt.
function recordAttempt(runDir, records, { repair = null, redact = (s) => s } = {}) {
  const ledger = readLedger(runDir);
  const attempt = ledger.attempts.length + 1;
  ledger.attempts.push({
    attempt,
    at: new Date().toISOString(),
    repair: repair ? redact(repair) : null,
    results: records.map((r) => {
      const failed = r.outcome === 'failed';
      return {
        key: r.key,
        project: r.project,
        file: r.file,
        line: r.line,
        title: redact(r.title),
        outcome: r.outcome,
        duration: r.duration,
        classification: failed
          ? classify(r.message)
          : r.outcome === 'flaky'
            ? C.FLAKY_OR_INCONCLUSIVE
            : null,
        signature: failed ? redact(signature(r.message)) : null,
        error: failed ? redact(r.message).slice(0, 2000) : null,
        evidence: r.evidence,
      };
    }),
  });
  fs.mkdirSync(runDir, { recursive: true });
  fs.writeFileSync(ledgerPath(runDir), JSON.stringify(ledger, null, 2));
  return ledger;
}

// Verdict + rerun decision for one test from its attempt history (oldest first).
function decide(history) {
  const n = history.length;
  const last = history[n - 1];
  const failedBefore = history
    .slice(0, -1)
    .some((h) => h.outcome !== 'passed' && h.outcome !== 'skipped');
  const lastFailIdx = history.map((h) => h.outcome).lastIndexOf('failed', n - 2);
  const repairedSinceFail =
    lastFailIdx >= 0 && history.slice(lastFailIdx + 1).some((h) => h.repair);
  const base = {
    attempts: n,
    classification: last.classification,
    confirmed: false,
    rerunAllowed: false,
    needs: null,
  };

  if (last.outcome === 'skipped') return { ...base, verdict: 'skipped' };
  if (last.outcome === 'flaky')
    return {
      ...base,
      verdict: 'flaky',
      classification: C.FLAKY_OR_INCONCLUSIVE,
      needs: 'passed only on a Playwright retry — stabilise before trusting it',
    };
  if (last.outcome === 'passed') {
    if (failedBefore && !repairedSinceFail)
      return {
        ...base,
        verdict: 'flaky',
        classification: C.FLAKY_OR_INCONCLUSIVE,
        needs: 'failed earlier and passed on a rerun with no repair — not counted as a pass',
      };
    return { ...base, verdict: 'passed', classification: null };
  }
  const room = n < MAX_ATTEMPTS;
  switch (last.classification) {
    case C.APPLICATION_DEFECT: {
      const same = history.filter(
        (h) => h.classification === C.APPLICATION_DEFECT && h.signature === last.signature
      ).length;
      if (same >= 2)
        return {
          ...base,
          verdict: 'failed',
          confirmed: true,
          needs:
            'confirmed application defect — candidate for /bug-report-agent (filing needs explicit user approval)',
        };
      return {
        ...base,
        verdict: 'failed',
        rerunAllowed: room,
        needs: room
          ? 'single observation — one confirmation rerun allowed (no code change)'
          : 'single observation, attempt cap reached — needs manual review',
      };
    }
    case C.AUTOMATION_DEFECT:
    case C.TEST_DATA_OR_DEPENDENCY:
      return {
        ...base,
        verdict: last.classification === C.TEST_DATA_OR_DEPENDENCY ? 'blocked' : 'failed',
        rerunAllowed: false,
        needs: room
          ? 'repair the script/data first, then rerun with --repair "<what changed>"'
          : 'attempt cap reached — report as not passing',
      };
    case C.ENVIRONMENT_OR_AUTH:
      return {
        ...base,
        verdict: 'blocked',
        rerunAllowed: false,
        needs:
          'STOP — environment/auth failure; rerun only after the user confirms it is fixed (--repair "<env fix>")',
      };
    default:
      return {
        ...base,
        verdict: 'failed',
        classification: C.FLAKY_OR_INCONCLUSIVE,
        rerunAllowed: room && n < 2,
        needs:
          n < 2
            ? 'inconclusive — one confirmation rerun allowed'
            : 'inconclusive after rerun — needs manual review',
      };
  }
}

// Can a new attempt be recorded for these tests? A rerun with a repair note is allowed for repairable
// classes; without one only for single-observation app defects / inconclusive results. Never past the cap.
function rerunPermitted(history, repair) {
  if (!history.length) return { ok: true };
  const d = decide(history);
  if (d.attempts >= MAX_ATTEMPTS)
    return { ok: false, reason: `attempt cap (${MAX_ATTEMPTS}) reached` };
  // Re-observing a pass (same spec file rerun) is harmless and can expose flakiness — only failures are gated.
  if (d.verdict === 'passed') return { ok: true };
  if (d.confirmed) return { ok: false, reason: 'application defect already confirmed' };
  if (d.rerunAllowed) return { ok: true };
  // A recorded repair also reopens flaky / skipped tests (e.g. a stabilised wait, a fixed dependency).
  if (
    repair &&
    ([C.AUTOMATION_DEFECT, C.TEST_DATA_OR_DEPENDENCY, C.ENVIRONMENT_OR_AUTH].includes(d.classification) ||
      ['flaky', 'skipped'].includes(d.verdict))
  )
    return { ok: true };
  return { ok: false, reason: d.needs || 'rerun not permitted' };
}

// Per-test history across the ledger + final verdicts.
function summarize(ledger) {
  const hist = new Map();
  for (const a of ledger.attempts)
    for (const r of a.results) {
      const k = `${r.key}@@${r.project}`;
      if (!hist.has(k)) hist.set(k, []);
      hist.get(k).push({ ...r, repair: a.repair, attempt: a.attempt });
    }
  const tests = [];
  for (const [k, h] of hist) {
    const last = h[h.length - 1];
    tests.push({
      key: last.key,
      project: last.project,
      file: last.file,
      line: last.line,
      title: last.title,
      duration: last.duration,
      evidence: [...new Set(h.flatMap((x) => x.evidence || []))],
      signature: last.signature,
      error: last.error,
      ...decide(h),
      history: h.map((x) => ({
        attempt: x.attempt,
        outcome: x.outcome,
        classification: x.classification,
        repair: x.repair,
      })),
      id: k,
    });
  }
  return tests;
}

module.exports = {
  CLASSIFICATIONS: C,
  MAX_ATTEMPTS,
  classify,
  signature,
  flattenReport,
  readLedger,
  recordAttempt,
  decide,
  rerunPermitted,
  summarize,
};
