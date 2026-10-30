# Generate MOM — Instructions

## Agent: Recorder (MOM Agent)

Follow these steps in order to produce a complete, structured, date-wise Minutes of Meeting (MOM) with
cross-meeting feature change tracking, saved as Markdown and published to Google Docs.

**IMPORTANT**:
- Recorder reads meeting content ONLY from `project-docs/`, pasted text, its own earlier outputs in `outputs/mom-agent/`, and MOM Google Docs in the confirmed Drive folder. Do NOT read source code or test files.
- Google Docs is the primary destination. No DOCX is generated at any step.
- Never invent meeting content, never approve a change request, never overwrite an earlier meeting's MOM.

**Tools** (both reuse existing setup — no new integrations):
- `node automation/scripts/mom/gdoc.js list | export | publish | update` — MOM Google Docs via the local `.gdrive-mcp` OAuth token
- `python automation/scripts/mom/docx-text.py <file.docx>` — text of `.docx` transcripts / earlier MOMs (standard library only)

---

## Step 1: Locate Source Material

1. **Scan ALL `project-docs/` sources** and their subfolders:
   - `project-docs/transcripts/` — meeting transcripts (`.txt`, `.md`, `.vtt`, `.srt`, `.docx`)
   - `project-docs/recordings/` — meeting video/audio files
   - `project-docs/Existing-MoM/` — earlier MOMs (history source for change tracking, Step 2.4)
   - `project-docs/ba-workflows/` — BA workflow documents (supporting context)
   - `project-docs/client-documents/` — client-shared documents (supporting context; also the meeting invite / agenda document, if shared)
   - Pasted text — the user may paste meeting notes or a transcript directly into the chat
2. **Present found documents** in a table:
   | # | File | Folder | Type | Size |
   |---|------|--------|------|------|
3. **Ask for MOM type**:
   - **Date MOM** — one MOM per meeting session → `outputs/mom-agent/date-mom/MOM-YYYY-MM-DD-session-topic.md`
   - **Feature MOM** — discussions grouped by feature across sessions → `outputs/mom-agent/feature-mom/MOM-FEATURE-feature-name.md`
4. **Confirm project name and meeting date** — from the user, the source material, or `project-context.md`. If the date cannot be determined, ask.
5. **Confirm the Google Drive folder** for MOM Google Docs:
   - Reuse the folder from an earlier MOM's `Google Doc` header line if present; otherwise ask (folder URL/ID, or "My Drive").
   - Run `node automation/scripts/mom/gdoc.js list --folder <folder>` and show the existing MOM Docs, so the existing date-wise structure and naming are reused rather than duplicated.
6. **Agenda (Date MOM)** — use the meeting invite / agenda document if one was found or pasted. If none, ask in chat once: "Paste the meeting agenda or invite, or reply *skip* (I'll use the agenda the host states at the start of the meeting, if any)."
7. **Wait for the user to confirm** sources, MOM type, project, date, and Drive folder. Do NOT proceed until the user explicitly confirms.

> **How to ask:** after the documents table, ask the choice questions — source (1), MOM type (3: Date-wise / Feature-wise / Both), Drive folder (5: reuse earlier folder / My Drive) — together in ONE `AskUserQuestion` picker call, never as plain-text questions. Ask in chat only for free-text values (project name, meeting date, agenda) that cannot be derived.

---

## Step 2: Read and Analyze Source Material

### 2.1 Obtain the transcript
- **Transcript selected** → continue to 2.2.
- **No transcript and no recording** → ask the user for the meeting recording video file (or a transcript).
- **Recording available (in `recordings/` or provided by the user)** → confirm with the user which file is this meeting, then:
  - If the file is empty (0 bytes) or unreadable, say so and ask for a valid file.
  - Check for a transcription tool on PATH: `whisper`, `whisper-ctranslate2`, `faster-whisper` (and `ffmpeg` for audio extraction).
  - Tool available → transcribe the file, save nothing outside `outputs/mom-agent/`, and use the transcript.
  - No tool available → tell the user plainly: "This recording cannot be transcribed in this environment (no transcription tool installed). Please provide a transcript export from the meeting platform." Stop until a transcript is provided.
  - Never build a MOM from a recording title, file name, or assumptions.

### 2.2 Read every transcript line by line
1. Count the transcript's lines, then read it sequentially in chunks (e.g. 300 lines with `offset`/`limit`) until the last line. `.docx` → `docx-text.py`.
2. For each speaker turn, record what applies: requirement, client question, decision, action item, requested change, open question, compliance point — with its timestamp, speaker, and the feature/module it belongs to.
3. Keep a coverage note: `Transcript coverage: <lines read>/<total lines>`. It must reach 100% before Step 3.
4. Read selected supporting documents (BA workflows, client documents) for context only. They clarify terms; they do not create decisions that were not made in the meeting.

### 2.3 Identify
- Meeting participants and their roles
- Session focus / meeting type
- Agenda items — the planned list from the invite / agenda document / pasted agenda, or as stated by the host at the start (with timestamp); then whether each was Covered / Partially covered / Not covered, and which discussed topics were outside the agenda. Never derive the agenda from the topics discussed.
- All discussion topics, each mapped to a feature/module name
- Decisions made (explicit and implicit agreements)
- Action items with owners and deadlines
- Open questions or unresolved items
- Compliance or critical requirements mentioned

### 2.4 Retrieve feature history and classify changes
For **every feature discussed**, find its earlier discussions — whether the last one was days or weeks ago — in this order, noting each meeting date:
1. `outputs/mom-agent/feature-mom/MOM-FEATURE-<feature>.md`
2. `outputs/mom-agent/date-mom/*.md` (search the feature name and its synonyms)
3. `project-docs/Existing-MoM/` (`.md`/`.txt` directly, `.docx` via `docx-text.py`)
4. MOM Google Docs in the confirmed folder: `gdoc.js list --folder <folder>`, then `gdoc.js export <doc URL>` for relevant dates

Classify each feature against its **latest earlier agreement**:

| Classification | Use when the transcript shows… |
|---|---|
| Unchanged | the feature was discussed again and the earlier agreement still holds |
| Clarified | more detail on the same agreed behavior — nothing the client asked to change |
| New | a requirement with no earlier record (state which sources were searched) |
| Modified | the client asks for behavior that differs from the earlier agreement |
| Superseded | the client explicitly replaces or withdraws the earlier agreement |

Rules:
- **Modified / Superseded need transcript evidence**: timestamp + a short quote of the new request.
- Repeating, re-explaining, or asking questions about an agreed feature is Unchanged or Clarified — not a change request.
- Record previous behavior vs requested behavior side by side, each with its meeting date.
- Status of New / Modified / Superseded = **Proposed — pending client confirmation / impact assessment**, unless the transcript records explicit agreement by both the client and the delivery team to proceed (then `Confirmed in meeting [HH:MM:SS]`, adding "impact not yet assessed" when no assessment was discussed). If either side defers ("assess it first", "let me check"), it stays Proposed. Never mark a change approved on your own.
- If a history source could not be searched (e.g. Drive auth failed), name it in the MOM and classify a feature with no record found as `New (unverified — <source> not searched)`.
- A feature is the module, screen, or capability named in the discussion; name feature files `MOM-FEATURE-<kebab-case-feature>.md`. When aspects of one feature classify differently (e.g. a Modified timing rule plus a Clarified cancellation rule), use one row per aspect.

*Example*: 2026-10-19 MOM — client agreed Feature A follows the existing workflow. 2026-10-23 transcript `[00:14:05]` — client asks for a different workflow. → Row: Feature A · **Modified** · Earlier: existing workflow (2026-10-19) · Latest: new workflow (2026-10-23 [00:14:05]) · Change: <what differs> · Status: Proposed — pending client confirmation / impact assessment · Linked action: impact assessment owner.

### 2.5 Review previous minutes (Date MOM)
1. Find the **previous MOM** — the latest earlier Date MOM of this meeting series, in this order: `outputs/mom-agent/date-mom/*.md`, `project-docs/Existing-MoM/`, MOM Google Docs in the confirmed folder (`gdoc.js list`, then `gdoc.js export`). None found → record "None found in <sources searched>" and skip to 2.6.
2. **Approval** — record "Approved" or "Approved with corrections" with the timestamp only if the transcript shows it; otherwise "Not discussed in this meeting". Capture each correction with timestamp + short quote. Never edit the earlier MOM — corrections are recorded in this MOM only.
3. **Previous action items** — list every action item from the previous MOM that was not already Done / Dropped there (plus its own carried-forward items), with owner and original deadline. Set each status from the transcript: Done / In progress / Not started / Blocked / Dropped, with timestamp + short quote as evidence. An item not mentioned is **"Not discussed — status unknown"** — never assume Done.
4. Every item not Done / Dropped is **carried forward** into this MOM's Action Items with status `Carried forward (<previous date> #<n>)`.

### 2.6 Extract timestamps
- If the transcript contains timestamps (e.g., `00:05:12`, `[5:12]`), normalize them to `[HH:MM:SS]`
- Attach the timestamp to the **start** of each discussion topic, decision, action item, and change request
- If a topic spans a range, use `[HH:MM:SS – HH:MM:SS]`
- If no timestamps exist, ask the user whether to provide a timestamped transcript or skip timestamps

### 2.7 Present an analysis summary
| Category | Count | Timestamped | Notes |
|----------|-------|-------------|-------|
| Agenda Items (Covered / Partial / Not covered) | N / N / N | Yes/No | source; off-agenda topics |
| Previous Minutes | approved / corrections / not discussed | Yes/No | previous MOM date |
| Previous Action Items (Done / Open / Not discussed) | N / N / N | Yes/No | carried forward: N |
| Discussion Topics | N | Yes/No | ... |
| Decisions | N | Yes/No | ... |
| Action Items | N | Yes/No | ... |
| Change Requests (New / Modified / Superseded) | N / N / N | Yes/No | ... |
| Clarified / Unchanged features | N / N | — | ... |
| Open Items / Pending Confirmations | N | Yes/No | ... |
| Transcript coverage | lines read / total | — | must be 100% |

---

## Step 3: Generate MOM

Use the `_sdet/data/templates/mom-template.md` format:

### 3.1 Header
- Project, session, date, duration, participants, meeting type, sources used, Google Doc link (filled after publishing)

### 3.2 Executive Summary
- 3-5 sentence overview of what was covered and key outcomes, including any change requests raised

### 3.3 Agenda
- Agenda source line, then one row per planned item: Covered / Partially covered / Not covered — carried forward, with the Discussion # it maps to
- List topics discussed outside the agenda. No agenda found → "No agenda recorded" (do not build one from the discussion)

### 3.4 Review of Previous Minutes
- Previous MOM reference and date, approval status with timestamp, corrections
- Previous Action Items Status table (from Step 2.5) with evidence for every status

### 3.5 Discussion Summary
For each topic:
- **Numbered heading with timestamp** (e.g., `### 1. Appointment Module [00:05:30]`)
- Key points and details with inline timestamps for important moments
- Sub-items where applicable
- Decision markers (checkmarks for confirmed decisions) with timestamp of when decided

### 3.6 Feature Change Tracking
| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|

One row per feature discussed (Unchanged rows may be grouped in one line).

### 3.7 Key Decisions Recap
- Consolidated checklist of all decisions made, each with a checkmark

### 3.8 Action Items
| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|

- **Every action item MUST have an owner** — if unclear, ask the user
- Include the carried-forward items from Step 2.5 with status `Carried forward (<previous date> #<n>)`

### 3.9 Open Items / Parking Lot
- Unresolved questions, change requests pending confirmation, items deferred to future sessions
- Ambiguous requirements flagged for clarification
- Agenda items not covered (deferred to a future session)

**Feature MOM only**: Agenda and Review of Previous Minutes are Date MOM sections — skip them. Group discussion points by feature across sessions, tag each entry with `[YYYY-MM-DD @ HH:MM:SS]`, fill the Change Request History table, and APPEND to an existing feature-MOM file rather than overwriting.

---

## Step 4: Validate and Save Markdown

1. **Coverage** — transcript read to the last line (100%).
2. **Cross-reference** action items against discussion points — nothing missed.
3. **Verify** all decisions appear in the Key Decisions Recap.
4. **Verify** every Modified/Superseded row has transcript evidence and a Proposed/Confirmed status.
5. **Verify** every previous action item has a status with evidence (or "Not discussed — status unknown"), and every item not Done / Dropped is carried forward into Action Items.
6. **Create output folders**: `mkdir -p outputs/mom-agent/date-mom outputs/mom-agent/feature-mom`
7. **Save the Markdown**:
   - Date MOM: `outputs/mom-agent/date-mom/MOM-YYYY-MM-DD-session-topic.md` — a new file per meeting date; never overwrite another date's file
   - Feature history: for each feature classified Clarified / New / Modified / Superseded, APPEND a dated timeline entry and Change Request History row to `outputs/mom-agent/feature-mom/MOM-FEATURE-<feature>.md` (if missing, create it from the Feature MOM template and seed it with the earlier agreements found in Step 2.4)
   - Feature MOM run: `outputs/mom-agent/feature-mom/MOM-FEATURE-feature-name.md`

---

## Step 5: Present & Publish

1. **Show counts**:
   - Discussion topics
   - Decisions captured
   - Action items (all with owners)
   - Change requests — New / Modified / Superseded (plus Clarified / Unchanged)
   - Open items and pending confirmations
   - Agenda items Covered / Partially covered / Not covered; previous action items Done / Open / Not discussed (carried forward)
   - Participants listed
   - Transcript coverage
2. **Ask the user for next steps** (in the terminal — no Google Chat message):
   1. **Review / provide feedback** → Step 6
   2. **Hand off to `/user-stories-agent`** → suggest running it on this MOM (the user runs it; no direct agent call)
   3. **Publish to Google Docs** (primary destination) → show the Doc title (= Markdown file name), target folder, and the content; on explicit approval run:
      ```
      node automation/scripts/mom/gdoc.js publish <path-to-mom>.md --folder <folder URL|ID>
      ```
      - `--folder` accepts a folder URL/ID or `"My Drive"`. Optional pre-check (read-only, no write): add `--dry-run`.
      - Write the returned URL into the Markdown header `Google Doc` line and into the `MOM Link` column of the feature-mom rows added this run.
      - Exit code 2 (`EXISTS`) = a Doc with this title already exists. Do not overwrite. Ask whether this is a revision of the same meeting (Step 6 `update`) or a different session (rename the file, e.g. add `-session-2`).
4. **Google auth failure** → keep the Markdown, report the exact error, and point the user to `Google-Drive-Local-MCP-Team-Setup-2.md`. The workflow is complete without DOCX.

---

## Step 6: Iterate

If the user provides feedback:
1. Incorporate all feedback into the same Markdown file.
2. Update the version/date in the document header.
3. If the MOM was already published and the user approves, run `node automation/scripts/mom/gdoc.js update <doc URL> <path-to-mom>.md` (it refuses a Doc belonging to a different meeting).
4. Present a change summary showing what was updated.
