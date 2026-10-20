// File-backed fake Google Sheets client for tests/scenario-runner (loaded via SCENARIO_SHEETS_CLIENT).
// State lives in FAKE_SHEETS_STATE so it survives between CLI processes.
// FAKE_SHEETS_FAIL: auth (401 on every call) | network (ECONNRESET) | write (500 on batchUpdate)
//                   | drop (batchUpdate "succeeds" but changes nothing — exercises read-back verification)
// Mimics: values read back as text with trailing blank cells/rows trimmed; updateCells userEnteredValue only.
const fs = require('fs');

const FILE = process.env.FAKE_SHEETS_STATE;
const load = () => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const save = (s) => fs.writeFileSync(FILE, JSON.stringify(s, null, 2));

function maybeFail(kind) {
  const f = process.env.FAKE_SHEETS_FAIL || '';
  if (f === 'auth') throw Object.assign(new Error('invalid_grant: Token has been expired or revoked.'), { code: 401 });
  if (f === 'network') throw Object.assign(new Error('request to sheets.googleapis.com failed, reason: socket hang up ECONNRESET'), { code: 'ECONNRESET' });
  if (kind === 'write' && f === 'write') throw Object.assign(new Error('Internal error encountered.'), { code: 500 });
}
function book(s, id) {
  if (id !== s.spreadsheetId) throw Object.assign(new Error('Requested entity was not found.'), { code: 404 });
  return s;
}
const tabByTitle = (s, range) => {
  const title = range.replace(/!.*$/, '').replace(/^'|'$/g, '');
  return s.tabs.find((t) => t.title === title);
};
const trimmed = (rows) => {
  const out = rows.map((r) => {
    const c = [...r];
    while (c.length && (c[c.length - 1] === '' || c[c.length - 1] == null)) c.pop();
    return c.map((v) => (v == null ? '' : String(v)));
  });
  while (out.length && !out[out.length - 1].length) out.pop();
  return out;
};

function sheets() {
  return {
    spreadsheets: {
      async get({ spreadsheetId, ranges }) {
        maybeFail('read');
        const s = book(load(), spreadsheetId);
        if (ranges) {
          const t = tabByTitle(s, ranges[0]);
          const row2 = [];
          if (t.dv) row2[t.dv.col] = { dataValidation: { condition: { values: t.dv.values.map((v) => ({ userEnteredValue: v })) } } };
          return { data: { sheets: [{ data: [{ rowData: [{ values: [] }, { values: [...row2].map((v) => v || {}) }] }] }] } };
        }
        return {
          data: { sheets: s.tabs.map((t) => ({ properties: { sheetId: t.sheetId, title: t.title, gridProperties: { rowCount: t.rowCount || 100 } } })) },
        };
      },
      values: {
        async get({ spreadsheetId, range }) {
          maybeFail('read');
          const t = tabByTitle(book(load(), spreadsheetId), range);
          return { data: { values: trimmed(t.rows) } };
        },
      },
      async batchUpdate({ spreadsheetId, requestBody }) {
        maybeFail('write');
        const s = book(load(), spreadsheetId);
        s.calls = s.calls || { batchUpdate: 0 };
        s.calls.batchUpdate++;
        if (process.env.FAKE_SHEETS_FAIL === 'drop') return save(s), { data: {} };
        for (const r of requestBody.requests) {
          if (!r.updateCells) continue;
          const { range, rows } = r.updateCells;
          const t = s.tabs.find((x) => x.sheetId === range.sheetId);
          const v = rows[0].values[0];
          const row = range.startRowIndex;
          const col = range.startColumnIndex;
          while (t.rows.length <= row) t.rows.push([]);
          while (t.rows[row].length <= col) t.rows[row].push('');
          t.rows[row][col] = v.userEnteredValue ? v.userEnteredValue.stringValue : '';
          (s.writes = s.writes || []).push({ row: row + 1, col: col + 1 });
        }
        save(s);
        return { data: {} };
      },
    },
  };
}

module.exports = { sheets };
