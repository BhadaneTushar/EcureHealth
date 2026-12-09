# Shared Agent Knowledge

> This file is loaded by ALL agents. Rules here apply across the entire QA team.
> Edit this file anytime to train all agents simultaneously.

## Project-Specific Rules

<!-- Add project-specific rules when starting a new project -->
<!-- Example: "All test IDs must use the format PROJECT-TC-001" -->

## Universal Rules (ALL agents MUST follow)

### Code & Framework Standards
- Playwright conventions (language, POM, locator priority, waits, file naming, tags) live in **`automation/CLAUDE.md`** only. Agents that write or review automation code follow that file.
- **NEVER** hardcode or commit credentials or `.env` files. Read them from `process.env`.

### Token Budget
- Load reference files, templates and workflow folders only at the step that needs them, not at activation.
- Terminal replies stay short: result first, about 10 lines or fewer. Full detail goes to the output files; point to the file instead of repeating its content. Errors, failed tests and approval requests keep full detail.
- Read large files by section (Grep first, then the needed line range). Guide: `docs/token-optimization.md`.

### Naming Conventions
| Entity | Format | Example |
|--------|--------|---------|
| Test Case IDs | TC-MODULE-NNN | TC-AUTH-001 |
| Bug IDs | BUG-MODULE-NNN | BUG-CART-003 |
| Requirement IDs (functional) | FR-MODULE-NNN | FR-AUTH-001 |
| Requirement IDs (non-functional) | NFR-CATEGORY-NNN | NFR-PERF-001 |
| Requirement IDs (requirements-agent) | REQ-MODULE-NNN | REQ-AUTH-001 |
| User Story IDs | EPIC-ID-US-NNN | EPIC-AUTH-US-001 |
| Acceptance Criterion IDs | AC-{User Story ID}.N | AC-EPIC-AUTH-US-001.2 |
| Test Scenario IDs | TS-MODULE-NNN (legacy SC-) | TS-AUTH-002 |
| Use Case IDs | UC-NNN | UC-001 |

### Traceability IDs (one definition — every agent that writes or reads story / AC / scenario / case IDs)
- **User Story ID** — the project's format in `project-context.md` → Conventions (default `EPIC-<MODULE>-US-NNN`,
  e.g. `EPIC-AUTH-US-001`). An ID that already exists in the user-story sheet or Jira is used **verbatim** —
  never renumbered, reformatted or "corrected". New stories (user-stories-agent) take the next free NNN in
  their epic. Never invent an ID for a story that has none — ask, or record `Unassigned`.
- **Acceptance Criterion ID** — `AC-<User Story ID>.<N>`, where N is the criterion's number within that story
  (`### AC-EPIC-AUTH-US-001.2 — Password Rules` is the 2nd criterion of `EPIC-AUTH-US-001`). The parent story
  is the AC ID without the `AC-` prefix and the `.N` suffix, so every AC maps to exactly one story. Numbers
  are never reused within a story; a removed AC leaves a gap. Legacy `AC-NNN.N` from older artifacts maps to
  `US-NNN` and is read as-is, never re-issued.
- **Trace reference** (scenario `User Story` column, test-case `userStories` / `acIds`, RTM refs) —
  `<Story ID> · <AC ID>`; several parents comma-separated:
  `EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.2, EPIC-AUTH-US-001 · AC-EPIC-AUTH-US-001.3`.
  **Every AC ID in a reference must be accompanied by its parent story** — enforced by
  `test-scenario/gsheet.js` and `test-case/gsheet.js` (shared rules in `automation/scripts/lib/trace-ids.js`).
- **Downstream IDs** — `TS-<MODULE>-NNN` (scenario), `TC-<MODULE>-NNN` (test case, cites its parent TS),
  `BUG-<MODULE>-NNN` (bug, cites TS/TC and story). IDs flow downstream unchanged; no agent rewrites an upstream ID.

### Shared Scales & Metrics (one definition — agents cite, never redefine)
- **Bug severity:** S0 Blocker · S1 Critical · S2 Major · S3 Minor. **Priority** is a separate axis: P1 Immediate · P2 High · P3 Medium · P4 Low (Jira "Priority" maps to P, never to S).
- **Pass rate** = `passed / executed × 100`, where executed = passed + failed (+ flaky counted as passed-on-retry). Skipped tests are excluded from the denominator and reported separately as a skip rate.

### Protected Files & Output Locations
- Protected files: listed once in root `CLAUDE.md` → "Protected files".
- Each agent writes to `outputs/<agent-id>/`. The exceptions are `demo-video-agent` → `outputs/demo-videos/` and Jira Bug Tracker → `outputs/jira-bug-tracker-agent/`. The authoritative path is each agent's `output_location` / governance `writes_to`.

### Google Chat (ALL agents) — no automatic messages
Agents **never send Google Chat messages on their own** — not for approval waits, alerts, completion or
summaries. Approval and status requests are asked in the terminal only.

A Chat message is sent only when the user explicitly asks for one in the current task, and only after:
1. Showing the exact message text and the destination (space name — never the webhook URL), and
2. The user's explicit approval of that exact text.

Then read `GOOGLE_CHAT_WEBHOOK_URL` from `automation/config/qa-retest-config.json` or `.env` (never print
it), send once, and report delivered only on HTTP 2xx. No webhook configured → say so; do not retry.
Never include credentials, tokens, the webhook URL or real PHI/PII in a message.

**One approved exception (2026-12-08):** the weekday timer of `bug-count-agent`
(`bug-count.js --send --scheduled`) sends without asking — only that message format, only to the space
behind `BUG_COUNT_CHAT_WEBHOOK_URL`. Agent calls still need approval.

### Input Sources (consistent across agents)
When an agent needs input from a previous phase, follow this priority:
1. **Check files first** — look in the relevant `outputs/` directory
2. **Ask user** — to provide file path or paste content in chat
3. **Jira MCP** — if user provides a Jira ticket/epic number, fetch via Jira MCP tool

### Git Rules
- See root `CLAUDE.md` → "Git" (Development only, push only when asked, never `main`).

## Governance Protocol (v4.1 — ALL agents MUST follow)

Full config: `_sdet/config/governance.yaml`. Runtime data: `outputs/_system/`.

### On activation (before Step 1 of any workflow)

1. Create `outputs/_system/flags/` if needed. Write your agent id (e.g. `bug-report-agent`) to `outputs/_system/flags/.active-agent`. Reset `outputs/_system/flags/.tool-count-<your-id>` to `0`.
2. Read your memory file `outputs/_system/memory/<your-id>.md` and `outputs/_system/memory/shared.md` (skip silently if they don't exist yet).
3. If any lesson's **Rule** applies to the current task, follow it and log a `lesson_applied` event.
4. Append a `run_start` event to today's run log: `outputs/_system/logs/<YYYY-MM-DD>-<your-id>.jsonl` (dates are UTC).

**Efficiency:** do steps 1, 2 and 4 in ONE Bash call (mkdir + write flag + reset counter + `cat` both memory
files with `2>/dev/null` + append `run_start`), then evaluate step 3 from its output. Same steps, fewer tool calls.

### Decision gate (before EACH major workflow step)

Evaluate and append ONE `decision` event covering:

- **memory** — does a recorded lesson apply here?
- **inputs** — do required inputs exist (see `decision_gate.requires` in governance.yaml)? If missing: STOP, recommend the prerequisite agent/command, never fabricate inputs.
- **route** — which workflow route/menu item applies, in one line.

Event shape: `{"ts":"<ISO8601>","agent":"<id>","event":"decision","detail":"memory: none apply; inputs: outputs/test-scenario-agent/ present; route: GT generate-tests"}`

### Clarify & plan (before Step 1 of any multi-step workflow)

1. If scope, target portal/module, audience, or output format is unclear, ask up to 3 focused questions.
   Skip if the user's request or the inputs already answer them.
2. Show a short plan (steps, inputs, files to create) and wait for the user's approval before executing.

Exception: bug reports and Jira tickets start writing after minimal analysis (root `CLAUDE.md`), so no
questions or plan step; the draft itself is reviewed before any Jira write.

### Memory (failures → lessons)

- When a failure is RESOLVED (broken locator fixed, wrong assumption corrected, user correction received), append a lesson to your memory file using the `lesson_format` in governance.yaml (L-<agent>-<NNN>, Failure/Fix/Rule/Occurrences/Promoted).
- If an equivalent lesson exists, increment its **Occurrences** instead of duplicating.
- Cross-agent lessons (environment quirks, project-wide conventions) go to `outputs/_system/memory/shared.md`.
- NEVER edit `_sdet/knowledge/*` from a run. When a lesson reaches Occurrences ≥ 3, suggest the user run `_sdet/tasks/promote-lessons.md`.

### Cost caps (per run)

Tool calls: warn at 150, HARD STOP at 250 (enforced by hook). Playwright script runs: max 5. Jira API calls: max 10. Retries per failing step: max 2. On any breach: halt, report consumed budget and remaining work, ask the user.

### Boundaries

- Write only inside your YAML's `writes_to` paths plus `outputs/_system/` (enforced by the agent-guard hook).
- Jira writes (curl POST/PUT/PATCH/DELETE and Jira MCP write tools) are blocked unless `outputs/_system/flags/.jira-approved` exists. Create that flag ONLY after explicit user approval in the current turn. It expires after 60 minutes.

### On run end (always, even after failure)

1. Append a `run_end` event with a one-line outcome summary.
2. Delete `outputs/_system/flags/.active-agent` and, if present, `outputs/_system/flags/.jira-approved`.

Do both run-end steps in ONE Bash call. Decision events stay one per major step — they may be appended in
the same Bash call as that step's first command, but never skipped.

## Learnings

<!-- Add cross-agent learnings from past sessions -->
<!-- Example: "The login API returns 403 (not 401) for expired tokens" -->

## Anti-Patterns

- **Hardcoding credentials in any file** — always use `process.env`
- **Using ES modules** — this is a CommonJS project
- **Ignoring previous agent outputs** — always check `outputs/` before asking user for inputs
- **Modifying protected files** — playwright.config.js, package.json, explorer/ are locked
- **Pushing to main branch** — all work goes to Development
