#!/bin/bash
# Unit tests for .claude/hooks/agent-guard.js — run from repo root:
#   bash tests/governance/test-agent-guard.sh
# Runs against a COPY of the hook in a temp root, so the repo's live governance flags
# (outputs/_system/flags: .active-agent, .jira-approved, tool counters) are never touched.
# GUARD_JS=<path> tests another copy of the hook (e.g. a proposed patch) with the same cases.
set -u
GUARD_SRC="${GUARD_JS:-.claude/hooks/agent-guard.js}"
T=$(mktemp -d)
mkdir -p "$T/.claude/hooks" "$T/_sdet/config"
cp "$GUARD_SRC" "$T/.claude/hooks/agent-guard.js"
cp _sdet/config/governance.json "$T/_sdet/config/governance.json"
HOOK="node $T/.claude/hooks/agent-guard.js"
FLAGS="$T/outputs/_system/flags"
PASS=0; FAIL=0

check() { # name expected_exit json
  local name="$1" expected="$2" json="$3"
  echo "$json" | (cd "$T" && $HOOK) >/dev/null 2>&1
  local actual=$?
  if [ "$actual" -eq "$expected" ]; then PASS=$((PASS+1)); echo "ok   $name"
  else FAIL=$((FAIL+1)); echo "FAIL $name (expected exit $expected, got $actual)"; fi
}
cleanup() { rm -rf "$FLAGS"; }
trap 'rm -rf "$T"' EXIT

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

# 4b. Expired approval flag (older than 60 minutes) -> block
touch -t 202601010000 "$FLAGS/.jira-approved"
check "jira POST blocked with expired approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST https://x.atlassian.net/rest/api/3/issue"}}'
rm -f "$FLAGS/.jira-approved"

# 5. Jira implicit POST via curl -d (no -X) without approval -> block
check "jira implicit POST (-d) blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -d '\''{}'\'' https://x.atlassian.net/rest/api/3/issue"}}'

# 5b. Jira PATCH, read-only curl -G search, and Jira MCP tools (same approval flag as curl writes)
check "jira PATCH blocked without approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X PATCH https://x.atlassian.net/rest/api/3/issue/PROJ-1"}}'
check "jira PUT blocked without approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X PUT https://x.atlassian.net/rest/api/3/issue/PROJ-1"}}'
check "jira DELETE blocked without approval" 2 '{"tool_name":"Bash","tool_input":{"command":"curl --request DELETE https://x.atlassian.net/rest/api/3/issue/PROJ-1"}}'
check "jira curl -G search allowed" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -G https://x.atlassian.net/rest/api/3/search/jql --data-urlencode jql=x"}}'
check "jira MCP write blocked without approval" 2 '{"tool_name":"mcp__jira-hopenotes__jira_post","tool_input":{}}'
check "jira MCP put blocked without approval" 2 '{"tool_name":"mcp__jira-hopenotes__jira_put","tool_input":{}}'
check "jira MCP patch blocked without approval" 2 '{"tool_name":"mcp__jira-hopenotes__jira_patch","tool_input":{}}'
check "jira MCP delete blocked without approval" 2 '{"tool_name":"mcp__jira-hopenotes__jira_delete","tool_input":{}}'
check "jira MCP read allowed" 0 '{"tool_name":"mcp__jira-hopenotes__jira_get","tool_input":{}}'
check "non-jira MCP tool allowed" 0 '{"tool_name":"mcp__playwright__browser_click","tool_input":{}}'
touch "$FLAGS/.jira-approved"
check "jira MCP write allowed with approval" 0 '{"tool_name":"mcp__jira-hopenotes__jira_post","tool_input":{}}'
rm -f "$FLAGS/.jira-approved"

# 5c. Write paths that bypassed the curl -X / -d detection (audit 2026-10-20)
check "jira attachment upload (curl -F) blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -s -H '\''X-Atlassian-Token: no-check'\'' -F '\''file=@outputs/bug-report-agent/shot.png'\'' \"$JIRA_URL/rest/api/3/issue/P-1/attachments\""}}'
check "jira PUT via curl -T blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -T body.json https://x.atlassian.net/rest/api/3/issue/P-1"}}'
check "jira agile sprint POST blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X POST \"$JIRA_URL/rest/agile/1.0/sprint/42/issue\" -d '\''{}'\''"}}'
check "self-hosted /rest/api/latest PUT blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"curl -X PUT https://jira.example.com/rest/api/latest/issue/P-1"}}'
check "wget --post-data blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"wget --post-data='\''{}'\'' https://x.atlassian.net/rest/api/3/issue"}}'
check "node fetch POST blocked" 2 '{"tool_name":"Bash","tool_input":{"command":"node -e \"fetch(process.env.JIRA_URL+'\''/rest/api/3/issue'\'',{method:'\''POST'\'',body:'\''{}'\''})\""}}'
check "PowerShell Invoke-RestMethod POST blocked" 2 '{"tool_name":"PowerShell","tool_input":{"command":"Invoke-RestMethod -Method Post -Uri https://x.atlassian.net/rest/api/3/issue -Body '\''{}'\''"}}'
check "PowerShell Jira GET allowed" 0 '{"tool_name":"PowerShell","tool_input":{"command":"Invoke-RestMethod -Uri \"$env:JIRA_URL/rest/api/3/issue/P-1\""}}'
check "curl -f read is not a write" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -f -sS https://x.atlassian.net/rest/api/3/issue/P-1"}}'
check "curl -D header dump is not a write" 0 '{"tool_name":"Bash","tool_input":{"command":"curl -D - https://x.atlassian.net/rest/api/3/myself"}}'
check "jira MCP read-prefixed write blocked" 2 '{"tool_name":"mcp__atlassian__getAndUpdateIssue","tool_input":{}}'
check "jira MCP generic request POST blocked" 2 '{"tool_name":"mcp__jira__jira_request","tool_input":{"method":"POST"}}'

# 6. Stale .active-agent flag (older than active_flag_max_age_minutes) -> treated as no active agent
touch -t 202601010000 "$FLAGS/.active-agent"
check "stale active-agent flag ignored" 0 '{"tool_name":"Write","tool_input":{"file_path":"_sdet/agents/mom-agent.yaml"}}'
rm -f "$FLAGS/.active-agent"; printf 'bug-report-agent' > "$FLAGS/.active-agent"

# 7. Write inside the agent allowlist -> allowed
check "in-bounds write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/bug-report-agent/report.md"}}'
check "bug screenshot capture script allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"automation/scripts/capture-auth-bug-screenshots.js"}}'

# 8. Write outside the allowlist -> block
check "out-of-bounds write blocked" 2 '{"tool_name":"Write","tool_input":{"file_path":"_sdet/agents/bug-report-agent.yaml"}}'
check "other agents' scripts blocked" 2 '{"tool_name":"Write","tool_input":{"file_path":"automation/scripts/retest/lib/model.js"}}'
check "out-of-bounds NotebookEdit blocked" 2 '{"tool_name":"NotebookEdit","tool_input":{"notebook_path":"_sdet/agents/x.ipynb"}}'

# 9. outputs/_system/ always writable (memory, logs)
check "governance runtime write allowed" 0 '{"tool_name":"Write","tool_input":{"file_path":"outputs/_system/memory/bug-report-agent.md"}}'

# 10. Tool-call hard cap: counter at 249, next call is 250 -> block
printf '249' > "$FLAGS/.tool-count-bug-report-agent"
check "hard cap blocks at 250 calls" 2 '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}'

# 10b. Warn threshold: counter at 149, next call is 150 -> allowed with a warning
printf '149' > "$FLAGS/.tool-count-bug-report-agent"
WARN_OUT=$(echo '{"tool_name":"Bash","tool_input":{"command":"echo hi"}}' | (cd "$T" && $HOOK) 2>/dev/null)
if echo "$WARN_OUT" | grep -q 'GOVERNANCE WARNING'; then PASS=$((PASS+1)); echo "ok   warn threshold emits a warning"
else FAIL=$((FAIL+1)); echo "FAIL warn threshold emits a warning"; fi

# 11. Malformed JSON -> fail open
rm -f "$FLAGS/.tool-count-bug-report-agent"
check "malformed json fails open" 0 'this is not json'

echo "----"
echo "PASS=$PASS FAIL=$FAIL"
[ "$FAIL" -eq 0 ]
