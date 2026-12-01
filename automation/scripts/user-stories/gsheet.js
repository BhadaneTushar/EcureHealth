// Google Sheet tool for the User Stories agent (Narrator). Reuses the local .gdrive-mcp OAuth token.
//
//   node gsheet.js read   <sheet URL|ID> [--out <baseline.json>]      read-only snapshot of every story tab
//   node gsheet.js create <stories.json>                              create a NEW sheet in the reference layout
//   node gsheet.js apply  <sheet URL|ID> <changes.json> [--dry-run]   apply APPROVED changes in place, then verify
//   node gsheet.js md     <sheet URL|ID | stories.json> [--out <user-stories.md>]
//                                                                     user-stories .md in the SAME format as the sheet
//
// Reference layout (the user-story sheet the client already works in):
//   Overview tab      Module | Description | Required ? | Priority | Client Comments   (portal group rows)
//   Portal tabs       row 1 = Frontend/Backend totals (Retained + New + Modified), row 2 = header:
//                     User Story ID | Category | Capability | User Story | Status | Required? | Priority |
//                     Frontend | Backend | Source Reference | Notes or Change Rationale
//                     Section rows = module name in the first column, everything else blank (grey, white bold).
//                     Stories name the actual role(s) — no collective-role note row.
//   Integrations tab  User Story ID | Capability | User story | Preferred Vendors | Required? | Priority |
//                     BE Hours | Client comments | Source Reference | Notes or Change Rationale
// No Sr. No column in a new sheet — User Story ID is the identifier. An existing sheet's Sr. No is kept.
// The traceability fields (TRACE_KEYS): User Story ID is always the FIRST column; Source Reference (document /
// section and, for calls, meeting name + date — one column) and Notes or Change Rationale follow the last column.
//
// Existing sheets are read by header NAME, not position — headers vary between tabs ("#" / "Sr. No",
// "status" / "Status", "Figma " / "Figma Link"), so every header is mapped to a logical key (ALIASES).
// Tabs without a story header (Milestones, Data Migration, ...) are skipped and never touched.
//
// stories.json (create) = {
//   title, folderId?,
//   overview?:     { rows: [{ group } | { module, description, required, priority, comments }] },
//   tabs:          [{ name, rows: [{ section } | { storyId, category, capability, userStory, status, required,
//                     priority, frontend, backend, sourceRef, notes }] }],
//   integrations?: { rows: [{ storyId, capability, userStory, vendors, required, priority, backend, comments,
//                     sourceRef, notes }] }
// }
//
// changes.json (apply) = { changes: [
//   { op: "addColumn",  tab, key: "storyId", before?: "srNo", header? },             // skipped if it exists
//   { op: "modify",     tab, match: { row: 14 } | { storyId } | { capability, ... }, expect?: {...}, set: {...} },
//   { op: "add",        tab, section: "Homework" | after: { match }, values: {...} },
//   { op: "addSection", tab, name, after?: "<section name>" },                        // default: end of tab
//   { op: "delete",     tab, match, expect?, confirmDelete: true }                     // row deletion
// ]}
// Safety: every op is validated against the live sheet BEFORE any write (match must hit exactly one row,
// `expect` must equal the current cells, dropdown values must exist in the column's dropdown, delete needs
// confirmDelete). New rows copy format + dropdowns from an existing story row, so validation is preserved.
// Only the cells named in `set` / `values` are written. Removal is normally a modify with status "Removed";
// physical deletion is a separate, explicitly confirmed op. After writing, the sheet is re-read and every
// op is verified — exit 1 if any check fails.
const fs = require('fs');
const path = require('path');

const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');

const ALIASES = {
  srNo: ['sr. no', 'sr.no', 'sr no', '#', 's.no', 's. no'],
  category: ['category', 'epic'],
  capability: ['capability'],
  userStory: ['user story'],
  status: ['status'],
  required: ['required?', 'required'],
  priority: ['priority'],
  frontend: ['frontend', 'fe', 'fe hours'],
  backend: ['backend', 'be', 'be hours'],
  figma: ['figma link', 'figma', 'design link'],
  comments: ['design comments', 'client comments', 'comments'],
  module: ['module'],
  description: ['description', 'point to discuss'],
  vendors: ['preferred vendors'],
  storyId: ['user story id', 'story id'],
  legacyId: ['legacy id', 'legacy story id'],
  sourceRef: ['source reference', 'source'],
  meetingRef: [
    'meeting / call reference',
    'meeting or call reference',
    'meeting reference',
    'call reference',
  ],
  designRef: [
    'design or prototype reference',
    'design / prototype reference',
    'prototype reference',
    'design reference',
  ],
  notes: ['notes or change rationale', 'notes / change rationale', 'change rationale', 'notes'],
};
// The traceability fields — always present in a new sheet; proposed (addColumn) for an existing one.
const TRACE_KEYS = ['storyId', 'sourceRef', 'notes'];
const HEADER_OF = {
  storyId: 'User Story ID',
  legacyId: 'Legacy ID',
  sourceRef: 'Source Reference',
  meetingRef: 'Meeting or Call Reference',
  designRef: 'Design or Prototype Reference',
  notes: 'Notes or Change Rationale',
  figma: 'Figma Link',
  comments: 'Design Comments',
};
const ID_COLUMN = ['storyId', HEADER_OF.storyId, 140];
const REF_COLUMNS = [
  ['sourceRef', HEADER_OF.sourceRef, 300],
  ['notes', HEADER_OF.notes, 280],
];
const DROPDOWN_KEYS = ['status', 'required', 'priority'];

const LAYOUTS = {
  overview: {
    headerRow: 1,
    font: 10,
    freeze: [1, 0],
    columns: [
      ['module', 'Module', 237],
      ['description', 'Description', 560],
      ['required', 'Required ?', 100],
      ['priority', 'Priority', 130],
      ['comments', 'Client Comments', 320],
    ],
    dropdowns: {
      required: ['Yes', 'No', 'Not yet'],
      priority: ['Must Have', 'Should Have', 'Nice to Have'],
    },
  },
  portal: {
    headerRow: 2,
    font: 12,
    freeze: [2, 3],
    columns: [
      ID_COLUMN,
      ['category', 'Category', 147],
      ['capability', 'Capability', 240],
      ['userStory', 'User Story', 600],
      ['status', 'Status', 110],
      ['required', 'Required?', 90],
      ['priority', 'Priority', 120],
      ['frontend', 'Frontend', 75],
      ['backend', 'Backend', 75],
      ...REF_COLUMNS,
    ],
    dropdowns: {
      status: ['Retained', 'Removed', 'Modified', 'New', 'TBD', 'Covered'],
      required: ['Yes', 'No'],
      priority: ['Must Have', 'Should Have', 'Nice to Have'],
    },
  },
  integrations: {
    headerRow: 2,
    font: 11,
    freeze: [2, 0],
    columns: [
      ID_COLUMN,
      ['capability', 'Capability', 186],
      ['userStory', 'User story', 333],
      ['vendors', 'Preferred Vendors', 200],
      ['required', 'Required?', 100],
      ['priority', 'Priority', 130],
      ['backend', 'BE Hours', 96],
      ['comments', 'Client comments', 260],
      ...REF_COLUMNS,
    ],
    dropdowns: {
      required: ['Yes', 'No', 'TBD'],
      priority: ['Must Have', 'Should Have', 'Nice to Have'],
    },
  },
};
const WRAP_KEYS = [
  'module',
  'description',
  'category',
  'capability',
  'userStory',
  'comments',
  'sourceRef',
  'meetingRef',
  'designRef',
  'notes',
  'vendors',
];

const rgb = (hex) => ({
  red: parseInt(hex.slice(1, 3), 16) / 255,
  green: parseInt(hex.slice(3, 5), 16) / 255,
  blue: parseInt(hex.slice(5, 7), 16) / 255,
});
const HEADER_BG = rgb('#A4C2F4');
const TOTALS_BG = rgb('#D9EAD3');
const SECTION_BG = rgb('#999999');
const WHITE = rgb('#FFFFFF');

function google() {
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
const colLetter = (i) =>
  (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') +
  String.fromCharCode(65 + (i % 26));
const q = (tab) => `'${tab.replace(/'/g, "''")}'`;
const norm = (v) =>
  String(v == null ? '' : v)
    .replace(/\s+/g, ' ')
    .trim();
const normHeader = (h) => norm(h).toLowerCase().replace(/\s+\?/g, '?');
const gridRange = (sheetId, r0, r1, c0, c1) => ({
  sheetId,
  startRowIndex: r0,
  endRowIndex: r1,
  startColumnIndex: c0,
  endColumnIndex: c1,
});

function headerKey(h) {
  const n = normHeader(h);
  return Object.keys(ALIASES).find((k) => ALIASES[k].includes(n));
}

// Header row = first of the top 5 rows with >= 2 known headers incl. a story/module column.
function findHeader(grid) {
  for (let r = 0; r < Math.min(5, grid.length); r++) {
    const cols = {};
    (grid[r] || []).forEach((h, c) => {
      const k = headerKey(h);
      if (k && cols[k] == null) cols[k] = c;
    });
    const n = Object.keys(cols).length;
    if (n >= 2 && (cols.userStory != null || cols.capability != null || cols.module != null))
      return { row: r, cols };
  }
  return null;
}

// Classify body rows: story (has capability/user story), section (module name in Sr. No only),
// group (Overview portal row), other (totals, notes) — and carry the current section name.
function classify(grid, header) {
  const { cols } = header;
  const cell = (row, k) => (cols[k] == null ? '' : norm(row[cols[k]]));
  const rows = [];
  let section = '';
  for (let r = header.row + 1; r < grid.length; r++) {
    const row = grid[r] || [];
    if (!row.some((v) => norm(v))) continue;
    const values = {};
    for (const k of Object.keys(cols)) values[k] = cell(row, k);
    let type = 'other';
    if (cols.module != null) {
      const noNumber = cols.srNo != null ? !values.srNo : !values.description;
      if (values.module && noNumber && !values.required && !values.priority) type = 'group';
      else if (values.module) type = 'story';
    } else if (values.userStory || values.capability) type = 'story';
    else {
      // Section row = the module name is the only filled cell, in the User Story ID or Sr. No column.
      const filled = Object.keys(values).filter((k) => values[k]);
      if (filled.length === 1 && (filled[0] === 'storyId' || filled[0] === 'srNo'))
        type = 'section';
    }
    const name =
      type === 'section' ? values.storyId || values.srNo : type === 'group' ? values.module : '';
    if (name) section = name;
    rows.push({ row: r + 1, type, section: type === 'story' ? section : '', name, values });
  }
  return rows;
}

async function snapshot(sheets, spreadsheetId, only) {
  const meta = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: 'properties.title,sheets.properties(sheetId,title,index,gridProperties)',
  });
  const tabs = [];
  for (const s of meta.data.sheets) {
    const p = s.properties;
    if (only && p.title !== only) continue;
    const res = await sheets.spreadsheets.get({
      spreadsheetId,
      ranges: [q(p.title)],
      fields: 'sheets(data(rowData(values(formattedValue,dataValidation))))',
    });
    const rowData = (res.data.sheets[0].data[0] || {}).rowData || [];
    const grid = rowData.map((rd) => (rd.values || []).map((v) => (v && v.formattedValue) || ''));
    const header = findHeader(grid);
    if (!header) {
      tabs.push({ name: p.title, gid: p.sheetId, story: false });
      continue;
    }
    // A column's dropdown = its most common ONE_OF_LIST rule; other rules are reported as variants
    // (copy-pasted cells often carry a neighbouring column's dropdown).
    const dropdowns = {};
    const dropdownVariants = {};
    for (const k of DROPDOWN_KEYS) {
      const c = header.cols[k];
      if (c == null) continue;
      const lists = {};
      rowData.slice(header.row + 1).forEach((rd) => {
        const dv = ((rd.values || [])[c] || {}).dataValidation;
        if (dv && dv.condition && dv.condition.type === 'ONE_OF_LIST') {
          const l = (dv.condition.values || []).map((v) => v.userEnteredValue).join('|');
          lists[l] = (lists[l] || 0) + 1;
        }
      });
      const ranked = Object.entries(lists).sort((x, y) => y[1] - x[1]);
      if (!ranked.length) continue;
      dropdowns[k] = ranked[0][0].split('|');
      if (ranked.length > 1) dropdownVariants[k] = Object.fromEntries(ranked.slice(1));
    }
    tabs.push({
      name: p.title,
      gid: p.sheetId,
      story: true,
      columnCount: p.gridProperties.columnCount,
      headerRow: header.row + 1,
      columns: Object.fromEntries(
        Object.entries(header.cols).map(([k, c]) => [
          k,
          { index: c, letter: colLetter(c), header: grid[header.row][c] },
        ])
      ),
      lastHeaderIndex: grid[header.row].reduce((m, v, i) => (norm(v) ? i : m), -1),
      dropdowns,
      dropdownVariants,
      rows: classify(grid, header),
    });
  }
  return { title: meta.data.properties.title, spreadsheetId, tabs };
}

// ---------- read ----------

function readSummary(snap) {
  const lines = [`${snap.title}`];
  for (const t of snap.tabs) {
    if (!t.story) {
      lines.push(`  ${t.name}: skipped (no user-story header)`);
      continue;
    }
    const stories = t.rows.filter((r) => r.type === 'story');
    const byStatus = {};
    stories.forEach((r) => {
      const s = r.values.status || '(blank)';
      byStatus[s] = (byStatus[s] || 0) + 1;
    });
    const missing = TRACE_KEYS.filter((k) => !t.columns[k]);
    const offList = Object.keys(byStatus).filter(
      (s) => t.dropdowns.status && s !== '(blank)' && !t.dropdowns.status.includes(s)
    );
    lines.push(
      `  ${t.name}: ${stories.length} stories, ${t.rows.filter((r) => r.type === 'section' || r.type === 'group').length} sections` +
        (t.columns.status ? ` | status ${JSON.stringify(byStatus)}` : '') +
        (t.dropdowns.status ? ` | status dropdown [${t.dropdowns.status.join(', ')}]` : '') +
        (offList.length ? ` | values not in dropdown: ${offList.join(', ')}` : '') +
        (Object.keys(t.dropdownVariants).length
          ? ` | inconsistent dropdowns: ${Object.entries(t.dropdownVariants)
              .map(([k, v]) => `${k} ${Object.values(v).reduce((a, b) => a + b, 0)} cells`)
              .join(', ')}`
          : '') +
        (missing.length && t.columns.userStory ? ` | no column: ${missing.join(', ')}` : '')
    );
  }
  return lines.join('\n');
}

// ---------- apply ----------

function matchRows(tab, match) {
  if (match.row != null) return tab.rows.filter((r) => r.row === Number(match.row));
  return tab.rows.filter(
    (r) =>
      r.type === 'story' &&
      Object.entries(match).every(
        ([k, v]) => (k === 'section' ? norm(r.section) : r.values[k]) === norm(v)
      )
  );
}

const fingerprint = (r) =>
  ['section', 'category', 'capability', 'userStory', 'srNo']
    .map((k) => (k === 'section' ? r.section : r.values[k] || ''))
    .join('\u0001');

function sectionEnd(tab, name) {
  const idx = tab.rows.findIndex(
    (r) => (r.type === 'section' || r.type === 'group') && norm(r.name) === norm(name)
  );
  if (idx < 0) return null;
  let last = tab.rows[idx].row;
  for (let i = idx + 1; i < tab.rows.length; i++) {
    const r = tab.rows[i];
    if (r.type === 'section' || r.type === 'group') break;
    if (r.type === 'story') last = r.row;
  }
  return last;
}

function lastContentRow(tab) {
  const body = tab.rows.filter((r) => r.type !== 'other');
  return body.length ? body[body.length - 1].row : tab.headerRow;
}

// Validate every op against the current snapshot; returns a list of problems (empty = safe to write).
function validate(snap, changes) {
  const problems = [];
  const added = {};
  const touched = new Set();
  changes.forEach((ch, i) => {
    const at = `#${i + 1} ${ch.op} [${ch.tab}]`;
    const tab = snap.tabs.find((t) => t.name === ch.tab);
    if (!tab) return problems.push(`${at}: tab not found`);
    if (!tab.story) return problems.push(`${at}: not a user-story tab`);
    const keys = new Set([...Object.keys(tab.columns), ...(added[tab.name] || [])]);
    const checkValues = (vals) => {
      for (const [k, v] of Object.entries(vals || {})) {
        if (!keys.has(k))
          problems.push(`${at}: column "${k}" not in tab (add it with an addColumn op first)`);
        const list = tab.dropdowns[k];
        if (list && norm(v) && !list.includes(norm(v)))
          problems.push(`${at}: "${v}" is not a ${k} dropdown value [${list.join(', ')}]`);
      }
    };
    const one = (match) => {
      const hits = matchRows(tab, match || {});
      if (hits.length !== 1)
        problems.push(
          `${at}: match ${JSON.stringify(match)} hit ${hits.length} rows (need exactly 1)`
        );
      return hits[0];
    };
    const expectOk = (row) => {
      for (const [k, v] of Object.entries(ch.expect || {}))
        if (norm(row.values[k]) !== norm(v))
          problems.push(
            `${at}: row ${row.row} ${k} is "${row.values[k]}", expected "${v}" — sheet changed, re-read`
          );
    };
    if (ch.op === 'addColumn') {
      if (!ALIASES[ch.key]) problems.push(`${at}: unknown column key "${ch.key}"`);
      if (ch.before && !keys.has(ch.before))
        problems.push(`${at}: "before" column "${ch.before}" not in tab`);
      (added[tab.name] = added[tab.name] || []).push(ch.key);
    } else if (ch.op === 'modify' || ch.op === 'delete') {
      const row = one(ch.match);
      if (!row) return;
      expectOk(row);
      const id = `${tab.name}:${row.row}`;
      if (touched.has(id))
        problems.push(`${at}: row ${row.row} is targeted by more than one modify/delete op`);
      touched.add(id);
      if (ch.op === 'modify') {
        if (!ch.set || !Object.keys(ch.set).length) problems.push(`${at}: nothing to set`);
        checkValues(ch.set);
      } else if (ch.confirmDelete !== true)
        problems.push(`${at}: delete needs "confirmDelete": true (user-approved)`);
      ch._fp = fingerprint(row);
      ch._row = row.row;
    } else if (ch.op === 'add') {
      if (ch.section == null && !ch.after) problems.push(`${at}: give "section" or "after"`);
      if (
        ch.section != null &&
        sectionEnd(tab, ch.section) == null &&
        !changes.some(
          (c) => c.op === 'addSection' && c.tab === ch.tab && norm(c.name) === norm(ch.section)
        )
      )
        problems.push(`${at}: section "${ch.section}" not found`);
      if (ch.after) {
        const row = one(ch.after);
        if (row) ch._afterFp = fingerprint(row);
      }
      checkValues(ch.values);
    } else if (ch.op === 'addSection') {
      if (!norm(ch.name)) problems.push(`${at}: section name missing`);
      if (sectionEnd(tab, ch.name) != null)
        problems.push(`${at}: section "${ch.name}" already exists`);
      if (ch.after && sectionEnd(tab, ch.after) == null)
        problems.push(`${at}: section "${ch.after}" not found`);
    } else problems.push(`${at}: unknown op`);
  });
  return problems;
}

async function writeCells(sheets, spreadsheetId, tab, rowNum, vals) {
  const data = Object.entries(vals).map(([k, v]) => ({
    range: `${q(tab.name)}!${tab.columns[k].letter}${rowNum}`,
    values: [[v == null ? '' : v]],
  }));
  if (data.length)
    await sheets.spreadsheets.values.batchUpdate({
      spreadsheetId,
      requestBody: { valueInputOption: 'USER_ENTERED', data },
    });
}

// Insert an empty row after `afterRow` (1-based) and copy format + dropdowns from `templateRow`.
async function insertRow(sheets, spreadsheetId, tab, afterRow, templateRow) {
  const idx = afterRow; // 0-based index of the new row
  const tpl = templateRow - 1 >= idx ? templateRow : templateRow - 1; // 0-based after the shift
  const width = Math.max(tab.columnCount, tab.lastHeaderIndex + 1);
  const src = gridRange(tab.gid, tpl, tpl + 1, 0, width);
  const dst = gridRange(tab.gid, idx, idx + 1, 0, width);
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    requestBody: {
      requests: [
        {
          insertDimension: {
            range: { sheetId: tab.gid, dimension: 'ROWS', startIndex: idx, endIndex: idx + 1 },
            inheritFromBefore: true,
          },
        },
        { copyPaste: { source: src, destination: dst, pasteType: 'PASTE_FORMAT' } },
        { copyPaste: { source: src, destination: dst, pasteType: 'PASTE_DATA_VALIDATION' } },
      ],
    },
  });
  return idx + 1;
}

async function applyOp(sheets, spreadsheetId, ch, snap) {
  const tab = snap.tabs.find((t) => t.name === ch.tab);
  if (ch.op === 'addColumn') {
    if (tab.columns[ch.key]) return `exists as "${tab.columns[ch.key].header}"`;
    // Default: right after the last header; `before: "<key>"` inserts a column in front of that one.
    const before = ch.before && tab.columns[ch.before];
    const c = before ? before.index : tab.lastHeaderIndex + 1;
    const lastRow = tab.rows.length ? tab.rows[tab.rows.length - 1].row : tab.headerRow;
    const target = gridRange(tab.gid, 0, lastRow, c, c + 1);
    const requests = [];
    if (before)
      requests.push({
        insertDimension: {
          range: { sheetId: tab.gid, dimension: 'COLUMNS', startIndex: c, endIndex: c + 1 },
          inheritFromBefore: c > 0,
        },
      });
    else if (c >= tab.columnCount)
      requests.push({ appendDimension: { sheetId: tab.gid, dimension: 'COLUMNS', length: 1 } });
    // PASTE_FORMAT also copies data validation — clear it so the new text column has no dropdown.
    requests.push({
      copyPaste: {
        source: gridRange(tab.gid, 0, lastRow, c - 1, c),
        destination: target,
        pasteType: 'PASTE_FORMAT',
      },
    });
    requests.push({ setDataValidation: { range: target } });
    requests.push({
      updateDimensionProperties: {
        range: { sheetId: tab.gid, dimension: 'COLUMNS', startIndex: c, endIndex: c + 1 },
        properties: { pixelSize: 220 },
        fields: 'pixelSize',
      },
    });
    await sheets.spreadsheets.batchUpdate({ spreadsheetId, requestBody: { requests } });
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${q(tab.name)}!${colLetter(c)}${tab.headerRow}`,
      valueInputOption: 'RAW',
      requestBody: { values: [[ch.header || HEADER_OF[ch.key] || ch.key]] },
    });
    return `added "${ch.header || HEADER_OF[ch.key] || ch.key}" at ${colLetter(c)}`;
  }
  if (ch.op === 'modify') {
    await writeCells(sheets, spreadsheetId, tab, ch._row, ch.set);
    return `row ${ch._row} updated (${Object.keys(ch.set).join(', ')})`;
  }
  const stories = tab.rows.filter((r) => r.type === 'story');
  if (ch.op === 'add') {
    let after;
    if (ch.after) {
      const hit = tab.rows.filter((r) => fingerprint(r) === ch._afterFp);
      if (hit.length !== 1)
        throw new Error(`anchor row for add not unique after earlier changes (${hit.length})`);
      after = hit[0].row;
    } else after = sectionEnd(tab, ch.section);
    const near = stories.filter((r) => r.row <= after).pop() || stories[0];
    if (!near) throw new Error('no existing story row to copy format/dropdowns from');
    const rowNum = await insertRow(sheets, spreadsheetId, tab, after, near.row);
    await writeCells(sheets, spreadsheetId, tab, rowNum, ch.values);
    return `row ${rowNum} added`;
  }
  if (ch.op === 'addSection') {
    const after = ch.after ? sectionEnd(tab, ch.after) : lastContentRow(tab);
    const tpl = tab.rows.find((r) => r.type === 'section' || r.type === 'group') || stories[0];
    const rowNum = await insertRow(sheets, spreadsheetId, tab, after, tpl.row);
    // Section name goes in the first of User Story ID / Sr. No (Overview: Module).
    const key =
      ['storyId', 'srNo']
        .filter((k) => tab.columns[k])
        .sort((a, b) => tab.columns[a].index - tab.columns[b].index)[0] || 'module';
    await writeCells(sheets, spreadsheetId, tab, rowNum, { [key]: ch.name });
    return `section row ${rowNum} added`;
  }
  if (ch.op === 'delete') {
    const hit = tab.rows.filter((r) => fingerprint(r) === ch._fp);
    if (hit.length !== 1)
      throw new Error(`row to delete not unique after earlier changes (${hit.length})`);
    const i = hit[0].row - 1;
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            deleteDimension: {
              range: { sheetId: tab.gid, dimension: 'ROWS', startIndex: i, endIndex: i + 1 },
            },
          },
        ],
      },
    });
    return `row ${i + 1} deleted`;
  }
}

function verify(before, after, changes) {
  return changes.map((ch, i) => {
    const tab = after.tabs.find((t) => t.name === ch.tab);
    const has = (vals) =>
      tab.rows.filter((r) => Object.entries(vals).every(([k, v]) => norm(r.values[k]) === norm(v)))
        .length;
    let ok;
    if (ch.op === 'addColumn') ok = !!tab.columns[ch.key];
    else if (ch.op === 'modify') ok = has(ch.set) >= 1;
    else if (ch.op === 'add') ok = has(ch.values) >= 1;
    else if (ch.op === 'addSection') ok = sectionEnd(tab, ch.name) != null;
    else if (ch.op === 'delete') {
      const count = (t) => t.rows.filter((r) => fingerprint(r) === ch._fp).length;
      ok = count(tab) === count(before.tabs.find((t) => t.name === ch.tab)) - 1;
    }
    return `  ${ok ? 'OK  ' : 'FAIL'} #${i + 1} ${ch.op} [${ch.tab}]`;
  });
}

// Execution order keeps row numbers valid: columns, then in-place modifies, then inserts, then deletes.
const ORDER = { addColumn: 0, modify: 1, addSection: 2, add: 3, delete: 4 };

async function apply(sheets, spreadsheetId, changes, dryRun) {
  const before = await snapshot(sheets, spreadsheetId);
  const problems = validate(before, changes);
  const plan = changes.map(
    (ch, i) =>
      `  #${i + 1} ${ch.op} [${ch.tab}]` +
      (ch._row ? ` row ${ch._row}` : '') +
      (ch.section ? ` -> section "${ch.section}"` : '') +
      (ch.name ? ` "${ch.name}"` : '')
  );
  if (problems.length) {
    console.log(
      `Plan (${changes.length} ops):\n${plan.join('\n')}\nBLOCKED — nothing written:\n  ${problems.join('\n  ')}`
    );
    process.exit(2);
  }
  if (dryRun)
    return console.log(
      `Dry run OK — ${changes.length} ops validated, nothing written:\n${plan.join('\n')}`
    );
  const ordered = changes
    .map((ch, i) => ({ ch, i }))
    .sort((a, b) => ORDER[a.ch.op] - ORDER[b.ch.op] || a.i - b.i);
  const log = [];
  for (const { ch, i } of ordered) {
    const snap = await snapshot(sheets, spreadsheetId, ch.tab);
    log.push(`  #${i + 1} ${ch.op} [${ch.tab}]: ${await applyOp(sheets, spreadsheetId, ch, snap)}`);
  }
  const after = await snapshot(sheets, spreadsheetId);
  const checks = verify(before, after, changes);
  console.log(`Applied:\n${log.join('\n')}\nVerification (re-read):\n${checks.join('\n')}`);
  console.log(`https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`);
  if (checks.some((c) => c.includes('FAIL'))) process.exit(1);
}

// ---------- create ----------

function layoutValues(kind, spec) {
  const L = LAYOUTS[kind];
  const keys = L.columns.map((c) => c[0]);
  const col = (k) => colLetter(keys.indexOf(k));
  const values = [];
  if (kind === 'portal') {
    const top = keys.map(() => '');
    for (const k of ['frontend', 'backend'])
      top[keys.indexOf(k)] = ['Retained', 'New', 'Modified']
        .map((s) => `SUMIF(${col('status')}3:${col('status')}, "${s}", ${col(k)}3:${col(k)})`)
        .join(' + ')
        .replace(/^/, '=');
    values.push(top);
  } else if (kind === 'integrations') {
    const top = keys.map(() => '');
    top[keys.indexOf('backend')] =
      `=SUMIF(${col('required')}3:${col('required')}, "Yes", ${col('backend')}3:${col('backend')})`;
    values.push(top);
  }
  values.push(L.columns.map((c) => c[1]));
  const types = [];
  for (const r of spec.rows) {
    if (r.section != null) {
      values.push(keys.map((k, i) => (i === 0 ? r.section : '')));
      types.push('section');
    } else if (r.group != null) {
      values.push(keys.map((k) => (k === 'module' ? r.group : '')));
      types.push('section');
    } else {
      values.push(keys.map((k) => (r[k] == null ? '' : r[k])));
      types.push('story');
    }
  }
  return { values, types };
}

function layoutFormat(gid, kind, types) {
  const L = LAYOUTS[kind];
  const keys = L.columns.map((c) => c[0]);
  const n = keys.length;
  const hr = L.headerRow - 1;
  const body0 = L.headerRow;
  const end = body0 + types.length;
  const text = (bold, size, fg) => ({
    textFormat: {
      bold,
      fontSize: size,
      fontFamily: 'Calibri',
      foregroundColor: fg || rgb('#000000'),
    },
  });
  const req = [
    {
      updateSheetProperties: {
        properties: {
          sheetId: gid,
          gridProperties: { frozenRowCount: L.freeze[0], frozenColumnCount: L.freeze[1] },
        },
        fields: 'gridProperties.frozenRowCount,gridProperties.frozenColumnCount',
      },
    },
    {
      repeatCell: {
        range: gridRange(gid, 0, Math.max(end, body0 + 1), 0, n),
        cell: { userEnteredFormat: { ...text(false, L.font), verticalAlignment: 'TOP' } },
        fields: 'userEnteredFormat(textFormat,verticalAlignment)',
      },
    },
    {
      repeatCell: {
        range: gridRange(gid, hr, hr + 1, 0, n),
        cell: {
          userEnteredFormat: {
            ...text(true, L.font),
            backgroundColor: HEADER_BG,
            wrapStrategy: 'WRAP',
          },
        },
        fields: 'userEnteredFormat(textFormat,backgroundColor,wrapStrategy)',
      },
    },
  ];
  if (hr > 0)
    req.push({
      repeatCell: {
        range: gridRange(gid, 0, hr, 0, n),
        cell: { userEnteredFormat: { backgroundColor: TOTALS_BG, wrapStrategy: 'WRAP' } },
        fields: 'userEnteredFormat(backgroundColor,wrapStrategy)',
      },
    });
  L.columns.forEach(([k, , w], c) => {
    req.push({
      updateDimensionProperties: {
        range: { sheetId: gid, dimension: 'COLUMNS', startIndex: c, endIndex: c + 1 },
        properties: { pixelSize: w },
        fields: 'pixelSize',
      },
    });
    if (WRAP_KEYS.includes(k))
      req.push({
        repeatCell: {
          range: gridRange(gid, body0, end, c, c + 1),
          cell: { userEnteredFormat: { wrapStrategy: 'WRAP' } },
          fields: 'userEnteredFormat.wrapStrategy',
        },
      });
  });
  types.forEach((t, i) => {
    if (t === 'section')
      req.push({
        repeatCell: {
          range: gridRange(gid, body0 + i, body0 + i + 1, 0, n),
          cell: {
            userEnteredFormat: { ...text(true, L.font, WHITE), backgroundColor: SECTION_BG },
          },
          fields: 'userEnteredFormat(textFormat,backgroundColor)',
        },
      });
  });
  // Dropdowns only on story rows (consecutive runs), never on section rows.
  for (const [k, list] of Object.entries(L.dropdowns)) {
    const c = keys.indexOf(k);
    let start = null;
    types.concat(['end']).forEach((t, i) => {
      if (t === 'story' && start == null) start = i;
      if (t !== 'story' && start != null) {
        req.push({
          setDataValidation: {
            range: gridRange(gid, body0 + start, body0 + i, c, c + 1),
            rule: {
              condition: {
                type: 'ONE_OF_LIST',
                values: list.map((v) => ({ userEnteredValue: v })),
              },
              showCustomUi: true,
              strict: true,
            },
          },
        });
        start = null;
      }
    });
  }
  return req;
}

async function create(sheets, drive, data) {
  const tabs = [];
  if (data.overview) tabs.push({ kind: 'overview', name: 'Overview', spec: data.overview });
  for (const t of data.tabs || []) tabs.push({ kind: 'portal', name: t.name, spec: t });
  if (data.integrations)
    tabs.push({ kind: 'integrations', name: 'Integrations', spec: data.integrations });
  if (!tabs.length) throw new Error('stories.json has no overview, tabs or integrations');
  const res = await sheets.spreadsheets.create({
    requestBody: {
      properties: { title: data.title || 'User Stories' },
      sheets: tabs.map((t, i) => ({ properties: { title: t.name, index: i } })),
    },
  });
  const id = res.data.spreadsheetId;
  const gids = res.data.sheets.map((s) => s.properties.sheetId);
  if (data.folderId) {
    const f = await drive.files.get({ fileId: id, fields: 'parents' });
    await drive.files.update({
      fileId: id,
      addParents: data.folderId,
      removeParents: (f.data.parents || []).join(','),
      fields: 'id',
    });
  }
  const built = tabs.map((t) => layoutValues(t.kind, t.spec));
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId: id,
    requestBody: {
      valueInputOption: 'USER_ENTERED',
      data: tabs.map((t, i) => ({ range: `${q(t.name)}!A1`, values: built[i].values })),
    },
  });
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: id,
    requestBody: {
      requests: tabs.flatMap((t, i) => layoutFormat(gids[i], t.kind, built[i].types)),
    },
  });
  const total = built.reduce(
    (n, b, i) =>
      n + (tabs[i].kind === 'overview' ? 0 : b.types.filter((x) => x === 'story').length),
    0
  );
  return `https://docs.google.com/spreadsheets/d/${id}/edit (${total} stories, ${tabs.length} tabs)`;
}

// ---------- md ----------
// The user-stories .md mirrors the sheet exactly: one table per tab, the sheet's own headers in sheet order,
// section rows as a bold name in the first column with the other cells blank.

const mdCell = (v) => norm(v).replace(/\|/g, '\\|');
const mdTable = (headers, rows) =>
  [`| ${headers.map(mdCell).join(' | ')} |`, `|${headers.map(() => '---').join('|')}|`]
    .concat(rows.map((r) => `| ${r.map(mdCell).join(' | ')} |`))
    .join('\n');

function mdFromSnapshot(snap) {
  return snap.tabs
    .filter((t) => t.story)
    .map((t) => {
      const cols = Object.entries(t.columns).sort((x, y) => x[1].index - y[1].index);
      const rows = t.rows
        .filter((r) => r.type !== 'other')
        .map((r) =>
          r.type === 'story'
            ? cols.map(([k]) => r.values[k])
            : cols.map((c, i) => (i === 0 ? `**${r.name}**` : ''))
        );
      return `## ${t.name}\n\n${mdTable(
        cols.map(([, c]) => norm(c.header)),
        rows
      )}`;
    });
}

function mdFromSpec(data) {
  const parts = [];
  const tab = (name, kind, spec) => {
    const L = LAYOUTS[kind];
    const keys = L.columns.map((c) => c[0]);
    const rows = spec.rows.map((r) =>
      r.section != null || r.group != null
        ? keys.map((k, i) => (i === 0 ? `**${r.section != null ? r.section : r.group}**` : ''))
        : keys.map((k) => (r[k] == null ? '' : r[k]))
    );
    parts.push(
      `## ${name}\n\n${mdTable(
        L.columns.map((c) => c[1]),
        rows
      )}`
    );
  };
  if (data.overview) tab('Overview', 'overview', data.overview);
  for (const t of data.tabs || []) tab(t.name, 'portal', t);
  if (data.integrations) tab('Integrations', 'integrations', data.integrations);
  return parts;
}

function storiesMarkdown(title, source, parts) {
  return `# User Stories — ${title}\n\n**Source:** ${source}\n**Generated:** ${new Date().toISOString().slice(0, 10)}\n\n${parts.join('\n\n')}\n`;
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
  const dryRun = args.includes('--dry-run');
  if (dryRun) args.splice(args.indexOf('--dry-run'), 1);
  const [cmd, a, b] = args;
  if (cmd === 'md' && /\.json$/i.test(a || '')) {
    const data = JSON.parse(fs.readFileSync(a, 'utf8'));
    const md = storiesMarkdown(
      data.title || 'User Stories',
      `stories.json (${path.basename(a)})`,
      mdFromSpec(data)
    );
    if (out) fs.writeFileSync(out, md);
    return console.log(out ? `Markdown written: ${out}` : md);
  }
  const { sheets, drive } = google();
  if (cmd === 'md') {
    const snap = await snapshot(sheets, sheetId(a));
    const url = `https://docs.google.com/spreadsheets/d/${snap.spreadsheetId}/edit`;
    const md = storiesMarkdown(snap.title, url, mdFromSnapshot(snap));
    if (out) fs.writeFileSync(out, md);
    return console.log(out ? `Markdown written: ${out}` : md);
  }
  if (cmd === 'read') {
    const snap = await snapshot(sheets, sheetId(a));
    if (out) fs.writeFileSync(out, JSON.stringify(snap, null, 2));
    return console.log(readSummary(snap) + (out ? `\nBaseline written: ${out}` : ''));
  }
  if (cmd === 'create')
    return console.log(
      'Created:',
      await create(sheets, drive, JSON.parse(fs.readFileSync(a, 'utf8')))
    );
  if (cmd === 'apply') {
    const data = JSON.parse(fs.readFileSync(b, 'utf8'));
    return apply(sheets, sheetId(a), data.changes || [], dryRun);
  }
  throw new Error(
    'Usage: node gsheet.js read <sheet> [--out f.json] | create <stories.json> | apply <sheet> <changes.json> [--dry-run] | md <sheet|stories.json> [--out f.md]'
  );
}

if (require.main === module)
  main().catch((e) => {
    console.error('ERROR:', e.message);
    process.exit(1);
  });
module.exports = {
  ALIASES,
  LAYOUTS,
  headerKey,
  findHeader,
  classify,
  matchRows,
  validate,
  layoutValues,
};
