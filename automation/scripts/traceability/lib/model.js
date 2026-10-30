'use strict';
/**
 * model.js — builds Weaver's single validated RTM data model from the inventory Weaver extracted.
 * Markdown, workbook, impact analysis and the [UR] change log are all rendered from this model,
 * so no output recalculates a metric on its own. Links come ONLY from explicit refs in the
 * inventory — never from titles, numbering or topic similarity.
 */

const TYPES = ['requirement', 'story', 'ac', 'scenario', 'testcase', 'defect'];
const TYPE_LABEL = {
  requirement: 'Requirement',
  story: 'User Story',
  ac: 'Acceptance Criterion',
  scenario: 'Scenario',
  testcase: 'Test Case',
  defect: 'Defect',
};
const DEFAULT_CHAIN = ['requirement', 'story', 'scenario', 'testcase'];
// Reference set from _sdet/knowledge/traceability-agent.md — the inventory overrides it with the
// project's actual conventions (project-context.md), it is never imposed over real IDs.
const DEFAULT_CONVENTIONS = {
  requirement: ['^(REQ|FR)-[A-Z0-9]+-\\d{3,}$', '^NFR-[A-Z0-9]+-\\d{3,}$'],
  story: ['^(EPIC-[A-Z0-9]+-)?US-\\d{3,}$'],
  ac: ['^AC-[A-Z0-9-]+\\.\\d+$'],
  scenario: ['^TS-[A-Z0-9]+-\\d{3,}$', '^SC-[A-Z0-9]+-\\d{3,}$'], // TS- current, SC- legacy
  testcase: ['^TC-[A-Z0-9]+-\\d{3,}$'],
  defect: ['^BUG-[A-Z0-9]+-\\d{3,}$'],
};
const SOURCE_STATUSES = ['found', 'empty', 'missing', 'unreadable', 'unusable'];
const USABLE = ['found', 'empty']; // 'empty' = source present with zero records — absence is verifiable

const EXEC_STATUSES = ['Pass', 'Fail', 'Blocked', 'In Progress', 'Not Run', 'Unknown'];
const EXEC_MAP = {
  pass: 'Pass',
  passed: 'Pass',
  fail: 'Fail',
  failed: 'Fail',
  blocked: 'Blocked',
  'in progress': 'In Progress',
  'in-progress': 'In Progress',
  running: 'In Progress',
  'not run': 'Not Run',
  'not executed': 'Not Run',
  'not started': 'Not Run',
  untested: 'Not Run',
};
const DEFECT_STATUSES = [
  'Open',
  'In Progress',
  'Resolved',
  'Reopened',
  'Closed',
  'Other',
  'Unknown',
];
const DEFECT_MAP = {
  open: 'Open',
  new: 'Open',
  'to do': 'Open',
  'in progress': 'In Progress',
  'in development': 'In Progress',
  'in review': 'In Progress',
  resolved: 'Resolved',
  fixed: 'Resolved',
  'ready for qa': 'Resolved',
  'ready for testing': 'Resolved',
  reopened: 'Reopened',
  closed: 'Closed',
};
const RISKS = ['Critical', 'High', 'Medium', 'Low'];
const NEEDS_PRIORITY = 'Needs prioritization';
const COVERAGE = ['Covered', 'Partial', 'Gap', 'Unverified'];
const ORPHAN_CATEGORY = {
  orphan: 'Orphan — no parent reference',
  'broken-reference': 'Broken reference — cited parent does not exist',
  'parent-source-missing': 'Unverifiable — parent source missing',
  'documented-unvalidated':
    'Documented parent — cannot be validated (outside analysed scope or conflicting ID)',
};

const lc = (s) =>
  String(s == null ? '' : s)
    .trim()
    .toLowerCase();
const arr = (v) => (v == null || v === '' ? [] : Array.isArray(v) ? v : [v]);
const uniq = (a) => [...new Set(a)];
const byId = (a, b) => String(a).localeCompare(String(b), 'en', { numeric: true });
const day = (d) => (d ? String(d).slice(0, 10) : '');

function normalizeStatus(raw, map, overrides, fallback) {
  const key = lc(raw);
  if (overrides && Object.prototype.hasOwnProperty.call(overrides, key)) return overrides[key];
  return map[key] || fallback;
}

/** Structural validation — a malformed inventory halts the build instead of being half-used. */
function validateInventory(inv) {
  const errors = [];
  if (!inv || typeof inv !== 'object') return ['inventory is not a JSON object'];
  if (!Array.isArray(inv.records)) errors.push('records must be an array');
  if (!Array.isArray(inv.sources)) errors.push('sources must be an array');
  const chain = inv.chain || DEFAULT_CHAIN;
  if (!Array.isArray(chain) || chain.length < 2 || chain[chain.length - 1] !== 'testcase')
    errors.push('chain must be an array of record types ending in "testcase"');
  else
    chain.forEach((t) => {
      if (!TYPES.includes(t) || t === 'defect' || t === 'ac')
        errors.push(`chain contains unsupported type "${t}"`);
    });
  (inv.sources || []).forEach((s, i) => {
    if (!s || !s.path) errors.push(`sources[${i}] has no path`);
    if (!SOURCE_STATUSES.includes(s && s.status))
      errors.push(`sources[${i}] status must be one of ${SOURCE_STATUSES.join('|')}`);
    arr(s && (s.types || s.type)).forEach((t) => {
      if (!TYPES.includes(t) && t !== 'execution' && t !== 'rtm')
        errors.push(`sources[${i}] has unknown type "${t}"`);
    });
  });
  (inv.records || []).forEach((r, i) => {
    if (!r || !String(r.id || '').trim()) errors.push(`records[${i}] has no id`);
    if (!TYPES.includes(r && r.type))
      errors.push(`records[${i}] (${r && r.id}) has unknown type "${r && r.type}"`);
    if (!r || !r.source) errors.push(`records[${i}] (${r && r.id}) has no source file`);
    arr(r && r.refs).forEach((ref, j) => {
      if (!ref || !String(ref.id || '').trim())
        errors.push(`records[${i}] (${r && r.id}) refs[${j}] has no id`);
      if (ref && ref.rel && !['parent', 'child'].includes(ref.rel))
        errors.push(`records[${i}] (${r && r.id}) refs[${j}] rel must be parent|child`);
    });
  });
  (inv.executions || []).forEach((e, i) => {
    if (!e || !e.target) errors.push(`executions[${i}] has no target`);
    if (!e || !e.source) errors.push(`executions[${i}] has no source`);
  });
  return errors;
}

function buildModel(inv, opts = {}) {
  const now = opts.now || new Date().toISOString();
  const chain = inv.chain || DEFAULT_CHAIN;
  const conventions = { ...DEFAULT_CONVENTIONS, ...(inv.conventions || {}) };
  const conventionRx = Object.fromEntries(
    Object.entries(conventions).map(([t, list]) => [t, arr(list).map((p) => new RegExp(p))])
  );
  const allowedSkips = arr(inv.allowedSkips);
  const execOverrides = Object.fromEntries(
    Object.entries(inv.statusMap || {}).map(([k, v]) => [lc(k), v])
  );
  const defectOverrides = Object.fromEntries(
    Object.entries(inv.defectStatusMap || {}).map(([k, v]) => [lc(k), v])
  );
  const riskMap = Object.fromEntries(Object.entries(inv.riskMap || {}).map(([k, v]) => [lc(k), v]));
  const staleBefore = inv.staleBefore ? day(inv.staleBefore) : '';

  const findings = { gaps: [], orphans: [], integrity: [], execution: [], advisory: [] };
  const addIntegrity = (f) => findings.integrity.push(f);

  // ---- sources -------------------------------------------------------------------------------
  const sources = inv.sources.map((s) => ({
    path: s.path,
    types: arr(s.types || s.type),
    status: s.status,
    records: 0,
    asOf: s.asOf || '',
    note: s.note || '',
  }));
  const sourceByPath = Object.fromEntries(sources.map((s) => [s.path, s]));
  const usableTypes = new Set();
  sources.forEach((s) => USABLE.includes(s.status) && s.types.forEach((t) => usableTypes.add(t)));
  const usable = (t) => usableTypes.has(t);

  // ---- records: merge consistent duplicates, keep conflicting ones visible -------------------
  const groups = new Map();
  inv.records.forEach((r) => {
    const id = String(r.id).trim();
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push({ ...r, id });
  });
  const nodes = new Map();
  for (const [id, variants] of groups) {
    variants.forEach((v) => {
      if (sourceByPath[v.source]) sourceByPath[v.source].records++;
    });
    const types = uniq(variants.map((v) => v.type));
    const titles = uniq(variants.map((v) => lc(v.title).replace(/\s+/g, ' ')));
    const conflict = variants.length > 1 && (types.length > 1 || titles.length > 1);
    const first = variants[0];
    const node = {
      id,
      type: types.length === 1 ? types[0] : first.type,
      title: first.title || '',
      sources: uniq(variants.map((v) => v.source)),
      locators: uniq(variants.map((v) => v.locator).filter(Boolean)),
      portals: uniq(variants.flatMap((v) => arr(v.portal || v.portals))),
      module: first.module || '',
      milestone: first.milestone || inv.milestone || '',
      risk: first.risk || '',
      category: uniq(variants.flatMap((v) => arr(v.category))),
      idKind: first.idKind === 'source-key' ? 'source-key' : 'native',
      status: first.status || '',
      statusDate: first.statusDate || '',
      refs: variants.flatMap((v) =>
        arr(v.refs).map((ref) => ({
          id: String(ref.id).trim(),
          rel: ref.rel || 'parent',
          field: ref.field || '',
          scope: ref.scope === 'external' ? 'external' : 'in',
          source: v.source,
        }))
      ),
      conflict,
      flags: [],
    };
    if (variants.length > 1) {
      node.flags.push(conflict ? 'conflicting duplicate' : 'duplicate');
      addIntegrity({
        id: `DUP-${id}`,
        kind: conflict ? 'conflicting-duplicate' : 'duplicate',
        recordId: id,
        type: node.type,
        title: node.title,
        source: node.sources.join(', '),
        evidence: conflict
          ? `${variants.length} records share this ID with different ${types.length > 1 ? `types (${types.join(', ')})` : 'titles'}: ${variants.map((v) => `"${v.title}" @ ${v.source}`).join(' | ')}`
          : `${variants.length} identical records (same type and title) across ${node.sources.length} source location(s); merged`,
        impact: conflict
          ? 'Links through this ID are not counted as confirmed until the conflict is resolved'
          : 'None on coverage; duplicated maintenance',
        action: conflict
          ? 'Confirm which record is authoritative and renumber the other in its source'
          : 'Optional: keep one authoritative copy',
      });
    }
    nodes.set(id, node);
  }

  // ---- convention and type checks ------------------------------------------------------------
  const matchesType = (id) =>
    Object.keys(conventionRx).filter((t) => conventionRx[t].some((rx) => rx.test(id)));
  for (const n of nodes.values()) {
    if (n.idKind === 'source-key') {
      n.flags.push('no native ID (source key)');
      continue;
    }
    const matched = matchesType(n.id);
    if (matched.includes(n.type)) continue;
    if (matched.length) {
      n.flags.push('type mismatch');
      addIntegrity({
        id: `TYP-${n.id}`,
        kind: 'type-mismatch',
        recordId: n.id,
        type: n.type,
        title: n.title,
        source: n.sources.join(', '),
        evidence: `Recorded as ${TYPE_LABEL[n.type]} but the ID matches the ${matched.map((t) => TYPE_LABEL[t] || t).join('/')} convention`,
        impact: 'Links to/from this record may be attached at the wrong level',
        action: 'Confirm the record type in its source and correct the ID or the type',
      });
    } else {
      n.flags.push('convention violation');
      addIntegrity({
        id: `CNV-${n.id}`,
        kind: 'convention-violation',
        recordId: n.id,
        type: n.type,
        title: n.title,
        source: n.sources.join(', '),
        evidence: `"${n.id}" does not match any ${TYPE_LABEL[n.type]} pattern: ${arr(conventions[n.type]).join(' | ') || '(none configured)'}`,
        impact:
          'Kept in the RTM; a malformed ID is often the first sign of a broken link elsewhere',
        action: "Correct the ID in its source, or add the project's real pattern to conventions",
      });
    }
  }

  // ---- references → edges ----------------------------------------------------------------------
  const parentTypesOf = (childType) => {
    if (childType === 'ac') return ['story'];
    if (childType === 'defect') return ['testcase', 'scenario', 'story', 'requirement', 'ac'];
    const i = chain.indexOf(childType);
    const out = i > 0 ? [chain[i - 1]] : [];
    allowedSkips.forEach((s) => s.to === childType && chain.includes(s.from) && out.push(s.from));
    return uniq(out);
  };
  const guessType = (id) => matchesType(id).filter((t) => TYPES.includes(t));
  const edges = new Map();
  const refIssues = [];
  for (const n of nodes.values()) {
    n.refStates = [];
    for (const ref of n.refs) {
      const asParent = ref.rel === 'parent';
      const parentId = asParent ? ref.id : n.id;
      const childId = asParent ? n.id : ref.id;
      const target = nodes.get(ref.id);
      let state;
      if (ref.id === n.id) state = 'invalid-type';
      else if (ref.scope === 'external') state = 'documented-unvalidated';
      else if (!target) {
        // Expected type of the missing ID: from its own ID pattern, else from the hierarchy.
        const expected = asParent ? parentTypesOf(n.type) : [];
        const guessed = guessType(ref.id);
        const candidates = guessed.length ? guessed : expected;
        state = candidates.length && candidates.some(usable) ? 'broken' : 'unverifiable';
      } else {
        const parentType = asParent ? target.type : n.type;
        const childType = asParent ? n.type : target.type;
        if (!parentTypesOf(childType).includes(parentType)) state = 'invalid-type';
        else if (n.conflict || target.conflict) state = 'unverified';
        else state = 'valid';
      }
      const rs = { ...ref, parentId, childId, state };
      n.refStates.push(rs);
      if (state === 'valid' || state === 'unverified') {
        const key = `${parentId}>${childId}`;
        const e = edges.get(key) || { parent: parentId, child: childId, state, evidence: [] };
        if (state === 'valid') e.state = e.state === 'unverified' ? 'unverified' : 'valid';
        else e.state = 'unverified';
        e.evidence.push(`${n.id}.${ref.field || (asParent ? 'parent' : 'child')} @ ${ref.source}`);
        edges.set(key, e);
      } else refIssues.push({ from: n, ref: rs });
    }
  }
  const REF_FINDING = {
    broken: [
      'BRK',
      'broken-reference',
      'Cited ID does not exist in the discovered inventory although its source was read',
      'Fix the cited ID in the source, or restore the missing record',
    ],
    unverifiable: [
      'UNV',
      'unverifiable-reference',
      'Cited ID cannot be checked — the source for that record type is missing or unusable',
      'Provide the missing source (or confirm it does not exist), then run [UR]',
    ],
    'invalid-type': [
      'INV',
      'invalid-type-reference',
      'Cited record exists but is not a valid parent/child type for this record',
      'Correct the reference to point at the right level of the chain',
    ],
    'documented-unvalidated': [
      'EXT',
      'external-reference',
      'Reference is documented but points outside the analysed scope (e.g. another milestone or a Jira key)',
      'Validate manually or include that scope in the next build',
    ],
  };
  refIssues.forEach(({ from, ref }) => {
    const [prefix, kind, evidence, action] = REF_FINDING[ref.state];
    addIntegrity({
      id: `${prefix}-${from.id}-${ref.id}`,
      kind,
      recordId: from.id,
      type: from.type,
      title: from.title,
      source: ref.source,
      target: ref.id,
      evidence: `${from.id} cites ${ref.id} as ${ref.rel} (${ref.field || 'reference'}): ${evidence}`,
      impact:
        ref.rel === 'parent'
          ? `${from.id} cannot be traced back through ${ref.id}`
          : `${ref.id} is not counted as a downstream link of ${from.id}`,
      action,
    });
  });
  const edgeList = [...edges.values()].sort((a, b) => byId(a.parent + a.child, b.parent + b.child));
  const childrenOf = (id, states = ['valid']) =>
    edgeList.filter((e) => e.parent === id && states.includes(e.state));
  const parentsOf = (id, states = ['valid']) =>
    edgeList.filter((e) => e.child === id && states.includes(e.state));

  // ---- executions and statuses -----------------------------------------------------------------
  const isStale = (d) => !!(staleBefore && d && day(d) < staleBefore);
  const executions = arr(inv.executions).map((e) => {
    const date = e.date || (sourceByPath[e.source] || {}).asOf || '';
    const raw = e.status == null ? '' : String(e.status);
    return {
      target: String(e.target).trim(),
      raw,
      status: normalizeStatus(raw, EXEC_MAP, execOverrides, 'Unknown'),
      date,
      source: e.source,
      stale: isStale(date),
    };
  });
  executions.forEach((e) => {
    if (sourceByPath[e.source]) sourceByPath[e.source].records++;
  });
  function latestExec(id) {
    const list = executions
      .filter((e) => e.target === id)
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    if (!list.length) return { status: 'Unknown', raw: '', date: '', source: '', noResult: true };
    const top = list[0];
    const tied = list.filter((e) => (e.date || '') === (top.date || ''));
    if (uniq(tied.map((e) => e.status)).length > 1)
      return {
        status: 'Unknown',
        raw: tied.map((e) => `${e.raw}@${e.source}`).join(' vs '),
        date: top.date,
        source: tied.map((e) => e.source).join(', '),
        conflict: true,
      };
    return { ...top, runs: list.length };
  }
  executions.forEach((e) => {
    if (!nodes.has(e.target))
      addIntegrity({
        id: `EXR-${e.target}-${e.source}`,
        kind: 'execution-target-missing',
        recordId: e.target,
        type: 'execution',
        title: '',
        source: e.source,
        evidence: `Execution result "${e.raw}" targets ${e.target}, which is not in the inventory`,
        impact: 'Result is not attached to any traced record',
        action: 'Correct the execution target ID or add the missing record',
      });
  });

  for (const n of nodes.values()) {
    if (n.type === 'testcase' || n.type === 'scenario') n.exec = latestExec(n.id);
    if (n.type === 'defect') {
      const date = n.statusDate || ((n.sources[0] && sourceByPath[n.sources[0]]) || {}).asOf || '';
      n.defect = {
        raw: n.status,
        status: n.status
          ? normalizeStatus(n.status, DEFECT_MAP, defectOverrides, 'Other')
          : 'Unknown',
        date,
        stale: isStale(date),
      };
    }
    const r = lc(n.risk);
    n.priority = RISKS.find((x) => lc(x) === r) || riskMap[r] || (n.risk ? NEEDS_PRIORITY : '');
  }

  // ---- forward traceability --------------------------------------------------------------------
  const counts = Object.fromEntries(TYPES.map((t) => [t, 0]));
  nodes.forEach((n) => counts[n.type]++);
  const rootType = chain.find((t) => counts[t] > 0) || chain[0];
  const rootIdx = chain.indexOf(rootType);
  const chainEff = chain.slice(rootIdx);
  const downstream = chainEff.slice(1);
  const nextTypesFrom = (type) => {
    const i = chain.indexOf(type);
    const out = i >= 0 && i + 1 < chain.length ? [chain[i + 1]] : [];
    allowedSkips.forEach((s) => s.from === type && chain.includes(s.to) && out.push(s.to));
    return uniq(out);
  };

  const defectsOn = (ids) =>
    uniq(
      edgeList
        .filter(
          (e) => e.state === 'valid' && ids.has(e.parent) && nodes.get(e.child).type === 'defect'
        )
        .map((e) => e.child)
    ).sort(byId);
  const execSummary = (ids) => {
    const c = {};
    let stale = 0;
    ids.forEach((id) => {
      const e = nodes.get(id).exec;
      c[e.status] = (c[e.status] || 0) + 1;
      if (e.stale) stale++;
    });
    const s = EXEC_STATUSES.filter((x) => c[x])
      .map((x) => `${c[x]} ${x}`)
      .join(' / ');
    return s && stale ? `${s} (${stale} stale)` : s;
  };

  const rows = [];
  for (const root of [...nodes.values()]
    .filter((n) => n.type === rootType)
    .sort((a, b) => byId(a.id, b.id))) {
    const reached = Object.fromEntries(downstream.map((t) => [t, new Set()]));
    const seen = new Set([root.id]);
    const queue = [root.id];
    let deepest = rootIdx;
    let deepestNode = [root.id];
    const blockers = [];
    while (queue.length) {
      const id = queue.shift();
      const node = nodes.get(id);
      const lvl = chain.indexOf(node.type);
      childrenOf(id, ['unverified']).forEach((e) =>
        blockers.push(`${e.parent}→${e.child} (conflicting duplicate)`)
      );
      node.refStates
        .filter((r) => r.rel === 'child' && r.state === 'unverifiable')
        .forEach((r) => blockers.push(`${id}→${r.id} (target source missing)`));
      for (const e of childrenOf(id)) {
        const child = nodes.get(e.child);
        if (!downstream.includes(child.type) || chain.indexOf(child.type) <= lvl) continue;
        reached[child.type].add(child.id);
        const cl = chain.indexOf(child.type);
        if (cl > deepest) {
          deepest = cl;
          deepestNode = [child.id];
        } else if (cl === deepest) deepestNode.push(child.id);
        if (!seen.has(child.id)) {
          seen.add(child.id);
          queue.push(child.id);
        }
      }
    }
    const tcs = [...(reached.testcase || [])].sort(byId);
    const acs = uniq(
      [root.id, ...(reached.story || [])].flatMap((id) =>
        childrenOf(id)
          .filter((e) => nodes.get(e.child).type === 'ac')
          .map((e) => e.child)
      )
    ).sort(byId);
    const chainIds = new Set([root.id, ...downstream.flatMap((t) => [...reached[t]]), ...acs]);
    let coverage;
    let reason;
    let nextNeeded = [];
    if (root.conflict) {
      coverage = 'Unverified';
      reason = `${root.id} is a conflicting duplicate ID — chain cannot be attributed reliably`;
    } else if (tcs.length) {
      coverage = 'Covered';
      reason = `Unbroken explicit chain reaches ${tcs.length} test case(s)`;
    } else {
      const atType = chain[deepest];
      nextNeeded = nextTypesFrom(atType);
      const missingSrc = nextNeeded.filter((t) => !usable(t));
      const at = deepest === rootIdx ? root.id : deepestNode.sort(byId).join(', ');
      if (missingSrc.length || blockers.length) {
        coverage = 'Unverified';
        reason = missingSrc.length
          ? `Chain stops at ${TYPE_LABEL[atType]} (${at}); ${missingSrc.map((t) => TYPE_LABEL[t]).join('/')} source missing or unusable, so the next link cannot be confirmed`
          : `Chain stops at ${TYPE_LABEL[atType]} (${at}); unresolved links: ${uniq(blockers).join('; ')}`;
      } else if (deepest === rootIdx) {
        coverage = 'Gap';
        reason = `No ${nextNeeded.map((t) => TYPE_LABEL[t]).join('/')} cites ${root.id}`;
      } else {
        coverage = 'Partial';
        reason = `Chain breaks after ${TYPE_LABEL[atType]} (${at}): no ${nextNeeded.map((t) => TYPE_LABEL[t]).join('/')} linked`;
      }
    }
    const brokenLinks = uniq(
      [...chainIds].flatMap((id) =>
        nodes
          .get(id)
          .refStates.filter((r) => ['broken', 'invalid-type'].includes(r.state))
          .map((r) => `${id}→${r.id} (${r.state})`)
      )
    );
    const scs = [...(reached.scenario || [])].sort(byId);
    rows.push({
      rootId: root.id,
      title: root.title,
      portals: root.portals,
      module: root.module,
      risk: root.risk,
      priority: root.priority || NEEDS_PRIORITY,
      linked: Object.fromEntries(downstream.map((t) => [t, [...reached[t]].sort(byId)])),
      acs,
      exec: execSummary(tcs),
      scenarioExec: execSummary(scs.filter((id) => !nodes.get(id).exec.noResult)),
      defects: defectsOn(chainIds),
      coverage,
      reason,
      nextNeeded,
      brokenLinks,
      source: root.sources.join(', '),
    });
  }

  // ---- coverage-gap findings -------------------------------------------------------------------
  const AGENT_FOR = {
    requirement: 'requirements-agent / srs-agent',
    story: 'user-stories-agent',
    scenario: 'test-scenario-agent',
    testcase: 'test-case-agent',
  };
  rows
    .filter((r) => r.coverage !== 'Covered')
    .forEach((r) => {
      const next = r.nextNeeded.map((t) => TYPE_LABEL[t]).join('/');
      const nextAgents = uniq(r.nextNeeded.map((t) => AGENT_FOR[t]).filter(Boolean)).join(' or ');
      let impact;
      let action;
      if (r.coverage === 'Unverified') {
        impact = 'Coverage cannot be confirmed or denied from the available sources';
        action = r.reason.includes('conflicting')
          ? 'Resolve the conflicting/duplicate ID(s), then run [UR]'
          : `Provide the missing ${next || 'upstream'} source (or confirm it does not exist), then run [UR]`;
      } else if (r.coverage === 'Gap') {
        impact = `${TYPE_LABEL[rootType]} has no demonstrable test`;
        action = `Create ${next} citing ${r.rootId}${nextAgents ? ` (${nextAgents})` : ''}`;
      } else {
        impact = `${TYPE_LABEL[rootType]} is not proven tested — chain is incomplete`;
        action = `Add ${next} for the last linked record(s)${nextAgents ? ` (${nextAgents})` : ''}`;
      }
      if (r.brokenLinks.length) action += `; fix broken reference(s): ${r.brokenLinks.join(', ')}`;
      findings.gaps.push({
        id: `GAP-${r.rootId}`,
        recordId: r.rootId,
        type: rootType,
        title: r.title,
        source: r.source,
        coverage: r.coverage,
        priority: r.priority,
        evidence: r.reason,
        impact,
        action,
      });
    });
  const prioRank = (p) => (RISKS.includes(p) ? RISKS.indexOf(p) : RISKS.length);
  findings.gaps.sort(
    (a, b) =>
      prioRank(a.priority) - prioRank(b.priority) ||
      COVERAGE.indexOf(a.coverage) - COVERAGE.indexOf(b.coverage) ||
      byId(a.recordId, b.recordId)
  );

  // ---- backward traceability & orphans -----------------------------------------------------------
  const backwardTypes = [...downstream, 'ac', 'defect'];
  for (const n of [...nodes.values()].sort((a, b) => byId(a.id, b.id))) {
    if (!backwardTypes.includes(n.type)) continue;
    const parentTypes = parentTypesOf(n.type).filter(
      (t) => n.type === 'defect' || chainEff.includes(t)
    );
    if (!parentTypes.length) continue;
    const valid = parentsOf(n.id).filter((e) => parentTypes.includes(nodes.get(e.parent).type));
    n.parents = valid.map((e) => e.parent).sort(byId);
    if (valid.length) continue;
    const up = n.refStates.filter((r) => r.rel === 'parent');
    const has = (s) => up.filter((r) => r.state === s);
    let category;
    if (has('broken').length || has('invalid-type').length) category = 'broken-reference';
    else if (has('unverifiable').length) category = 'parent-source-missing';
    // 'unverified' = parent documented but either side is a conflicting duplicate ID.
    else if (has('documented-unvalidated').length || has('unverified').length)
      category = 'documented-unvalidated';
    else if (!parentTypes.some(usable)) category = 'parent-source-missing';
    else category = 'orphan';
    const cited = uniq(up.map((r) => `${r.id} (${r.state})`)).join(', ');
    const viaConflict = has('unverified').length > 0;
    const parentLabel = parentTypes.map((t) => TYPE_LABEL[t]).join('/');
    n.flags.push(ORPHAN_CATEGORY[category].split(' — ')[0].toLowerCase());
    findings.orphans.push({
      id: `ORP-${n.id}`,
      recordId: n.id,
      type: n.type,
      title: n.title,
      source: n.sources.join(', '),
      category,
      parentRef: cited || `none — expected a ${parentLabel} ID`,
      impact:
        n.type === 'defect'
          ? 'Defect cannot be mapped to what caught it or the requirement it breaks'
          : category === 'orphan'
            ? 'Test effort that no current requirement justifies (possibly stale or descoped)'
            : 'Relevance of this record cannot be confirmed',
      action: {
        orphan: `Add the parent ${parentLabel} ID in the source, or confirm the record is obsolete and remove it`,
        'broken-reference':
          'Correct the cited parent ID in the source (typo, renumbering, or deleted parent)',
        'parent-source-missing': `Provide the ${parentLabel} source, then run [UR] to verify`,
        'documented-unvalidated': viaConflict
          ? 'Resolve the conflicting duplicate ID so the documented parent link can be validated'
          : 'Validate the documented parent manually or include its scope in the next build',
      }[category],
    });
  }

  // ---- execution & advisory findings ---------------------------------------------------------------
  const tcRoots = {};
  rows.forEach((r) =>
    (r.linked.testcase || []).forEach((tc) => (tcRoots[tc] = [...(tcRoots[tc] || []), r.rootId]))
  );
  [...nodes.values()]
    .filter(
      (n) =>
        n.type === 'testcase' && (['Fail', 'Blocked'].includes(n.exec.status) || n.exec.conflict)
    )
    .sort((a, b) => byId(a.id, b.id))
    .forEach((n) =>
      findings.execution.push({
        id: `EXE-${n.id}`,
        recordId: n.id,
        type: 'testcase',
        title: n.title,
        source: n.exec.source,
        status: n.exec.conflict ? 'Unknown (conflicting results)' : n.exec.status,
        evidence: `${n.exec.raw || '(blank)'}${n.exec.date ? ` on ${day(n.exec.date)}` : ''}${n.exec.stale ? ' — STALE' : ''}`,
        impact: tcRoots[n.id]
          ? `Covered ${TYPE_LABEL[rootType]}(s) ${tcRoots[n.id].join(', ')} not passing`
          : 'Not on any covered chain',
        action: n.exec.conflict
          ? 'Reconcile the conflicting results (same date, different status)'
          : 'Investigate/retest; link the defect if one exists',
      })
    );
  rows
    .filter((r) => ['Critical', 'High'].includes(r.priority) && r.coverage === 'Covered')
    .forEach((r) => {
      const linked = [...(r.linked.scenario || []), ...(r.linked.testcase || [])].map((id) =>
        nodes.get(id)
      );
      const cats = linked.flatMap((n) => n.category.map(lc));
      if (!cats.length) return; // no category data — advisory needs evidence, not a guess
      if (!cats.some((c) => c.includes('negative')))
        findings.advisory.push({
          id: `THN-${r.rootId}`,
          recordId: r.rootId,
          type: rootType,
          title: r.title,
          source: r.source,
          evidence: `${r.priority} ${TYPE_LABEL[rootType]} has only ${uniq(cats).join(', ')} test categories — no Negative`,
          impact: 'Thin coverage on a high-risk item',
          action: 'Add negative scenarios/test cases (test-scenario-agent / negative-test-agent)',
        });
    });

  // ---- source findings -------------------------------------------------------------------------------
  sources.forEach((s) => {
    let evidence = '';
    if (s.status === 'found' && s.records === 0)
      evidence = 'Marked found but no records were extracted from it';
    else if (s.status === 'empty' && s.records > 0)
      evidence = `Marked empty but ${s.records} record(s) cite it`;
    else if (['missing', 'unreadable', 'unusable'].includes(s.status))
      evidence = `Source ${s.status}${s.note ? `: ${s.note}` : ''}`;
    if (evidence)
      addIntegrity({
        id: `SRC-${s.path}`,
        kind: `source-${s.status}`,
        recordId: '',
        type: 'source',
        title: s.types.map((t) => TYPE_LABEL[t] || t).join(', '),
        source: s.path,
        evidence,
        impact: ['missing', 'unreadable', 'unusable'].includes(s.status)
          ? 'Records of this type cannot be verified'
          : 'Inventory may be incomplete',
        action: ['missing', 'unreadable', 'unusable'].includes(s.status)
          ? 'Provide or repair the source, then run [UR]'
          : 'Re-check the extraction for this source',
      });
  });
  const intRank = [
    'conflicting-duplicate',
    'broken-reference',
    'invalid-type-reference',
    'type-mismatch',
    'convention-violation',
    'unverifiable-reference',
    'external-reference',
    'execution-target-missing',
    'duplicate',
  ];
  const rank = (k) => (intRank.includes(k) ? intRank.indexOf(k) : intRank.length);
  findings.integrity.sort((a, b) => rank(a.kind) - rank(b.kind) || byId(a.id, b.id));

  // ---- metrics (single source for every output) ------------------------------------------------------
  const cov = Object.fromEntries(
    COVERAGE.map((c) => [c, rows.filter((r) => r.coverage === c).length])
  );
  const total = rows.length;
  const verifiable = total - cov.Unverified;
  const pct = (n, d) => (d ? `${((n / d) * 100).toFixed(1)}% (${n}/${d})` : `n/a (0/${d})`);
  const tcNodes = [...nodes.values()].filter((n) => n.type === 'testcase');
  const exec = Object.fromEntries(
    EXEC_STATUSES.map((s) => [s, tcNodes.filter((n) => n.exec.status === s).length])
  );
  const defNodes = [...nodes.values()].filter((n) => n.type === 'defect');
  const defs = Object.fromEntries(
    DEFECT_STATUSES.map((s) => [s, defNodes.filter((n) => n.defect.status === s).length])
  );
  const kindCount = (k) => findings.integrity.filter((f) => f.kind === k).length;
  const R = TYPE_LABEL[rootType];
  const metrics = [
    ['roots_total', `Total ${R}s discovered (coverage denominator)`, total],
    ['covered', `${R}s Covered`, cov.Covered],
    ['partial', `${R}s Partial`, cov.Partial],
    ['gap', `${R}s Gap`, cov.Gap],
    ['unverified', `${R}s Unverified`, cov.Unverified],
    [
      'coverage_pct',
      `Coverage % — Covered ÷ all ${R}s (Unverified counted as not covered)`,
      pct(cov.Covered, total),
    ],
    [
      'coverage_verifiable_pct',
      `Coverage % of verifiable — Covered ÷ (all − Unverified)`,
      pct(cov.Covered, verifiable),
    ],
    ...TYPES.map((t) => [`count_${t}`, `${TYPE_LABEL[t]} records`, counts[t]]),
    ...EXEC_STATUSES.map((s) => [
      `exec_${lc(s).replace(/ /g, '_')}`,
      `Test cases — latest execution ${s}${s === 'Unknown' ? ' / no result' : ''}`,
      exec[s],
    ]),
    [
      'exec_stale',
      `Test case results older than staleBefore (${staleBefore || 'not set'})`,
      tcNodes.filter((n) => n.exec.stale).length,
    ],
    [
      'pass_rate',
      'Pass rate — Pass ÷ (Pass + Fail), per shared.md',
      pct(exec.Pass, exec.Pass + exec.Fail),
    ],
    ...DEFECT_STATUSES.map((s) => [`defect_${lc(s).replace(/ /g, '_')}`, `Defects ${s}`, defs[s]]),
    [
      'defect_stale',
      'Defect statuses older than staleBefore',
      defNodes.filter((n) => n.defect.stale).length,
    ],
    ...['story', 'ac', 'scenario', 'testcase', 'defect'].map((t) => [
      `orphan_${t}`,
      `Orphan findings — ${TYPE_LABEL[t]}`,
      findings.orphans.filter((o) => o.type === t).length,
    ]),
    ...Object.keys(ORPHAN_CATEGORY).map((c) => [
      `orphan_cat_${c}`,
      `Orphan findings — ${ORPHAN_CATEGORY[c]}`,
      findings.orphans.filter((o) => o.category === c).length,
    ]),
    ['convention_violations', 'ID convention violations', kindCount('convention-violation')],
    ['type_mismatches', 'ID type mismatches', kindCount('type-mismatch')],
    ['duplicates', 'Duplicate IDs (merged, consistent)', kindCount('duplicate')],
    ['conflicting_duplicates', 'Conflicting duplicate IDs', kindCount('conflicting-duplicate')],
    ['broken_refs', 'Broken references', kindCount('broken-reference')],
    ['invalid_refs', 'Wrong-type references', kindCount('invalid-type-reference')],
    [
      'unverifiable_refs',
      'Unverifiable references (target source missing)',
      kindCount('unverifiable-reference'),
    ],
    ['external_refs', 'Documented references outside scope', kindCount('external-reference')],
    ...SOURCE_STATUSES.map((s) => [
      `sources_${s}`,
      `Sources ${s}`,
      sources.filter((x) => x.status === s).length,
    ]),
    [
      'candidates',
      'Unlinked candidates (reported only, never counted as links)',
      arr(inv.candidates).length,
    ],
  ].map(([key, label, value]) => ({ key, label, value }));

  return {
    schemaVersion: 1,
    milestone: String(inv.milestone || ''),
    portals: arr(inv.portals),
    builtAt: now,
    asOf: inv.asOf || now,
    staleBefore,
    chain,
    rootType,
    chainEff,
    allowedSkips,
    conventions,
    sources,
    records: [...nodes.values()].sort((a, b) => byId(a.id, b.id)),
    edges: edgeList,
    executions,
    rows,
    findings,
    metrics,
    candidates: arr(inv.candidates),
    impacts: [],
    changeLog: null,
  };
}

module.exports = {
  TYPES,
  TYPE_LABEL,
  DEFAULT_CHAIN,
  DEFAULT_CONVENTIONS,
  EXEC_STATUSES,
  DEFECT_STATUSES,
  COVERAGE,
  ORPHAN_CATEGORY,
  NEEDS_PRIORITY,
  validateInventory,
  buildModel,
  byId,
  uniq,
  arr,
  day,
};
