# SDET Governance Layer v3.3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add memory, decision gates, observability, boundaries, cost caps, and a feedback loop to the `_sdet/` 18-agent QA system, per the approved spec at `docs/superpowers/specs/2026-07-17-sdet-governance-layer-design.md`.

**Architecture:** One central governance config (`_sdet/config/governance.yaml` for agents + `_sdet/config/governance.json` machine mirror for hooks) with thin per-agent YAML hooks; runtime data under `outputs/_system/`; two new Claude Code hooks (`agent-guard` PreToolUse, `run-logger` PostToolUse) written as bash wrappers delegating to Node scripts.

**Tech Stack:** Bash (Git Bash), Node.js (no npm deps — stdlib only), YAML/JSON config, Claude Code hooks.

## Global Constraints

- **NEVER push to any remote.** Commit locally to `sdet-agents-dev` only.
- **Do NOT reformat YAML in `_sdet/`** — indentation and key order are intentional; make surgical inserts only.
- All `.sh` files use **LF line endings** (`.gitattributes` pins `*.sh`); write them via `bash` heredoc, not PowerShell.
- All Node code is **CommonJS** (`require`), zero external dependencies.
- Keep `_sdet/` **project-agnostic**: no client names, real URLs, or credentials.
- `protect-files.sh` blocks Edit/Write to `.claude/settings.json` and `.claude/hooks/` — **write those files via Bash heredoc** (`cat > file <<'EOF'`), which bypasses the Edit|Write matcher. The user explicitly approved these specific files in the design.
- Hooks must **fail open**: any parse/read error → exit 0 (never break normal, non-agent work).
- Hook block convention: **exit 2 with reason on stderr**.
- Run all test scripts from the **repo root**.

## File Structure

| File                                                                | Responsibility                                                                           |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `_sdet/config/governance.yaml`                                      | Create — agent-facing protocol (memory, decision gate, logging, boundaries, caps, flags) |
| `_sdet/config/governance.json`                                      | Create — machine mirror consumed by hooks (per-agent allowlists + caps only)             |
| `.claude/hooks/agent-guard.sh` + `.js`                              | Create — PreToolUse enforcement (Jira gate, write boundary, tool-call cap)               |
| `.claude/hooks/run-logger.sh` + `.js`                               | Create — PostToolUse automatic tool_call logging                                         |
| `tests/governance/test-agent-guard.sh`                              | Create — hook unit tests                                                                 |
| `tests/governance/test-run-logger.sh`                               | Create — logger unit tests                                                               |
| `.claude/settings.json`                                             | Modify — register both hooks                                                             |
| `.gitignore`                                                        | Modify — ignore `outputs/_system/` runtime dirs                                          |
| `outputs/_system/README.md`                                         | Create — documents the runtime layout                                                    |
| `_sdet/knowledge/shared.md`                                         | Modify — add "Governance Protocol" section                                               |
| `_sdet/agents/*.yaml` (18 files)                                    | Modify — 3 critical_actions lines + `governance:` block each                             |
| `_sdet/tasks/promote-lessons.md`                                    | Create — feedback-loop task                                                              |
| `_sdet/config/sdet-config.yaml`, `_sdet/agents/agent-manifest.yaml` | Modify — governance ref + version 3.3.0                                                  |
| `_sdet/CLAUDE.md`, root `CLAUDE.md`                                 | Modify — document the governance layer                                                   |

---

### Task 1: Governance config files

**Files:**

- Create: `_sdet/config/governance.yaml`
- Create: `_sdet/config/governance.json`

**Interfaces:**

- Produces: `governance.json` shape `{ "caps": {...}, "agents": { "<agent-id>": { "writes_to": [...] } } }` — consumed by `agent-guard.js` (Task 2). Flag paths `outputs/_system/flags/.active-agent`, `.jira-approved`, `.tool-count-<agent-id>` — consumed by both hooks and by agent critical_actions (Task 6).

- [ ] **Step 1: Write `_sdet/config/governance.yaml`**

```yaml
# SDET Governance Layer — central intelligence config loaded by ALL agents
# Spec: docs/superpowers/specs/2026-07-17-sdet-governance-layer-design.md
# Machine mirror for hooks: _sdet/config/governance.json — keep boundaries/caps IN SYNC.

governance:
  version: '1.0'
  runtime_root: 'outputs/_system'

  memory:
    root: 'outputs/_system/memory'
    shared: 'outputs/_system/memory/shared.md'
    read_on_activation: true
    write_on_resolved_failure: true
    dedupe: 'If an equivalent lesson already exists, increment its Occurrences instead of adding a duplicate.'
    promotion: 'NEVER auto-edit _sdet/knowledge/*. When a lesson reaches Occurrences >= 3, suggest running _sdet/tasks/promote-lessons.md.'
    lesson_format: |
      ## L-<agent>-<NNN>: <short title>
      - **Date:** YYYY-MM-DD
      - **Failure:** <what went wrong>
      - **Fix:** <what resolved it>
      - **Rule:** <generalized do/don't for next time>
      - **Occurrences:** 1
      - **Promoted:** no

  decision_gate:
    description: "Run before each major workflow step; log a 'decision' event with the outcome."
    checks:
      - 'memory: does a recorded lesson apply to this step? If yes, follow its Rule and log a lesson_applied event'
      - 'inputs: do the required inputs below exist? If missing, STOP and recommend the prerequisite agent/command — never fabricate inputs'
      - 'route: state in one line which workflow route or menu item applies and why'
    requires:
      test-case-generator: ['outputs/test-scenario-agent/']
      automation-agent: ['outputs/test-case-generator/']
      api-test-agent: ['outputs/test-case-generator/']
      acceptance-criteria-agent: ['outputs/user-stories-agent/']
      test-scenario-agent: ['outputs/user-stories-agent/']
      retest-agent: ['automation/config/qa-retest-config.json']
      # Agents not listed have no hard prerequisites.

  observability:
    log_dir: 'outputs/_system/logs'
    file_pattern: '<YYYY-MM-DD>-<agent-id>.jsonl'
    event_shape: '{"ts":"<ISO8601>","agent":"<agent-id>","event":"<type>","detail":"<one line>"}'
    agent_events:
      ['run_start', 'decision', 'lesson_applied', 'failure', 'lesson_recorded', 'run_end']
    hook_events: ['tool_call'] # appended automatically by the run-logger hook

  boundaries:
    always_allowed: ['outputs/_system/']
    forbidden:
      - 'Jira write API calls (POST/PUT/DELETE) without outputs/_system/flags/.jira-approved — enforced by agent-guard hook'
      - 'git push to main — enforced by block-main-push hook'
      - 'Writes to protected files — enforced by protect-files hook'
    per_agent: 'See writes_to in each agent YAML; machine mirror in _sdet/config/governance.json.'

  cost_caps:
    tool_calls_warn: 150 # agent-guard emits a warning
    tool_calls_stop: 250 # agent-guard blocks; agent must stop and consult the user
    playwright_runs_max: 5 # instructional
    jira_api_calls_max: 10 # instructional
    retries_per_step_max: 2 # instructional
    on_breach: 'Halt, report consumed budget and remaining work, ask the user how to proceed.'

  flags:
    dir: 'outputs/_system/flags'
    active_agent: '.active-agent' # contains the agent id; written on activation, deleted at run end
    jira_approved: '.jira-approved' # create ONLY after explicit user approval in the current turn; hook rejects flags older than 60 minutes; delete at run end
    tool_counter: '.tool-count-<agent-id>' # reset to 0 on activation
```

- [ ] **Step 2: Write `_sdet/config/governance.json`**

The `writes_to` lists mirror each agent YAML's `context.writes_to`, with two deliberate additions: `bug-reporter` and `simple-bug-reporter` also get `automation/scripts/` (their Step 4 writes screenshot capture scripts there — the YAML omission is pre-existing), and `mom-agent`/`performance-test-agent` use their parent output dir for robustness.

```json
{
  "_comment": "Machine mirror of _sdet/config/governance.yaml boundaries + caps. Consumed by .claude/hooks/agent-guard.js. Keep in sync with governance.yaml and each agent's writes_to.",
  "caps": {
    "tool_calls_warn": 150,
    "tool_calls_stop": 250,
    "jira_flag_max_age_minutes": 60
  },
  "agents": {
    "mom-agent": { "writes_to": ["outputs/mom-agent/"] },
    "user-stories-agent": { "writes_to": ["outputs/user-stories-agent/"] },
    "srs-agent": { "writes_to": ["outputs/srs-agent/"] },
    "knowledge-search-agent": { "writes_to": [] },
    "acceptance-criteria-agent": { "writes_to": ["outputs/acceptance-criteria-agent/"] },
    "repo-analysis-agent": { "writes_to": ["outputs/repo-analysis-agent/"] },
    "test-scenario-agent": { "writes_to": ["outputs/test-scenario-agent/"] },
    "test-case-generator": { "writes_to": ["outputs/test-case-generator/"] },
    "automation-agent": {
      "writes_to": [
        "automation/pages/",
        "automation/tests/e2e/",
        "automation/tests/visual/",
        "automation/fixtures/",
        "automation/utils/",
        "automation/recordings/",
        "outputs/automation-agent/"
      ]
    },
    "api-test-agent": {
      "writes_to": [
        "automation/api/",
        "automation/tests/api/",
        "automation/fixtures/",
        "automation/utils/",
        "outputs/api-test-agent/"
      ]
    },
    "bug-reporter": { "writes_to": ["outputs/bug-reporter/", "automation/scripts/"] },
    "simple-bug-reporter": { "writes_to": ["outputs/bug-reporter/", "automation/scripts/"] },
    "jira-bug-tracker": { "writes_to": ["outputs/jira-bug-tracker/"] },
    "retest-agent": { "writes_to": ["outputs/retest-agent/"] },
    "performance-test-agent": { "writes_to": ["outputs/performance-test-agent/"] },
    "release-note-agent": { "writes_to": ["outputs/release-note-agent/"] },
    "compliance-agent": { "writes_to": ["outputs/compliance-agent/"] },
    "workflow-agent": {
      "writes_to": [
        "outputs/workflow-agent/",
        "automation/fixtures/",
        "automation/pages/",
        "automation/tests/e2e/workflows/"
      ]
    }
  }
}
```

- [ ] **Step 3: Validate JSON parses**

Run: `node -e "JSON.parse(require('fs').readFileSync('_sdet/config/governance.json','utf8')); console.log('governance.json OK')"`
Expected: `governance.json OK`

- [ ] **Step 4: Commit**

```bash
git add _sdet/config/governance.yaml _sdet/config/governance.json
git commit -m "feat(governance): central governance config + machine mirror for hooks"
```

---

### Task 2: agent-guard hook (PreToolUse)

**Files:**

- Test: `tests/governance/test-agent-guard.sh`
- Create: `.claude/hooks/agent-guard.sh`, `.claude/hooks/agent-guard.js`

**Interfaces:**

- Consumes: `_sdet/config/governance.json` (Task 1), flag files under `outputs/_system/flags/`.
- Produces: exit 0 = allow, exit 2 + stderr reason = block; increments `.tool-count-<agent-id>`. Registered in settings.json in Task 4.

- [ ] **Step 1: Write the failing test file**

Write via bash heredoc (LF): `mkdir -p tests/governance && cat > tests/governance/test-agent-guard.sh <<'EOF' ... EOF`

```bash
#!/bin/bash
# Unit tests for .claude/hooks/agent-guard.sh — run from repo root:
#   bash tests/governance/test-agent-guard.sh
set -u
HOOK="bash .claude/hooks/agent-guard.sh"
FLAGS="outputs/_system/flags"
PASS=0; FAIL=0

check() { # name expected_exit json
  local name="$1" expected="$2" json="$3"
  echo "$json" | $HOOK >/dev/null 2>&1
  local actual=$?
  if [ "$actual" -eq "$expected" ]; then PASS=$((PASS+1)); echo "ok   $name"
  else FAIL=$((FAIL+1)); echo "FAIL $name (expected exit $expected, got $actual)"; fi
}
cleanup() { rm -rf "$FLAGS"; }

# 1. No active agent -> everything allowed (zero impact on normal work)
cleanup
check "no-flag passthrough (jira POST)" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'

# Activate an agent for the remaining tests
mkdir -p "$FLAGS"; printf 'bug-reporter' > "$FLAGS/.active-agent"

# 2. Jira write without approval flag -> block
check "jira POST blocked without approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'

# 3. Jira read (GET) -> allowed
check "jira GET allowed" 0 '{"tool_name":"Bash","tool_input":{"command":"curl https://x.atlassian.net/rest/api/3/issue/PROJ-1"}}'

# 4. Jira write WITH fresh approval flag -> allowed
touch "$FLAGS/.jira-approved"
check "jira POST allowed with approval" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'
rm -f "$FLAGS/.jira-approved"

# 5. Write inside the agent allowlist -> allowed
check "in-bounds write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/bug-reporter/report.md"}}'

# 6. Write outside the allowlist -> block
check "out-of-bounds write blocked" 2 '{"tool_name":"Write","tool_input":{"file_path":"_sdet/agents/bug-reporter.yaml"}}'

# 7. outputs/_system/ always writable (memory, logs)
check "governance runtime write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/_system/memory/bug-reporter.md"}}'

# 8. Tool-call hard cap: counter at 249, next call is 250 -> block
printf '249' > "$FLAGS/.tool-count-bug-reporter"
check "hard cap blocks at 250 calls" 2 '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}'

# 9. Malformed JSON -> fail open
rm -f "$FLAGS/.tool-count-bug-reporter"
check "malformed json fails open" 0 'this is not json'

cleanup
echo "----"
echo "PASS=$PASS FAIL=$FAIL"
[ "$FAIL" -eq 0 ]
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `bash tests/governance/test-agent-guard.sh`
Expected: FAILs (hook script does not exist yet — every `check` gets exit 127/1).

- [ ] **Step 3: Write `.claude/hooks/agent-guard.js` then `.claude/hooks/agent-guard.sh`** (bash heredoc — protected path)

`agent-guard.js`:

```javascript
#!/usr/bin/env node
// agent-guard.js — PreToolUse governance enforcement for _sdet agent runs.
// stdin: Claude Code hook JSON. Exit 0 = allow, exit 2 = block (reason on stderr).
// Fails OPEN on any error: governance must never break normal work.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const FLAGS = path.join(ROOT, 'outputs', '_system', 'flags');
const ACTIVE = path.join(FLAGS, '.active-agent');
const JIRA_OK = path.join(FLAGS, '.jira-approved');
const GOV = path.join(ROOT, '_sdet', 'config', 'governance.json');

function allow() {
  process.exit(0);
}
function block(msg) {
  console.error('GOVERNANCE BLOCK: ' + msg);
  process.exit(2);
}
function warn(msg) {
  console.log(JSON.stringify({ systemMessage: 'GOVERNANCE WARNING: ' + msg }));
  process.exit(0);
}

let input = '';
process.stdin.on('data', (d) => {
  input += d;
});
process.stdin.on('end', () => {
  let hook;
  try {
    hook = JSON.parse(input);
  } catch (_) {
    allow();
    return;
  }
  try {
    main(hook);
  } catch (_) {
    allow();
  }
});

function main(hook) {
  if (!fs.existsSync(ACTIVE)) {
    allow();
    return;
  }
  const agentId = fs.readFileSync(ACTIVE, 'utf8').trim();
  if (!agentId) {
    allow();
    return;
  }

  let gov = {};
  try {
    gov = JSON.parse(fs.readFileSync(GOV, 'utf8'));
  } catch (_) {
    gov = {};
  }
  const caps = gov.caps || {};
  const warnAt = caps.tool_calls_warn || 150;
  const stopAt = caps.tool_calls_stop || 250;

  const tool = hook.tool_name || '';
  const ti = hook.tool_input || {};

  // --- Cost cap: per-run tool-call counter ---
  const counter = path.join(FLAGS, '.tool-count-' + agentId);
  let count = 0;
  try {
    count = parseInt(fs.readFileSync(counter, 'utf8').trim(), 10) || 0;
  } catch (_) {
    count = 0;
  }
  count += 1;
  fs.mkdirSync(FLAGS, { recursive: true });
  fs.writeFileSync(counter, String(count));
  if (count >= stopAt) {
    block(
      `Agent '${agentId}' hit the hard cap of ${stopAt} tool calls this run. ` +
        'Stop, summarize progress and remaining work, and ask the user how to proceed. (governance cost_caps)'
    );
    return;
  }

  // --- Jira write gate (Bash commands only) ---
  if (tool === 'Bash') {
    const cmd = String(ti.command || '');
    const jiraTarget =
      /atlassian\.net\/rest\/api|\$JIRA_URL[^\n]*\/rest\/api|\/rest\/api\/[23]\//i.test(cmd);
    const writeVerb = /(-X|--request)[\s='"]*(POST|PUT|DELETE)/i.test(cmd);
    if (jiraTarget && writeVerb) {
      let approved = false;
      try {
        const st = fs.statSync(JIRA_OK);
        const ageMin = (Date.now() - st.mtimeMs) / 60000;
        approved = ageMin <= (caps.jira_flag_max_age_minutes || 60);
      } catch (_) {
        approved = false;
      }
      if (!approved) {
        block(
          'Jira write API call blocked — no valid approval flag. Get explicit user approval in THIS turn, ' +
            'then create outputs/_system/flags/.jira-approved and retry. Delete the flag at run end. ' +
            'A flag older than 60 minutes is treated as expired.'
        );
        return;
      }
    }
  }

  // --- Write boundary (Edit/Write inside the repo) ---
  if (tool === 'Edit' || tool === 'Write') {
    const fpRaw = String(ti.file_path || '');
    if (fpRaw) {
      const rel = path.relative(ROOT, path.resolve(ROOT, fpRaw)).replace(/\\/g, '/');
      if (!rel.startsWith('..')) {
        // only police paths inside the repo
        const agentCfg = (gov.agents || {})[agentId] || {};
        const allowed = (agentCfg.writes_to || []).concat(['outputs/_system/']);
        const okWrite = allowed.some((p) => rel.startsWith(String(p).replace(/\\/g, '/')));
        if (!okWrite) {
          block(
            `Agent '${agentId}' may not write to '${rel}'. Allowed paths: ${allowed.join(', ')}. ` +
              '(governance boundaries — see _sdet/config/governance.json)'
          );
          return;
        }
      }
    }
  }

  if (count === warnAt) {
    warn(
      `Agent '${agentId}' has used ${count} tool calls this run (warn threshold). Hard stop at ${stopAt}.`
    );
    return;
  }
  allow();
}
```

`agent-guard.sh`:

```bash
#!/bin/bash
# agent-guard.sh — PreToolUse governance hook. No-ops unless an _sdet agent run is active.
command -v node &>/dev/null || exit 0
exec node "$(dirname "$0")/agent-guard.js"
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `bash tests/governance/test-agent-guard.sh`
Expected: `PASS=9 FAIL=0`, exit 0.

- [ ] **Step 5: Commit**

```bash
git add tests/governance/test-agent-guard.sh .claude/hooks/agent-guard.sh .claude/hooks/agent-guard.js
git commit -m "feat(governance): agent-guard PreToolUse hook — jira gate, write boundary, tool-call cap"
```

---

### Task 3: run-logger hook (PostToolUse)

**Files:**

- Test: `tests/governance/test-run-logger.sh`
- Create: `.claude/hooks/run-logger.sh`, `.claude/hooks/run-logger.js`

**Interfaces:**

- Consumes: `.active-agent` flag (Task 1 conventions).
- Produces: `tool_call` JSONL events in `outputs/_system/logs/<YYYY-MM-DD>-<agent-id>.jsonl`. Always exits 0.

- [ ] **Step 1: Write the failing test file** (bash heredoc)

```bash
#!/bin/bash
# Unit tests for .claude/hooks/run-logger.sh — run from repo root:
#   bash tests/governance/test-run-logger.sh
set -u
HOOK="bash .claude/hooks/run-logger.sh"
FLAGS="outputs/_system/flags"
LOGS="outputs/_system/logs"
DAY=$(date +%F)
PASS=0; FAIL=0
ok()   { PASS=$((PASS+1)); echo "ok   $1"; }
fail() { FAIL=$((FAIL+1)); echo "FAIL $1"; }

rm -rf "$FLAGS" "$LOGS"

# 1. No active agent -> nothing logged, exit 0
echo '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}' | $HOOK
[ $? -eq 0 ] && [ ! -e "$LOGS" ] && ok "no-flag: silent no-op" || fail "no-flag: wrote log or non-zero exit"

# 2. Active agent -> appends a tool_call event
mkdir -p "$FLAGS"; printf 'test-agent' > "$FLAGS/.active-agent"
echo '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}' | $HOOK
grep -q '"event":"tool_call"' "$LOGS/$DAY-test-agent.jsonl" 2>/dev/null && ok "tool_call logged" || fail "tool_call not logged"

# 3. Second call appends (2 lines)
echo '{"tool_name":"Write","tool_input":{"file_path":"outputs/x.md"}}' | $HOOK
[ "$(wc -l < "$LOGS/$DAY-test-agent.jsonl")" -eq 2 ] && ok "appends, not overwrites" || fail "expected 2 log lines"

# 4. Malformed JSON -> exit 0, no crash
echo 'garbage' | $HOOK
[ $? -eq 0 ] && ok "fails open on bad json" || fail "crashed on bad json"

rm -rf "$FLAGS" "$LOGS"
echo "----"
echo "PASS=$PASS FAIL=$FAIL"
[ "$FAIL" -eq 0 ]
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `bash tests/governance/test-run-logger.sh`
Expected: FAILs (hook missing).

- [ ] **Step 3: Write `.claude/hooks/run-logger.js` then `.claude/hooks/run-logger.sh`** (bash heredoc)

`run-logger.js`:

```javascript
#!/usr/bin/env node
// run-logger.js — PostToolUse observability for _sdet agent runs.
// Appends a tool_call event to the day's run log. NEVER blocks, never exits non-zero.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const ACTIVE = path.join(ROOT, 'outputs', '_system', 'flags', '.active-agent');
const LOGS = path.join(ROOT, 'outputs', '_system', 'logs');

let input = '';
process.stdin.on('data', (d) => {
  input += d;
});
process.stdin.on('end', () => {
  try {
    if (!fs.existsSync(ACTIVE)) return;
    const agentId = fs.readFileSync(ACTIVE, 'utf8').trim();
    if (!agentId) return;
    const hook = JSON.parse(input);
    const ti = hook.tool_input || {};
    let detail = ti.file_path || ti.command || ti.pattern || '';
    detail = String(detail).replace(/\s+/g, ' ').slice(0, 200);
    fs.mkdirSync(LOGS, { recursive: true });
    const day = new Date().toISOString().slice(0, 10);
    const line =
      JSON.stringify({
        ts: new Date().toISOString(),
        agent: agentId,
        event: 'tool_call',
        tool: hook.tool_name || 'unknown',
        detail: detail,
      }) + '\n';
    fs.appendFileSync(path.join(LOGS, day + '-' + agentId + '.jsonl'), line);
  } catch (_) {
    /* fail open — observability must never break work */
  }
});
```

`run-logger.sh`:

```bash
#!/bin/bash
# run-logger.sh — PostToolUse governance run log. No-ops unless an _sdet agent run is active.
command -v node &>/dev/null || exit 0
node "$(dirname "$0")/run-logger.js"
exit 0
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `bash tests/governance/test-run-logger.sh`
Expected: `PASS=4 FAIL=0`, exit 0.

- [ ] **Step 5: Commit**

```bash
git add tests/governance/test-run-logger.sh .claude/hooks/run-logger.sh .claude/hooks/run-logger.js
git commit -m "feat(governance): run-logger PostToolUse hook — automatic tool_call run log"
```

---

### Task 4: Hook registration + runtime scaffolding

**Files:**

- Modify: `.claude/settings.json` (via bash heredoc — protected path)
- Modify: `.gitignore`
- Create: `outputs/_system/README.md`

**Interfaces:**

- Consumes: hook scripts from Tasks 2–3.
- Produces: live hook wiring; `outputs/_system/` documented and git-ignored.

- [ ] **Step 1: Rewrite `.claude/settings.json`** (full file, via `cat > .claude/settings.json <<'EOF'`)

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/protect-files.sh" }]
      },
      {
        "matcher": "Bash",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/block-main-push.sh" }]
      },
      {
        "matcher": "Bash|Edit|Write",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/agent-guard.sh" }]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/auto-format.sh" }]
      },
      {
        "matcher": "Bash|Edit|Write|Read|Grep|Glob",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/run-logger.sh" }]
      }
    ],
    "SessionStart": [
      {
        "matcher": "compact",
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/reinject-context.sh" }]
      },
      {
        "hooks": [{ "type": "command", "command": "bash .claude/hooks/mcp-health-check.sh" }]
      }
    ]
  }
}
```

- [ ] **Step 2: Validate settings.json parses**

Run: `node -e "JSON.parse(require('fs').readFileSync('.claude/settings.json','utf8')); console.log('settings.json OK')"`
Expected: `settings.json OK`

- [ ] **Step 3: Append to `.gitignore`**

```
# Governance runtime data (project-specific — never commit)
outputs/_system/flags/
outputs/_system/logs/
outputs/_system/memory/
```

- [ ] **Step 4: Create `outputs/_system/README.md`**

```markdown
# Governance Runtime (`outputs/_system/`)

Runtime data for the SDET governance layer. Everything here except this README is
project-specific and git-ignored. Config lives in `_sdet/config/governance.yaml`.

| Path                                 | What it is                                            | Written by                               |
| ------------------------------------ | ----------------------------------------------------- | ---------------------------------------- |
| `memory/<agent-id>.md`               | Per-agent lessons (Failure → Fix → Rule)              | Agents, on resolved failures             |
| `memory/shared.md`                   | Cross-agent lessons (environment quirks, conventions) | Agents                                   |
| `logs/<YYYY-MM-DD>-<agent-id>.jsonl` | Run log — decisions, failures, tool calls             | Agents + run-logger hook                 |
| `flags/.active-agent`                | Id of the currently running agent (powers the hooks)  | Agent on activation; deleted at run end  |
| `flags/.jira-approved`               | Single-use Jira write approval (expires after 60 min) | Agent, ONLY after explicit user approval |
| `flags/.tool-count-<agent-id>`       | Per-run tool-call counter (warn 150 / stop 250)       | agent-guard hook                         |

To promote proven lessons into the agent knowledge base, run `_sdet/tasks/promote-lessons.md`.
```

- [ ] **Step 5: Regression-check existing hooks still work**

Run: `echo '{"tool_input":{"file_path":"automation/playwright.config.js"}}' | bash .claude/hooks/protect-files.sh; echo "exit=$?"`
Expected: `BLOCKED: ...` on stderr, `exit=2`.

Run: `echo '{"tool_name":"Write","tool_input":{"file_path":"outputs/foo.md"}}' | bash .claude/hooks/agent-guard.sh; echo "exit=$?"`
Expected: `exit=0` (no active agent → passthrough).

- [ ] **Step 6: Commit**

```bash
git add .claude/settings.json .gitignore outputs/_system/README.md
git commit -m "feat(governance): register agent-guard + run-logger hooks, scaffold outputs/_system"
```

---

### Task 5: Governance Protocol section in shared.md

**Files:**

- Modify: `_sdet/knowledge/shared.md` (insert new section between `### Git Rules...` content and `## Learnings`)

**Interfaces:**

- Consumes: paths/formats from Task 1. This prose is the single copy of the protocol; agent YAMLs (Task 6) only carry 3 pointer lines.

- [ ] **Step 1: Insert the section immediately BEFORE the `## Learnings` heading**

```markdown
## Governance Protocol (v3.3 — ALL agents MUST follow)

Full config: `_sdet/config/governance.yaml`. Runtime data: `outputs/_system/`.

### On activation (before Step 1 of any workflow)

1. Create `outputs/_system/flags/` if needed. Write your agent id (e.g. `bug-reporter`) to `outputs/_system/flags/.active-agent`. Reset `outputs/_system/flags/.tool-count-<your-id>` to `0`.
2. Read your memory file `outputs/_system/memory/<your-id>.md` and `outputs/_system/memory/shared.md` (skip silently if they don't exist yet).
3. If any lesson's **Rule** applies to the current task, follow it and log a `lesson_applied` event.
4. Append a `run_start` event to today's run log: `outputs/_system/logs/<YYYY-MM-DD>-<your-id>.jsonl`.

### Decision gate (before EACH major workflow step)

Evaluate and append ONE `decision` event covering:

- **memory** — does a recorded lesson apply here?
- **inputs** — do required inputs exist (see `decision_gate.requires` in governance.yaml)? If missing: STOP, recommend the prerequisite agent/command, never fabricate inputs.
- **route** — which workflow route/menu item applies, in one line.

Event shape: `{"ts":"<ISO8601>","agent":"<id>","event":"decision","detail":"memory: none apply; inputs: outputs/test-scenario-agent/ present; route: GT generate-tests"}`

### Memory (failures → lessons)

- When a failure is RESOLVED (broken locator fixed, wrong assumption corrected, user correction received), append a lesson to your memory file using the `lesson_format` in governance.yaml (L-<agent>-<NNN>, Failure/Fix/Rule/Occurrences/Promoted).
- If an equivalent lesson exists, increment its **Occurrences** instead of duplicating.
- Cross-agent lessons (environment quirks, project-wide conventions) go to `outputs/_system/memory/shared.md`.
- NEVER edit `_sdet/knowledge/*` from a run. When a lesson reaches Occurrences ≥ 3, suggest the user run `_sdet/tasks/promote-lessons.md`.

### Cost caps (per run)

Tool calls: warn at 150, HARD STOP at 250 (enforced by hook). Playwright script runs: max 5. Jira API calls: max 10. Retries per failing step: max 2. On any breach: halt, report consumed budget and remaining work, ask the user.

### Boundaries

- Write only inside your YAML's `writes_to` paths plus `outputs/_system/` (enforced by the agent-guard hook).
- Jira writes (POST/PUT/DELETE) are blocked unless `outputs/_system/flags/.jira-approved` exists. Create that flag ONLY after explicit user approval in the current turn. It expires after 60 minutes.

### On run end (always, even after failure)

1. Append a `run_end` event with a one-line outcome summary.
2. Delete `outputs/_system/flags/.active-agent` and, if present, `outputs/_system/flags/.jira-approved`.
```

- [ ] **Step 2: Verify placement**

Run: `grep -n "## Governance Protocol\|## Learnings" _sdet/knowledge/shared.md`
Expected: Governance Protocol line number < Learnings line number.

- [ ] **Step 3: Commit**

```bash
git add _sdet/knowledge/shared.md
git commit -m "feat(governance): add Governance Protocol section to shared knowledge"
```

---

### Task 6: Wire all 18 agent YAMLs

**Files:**

- Modify: all 18 files in `_sdet/agents/` except `agent-manifest.yaml`:
  `mom-agent.yaml, user-stories-agent.yaml, srs-agent.yaml, knowledge-search-agent.yaml, acceptance-criteria-agent.yaml, repo-analysis-agent.yaml, test-scenario-agent.yaml, test-case-generator.yaml, automation-agent.yaml, api-test-agent.yaml, bug-reporter.yaml, simple-bug-reporter.yaml, jira-bug-tracker.yaml, retest-agent.yaml, performance-test-agent.yaml, release-note-agent.yaml, compliance-agent.yaml, workflow-agent.yaml`

**Interfaces:**

- Consumes: protocol section from Task 5; paths from Task 1.
- Produces: every agent activates governance. `<agent-id>` below = filename without `.yaml`.

Two surgical edits per file — do NOT reformat anything else:

- [ ] **Step 1: Insert 3 lines at the TOP of each agent's `critical_actions:` list** (immediately after the `  critical_actions:` line, matching its list indentation)

```yaml
- "GOVERNANCE ACTIVATION: On activation, write '<agent-id>' to outputs/_system/flags/.active-agent, reset outputs/_system/flags/.tool-count-<agent-id> to 0, read outputs/_system/memory/<agent-id>.md and outputs/_system/memory/shared.md, apply matching lessons, and log run_start (protocol: _sdet/knowledge/shared.md 'Governance Protocol')"
- "GOVERNANCE GATE: Before each major step, run the decision gate (memory / inputs / route) and append a 'decision' event to outputs/_system/logs/<YYYY-MM-DD>-<agent-id>.jsonl"
- 'GOVERNANCE CLOSE: On any resolved failure, append a Failure/Fix/Rule lesson to your memory file. At run end, log run_end, then delete outputs/_system/flags/.active-agent and .jira-approved if present'
```

Replace every `<agent-id>` with the actual id (e.g. `bug-reporter`). `<YYYY-MM-DD>` stays literal.

- [ ] **Step 2: Append the governance block at the END of each file** (indented 2 spaces, under the top-level `agent:` mapping)

```yaml
governance:
  config: '_sdet/config/governance.yaml'
  memory: 'outputs/_system/memory/<agent-id>.md'
```

- [ ] **Step 3: Verify all 18 files got both edits**

Run: `grep -l "GOVERNANCE ACTIVATION" _sdet/agents/*.yaml | wc -l` → Expected: `18`
Run: `grep -l "governance:" _sdet/agents/*.yaml | grep -v agent-manifest | wc -l` → Expected: `18`
Run: `grep -rn "<agent-id>" _sdet/agents/*.yaml | wc -l` → Expected: `0` (all placeholders replaced)

- [ ] **Step 4: Spot-check YAML integrity of the two structurally different agents**

Run: `node -e "const s=require('fs').readFileSync('_sdet/agents/knowledge-search-agent.yaml','utf8'); if(!/governance:/.test(s)) throw 1; console.log('spot-check OK')"`
Expected: `spot-check OK` (knowledge-search-agent has `writes_to: []`; bug-reporter is the largest file — eyeball its diff too).

- [ ] **Step 5: Commit**

```bash
git add _sdet/agents/*.yaml
git commit -m "feat(governance): wire governance activation/gate/close into all 18 agents"
```

---

### Task 7: promote-lessons feedback-loop task

**Files:**

- Create: `_sdet/tasks/promote-lessons.md`

**Interfaces:**

- Consumes: memory files (Task 1 format), `_sdet/knowledge/<agent>.md` files.
- Produces: the user-gated promotion workflow referenced by governance.yaml and shared.md.

- [ ] **Step 1: Write `_sdet/tasks/promote-lessons.md`**

```markdown
# Task: Promote Lessons (Governance Feedback Loop)

Promote proven lessons from runtime memory into the curated agent knowledge base.
This is the ONLY path by which memory changes `_sdet/knowledge/*` — always user-gated.

## Trigger

- User runs this task directly, OR
- An agent suggested it because a lesson reached **Occurrences ≥ 3**.

## Steps

1. **Scan** every file in `outputs/_system/memory/` for lessons where `Promoted: no` AND
   (`Occurrences ≥ 2` OR the user asked about a specific lesson).
2. **Rank** candidates by Occurrences (highest first).
3. **For each candidate — ONE AT A TIME (never batch):**
   a. Show the full lesson (Failure / Fix / Rule / Occurrences).
   b. Show the target file and section: `_sdet/knowledge/<agent-id>.md` (or
   `_sdet/knowledge/shared.md` for cross-agent lessons).
   c. Show the exact proposed edit (the Rule, rewritten as a permanent guideline).
   d. WAIT for explicit user approval. "yes" → apply the edit; anything else → skip, move on.
   e. After applying, set `Promoted: yes` on the lesson in its memory file.
4. **Report**: promoted / skipped / remaining counts.

## Rules

- NEVER touch `_sdet/agents/*.yaml` from this task — knowledge files only,
  unless the user explicitly directs a YAML change.
- NEVER promote without approval — silence or ambiguity is NOT approval.
- Keep promoted rules project-agnostic (this is a reusable template): strip client
  names, real URLs, and credentials; generalize the pattern.
- If a lesson is project-specific and cannot be generalized, leave it in memory and
  say so — memory is its correct home.
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/tasks/promote-lessons.md
git commit -m "feat(governance): promote-lessons task — user-gated memory-to-knowledge feedback loop"
```

---

### Task 8: Docs & version sync

**Files:**

- Modify: `_sdet/config/sdet-config.yaml`, `_sdet/agents/agent-manifest.yaml`, `_sdet/CLAUDE.md`, root `CLAUDE.md`

- [ ] **Step 1: `sdet-config.yaml`** — change `version: "3.2.0"` → `version: "3.3.0"` and append after the `checklists:` block:

```yaml
governance:
  config: '_sdet/config/governance.yaml'
  machine_mirror: '_sdet/config/governance.json'
  runtime: 'outputs/_system'
```

- [ ] **Step 2: `agent-manifest.yaml`** — change `version: "3.2.0"` → `version: "3.3.0"`.

- [ ] **Step 3: `_sdet/CLAUDE.md`** — add to the "Editing rules" list:

```markdown
- Governance: `_sdet/config/governance.yaml` is the human/agent source; `_sdet/config/governance.json` is the hook-consumed mirror — when you change `writes_to` in any agent YAML or any boundary/cap, update BOTH governance files.
- Never hand-edit `outputs/_system/` (runtime data). Lessons are promoted into knowledge files ONLY via `_sdet/tasks/promote-lessons.md` with per-lesson user approval.
```

And to the "Layout" section: `- config/governance.yaml + config/governance.json governance layer · tasks/promote-lessons.md feedback loop`

- [ ] **Step 4: Root `CLAUDE.md`** — add a section after "## Google Chat Notifications":

```markdown
## Governance Layer (v3.3)

- All agents follow the Governance Protocol in `_sdet/knowledge/shared.md`: memory read on activation, decision gate per step, run logging, lesson capture on failures
- Config: `_sdet/config/governance.yaml` (+ `governance.json` mirror for hooks) · Runtime: `outputs/_system/` (memory, logs, flags — git-ignored)
- Hooks: `agent-guard` (blocks unapproved Jira writes, out-of-bounds writes, >250 tool calls/run) and `run-logger` (auto run log) — both no-op when no agent is active
- Promote proven lessons into knowledge files via `_sdet/tasks/promote-lessons.md` (one at a time, user-approved)
```

- [ ] **Step 5: Verify versions**

Run: `grep -n "3.3.0" _sdet/config/sdet-config.yaml _sdet/agents/agent-manifest.yaml`
Expected: one hit in each file.

- [ ] **Step 6: Commit**

```bash
git add _sdet/config/sdet-config.yaml _sdet/agents/agent-manifest.yaml _sdet/CLAUDE.md CLAUDE.md
git commit -m "docs(governance): document governance layer, bump system to v3.3.0"
```

---

### Task 9: Integration smoke test

**Files:** none created (verification only; uses files from all prior tasks)

- [ ] **Step 1: Run both hook test suites**

Run: `bash tests/governance/test-agent-guard.sh && bash tests/governance/test-run-logger.sh`
Expected: all PASS, both exit 0.

- [ ] **Step 2: Simulated agent run end-to-end**

```bash
mkdir -p outputs/_system/flags
printf 'bug-reporter' > outputs/_system/flags/.active-agent
printf '0' > outputs/_system/flags/.tool-count-bug-reporter
# in-bounds write allowed:
echo '{"tool_name":"Write","tool_input":{"file_path":"outputs/bug-reporter/x.md"}}' | bash .claude/hooks/agent-guard.sh; echo "in-bounds exit=$?"
# out-of-bounds write blocked:
echo '{"tool_name":"Write","tool_input":{"file_path":"automation/playwright.config.js"}}' | bash .claude/hooks/agent-guard.sh; echo "out-of-bounds exit=$?"
# jira write blocked:
echo '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}' | bash .claude/hooks/agent-guard.sh; echo "jira exit=$?"
# logger appends:
echo '{"tool_name":"Bash","tool_input":{"command":"npm test"}}' | bash .claude/hooks/run-logger.sh
cat outputs/_system/logs/$(date +%F)-bug-reporter.jsonl
# cleanup (simulates run end):
rm -rf outputs/_system/flags outputs/_system/logs
```

Expected: `in-bounds exit=0`, `out-of-bounds exit=2`, `jira exit=2`, one `"event":"tool_call"` JSONL line printed.

- [ ] **Step 3: Confirm git-ignore works**

Run: `mkdir -p outputs/_system/logs && touch outputs/_system/logs/x.jsonl && git status --porcelain outputs/_system/ && rm -rf outputs/_system/logs`
Expected: `git status` shows nothing for `outputs/_system/logs/` (README.md already committed).

- [ ] **Step 4: Final full-suite confirmation + report**

Re-run Step 1. Report results to the user with any deviations.

```

```
