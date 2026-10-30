'use strict';
/**
 * release-notes.js — picks the release note to update and upserts Tracker's "Bug Status Summary".
 *
 * Selection never defaults to "the latest file": the target is either the file the user named, or the
 * single ReleaseNote-*.md whose SUMMARY table (Release ID / Release Name / Release Version / Fix Version)
 * equals the requested release. Zero or several matches → nothing is written.
 *
 * Upsert is marker-delimited and idempotent: only the text between the tracker markers is replaced;
 * a hand-written "Bug Status Summary" heading outside markers, or duplicated/broken markers, is a
 * conflict and nothing is written. Original line endings are preserved; the write is atomic.
 */
const fs = require('fs');
const path = require('path');
const { START, END } = require('./render');

const RELEASE_FIELDS = ['release id', 'release name', 'release version', 'fix version'];

function releaseValues(text) {
  const vals = [];
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|\s*$/);
    if (m && RELEASE_FIELDS.includes(m[1].toLowerCase()) && m[2]) vals.push(m[2]);
  }
  return vals;
}

function within(dir, file) {
  const rel = path.relative(path.resolve(dir), path.resolve(file));
  return rel && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function selectReleaseNotes({ dir, release, file }) {
  if (file) {
    if (!within(dir, file)) return { status: 'invalid', reason: `${file} is outside ${dir}` };
    if (!fs.existsSync(file) || !/\.md$/i.test(file))
      return { status: 'not_found', reason: `${file} does not exist or is not a .md release note` };
    return { status: 'selected', file: path.resolve(file), by: 'user-specified file' };
  }
  if (!release)
    return {
      status: 'no_release',
      reason: 'no release supplied — the target release note cannot be identified',
    };
  const candidates = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => /^ReleaseNote-.*\.md$/i.test(f))
    : [];
  const matches = candidates.filter((f) =>
    releaseValues(fs.readFileSync(path.join(dir, f), 'utf8')).some(
      (v) => v.toLowerCase() === release.toLowerCase()
    )
  );
  if (matches.length === 1)
    return {
      status: 'selected',
      file: path.resolve(dir, matches[0]),
      by: `SUMMARY release field = "${release}"`,
    };
  if (!matches.length)
    return {
      status: 'not_found',
      reason: `no release note in ${dir} has Release ID/Name/Version "${release}"`,
      candidates,
    };
  return {
    status: 'ambiguous',
    reason: `${matches.length} release notes match "${release}"`,
    candidates: matches,
  };
}

function upsertSection(text, block) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const body = block.replace(/\r?\n/g, eol);
  const starts = text.split(START).length - 1;
  const ends = text.split(END).length - 1;
  if (starts === 0 && ends === 0) {
    const lines = text.split(/\r?\n/);
    if (lines.some((l) => /^#{1,6}\s+bug status summary\s*$/i.test(l)))
      return {
        status: 'conflict',
        reason:
          'a "Bug Status Summary" section exists without Tracker markers (manually authored) — not overwritten',
      };
    const idx = lines.findIndex((l) => /^##\s+release checklist\b/i.test(l));
    if (idx >= 0) {
      const before = lines
        .slice(0, idx)
        .join(eol)
        .replace(/(\r?\n)*$/, '');
      return {
        status: 'inserted',
        text: before + eol + eol + body + eol + eol + lines.slice(idx).join(eol),
      };
    }
    const trimmed = text.replace(/(\r?\n)*$/, '');
    return { status: 'inserted', text: (trimmed ? trimmed + eol + eol : '') + body + eol };
  }
  const si = text.indexOf(START);
  const ei = text.indexOf(END);
  if (starts !== 1 || ends !== 1 || ei < si)
    return {
      status: 'conflict',
      reason: `Tracker markers are duplicated or malformed (${starts} start, ${ends} end) — fix by hand`,
    };
  const next = text.slice(0, si) + body + text.slice(ei + END.length);
  return next === text ? { status: 'unchanged', text } : { status: 'updated', text: next };
}

function writeAtomic(file, text) {
  const tmp = `${file}.tracker-tmp`;
  fs.writeFileSync(tmp, text, 'utf8');
  fs.renameSync(tmp, file);
}

module.exports = { selectReleaseNotes, upsertSection, releaseValues, writeAtomic };
