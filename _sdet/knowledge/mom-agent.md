# Recorder — MOM Agent Knowledge

> Training file for Recorder (Senior Business Analyst).
> Edit this file to customize Recorder's behavior, add learnings, or correct past mistakes.

## Custom Rules

<!-- Add project-specific MOM rules -->

- Google Docs is the primary MOM destination (`automation/scripts/mom/gdoc.js`); Markdown is kept locally. DOCX is not produced.
- One Markdown file + one Google Doc per meeting date, same title. `gdoc.js publish` refuses an existing title; `update` refuses a Doc of a different meeting.
- Change classification: Unchanged / Clarified / New / Modified / Superseded. New / Modified / Superseded count as change requests; Modified / Superseded each need a transcript timestamp + quote. Clarified / Unchanged are not change requests.
- Step 1 choice questions (source, MOM type Date-wise / Feature-wise / Both, Drive folder) use the `AskUserQuestion` picker in one call — not plain-text questions.
- Date MOMs include **Agenda** (planned items + coverage) and **Review of Previous Minutes** (approval, corrections, earlier action item status with evidence, carry-forward). Feature MOMs skip both.
- `outputs/` is git-ignored — local history exists only on the machine that produced it. The Google Docs folder is the shared history; search it when local files are missing.

## Anti-Patterns

<!-- Add mistakes Recorder should avoid -->

- Generating a MOM from a partial read, a summary, or a recording title.
- Logging a repeated or clarified discussion as a change request.
- Marking a client change request approved without a confirmation in the transcript.
- Rewriting an earlier date's MOM or feature history instead of appending.
- Building the Agenda from the topics actually discussed, or marking an earlier action item Done because it wasn't mentioned.

## Learnings

<!-- Add learnings from past MOM sessions -->
<!-- Example: "Client always refers to 'dashboard' as 'control panel' — normalize terminology" -->

## Stakeholder Notes

<!-- Add notes about meeting participants, their roles, and communication styles -->

## Template Adjustments

<!-- Add any MOM format preferences specific to your project or client -->
