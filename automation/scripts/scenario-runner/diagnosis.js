// Diagnostic model for the Scenario Runner: failure categories, retry policy, verdict aggregation and the
// mapping onto the sheet's Status dropdown. Pure functions only (no browser, no network) so they are
// unit-testable; kit.js drives the browser and feeds attempts in here.
//
// Two layers per scenario:
//   status    — the sheet dropdown value: Pass / Fail / Unable to Execute / Invalid (unchanged contract)
//   diagnosis — why: one of CATEGORIES below (null for a clean Pass)

const STATUSES = ['Pass', 'Fail', 'Unable to Execute', 'Invalid'];

const CATEGORIES = {
  APPLICATION_FAILURE: 'APPLICATION_FAILURE', // confirmed: the app contradicts the scenario
  PAGE_NOT_READY: 'PAGE_NOT_READY', // screen/component never reached its ready state in time
  NAVIGATION_FAILURE: 'NAVIGATION_FAILURE', // goto aborted/timed out, wrong route, unexpected HTTP error
  SESSION_OR_AUTH_FAILURE: 'SESSION_OR_AUTH_FAILURE', // login failed or session expired mid-run
  ENVIRONMENT_FAILURE: 'ENVIRONMENT_FAILURE', // host unreachable, 502/503/504, dependency down
  TEST_DATA_FAILURE: 'TEST_DATA_FAILURE', // prerequisite data / OTP / account not available
  LOCATOR_OR_AUTOMATION_FAILURE: 'LOCATOR_OR_AUTOMATION_FAILURE', // element absent/hidden/ambiguous, probe error
  ASSERTION_FAILURE: 'ASSERTION_FAILURE', // one attempt observed a mismatch (raw; finalize() confirms it)
  FLAKY_PASSED_ON_RETRY: 'FLAKY_PASSED_ON_RETRY', // an attempt failed, a controlled retry passed
  PARTIAL_EXECUTION: 'PARTIAL_EXECUTION', // nothing failed but a required point stayed untested
  SCENARIO_INVALID: 'SCENARIO_INVALID', // set only by a reviewed verdict: the feature does not exist
  UNRESOLVED: 'UNRESOLVED', // cause could not be established
};
const C = CATEGORIES;

// Transient-looking categories that a controlled retry may clear. ASSERTION_FAILURE is deliberately absent:
// a mismatch that held for the whole wait window stays visible instead of being retried away.
const RETRYABLE = new Set([
  C.PAGE_NOT_READY,
  C.NAVIGATION_FAILURE,
  C.SESSION_OR_AUTH_FAILURE,
  C.ENVIRONMENT_FAILURE,
  C.LOCATOR_OR_AUTOMATION_FAILURE,
  C.APPLICATION_FAILURE, // only the "app error screen" case reaches an attempt; one retry confirms it
]);
// Categories where a human must look at the evidence before the verdict is trusted (could be a bad
// locator, a missing feature or a real defect).
const NEEDS_REVIEW = new Set([C.LOCATOR_OR_AUTOMATION_FAILURE, C.UNRESOLVED]);
const MAX_RETRIES = 1; // hard cap: one controlled retry per scenario (stricter than the governance cap of 2)

class KitError extends Error {
  constructor(category, reason, detail = {}) {
    super(reason);
    this.name = 'KitError';
    this.category = CATEGORIES[category] ? category : C.UNRESOLVED;
    this.detail = detail;
  }
}

const firstLine = (s) =>
  String(s || '')
    .split('\n')[0]
    .slice(0, 300);

// Map a thrown error onto a category without guessing beyond what the message says.
function classifyError(e) {
  if (!e) return { category: C.UNRESOLVED, reason: 'unknown error' };
  if (e.category && CATEGORIES[e.category])
    return { category: e.category, reason: firstLine(e.message) };
  const msg = String(e.message || e);
  if (
    /net::ERR_(NAME_NOT_RESOLVED|CONNECTION_REFUSED|INTERNET_DISCONNECTED|ADDRESS_UNREACHABLE|NAME_RESOLUTION_FAILED)/.test(
      msg
    )
  )
    return { category: C.ENVIRONMENT_FAILURE, reason: firstLine(msg) };
  if (/net::ERR_|navigation .*(interrupted|aborted)|frame was detached/i.test(msg))
    return { category: C.NAVIGATION_FAILURE, reason: firstLine(msg) };
  if (
    /waiting for (navigation|url|load state|event "load")|page\.goto: Timeout|waitForURL/i.test(msg)
  )
    return { category: C.NAVIGATION_FAILURE, reason: firstLine(msg) };
  if (e.name === 'TimeoutError' || /Timeout \d+ms exceeded/.test(msg))
    return { category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: firstLine(msg) };
  if (/(Target|page|context|browser).*(closed|crashed)/i.test(msg))
    return { category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: firstLine(msg) };
  if (/strict mode violation/i.test(msg))
    return { category: C.LOCATOR_OR_AUTOMATION_FAILURE, reason: firstLine(msg) };
  return { category: C.UNRESOLVED, reason: firstLine(msg) };
}

// A verification-point result. status: passed | failed | error | untested.
function point(status, fields = {}) {
  return { status, ...fields };
}

// Accept what a custom check returns: a point() object, { pass, expected, actual }, or true.
function normalizePoint(r) {
  if (r && ['passed', 'failed', 'error', 'untested'].includes(r.status)) {
    if (r.status === 'failed' && !r.category) return { ...r, category: C.ASSERTION_FAILURE };
    return r;
  }
  if (r === true) return point('passed');
  if (r && typeof r.pass === 'boolean')
    return r.pass
      ? point('passed', { expected: r.expected, actual: r.actual })
      : point('failed', { category: C.ASSERTION_FAILURE, expected: r.expected, actual: r.actual });
  return point('error', { category: C.UNRESOLVED, actual: 'check returned no verdict' });
}

// Category of one attempt (null = every required point passed).
function attemptCategory(a) {
  if (a.setup && a.setup.ok === false) return a.setup.category || C.UNRESOLVED;
  const pts = a.points || [];
  const err = pts.find((p) => p.status === 'error');
  if (err) return err.category || C.UNRESOLVED;
  if (pts.some((p) => p.status === 'failed')) return C.ASSERTION_FAILURE;
  if (pts.some((p) => p.status === 'untested' && p.required !== false)) return C.PARTIAL_EXECUTION;
  // Nothing required was verified (no points, or only optional ones): never a Pass.
  if (!pts.some((p) => p.status === 'passed' && p.required !== false)) return C.PARTIAL_EXECUTION;
  return null;
}

// The documented workflow reached the scenario state on this attempt: setup succeeded and every
// required point was actually evaluated (passed, or a genuine mismatch) — no blocker, no untested.
function workflowVerified(a) {
  if (!a.setup || a.setup.ok === false) return false;
  const req = (a.points || []).filter((p) => p.required !== false);
  return (
    req.length > 0 &&
    req.every(
      (p) => p.status === 'passed' || (p.status === 'failed' && p.category === C.ASSERTION_FAILURE)
    )
  );
}

function retryDecision(a, { attemptsLeft, sideEffects, canRelogin }) {
  const cat = a.category;
  if (!cat) return { retry: false, reason: 'passed' };
  if (sideEffects || a.sideEffectRan)
    return { retry: false, reason: 'not retried: scenario performs side effects' };
  if (!RETRYABLE.has(cat)) return { retry: false, reason: `not retried: ${cat} is not transient` };
  if (cat === C.SESSION_OR_AUTH_FAILURE && !canRelogin)
    return { retry: false, reason: 'not retried: no relogin function supplied' };
  if (attemptsLeft <= 0) return { retry: false, reason: 'retry limit reached' };
  return { retry: true, reason: `retrying after ${cat}` };
}

const failingPoint = (a) =>
  (a.points || []).find((p) => p.status === 'failed' || p.status === 'error') || null;

// Collapse all attempts of a scenario into the final result (status + diagnosis + evidence trail).
function finalize(meta, attempts) {
  const last = attempts[attempts.length - 1];
  const fp = failingPoint(last);
  const untested = (last.points || [])
    .filter((p) => p.status === 'untested')
    .map(
      (p) => `${p.name}${p.required === false ? ' (optional)' : ''} — ${p.reason || 'not tested'}`
    );
  const r = {
    schemaVersion: 2,
    row: meta.row,
    id: meta.id,
    description: meta.title || meta.description || '',
    role: meta.role || '',
    status: null,
    diagnosis: null,
    confirmation: null,
    flaky: false,
    needsReview: false,
    needsOtp: !!last.needsOtp,
    comment: '',
    untested,
    points: last.points || [],
    attempts,
    evidence: [...new Set(attempts.flatMap((a) => a.evidence || []))],
    documentedSteps: meta.steps || [],
    steps: (last.observedSteps || []).map((s) => s.step),
    expected: fp ? (fp.expected ?? '') : '',
    actual: fp ? (fp.actual ?? '') : '',
    verifiedWorkflow: workflowVerified(last),
    complete: true,
    startedAt: attempts[0].startedAt,
    endedAt: last.endedAt,
  };
  const cat = last.category;
  const asserted = attempts.filter((a) => a.category === C.ASSERTION_FAILURE).length;
  if (!cat) {
    r.status = 'Pass';
    if (attempts.length > 1) {
      r.diagnosis = C.FLAKY_PASSED_ON_RETRY;
      r.flaky = true;
      r.initialFailure = { category: attempts[0].category, reason: attemptReason(attempts[0]) };
    }
  } else if (cat === C.ASSERTION_FAILURE) {
    r.status = 'Fail';
    r.diagnosis = C.APPLICATION_FAILURE;
    r.confirmation = asserted > 1 ? 'reproduced-on-retry' : 'held-for-full-wait';
  } else if (cat === C.APPLICATION_FAILURE) {
    // App error screen seen during setup/readiness: a defect only when it reproduced.
    r.status = 'Fail';
    r.diagnosis = C.APPLICATION_FAILURE;
    const seen = attempts.filter((a) => a.category === C.APPLICATION_FAILURE).length;
    r.confirmation = seen > 1 ? 'reproduced-on-retry' : 'single-observation';
    r.needsReview = seen < 2;
  } else {
    r.status = 'Unable to Execute';
    r.diagnosis = cat;
    r.needsReview = NEEDS_REVIEW.has(cat);
  }
  r.comment = buildComment(r, last);
  return r;
}

function attemptReason(a) {
  if (a.setup && a.setup.ok === false) return `setup: ${a.setup.reason || a.setup.category}`;
  const fp = failingPoint(a);
  if (fp) return `${fp.name}: ${fp.actual || fp.reason || fp.status}`;
  return a.category || 'passed';
}

// Sheet comment: 2–5 lines for Fail, one line for Unable to Execute / Invalid, none for Pass.
function buildComment(r, last) {
  if (r.status === 'Pass') return '';
  const ev = r.evidence.length ? `Evidence: ${r.evidence[0]}` : '';
  if (r.status === 'Fail') {
    const fp = failingPoint(last);
    return [
      `${fp ? fp.name : 'Verification'} failed (${r.confirmation}).`,
      `Expected: ${r.expected || '(see scenario)'}`,
      `Actual: ${r.actual || attemptReason(last)}`,
      r.role ? `Role: ${r.role}` : '',
      ev,
    ]
      .filter(Boolean)
      .join('\n');
  }
  if (r.diagnosis === C.PARTIAL_EXECUTION) {
    const done = r.points.filter((p) => p.status === 'passed').length;
    return r.untested.length
      ? `Partial (${done}/${r.points.length} points verified, none failed). Untested: ${r.untested.join('; ')}`
      : 'Partial: no required verification point was evaluated';
  }
  return `Blocked (${r.diagnosis}): ${attemptReason(last)}`;
}

module.exports = {
  STATUSES,
  CATEGORIES,
  RETRYABLE,
  NEEDS_REVIEW,
  MAX_RETRIES,
  KitError,
  classifyError,
  point,
  normalizePoint,
  attemptCategory,
  workflowVerified,
  retryDecision,
  finalize,
  buildComment,
};
