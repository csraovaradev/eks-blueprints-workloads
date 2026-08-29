#!/usr/bin/env bash
# Sample afterFileEdit hook for the Cursor Lab hooks exercise.
# Reads JSON from stdin, appends one audit line, always allows the edit.
set -euo pipefail

input="$(cat)"
mkdir -p cursor-lab
log="cursor-lab/.hook-audit.log"
ts="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"
file="$(printf '%s' "$input" | sed -n 's/.*"file":"\([^"]*\)".*/\1/p' | head -n 1)"
if [ -z "$file" ]; then
  file="$(printf '%s' "$input" | sed -n 's/.*"path":"\([^"]*\)".*/\1/p' | head -n 1)"
fi
printf '%s %s\n' "$ts" "${file:-unknown}" >> "$log"
exit 0
