#!/bin/bash
# MCP Health Check — runs at session start to verify tool connectivity
# Checks: .mcp.json exists, git branch, file write permissions

ERRORS=""

# Check .mcp.json exists (the project MCP config Claude Code loads)
if [ -f ".mcp.json" ]; then
  echo "[MCP] .mcp.json found"
else
  echo "[MCP] WARNING: No .mcp.json found in project root"
fi

# Check current git branch
BRANCH=$(git branch --show-current 2>/dev/null)
if [ -n "$BRANCH" ]; then
  echo "[Git] Current branch: $BRANCH"
  if [ "$BRANCH" = "main" ]; then
    echo "[Git] WARNING: On main branch — do NOT push here"
  fi
else
  echo "[Git] WARNING: Not in a git repository or no branch"
fi

# Check file write permissions
TMPFILE=".claude/.health-check-tmp"
if echo "test" > "$TMPFILE" 2>/dev/null; then
  rm -f "$TMPFILE"
  echo "[Permissions] File write OK"
else
  ERRORS="${ERRORS}File write permission denied. "
  echo "[Permissions] WARNING: Cannot write files"
fi

if [ -n "$ERRORS" ]; then
  echo ""
  echo "HEALTH CHECK WARNINGS: $ERRORS"
fi
