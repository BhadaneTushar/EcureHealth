// Read-only: compare layout/format of the Provider Portal and Patient Portal tabs, column by header name.
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../.gdrive-mcp');
const SHEET = '1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
const TABS = ['Provider Portal', 'Patient Portal'];
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
const sheets = g.sheets({ version: 'v4', auth });
const hex = (o) => (o ? '#' + ['red', 'green', 'blue'].map((k) => Math.round((o[k] || 0) * 255).toString(16).padStart(2, '0')).join('') : '—');
const fmt = (f = {}) => {
  const t = f.textFormat || {};
  const b = f.borders || {};
  return [`bg ${hex(f.backgroundColor)}`, `font ${t.fontFamily || '-'} ${t.fontSize || '-'}${t.bold ? ' B' : ''} ${hex(t.foregroundColor)}`, `wrap ${f.wrapStrategy || '-'}`, `h ${f.horizontalAlignment || '-'} v ${f.verticalAlignment || '-'}`, `border ${['top', 'bottom', 'left', 'right'].map((k) => (b[k] ? b[k].style[0] : '.')).join('')}`].join(' | ');
};
(async () => {
  const r = await sheets.spreadsheets.get({ spreadsheetId: SHEET, ranges: TABS.map((t) => `'${t}'!A1:N12`), includeGridData: true,
    fields: 'sheets(properties(title,gridProperties),data(rowMetadata.pixelSize,columnMetadata.pixelSize,rowData.values(formattedValue,userEnteredFormat)))' });
  const out = {};
  for (const s of r.data.sheets) {
    const d = s.data[0];
    const rows = d.rowData || [];
    const header = (rows[1]?.values || []).map((v) => (v.formattedValue || '').trim());
    const pick = (i) => rows[i]?.values || [];
    // first section row and first story row
    let sec = -1, story = -1;
    for (let i = 2; i < rows.length; i++) {
      const v = pick(i).map((x) => x.formattedValue || '');
      if (sec < 0 && v[0] && !v.slice(1).some(Boolean)) sec = i;
      if (story < 0 && v.filter(Boolean).length > 3) story = i;
    }
    out[s.properties.title] = { gp: s.properties.gridProperties, header, widths: d.columnMetadata.map((m) => m.pixelSize), heights: d.rowMetadata.map((m) => m.pixelSize), rows, sec, story };
  }
  for (const t of TABS) {
    const o = out[t];
    console.log(`\n== ${t}: frozen rows ${o.gp.frozenRowCount || 0}, cols ${o.gp.frozenColumnCount || 0}; row heights r1..r12 ${o.heights.join(',')}; section row r${o.sec + 1}, story row r${o.story + 1}`);
    o.header.forEach((h, i) => {
      if (!h) return;
      console.log(`${String.fromCharCode(65 + i)} ${h.padEnd(26)} w${o.widths[i]}`);
      console.log(`   r1  ${fmt(o.rows[0]?.values?.[i]?.userEnteredFormat)}`);
      console.log(`   hdr ${fmt(o.rows[1]?.values?.[i]?.userEnteredFormat)}`);
      console.log(`   sec ${fmt(o.rows[o.sec]?.values?.[i]?.userEnteredFormat)}`);
      console.log(`   sty ${fmt(o.rows[o.story]?.values?.[i]?.userEnteredFormat)}`);
    });
  }
})().catch((e) => { console.error('ERROR', e.message); process.exit(1); });
