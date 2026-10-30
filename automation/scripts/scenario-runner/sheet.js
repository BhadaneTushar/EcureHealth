// Scenario sheet I/O for the Scenario Runner agent — Google Sheets only (no local .xlsx).
//
//   node sheet.js tabs  <sheet>                         list tabs (gid, title)
//   node sheet.js read  <sheet> <tab> [out.json] [--scope <regression-scope.json | TS-ID,TS-ID>]
//                                                       scenarios as JSON (row, id, description, steps, expectations, status, jira, comment);
//                                                       --scope keeps only those scenarios (traceability [IA] regression) and lists missing IDs
//   node sheet.js write <sheet> <tab> <results.json>    write Status + Comments (comment only for non-Pass rows), then verify
//   node sheet.js steps <sheet> <tab> <step-updates.json> [--dry-run]
//                                                       write APPROVED step updates to the Steps cell only, then verify
//   node sheet.js jira  <sheet> <tab> <row> <KEY>       put a Jira key in the JIRA Link column
//
// <sheet> = Google Sheets URL or spreadsheet ID. <tab> = tab title or gid ("-" = the #gid= in the URL).
// results.json = [{ row, id, status: "Pass"|"Fail"|"Unable to Execute"|"Invalid", comment }] or { results: [...] }
// Auth: the local gdrive MCP OAuth files in .gdrive-mcp/ (never the claude.ai connector).
// Any auth/connection error prints "BLOCKED (Google Sheets): ..." and exits 1 before anything is written.
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../..');
const GDRIVE = path.join(REPO, '.gdrive-mcp');
const STATUSES = ['Pass', 'Fail', 'Unable to Execute', 'Invalid'];
const AGENT = 'scenario-runner-agent';
const APPROVAL_MAX_AGE_MS = 60 * 60 * 1000;

class Blocked extends Error {}

function parseSheetArg(arg) {
  if (/\.(xlsx|xlsm|xls|csv|ods)$/i.test(arg) || fs.existsSync(path.resolve(arg)))
    throw new Blocked(
      `"${arg}" is a local file. The Scenario Runner reads and writes Google Sheets only — pass the Google Sheets URL (with #gid=) or spreadsheet ID.`
    );
  const id = (arg.match(/\/d\/([\w-]+)/) || [])[1] || arg;
  if (!/^[\w-]{20,}$/.test(id))
    throw new Blocked(`"${arg}" is not a Google Sheets URL or spreadsheet ID`);
  const gid = (arg.match(/[#&?]gid=(\d+)/) || [])[1];
  return { id, gid };
}

function google() {
  // Test seam: a fake client module (tests/scenario-runner/fake-sheets.js) with the same surface.
  if (process.env.SCENARIO_SHEETS_CLIENT) {
    console.error(
      `WARNING: SCENARIO_SHEETS_CLIENT is set — using ${process.env.SCENARIO_SHEETS_CLIENT}, NOT Google Sheets (tests only)`
    );
    return require(path.resolve(process.env.SCENARIO_SHEETS_CLIENT)).sheets();
  }
  for (const f of [
    'node_modules/googleapis',
    'gcp-oauth.keys.json',
    '.gdrive-server-credentials.json',
  ])
    if (!fs.existsSync(path.join(GDRIVE, f)))
      throw new Blocked(
        `Google auth not set up: .gdrive-mcp/${f} is missing (set up the local gdrive MCP first)`
      );
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8'))
  );
  g.options({ auth });
  return g.sheets('v4');
}

// Turn a Google API / network error into a specific, actionable blocker.
function explain(e) {
  if (e instanceof Blocked) return e.message;
  const code = e.code || e.status || e.response?.status;
  const msg = String(e.message || e);
  if (/invalid_grant|invalid_token|unauthorized/i.test(msg) || code === 401)
    return 'Google auth expired or revoked — re-authorize the local gdrive MCP (.gdrive-mcp/do-auth2.mjs), then retry';
  if (code === 403)
    return 'no access to this spreadsheet — share it with the Google account used by .gdrive-mcp';
  if (code === 404) return 'spreadsheet or tab not found — check the URL / ID';
  if (/ENOTFOUND|ECONNREFUSED|ECONNRESET|ETIMEDOUT|EAI_AGAIN|socket hang up/i.test(msg))
    return `cannot reach the Google Sheets API (${msg.split('\n')[0]})`;
  return null;
}

// Locate columns from the header row (and the Status dropdown when the header is blank).
function mapColumns(header, statusColFromValidation) {
  const find = (re) => header.findIndex((h) => re.test((h || '').trim()));
  const cols = {
    id: find(/^(sr\.?\s*no\.?|scenario\s*id|test\s*case\s*id|id|#)$/i),
    module: find(/^(sub-?\s*)?module$/i),
    type: find(/^(type|(scenario\s*)?category)$/i),
    userStory: find(/^(user\s*stor(y|ies)|story(\s*id)?)$/i),
    testData: find(/^test\s*data$/i),
    layer: find(/^test\s*layer$/i),
    description: find(/description|^(test\s*)?scenario(\s*(title|name))?$/i),
    preconditions: find(/^pre-?\s*conditions?$|^prerequisites?$/i),
    steps: find(/^(test\s*)?steps?(\s+to\s+\w+)?$|^procedure$/i),
    priority: find(/^priority$/i),
    expectations: find(/expect|verification/i),
    status: find(/^status$/i),
    jira: find(/jira/i),
    comment: find(/^comments?$/i),
  };
  if (cols.id < 0) cols.id = 0;
  if (cols.status < 0 && statusColFromValidation >= 0) cols.status = statusColFromValidation;
  if (cols.status < 0)
    throw new Error('Status column not found (no "Status" header and no Pass/Fail dropdown)');
  if (cols.comment < 0) cols.comment = Math.max(header.length, cols.jira + 1, cols.status + 1);
  return cols;
}

async function gsTab(sheets, id, tab) {
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: id,
    fields: 'sheets(properties(sheetId,title,gridProperties))',
  });
  const all = meta.data.sheets.map((s) => s.properties);
  if (tab === undefined || tab === null || tab === '')
    throw new Blocked(
      `No tab given: pass a tab title/gid or a URL with #gid=. Tabs: ${all.map((p) => `${p.title} (${p.sheetId})`).join(', ')}`
    );
  const t = all.find((p) => String(p.sheetId) === String(tab) || p.title === tab);
  if (!t)
    throw new Blocked(
      `Tab "${tab}" not found. Tabs: ${all.map((p) => `${p.title} (${p.sheetId})`).join(', ')}`
    );
  return t;
}

async function load(sheetArg, tab) {
  const src = typeof sheetArg === 'string' ? parseSheetArg(sheetArg) : sheetArg;
  const sheets = google();
  const t = await gsTab(sheets, src.id, tab === '-' ? src.gid : tab);
  const res = await sheets.spreadsheets.get({
    spreadsheetId: src.id,
    ranges: [`'${t.title}'!A1:Z2`],
    includeGridData: true,
    fields: 'sheets(data(rowData(values(dataValidation))))',
  });
  const row2 = res.data.sheets[0].data[0].rowData?.[1]?.values || [];
  const dvCol = row2.findIndex((v) =>
    (v.dataValidation?.condition?.values || []).some((x) => x.userEnteredValue === 'Pass')
  );
  const options =
    dvCol >= 0
      ? row2[dvCol].dataValidation.condition.values.map((x) => x.userEnteredValue)
      : STATUSES;
  const v = await sheets.spreadsheets.values.get({
    spreadsheetId: src.id,
    range: `'${t.title}'!A1:Z${t.gridProperties.rowCount}`,
  });
  const rows = v.data.values || [];
  return { src, sheets, tab: t, rows, cols: mapColumns(rows[0] || [], dvCol), options };
}

const reload = (ctx) => load(ctx.src, String(ctx.tab.sheetId));

async function gsWrite(ctx, cells, headerComment) {
  const sid = ctx.tab.sheetId;
  const cell = (row, col, value, extra = {}) => ({
    updateCells: {
      range: {
        sheetId: sid,
        startRowIndex: row - 1,
        endRowIndex: row,
        startColumnIndex: col,
        endColumnIndex: col + 1,
      },
      rows: [
        { values: [value === null ? {} : { userEnteredValue: { stringValue: value }, ...extra }] },
      ],
      fields:
        value === null
          ? 'userEnteredValue'
          : 'userEnteredValue' +
            (extra.userEnteredFormat
              ? ',userEnteredFormat.wrapStrategy,userEnteredFormat.verticalAlignment'
              : ''),
    },
  });
  const requests = [];
  if (headerComment) {
    const src = ctx.cols.jira >= 0 ? ctx.cols.jira : ctx.cols.status;
    requests.push({
      copyPaste: {
        source: {
          sheetId: sid,
          startRowIndex: 0,
          endRowIndex: 1,
          startColumnIndex: src,
          endColumnIndex: src + 1,
        },
        destination: {
          sheetId: sid,
          startRowIndex: 0,
          endRowIndex: 1,
          startColumnIndex: ctx.cols.comment,
          endColumnIndex: ctx.cols.comment + 1,
        },
        pasteType: 'PASTE_FORMAT',
      },
    });
    requests.push(cell(1, ctx.cols.comment, 'Comments'));
    requests.push({
      updateDimensionProperties: {
        range: {
          sheetId: sid,
          dimension: 'COLUMNS',
          startIndex: ctx.cols.comment,
          endIndex: ctx.cols.comment + 1,
        },
        properties: { pixelSize: 420 },
        fields: 'pixelSize',
      },
    });
  }
  const wrap = { userEnteredFormat: { wrapStrategy: 'WRAP', verticalAlignment: 'TOP' } };
  for (const c of cells) requests.push(cell(c.row, c.col, c.value, c.wrap ? wrap : {}));
  if (requests.length)
    await ctx.sheets.spreadsheets.batchUpdate({
      spreadsheetId: ctx.src.id,
      requestBody: { requests },
    });
}

// Read back the written cells: the write counts only when the sheet shows the new values.
async function verifyCells(ctx, cells) {
  const after = await reload(ctx);
  const at = (row, col) => ((after.rows[row - 1] || [])[col] ?? '').toString();
  const norm = (s) =>
    String(s ?? '')
      .replace(/\r\n/g, '\n')
      .trim();
  return cells
    .filter((c) => norm(at(c.row, c.col)) !== norm(c.value))
    .map((c) => ({ ...c, found: at(c.row, c.col) }));
}

const get = (r, i) => (i >= 0 ? (r[i] || '').toString().trim() : '');
function scenarios(ctx) {
  const { rows, cols } = ctx;
  return rows
    .slice(1)
    .map((r, i) => ({
      row: i + 2,
      id: get(r, cols.id),
      module: get(r, cols.module),
      type: get(r, cols.type),
      userStory: get(r, cols.userStory),
      testData: get(r, cols.testData),
      layer: get(r, cols.layer),
      description: get(r, cols.description),
      preconditions: get(r, cols.preconditions),
      steps: get(r, cols.steps),
      priority: get(r, cols.priority),
      expectations: get(r, cols.expectations),
      status: get(r, cols.status),
      jira: get(r, cols.jira),
      comment: get(r, cols.comment),
    }))
    .filter((s) => s.description);
}

// Rows can move while a run is in progress (someone inserts/deletes a row), so re-resolve each
// result's row from its scenario ID against the sheet as it is right now. An ID that appears on more
// than one row is ambiguous and never written.
function resolveRows(ctx, results) {
  const live = scenarios(ctx);
  const byId = new Map();
  for (const s of live.filter((x) => x.id)) byId.set(s.id, [...(byId.get(s.id) || []), s]);
  const resolved = [];
  const skipped = [];
  const ambiguous = [];
  for (const r of results) {
    const hasId = r.id != null && r.id !== '';
    const hits = hasId ? byId.get(String(r.id)) || [] : live.filter((s) => s.row === r.row);
    if (!hits.length) skipped.push(r.id ?? `row ${r.row}`);
    else if (hits.length > 1) ambiguous.push(`${r.id} (rows ${hits.map((h) => h.row).join(', ')})`);
    else resolved.push({ ...r, row: hits[0].row });
  }
  return { resolved, skipped, ambiguous };
}

async function writeResults(ctx, input) {
  const { resolved: results, skipped, ambiguous } = resolveRows(ctx, input);
  if (skipped.length) console.warn(`Skipped (no longer in the sheet): ${skipped.join(', ')}`);
  if (ambiguous.length)
    console.warn(`Skipped (scenario ID on more than one row): ${ambiguous.join('; ')}`);
  const cells = [];
  for (const r of results) {
    if (!ctx.options.includes(r.status))
      throw new Error(
        `Row ${r.row}: status "${r.status}" not in dropdown (${ctx.options.join(', ')})`
      );
    cells.push({ row: r.row, col: ctx.cols.status, value: r.status });
    // Comments only for non-Pass rows; a Pass clears any earlier comment.
    cells.push(
      r.status === 'Pass' || !r.comment
        ? { row: r.row, col: ctx.cols.comment, value: null }
        : { row: r.row, col: ctx.cols.comment, value: r.comment, wrap: true }
    );
  }
  const headerComment = !/^comments?$/i.test((ctx.rows[0] || [])[ctx.cols.comment] || '');
  await gsWrite(ctx, cells, headerComment);
  const mismatched = cells.length
    ? await verifyCells(
        ctx,
        cells.map((c) => ({ ...c, value: c.value ?? '' }))
      )
    : [];
  return { rows: cells.length / 2, mismatched, skipped, ambiguous };
}

// ---------- approved step updates ----------
const normSteps = (s) =>
  String(s ?? '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');

function flagsDir() {
  return process.env.RUNNER_FLAGS_DIR || path.join(REPO, 'outputs/_system/flags');
}
// Same pattern as .jira-approved: the agent creates the flag only after the user explicitly approves.
// The flag lists the approved scenario IDs (one per line); it is bound to them and consumed by the write.
const approvalFlag = () => path.join(flagsDir(), '.steps-approved');
function approvalMissing(ids) {
  const f = approvalFlag();
  if (!fs.existsSync(f) || Date.now() - fs.statSync(f).mtimeMs >= APPROVAL_MAX_AGE_MS) return ids;
  const ok = new Set(
    fs
      .readFileSync(f, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
  );
  return ids.filter((id) => !ok.has(String(id)));
}

function audit(event, detail) {
  try {
    const dir = process.env.RUNNER_LOG_DIR || path.join(REPO, 'outputs/_system/logs');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${new Date().toISOString().slice(0, 10)}-${AGENT}.jsonl`);
    fs.appendFileSync(
      file,
      JSON.stringify({ ts: new Date().toISOString(), agent: AGENT, event, detail }) + '\n'
    );
  } catch {
    // the run log is best effort; the step-updates.json history is the primary record
  }
}

const saveUpdates = (file, data) => {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
};
const note = (u, status, extra) => {
  u.sheetWrite = { ...(u.sheetWrite || {}), status, at: new Date().toISOString(), ...extra };
  (u.history = u.history || []).push({ at: u.sheetWrite.at, event: `sheet-${status}`, ...extra });
};

// Writes only the Steps cell of approved updates. Each update is re-resolved by scenario ID now, and
// written only if the cell still holds the original steps (or already holds the proposed steps after an
// earlier, uncertain write — then it is verified, not written again).
async function writeSteps(ctx, file, { dryRun }) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  const todo = (data.updates || []).filter(
    (u) => u.approval?.status === 'approved' && u.approval?.at && u.sheetWrite?.status !== 'written'
  );
  const report = { planned: [], written: [], alreadyPresent: [], blocked: [], failed: [] };
  if (!todo.length) return report;
  const live = scenarios(ctx);
  const plan = [];
  for (const u of todo) {
    const hits = live.filter((s) => s.id === String(u.id));
    let why = null;
    if (ctx.cols.steps < 0) why = 'no Steps column in this tab';
    else if (!hits.length) why = 'scenario ID no longer in the sheet';
    else if (hits.length > 1)
      why = `scenario ID on more than one row (${hits.map((h) => h.row).join(', ')})`;
    else if (!u.proposedText) why = 'no proposedText in the update';
    if (!why) {
      const current = normSteps(hits[0].steps);
      if (current === normSteps(u.proposedText)) {
        report.alreadyPresent.push(u.id);
        if (!dryRun) {
          note(u, 'written', {
            row: hits[0].row,
            verified: true,
            detail: 'proposed steps already in the cell (earlier write)',
          });
          u.maintenance = 'Updated successfully';
        }
        continue;
      }
      if (current !== normSteps(u.originalText))
        why = 'Steps cell changed since the proposal — re-read the sheet and re-propose';
    }
    if (why) {
      report.blocked.push(`${u.id}: ${why}`);
      if (!dryRun) {
        note(u, 'blocked', { reason: why });
        u.maintenance = 'Update blocked';
      }
      continue;
    }
    plan.push({ u, row: hits[0].row });
    report.planned.push(`${u.id} -> row ${hits[0].row}, column ${ctx.cols.steps + 1}`);
  }
  if (dryRun) return report;
  const unapproved = plan.length ? approvalMissing(plan.map(({ u }) => u.id)) : [];
  if (unapproved.length)
    throw new Blocked(
      `no fresh step-update approval for ${unapproved.join(', ')} (outputs/_system/flags/.steps-approved must list the approved IDs) — nothing written`
    );
  if (plan.length) fs.rmSync(approvalFlag(), { force: true }); // one approval = one write
  // Persist the in-flight marker first: an interrupted write is visible as "pending" and is verified
  // against the live cell before anything is written again.
  plan.forEach(({ u, row }) => note(u, 'pending', { row }));
  saveUpdates(file, data);
  const cells = plan.map(({ u, row }) => ({
    row,
    col: ctx.cols.steps,
    value: u.proposedText,
    wrap: true,
    id: u.id,
  }));
  if (cells.length) {
    try {
      await gsWrite(ctx, cells, false);
    } catch (e) {
      const reason = explain(e) || String(e.message).split('\n')[0];
      plan.forEach(({ u }) => {
        note(u, 'failed', { reason });
        u.maintenance = 'Update blocked';
        report.failed.push(`${u.id}: ${reason}`);
      });
      saveUpdates(file, data);
      audit('step_update', `write failed for ${plan.map((p) => p.u.id).join(', ')}: ${reason}`);
      return report;
    }
    const bad = await verifyCells(ctx, cells);
    for (const { u, row } of plan) {
      const miss = bad.find((b) => b.id === u.id);
      if (miss) {
        note(u, 'failed', { row, reason: 'read-back did not match the proposed steps' });
        u.maintenance = 'Update blocked';
        report.failed.push(`${u.id}: read-back mismatch at row ${row}`);
      } else {
        note(u, 'written', { row, verified: true });
        u.maintenance = 'Updated successfully';
        report.written.push(`${u.id} (row ${row})`);
      }
    }
  }
  saveUpdates(file, data);
  audit(
    'step_update',
    `written+verified: ${report.written.join(', ') || 'none'}; already present: ${report.alreadyPresent.join(', ') || 'none'}; blocked: ${report.blocked.length}; failed: ${report.failed.length}`
  );
  return report;
}

// Regression scope: a traceability regression-scope-*.json (rtm.js impact --scope) or a comma list of
// scenario IDs. Returns { source, impactId, requested }.
function loadScope(arg) {
  if (!arg) return null;
  if (fs.existsSync(arg)) {
    const j = JSON.parse(fs.readFileSync(arg, 'utf8'));
    if (j.kind !== 'regression-scope' || !Array.isArray(j.scenarios))
      throw new Error(`${arg} is not a regression-scope file (rtm.js impact --scope)`);
    return { source: arg, impactId: j.impactId || null, requested: j.scenarios.map(String) };
  }
  return {
    source: 'ids',
    impactId: null,
    requested: String(arg)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

// Keep only the scoped scenarios; report requested IDs that are not in this tab (never silently dropped).
function applyScope(list, scope) {
  if (!scope) return { scenarios: list, scope: null };
  const want = new Set(scope.requested);
  const kept = list.filter((s) => want.has(String(s.id)));
  const found = new Set(kept.map((s) => String(s.id)));
  const missing = scope.requested.filter((id) => !found.has(id));
  return { scenarios: kept, scope: { ...scope, matched: [...found], missing } };
}

async function main() {
  const raw = process.argv.slice(2);
  const scopeAt = raw.indexOf('--scope');
  const scopeArg = scopeAt >= 0 ? raw[scopeAt + 1] : null;
  if (scopeAt >= 0 && !scopeArg)
    throw new Error('--scope needs a regression-scope file or TS-ID list');
  const args = scopeAt >= 0 ? raw.filter((_, i) => i !== scopeAt && i !== scopeAt + 1) : raw;
  const dryRun = args.includes('--dry-run');
  const [cmd, sheetArg, tab, a, b] = args.filter((x) => x !== '--dry-run');
  if (!cmd || !sheetArg)
    throw new Error('usage: node sheet.js tabs|read|write|steps|jira <sheet> [tab] ...');
  if (cmd === 'tabs') {
    const src = parseSheetArg(sheetArg);
    const meta = await google().spreadsheets.get({
      spreadsheetId: src.id,
      fields: 'sheets(properties(sheetId,title,gridProperties(rowCount)))',
    });
    return meta.data.sheets.forEach((s) =>
      console.log(
        `${s.properties.sheetId}\t${s.properties.title}${String(s.properties.sheetId) === src.gid ? '\t<- linked tab' : ''}`
      )
    );
  }
  const ctx = await load(sheetArg, tab || '-');
  if (cmd === 'read') {
    const scoped = applyScope(scenarios(ctx), loadScope(scopeArg));
    if (scoped.scope && !scoped.scenarios.length)
      throw new Error(
        `none of the ${scoped.scope.requested.length} scoped scenario(s) is in tab "${ctx.tab.title}" — check the tab before running`
      );
    const data = {
      sheet: sheetArg,
      tab: ctx.tab.title,
      gid: ctx.tab.sheetId,
      columns: ctx.cols,
      statusOptions: ctx.options,
      ...(scoped.scope ? { scope: scoped.scope } : {}),
      scenarios: scoped.scenarios,
    };
    if (scoped.scope && scoped.scope.missing.length)
      console.warn(
        `Warning: ${scoped.scope.missing.length} scoped scenario(s) not in this tab: ${scoped.scope.missing.join(', ')} — report them as not run`
      );
    if (a) {
      fs.mkdirSync(path.dirname(path.resolve(a)), { recursive: true });
      fs.writeFileSync(a, JSON.stringify(data, null, 2));
    }
    if (ctx.cols.steps < 0)
      console.warn('Note: no Steps column in this tab — step updates cannot be written back.');
    if (ctx.cols.expectations < 0)
      console.warn(
        'Warning: no Expected Result column in this tab — every scenario has an empty Expected; confirm the tab before running.'
      );
    return console.log(
      a
        ? `${data.scenarios.length} scenarios from "${data.tab}" -> ${a}`
        : JSON.stringify(data, null, 2)
    );
  }
  if (cmd === 'write') {
    const results = JSON.parse(fs.readFileSync(a, 'utf8'));
    const list = Array.isArray(results) ? results : results.results;
    const out = await writeResults(
      ctx,
      list.filter((r) => r.status && r.complete !== false)
    );
    const counts = list.reduce(
      (m, r) => (
        (m[(r.complete !== false && r.status) || 'Not run'] =
          (m[(r.complete !== false && r.status) || 'Not run'] || 0) + 1),
        m
      ),
      {}
    );
    if (out.mismatched.length) {
      console.error(
        `Write NOT verified for ${out.mismatched.length} cell(s): ${out.mismatched.map((m) => `row ${m.row} col ${m.col + 1}`).join(', ')}`
      );
      process.exit(1);
    }
    return console.log(`Updated and verified ${out.rows} rows in "${ctx.tab.title}":`, counts);
  }
  if (cmd === 'steps') {
    const r = await writeSteps(ctx, a, { dryRun });
    console.log(
      `${dryRun ? 'DRY RUN — nothing written.\n' : ''}` +
        [
          ['Planned', r.planned],
          ['Written + verified', r.written],
          ['Already present (verified)', r.alreadyPresent],
          ['Blocked', r.blocked],
          ['Failed', r.failed],
        ]
          .map(([k, v]) => `${k}: ${v.length ? '\n  ' + v.join('\n  ') : 'none'}`)
          .join('\n')
    );
    if (r.failed.length) process.exit(1);
    return;
  }
  if (cmd === 'jira') {
    if (ctx.cols.jira < 0) throw new Error('No JIRA Link column in this tab');
    const cells = [{ row: Number(a), col: ctx.cols.jira, value: b }];
    await gsWrite(ctx, cells, false);
    const bad = await verifyCells(ctx, cells);
    if (bad.length) throw new Error(`Row ${a}: JIRA Link write not verified`);
    return console.log(`Row ${a}: JIRA Link = ${b} (verified)`);
  }
  throw new Error(`Unknown command ${cmd}`);
}

if (require.main === module)
  main().catch((e) => {
    const why = explain(e);
    console.error(why ? `BLOCKED (Google Sheets): ${why}` : `ERROR: ${e.message}`);
    process.exit(1);
  });
module.exports = {
  load,
  scenarios,
  loadScope,
  applyScope,
  writeResults,
  writeSteps,
  resolveRows,
  mapColumns,
  parseSheetArg,
  normSteps,
};
