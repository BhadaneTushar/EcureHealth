#!/bin/bash
# auto-format.sh — PostToolUse hook for Edit|Write
# Runs prettier on edited files if available

INPUT=$(cat)

# Extract file_path from tool input JSON
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty' 2>/dev/null)

# Fallback if jq is not available
if [ -z "$FILE_PATH" ]; then
  FILE_PATH=$(echo "$INPUT" | grep -oP '"file_path"\s*:\s*"([^"]*)"' | head -1 | sed 's/.*"file_path"\s*:\s*"//;s/"//')
fi

# No file path — skip
if [ -z "$FILE_PATH" ]; then
  exit 0
fi

# Only format supported file types
if [[ ! "$FILE_PATH" =~ \.(js|ts|jsx|tsx|json|md|yaml|yml|css|html)$ ]]; then
  exit 0
fi

# Skip files in outputs/ (agent-generated reports)
if [[ "$FILE_PATH" == *"outputs/"* ]]; then
  exit 0
fi

# Skip files in _sdet/ (agent definitions — YAML formatting is intentional)
if [[ "$FILE_PATH" == *"_sdet/"* ]]; then
  exit 0
fi

# Run prettier if npx is available
if command -v npx &>/dev/null; then
  npx prettier --write "$FILE_PATH" 2>/dev/null || true
fi

exit 0
