'use strict';
/**
 * review.js — [RV] adversarial review of an existing dashboard (read-only). Re-derives every total it
 * can from the dashboard's own tables, cross-checks the run snapshot and the release-notes block when
 * given, and returns findings with evidence and a suggested correction. Never writes Jira or reports.
 */
const { START } = require('./render');

function lines(md) {
  return md.split(/\r?\n/);
}

function headerValue(md, label) {
  const m = md.match(new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+)$`, 'm'));
  return m ? m[1].trim() : null;
}

// Rows of the first table after the heading line matching `re`.
function tableAfter(md, re) {
  const L = lines(md);
  let i = L.findIndex((l) => re.test(l));
  if (i < 0) return null;
  while (++i < L.length && !L[i].startsWith('|')) if (/^#{1,3}\s/.test(L[i])) return [];
  const rows = [];
  for (; i < L.length && L[i].startsWith('|'); i++) {
    const cells = L[i]
      .split('|')
      .slice(1, -1)
      .map((c) => c.replace(/\*\*/g, '').trim());
    if (cells.every((c) => /^-+$/.test(c))) continue;
    rows.push(cells);
  }
  return rows.slice(1); // drop header row
}

function num(v) {
  const n = Number(String(v).replace(/[^\d-]/g, ''));
  return Number.isFinite(n) ? n : null;
}

function summaryMetric(rows, prefix) {
  const r = (rows || []).find((x) => x[0].toLowerCase().startsWith(prefix.toLowerCase()));
  return r ? num(r[1]) : null;
}

function reviewDashboard(md, { snapshot = null, releaseNote = null } = {}) {
  const f = [];
  const add = (severity, check, evidence, fix) => f.push({ severity, check, evidence, fix });

  // Disclosures
  const completeness = headerValue(md, 'Data completeness');
  if (!completeness)
    add(
      'High',
      'Completeness disclosure',
      'No "Data completeness" line in the header',
      'Regenerate with tracker.js build so pagination completeness is stated'
    );
  else if (/INCOMPLETE/.test(completeness))
    add(
      'High',
      'Completeness',
      `Header says: ${completeness}`,
      'Do not use these counts as current; re-fetch all pages'
    );
  if (completeness && /NOT reconciled/.test(completeness))
    add(
      'High',
      'Reconciliation',
      `Header says: ${completeness}`,
      'Investigate the MISMATCH rows in Data Quality & Reconciliation'
    );
  if (!headerValue(md, 'Data retrieved'))
    add(
      'Medium',
      'Retrieval timestamp',
      'No "Data retrieved" line',
      'Regenerate the dashboard; every run must record its retrieval time'
    );
  const relLine = headerValue(md, 'Release context');
  if (!relLine)
    add(
      'Medium',
      'Release labelling',
      'No "Release context" line — counts are not labelled project-wide vs release-specific',
      'Regenerate with tracker.js build'
    );

  // Totals reconciliation from the dashboard's own tables
  const total = num(headerValue(md, 'Total Bugs'));
  const summary = tableAfter(md, /^## Summary\s*$/);
  const rem = summaryMetric(summary, 'Remaining');
  const done = summaryMetric(summary, 'Completed');
  const unm = summaryMetric(summary, 'Unmapped') ?? 0;
  if (total !== null && rem !== null && done !== null && rem + done + unm !== total)
    add(
      'High',
      'Totals',
      `Remaining ${rem} + Completed ${done} + Unmapped ${unm} = ${rem + done + unm} ≠ Total ${total}`,
      'Rebuild from one validated dataset'
    );
  const matrix = tableAfter(md, /^## Remaining Bugs \(\d+\)/);
  const remHeading = num((md.match(/^## Remaining Bugs \((\d+)\)/m) || [])[1]);
  if (matrix && matrix.length) {
    const totRow = matrix.find((r) => /^Total$/i.test(r[0]));
    const body = matrix.filter((r) => !/^Total$/i.test(r[0]));
    if (totRow) {
      for (let c = 1; c < totRow.length; c++) {
        const s = body.reduce((a, r) => a + (num(r[c]) || 0), 0);
        if (s !== num(totRow[c]))
          add(
            'High',
            'Priority × status matrix',
            `Column ${c} sums to ${s} but Total row says ${totRow[c]}`,
            'Recalculate the matrix from the dataset'
          );
      }
      body.forEach((r) => {
        const s = r.slice(1, -1).reduce((a, x) => a + (num(x) || 0), 0);
        if (s !== num(r[r.length - 1]))
          add(
            'High',
            'Priority × status matrix',
            `${r[0]} row cells sum to ${s} but row total is ${r[r.length - 1]}`,
            'Recalculate the row'
          );
      });
      if (remHeading !== null && num(totRow[totRow.length - 1]) !== remHeading)
        add(
          'High',
          'Remaining count',
          `Heading says ${remHeading}, matrix total ${totRow[totRow.length - 1]}`,
          'Use one remaining count'
        );
    }
  }
  const listed = [...md.matchAll(/^### .+ Priority Bugs \((\d+)\)/gm)].reduce(
    (a, m) => a + Number(m[1]),
    0
  );
  if (remHeading !== null && remHeading > 0 && listed !== remHeading)
    add(
      'High',
      'Per-priority bug lists',
      `Per-priority lists hold ${listed} bugs but Remaining is ${remHeading}`,
      'Every remaining bug must appear in exactly one priority list'
    );
  const doneHeading = num((md.match(/^## Completed Bugs \((\d+)\)/m) || [])[1]);
  const doneTable = tableAfter(md, /^## Completed Bugs \(\d+\)/);
  if (doneHeading && doneTable) {
    const t = doneTable.find((r) => /^Total$/i.test(r[0]));
    if (t && num(t[1]) !== doneHeading)
      add(
        'High',
        'Completed count',
        `Heading ${doneHeading} vs priority table total ${t[1]}`,
        'Use one completed count'
      );
  }

  // Aging recomputation (calendar-day difference may legitimately differ by 1 because of the time of day)
  const retrieved = (headerValue(md, 'Data retrieved') || '').match(/(\d{4}-\d{2}-\d{2})/);
  if (retrieved) {
    const ref = Date.parse(retrieved[1] + 'T00:00:00Z');
    const bad = [];
    for (const l of lines(md)) {
      const m = l.match(/^\| \d+ \| ([A-Z][A-Z0-9_]*-\d+) \|.*\| (\d{4}-\d{2}-\d{2}) \| (\d+) \|$/);
      if (!m) continue;
      const expect = Math.round((ref - Date.parse(m[2] + 'T00:00:00Z')) / 86400000);
      if (Math.abs(expect - Number(m[3])) > 1) bad.push(`${m[1]} age ${m[3]} vs ~${expect}`);
    }
    if (bad.length)
      add(
        'Medium',
        'Aging calculation',
        bad.slice(0, 5).join('; '),
        'Age = whole days between created and retrieval time'
      );
  }

  // Unsupported trend claims
  const net = (md.match(/^- \*\*Net change in unresolved bugs \(7 days\):\*\* (.+)$/m) || [])[1];
  if (net && !/^Unavailable/.test(net) && !/baseline snapshot/.test(net))
    add(
      'Medium',
      'Historical comparison',
      `Net change "${net}" cites no baseline snapshot`,
      'Report net change only against a valid prior snapshot'
    );
  if (
    /^### Comparison with Previous Dashboard/m.test(md) &&
    /\| Total bugs \|/.test(md.split('### Comparison with Previous Dashboard')[1] || '') &&
    !/Baseline: snapshot retrieved/.test(md)
  )
    add(
      'Medium',
      'Historical comparison',
      'Comparison table without a stated baseline',
      'State the baseline snapshot'
    );
  if (!/^## Trends & Insights/m.test(md))
    add('Low', 'Trends section', 'No Trends & Insights section', 'Regenerate the dashboard');

  // Recommendations must cite bugs that appear in the dashboard
  const recs = md.split(/^## Recommendations\s*$/m)[1] || '';
  const body = md.split(/^## Recommendations\s*$/m)[0];
  const unknownKeys = [
    ...new Set([...recs.matchAll(/\b([A-Z][A-Z0-9_]*-\d+)\b/g)].map((m) => m[1])),
  ].filter((k) => !body.includes(`| ${k} |`));
  if (unknownKeys.length)
    add(
      'Medium',
      'Unsupported recommendation',
      `Recommendations cite ${unknownKeys.join(', ')} which no table lists`,
      'Ground every recommendation in the retrieved data'
    );

  // Snapshot cross-check
  if (snapshot) {
    const s = snapshot.summary || {};
    const pairs = [
      ['Total', total, s.total],
      ['Remaining', rem, s.remaining],
      ['Completed', done, s.completed],
      ['Unmapped', unm, s.unmapped],
    ];
    pairs.forEach(([k, a, b]) => {
      if (a !== null && b !== undefined && a !== b)
        add(
          'High',
          'Dashboard vs snapshot',
          `${k}: dashboard ${a}, snapshot ${b}`,
          'The dashboard was edited or built from different data — rebuild'
        );
    });
    if (snapshot.complete !== true)
      add(
        'High',
        'Snapshot completeness',
        'Snapshot is not marked complete',
        'Do not publish these counts'
      );
    if (
      snapshot.release &&
      !snapshot.release.verified &&
      relLine &&
      /verified via Jira/.test(relLine)
    )
      add(
        'High',
        'Release labelling',
        `Dashboard claims release-specific counts; snapshot says not verified (${snapshot.release.reason})`,
        'Label the counts project-wide'
      );
  }

  // Release-notes block
  if (releaseNote !== null) {
    const blocks = releaseNote.split(START).length - 1;
    const headings = (releaseNote.match(/^#{1,6}\s+Bug Status Summary\s*$/gim) || []).length;
    if (blocks > 1 || headings > 1)
      add(
        'High',
        'Release notes duplicates',
        `${blocks} Tracker block(s), ${headings} "Bug Status Summary" heading(s)`,
        'Keep one marker-delimited block; remove the duplicates by hand'
      );
    if (blocks === 0 && headings === 0)
      add(
        'Low',
        'Release notes',
        'No Bug Status Summary section',
        'Run tracker.js release-notes after confirming the target release note'
      );
    const rnTotal = num((releaseNote.match(/^\| Total bugs \| (\d+) \|/m) || [])[1]);
    if (rnTotal !== null && total !== null && rnTotal !== total)
      add(
        'Medium',
        'Release notes vs dashboard',
        `Release note Total bugs ${rnTotal}, dashboard ${total}`,
        'The summary is from another run — re-run release-notes with this run’s snapshot if it is the intended data'
      );
    if (
      /\*\*Scope:\*\* Release `/.test(releaseNote) &&
      snapshot &&
      snapshot.release &&
      !snapshot.release.verified
    )
      add(
        'High',
        'Release notes labelling',
        'Release note claims release-specific counts that the snapshot did not verify',
        'Re-run release-notes; counts must be labelled project-wide'
      );
  }
  return f;
}

function renderReview(findings, { dashboard }) {
  let md = `# Tracker Review — ${dashboard}\n\n`;
  if (!findings.length) return md + 'No discrepancies found.\n';
  md += `| # | Severity | Check | Evidence | Suggested correction |\n|---|----------|-------|----------|----------------------|\n`;
  findings.forEach(
    (x, i) =>
      (md += `| ${i + 1} | ${x.severity} | ${x.check} | ${String(x.evidence).replace(/\|/g, '-')} | ${x.fix} |\n`)
  );
  return md;
}

module.exports = { reviewDashboard, renderReview, tableAfter };
