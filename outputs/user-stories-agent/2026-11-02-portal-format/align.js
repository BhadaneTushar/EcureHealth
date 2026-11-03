// Make Provider Portal and Patient Portal identical in format. Formatting only: no cell value is written.
// Patient Portal's uniform rows are the template (Provider has mixed section/story styles).
//   node align.js            read-only: print the plan and the current mismatches
//   node align.js --apply    save before.json, apply, re-read, verify (exit 1 on any mismatch)
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const k = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = k.installed || k.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });

const ID = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const PROVIDER = { title: 'Provider Portal', id: 1835937242 };
const PATIENT = { title: 'Patient Portal', id: 845542997 };
const COLS = 12;
const HEIGHTS = { row1: 17, row2: 31, section: 37, story: 98, footer: 22, blank: 22 };
const COL_D = 642;
const FOOTER = ['Yes', 'Must Have', 'Should Have', 'Nice to Have'];

async function read(tab) {
  const r = await sheets.spreadsheets.get({
    spreadsheetId: ID, includeGridData: true, ranges: [`'${tab.title}'!A1:L`],
    fields: 'sheets(basicFilter,data(columnMetadata(pixelSize),rowMetadata(pixelSize),rowData(values(formattedValue,userEnteredFormat,dataValidation))))',
  });
  const s = r.data.sheets[0], d = s.data[0], rows = [];
  (d.rowMetadata || []).forEach((m, i) => {
    const v = (d.rowData || [])[i]?.values || [];
    const t = (j) => (v[j]?.formattedValue || '').trim();
    let kind = 'blank';
    if (i < 2) kind = 'row' + (i + 1);
    else if (t(3)) kind = 'story';
    else if (t(0)) kind = 'section';
    else if (FOOTER.includes(t(5)) || FOOTER.includes(t(6))) kind = 'footer:' + (t(6) || t(5));
    rows.push({ i, kind, h: m.pixelSize, v });
  });
  return { rows, widths: d.columnMetadata.map((m) => m.pixelSize), filter: s.basicFilter };
}

const grid = (id, i) => ({ sheetId: id, startRowIndex: i, endRowIndex: i + 1, startColumnIndex: 0, endColumnIndex: COLS });
const hasCovered = (cell) => (cell?.dataValidation?.condition?.values || []).some((x) => x.userEnteredValue === 'Covered');

function template(patient) {
  const t = {};
  for (const r of patient.rows) {
    if (r.kind === 'story' && !t.story && hasCovered(r.v[4]) && r.v[5]?.dataValidation && r.v[6]?.dataValidation) t.story = r.i;
    else if (r.kind !== 'story' && t[r.kind] === undefined) t[r.kind] = r.i;
  }
  return t;
}

function plan(patient, provider) {
  const t = template(patient);
  for (const kind of ['row1', 'row2', 'section', 'story', 'blank', ...FOOTER.map((f) => 'footer:' + f)]) {
    if (t[kind] === undefined) throw new Error('no template row for ' + kind);
  }
  const requests = [];
  for (const [tab, data] of [[PATIENT, patient], [PROVIDER, provider]]) {
    for (const r of data.rows) {
      const src = t[r.kind];
      if (src === undefined) throw new Error(`${tab.title} row ${r.i + 1}: no template for ${r.kind}`);
      if (!(tab === PATIENT && r.i === src)) {
        for (const pasteType of ['PASTE_FORMAT', 'PASTE_DATA_VALIDATION']) {
          requests.push({ copyPaste: { source: grid(PATIENT.id, src), destination: grid(tab.id, r.i), pasteType } });
        }
      }
      requests.push({ updateDimensionProperties: {
        range: { sheetId: tab.id, dimension: 'ROWS', startIndex: r.i, endIndex: r.i + 1 },
        properties: { pixelSize: HEIGHTS[r.kind.split(':')[0]] }, fields: 'pixelSize',
      } });
    }
    requests.push({ updateDimensionProperties: {
      range: { sheetId: tab.id, dimension: 'COLUMNS', startIndex: 3, endIndex: 4 },
      properties: { pixelSize: COL_D }, fields: 'pixelSize',
    } });
  }
  if (provider.filter && !patient.filter) {
    const { startRowIndex, startColumnIndex, endColumnIndex } = provider.filter.range;
    requests.push({ setBasicFilter: { filter: { range: { sheetId: PATIENT.id, startRowIndex, endRowIndex: patient.rows.length, startColumnIndex, endColumnIndex } } } });
  }
  return { requests, t };
}

// One format signature per row kind + column; both tabs must produce exactly the same set.
const sig = (r, j) => {
  const v = r.v[j] || {}, f = { ...(v.userEnteredFormat || {}) };
  const dv = v.dataValidation ? (v.dataValidation.condition.values || []).map((x) => x.userEnteredValue).join('/') : '';
  return JSON.stringify([f, dv]);
};
function mismatches(patient, provider) {
  const out = [];
  if (JSON.stringify(patient.widths) !== JSON.stringify(provider.widths)) out.push(`column widths: ${patient.widths} vs ${provider.widths}`);
  if (!!patient.filter !== !!provider.filter) out.push('filter present on one tab only');
  const groups = (d) => { const m = {}; d.rows.forEach((r) => { for (let j = 0; j < COLS; j++) (m[r.kind + '|' + j] = m[r.kind + '|' + j] || new Set()).add(sig(r, j)); (m[r.kind + '|h'] = m[r.kind + '|h'] || new Set()).add(String(r.h)); }); return m; };
  const a = groups(patient), b = groups(provider);
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = [...(a[key] || [])].sort().join(), y = [...(b[key] || [])].sort().join();
    if (x !== y || (a[key]?.size || 0) > 1) out.push(`${key}: patient ${a[key]?.size || 0} style(s), provider ${b[key]?.size || 0} style(s)`);
  }
  return out;
}

(async () => {
  const apply = process.argv.includes('--apply');
  const [patient, provider] = [await read(PATIENT), await read(PROVIDER)];
  const count = (d) => d.rows.reduce((m, r) => { m[r.kind] = (m[r.kind] || 0) + 1; return m; }, {});
  console.log('patient rows', JSON.stringify(count(patient)));
  console.log('provider rows', JSON.stringify(count(provider)));
  const { requests, t } = plan(patient, provider);
  console.log('template rows (1-based)', JSON.stringify(Object.fromEntries(Object.entries(t).map(([a, b]) => [a, b + 1]))), 'requests', requests.length);
  const before = mismatches(patient, provider);
  console.log('current mismatches', before.length);
  if (!apply) { before.slice(0, 40).forEach((m) => console.log('  ' + m)); return; }
  fs.writeFileSync(path.join(__dirname, 'before.json'), JSON.stringify({ patient, provider }));
  for (let i = 0; i < requests.length; i += 400) await sheets.spreadsheets.batchUpdate({ spreadsheetId: ID, requestBody: { requests: requests.slice(i, i + 400) } });
  const left = mismatches(await read(PATIENT), await read(PROVIDER));
  left.forEach((m) => console.log('  ' + m));
  console.log(left.length ? `VERIFY FAILED: ${left.length} mismatches` : 'VERIFY OK: both tabs identical');
  process.exit(left.length ? 1 : 0);
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
