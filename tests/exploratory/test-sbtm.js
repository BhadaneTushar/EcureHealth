#!/usr/bin/env node
/**
 * Offline tests for the Explorer session store — run from repo root:
 *   node tests/exploratory/test-sbtm.js
 *
 * Covers the charter rules ([NC]), the [RS] pre-check, the session lifecycle, readiness blockers,
 * live-only notes, evidence-backed coverage, Bug-vs-Issue rules, interruption recovery, time metrics,
 * debrief confidence, rendered documents and the cross-document check. No browser, no network.
 * Exits 1 on any FAIL.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const REPO = path.resolve(__dirname, '../..');
const SCRIPT = path.join(REPO, 'automation/scripts/exploratory/sbtm.js');
const sb = require(SCRIPT);
const OBJ = sb.OBJECTIVE_STATUSES;

let PASS = 0;
let FAIL = 0;
const check = (cond, msg, extra) => {
  if (cond) {
    PASS++;
    console.log(`ok   ${msg}`);
  } else {
    FAIL++;
    console.log(`FAIL ${msg}${extra ? `\n     ${String(extra).slice(0, 400)}` : ''}`);
  }
};
const refused = (fn, re) => {
  try {
    fn();
    return false;
  } catch (e) {
    return e instanceof sb.Refused && (!re || re.test(e.message));
  }
};

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'sbtm-'));
const dirOf = (id) => path.join(TMP, `session-${id}`);
const T0 = Date.parse('2026-10-20T09:00:00Z');
const at = (min) => T0 + min * 60000;

const charter = (over = {}) => ({
  mission: 'Explore client profile editing, with a synthetic client and Provider and Admin accounts, to discover whether name changes reach every portal that shows them',
  environment: 'QA',
  portal: 'Provider Portal',
  module: 'Clients',
  feature: 'Client profile edit',
  tester: 'Explorer',
  durationMin: 60,
  areas: ['Client profile edit', 'Client search'],
  notAreas: [{ area: 'Billing', reason: 'separate charter' }],
  tours: [{ name: 'FedEx Tour', why: 'trace one client name from edit to every display' }],
  risks: [{ risk: 'Stale client name in Admin search', priority: 'High', basis: 'cross-portal shared entity' }],
  objectives: [
    { title: 'Name change visible in Provider views', discover: 'whether the saved name shows after refresh', activity: 'edit and reopen', evidenceNeeded: 'screenshot after refresh' },
    { title: 'Name change visible in Admin search', discover: 'whether Admin search returns the new name', activity: 'search in Admin', evidenceNeeded: 'search result capture' },
  ],
  completionCriteria: ['Both objectives explored or explicitly not reached'],
  safety: ['QA environment only', 'synthetic client Marisol Ventura only'],
  inputs: { used: ['project-context.md'], unavailable: [{ input: 'outputs/test-scenario-agent/', impact: 'risks taken from charter discussion only' }] },
  ...over,
});
const ready = { environment: 'QA', portal: 'Provider Portal', access: 'provider role login ok via session.js', interactive: true };

// ---------- [NC] charter rules ----------
{
  const d = dirOf('dur');
  check(refused(() => sb.init(d, charter({ durationMin: 45 }), at(0)), /60, 90 or 120/), 'init: refuses a 45-minute session');
  check(refused(() => sb.init(d, charter({ mission: 'test the client page' }), at(0)), /Explore <area>/), 'init: refuses a vague mission');
  check(refused(() => sb.init(d, charter({ tours: [{ name: 'Lunch Tour', why: 'x' }] }), at(0)), /unknown tour/), 'init: refuses a tour outside the catalog');
  check(refused(() => sb.init(d, charter({ environment: 'Production' }), at(0)), /client-facing/), 'init: refuses production without recorded confirmation');
  check(refused(() => sb.init(d, charter({ inputs: { used: [] } }), at(0)), /unavailable/), 'init: requires the unavailable-inputs list');
  check(refused(() => sb.init(d, charter({ safety: ['login with password=Winter2026!'] }), at(0)), /credential/), 'init: refuses a credential value in the charter');
  check(!fs.existsSync(d), 'init: nothing written for a refused charter');

  const nc = dirOf('nc-only');
  const s = sb.init(nc, charter(), at(0));
  check(s.status === sb.STATUSES.DRAFT && s.objectives[1].id === 'OBJ-02', 'init: [NC] produces a Draft Charter with objective ids');
  check(fs.existsSync(path.join(nc, 'charter-session-nc-only.md')), 'init: charter document rendered');
  check(!fs.existsSync(path.join(nc, 'session-notes-session-nc-only.md')), 'init: [NC] does not produce session notes');
  check(refused(() => sb.init(nc, charter(), at(1)), /already exists/), 'init: never overwrites an existing session');
  check(/Not approved/.test(sb.summary(sb.load(nc))) || /planning only/.test(sb.summary(sb.load(nc))), 'summary: [NC] reported as planning only');

  // [RS] pre-check
  const v = sb.verify(nc);
  check(!v.ok && v.problems.some((p) => /not approved/.test(p)), 'verify: [RS] refuses an unapproved charter');
  check(refused(() => sb.verify(dirOf('missing')), /no session/), 'verify: [RS] refuses a missing charter and does not create one');
  check(!fs.existsSync(dirOf('missing')), 'verify: no replacement charter created');
  check(refused(() => sb.start(nc, {}, at(1)), /approved/), 'start: refused before approval');
}

// ---------- environment blocker ----------
{
  const d = dirOf('blocked');
  sb.init(d, charter(), at(0));
  sb.approve(d, 'Tushar', at(1));
  check(refused(() => sb.start(d, {}, at(2)), /readiness/), 'start: refused without a readiness record');
  sb.readiness(d, { ...ready, access: 'QA login page returns 503', interactive: false, problems: ['QA returns 503'] }, at(2));
  check(refused(() => sb.start(d, {}, at(3)), /cannot be driven/), 'start: refused when the app cannot be driven');
  sb.block(d, 'QA environment unavailable (503)', at(3));
  const s = sb.load(d);
  check(s.status === sb.STATUSES.BLOCKED && !s.timeline.some((e) => e.kind === 'note'), 'block: blocked before start, no observations fabricated');
  check(/no observations recorded/.test(sb.summary(s)), 'summary: blocked session is not reported as executed');
  check(refused(() => sb.end(d, at(4)), /Blocked session stays Blocked/), 'end: a blocked session cannot be reported completed');
  check(refused(() => sb.note(d, { action: 'clicked save', observed: 'saved' }, at(4)), /active session/), 'note: refused while blocked');
}

// ---------- full session ----------
const FT = dirOf('ft-01');
{
  fs.mkdirSync(path.join(FT, 'evidence'), { recursive: true });
  fs.writeFileSync(path.join(FT, 'evidence', 'n2-provider-after-refresh.png'), 'png');
  sb.init(FT, charter(), at(0));
  sb.approve(FT, 'Tushar', at(0));
  sb.readiness(FT, ready, at(0));
  sb.start(FT, {}, at(0));
  check(refused(() => sb.reviseCharter(FT, charter({ durationMin: 90 })), /locked/), 'charter: locked once approved (duration preserved)');
  const n2 = sb.note(FT, { bucket: 'test', objective: 'OBJ-01', surface: 'Provider Portal / Client profile', action: 'renamed Marisol Ventura to Marisol Ventura-Ruiz and refreshed', observed: 'new name shown on profile after refresh', expected: 'saved name persists', expectedSource: 'AC-014', evidence: ['evidence/n2-provider-after-refresh.png'] }, at(5));
  check(n2.ref === 'N2', 'note: refs are sequential (N1 = start)');
  check(refused(() => sb.note(FT, { action: 'x', evidence: ['evidence/never-taken.png'] }, at(6)), /not found/), 'note: refuses an evidence file that does not exist');
  check(refused(() => sb.note(FT, { action: 'x', onCharter: false }, at(6)), /offCharterReason/), 'note: off-charter needs a reason');
  sb.note(FT, { bucket: 'bug', objective: 'OBJ-02', surface: 'Admin Portal / Client search', action: 'searched new name in Admin', observed: 'Admin search returns old name only', crossPortal: true, scenarioGap: 'no scenario covers Admin search after a Provider-side rename' }, at(20));

  check(refused(() => sb.finding(FT, { type: 'Bug', title: 'Admin search shows stale client name', notes: ['N3'], surface: 'Admin search', expected: 'new name', actual: 'old name', reproduction: 'reproduced', steps: ['rename', 'search'], duplicateCheck: 'none in outputs/bug-report-agent/' }), /expectedSource/), 'finding: Bug without an expected-behavior source is refused');
  check(refused(() => sb.finding(FT, { type: 'Bug', title: 'Admin search shows stale client name', notes: ['N3'], surface: 'Admin search', expected: 'new name', expectedSource: 'AC-015', actual: 'old name', reproduction: 'not-reproduced', steps: ['rename', 'search'], duplicateCheck: 'none' }), /stays an Issue/), 'finding: unreproduced defect must stay an Issue');
  check(refused(() => sb.finding(FT, { type: 'Both', title: 'x', notes: ['N3'] }), /exactly/), 'finding: type must be exactly Bug or Issue');
  const issue = sb.finding(FT, { type: 'Issue', title: 'Admin search shows stale client name', notes: ['N3'], uncertainty: 'sync delay vs defect unknown', nextAction: 'confirm expected sync timing' });
  check(issue.id === 'F-01', 'finding: unclear expectation logged as Issue F-01');
  check(refused(() => sb.finding(FT, { type: 'Issue', title: 'admin search shows stale client name', notes: ['N3'], uncertainty: 'u', nextAction: 'n' }), /already exists/), 'finding: duplicate title refused (resume-safe)');
  check(refused(() => sb.finding(FT, { id: 'F-01', type: 'Bug', surface: 'Admin search', expected: 'new name within 5 s', expectedSource: 'AC-015', actual: 'old name after 10 min', reproduction: 'reproduced', steps: ['rename in Provider', 'search in Admin'], duplicateCheck: 'none in outputs/bug-report-agent/' }), /reclassifyReason/), 'finding: reclassification needs a reason');
  sb.finding(FT, { id: 'F-01', type: 'Bug', surface: 'Admin search', expected: 'new name within 5 s', expectedSource: 'AC-015', actual: 'old name after 10 min', reproduction: 'reproduced', steps: ['rename in Provider', 'search in Admin'], duplicateCheck: 'none in outputs/bug-report-agent/', reclassifyReason: 'AC-015 confirms 5 s sync' });
  const f1 = sb.load(FT).findings;
  check(f1.length === 1 && f1[0].type === 'Bug' && f1[0].history[0].from === 'Issue', 'finding: reclassified in place with history — on exactly one list');

  sb.note(FT, { bucket: 'test', onCharter: false, offCharterReason: 'noticed broken export button', action: 'tried client export', observed: 'export spinner never ends' }, at(30));
  sb.note(FT, { bucket: 'test', objective: 'OBJ-01', action: 'reopened profile from search list', observed: 'name persists' }, at(40));
  check(refused(() => sb.objective(FT, 'OBJ-02', 'explored', {}), /evidence/), 'objective: explored refused without evidence');
  check(refused(() => sb.objective(FT, 'OBJ-02', 'explored', { evidence: ['N2'] }), /recorded against OBJ-02/), 'objective: evidence from another objective does not count');
  sb.objective(FT, 'OBJ-01', 'explored', { evidence: ['N2', 'N5'] });
  sb.pause(FT, 'stand-up', at(45));
  check(refused(() => sb.note(FT, { action: 'x' }, at(50)), /active session/), 'note: refused while paused (no back-filling)');
  sb.resume(FT, {}, at(55));
  sb.note(FT, { objective: 'OBJ-02', action: 'retried Admin search after 10 min', observed: 'still old name' }, at(60));
  sb.end(FT, at(70));
  const s = sb.load(FT);
  check(s.objectives[1].status === OBJ.partial, 'end: in-progress objective with evidence becomes Partially Covered');
  const m = sb.metrics(s);
  check(m.time.activeMin === 60 && m.time.pausedMin === 10 && m.time.untrackedMin === 0, 'metrics: active 60 / paused 10 from recorded timestamps', JSON.stringify(m.time));
  check(m.time.bucketMin.test === 45 && m.time.bucketMin.bug === 10 && m.time.bucketMin.setup === 5, 'metrics: bucket minutes attributed by activity switches', JSON.stringify(m.time.bucketMin));
  const bp = m.time.bucketPct;
  check(bp.test + bp.bug + bp.setup === 100 && bp.test === 75, 'metrics: bucket percentages sum to exactly 100', JSON.stringify(bp));
  check(m.time.charterPct.off === 17 && m.time.charterPct.on === 83, 'metrics: on/off-charter split', JSON.stringify(m.time.charterPct));
  check(m.objectives.explored === 1 && m.objectives.partial === 1 && m.objectives.coveragePct === 50, 'metrics: coverage counts only evidence-backed objectives');
  check(m.findings.bugs === 1 && m.findings.issues === 0 && m.scenarioGaps === 1 && m.crossPortal === 1, 'metrics: finding / gap / cross-portal counts');

  check(refused(() => sb.debrief(FT, { past: ['p'], results: ['r'], obstacles: ['o'], outlook: ['o'], confidence: 'High', confidenceWhy: 'no blockers' }), /High confidence/), 'debrief: High refused with a partially covered objective');
  sb.debrief(FT, { past: ['FedEx tour on client rename'], results: ['F-01 stale Admin search'], obstacles: ['export spinner pulled 10 min off charter'], outlook: ['[NC] Admin search sync timing'], confidence: 'Medium', confidenceWhy: 'OBJ-02 only partially covered' });
  check(sb.load(FT).status === sb.STATUSES.DEBRIEFED, 'debrief: Completed -> Debriefed');
  for (const f of ['charter-session-ft-01.md', 'session-notes-session-ft-01.md', 'debrief-session-ft-01.md']) {
    check(fs.existsSync(path.join(FT, f)), `render: ${f} exists`);
  }
  const notes = fs.readFileSync(path.join(FT, 'session-notes-session-ft-01.md'), 'utf8');
  check(/### F-01 — Admin search shows stale client name \(Bug\)/.test(notes) && !/\(Issue\)\n/.test(notes.split('## Issues')[1].split('## Metrics')[0]), 'render: F-01 listed under Bugs only');
  const deb = fs.readFileSync(path.join(FT, 'debrief-session-ft-01.md'), 'utf8');
  check(/\/bug-report-agent — session ft-01, findings F-01/.test(deb) && /\/test-scenario-agent/.test(deb) && /\[NC\] new charter for: OBJ-02/.test(deb), 'render: debrief recommends manual handoffs');
  const c = sb.check(FT);
  check(c.ok, 'check: three documents agree with session-state.json', c.failures.join('; '));
  fs.writeFileSync(path.join(FT, 'debrief-session-ft-01.md'), deb.replace('| Planned duration | 60 min |', '| Planned duration | 90 min |'));
  const bad = sb.check(FT);
  check(!bad.ok && bad.failures.some((x) => /duration/.test(x)), 'check: detects a hand-edited document that disagrees');
  sb.render(FT);
}

// ---------- interruption recovery ----------
{
  const d = dirOf('crash');
  sb.init(d, charter(), at(0));
  sb.approve(d, 'Tushar', at(0));
  sb.readiness(d, ready, at(0));
  sb.start(d, {}, at(0));
  sb.note(d, { bucket: 'test', objective: 'OBJ-01', action: 'opened profile', observed: 'profile loads' }, at(10));
  sb.resume(d, {}, at(40)); // previous run died while Active
  const s1 = sb.load(d);
  const intr = s1.timeline.find((e) => e.kind === 'interrupted');
  check(intr && intr.ts === new Date(at(10)).toISOString() && s1.timeline.length === 4, 'resume: interruption marked at the last recorded event; earlier notes kept');
  sb.note(d, { action: 'continued', observed: 'ok', objective: 'OBJ-01' }, at(50));
  sb.end(d, at(60));
  const m = sb.metrics(sb.load(d));
  check(m.time.activeMin === 30 && m.time.untrackedMin === 30 && m.time.pausedMin === 0, 'metrics: interrupted gap is untracked, never counted as test time', JSON.stringify(m.time));
  check(sb.load(d).sessionId === 'crash' && sb.load(d).charter.durationMin === 60, 'resume: session id and planned duration preserved');
  check(refused(() => sb.debrief(d, { past: ['p'], results: ['r'], obstacles: ['o'], outlook: ['o'], confidence: 'High', confidenceWhy: 'x' }), /untracked|Explored/), 'debrief: High refused with untracked time');
}

// ---------- percentages ----------
{
  const p = sb.pct({ a: 1, b: 1, c: 1 });
  check(p.a + p.b + p.c === 100, 'pct: thirds still sum to 100');
  check(sb.pct({ a: 0, b: 0 }) === null, 'pct: no recorded time -> unavailable, not 0%');
}

// ---------- CLI ----------
{
  const run = (args) => {
    const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
    return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
  };
  const ok = run(['check', FT]);
  check(ok.code === 0 && /CHECK OK/.test(ok.out), 'cli: check exits 0 on a consistent session', ok.out);
  const v = run(['verify', dirOf('nc-only')]);
  check(v.code === 1 && /not approved/.test(v.out), 'cli: verify exits 1 for an unapproved charter', v.out);
  const r = run(['init', dirOf('cli'), JSON.stringify(charter({ durationMin: 30 }))]);
  check(r.code === 1 && /REFUSED/.test(r.out), 'cli: refused input exits 1 with REFUSED', r.out);
  const u = run([]);
  check(u.code === 2, 'cli: usage error exits 2');
  const sum = run(['summary', FT]);
  check(/SESSION — DEBRIEFED/.test(sum.out) && /Bugs found: 1/.test(sum.out), 'cli: summary reports status and counts', sum.out);
}

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${PASS} passed, ${FAIL} failed`);
process.exit(FAIL ? 1 : 0);
