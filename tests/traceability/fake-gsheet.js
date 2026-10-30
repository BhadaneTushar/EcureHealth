// File-backed fake Google Sheets/Drive client for tests/traceability/test-rtm.js (loaded via
// RTM_GSHEET_CLIENT). State lives in RTM_FAKE_STATE so it survives between CLI processes.
// Mimics: RAW value writes, read-back as text with trailing blanks trimmed, 404 for unknown sheets.
const fs = require("fs");

const FILE = process.env.RTM_FAKE_STATE;
const load = () =>
  fs.existsSync(FILE)
    ? JSON.parse(fs.readFileSync(FILE, "utf8"))
    : { books: {}, log: [], next: 1 };
const save = (s) => fs.writeFileSync(FILE, JSON.stringify(s));
const unq = (r) =>
  r.replace(/!.*$/, "").replace(/^'|'$/g, "").replace(/''/g, "'");
function book(s, id) {
  if (!s.books[id]) {
    const e = new Error("Requested entity was not found.");
    e.code = 404;
    throw e;
  }
  return s.books[id];
}
function addTab(b, title) {
  const t = {
    sheetId: b.nextTab++,
    title,
    rows: 1000,
    cols: 26,
    values: [],
    frozen: 0,
    filter: null,
  };
  b.tabs.push(t);
  return t;
}
const tab = (b, title) => b.tabs.find((t) => t.title === title);

module.exports = () => {
  const spreadsheets = {
    async create({ requestBody }) {
      const s = load();
      const id = `fake${s.next++}`;
      const b = { title: requestBody.properties.title, tabs: [], nextTab: 1 };
      (requestBody.sheets || [{ properties: { title: "Sheet1" } }]).forEach(
        (x) => addTab(b, x.properties.title),
      );
      s.books[id] = b;
      s.log.push({ op: "create", id });
      save(s);
      return { data: { spreadsheetId: id } };
    },
    async get({ spreadsheetId }) {
      const b = book(load(), spreadsheetId);
      return {
        data: {
          properties: { title: b.title },
          sheets: b.tabs.map((t) => ({
            properties: {
              sheetId: t.sheetId,
              title: t.title,
              gridProperties: { rowCount: t.rows, columnCount: t.cols },
            },
          })),
        },
      };
    },
    async batchUpdate({ spreadsheetId, requestBody }) {
      const s = load();
      const b = book(s, spreadsheetId);
      const replies = [];
      for (const r of requestBody.requests) {
        const op = Object.keys(r)[0];
        s.log.push({ op, id: spreadsheetId });
        if (op === "addSheet") {
          replies.push({
            addSheet: { properties: addTab(b, r.addSheet.properties.title) },
          });
          continue;
        }
        if (op === "deleteSheet")
          b.tabs = b.tabs.filter((t) => t.sheetId !== r.deleteSheet.sheetId);
        if (op === "updateSheetProperties") {
          const p = r.updateSheetProperties.properties;
          const t = b.tabs.find((x) => x.sheetId === p.sheetId);
          const g = p.gridProperties || {};
          if (g.frozenRowCount != null) t.frozen = g.frozenRowCount;
          if (g.rowCount) t.rows = g.rowCount;
          if (g.columnCount) t.cols = g.columnCount;
        }
        if (op === "setBasicFilter") {
          const f = r.setBasicFilter.filter.range;
          b.tabs.find((x) => x.sheetId === f.sheetId).filter = f;
        }
        replies.push({});
      }
      save(s);
      return { data: { replies } };
    },
    values: {
      async batchClear({ spreadsheetId, requestBody }) {
        const s = load();
        const b = book(s, spreadsheetId);
        requestBody.ranges.forEach((r) => (tab(b, unq(r)).values = []));
        s.log.push({ op: "batchClear", id: spreadsheetId });
        save(s);
        return {};
      },
      async batchUpdate({ spreadsheetId, requestBody }) {
        const s = load();
        const b = book(s, spreadsheetId);
        s.log.push({
          op: "valuesUpdate",
          id: spreadsheetId,
          input: requestBody.valueInputOption,
        });
        requestBody.data.forEach(
          (d) => (tab(b, unq(d.range)).values = d.values),
        );
        save(s);
        return {};
      },
      async batchGet({ spreadsheetId, ranges }) {
        const b = book(load(), spreadsheetId);
        const valueRanges = ranges.map((r) => {
          const v = tab(b, unq(r)).values.map((row) => {
            const o = row.map((c) => String(c));
            while (o.length && o[o.length - 1] === "") o.pop();
            return o;
          });
          while (v.length && !v[v.length - 1].length) v.pop();
          if (process.env.RTM_FAKE_CORRUPT && unq(r) === "Orphans" && v[1])
            v[1][3] = "tampered";
          return { values: v };
        });
        return { data: { valueRanges } };
      },
    },
  };
  const drive = {
    files: {
      get: async () => ({ data: { parents: ["root"] } }),
      async update({ fileId, addParents }) {
        const s = load();
        s.books[fileId].folder = addParents;
        save(s);
        return {};
      },
    },
  };
  return { sheets: { spreadsheets }, drive };
};
