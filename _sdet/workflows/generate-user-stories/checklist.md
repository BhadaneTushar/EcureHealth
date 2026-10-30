# Generate User Stories — Checklist

## Agent: Narrator (User Stories Agent)

### Sources & Baseline
- [ ] Existing user-story Google Sheet read with `gsheet.js read` (baseline.json saved), or a new sheet confirmed for a greenfield project
- [ ] Source table presented with dates or versions; inaccessible sources listed separately
- [ ] User selected the sources and confirmed the scope (Full / Feature-specific / Incremental)
- [ ] Only missing project context was asked for (project-context.md checked first)

### Analysis
- [ ] Existing user stories were reviewed before any new story was proposed
- [ ] All selected, accessible sources analyzed (transcripts line by line); nothing claimed as analyzed that wasn't read
- [ ] Requirement evolution tracked across meetings (original → latest confirmed, with sources)
- [ ] Requirements and design coverage checked across roles, workflows, and screens (screenshots / Figma / HTML)
- [ ] Every requirement classified Covered / Partially covered / Missing / Conflicting / Unclear (no double counting)
- [ ] Conflicts and assumptions kept separate from confirmed requirements

### Stories
- [ ] Every proposed story reads "As a [role], I should be able to [capability], so that [benefit]."
- [ ] Every story names the actual role(s) (no umbrella term such as "Provider", no role-note row)
- [ ] No acceptance criteria, Given/When/Then, or test cases generated
- [ ] New stories are not duplicates of capabilities already covered
- [ ] Estimates and priority not invented for New stories
- [ ] INVEST check run on every New and Modified story; each ⚠️ has a reason and a proposed fix
- [ ] Every story failing Small has a proposed split into vertical slices (not by frontend / backend / API / DB layer); split parts listed as New with their own IDs
- [ ] INVEST results recorded in the analysis (§3.8) only — no INVEST column added to the sheet
- [ ] Existing IDs, Sr. No., and history preserved; ID format or new columns proposed and approved before use
- [ ] User Story ID is the first column; Source Reference and Notes or Change Rationale exist (or the missing ones were proposed)
- [ ] ID, Source Reference, and Notes filled for every New and Modified story where evidence exists; nothing fabricated

### Status & Approval
- [ ] Status values come only from the sheet's own dropdown (Retained / Removed / Modified / New / TBD / Covered); no new labels
- [ ] Statuses follow the definitions (Modified ≠ wording-only; Removed needs evidence; Covered ≠ Retained)
- [ ] Change proposal (status table, gap analysis, traceability matrix) presented and approved before any edit
- [ ] Removals separately approved; only the approved part of the proposal was applied

### Sheet Update
- [ ] `apply --dry-run` passed before the real apply
- [ ] The same supplied sheet was updated (no replacement copy, no .xlsx or CSV)
- [ ] Every verification line OK, or the failure or limitation was reported with a manual change list
- [ ] No unauthorized deletion, renumbering, or overwrite

### Output
- [ ] user-stories-analysis.md saved with source summary, coverage summary, proposed changes, INVEST check, gap analysis, traceability matrix, and update summary
- [ ] changes.json contains only approved changes
- [ ] user-stories.md generated with `gsheet.js md` in the same format as the sheet; analysis story tables use the sheet columns
- [ ] Acceptance Criteria Agent suggested as the next step (not triggered automatically)
