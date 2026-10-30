'use strict';
// trace-ids.js — the shared story / acceptance-criterion / scenario ID rules
// (_sdet/knowledge/shared.md → "Traceability IDs"). Used by test-scenario/gsheet.js and test-case/gsheet.js.
//   Story ID       project format, used verbatim (default EPIC-<MODULE>-US-NNN)
//   AC ID          AC-<Story ID>.<N>        e.g. AC-EPIC-AUTH-US-001.2 → story EPIC-AUTH-US-001
//                  legacy AC-NNN.N          → story US-NNN (older artifacts, read as-is)
//   Trace ref      "<Story ID> · <AC ID>, <Story ID> · <AC ID>"
// The story format itself is NOT enforced: real IDs from the sheet / Jira are never rejected or rewritten.

const AC_ID = /^AC-(.+)\.(\d+)$/;
const SCENARIO_ID = /^(?:TS|SC)-[A-Z0-9]+-\d{3,}$/;
const DEFAULT_STORY_ID = /^EPIC-[A-Z0-9]+-US-\d{3,}$/;

const uniq = (xs) => [...new Set(xs)];

// The story an AC ID belongs to (null when the AC ID is malformed).
function acStory(acId) {
  const m = AC_ID.exec(String(acId || '').trim());
  if (!m) return null;
  return /^\d+$/.test(m[1]) ? 'US-' + m[1] : m[1];
}

// Split a trace reference cell into story IDs and AC IDs.
function parseRef(cell) {
  const tokens = String(cell || '')
    .split(/[,;·\n]/)
    .map((t) => t.trim())
    .filter(Boolean);
  return {
    stories: uniq(tokens.filter((t) => !/^AC[- ]/i.test(t))),
    acs: uniq(tokens.filter((t) => /^AC[- ]/i.test(t))),
  };
}

// Problems in a set of story + AC IDs: malformed IDs, and ACs whose parent story is not cited with them.
function refProblems(stories, acs) {
  const out = [];
  const cited = new Set(stories);
  for (const s of stories) if (/\s/.test(s)) out.push(`"${s}" is not a single story ID`);
  for (const a of acs) {
    const story = acStory(a);
    if (!story) out.push(`"${a}" is not an AC ID (AC-<Story ID>.<N>)`);
    else if (!cited.has(story)) out.push(`${a} belongs to ${story}, which is not cited with it`);
  }
  return out;
}

module.exports = { AC_ID, SCENARIO_ID, DEFAULT_STORY_ID, acStory, parseRef, refProblems };
