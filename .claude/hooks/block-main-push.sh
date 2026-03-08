#!/bin/bash
# block-main-push.sh — PreToolUse hook for Bash
# Blocks git push commands that target the main branch

INPUT=$(cat)

# Extract command from tool input JSON
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty' 2>/dev/null)

# Fallback if jq is not available
if [ -z "$COMMAND" ]; then
  COMMAND=$(echo "$INPUT" | grep -oP '"command"\s*:\s*"([^"]*)"' | head -1 | sed 's/.*"command"\s*:\s*"//;s/"//')
fi

# No command found — allow
if [ -z "$COMMAND" ]; then
  exit 0
fi

# Block: git push to main
if echo "$COMMAND" | grep -qiE 'git\s+push\s+.*\bmain\b'; then
  echo "BLOCKED: Pushing to main is FORBIDDEN. The main branch is frozen. Use: git push origin sdet-agents-dev" >&2
  exit 2
fi

# Block: git push --force to main
if echo "$COMMAND" | grep -qiE 'git\s+push\s+--force.*\bmain\b'; then
  echo "BLOCKED: Force-pushing to main is FORBIDDEN. Use: git push origin sdet-agents-dev" >&2
  exit 2
fi

# Warn: bare git push (could default to main)
if echo "$COMMAND" | grep -qiE '^git\s+push\s*$'; then
  echo "BLOCKED: Bare 'git push' without specifying a branch could push to main. Use: git push origin sdet-agents-dev" >&2
  exit 2
fi

exit 0
