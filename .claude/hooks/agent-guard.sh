#!/bin/bash
# agent-guard.sh — PreToolUse governance hook. No-ops unless an _sdet agent run is active.
command -v node &>/dev/null || exit 0
exec node "$(dirname "$0")/agent-guard.js"
