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
mkdir -p "$FLAGS"; printf 'bug-report-agent' > "$FLAGS/.active-agent"

# 2. Jira write without approval flag -> block
check "jira POST blocked without approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'

# 3. Jira read (GET) -> allowed
check "jira GET allowed" 0 '{"tool_name":"Bash","tool_input":{"command":"curl https://x.atlassian.net/rest/api/3/issue/PROJ-1"}}'

# 4. Jira write WITH fresh approval flag -> allowed
touch "$FLAGS/.jira-approved"
check "jira POST allowed with approval" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'
rm -f "$FLAGS/.jira-approved"

# 5. Jira implicit POST via curl -d (no -X) without approval -> block
check "jira implicit POST (-d) blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -d '\''{}'\'' https://x.atlassian.net/rest/api/3/issue"}}'

# 6. Stale .active-agent flag (older than active_flag_max_age_minutes) -> treated as no active agent
touch -t 202601010000 "$FLAGS/.active-agent"
check "stale active-agent flag ignored" 0 '{"tool_name":"Write","tool_input":{"file_path":"_sdet/agents/mom-agent.yaml"}}'
rm -f "$FLAGS/.active-agent"; printf 'bug-report-agent' > "$FLAGS/.active-agent"

# 7. Write inside the agent allowlist -> allowed
check "in-bounds write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/bug-report-agent/report.md"}}'

# 8. Write outside the allowlist -> block
check "out-of-bounds write blocked" 2 '{"tool_name":"Write","tool_input":{"file_path":"_sdet/agents/bug-report-agent.yaml"}}'

# 9. outputs/_system/ always writable (memory, logs)
check "governance runtime write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/_system/memory/bug-report-agent.md"}}'

# 10. Tool-call hard cap: counter at 249, next call is 250 -> block
printf '249' > "$FLAGS/.tool-count-bug-report-agent"
check "hard cap blocks at 250 calls" 2 '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}'

# 11. Malformed JSON -> fail open
rm -f "$FLAGS/.tool-count-bug-report-agent"
check "malformed json fails open" 0 'this is not json'

cleanup
echo "----"
echo "PASS=$PASS FAIL=$FAIL"
[ "$FAIL" -eq 0 ]
