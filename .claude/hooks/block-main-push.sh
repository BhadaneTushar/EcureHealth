#!/bin/bash
# block-main-push.sh — PreToolUse hook for Bash
# Blocks git push commands that target the main branch

INPUT=$(cat)

# Extract tool_input.command — jq if present, else node (grep -P is broken on this Git Bash locale)
if command -v jq &>/dev/null; then
  COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty' 2>/dev/null)
elif command -v node &>/dev/null; then
  COMMAND=$(echo "$INPUT" | FIELD=command node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);const v=j.tool_input&&j.tool_input[process.env.FIELD];if(v)process.stdout.write(String(v));}catch(_){}})' 2>/dev/null)
else
  COMMAND=$(echo "$INPUT" | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
fi

# No command found — allow
if [ -z "$COMMAND" ]; then
  exit 0
fi

# Block: git push to main (any form that mentions main)
if echo "$COMMAND" | grep -qiE 'git\s+push\s+[^;|&]*\bmain\b'; then
  echo "BLOCKED: Pushing to main is FORBIDDEN. The main branch is frozen. Use: git push origin sdet-agents-dev" >&2
  exit 2
fi

# Block: bare git push (could default to main), including inside compound commands
if echo "$COMMAND" | grep -qiE '(^|[;&|]\s*)git\s+push\s*(--force\s*|-f\s*)?($|[;&|])'; then
  echo "BLOCKED: Bare 'git push' without specifying a branch could push to main. Use: git push origin sdet-agents-dev" >&2
  exit 2
fi

exit 0
