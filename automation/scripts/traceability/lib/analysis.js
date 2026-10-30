'use strict';
/**
 * analysis.js — [IA] impact analysis and [UR] change log, both computed on validated RTM models.
 * Impact follows confirmed (valid) links only; anything reachable through an unverified or
 * external reference is reported separately as "needs review", never as a confirmed dependency.
 */
const { TYPE_LABEL, byId, uniq, day } = require('./model');

function impactAnalysis(model, changedId, now = new Date().toISOString()) {
  const rec = new Map(model.records.map((n) => [n.id, n]));
  const changed = rec.get(changedId);
  if (!changed) {
    const citedBy = model.records
      .filter((n) => (n.refStates || []).some((r) => r.id === changedId))
      .map((n) => n.id);
    return {
      error: `ID ${changedId} is not in the RTM inventory${citedBy.length ? ` (cited, but unresolved, by ${citedBy.join(', ')})` : ''}`,
    };
  }
  const valid = model.edges.filter((e) => e.state === 'valid');
  const down = (id) => valid.filter((e) => e.parent === id).map((e) => e.child);
  const up = (id) => valid.filter((e) => e.child === id).map((e) => e.parent);

  // Downstream traversal with the path that justifies each affected record.
  const paths = new Map([[changedId, changedId]]);
  const queue = [changedId];
  while (queue.length) {
    const id = queue.shift();
    for (const c of down(id)) {
      if (paths.has(c)) continue;
      paths.set(c, `${paths.get(id)} → ${c}`);
      if (rec.get(c).type !== 'defect') queue.push(c);
    }
  }
  // Upstream: which root records (and portals) sit above the change.
  const ancestors = new Set();
  const uq = [changedId];
  while (uq.length)
    for (const p of up(uq.shift())) if (!ancestors.has(p)) ancestors.add(p) && uq.push(p);
  const upstream = [...ancestors].filter((id) => rec.get(id).type === model.rootType).sort(byId);
  if (changed.type === model.rootType) upstream.unshift(changedId);

  const affected = [...paths.keys()].filter((id) => id !== changedId).map((id) => rec.get(id));
  const items = [];
  const lastResult = (n) =>
    n.exec
      ? `${n.exec.status}${n.exec.date ? ` (${day(n.exec.date)})` : ''}${n.exec.stale ? ' stale' : ''}${n.exec.noResult ? ' — no result' : ''}`
      : n.defect
        ? `${n.defect.status}${n.defect.stale ? ' stale' : ''}`
        : '';
  for (const n of affected.sort((a, b) => byId(a.id, b.id))) {
    let recommendation;
    if (n.type === 'testcase')
      recommendation =
        n.exec.status === 'Pass'
          ? `Re-run — last passed before ${changedId} changed; result no longer proves the changed behaviour`
          : `Re-run and reassess — last result ${n.exec.status}`;
    else if (n.type === 'scenario')
      recommendation =
        'Review the scenario against the change; update it if the expected behaviour changed';
    else if (n.type === 'defect')
      recommendation = ['Resolved', 'Closed'].includes(n.defect.status)
        ? 'Re-verify the fix still holds (regression risk)'
        : `Reassess whether the change affects this ${n.defect.status} defect`;
    else recommendation = `Review ${TYPE_LABEL[n.type]} wording against the change`;
    items.push({
      id: n.id,
      type: n.type,
      dependency: 'Confirmed',
      path: paths.get(n.id),
      lastResult: lastResult(n),
      recommendation,
    });
  }

  // Potential impacts: links that exist on paper but are not validated.
  const scope = new Set(paths.keys());
  const potential = new Map();
  model.edges
    .filter((e) => e.state === 'unverified' && scope.has(e.parent))
    .forEach((e) =>
      potential.set(e.child, `${e.parent} → ${e.child} (unverified link — conflicting duplicate)`)
    );
  model.records.forEach((n) =>
    (n.refStates || []).forEach((r) => {
      if (r.id === changedId && r.state === 'documented-unvalidated')
        potential.set(n.id, `${n.id} documents ${changedId} outside the analysed scope`);
      if (scope.has(n.id) && r.rel === 'child' && ['broken', 'unverifiable'].includes(r.state))
        potential.set(
          r.id,
          `${n.id} lists ${r.id} as downstream, but ${r.id} is ${r.state === 'broken' ? 'not in the inventory' : 'in a missing source'}`
        );
    })
  );
  model.candidates
    .filter((c) => c.id === changedId || c.possible === changedId || c.possibleParent === changedId)
    .forEach((c) =>
      potential.set(
        c.id === changedId ? c.possible || c.possibleParent : c.id,
        `Unlinked candidate: ${c.reason || 'looks related'} (no explicit reference)`
      )
    );
  [...potential]
    .filter(([id]) => !scope.has(id))
    .forEach(([id, why]) => {
      const n = rec.get(id);
      items.push({
        id,
        type: n ? n.type : 'unknown',
        dependency: 'Needs review',
        path: why,
        lastResult: n ? lastResult(n) : '',
        recommendation:
          'Confirm whether this record depends on the change before re-testing; fix the reference if it does',
      });
    });

  const limitations = [];
  model.findings.integrity
    .filter((f) => scope.has(f.recordId) && /broken|unverifiable|invalid|conflicting/.test(f.kind))
    .forEach((f) => limitations.push(`${f.id}: ${f.evidence}`));
  const downTypes = model.chainEff.slice(model.chainEff.indexOf(changed.type) + 1);
  model.sources
    .filter(
      (s) => !['found', 'empty'].includes(s.status) && s.types.some((t) => downTypes.includes(t))
    )
    .forEach((s) =>
      limitations.push(
        `Source ${s.path} is ${s.status} — downstream ${s.types.map((t) => TYPE_LABEL[t] || t).join('/')} links may be incomplete`
      )
    );
  if (!affected.length)
    limitations.push(
      `${changedId} has no confirmed downstream links — either the change is net-new (nothing to re-test yet) or this was already a gap/orphan before the change`
    );

  const confirmed = items.filter((i) => i.dependency === 'Confirmed');
  const stamp = now.replace(/[-:T]/g, '').slice(0, 12);
  return {
    id: `IA-${changedId}-${stamp}`,
    at: now,
    changedId,
    changedType: changed.type,
    changedTitle: changed.title,
    changedSource: changed.sources.join(', '),
    upstream: uniq(upstream),
    portals: uniq(
      [changedId, ...upstream, ...affected.map((n) => n.id)].flatMap((id) => rec.get(id).portals)
    ).sort(),
    items,
    limitations,
    summary: {
      confirmedTestcases: confirmed.filter((i) => i.type === 'testcase').length,
      confirmedScenarios: confirmed.filter((i) => i.type === 'scenario').length,
      defects: confirmed.filter((i) => i.type === 'defect').length,
      potential: items.length - confirmed.length,
    },
  };
}

/** [UR] change log between the previous and the rebuilt model. */
function changeLog(prev, next) {
  const entries = [];
  const add = (change, item, previous, current, note = '') =>
    entries.push({
      change,
      item,
      previous: previous == null ? '' : String(previous),
      current: current == null ? '' : String(current),
      note,
    });
  const P = new Map(prev.records.map((n) => [n.id, n]));
  const N = new Map(next.records.map((n) => [n.id, n]));
  const nextSrc = new Map(next.sources.map((s) => [s.path, s]));
  const prevSrc = new Map(prev.sources.map((s) => [s.path, s]));

  for (const [p, s] of nextSrc) {
    const o = prevSrc.get(p);
    if (!o) add('Source added', p, '', s.status);
    else if (o.status !== s.status)
      add(
        ['found', 'empty'].includes(s.status) ? 'Source now available' : 'Source now unavailable',
        p,
        o.status,
        s.status
      );
  }
  for (const [p, o] of prevSrc)
    if (!nextSrc.has(p)) add('Source no longer listed', p, o.status, '', 'Not part of this build');

  for (const [id, n] of N)
    if (!P.has(id)) add('Record added', id, '', `${TYPE_LABEL[n.type]}: ${n.title}`);
  for (const [id, o] of P) {
    if (N.has(id)) continue;
    const srcGone = o.sources.every(
      (s) => !nextSrc.has(s) || !['found', 'empty'].includes(nextSrc.get(s).status)
    );
    add(
      srcGone ? 'Record not verifiable' : 'Record removed',
      id,
      `${TYPE_LABEL[o.type]}: ${o.title}`,
      '',
      srcGone
        ? 'Its source is unavailable in this build — relationship NOT treated as obsolete'
        : 'Source was read and no longer contains this ID'
    );
  }
  for (const [id, n] of N) {
    const o = P.get(id);
    if (!o) continue;
    if (o.title !== n.title) add('Title changed', id, o.title, n.title);
    if (o.risk !== n.risk) add('Risk changed', id, o.risk, n.risk);
    if (o.exec && n.exec && (o.exec.status !== n.exec.status || o.exec.date !== n.exec.date))
      add(
        'Execution status changed',
        id,
        `${o.exec.status} ${day(o.exec.date)}`.trim(),
        `${n.exec.status} ${day(n.exec.date)}`.trim()
      );
    if (o.defect && n.defect && o.defect.status !== n.defect.status)
      add('Defect status changed', id, o.defect.status, n.defect.status);
  }

  const key = (e) => `${e.parent} → ${e.child}`;
  const pe = new Map(prev.edges.map((e) => [key(e), e]));
  const ne = new Map(next.edges.map((e) => [key(e), e]));
  for (const [k, e] of ne) if (!pe.has(k)) add('Link added', k, '', e.state);
  for (const [k, e] of pe) if (!ne.has(k)) add('Link removed', k, e.state, '');
  for (const [k, e] of ne)
    if (pe.has(k) && pe.get(k).state !== e.state)
      add('Link state changed', k, pe.get(k).state, e.state);

  const pr = new Map(prev.rows.map((r) => [r.rootId, r]));
  next.rows.forEach((r) => {
    const o = pr.get(r.rootId);
    if (o && o.coverage !== r.coverage)
      add('Coverage changed', r.rootId, o.coverage, r.coverage, r.reason);
  });
  const po = new Set(prev.findings.orphans.map((o) => o.id));
  const no = new Set(next.findings.orphans.map((o) => o.id));
  next.findings.orphans
    .filter((o) => !po.has(o.id))
    .forEach((o) => add('New orphan', o.recordId, '', o.category));
  prev.findings.orphans
    .filter((o) => !no.has(o.id))
    .forEach((o) =>
      add('Orphan resolved', o.recordId, o.category, N.has(o.recordId) ? 'linked' : 'record gone')
    );

  const pm = new Map(prev.metrics.map((m) => [m.key, m]));
  next.metrics.forEach(
    (m) =>
      pm.has(m.key) &&
      String(pm.get(m.key).value) !== String(m.value) &&
      add('Metric changed', m.label, pm.get(m.key).value, m.value)
  );
  return { previousBuiltAt: prev.builtAt, entries };
}

// Machine-readable regression scope from an impact analysis — consumed by the Scenario Runner
// (`sheet.js read <sheet> <tab> <out> --scope <file>`). Only CONFIRMED scenarios are in scope;
// "Needs review" items stay out until the user confirms them.
function regressionScope(ia, rtmModel) {
  const ids = (dep, type) =>
    [
      ...new Set(ia.items.filter((i) => i.dependency === dep && i.type === type).map((i) => i.id)),
    ].sort();
  return {
    kind: 'regression-scope',
    version: 1,
    impactId: ia.id,
    changedId: ia.changedId,
    changedType: ia.changedType,
    at: ia.at,
    rtmModel,
    scenarios: ids('Confirmed', 'scenario'),
    testcases: ids('Confirmed', 'testcase'),
    // any type — a cited ID missing from the inventory is 'unknown' and still needs the user's review
    needsReview: [
      ...new Set(ia.items.filter((i) => i.dependency === 'Needs review').map((i) => i.id)),
    ].sort(),
    limitations: ia.limitations,
  };
}

module.exports = { impactAnalysis, changeLog, regressionScope };
