#!/bin/bash
# Unit tests for .claude/hooks/run-logger.sh — run from repo root:
#   bash tests/governance/test-run-logger.sh
set -u
HOOK="bash .claude/hooks/run-logger.sh"
FLAGS="outputs/_system/flags"
LOGS="outputs/_system/logs"
DAY=$(date -u +%F)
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
