#!/bin/bash
# auto-format.sh — PostToolUse hook for Edit|Write
# Runs prettier on edited files if available

INPUT=$(cat)

# Extract tool_input.file_path — jq if present, else node (grep -P is broken on this Git Bash locale)
if command -v jq &>/dev/null; then
  FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty' 2>/dev/null)
elif command -v node &>/dev/null; then
  FILE_PATH=$(echo "$INPUT" | FIELD=file_path node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);const v=j.tool_input&&j.tool_input[process.env.FIELD];if(v)process.stdout.write(String(v));}catch(_){}})' 2>/dev/null)
else
  FILE_PATH=$(echo "$INPUT" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
fi

# No file path — skip
if [ -z "$FILE_PATH" ]; then
  exit 0
fi

# Normalize path separators for Windows
FILE_PATH=$(echo "$FILE_PATH" | tr '\\' '/')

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

# Run prettier if npx is available (resolves repo-root devDependency; .prettierignore also applies)
if command -v npx &>/dev/null; then
  npx prettier --write "$FILE_PATH" 2>/dev/null || true
fi

exit 0
