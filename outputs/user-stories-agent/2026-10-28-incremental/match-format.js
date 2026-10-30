// Make the Patient Portal tab match the Provider Portal tab (user-approved 2026-10-29):
//  1. move the section names from column B ("#") to column A, then delete column B
//  2. copy Provider Portal formats (totals row, header row, section rows, story rows) column by column —
//     userEnteredFormat only, so dropdowns / data validation are not touched
//  3. copy column widths and frozen panes, then auto-fit row heights
//  4. re-read and verify
//   node match-format.js            dry run (checks + plan, no writes)
//   node match-format.js --apply
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const REF = 'Provider Portal';
const TGT = 'Patient Portal';
const APPLY = process.argv.includes('--apply');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function grid(tab) {
  const r = await sheets.spreadsheets.get({ spreadsheetId: SHEET, ranges: [`'${tab}'`], includeGridData: true,
    fields: 'sheets(properties(sheetId,title,gridProperties),data(columnMetadata.pixelSize,rowData.values(formattedValue,userEnteredFormat)))' });
  const s = r.data.sheets[0];
  const rows = (s.data[0].rowData || []).map((rd) => (rd.values || []).map((v) => ({ v: (v.formattedValue || '').trim(), f: v.userEnteredFormat || {} })));
  const header = (rows[1] || []).map((x) => x.v);
  const width = header.reduce((n, h, i) => (h ? i + 1 : n), 0);
  const kind = rows.map((row, i) => {
    if (i < 2) return i === 0 ? 'totals' : 'header';
    const filled = row.slice(0, width).filter((x) => x.v).length;
    if (!filled) return 'blank';
    return filled === 1 && (row[0]?.v || row[1]?.v) && !row.slice(2, width).some((x) => x.v) ? 'section' : 'story';
  });
  return { id: s.properties.sheetId, gp: s.properties.gridProperties, rows, header: header.slice(0, width), width, widths: s.data[0].columnMetadata.map((m) => m.pixelSize), kind };
}

(async () => {
  let ref = await grid(REF);
  let tgt = await grid(TGT);
  console.log(`${REF}: ${ref.width} cols [${ref.header.join(' | ')}]`);
  console.log(`${TGT}: ${tgt.width} cols [${tgt.header.join(' | ')}]`);

  // ── step 1: column B ──
  const hasHash = tgt.header[1] === '#';
  if (hasHash) {
    const bad = [];
    const moves = [];
    tgt.rows.forEach((row, i) => {
      const b = row[1]?.v || '';
      if (i === 1 || !b) return;
      if (i === 0) { bad.push(`r1 B="${b}"`); return; }
      if (tgt.kind[i] === 'section' && !(row[0]?.v)) moves.push({ r: i, name: b });
      else bad.push(`r${i + 1} B="${b}"`);
    });
    if (bad.length) { console.log('ABORT — column B holds other data: ' + bad.join(', ')); process.exit(1); }
    console.log(`Step 1: move ${moves.length} section names B→A (${moves.map((m) => m.name).join(', ')}), then delete column B`);
    if (APPLY) {
      await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: SHEET, requestBody: { valueInputOption: 'RAW',
        data: moves.flatMap((m) => [{ range: `'${TGT}'!A${m.r + 1}`, values: [[m.name]] }, { range: `'${TGT}'!B${m.r + 1}`, values: [['']] }]) } });
      await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests: [
        { deleteDimension: { range: { sheetId: tgt.id, dimension: 'COLUMNS', startIndex: 1, endIndex: 2 } } }] } });
      await sleep(5000);
      tgt = await grid(TGT);
    } else {
      tgt.header.splice(1, 1); tgt.width -= 1; tgt.widths.splice(1, 1);
      tgt.rows.forEach((row) => row.splice(1, 1));
    }
  }
  if (tgt.header.join('|') !== ref.header.join('|')) { console.log(`ABORT — headers differ after step 1:\n ${ref.header.join('|')}\n ${tgt.header.join('|')}`); process.exit(1); }

  // ── step 2–3: formats, widths, frozen, heights ──
  const refStory = ref.kind.indexOf('story');
  const refSection = ref.kind.indexOf('section');
  const src = { totals: 0, header: 1, section: refSection, story: refStory, blank: refStory };
  const req = [];
  const runs = []; // consecutive target rows of the same kind
  tgt.kind.forEach((k, i) => { const last = runs[runs.length - 1]; if (last && last.k === k && last.end === i) last.end = i + 1; else runs.push({ k, start: i, end: i + 1 }); });
  for (const run of runs) for (let col = 0; col < ref.width; col++) {
    req.push({ repeatCell: { range: { sheetId: tgt.id, startRowIndex: run.start, endRowIndex: run.end, startColumnIndex: col, endColumnIndex: col + 1 },
      cell: { userEnteredFormat: ref.rows[src[run.k]]?.[col]?.f || {} }, fields: 'userEnteredFormat' } });
  }
  for (let col = 0; col < ref.width; col++) req.push({ updateDimensionProperties: { range: { sheetId: tgt.id, dimension: 'COLUMNS', startIndex: col, endIndex: col + 1 }, properties: { pixelSize: ref.widths[col] }, fields: 'pixelSize' } });
  req.push({ updateSheetProperties: { properties: { sheetId: tgt.id, gridProperties: { frozenRowCount: ref.gp.frozenRowCount || 0, frozenColumnCount: ref.gp.frozenColumnCount || 0 } }, fields: 'gridProperties(frozenRowCount,frozenColumnCount)' } });
  req.push({ autoResizeDimensions: { dimensions: { sheetId: tgt.id, dimension: 'ROWS', startIndex: 0, endIndex: tgt.rows.length } } });
  console.log(`Step 2–3: ${runs.length} row runs (${['totals', 'header', 'section', 'story', 'blank'].map((k) => k + ' ' + tgt.kind.filter((x) => x === k).length).join(', ')}) × ${ref.width} cols formats from ${REF} rows r1, r2, r${refSection + 1} (section), r${refStory + 1} (story); widths ${ref.widths.slice(0, ref.width).join(',')}; frozen ${ref.gp.frozenRowCount}/${ref.gp.frozenColumnCount}; auto-fit row heights — ${req.length} requests`);
  if (!APPLY) return console.log('DRY RUN — nothing written');
  for (let i = 0; i < req.length; i += 200) await sheets.spreadsheets.batchUpdate({ spreadsheetId: SHEET, requestBody: { requests: req.slice(i, i + 200) } });

  // ── step 4: verify ──
  await sleep(5000);
  ref = await grid(REF); tgt = await grid(TGT);
  const fails = [];
  const same = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
  if (tgt.header.join('|') !== ref.header.join('|')) fails.push('headers');
  if ((tgt.gp.frozenRowCount || 0) !== (ref.gp.frozenRowCount || 0) || (tgt.gp.frozenColumnCount || 0) !== (ref.gp.frozenColumnCount || 0)) fails.push('frozen');
  for (let col = 0; col < ref.width; col++) if (tgt.widths[col] !== ref.widths[col]) fails.push(`width ${tgt.header[col]}`);
  tgt.kind.forEach((k, i) => { for (let col = 0; col < ref.width; col++) if (!same(tgt.rows[i]?.[col]?.f, ref.rows[src[k]]?.[col]?.f)) { fails.push(`r${i + 1} ${tgt.header[col]} (${k})`); break; } });
  const sections = tgt.rows.filter((r, i) => tgt.kind[i] === 'section').map((r) => r[0]?.v);
  console.log(`Sections in column A: ${sections.length} (${sections.join(', ')})`);
  console.log(fails.length ? `VERIFY FAIL (${fails.length}): ${fails.slice(0, 15).join('; ')}` : 'VERIFY OK — headers, widths, frozen panes and every row format match ' + REF);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
