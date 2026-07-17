#!/bin/bash
# run-logger.sh — PostToolUse governance run log. No-ops unless an _sdet agent run is active.
command -v node &>/dev/null || exit 0
node "$(dirname "$0")/run-logger.js"
exit 0
