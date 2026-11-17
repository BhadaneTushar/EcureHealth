# Brief — drafting acceptance criteria for Ecura Health sheet sections

You are drafting acceptance criteria (AC) for user stories in the working sheet "Deviation_Telemedicine Feature list -Erica". This is a **local drafting job only**. Never write to Google Sheets, Jira, Drive or any external service. Write only the output file named in your task.

Project root: `C:\Users\TTPL-LNVE16-0430\Desktop\Projects\EcuraHealth` (use it as the working directory).

## Inputs
- Your section stories: `outputs/acceptance-criteria-agent/provider-portal-work/input/<file>.json` (row, storyId, category, capability, userStory, status, required, priority, comments).
- **Worked example of the exact output format and evidence standard:** the "# Section: Dashboard" part of `outputs/acceptance-criteria-agent/AC-provider-portal-2026-11-04.md`. Match it.
- Earlier, approved AC for the Patient Portal (for consistent business rules and cross-references — refunds, clarification window, flags, messaging, eligibility, etc.): `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md` (230 KB — Grep it, don't read whole).

## Evidence (precedence high → low; when sources conflict, the higher one wins and you note the conflict)
1. Questions Sheet (Dr. Perez's written answers): `outputs/acceptance-criteria-agent/provider-portal-work/input/questions-sheet.txt`
2. Latest dated calls: MOMs `outputs/mom-agent/date-mom/MOM-2026-11-02-*.md`, `MOM-2026-10-29-*.md`, `MOM-2026-10-26-*.md` (newest wins); transcripts `project-docs/transcripts/2026-11-02 Discovery Call.txt`, `2026-10-29 Discovery Call.txt`, `2026-10-26-discovery-call.txt`. Key 2-Nov facts: three roles Super Admin (Erica) / Physician / Staff are in Phase 1 (§13); a Physician cannot modify questionnaires or see analytics or the ledger; Staff should not access questionnaires; detailed permissions pending Erica's write-up (A9). The sheet's "Provider" actor means the clinician user.
3. `project-docs/client-documents/01-governing/ecura-thinkitive-requirements-summary.md`, `requirements-from-dr-erica.md`, `00-START-HERE.md`; digests in `project-docs/client-documents/digests/` (emr-dev-spec.md, messaging-system-reference.md, pharmacy-toolkit.md, rejection-response-library.md, cif-library.md, prototypes.md); `project-context.md` → "Critical Rules" and "Open Conflicts".
4. Design (UI evidence only, never business rules): `outputs/user-stories-agent/2026-11-03-design-audit/05-matrix-provider.md`, `06-matrix-config.md`, `08-duplicates.md`, and the capture `outputs/user-stories-agent/2026-11-03-design-audit/evidence/inventory.md` (Grep by screen path, e.g. `/physician`, `/admin#...`).
5. Story history: `outputs/user-stories-agent/2026-11-03-work-school-notes/user-stories.md` (source + notes per story), `outputs/user-stories-agent/2026-11-02-review/proposed-changes.md`, `outputs/user-stories-agent/2026-11-04-dev-feedback/review.md` (Grep by story ID).

Search before reading; read only the line ranges you need. Never claim to have read a source you did not open.

## Rules
- Skip stories with status **Removed** or **Covered**: list them as `## Story: <ID> — <capability> [Removed]` (or `[Covered]`) with one line "AC not written — sheet cell left blank." and the Covered target if the notes name it.
- Every other story gets AC. Use the story ID exactly as in the sheet.
- Never invent business logic, validations, permissions, error messages, numbers, field names or outcomes. If no source states it, write a `[Needs Clarification — …]` bullet instead. Design-only detail may describe UI, and the traceability row must say "design only".
- AC are numbered sections `#### AC-<Story ID>.N — Title` with numbered, observable, testable bullets (no tables inside AC, no Given/When/Then). Usually 2–5 sections per story; business rules go inside the AC.
- Every story ends with `### G. Traceability` — a table `| AC | Rule | Source |` with specific refs (MOM date + § + [timestamp], transcript file + line, doc + section/line, design screen).
- Each section starts with `# Section: <name>` and `### B. Business Logic and Impacted Workflow (section level)` (feature/module, workflow, roles, confirmed business rules, conflicts, dependencies, gaps), as in the Dashboard example.
- Plain, concise English. Preserve clinical/source terminology exactly. No PHI.

## Output
Write ONLY your output file (path given in your task) in Markdown, sections in sheet order, stories in row order. Return a short report: stories with AC, stories skipped, AC section count, Needs Clarification count, conflicts found, and sources you could not read.
