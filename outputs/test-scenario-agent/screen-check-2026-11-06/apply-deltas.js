// Apply screen-check deltas to the Patient and Provider scenario JSON, then rewrite the changed tabs in both workbooks.
//   node apply-deltas.js <repoRoot> [--dry-run]
// Preserves tester-entered Status / JIRA Link / Comments (K, L, M) by Scenario ID from the live sheet.
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const DRY = process.argv.includes('--dry-run');
const base = path.resolve(root, 'outputs/test-scenario-agent');
const BOOK = {
  patient: { id: '1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E', file: path.join(base, 'patient-portal/scenarios-patient-portal-tabs.json') },
  provider: { id: '1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw', file: path.join(base, 'provider-portal/scenarios-provider-portal.json') },
};
const HEAD = ['Scenario ID', 'Sub-Module', 'Test Type', 'Test Scenario', 'Pre-Conditions', 'Test Steps', 'Test Data',
  'Expected Result', 'Priority', 'Automation Feasibility', 'Status', 'JIRA Link', 'Comments', 'User Story'];
const TT = ['Functional', 'UI', 'Security', 'Integration'];
const ptype = (r) => (/Security|Permission/.test(r.category) ? 'Security' : r.category === 'Integration' ? 'Integration' : r.priority === 'P4' ? 'UI' : 'Functional');

const ddir = path.join(base, 'screen-check-2026-11-06/deltas');
const deltas = fs.readdirSync(ddir).filter((f) => f.endsWith('.json')).map((f) => ({ f, ...JSON.parse(fs.readFileSync(path.join(ddir, f), 'utf8')) }));
const data = {};
const touched = { patient: new Set(), provider: new Set() };
const errors = [];
const stats = {};
for (const b of Object.keys(BOOK)) data[b] = JSON.parse(fs.readFileSync(BOOK[b].file, 'utf8'));

for (const d of deltas) {
  const wb = data[d.workbook];
  if (!wb) { errors.push(d.f + ': bad workbook'); continue; }
  const s = (stats[d.f] = { updates: 0, adds: 0, oq: (d.oq || []).length, designOnly: (d.designOnly || []).length });
  const find = (id) => { for (const t of wb.tabs) { const i = t.rows.findIndex((r) => r.scenarioId === id); if (i >= 0) return { t, i }; } return null; };
  for (const u of d.updates || []) {
    const hit = find(u.scenarioId);
    if (!hit) { errors.push(`${d.f}: update target ${u.scenarioId} not found`); continue; }
    delete u.set.scenarioId;
    Object.assign(hit.t.rows[hit.i], u.set, { change: hit.t.rows[hit.i].change === 'new' ? 'new' : 'updated', screenCheck: u.why });
    touched[d.workbook].add(hit.t.name); s.updates++;
  }
  for (const a of d.adds || []) {
    const t = wb.tabs.find((x) => x.name === a.tab);
    if (!t) { errors.push(`${d.f}: add tab ${a.tab} not found`); continue; }
    if (a.afterId === '__END__') { t.rows.push({ ...a.row }); touched[d.workbook].add(t.name); if (a.row.scenarioId) s.adds++; continue; }
    if (find(a.row.scenarioId)) { errors.push(`${d.f}: add ID ${a.row.scenarioId} already exists`); continue; }
    if ((wb.retired || []).some((r) => r.id === a.row.scenarioId)) { errors.push(`${d.f}: add reuses retired ${a.row.scenarioId}`); continue; }
    let i = a.afterId ? t.rows.findIndex((r) => r.scenarioId === a.afterId) : -1;
    if (i < 0) { i = t.rows.length - 1; }
    // keep inserting after previously inserted rows that followed the same anchor
    while (t.rows[i + 1] && t.rows[i + 1]._anchor === a.afterId) i++;
    t.rows.splice(i + 1, 0, { ...a.row, change: 'new', _anchor: a.afterId });
    touched[d.workbook].add(t.name); s.adds++;
  }
}
// assign final IDs to NEW-* rows
for (const [b, wb] of Object.entries(data)) {
  const max = {};
  const retiredIds = new Set((wb.retired || []).map((r) => r.id));
  const all = wb.tabs.flatMap((t) => t.rows.filter((r) => r.scenarioId && !/^NEW-/.test(r.scenarioId)).map((r) => r.scenarioId)).concat([...retiredIds]);
  all.forEach((id) => { const m = id.match(/^TS-([A-Z]+)-(\d+)$/); if (m) max[m[1]] = Math.max(max[m[1]] || 0, +m[2]); });
  for (const t of wb.tabs) {
    const tabPrefix = (t.rows.find((r) => r.scenarioId && !/^NEW-/.test(r.scenarioId)) || {}).scenarioId?.split('-')[1];
    for (const r of t.rows) {
      if (!/^NEW-/.test(r.scenarioId || '')) continue;
      const mod = b === 'patient' ? (String(r.userStory).match(/EPIC-([A-Z]+)-US/) || [])[1] : tabPrefix;
      if (!mod) { errors.push(`${b}: cannot derive prefix for ${r.scenarioId}`); continue; }
      max[mod] = (max[mod] || 0) + 1;
      r.tempId = r.scenarioId;
      r.scenarioId = `TS-${mod}-${String(max[mod]).padStart(3, '0')}`;
    }
  }
}
// validate all rows
for (const [b, wb] of Object.entries(data)) {
  const ids = new Set();
  for (const t of wb.tabs) for (const r of t.rows) {
    if (!r.scenarioId) continue;
    if (ids.has(r.scenarioId)) errors.push(`${b}: duplicate ${r.scenarioId}`);
    ids.add(r.scenarioId);
    if (!String(r.userStory || '').trim()) errors.push(`${b}: ${r.scenarioId} no userStory`);
    if (b === 'patient') r.testType = r.testType && TT.includes(r.testType) ? r.testType : ptype(r);
    if (!TT.includes(r.testType)) errors.push(`${b}: ${r.scenarioId} bad testType ${r.testType}`);
    if (!/^P[1-4]$/.test(r.priority)) errors.push(`${b}: ${r.scenarioId} bad priority`);
    for (const ac of String(r.userStory).match(/AC-(EPIC-[A-Z]+-US-\d+)\.\d+/g) || []) {
      const story = ac.slice(3).replace(/\.\d+$/, '');
      if (!String(r.userStory).replace(/AC-EPIC-[A-Z]+-US-\d+\.\d+/g, '').includes(story)) errors.push(`${b}: ${r.scenarioId} cites ${ac} without its story`);
    }
  }
}
console.log(JSON.stringify({ stats, touched: { patient: [...touched.patient], provider: [...touched.provider] },
  totals: Object.fromEntries(Object.entries(data).map(([b, wb]) => [b, wb.tabs.reduce((n, t) => n + t.rows.filter((r) => r.scenarioId).length, 0)])) }, null, 1));
if (errors.length) { console.error('CHECK FAILED\n' + errors.slice(0, 50).join('\n')); process.exit(1); }
for (const wb of Object.values(data)) for (const t of wb.tabs) for (const r of t.rows) delete r._anchor;
const outFile = (b) => BOOK[b].file.replace(/\.json$/, '-screencheck.json');
for (const b of Object.keys(data)) fs.writeFileSync(outFile(b), JSON.stringify(data[b], null, 1));
if (DRY) process.exit(0);

// ---------- write sheets ----------
const G = path.resolve(root, '.gdrive-mcp');
const { google: g } = require(G + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(G + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });
const S = g.sheets('v4').spreadsheets;
const rgb = (h) => ({ red: parseInt(h.slice(1, 3), 16) / 255, green: parseInt(h.slice(3, 5), 16) / 255, blue: parseInt(h.slice(5, 7), 16) / 255 });
const Bd = { style: 'SOLID', color: rgb('#000000') };
const borders = { top: Bd, bottom: Bd, left: Bd, right: Bd };
const CENTER = [0, 2, 8, 9, 10];

(async () => {
  for (const b of Object.keys(BOOK)) {
    const tabs = [...touched[b]];
    if (!tabs.length) continue;
    const ID = BOOK[b].id;
    const meta = await S.get({ spreadsheetId: ID, fields: 'sheets.properties(title,sheetId,gridProperties)' });
    const P = Object.fromEntries(meta.data.sheets.map((s) => [s.properties.title, s.properties]));
    const live = await S.values.batchGet({ spreadsheetId: ID, ranges: tabs.map((t) => `'${t}'!A1:N`) });
    const keep = {};
    live.data.valueRanges.forEach((vr) => {
      const rows = vr.values || [];
      if (JSON.stringify(rows[0]) !== JSON.stringify(HEAD)) throw new Error(`${b} ${vr.range}: header differs from expected layout`);
      rows.slice(1).forEach((r) => { if (r[0] && (r[10] || r[11] || r[12])) keep[r[0]] = [r[10] || '', r[11] || '', r[12] || '']; });
    });
    const wbTabs = Object.fromEntries(data[b].tabs.map((t) => [t.name, t.rows]));
    // grow grids
    const grow = tabs.filter((t) => P[t].gridProperties.rowCount < wbTabs[t].length + 1)
      .map((t) => ({ appendDimension: { sheetId: P[t].sheetId, dimension: 'ROWS', length: wbTabs[t].length + 1 - P[t].gridProperties.rowCount } }));
    if (grow.length) await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: grow } });
    await S.values.batchClear({ spreadsheetId: ID, requestBody: { ranges: tabs.map((t) => `'${t}'!A2:N`) } });
    await S.values.batchUpdate({ spreadsheetId: ID, requestBody: { valueInputOption: 'RAW', data: tabs.map((t) => ({
      range: `'${t}'!A2`,
      values: wbTabs[t].map((r) => (r.scenarioId
        ? [r.scenarioId, r.subModule, r.testType, r.scenario, r.preconditions, r.testSteps, r.testData, r.expectedResult, r.priority, r.automation, ...(keep[r.scenarioId] || ['', '', '']), r.userStory]
        : ['', r.section])),
    })) } });
    const req = [];
    for (const t of tabs) {
      const sid = P[t].sheetId;
      const rows = wbTabs[t];
      const n = rows.length + 1;
      const R = (r0, r1, c0, c1) => ({ sheetId: sid, startRowIndex: r0, endRowIndex: r1, startColumnIndex: c0, endColumnIndex: c1 });
      req.push({ repeatCell: { range: R(1, n, 0, 14), cell: { userEnteredFormat: { textFormat: { fontFamily: 'Verdana', fontSize: 10, bold: false, foregroundColor: rgb('#000000') }, verticalAlignment: 'MIDDLE', wrapStrategy: 'WRAP', horizontalAlignment: 'LEFT', borders, backgroundColor: rgb('#ffffff') } }, fields: 'userEnteredFormat(textFormat,verticalAlignment,wrapStrategy,horizontalAlignment,borders,backgroundColor)' } });
      CENTER.forEach((ci) => req.push({ repeatCell: { range: R(1, n, ci, ci + 1), cell: { userEnteredFormat: { horizontalAlignment: 'CENTER' } }, fields: 'userEnteredFormat.horizontalAlignment' } }));
      // dropdowns: copy from the first scenario row's existing chips (row of first scenario before rewrite is fine: validation survives value clear)
      const firstSc = rows.findIndex((r) => r.scenarioId) + 1;
      for (const col of [2, 8, 9, 10]) req.push({ copyPaste: { source: R(firstSc, firstSc + 1, col, col + 1), destination: R(1, n, col, col + 1), pasteType: 'PASTE_DATA_VALIDATION' } });
      rows.forEach((r, i) => {
        const ri = i + 1;
        req.push({ updateDimensionProperties: { range: { sheetId: sid, dimension: 'ROWS', startIndex: ri, endIndex: ri + 1 }, properties: { pixelSize: r.scenarioId ? 107 : 60 }, fields: 'pixelSize' } });
        if (r.scenarioId) return;
        req.push({ setDataValidation: { range: R(ri, ri + 1, 0, 14) } });
        req.push({ repeatCell: { range: R(ri, ri + 1, 0, 14), cell: { userEnteredFormat: { backgroundColor: rgb('#d9e1f2'), textFormat: { fontFamily: 'Verdana', fontSize: 10, bold: true, foregroundColor: rgb('#1f4e79') } } }, fields: 'userEnteredFormat(backgroundColor,textFormat)' } });
      });
      const rc = Math.max(P[t].gridProperties.rowCount, n);
      if (rc > n) req.push({ deleteDimension: { range: { sheetId: sid, dimension: 'ROWS', startIndex: n, endIndex: rc } } });
    }
    await S.batchUpdate({ spreadsheetId: ID, requestBody: { requests: req } });
    const sum = await S.values.get({ spreadsheetId: ID, range: b === 'patient' ? "'Summary'!A2:AG2" : "'Summary'!B2:AG2" });
    console.log(b, 'tabs rewritten:', tabs.length, '· preserved tester values:', Object.keys(keep).length, '· Summary TOTAL:', JSON.stringify(sum.data.values[0]));
  }
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
