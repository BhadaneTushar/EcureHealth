// Google Sheet tool for the Requirements agent (Elicitor). Reuses the local .gdrive-mcp OAuth token.
//
//   node rsheet.js tables <requirements-spec.md> <open-questions-log.md>              parse only, no network:
//                                                                                     which tables map to which tab
//   node rsheet.js create <spec.md> <log.md> --title "<title>" [--folder <id>]        NEW sheet, one tab per register
//   node rsheet.js sync   <sheet URL|ID> <spec.md> <log.md> [--dry-run]               edit the SAME sheet in place
//   node rsheet.js read   <sheet URL|ID> [--out <file.json>]                          read-only snapshot of every tab
//                                                                                     (client sheets as sources; stakeholder edits)
//
// The .md files are the canonical record. The sheet mirrors their register tables, one tab per "## N. Heading":
//   spec  → Requirements · Sources · Quality Review · MoSCoW · INVEST · Conflicts · ID Map · Change Log
//   log   → Assumptions · Open Questions
// Other tables (scope counts, summaries) are not synced and are listed by `tables`.
//
// Rows are matched by ID: the first column, or the first two columns when the first repeats in the .md
// (e.g. Quality Review: ID + Check). Headers are matched by name, so column order may differ per sheet.
// sync never deletes rows, columns or tabs — rows missing from the .md are reported, headers missing from the
// sheet are appended as new columns, and only changed cells are written. Values are written RAW (text in a source
// document is never evaluated as a formula). Every create/sync ends with a re-read that must match the .md.

const fs = require('fs');
const path = require('path');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');

// Match order matters ("ID Map & Change Log" holds two tables, told apart by their first header).
const TABS = [
  ['Sources', (h) => h.includes('source register')],
  ['Quality Review', (h) => h.includes('quality review')],
  ['MoSCoW', (h) => h.includes('moscow')],
  ['INVEST', (h) => h.includes('invest')],
  ['Conflicts', (h) => h.includes('conflict')],
  ['ID Map', (h, first) => h.includes('id map') && /former id/i.test(first)],
  ['Change Log', (h, first) => h.includes('change log') && !/former id/i.test(first)],
  ['Assumptions', (h) => h.includes('assumptions log')],
  ['Open Questions', (h) => h.includes('open questions log')],
  ['Requirements', (h) => h === 'requirements'],
];
const ORDER = [
  'Requirements',
  'Sources',
  'Quality Review',
  'MoSCoW',
  'INVEST',
  'Conflicts',
  'Assumptions',
  'Open Questions',
  'ID Map',
  'Change Log',
];

function google() {
  if (!fs.existsSync(GDRIVE + '/.gdrive-server-credentials.json'))
    throw new Error(
      'Google Sheets access unavailable (.gdrive-mcp OAuth token not found) — the .md files remain the record'
    );
  const { google: g } = require(GDRIVE + '/node_modules/googleapis');
  const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
  const c = keys.installed || keys.web;
  const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
  auth.setCredentials(
    JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8'))
  );
  g.options({ auth });
  return { sheets: g.sheets('v4'), drive: g.drive('v3') };
}

const sheetId = (s) => (s.match(/\/d\/([\w-]+)/) || [])[1] || s;
const q = (tab) => `'${tab.replace(/'/g, "''")}'`;
const norm = (v) =>
  String(v == null ? '' : v)
    .replace(/\s+/g, ' ')
    .trim();
const colLetter = (i) => {
  let s = '';
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26))
    s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
const short = (v) => (v.length > 80 ? v.slice(0, 77) + '...' : v);

// ---------- .md parsing ----------

function splitRow(line) {
  const s = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '\\' && s[i + 1] === '|') {
      cur += '|';
      i++;
    } else if (s[i] === '|') {
      cells.push(norm(cur));
      cur = '';
    } else cur += s[i];
  }
  cells.push(norm(cur));
  return cells;
}

// Every pipe table outside code fences, with the "## " heading it sits under.
function parseTables(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let heading = '';
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*```/.test(l)) {
      fence = !fence;
      continue;
    }
    if (fence) continue;
    const m = l.match(/^##\s+(.+)/);
    if (m) {
      heading = m[1].trim();
      continue;
    }
    if (/^\s*\|/.test(l) && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1] || '')) {
      const headers = splitRow(l);
      const rows = [];
      for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) {
        const r = splitRow(lines[i]);
        rows.push(headers.map((_, j) => r[j] || ''));
      }
      i--;
      out.push({ heading, headers, rows });
    }
  }
  return out;
}

// docs = [{ name, text }] → { tabs: [{ name, headers, rows }] in ORDER, skipped: [labels] }
function registers(docs) {
  const found = new Map();
  const skipped = [];
  for (const d of docs) {
    for (const t of parseTables(d.text)) {
      const h = t.heading
        .replace(/^\d+\.\s*/, '')
        .toLowerCase()
        .replace(/-/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const hit = TABS.find(([, test]) => test(h, t.headers[0] || ''));
      if (!hit) {
        skipped.push(`${d.name} › ${t.heading || '(no heading)'}`);
        continue;
      }
      if (found.has(hit[0]))
        throw new Error(
          `Two tables map to tab "${hit[0]}" (${d.name} › ${t.heading}) — keep one table per register`
        );
      found.set(hit[0], { name: hit[0], headers: t.headers, rows: t.rows });
    }
  }
  return { tabs: ORDER.filter((n) => found.has(n)).map((n) => found.get(n)), skipped };
}

const readDocs = (files) =>
  files.map((f) => ({ name: path.basename(f), text: fs.readFileSync(f, 'utf8') }));

// ---------- diff ----------

// md = { headers, rows }; sheet = { headers, rows } or undefined (tab does not exist yet)
function plan(md, sheet) {
  const hk = (h) => norm(h).toLowerCase();
  const headers = sheet ? sheet.headers.map(norm) : [];
  const addHeaders = [];
  const colOf = md.headers.map((h) => {
    let i = headers.findIndex((s) => hk(s) === hk(h));
    if (i < 0) {
      i = headers.length;
      headers.push(h);
      addHeaders.push({ col: i, header: h });
    }
    return i;
  });
  const ids = md.rows.map((r) => r[0]);
  const wide = new Set(ids).size !== ids.length;
  const mdKey = (r) => (wide ? `${norm(r[0])}|${norm(r[1])}` : norm(r[0]));
  const sheetKey = (r) => (wide ? `${norm(r[colOf[0]])}|${norm(r[colOf[1]])}` : norm(r[colOf[0]]));
  const blank = (k) => !k || k === '|';

  const warnings = [];
  const index = new Map();
  (sheet ? sheet.rows : []).forEach((r, i) => {
    const k = sheetKey(r);
    if (blank(k)) return;
    if (index.has(k))
      warnings.push(`sheet has ${k} twice — only row ${index.get(k) + 2} is synced`);
    else index.set(k, i);
  });

  const updates = [];
  const appends = [];
  const seen = new Set();
  for (const r of md.rows) {
    const k = mdKey(r);
    if (blank(k)) {
      warnings.push(`row without ID not synced: ${short(r.join(' | '))}`);
      continue;
    }
    if (seen.has(k)) {
      warnings.push(`${k} appears twice in the .md — second row not synced`);
      continue;
    }
    seen.add(k);
    if (!index.has(k)) {
      appends.push({ key: k, values: r });
      continue;
    }
    const si = index.get(k);
    md.headers.forEach((h, j) => {
      const from = norm((sheet.rows[si] || [])[colOf[j]]);
      const to = norm(r[j]);
      if (from !== to) updates.push({ row: si + 2, col: colOf[j], key: k, header: h, from, to });
    });
  }
  const orphans = [...index.keys()].filter((k) => !seen.has(k));
  return {
    colOf,
    headers,
    addHeaders,
    updates,
    appends,
    orphans,
    warnings,
    nextRow: (sheet ? sheet.rows.length : 0) + 2,
  };
}

const pending = (p) => p.addHeaders.length + p.updates.length + p.appends.length;

function report(name, p, exists) {
  const lines = [
    `Tab ${name}${exists ? '' : ' (new tab)'}: ${p.updates.length} cell update(s), ${p.appends.length} new row(s), ` +
      `${p.addHeaders.length} new column(s)`,
  ];
  for (const a of p.addHeaders) lines.push(`  + column ${colLetter(a.col)} "${a.header}"`);
  for (const u of p.updates)
    lines.push(`  ~ ${u.key} · ${u.header}: "${short(u.from)}" → "${short(u.to)}"`);
  for (const a of p.appends) lines.push(`  + row ${a.key}`);
  if (p.orphans.length)
    lines.push(`  ! in sheet but not in .md (kept, not deleted): ${p.orphans.join(', ')}`);
  for (const w of p.warnings) lines.push(`  ! ${w}`);
  return lines.join('\n');
}

// ---------- sheet I/O ----------

async function snapshot(sheets, spreadsheetId) {
  const meta = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: 'properties.title,sheets.properties(title,sheetId)',
  });
  const props = meta.data.sheets.map((s) => s.properties);
  const res = await sheets.spreadsheets.values.batchGet({
    spreadsheetId,
    ranges: props.map((p) => q(p.title)),
  });
  const tabs = {};
  props.forEach((p, i) => {
    const values = res.data.valueRanges[i].values || [];
    tabs[p.title] = {
      gid: p.sheetId,
      headers: (values[0] || []).map(norm),
      rows: values.slice(1).map((r) => r.map(norm)),
    };
  });
  return { spreadsheetId, title: meta.data.properties.title, tabs };
}

function headerFormat(gid) {
  return [
    {
      repeatCell: {
        range: { sheetId: gid, startRowIndex: 0, endRowIndex: 1 },
        cell: {
          userEnteredFormat: {
            textFormat: { bold: true },
            backgroundColor: { red: 0.9, green: 0.9, blue: 0.9 },
          },
        },
        fields: 'userEnteredFormat(textFormat,backgroundColor)',
      },
    },
    {
      updateSheetProperties: {
        properties: { sheetId: gid, gridProperties: { frozenRowCount: 1 } },
        fields: 'gridProperties.frozenRowCount',
      },
    },
  ];
}

// Value ranges for one tab's plan: new headers, changed cells, appended rows.
function writes(name, p) {
  const data = [];
  for (const a of p.addHeaders)
    data.push({ range: `${q(name)}!${colLetter(a.col)}1`, values: [[a.header]] });
  for (const u of p.updates)
    data.push({ range: `${q(name)}!${colLetter(u.col)}${u.row}`, values: [[u.to]] });
  if (p.appends.length) {
    const rows = p.appends.map((a) => {
      const row = new Array(p.headers.length).fill('');
      a.values.forEach((v, j) => (row[p.colOf[j]] = v));
      return row;
    });
    data.push({ range: `${q(name)}!A${p.nextRow}`, values: rows });
  }
  return data;
}

async function verify(sheets, spreadsheetId, regs) {
  const after = await snapshot(sheets, spreadsheetId);
  const bad = regs.tabs.filter((t) => !after.tabs[t.name] || pending(plan(t, after.tabs[t.name])));
  for (const t of regs.tabs)
    console.log(`verify ${t.name}: ${bad.includes(t) ? 'MISMATCH' : 'OK'} (${t.rows.length} rows)`);
  if (bad.length) {
    process.exitCode = 2;
    console.log(
      `NOT VERIFIED: ${bad.map((t) => t.name).join(', ')} differ from the .md — re-run sync`
    );
  }
  return !bad.length;
}

async function sync(sheets, spreadsheetId, regs, dryRun) {
  const snap = await snapshot(sheets, spreadsheetId);
  const plans = regs.tabs.map((t) => ({
    t,
    p: plan(t, snap.tabs[t.name]),
    exists: !!snap.tabs[t.name],
  }));
  console.log(
    `Sheet: ${snap.title} (https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit)`
  );
  for (const { t, p, exists } of plans) console.log(report(t.name, p, exists));
  const total = plans.reduce((n, { p }) => n + pending(p), 0);
  if (dryRun) return console.log(`DRY RUN — ${total} change(s) planned, nothing written`);
  if (!total) return console.log('No changes — sheet already matches the .md');

  const newTabs = plans.filter((x) => !x.exists).map((x) => x.t.name);
  if (newTabs.length) {
    const res = await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: newTabs.map((title) => ({ addSheet: { properties: { title } } })) },
    });
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: res.data.replies.flatMap((r) => headerFormat(r.addSheet.properties.sheetId)),
      },
    });
  }
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    requestBody: {
      valueInputOption: 'RAW',
      data: plans.flatMap(({ t, p }) => writes(t.name, p)),
    },
  });
  await verify(sheets, spreadsheetId, regs);
}

async function create(sheets, drive, regs, title, folderId) {
  if (!regs.tabs.length) throw new Error('No register tables found in the .md files');
  const res = await sheets.spreadsheets.create({
    requestBody: {
      properties: { title },
      sheets: regs.tabs.map((t, i) => ({ properties: { title: t.name, index: i } })),
    },
  });
  const id = res.data.spreadsheetId;
  if (folderId) {
    const f = await drive.files.get({ fileId: id, fields: 'parents' });
    await drive.files.update({
      fileId: id,
      addParents: folderId,
      removeParents: (f.data.parents || []).join(','),
      fields: 'id',
    });
  }
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId: id,
    requestBody: {
      valueInputOption: 'RAW',
      data: regs.tabs.map((t) => ({ range: `${q(t.name)}!A1`, values: [t.headers, ...t.rows] })),
    },
  });
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: id,
    requestBody: {
      requests: res.data.sheets.flatMap((s) => headerFormat(s.properties.sheetId)),
    },
  });
  console.log(
    `Created: https://docs.google.com/spreadsheets/d/${id}/edit (${regs.tabs.length} tabs)`
  );
  await verify(sheets, id, regs);
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (f) => {
    const i = args.indexOf(f);
    if (i < 0) return undefined;
    const v = args[i + 1];
    args.splice(i, v && !v.startsWith('--') ? 2 : 1);
    return v && !v.startsWith('--') ? v : true;
  };
  const out = flag('--out');
  const title = flag('--title');
  const folder = flag('--folder');
  const dryRun = flag('--dry-run') === true;
  const [cmd, a, b, c] = args;

  if (cmd === 'tables') {
    const regs = registers(readDocs([a, b].filter(Boolean)));
    for (const t of regs.tabs)
      console.log(`${t.name}: ${t.rows.length} row(s) — ${t.headers.join(' | ')}`);
    if (regs.skipped.length) console.log(`Not synced: ${regs.skipped.join('; ')}`);
    return;
  }
  const { sheets, drive } = google();
  if (cmd === 'read') {
    const snap = await snapshot(sheets, sheetId(a));
    if (out) fs.writeFileSync(out, JSON.stringify(snap, null, 2));
    console.log(`Sheet: ${snap.title}`);
    for (const [n, t] of Object.entries(snap.tabs))
      console.log(`  ${n}: ${t.rows.length} row(s) — ${t.headers.join(' | ')}`);
    return out && console.log(`Snapshot written: ${out}`);
  }
  if (cmd === 'create') {
    if (!title || title === true) throw new Error('create needs --title "<title>"');
    return create(sheets, drive, registers(readDocs([a, b])), title, folder);
  }
  if (cmd === 'sync') return sync(sheets, sheetId(a), registers(readDocs([b, c])), dryRun);
  throw new Error(
    'Usage: node rsheet.js tables <spec.md> <log.md> | create <spec.md> <log.md> --title T [--folder ID] | ' +
      'sync <sheet> <spec.md> <log.md> [--dry-run] | read <sheet> [--out f.json]'
  );
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
module.exports = { TABS, ORDER, splitRow, parseTables, registers, plan, writes, colLetter };
