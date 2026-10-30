# SDET Governance Layer v3.3 — Design

**Date:** 2026-07-17
**Status:** Approved (pending spec review)
**Source:** "SKILL.md Is Just the Beginning" (skakarh, Medium) — 8-gap framework applied to the `_sdet/` multi-agent QA system.

## Problem

The `_sdet/` agent system (18 agents, v3.2.0) defines _capability_ (personas, steps, templates) but lacks the intelligence layers the article identifies. Gap analysis against the current system:

| #   | Article gap       | Current state                                               | In scope |
| --- | ----------------- | ----------------------------------------------------------- | -------- |
| 1   | Context blindness | Covered by `project-context.md`                             | No       |
| 2   | Role separation   | Covered by 18 specialized agents                            | No       |
| 3   | Memory            | Missing — agents repeat past mistakes                       | **Yes**  |
| 4   | Feedback loop     | Missing — no fail → learn → improve cycle                   | **Yes**  |
| 5   | Decision engine   | Partial — workflows are linear, no pre-step gating          | **Yes**  |
| 6   | Observability     | Missing — no record of what an agent decided and why        | **Yes**  |
| 7   | Boundaries        | Partial — rules are prose, not machine-readable or enforced | **Yes**  |
| 8   | Cost awareness    | Missing — no per-run caps                                   | **Yes**  |

## Decisions Made

- **Scope:** all 6 missing/partial gaps.
- **Architecture:** one central `_sdet/config/governance.yaml` + thin per-agent hooks; runtime data in `outputs/_system/` (keeps the reusable template project-agnostic).
- **Enforcement:** instructional (agents self-enforce from governance config) **plus** hard PreToolUse/PostToolUse hooks.
- **Memory shape:** per-agent memory files + user-approved promotion into knowledge files.

## Architecture

```
_sdet/config/governance.yaml        ← single source of truth (template, committed)
_sdet/knowledge/shared.md           ← governance protocol prose (all agents load this)
_sdet/agents/*.yaml (18)            ← thin `governance:` block + 3 critical_actions lines
_sdet/tasks/promote-lessons.md      ← feedback-loop task (user-approved promotion)
.claude/hooks/agent-guard.{sh,js}   ← PreToolUse hard enforcement
.claude/hooks/run-logger.{sh,js}    ← PostToolUse automatic run logging
.claude/settings.json               ← hook registration
outputs/_system/                    ← runtime data (project-side, NOT template content)
├── memory/<agent-id>.md            ← per-agent lessons
├── memory/shared.md                ← cross-agent lessons
├── logs/<YYYY-MM-DD>-<agent-id>.jsonl  ← run logs
├── flags/.active-agent             ← currently active agent id (powers hooks)
└── flags/.jira-approved            ← per-approval Jira gate flag
```

## Component 1: `_sdet/config/governance.yaml`

Central definition consumed by all agents. Sections:

### 1a. Memory protocol

- Memory root: `outputs/_system/memory/`
- Lesson format (append-only markdown entries):
  ```markdown
  ## L-<agent>-<NNN>: <short title>

  - **Date:** YYYY-MM-DD
  - **Failure:** what went wrong
  - **Fix:** what resolved it
  - **Rule:** the generalized do/don't for next time
  - **Occurrences:** 1
  ```
- **Read-on-activation:** agent reads its own memory file + `memory/shared.md` before Step 1. If a lesson's Rule applies to the current task, follow it and log that it was applied.
- **Write-on-failure:** when a step fails and is resolved (locator broke, API call rejected, wrong assumption about repo structure, user correction), append a lesson before finishing the run. If the same lesson already exists, increment `Occurrences` instead of duplicating.
- **Cross-agent lessons** (environment quirks, project-wide conventions) go to `memory/shared.md`.
- **Promotion policy:** memory NEVER auto-edits `_sdet/knowledge/*` — promotion only via the promote-lessons task with explicit user approval per lesson.

### 1b. Decision protocol (pre-step gate)

Before each major workflow step, agents evaluate and log:

1. **Memory check** — does a recorded lesson apply here?
2. **Input check** — do required inputs exist (e.g., test-case-generator needs `outputs/test-scenario-agent/` content)? If missing: STOP, recommend the prerequisite agent/command, do not fabricate inputs.
3. **Route choice** — which workflow route/menu item applies and why (one line).

Required inputs per agent are declared in governance.yaml (`decision_gates.<agent-id>.requires: [paths...]`), derived from each agent's existing `context.reads_from`.

### 1c. Observability

- Run log: `outputs/_system/logs/<YYYY-MM-DD>-<agent-id>.jsonl`, one JSON object per line.
- Agent-written events: `run_start`, `decision` (gate results), `lesson_applied`, `failure`, `lesson_recorded`, `run_end` (with outcome summary).
- Hook-written events: `tool_call` (auto-appended by run-logger hook — tool name, brief target, timestamp).
- Event shape: `{"ts": "...", "agent": "...", "event": "...", "detail": "..."}`.

### 1d. Boundaries

- Per-agent allowlist generated from each agent's existing `context.writes_to`, plus always-allowed: `outputs/_system/`.
- Global forbidden actions (machine-readable mirror of existing prose rules):
  - Jira write API calls (POST/PUT/DELETE to `/rest/api`) without the approval flag
  - `git push` to `main`
  - Writes to protected files (playwright.config.js, package.json, explorer/, qa-retest-config.json, .env)

### 1e. Cost caps (per agent run)

| Cap                          | Warn | Stop |
| ---------------------------- | ---- | ---- |
| Tool calls                   | 150  | 250  |
| Playwright script executions | —    | 5    |
| Jira API calls               | —    | 10   |
| Retries per failing step     | —    | 2    |

On stop-threshold breach: agent halts, reports what was consumed and what remains undone, asks the user how to proceed. The tool-call cap is hard-enforced by the agent-guard hook; the rest are instructional.

## Component 2: Runtime directory `outputs/_system/`

- Created lazily by agents/hooks; a committed `outputs/_system/README.md` documents the layout.
- Contains project-specific runtime data — never committed into the template branch (`sdet-agents-standalone` excludes it; keep consistent with existing outputs/ handling).

## Component 3: Thin agent hooks (all 18 YAMLs)

Each agent YAML gains:

```yaml
governance:
  config: '_sdet/config/governance.yaml'
  memory: 'outputs/_system/memory/<agent-id>.md'
```

And exactly 3 `critical_actions` lines:

- "On activation: write your agent id to outputs/_system/flags/.active-agent, then read your memory file and outputs/_system/memory/shared.md per _sdet/config/governance.yaml"
- "Before each major step: run the governance decision gate (memory check, input check, route choice) and log it to the run log"
- "On any resolved failure: append a lesson to your memory file. On run end: write run_end to the run log and clear the .active-agent flag"

The full protocol prose lives once in `_sdet/knowledge/shared.md` (new "Governance Protocol" section) — agents already load shared.md, so there is no per-agent duplication beyond the 3 lines.

## Component 4: Hard enforcement hooks

Pattern: `.sh` wrapper invoked by `bash` (matches existing hooks, LF-pinned) delegating JSON parsing to Node (no jq on this machine — see windows-hook-json-parsing).

### agent-guard (PreToolUse, matcher: `Bash|Edit|Write`)

1. If `outputs/_system/flags/.active-agent` is absent → exit 0 immediately (zero impact on normal, non-agent work).
2. If present:
   - **Jira gate:** block Bash commands making write calls (POST/PUT/DELETE) to `$JIRA_URL` or `*.atlassian.net/rest/api` unless `outputs/_system/flags/.jira-approved` exists. The agent may create that flag ONLY after explicit user approval in the current turn, and MUST delete it at run end (governance protocol). As a backstop, the hook treats a flag older than 60 minutes as expired and blocks — so a stale flag can never authorize a later session.
   - **Write boundary:** block Edit/Write targeting paths outside the active agent's allowlist (from governance.yaml) — existing protect-files.sh still runs independently.
   - **Tool-call cap:** increment `outputs/_system/flags/.tool-count-<agent>`; warn ≥150 (systemMessage), deny ≥250 with instruction to stop and consult the user.
3. Block = exit code 2 with reason on stderr (Claude Code PreToolUse deny convention).

### run-logger (PostToolUse, matcher: `Bash|Edit|Write|Read|Grep|Glob`)

- No-ops when `.active-agent` absent.
- Appends `tool_call` events to the day's run log. Never blocks; failures are silent (must not break normal work).

### settings.json

Register both hooks alongside existing entries. Order: agent-guard runs after block-main-push/protect-files (all PreToolUse hooks run; any deny blocks).

## Component 5: Feedback loop — `_sdet/tasks/promote-lessons.md`

A task (runnable on request, and suggested by agents when a lesson reaches Occurrences ≥ 3):

1. Scan `outputs/_system/memory/*.md` for lessons with Occurrences ≥ 2 or marked high-value.
2. For each candidate — ONE AT A TIME (per project convention): show the lesson, the target `_sdet/knowledge/<agent>.md` section, and the proposed edit; wait for explicit approval before applying; then mark the lesson `Promoted: yes` in memory.
3. Never batch-apply. Never touch agent YAMLs (knowledge files only, unless the user explicitly directs a YAML change).

## Component 6: Docs & sync

- `_sdet/CLAUDE.md`: add governance layer to editing rules + layout.
- Root `CLAUDE.md`: add short "Governance Layer" section (memory, logs, caps, hooks).
- `sdet-config.yaml`: add `governance: config: "_sdet/config/governance.yaml"`; bump version to 3.3.0.
- `agent-manifest.yaml`: bump version to 3.3.0.
- `.gitignore`: ensure `outputs/_system/` runtime files are ignored except README.

## Error handling

- Hooks must fail open for non-agent work (missing flag → exit 0; Node parse error → exit 0 for run-logger, exit 0 with stderr note for agent-guard) — a broken governance hook must never brick normal Claude Code usage.
- Missing governance.yaml at runtime → agent proceeds with a logged warning (template may be partially installed).
- Memory file corruption → agent recreates from header template, notes it in the run log.

## Testing

- **Hook unit tests:** invoke each hook script with crafted JSON on stdin (Node available): no-flag passthrough, Jira block without approval flag, Jira allow with flag, out-of-bounds write block, counter warn/deny thresholds, malformed JSON fail-open.
- **Integration smoke:** activate one agent (bug-reporter) on a dummy task; verify `.active-agent` set, memory read, decision events logged, tool_call events appended, flag cleared on end.
- **Regression:** existing hooks (protect-files, block-main-push, auto-format) still function; normal non-agent edits unaffected.

## Known limitations (accepted)

- `.active-agent` is self-reported by the agent; a misbehaving agent could skip activation. The Jira approval gate is the strongest guarantee (checks the approval flag regardless of allowlists); write boundaries and caps are best-effort hardening on top of instructions.
- LLM token spend cannot be capped by hooks; the tool-call counter is the practical proxy.

## Out of scope

- Auto-promotion of lessons into knowledge files.
- Session-level hooks for non-agent work.
- Changes to workflows' step content (decision gate is a preamble defined centrally, not a rewrite of 11 workflow packages).
