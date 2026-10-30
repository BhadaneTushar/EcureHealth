'use strict';
/**
 * verify.js — checks a created Google Doc (its Drive HTML export) against the document model:
 * required headings exactly once, every expected table cell-for-cell (metadata, test totals, bug
 * counts, checklist answers), links, page breaks, and no credentials / placeholders.
 * Pure: the caller supplies the exported HTML.
 */
const D = require('./doc');

function decode(s) {
  return String(s)
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&');
}
const text = (html) =>
  decode(String(html).replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

/** Google wraps links as https://www.google.com/url?q=<target>&sa=… — unwrap to the target. */
function unwrap(href) {
  const h = decode(href);
  const m = h.match(/^https?:\/\/www\.google\.com\/url\?(.*)$/);
  if (!m) return h;
  const q = new URLSearchParams(m[1]).get('q');
  return q || h;
}
const normUrl = (u) => String(u).trim().replace(/\/+$/, '').toLowerCase();

function parseHtml(html) {
  const body = String(html)
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<head[\s\S]*?<\/head>/i, '');
  const headings = [...body.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: text(m[2]),
  }));
  const tables = [...body.matchAll(/<table\b[\s\S]*?<\/table>/gi)].map((t) =>
    [...t[0].matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map((r) =>
      [...r[0].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) => text(c[1]))
    )
  );
  const links = [...body.matchAll(/<a\b[^>]*href="([^"]+)"/gi)].map((m) => unwrap(m[1]));
  const breaks = (body.match(/page-break-before:\s*always/gi) || []).length;
  return { headings, tables, links, breaks, text: text(body) };
}

/** → { ok, checks:[{name, ok, detail}] } — `ok` is false when any mandatory check fails. */
function verifyDoc(html, m) {
  const doc = parseHtml(html);
  const exp = D.expectations(m);
  const checks = [];
  const add = (name, ok, detail = '', mandatory = true) =>
    checks.push({ name, ok: !!ok, detail, mandatory });

  for (const h of D.REQUIRED_HEADINGS) {
    const n = doc.headings.filter((x) => x.text === h).length;
    add(`heading "${h}"`, n === 1, n === 1 ? '' : `found ${n} time(s)`);
  }
  add('title', doc.text.includes(D.plain(m.blocks[0].text)), 'cover title missing');
  add(
    'table count',
    doc.tables.length === exp.tables.length,
    `expected ${exp.tables.length}, found ${doc.tables.length}`
  );
  exp.tables.forEach((t, i) => {
    const got = doc.tables[i];
    const same = !!got && JSON.stringify(got) === JSON.stringify(t);
    let detail = '';
    if (!same && got) {
      const r = t.findIndex((row, j) => JSON.stringify(row) !== JSON.stringify(got[j]));
      detail = `row ${r + 1}: expected ${JSON.stringify(t[r])}, found ${JSON.stringify(got[r])}`;
    } else if (!got) detail = 'missing';
    add(`table ${i + 1} (${t[0].join(' | ')})`, same, detail);
  });
  const have = new Set(doc.links.map(normUrl));
  exp.links.forEach((l) =>
    add(`link ${l}`, have.has(normUrl(l)), 'not a clickable link in the Doc')
  );
  add(
    'credential note',
    doc.text.includes(D.CREDENTIAL_NOTE),
    'standard credentials statement missing'
  );
  const creds = D.scanCredentials(doc.text);
  add('no credentials', !creds.length, creds.join(', '));
  const ph = D.PLACEHOLDER_PATTERNS.filter(
    (re) => re.source !== '^\\s*\\[[^\\]]*\\]\\s*$' && re.test(doc.text)
  );
  add('no placeholders', !ph.length, ph.map(String).join(', '));
  add(
    'page breaks',
    doc.breaks >= exp.breaks,
    `expected ${exp.breaks}, found ${doc.breaks} — check layout by hand`,
    false
  );
  return { ok: checks.every((c) => c.ok || !c.mandatory), checks };
}

module.exports = { parseHtml, verifyDoc, unwrap, decode };
