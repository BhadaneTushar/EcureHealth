#!/bin/bash
# protect-files.sh — PreToolUse hook for Edit|Write
# Blocks modifications to protected framework files

INPUT=$(cat)

# Extract file_path from tool input JSON
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty' 2>/dev/null)

# Fallback if jq is not available
if [ -z "$FILE_PATH" ]; then
  FILE_PATH=$(echo "$INPUT" | grep -oP '"file_path"\s*:\s*"([^"]*)"' | head -1 | sed 's/.*"file_path"\s*:\s*"//;s/"//')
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
