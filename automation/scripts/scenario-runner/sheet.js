// Scenario sheet I/O for the Scenario Runner agent (Google Sheets or local .xlsx).
//
//   node sheet.js tabs  <sheet>                       list tabs (title, gid, rows)
//   node sheet.js read  <sheet> <tab> [out.json]      scenarios as JSON (row, id, description, expectations, status, jira, comment)
//   node sheet.js write <sheet> <tab> <results.json>  write Status + Comments (comment only for non-Pass rows)
//   node sheet.js jira  <sheet> <tab> <row> <KEY>     put a Jira key in the JIRA Link column
//
// <sheet> = Google Sheets URL/ID, or a path to a local .xlsx file.
// <tab>   = tab title or gid (a URL with #gid= also selects the tab when <tab> is "-").
// results.json = [{ row, status: "Pass"|"Fail"|"Unable to Execute"|"Invalid", comment }]
const fs = require('fs');
const path = require('path');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const STATUSES = ['Pass', 'Fail', 'Unable to Execute', 'Invalid'];

function parseSheetArg(arg) {
  if (/\.xlsx$/i.test(arg)) return { kind: 'xlsx', file: path.resolve(arg) };
  const id = (arg.match(/\/d\/([\w-]+)/) || [])[1] || arg;
  const gid = (arg.match(/[#&?]gid=(\d+)/) || [])[1];
  return { kind: 'gsheet', id, gid };
}

function google() {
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

// Locate columns from the header row (and the Status dropdown when the header is blank).
function mapColumns(header, statusColFromValidation) {
  const find = (re) => header.findIndex((h) => re.test((h || '').trim()));
  const cols = {
    id: find(/^(sr\.?\s*no|scenario\s*id|id|#)$/i),
    module: find(/^module$/i),
    type: find(/^type$/i),
    description: find(/description|^(test\s*)?scenario$/i),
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

// ---------- Google Sheets ----------
async function gsTab(sheets, id, tab) {
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: id,
    fields: 'sheets(properties(sheetId,title,gridProperties))',
  });
  const all = meta.data.sheets.map((s) => s.properties);
  const t = all.find((p) => String(p.sheetId) === String(tab) || p.title === tab);
  if (!t)
    throw new Error(
      `Tab "${tab}" not found. Tabs: ${all.map((p) => `${p.title} (${p.sheetId})`).join(', ')}`
    );
  return t;
}

async function gsLoad(src, tab) {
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
  return { sheets, tab: t, rows, cols: mapColumns(rows[0] || [], dvCol), options };
}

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

// ---------- Local .xlsx ----------
function xlLoad(src, tab) {
  const XLSX = require('xlsx');
  const wb = XLSX.readFile(src.file);
  const name =
    wb.SheetNames.find((n) => n === tab) ||
    wb.SheetNames[Number(tab)] ||
    (tab === '-' ? wb.SheetNames[0] : null);
  if (!name) throw new Error(`Tab "${tab}" not found. Tabs: ${wb.SheetNames.join(', ')}`);
  const ws = wb.Sheets[name];
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: false });
  return {
    XLSX,
    wb,
    ws,
    tab: { title: name },
    rows,
    cols: mapColumns(rows[0] || [], -1),
    options: STATUSES,
  };
}

function xlWrite(ctx, cells, headerComment) {
  const { XLSX, ws } = ctx;
  const put = (row, col, value) => {
    const addr = XLSX.utils.encode_cell({ r: row - 1, c: col });
    if (value === null) delete ws[addr];
    else ws[addr] = { t: 's', v: value };
  };
  if (headerComment) put(1, ctx.cols.comment, 'Comments');
  for (const c of cells) put(c.row, c.col, c.value);
  const range = XLSX.utils.decode_range(ws['!ref']);
  range.e.c = Math.max(range.e.c, ctx.cols.comment);
  ws['!ref'] = XLSX.utils.encode_range(range);
  XLSX.writeFile(ctx.wb, ctx.src.file);
}

// ---------- shared ----------
async function load(sheetArg, tab) {
  const src = parseSheetArg(sheetArg);
  const ctx = src.kind === 'xlsx' ? xlLoad(src, tab) : await gsLoad(src, tab);
  ctx.src = src;
  return ctx;
}

function scenarios(ctx) {
  const { rows, cols } = ctx;
  const get = (r, i) => (i >= 0 ? (r[i] || '').toString().trim() : '');
  return rows
    .slice(1)
    .map((r, i) => ({
      row: i + 2,
      id: get(r, cols.id),
      module: get(r, cols.module),
      type: get(r, cols.type),
      description: get(r, cols.description),
      priority: get(r, cols.priority),
      expectations: get(r, cols.expectations),
      status: get(r, cols.status),
      jira: get(r, cols.jira),
      comment: get(r, cols.comment),
    }))
    .filter((s) => s.description);
}

// Rows can move while a run is in progress (someone inserts/deletes a row), so re-resolve each
// result's row from its scenario ID against the sheet as it is right now.
function resolveRows(ctx, results) {
  const live = scenarios(ctx);
  const byId = new Map(live.filter((s) => s.id).map((s) => [s.id, s]));
  const resolved = [];
  const skipped = [];
  for (const r of results) {
    const hit =
      r.id != null && r.id !== '' ? byId.get(String(r.id)) : live.find((s) => s.row === r.row);
    if (!hit) {
      skipped.push(r.id ?? `row ${r.row}`);
      continue;
    }
    resolved.push({ ...r, row: hit.row });
  }
  return { resolved, skipped };
}

async function writeResults(ctx, input) {
  const { resolved: results, skipped } = resolveRows(ctx, input);
  if (skipped.length) console.warn(`Skipped (no longer in the sheet): ${skipped.join(', ')}`);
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
  if (ctx.src.kind === 'xlsx') xlWrite(ctx, cells, headerComment);
  else await gsWrite(ctx, cells, headerComment);
  return cells.length / 2;
}

async function main() {
  const [cmd, sheetArg, tab, a, b] = process.argv.slice(2);
  if (!cmd || !sheetArg)
    throw new Error('usage: node sheet.js tabs|read|write|jira <sheet> [tab] ...');
  if (cmd === 'tabs') {
    const src = parseSheetArg(sheetArg);
    if (src.kind === 'xlsx')
      return console.log(require('xlsx').readFile(src.file).SheetNames.join('\n'));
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
    const data = {
      sheet: sheetArg,
      tab: ctx.tab.title,
      gid: ctx.tab.sheetId,
      columns: ctx.cols,
      statusOptions: ctx.options,
      scenarios: scenarios(ctx),
    };
    if (a) {
      fs.mkdirSync(path.dirname(path.resolve(a)), { recursive: true });
      fs.writeFileSync(a, JSON.stringify(data, null, 2));
    }
    return console.log(
      a
        ? `${data.scenarios.length} scenarios from "${data.tab}" -> ${a}`
        : JSON.stringify(data, null, 2)
    );
  }
  if (cmd === 'write') {
    const results = JSON.parse(fs.readFileSync(a, 'utf8'));
    const list = Array.isArray(results) ? results : results.results;
    const n = await writeResults(
      ctx,
      list.filter((r) => r.status)
    );
    const counts = list.reduce(
      (m, r) => ((m[r.status || 'Not run'] = (m[r.status || 'Not run'] || 0) + 1), m),
      {}
    );
    return console.log(`Updated ${n} rows in "${ctx.tab.title}":`, counts);
  }
  if (cmd === 'jira') {
    if (ctx.cols.jira < 0) throw new Error('No JIRA Link column in this tab');
    const cells = [{ row: Number(a), col: ctx.cols.jira, value: b }];
    if (ctx.src.kind === 'xlsx') xlWrite(ctx, cells, false);
    else await gsWrite(ctx, cells, false);
    return console.log(`Row ${a}: JIRA Link = ${b}`);
  }
  throw new Error(`Unknown command ${cmd}`);
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
module.exports = { load, scenarios, writeResults };
