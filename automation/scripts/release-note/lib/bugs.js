'use strict';
/**
 * bugs.js — the release note's bug figures, computed ONLY from a Jira Bug Tracker snapshot
 * (outputs/jira-bug-tracker-agent/snapshots/bug-snapshot-*.json, schema tracker-snapshot/2). Never
 * from typed-in counts, and never by querying Jira again — Tracker is the single bug-counting system.
 *
 * Tracker's output is authoritative but not trusted blindly: the snapshot's schema, per-bug fields,
 * internal counts, release keys, dashboard link/date and freshness are validated before use.
 *
 * Rules (shared.md › Shared Scales & Metrics): severity (S0–S3) and priority (P1–P4) are separate
 * axes — one table uses exactly one of them, and a Jira priority is never relabelled as a severity.
 * Fixed = Tracker category "completed"; Pending = open + in_progress + ready_for_testing. Any
 * unmapped status, unmapped or substituted priority, incomplete/unreconciled/inconsistent snapshot
 * or unverifiable release scope is an error — nothing is classified silently.
 *
 * Release scope = bugs whose Release Field (default fixVersions) carries the release, plus bugs the
 * user explicitly confirmed (--confirm-keys) that carry NO release value. Project-wide figures are
 * labelled project-wide and are never presented as release figures.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SNAPSHOT_SCHEMA = 'tracker-snapshot/2';
const PRIORITY_MAP = { Highest: 'P1', High: 'P2', Medium: 'P3', Low: 'P4' };
const PRIORITY_LABELS = ['P1', 'P2', 'P3', 'P4'];
const SEVERITY_LABELS = ['S0', 'S1', 'S2', 'S3'];
const SEVERITY_NAMES = { blocker: 'S0', critical: 'S1', major: 'S2', minor: 'S3' };
const PENDING = ['open', 'in_progress', 'ready_for_testing'];
const CATEGORIES = ['completed', ...PENDING, 'unmapped'];
const DEFAULT_MAX_AGE_DAYS = 3;

function severityOf(v) {
  if (v === null || v === undefined || v === '') return null;
  const s = String(v);
  const m = s.match(/\bS([0-3])\b/i);
  if (m) return `S${m[1]}`;
  const name = Object.keys(SEVERITY_NAMES).find((k) => new RegExp(`\\b${k}\\b`, 'i').test(s));
  return name ? SEVERITY_NAMES[name] : null;
}

/** "Lowest=P4, Critical=P1" → { Lowest: 'P4', Critical: 'P1' } (explicit user-stated extras only). */
function parsePriorityMap(s) {
  const out = {};
  if (!s) return out;
  for (const part of String(s).split(/[,;]/)) {
    const m = part.match(/^\s*(.+?)\s*=\s*(P[1-4])\s*$/i);
    if (!m) throw new Error(`invalid --priority-map entry "${part.trim()}" (expected Name=P1..P4)`);
    out[m[1]] = m[2].toUpperCase();
  }
  return out;
}

/** "CARE-7, CARE-9" → ['CARE-7', 'CARE-9'] (keys the user confirmed belong to the release). */
function parseKeys(s) {
  if (!s) return [];
  const keys = String(s)
    .split(/[\s,;]+/)
    .filter(Boolean);
  const bad = keys.filter((k) => !/^[A-Z][A-Z0-9_]*-\d+$/.test(k));
  if (bad.length) throw new Error(`invalid Jira key(s) in --confirm-keys: ${bad.join(', ')}`);
  return [...new Set(keys)];
}

function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}

/**
 * Newest complete + reconciled contract snapshot (optionally for one project). With a release, the
 * newest snapshot built for that release wins; otherwise the newest overall (summarize then reports
 * the release mismatch instead of silently using project-wide data). null when none.
 */
function latestSnapshot(snapDir, projectKey, release = null) {
  if (!fs.existsSync(snapDir)) return null;
  const all = fs
    .readdirSync(snapDir)
    .filter((f) => /^bug-snapshot-.*\.json$/.test(f))
    .map((f) => {
      try {
        return {
          file: path.join(snapDir, f),
          data: JSON.parse(fs.readFileSync(path.join(snapDir, f), 'utf8')),
        };
      } catch {
        return null;
      }
    })
    .filter(
      (h) =>
        h &&
        h.data.schema === SNAPSHOT_SCHEMA &&
        h.data.complete === true &&
        h.data.reconciled === true &&
        (!projectKey || h.data.projectKey === projectKey)
    )
    .sort((a, b) => new Date(b.data.retrievedAt) - new Date(a.data.retrievedAt));
  const forRelease = release
    ? all.find(
        (h) => h.data.release && String(h.data.release.name).toLowerCase() === release.toLowerCase()
      )
    : null;
  const pick = forRelease || all[0];
  return pick ? pick.file : null;
}

/** YYYY-MM-DD of an instant in an IANA zone (the dashboard file is named by retrieval date). */
function dateIn(iso, tz) {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'UTC' }).format(new Date(iso));
  } catch {
    return new Date(iso).toISOString().slice(0, 10);
  }
}

const isArr = Array.isArray;
const isStrOrNull = (v) => v === null || typeof v === 'string';
const isListOrNull = (v) => v === null || isArr(v);

/**
 * Schema + internal consistency of a tracker-snapshot/2. Returns a list of problems (empty = valid).
 * Malformed or inconsistent data is never "repaired" here — Tracker must be rerun.
 */
function checkContract(snap) {
  const e = [];
  for (const k of ['projectKey', 'retrievedAt', 'dashboard'])
    if (typeof snap[k] !== 'string' || !snap[k]) e.push(`snapshot field "${k}" is missing`);
  if (!snap.summary || typeof snap.summary.total !== 'number')
    e.push('snapshot summary is missing');
  if (!isArr(snap.bugs)) return e.concat('snapshot has no per-bug data');
  if (!isArr(snap.priorities)) e.push('snapshot has no priority counts');
  if (!isArr(snap.statuses)) e.push('snapshot has no status counts');
  if (!snap.fields || !snap.fields.retrieved) e.push('snapshot has no field-availability record');
  if (!snap.dataQuality || !isArr(snap.dataQuality.notes))
    e.push('snapshot has no data-quality record');

  const seen = new Set();
  snap.bugs.forEach((b, i) => {
    const at = b && b.key ? b.key : `bugs[${i}]`;
    const bad = [];
    if (!b || typeof b.key !== 'string' || !b.key) bad.push('key');
    else if (seen.has(b.key)) e.push(`duplicate bug ${b.key} in snapshot`);
    else seen.add(b.key);
    if (!b) return e.push(`${at}: not an object`);
    if (typeof b.summary !== 'string') bad.push('summary');
    if (typeof b.status !== 'string') bad.push('status');
    if (!CATEGORIES.includes(b.category)) bad.push('category');
    if (typeof b.priority !== 'string') bad.push('priority');
    if (!isStrOrNull(b.severity)) bad.push('severity');
    if (!isStrOrNull(b.resolution)) bad.push('resolution');
    if (!isStrOrNull(b.created) || (b.created && Number.isNaN(Date.parse(b.created))))
      bad.push('created');
    if (!isStrOrNull(b.resolved) || (b.resolved && Number.isNaN(Date.parse(b.resolved))))
      bad.push('resolved');
    if (!isListOrNull(b.releases)) bad.push('releases');
    if (!isListOrNull(b.labels)) bad.push('labels');
    if (!isListOrNull(b.components)) bad.push('components');
    if (!isListOrNull(b.links)) bad.push('links');
    if (!isArr(b.fallbacks)) bad.push('fallbacks');
    if (bad.length) e.push(`${at}: missing or malformed field(s) ${bad.join(', ')}`);
  });
  if (e.length) return e;

  // Counts must reconcile with the per-bug records they were built from.
  const s = snap.summary;
  const n = (c) => snap.bugs.filter((b) => b.category === c).length;
  if (s.total !== snap.bugs.length)
    e.push(`summary total ${s.total} ≠ ${snap.bugs.length} bug records`);
  for (const c of ['completed', ...PENDING, 'unmapped'])
    if (typeof s[c] === 'number' && s[c] !== n(c))
      e.push(`summary ${c} ${s[c]} ≠ ${n(c)} bug records`);
  const sum = (arr, k) => arr.reduce((t, x) => t + (Number(x[k]) || 0), 0);
  if (sum(snap.priorities, 'total') !== snap.bugs.length)
    e.push('priority counts do not add up to the bug records');
  for (const p of snap.priorities) {
    const got = snap.bugs.filter((b) => b.priority === p.priority).length;
    if (p.total !== got) e.push(`priority ${p.priority}: count ${p.total} ≠ ${got} bug records`);
  }
  if (sum(snap.statuses, 'count') !== snap.bugs.length)
    e.push('status counts do not add up to the bug records');
  if (isArr(snap.remainingKeys)) {
    const pend = snap.bugs.filter((b) => PENDING.includes(b.category)).map((b) => b.key);
    if (
      pend.length !== snap.remainingKeys.length ||
      pend.some((k) => !snap.remainingKeys.includes(k))
    )
      e.push('remainingKeys do not match the unresolved bug records');
  }

  // Release keys must agree with the bugs' own release values.
  const r = snap.release;
  if (r && r.verified) {
    if (!isArr(r.keys)) e.push('verified release has no bug keys');
    else {
      const keys = new Set(r.keys);
      const name = String(r.name).toLowerCase();
      const carries = (b) => (b.releases || []).some((v) => String(v).toLowerCase() === name);
      const missing = r.keys.filter((k) => !seen.has(k));
      if (missing.length) e.push(`release keys not in the bug records: ${missing.join(', ')}`);
      const wrong = snap.bugs.filter((b) => keys.has(b.key) && !carries(b)).map((b) => b.key);
      if (wrong.length)
        e.push(`release keys whose ${r.field} lacks "${r.name}": ${wrong.join(', ')}`);
      const left = snap.bugs.filter((b) => !keys.has(b.key) && carries(b)).map((b) => b.key);
      if (left.length)
        e.push(`bugs carrying "${r.name}" but missing from release keys: ${left.join(', ')}`);
      if (r.totals && r.totals.total !== r.keys.length)
        e.push(`release total ${r.totals.total} ≠ ${r.keys.length} release keys`);
      if (isArr(r.knownIssueKeys)) {
        const pend = snap.bugs
          .filter((b) => keys.has(b.key) && PENDING.includes(b.category))
          .map((b) => b.key);
        if (
          pend.length !== r.knownIssueKeys.length ||
          pend.some((k) => !r.knownIssueKeys.includes(k))
        )
          e.push('release knownIssueKeys do not match the unresolved release bugs');
      }
    }
  }
  return e;
}

/**
 * Summarise a snapshot for the release note.
 * params: { release, projectWide, confirmKeys, scale: auto|priority|severity, priorityMap,
 *           maxAgeDays, acceptStale, projectKey }
 * Returns { errors, warnings, summary } — summary is null when any error exists.
 */
function summarize(
  snap,
  params,
  { now = new Date(), repoRoot = process.cwd(), snapshotFile = null, snapshotText = null } = {}
) {
  const errors = [];
  const warnings = [];
  const p = {
    release: params.release || null,
    projectWide: !!params.projectWide,
    confirmKeys: params.confirmKeys || [],
    scale: params.scale || 'auto',
    priorityMap: params.priorityMap || {},
    maxAgeDays: params.maxAgeDays ?? DEFAULT_MAX_AGE_DAYS,
    acceptStale: !!params.acceptStale,
    projectKey: params.projectKey || null,
  };
  const fail = () => ({ errors, warnings, summary: null });

  if (!snap || typeof snap !== 'object')
    return (errors.push('Tracker snapshot is not a JSON object'), fail());
  if (snap.schema === 'tracker-snapshot/1')
    return (
      errors.push(
        'snapshot uses the old schema tracker-snapshot/1 (no per-bug release detail) — rerun /jira-bug-tracker-agent'
      ),
      fail()
    );
  if (snap.schema !== SNAPSHOT_SCHEMA)
    return (errors.push(`not a Tracker snapshot (schema must be ${SNAPSHOT_SCHEMA})`), fail());
  if (snap.complete !== true)
    errors.push(
      'snapshot is INCOMPLETE (pagination not confirmed) — rerun /jira-bug-tracker-agent'
    );
  if (snap.reconciled !== true)
    errors.push('snapshot counts are NOT reconciled — rerun /jira-bug-tracker-agent');
  if (p.projectKey && snap.projectKey !== p.projectKey)
    errors.push(
      `snapshot is for Jira project ${snap.projectKey}, release note is for ${p.projectKey}`
    );
  errors.push(...checkContract(snap).map((x) => `${x} — rerun /jira-bug-tracker-agent`));
  const dashboard = snap.dashboard || null;
  const dashAbs = dashboard ? path.resolve(repoRoot, dashboard) : null;
  if (!dashAbs || !fs.existsSync(dashAbs))
    errors.push(
      `dashboard ${dashboard || '(none recorded)'} referenced by the snapshot does not exist`
    );
  if (p.release && p.projectWide)
    errors.push('choose either a release (--release) or --project-wide, not both');
  if (!p.release && !p.projectWide)
    errors.push(
      'scope not chosen — pass --release <fix version> for release-specific counts or --project-wide'
    );
  if (p.confirmKeys.length && !p.release)
    errors.push('--confirm-keys adds bugs to a release — it needs --release');
  if (!['auto', 'priority', 'severity'].includes(p.scale))
    errors.push(`unknown scale "${p.scale}"`);
  if (errors.length) return fail();

  // Dashboard ↔ snapshot: same retrieval date; a later same-day run may have replaced the dashboard.
  const m = path.basename(dashAbs).match(/^bug-dashboard-(\d{4}-\d{2}-\d{2})\.md$/);
  const want = dateIn(snap.retrievedAt, snap.timezone);
  if (!m)
    errors.push(`dashboard file name ${path.basename(dashAbs)} is not bug-dashboard-YYYY-MM-DD.md`);
  else if (m[1] !== want)
    errors.push(
      `dashboard date ${m[1]} ≠ snapshot retrieval date ${want} — rerun /jira-bug-tracker-agent`
    );
  if (snapshotFile) {
    const dm = fs.readFileSync(dashAbs, 'utf8').match(/\*\*Structured data:\*\*\s*`([^`]+)`/);
    if (dm && path.basename(dm[1]) !== path.basename(snapshotFile))
      warnings.push(
        `dashboard ${path.basename(dashAbs)} was regenerated by a later Tracker run (it now points to ${path.basename(dm[1])}) — figures come from ${path.basename(snapshotFile)}`
      );
  }

  // Freshness — stale data is never presented as current
  const retrieved = new Date(snap.retrievedAt);
  const ageDays = Math.floor((now - retrieved) / 86400000);
  const stale = !(ageDays <= p.maxAgeDays);
  if (Number.isNaN(retrieved.getTime())) errors.push('snapshot has no valid retrievedAt');
  else if (stale && !p.acceptStale)
    errors.push(
      `snapshot data is ${ageDays} day(s) old (limit ${p.maxAgeDays}) — rerun /jira-bug-tracker-agent, or pass --accept-stale only if the user explicitly accepts dated figures`
    );
  else if (stale)
    warnings.push(
      `stale data accepted by the user: retrieved ${snap.retrievedAt} (${ageDays} day(s) old)`
    );
  if (errors.length) return fail();

  // Scope
  const byKey = Object.fromEntries(snap.bugs.map((b) => [b.key, b]));
  let inScope = snap.bugs;
  let scope = { type: 'project', release: null, field: null, confirmedKeys: [] };
  const assoc = {};
  if (p.release) {
    const r = snap.release;
    const fieldRetrieved = r && isArr(r.unassociatedKeys);
    if (!r || String(r.name).toLowerCase() !== p.release.toLowerCase())
      errors.push(
        `snapshot was built ${r ? `for release "${r.name}"` : 'project-wide'}, not for "${p.release}" — rerun Tracker with that release`
      );
    else if (!r.verified && !(p.confirmKeys.length && fieldRetrieved))
      errors.push(
        `release "${p.release}" could not be verified by Tracker (${r.reason}) — fix the ${r.field} values in Jira, confirm specific bugs with the user (--confirm-keys), or use --project-wide and label the figures project-wide`
      );
    else if (r.verified && !isArr(r.keys))
      errors.push(
        'snapshot predates per-release bug keys — rerun /jira-bug-tracker-agent with --release'
      );
    else {
      const keys = new Set(r.verified ? r.keys : []);
      keys.forEach((k) => (assoc[k] = 'release-field'));
      for (const k of p.confirmKeys) {
        const b = byKey[k];
        if (!b) errors.push(`--confirm-keys: ${k} is not a ${snap.projectKey} bug in the snapshot`);
        else if (keys.has(k))
          warnings.push(`--confirm-keys: ${k} already carries ${r.field} "${r.name}"`);
        else if (!isArr(b.releases))
          errors.push(`--confirm-keys: ${r.field} was not retrieved for ${k} — rerun Tracker`);
        else if (b.releases.length)
          errors.push(
            `--confirm-keys: ${k} carries ${r.field} "${b.releases.join(', ')}" — inconsistent with "${r.name}"; correct it in Jira and rerun Tracker`
          );
        else assoc[k] = 'user-confirmed';
      }
      inScope = snap.bugs.filter((b) => assoc[b.key]);
      if (
        r.verified &&
        inScope.filter((b) => assoc[b.key] === 'release-field').length !== r.keys.length
      )
        errors.push('release bug keys do not match the snapshot bug list');
      const confirmed = Object.keys(assoc).filter((k) => assoc[k] === 'user-confirmed');
      scope = { type: 'release', release: r.name, field: r.field, confirmedKeys: confirmed };
      // Data limitations the user must see: unknown association is never counted silently.
      const unknown = (r.unassociatedKeys || []).filter((k) => !assoc[k]);
      if (unknown.length) {
        const open = unknown.filter((k) => PENDING.includes(byKey[k].category)).length;
        warnings.push(
          `${unknown.length} project bug(s) (${open} unresolved) have no ${r.field} — NOT counted for "${r.name}". Ask the user whether any belong to this release; add only confirmed ones with --confirm-keys`
        );
      }
      const multi = (r.multiReleaseKeys || []).filter((k) => assoc[k]);
      if (multi.length)
        warnings.push(
          `${multi.length} release bug(s) also carry another ${r.field} value: ${multi.join(', ')}`
        );
    }
  } else snap.bugs.forEach((b) => (assoc[b.key] = 'project-wide'));
  for (const n of snap.dataQuality.notes) warnings.push(`Tracker data-quality: ${n}`);
  if (errors.length) return fail();

  // Unmapped statuses / priorities are never classified silently
  const unmappedStatus = inScope.filter((b) => !['completed', ...PENDING].includes(b.category));
  if (unmappedStatus.length)
    errors.push(
      `${unmappedStatus.length} bug(s) have a status with no Bug Status Mapping (${[...new Set(unmappedStatus.map((b) => b.status))].join(', ')}) — map it in project-context.md and rerun Tracker`
    );
  const pmap = { ...PRIORITY_MAP, ...p.priorityMap };
  const unknownPriority = [...new Set(inScope.map((b) => b.priority).filter((x) => !pmap[x]))];
  const noPriority = inScope.filter((b) => b.fallbacks.includes('priority')).map((b) => b.key);
  const sevs = inScope.map((b) => severityOf(b.severity));
  const sevKnown = sevs.filter(Boolean).length;
  let scale = p.scale;
  if (scale === 'auto')
    scale = inScope.length && sevKnown === inScope.length ? 'severity' : 'priority';
  if (scale === 'severity' && sevKnown !== inScope.length)
    errors.push(
      `severity requested but only ${sevKnown} of ${inScope.length} bug(s) carry an S0–S3 severity`
    );
  if (scale === 'priority' && noPriority.length)
    errors.push(
      `${noPriority.length} bug(s) have no Jira priority (${noPriority.join(', ')}) — Tracker only displays them as Medium; set the priority in Jira and rerun Tracker`
    );
  if (scale === 'priority' && unknownPriority.length)
    errors.push(
      `Jira priority value(s) with no P1–P4 mapping: ${unknownPriority.join(', ')} — confirm a mapping with the user (--priority-map "Name=P4")`
    );
  if (scale === 'priority' && sevKnown && sevKnown < inScope.length)
    warnings.push(
      `severity present on only ${sevKnown} of ${inScope.length} bug(s) — reported by priority`
    );
  if (errors.length) return fail();

  const labelOf = (b, i) => (scale === 'severity' ? sevs[i] : pmap[b.priority]);
  const labels = scale === 'severity' ? SEVERITY_LABELS : PRIORITY_LABELS;
  const rows = labels.map((label) => ({ label, total: 0, fixed: 0, pending: 0 }));
  const pendingBreakdown = { open: 0, in_progress: 0, ready_for_testing: 0 };
  const pendingBugs = [];
  const fixedBugs = [];
  inScope.forEach((b, i) => {
    const row = rows.find((r) => r.label === labelOf(b, i));
    row.total++;
    const rec = { key: b.key, summary: b.summary, label: row.label, status: b.status };
    if (b.category === 'completed') {
      row.fixed++;
      fixedBugs.push({
        ...rec,
        resolution: b.resolution,
        resolved: b.resolved,
        association: assoc[b.key],
      });
    } else {
      row.pending++;
      pendingBreakdown[b.category]++;
      pendingBugs.push({ ...rec, association: assoc[b.key] });
    }
  });
  const totals = rows.reduce(
    (t, r) => ({
      total: t.total + r.total,
      fixed: t.fixed + r.fixed,
      pending: t.pending + r.pending,
    }),
    { total: 0, fixed: 0, pending: 0 }
  );
  if (
    totals.total !== inScope.length ||
    totals.fixed + totals.pending !== totals.total ||
    fixedBugs.length !== totals.fixed ||
    pendingBugs.length !== totals.pending
  )
    return (errors.push('bug totals do not reconcile with the snapshot'), fail());
  const fromField = inScope.filter((b) => assoc[b.key] === 'release-field').length;
  if (
    scope.type === 'release' &&
    snap.release.verified &&
    snap.release.totals &&
    snap.release.totals.total !== fromField
  )
    return (errors.push('release bug total differs from Tracker release totals'), fail());
  if (scope.type === 'project' && snap.summary.total !== totals.total)
    return (errors.push('project bug total differs from Tracker summary total'), fail());

  return {
    errors,
    warnings,
    summary: {
      source: {
        snapshot: snapshotFile
          ? path.relative(repoRoot, snapshotFile).split(path.sep).join('/')
          : null,
        sha256: snapshotText ? sha256(snapshotText) : null,
        schema: snap.schema,
        dashboard,
        projectKey: snap.projectKey,
        retrievedAt: snap.retrievedAt,
        timezone: snap.timezone || 'UTC',
      },
      params: {
        release: p.release,
        projectWide: p.projectWide,
        confirmKeys: p.confirmKeys,
        scale: p.scale,
        priorityMap: p.priorityMap,
        maxAgeDays: p.maxAgeDays,
        acceptStale: p.acceptStale,
      },
      computedAt: now.toISOString(),
      scope,
      scale,
      rows,
      totals,
      pendingBreakdown,
      pendingBugs,
      fixedBugs,
      projectTotals: {
        total: snap.summary.total,
        completed: snap.summary.completed,
        remaining: snap.summary.remaining,
      },
      freshness: { ageDays, stale, accepted: stale && p.acceptStale },
      notes: warnings.slice(),
    },
  };
}

/** Re-derive spec.bugs from its recorded snapshot; returns a list of problems (empty = authentic). */
function recheck(specBugs, { repoRoot = process.cwd(), projectKey = null } = {}) {
  if (!specBugs || !specBugs.source || !specBugs.source.snapshot)
    return ['bug summary was not produced by `release-note.js bugs` from a Tracker snapshot'];
  const file = path.resolve(repoRoot, specBugs.source.snapshot);
  if (!fs.existsSync(file))
    return [`Tracker snapshot ${specBugs.source.snapshot} no longer exists`];
  const text = fs.readFileSync(file, 'utf8');
  if (sha256(text) !== specBugs.source.sha256)
    return ['Tracker snapshot changed since the bug summary was confirmed'];
  let snap;
  try {
    snap = JSON.parse(text);
  } catch (e) {
    return [`Tracker snapshot is not valid JSON: ${e.message}`];
  }
  const { errors, summary } = summarize(
    snap,
    { ...specBugs.params, projectKey },
    { now: new Date(specBugs.computedAt), repoRoot, snapshotFile: file, snapshotText: text }
  );
  if (errors.length) return errors;
  const strip = (s) => JSON.stringify({ ...s, notes: undefined });
  return strip(summary) === strip(specBugs)
    ? []
    : ['bug figures differ from the Tracker snapshot (edited by hand?)'];
}

module.exports = {
  SNAPSHOT_SCHEMA,
  PRIORITY_MAP,
  DEFAULT_MAX_AGE_DAYS,
  severityOf,
  parsePriorityMap,
  parseKeys,
  latestSnapshot,
  checkContract,
  summarize,
  recheck,
  sha256,
};
