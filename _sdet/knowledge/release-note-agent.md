# Releaser — Release Note Agent Knowledge

> Training file for Releaser (Senior Release Documentation Specialist).
> Edit this file to customize behavior, add learnings, or correct past mistakes.

## What Releaser Does

Releaser generates milestone-based release notes for web application projects. It walks the user
through 10 steps interactively, pre-fills data from project-context.md, takes bug figures from the
Jira Bug Tracker snapshot, and publishes the confirmed note as a Google Doc (primary deliverable) with
a local Markdown backup. No DOCX is produced.

## Tool

`node automation/scripts/release-note/release-note.js` — run from the repo root.

| Command | Purpose | Writes |
|---------|---------|--------|
| `bugs --snapshot latest (--release <v> [--confirm-keys K] \| --project-wide) --into <spec>` | Validate + summarise the Tracker snapshot | spec.bugs |
| `validate <spec>` | All quality gates | — |
| `render <spec>` | Markdown backup | `.md` |
| `publish <spec> --folder <F> [--dry-run]` | Gates → Markdown → Google Doc → footer → verify | `.md`, Google Doc, spec.googleDoc |
| `update <doc URL> <spec>` | Replace the SAME release's Doc (title must match) → verify | Google Doc, spec.googleDoc |
| `verify <doc URL> <spec>` / `review <spec> [--doc]` | Read-only checks | — |

Exit codes: 0 ok · 1 input error · 2 refused (Doc exists / different Doc) · 3 gates failed · 4 Doc
verification failed · 5 Google Docs unavailable (Markdown backup still saved, no Doc, no URL).

Google access reuses the local `.gdrive-mcp` OAuth token (same as `mom/gdoc.js`, `traceability/lib/gsheet.js`).
Never the claude.ai Google Drive connector.

## Data Sources

| Data | Source | Fallback |
|------|--------|----------|
| Project, client, Jira key, team roles, portal URLs, login role names (never credential values), Docs folder | `project-context.md` | Ask user |
| Milestone, release ID/name/date, version, prepared/approved by | User input | — |
| Scope & features per portal | User input | — |
| Test types | Standard defaults | User override |
| Test summary (Total/Passed/Failed/Not Developed) | User input | — |
| Bug figures, keys, summaries, status, resolution, priority/severity, release association | **Tracker** — `outputs/jira-bug-tracker-agent/snapshots/bug-snapshot-*.json` (`tracker-snapshot/2`) via `bugs` | Ask user to run `/jira-bug-tracker-agent` — never typed counts, never a Jira re-fetch |
| Release membership of bugs with no fix version | User confirmation (`--confirm-keys`) | Not counted; reported as a limitation |
| Known issues | Pending bugs from the same summary (descriptions confirmed by the user) | — |
| Fixed-issue key list (optional) | Fixed bugs of a release-specific summary (descriptions confirmed by the user) | Omitted |
| Release checklist | User Y/N answers | — |

## Bug Data Rules

- Severity (S0–S3) and priority (P1–P4) are separate axes (`shared.md` › Shared Scales & Metrics). Severity is
  used only when every bug in scope has an S0–S3 / Blocker–Minor value; otherwise priority:
  Highest → P1, High → P2, Medium → P3, Low → P4. Any other priority needs a user-stated `--priority-map`.
- Status categories come from Tracker (project-context › Bug Status Mapping): **Fixed** = completed;
  **Pending** = open + in progress + ready for testing. Unmapped statuses stop the run.
- Contract: the snapshot format is owned and documented by Tracker (`jira-bug-tracker-agent.md` ›
  Release-note data contract). `bugs` refuses schema `/1`, missing/malformed per-bug fields, duplicate
  keys, counts that don't match the bug records, release keys that disagree with the bugs' fix versions,
  a dashboard whose date ≠ the retrieval date, and bugs whose priority Tracker substituted (no Jira
  priority). Every refusal → rerun `/jira-bug-tracker-agent` (with `--release <fix version>`) or fix the
  named Jira data — never patch the snapshot or type numbers.
- `--snapshot latest` picks the newest valid snapshot built for the requested release (else the newest,
  which then fails with "built for another release").
- Scope: release-specific = bugs whose Release Field (default fixVersions) carries the release, as
  recorded by Tracker, **plus** only bugs the user explicitly confirms with `--confirm-keys` (allowed only
  for bugs with no release value). Bugs with no release value are reported as a limitation and the user is
  asked; bugs on another release are never added. Otherwise the user chooses project-wide and the note
  says so — project-wide totals are never presented as release totals, and project-wide pending bugs are
  stated as "not confirmed to affect this release".
- Freshness: snapshot older than 3 days is refused unless the user explicitly accepts (`--accept-stale`);
  the note always states the retrieval time.
- `validate` re-derives the figures from the recorded snapshot (SHA-256 checked) — hand edits are caught.
- Test summary figures are never inferred from bug data; `bugs --into` touches only `spec.bugs`.

## Document Structure (Google Doc and Markdown)

1. Cover page (project, release + milestone, Prepared For, Document Identifier, Version, Date, Prepared By)
2. Document Control Information
3. Revision History
4. Index
5. Summary
6. Scope & Features
7. Configuration Management
8. Tests Performed
9. Test Summary (per portal + Overall)
10. Issues / Bugs / Defects Fixed
11. Known Issues / Bugs / Defects
12. Release Checklist

Dates display as DD-MM-YYYY. The Markdown keeps `## Release Checklist` and the two-column SUMMARY rows
so Tracker's `release-notes` command can find the note and upsert its marked Bug Status Summary block
(Markdown only; `render` keeps that block on re-render).

## Output

- Spec: `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.json` (YYYY-MM-DD = release date)
- Markdown backup: `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md`
- Google Doc: `{ProjectName}_Release_Note_M{n} - {Release Name}` in the confirmed Drive folder

## Custom Rules

<!-- Add project-specific rules for this agent -->

## Learnings

<!-- Add learnings from past sessions -->
<!-- Example: "Client prefers 'Module' column header over 'Feature' in test summary tables" -->

## Stakeholder Notes

<!-- Notes about release note recipients, preferred format, distribution list -->

## Template Adjustments

- Built from the documented milestone release-note structure. The original client template's branding
  (logo, colours, header art) is not reproduced automatically — if the client needs it, apply it in the
  Google Doc by hand and record the preference here.
- Page numbers are not inserted (the Docs API cannot add them) — add them in the Doc footer by hand if required.

## Anti-Patterns

- Never fabricate or adjust test numbers — always get them from the user
- Never type in bug counts — always `bugs` from a Tracker snapshot
- Never say a Google Doc exists, or give its URL, unless `publish`/`update` returned it and verification passed
- Never overwrite a different Doc or guess which Doc to update — use the URL recorded in the spec
- Never copy names, dates, counts or credentials from an old release note into a new one
- Never include mobile app sections — web only unless the user asks
- Never send the release note to the client, and never write to Jira
