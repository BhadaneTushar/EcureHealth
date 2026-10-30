#!/bin/bash
# protect-files.sh — PreToolUse hook for Edit|Write
# Blocks modifications to protected framework files

INPUT=$(cat)

# Extract tool_input.file_path — jq if present, else node (grep -P is broken on this Git Bash locale)
if command -v jq &>/dev/null; then
  FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty' 2>/dev/null)
elif command -v node &>/dev/null; then
  FILE_PATH=$(echo "$INPUT" | FIELD=file_path node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);const v=j.tool_input&&j.tool_input[process.env.FIELD];if(v)process.stdout.write(String(v));}catch(_){}})' 2>/dev/null)
else
  FILE_PATH=$(echo "$INPUT" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
fi

# No file path found — allow the action
if [ -z "$FILE_PATH" ]; then
  exit 0
fi

# Normalize path separators for Windows
FILE_PATH=$(echo "$FILE_PATH" | tr '\\' '/')

# Protected file patterns
PROTECTED_PATTERNS=(
  "automation/playwright.config.js"
  "automation/package.json"
  "automation/package-lock.json"
  "automation/explorer/"
  "automation/config/"
  ".env"
  ".claude/settings.json"
  ".claude/hooks/"
)

for pattern in "${PROTECTED_PATTERNS[@]}"; do
  if [[ "$FILE_PATH" == *"$pattern"* ]]; then
    echo "BLOCKED: '$FILE_PATH' is a protected file (matches '$pattern'). Ask the user for explicit permission before modifying this file." >&2
    exit 2
  fi
done

exit 0
