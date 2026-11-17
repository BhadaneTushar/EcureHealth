// Quota-friendly apply for AC changes (addColumn + modify only).
// The shared gsheet.js re-reads the whole tab before EVERY op (~2 reads/op), which exceeds the Sheets
// read quota (60/min) on 100+ cells. This wrapper reuses gsheet.js internals without editing it:
// 1 snapshot -> validate -> addColumn -> 1 snapshot -> ONE values.batchUpdate for all cells -> 1 snapshot verify.
// Usage: node outputs/acceptance-criteria-agent/apply-batched.js <sheet URL|ID> <changes.json> [--dry-run]
const Module = require('module');
const path = require('path');
const fs = require('fs');
const orig = Module.prototype._compile;
Module.prototype._compile = function (src, file) {
  if (file.endsWith('gsheet.js')) {
    const out = src.replace(
      "  notes: ['notes or change rationale'",
      "  acceptanceCriteria: ['acceptance criteria'],\n  notes: ['notes or change rationale'"
    );
    if (out === src) throw new Error('ALIASES anchor not found in gsheet.js');
    src = out + '\nObject.assign(module.exports,{snapshot,applyOp,verify,google,sheetId,q,norm});\n';
  }
  return orig.call(this, src, file);
};
const G = require(path.resolve(__dirname, '../../automation/scripts/user-stories/gsheet.js'));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function retry(fn, label) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (!/quota|rate|429/i.test(e.message) || i >= 2) throw e;
      console.log(`  ${label}: quota hit, waiting 65 s (retry ${i + 1}/2)`);
      await sleep(65000);
    }
  }
}

(async () => {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry-run');
  const [sheetArg, changesFile] = args.filter((a) => a !== '--dry-run');
  const id = G.sheetId(sheetArg);
  const changes = JSON.parse(fs.readFileSync(changesFile, 'utf8')).changes;
  const tabs = [...new Set(changes.map((c) => c.tab))];
  if (tabs.length !== 1) throw new Error('one tab per changes file expected');
  if (changes.some((c) => !['addColumn', 'modify'].includes(c.op))) throw new Error('only addColumn/modify supported');
  const tabName = tabs[0];
  const { sheets } = G.google();

  const before = await retry(() => G.snapshot(sheets, id, tabName), 'read before');
  const tab0 = before.tabs.find((t) => t.name === tabName);
  if (!tab0) throw new Error(`tab not found: ${tabName}`);
  const problems = G.validate(before, changes);
  const allMods = changes.filter((c) => c.op === 'modify');
  const colExists = !!tab0.columns.acceptanceCriteria;
  const curOf = (c) => G.norm(tab0.rows.find((r) => r.row === c._row)?.values.acceptanceCriteria || '');
  // Cells already holding exactly the approved text (from an earlier partial run) are skipped, not rewritten.
  const already = colExists ? allMods.filter((c) => curOf(c) === G.norm(c.set.acceptanceCriteria)) : [];
  const mods = allMods.filter((c) => !already.includes(c));
  console.log(`[${tabName}] already published (identical, skipped): ${already.length}`);
  const nonEmpty = colExists ? mods.filter((c) => curOf(c)) : [];
  const maxLen = Math.max(...mods.map((c) => c.set.acceptanceCriteria.length));
  console.log(
    `[${tabName}] AC column ${colExists ? 'EXISTS at ' + tab0.columns.acceptanceCriteria.letter : 'absent (will add after last header)'}; ` +
      `${mods.length} cells; rows matched ${mods.filter((c) => c._row).length}; non-empty AC cells that would be overwritten: ${nonEmpty.length}; longest cell ${maxLen} chars`
  );
  if (problems.length) {
    console.log('BLOCKED — nothing written:\n  ' + problems.join('\n  '));
    process.exit(2);
  }
  if (args.includes('--compare') || process.env.AC_COMPARE) {
    const out = nonEmpty.map((c) => {
      const cur = tab0.rows.find((r) => r.row === c._row).values.acceptanceCriteria;
      const same = G.norm(cur) === G.norm(c.set.acceptanceCriteria);
      return { row: c._row, storyId: c.match.storyId, same, curLen: cur.length, newLen: c.set.acceptanceCriteria.length, cur };
    });
    fs.writeFileSync(process.env.AC_COMPARE, JSON.stringify(out, null, 2));
    console.log(`compare: ${out.filter((o) => o.same).length} identical, ${out.filter((o) => !o.same).length} different -> ${process.env.AC_COMPARE}`);
    return;
  }
  if (nonEmpty.length) {
    console.log('BLOCKED — would overwrite non-empty AC cells: rows ' + nonEmpty.map((c) => c._row).join(', '));
    process.exit(2);
  }
  if (dry) return console.log('Dry run OK — nothing written.');

  const add = changes.find((c) => c.op === 'addColumn');
  if (add) console.log('  addColumn: ' + (await G.applyOp(sheets, id, add, before)));
  const mid = await retry(() => G.snapshot(sheets, id, tabName), 'read after addColumn');
  const tab = mid.tabs.find((t) => t.name === tabName);
  const col = tab.columns.acceptanceCriteria;
  if (!col) throw new Error('AC column not found after addColumn');
  const data = mods.map((c) => ({ range: `${G.q(tabName)}!${col.letter}${c._row}`, values: [[c.set.acceptanceCriteria]] }));
  await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: id, requestBody: { valueInputOption: 'RAW', data } });
  console.log(`  wrote ${data.length} cells in column ${col.letter} (one batchUpdate)`);

  const after = await retry(() => G.snapshot(sheets, id, tabName), 'read verify');
  const checks = G.verify(before, after, changes);
  const fails = checks.filter((c) => c.includes('FAIL'));
  console.log(`Verification (re-read): ${checks.length - fails.length}/${checks.length} OK` + (fails.length ? '\n' + fails.join('\n') : ''));
  console.log(`https://docs.google.com/spreadsheets/d/${id}/edit#gid=${tab.gid}`);
  if (fails.length) process.exit(1);
})().catch((e) => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
