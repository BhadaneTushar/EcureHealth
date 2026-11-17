// Consolidates the per-group requirement extractions (.work/req/*.json) into the audit deliverables.
// Usage: node consolidate.js   (run from anywhere; paths are resolved from this file)
const fs = require('fs');
const path = require('path');
const AUD = path.resolve(__dirname, '..');
const REQ = path.join(__dirname, 'req');
const COVERAGE = ['Fully Covered', 'Partially Covered', 'Not Covered', 'Duplicate Coverage', 'Needs Clarification', 'Not Verifiable'];
const ACTIONS = ['Add', 'Update', 'Clarify', 'No action'];

// ---------- stories (live snapshot) ----------
const snap = JSON.parse(fs.readFileSync(path.join(__dirname, 'sheet-snapshot.json'), 'utf8'));
const stories = {};
for (const t of snap.tabs) for (const r of t.rows || []) {
  const v = r.values || {};
  if (v.storyId && /^EPIC-/.test(v.storyId)) stories[v.storyId] = { id: v.storyId, tab: t.name, status: v.status || '', text: v.userStory || '', notes: v.notes || '', section: r.section || '' };
}
const liveIds = Object.keys(stories).filter((id) => stories[id].status !== 'Removed');

// ---------- load groups ----------
const rows = []; const problems = []; const groups = {};
for (const f of fs.readdirSync(REQ).filter((f) => f.endsWith('.json')).sort()) {
  const group = f.replace(/\.json$/, '');
  let arr;
  try { arr = JSON.parse(fs.readFileSync(path.join(REQ, f), 'utf8')); } catch (e) { problems.push(`${f}: invalid JSON (${e.message})`); continue; }
  if (!Array.isArray(arr)) { problems.push(`${f}: not an array`); continue; }
  groups[group] = arr.length;
  arr.forEach((r, i) => {
    r.group = group;
    if (!r.id) { r.id = `REQ-${group}-${String(i + 1).padStart(3, '0')}`; problems.push(`${group}#${i + 1}: missing id, assigned ${r.id}`); }
    r.storyIds = Array.isArray(r.storyIds) ? r.storyIds : (r.storyIds ? String(r.storyIds).split(/[;,]\s*/) : []);
    r.storyIds = r.storyIds.map((s) => String(s).trim()).filter(Boolean);
    if (!COVERAGE.includes(r.coverage)) {
      const fixed = COVERAGE.find((c) => c.toLowerCase() === String(r.coverage || '').toLowerCase().trim());
      problems.push(`${r.id}: coverage "${r.coverage}" ${fixed ? 'normalised' : 'unknown -> Needs Clarification'}`);
      r.coverage = fixed || 'Needs Clarification';
    }
    r.action = r.action || '';
    const a = ACTIONS.find((x) => String(r.action).startsWith(x));
    if (!a) { problems.push(`${r.id}: action "${r.action}" unknown`); }
    r.actionClass = a || 'Unknown';
    // story reference checks
    r.unknownStoryIds = r.storyIds.filter((s) => !stories[s]);
    r.removedStoryIds = r.storyIds.filter((s) => stories[s] && stories[s].status === 'Removed');
    r.coveredStoryIds = r.storyIds.filter((s) => stories[s] && stories[s].status === 'Covered');
    if (r.unknownStoryIds.length) problems.push(`${r.id}: unknown story id(s) ${r.unknownStoryIds.join(', ')}`);
    if (['Fully Covered', 'Partially Covered', 'Duplicate Coverage'].includes(r.coverage) && !r.storyIds.length) { problems.push(`${r.id}: ${r.coverage} without storyIds -> Not Covered`); r.coverage = 'Not Covered'; }
    if (r.coverage === 'Fully Covered' && !String(r.evidence || '').trim()) { problems.push(`${r.id}: Fully Covered without evidence -> Partially Covered`); r.coverage = 'Partially Covered'; r.gap = (r.gap || '') + ' [evidence not quoted by extractor]'; }
    const liveRefs = r.storyIds.filter((s) => stories[s] && !['Removed'].includes(stories[s].status));
    if (r.coverage === 'Fully Covered' && r.storyIds.length && !liveRefs.length) { problems.push(`${r.id}: Fully Covered only by Removed story -> Not Covered`); r.coverage = 'Not Covered'; }
    if (r.coverage === 'Duplicate Coverage' && liveRefs.length < 2) { problems.push(`${r.id}: Duplicate Coverage with <2 live stories -> Fully Covered`); r.coverage = liveRefs.length ? 'Fully Covered' : 'Not Covered'; }
    rows.push(r);
  });
}

// ---------- duplicate requirement clustering (same module, similar text) ----------
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w));
const STOP = new Set(['that', 'with', 'from', 'this', 'when', 'must', 'should', 'shall', 'patient', 'patients', 'visit', 'physician', 'provider', 'system', 'able', 'their', 'they', 'which', 'then', 'only', 'each', 'into', 'have', 'been', 'will', 'after', 'before', 'page', 'shows', 'show', 'shown', 'also', 'such', 'than', 'where', 'there', 'about']);
const jacc = (a, b) => { const A = new Set(a), B = new Set(b); let i = 0; for (const x of A) if (B.has(x)) i++; return i / (A.size + B.size - i || 1); };
const byModule = {};
rows.forEach((r) => { r.tokens = norm(r.requirement + ' ' + (r.feature || '')); (byModule[r.module] = byModule[r.module] || []).push(r); });
let clusterN = 0;
for (const m of Object.keys(byModule)) {
  const list = byModule[m];
  for (let i = 0; i < list.length; i++) {
    if (list[i].clusterId) continue;
    const members = [list[i]];
    for (let j = i + 1; j < list.length; j++) if (!list[j].clusterId && jacc(list[i].tokens, list[j].tokens) >= 0.6) members.push(list[j]);
    if (members.length > 1) { clusterN++; members.forEach((x) => (x.clusterId = `DUP-${String(clusterN).padStart(3, '0')}`)); }
  }
}
rows.forEach((r) => delete r.tokens);
const dupRows = rows.filter((r) => r.clusterId);
const dupExtra = dupRows.length - clusterN; // rows beyond the first of each cluster

// ---------- story-side view ----------
const storyRefs = {};
rows.forEach((r) => r.storyIds.forEach((s) => { (storyRefs[s] = storyRefs[s] || []).push(r); }));
const orphanStories = liveIds.filter((id) => !storyRefs[id] && stories[id].status !== 'Covered');
const dupCoverage = {}; // story pairs cited together as Duplicate Coverage
rows.filter((r) => r.coverage === 'Duplicate Coverage').forEach((r) => { const k = r.storyIds.slice().sort().join(' + '); (dupCoverage[k] = dupCoverage[k] || []).push(r.id); });

// ---------- stats ----------
const count = (arr, key) => arr.reduce((acc, r) => { const k = typeof key === 'function' ? key(r) : r[key]; acc[k] = (acc[k] || 0) + 1; return acc; }, {});
const stats = {
  rows: rows.length, groups, coverage: count(rows, 'coverage'), action: count(rows, 'actionClass'), module: count(rows, 'module'), sourceType: count(rows, 'sourceType'),
  duplicateClusters: clusterN, duplicateRequirementRows: dupExtra, conflicts: rows.filter((r) => String(r.conflictsWith || '').trim()).length, superseded: rows.filter((r) => String(r.superseded || '').trim()).length,
  stories: { total: Object.keys(stories).length, live: liveIds.length, removed: Object.keys(stories).length - liveIds.length, referenced: Object.keys(storyRefs).filter((s) => stories[s]).length, orphans: orphanStories.length },
  problems: problems.length,
};
const perModule = {};
rows.forEach((r) => { const m = (perModule[r.module] = perModule[r.module] || { total: 0 }); m.total++; m[r.coverage] = (m[r.coverage] || 0) + 1; });
const perSource = {};
rows.forEach((r) => { const m = (perSource[r.sourceFile] = perSource[r.sourceFile] || { total: 0, group: r.group }); m.total++; m[r.coverage] = (m[r.coverage] || 0) + 1; });

// ---------- writers ----------
const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\r?\n+/g, ' ').trim();
const csv = (s) => { s = String(s == null ? '' : s); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const W = (name, content) => fs.writeFileSync(path.join(AUD, name), content, 'utf8');
const MATRIX_COLS = ['Req ID', 'Source File', 'Reference', 'Prototype', 'Module', 'Feature', 'Client Requirement', 'Existing User Story ID', 'Coverage Status', 'Missing Requirements', 'Recommended Action', 'Evidence', 'Conflicts With', 'Superseded By', 'DP', 'Dup Cluster'];
const matrixRow = (r) => [r.id, r.sourceFile, r.reference, r.prototype, r.module, r.feature, r.requirement, r.storyIds.join(', '), r.coverage, r.gap, r.action + (r.recommendedStory ? ` — ${r.recommendedStory}` : ''), r.evidence, r.conflictsWith, r.superseded, r.dp, r.clusterId || ''];
const mdTable = (cols, data) => ['| ' + cols.join(' | ') + ' |', '|' + cols.map(() => '---').join('|') + '|', ...data.map((d) => '| ' + d.map(esc).join(' | ') + ' |')].join('\n');

const MOD_ORDER = ['WEB', 'ELIG', 'AUTH', 'IDV', 'INTAKE', 'MED', 'FUL', 'REF', 'PORTAL', 'MSG', 'RET', 'QUEUE', 'CASE', 'CDS', 'DEC', 'ERX', 'CLAR', 'PAY', 'CFG', 'USR', 'RPT', 'NOTIF', 'INT', 'NFR', 'PH3'];
const modSort = (a, b) => (MOD_ORDER.indexOf(a) < 0 ? 99 : MOD_ORDER.indexOf(a)) - (MOD_ORDER.indexOf(b) < 0 ? 99 : MOD_ORDER.indexOf(b)) || a.localeCompare(b);
const sorted = rows.slice().sort((a, b) => modSort(a.module, b.module) || a.group.localeCompare(b.group) || a.id.localeCompare(b.id));

fs.writeFileSync(path.join(__dirname, 'requirements.consolidated.json'), JSON.stringify({ generated: new Date().toISOString(), stats, perModule, perSource, dupCoverage, orphanStories, problems, rows: sorted }, null, 1));
W('04-traceability-matrix.csv', [MATRIX_COLS.map(csv).join(','), ...sorted.map((r) => matrixRow(r).map(csv).join(','))].join('\n'));
W('02-consolidated-requirements.csv', ['Req ID,Group,Source Type,Source File,Reference,Prototype,Module,Feature,Type,Client Requirement,Coverage Status,Story IDs,Dup Cluster'].concat(sorted.map((r) => [r.id, r.group, r.sourceType, r.sourceFile, r.reference, r.prototype, r.module, r.feature, r.type, r.requirement, r.coverage, r.storyIds.join('; '), r.clusterId || ''].map(csv).join(','))).join('\n'));

// 04 matrix (markdown, by module)
let md = `# 4. User Story Traceability Matrix\n\nGenerated ${new Date().toISOString().slice(0, 10)} from ${rows.length} extracted requirements (${Object.keys(groups).length} extraction groups) against the live user-story sheet snapshot of 2026-11-03 (${stats.stories.live} live stories, ${stats.stories.removed} Removed). Machine-readable copies: \`04-traceability-matrix.csv\`, \`.work/requirements.consolidated.json\`.\n\nColumns follow the audit brief §7. "Existing User Story ID" lists the story IDs the requirement was mapped to (Removed stories never count as coverage). "Evidence" quotes the story text that supports the status.\n\n`;
for (const m of Object.keys(perModule).sort(modSort)) {
  const list = sorted.filter((r) => r.module === m);
  const pm = perModule[m];
  md += `## Module ${m} — ${pm.total} requirements (${COVERAGE.map((c) => `${c}: ${pm[c] || 0}`).join(' · ')})\n\n` + mdTable(MATRIX_COLS.slice(0, 11), list.map((r) => matrixRow(r).slice(0, 11))) + '\n\n';
}
W('04-traceability-matrix.md', md);

// 02 consolidated requirements (by source)
let c = `# 2. Consolidated Client Requirements\n\n${rows.length} requirements extracted from every document, prototype, call transcript and the live design. One row per atomic requirement; the same requirement appearing in several sources keeps one row per source (cross-source duplicates are marked with a Dup Cluster id, ${clusterN} clusters). CSV: \`02-consolidated-requirements.csv\`.\n\n## Totals by source file\n\n` + mdTable(['Source file', 'Group', 'Requirements', ...COVERAGE], Object.keys(perSource).sort().map((s) => [s, perSource[s].group, perSource[s].total, ...COVERAGE.map((k) => perSource[s][k] || 0)])) + '\n\n';
for (const g of Object.keys(groups).sort()) {
  const list = sorted.filter((r) => r.group === g).sort((a, b) => a.id.localeCompare(b.id));
  c += `## Group ${g} — ${list.length} requirements\n\n` + mdTable(['Req ID', 'Source File', 'Reference', 'Prototype', 'Module', 'Feature', 'Type', 'Client Requirement', 'Coverage'], list.map((r) => [r.id, r.sourceFile, r.reference, r.prototype, r.module, r.feature, r.type, r.requirement, r.coverage])) + '\n\n';
}
W('02-consolidated-requirements.md', c);

// 05 missing requirements
const missing = sorted.filter((r) => ['Not Covered', 'Partially Covered'].includes(r.coverage));
let m5 = `# 5. Missing Requirements Report\n\n${missing.length} requirements are Not Covered (${stats.coverage['Not Covered'] || 0}) or Partially Covered (${stats.coverage['Partially Covered'] || 0}) by the live user stories. Grouped by module. Requirements that are out of scope (Phase 3, "do not build") are listed last under "Out of scope". Needs Clarification and Not Verifiable items are in reports 7 and 9.\n\n`;
const inScope = missing.filter((r) => !/out of scope/i.test(r.action)); const outScope = missing.filter((r) => /out of scope/i.test(r.action));
for (const m of Object.keys(perModule).sort(modSort)) {
  const list = inScope.filter((r) => r.module === m); if (!list.length) continue;
  m5 += `## ${m} — ${list.length}\n\n` + mdTable(['Req ID', 'Source / Ref', 'Prototype', 'Feature', 'Client Requirement', 'Existing Story', 'Status', 'Gap', 'Action / Recommended story'], list.map((r) => [r.id, `${r.sourceFile} — ${r.reference}`, r.prototype, r.feature, r.requirement, r.storyIds.join(', '), r.coverage, r.gap, r.action + (r.recommendedStory ? ` — ${r.recommendedStory}` : '')])) + '\n\n';
}
m5 += `## Out of scope (recorded, no action) — ${outScope.length}\n\n` + mdTable(['Req ID', 'Source / Ref', 'Module', 'Client Requirement', 'Action'], outScope.map((r) => [r.id, `${r.sourceFile} — ${r.reference}`, r.module, r.requirement, r.action])) + '\n';
W('05-missing-requirements-report.md', m5);

// 07 conflicts + clarification
const conf = sorted.filter((r) => String(r.conflictsWith || '').trim() || r.coverage === 'Needs Clarification');
const intro7 = fs.existsSync(path.join(__dirname, '07-intro.md')) ? fs.readFileSync(path.join(__dirname, '07-intro.md'), 'utf8') + '\n\n' : '';
let m7 = intro7 + `## 7.3 Requirement-level conflict register\n\n${conf.length} requirements carry a recorded conflict (document vs document, document vs prototype, document vs application, or a later client decision) or are classified Needs Clarification. Nothing here has been resolved by the auditor; each row names both sides. Known conflicts already catalogued in \`project-docs/client-documents/digests/00-index.md\` (#1–#15) and the MOM open items are cited where the extractor referenced them.\n\n### By module\n\n`;
for (const m of Object.keys(perModule).sort(modSort)) {
  const list = conf.filter((r) => r.module === m); if (!list.length) continue;
  m7 += `#### ${m} — ${list.length}\n\n` + mdTable(['Req ID', 'Source / Ref', 'Client Requirement', 'Conflicts with', 'Superseded by', 'DP', 'Coverage', 'Story'], list.map((r) => [r.id, `${r.sourceFile} — ${r.reference}`, r.requirement, r.conflictsWith, r.superseded, r.dp, r.coverage, r.storyIds.join(', ')])) + '\n\n';
}
W('07-conflicting-requirements-report.md', m7);

// 06 duplicate / incomplete stories
let m6 = `# 6. Duplicate and Incomplete Stories Report\n\n## 6.1 Stories cited as Duplicate Coverage (${Object.keys(dupCoverage).length} story sets)\n\n` + mdTable(['Story set', 'Requirements', 'Story texts'], Object.keys(dupCoverage).sort().map((k) => [k, dupCoverage[k].join(', '), k.split(' + ').map((s) => stories[s] ? `${s} (${stories[s].status}): ${stories[s].text}` : s).join(' ‖ ')])) + '\n\n';
const partialByStory = {};
rows.filter((r) => r.coverage === 'Partially Covered').forEach((r) => r.storyIds.forEach((s) => { if (stories[s] && stories[s].status !== 'Removed') (partialByStory[s] = partialByStory[s] || []).push(r); }));
m6 += `## 6.2 Stories needing enhancement (cited as Partially Covered) — ${Object.keys(partialByStory).length} stories\n\n` + mdTable(['Story', 'Status', 'Story text', 'Requirements partially covered', 'Gaps to add'], Object.keys(partialByStory).sort().map((s) => [s, stories[s].status, stories[s].text, partialByStory[s].map((r) => r.id).join(', '), partialByStory[s].map((r) => `${r.id}: ${r.gap}`).join(' ‖ ')])) + '\n\n';
m6 += `## 6.3 Live stories with no requirement mapped to them (orphans — need a source or a scope decision) — ${orphanStories.length}\n\n` + mdTable(['Story', 'Tab', 'Status', 'Story text'], orphanStories.map((s) => [s, stories[s].tab, stories[s].status, stories[s].text])) + '\n\n';
const removedCited = rows.filter((r) => r.removedStoryIds.length);
m6 += `## 6.4 Requirements whose only cited stories are Removed or Covered rows — ${removedCited.length}\n\n` + mdTable(['Req ID', 'Requirement', 'Cited', 'Coverage now'], removedCited.map((r) => [r.id, r.requirement, r.storyIds.map((s) => `${s} (${(stories[s] || {}).status || 'unknown'})`).join(', '), r.coverage])) + '\n\n';
m6 += `## 6.5 Cross-source duplicate requirement clusters — ${clusterN} clusters, ${dupExtra} duplicate rows\n\n` + mdTable(['Cluster', 'Module', 'Requirement ids', 'Coverage statuses (should agree)'], Object.values(dupRows.reduce((acc, r) => { (acc[r.clusterId] = acc[r.clusterId] || { id: r.clusterId, module: r.module, ids: [], cov: new Set() }); acc[r.clusterId].ids.push(r.id); acc[r.clusterId].cov.add(r.coverage); return acc; }, {})).map((cl) => [cl.id, cl.module, cl.ids.join(', '), [...cl.cov].join(' / ') + ([...cl.cov].length > 1 ? ' ⚠ disagree' : '')])) + '\n';
W('06-duplicate-incomplete-stories-report.md', m6);

// 09 summary
let m9 = `# 9. Final Coverage Summary\n\nGenerated ${new Date().toISOString().slice(0, 10)}.\n\n## Requirement totals\n\n| Metric | Count |\n|---|---|\n| Requirements extracted | ${rows.length} |\n` + COVERAGE.map((k) => `| ${k} | ${stats.coverage[k] || 0} |`).join('\n') + `\n| Duplicate requirements (cross-source clusters / extra rows) | ${clusterN} / ${dupExtra} |\n| Requirements with a recorded conflict | ${stats.conflicts} |\n| Requirements superseded by a later decision (classified against the current position) | ${stats.superseded} |\n| Rows flagged by validation (see .work/requirements.consolidated.json → problems) | ${problems.length} |\n\n## By action\n\n` + mdTable(['Action', 'Count'], Object.entries(stats.action).map(([k, v]) => [k, v])) + `\n\n## By source type\n\n` + mdTable(['Source type', 'Count'], Object.entries(stats.sourceType).map(([k, v]) => [k, v])) + `\n\n## By module\n\n` + mdTable(['Module', 'Total', ...COVERAGE, 'Covered %'], Object.keys(perModule).sort(modSort).map((m) => [m, perModule[m].total, ...COVERAGE.map((k) => perModule[m][k] || 0), Math.round(100 * (perModule[m]['Fully Covered'] || 0) / perModule[m].total) + '%'])) + `\n\n## By extraction group\n\n` + mdTable(['Group', 'Rows'], Object.entries(groups).map(([k, v]) => [k, v])) + `\n\n## Story-side\n\n| Metric | Count |\n|---|---|\n| Stories in sheet | ${stats.stories.total} |\n| Live stories (not Removed) | ${stats.stories.live} |\n| Live stories referenced by at least one requirement | ${stats.stories.referenced} |\n| Live stories with no requirement mapped (orphans) | ${orphanStories.length} |\n`;
W('09-coverage-summary.generated.md', m9);
console.log(JSON.stringify({ stats, problems: problems.length }, null, 1));
if (problems.length) console.log('\nPROBLEMS:\n' + problems.slice(0, 80).join('\n') + (problems.length > 80 ? `\n… ${problems.length - 80} more` : ''));
