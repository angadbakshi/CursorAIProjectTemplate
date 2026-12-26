#!/usr/bin/env bash
# audit-log.sh
# PostToolUse compliance logger — appends a JSON line to ~/.claude/audit/{date}.jsonl
# Captures every tool use for compliance and review purposes.
# Always exits 0.

set -uo pipefail

# Read tool input from stdin
INPUT=$(cat)

# Build audit directory
AUDIT_DIR="$HOME/.claude/audit"
mkdir -p "$AUDIT_DIR"

DATE=$(date -u +"%Y-%m-%d")
TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
AUDIT_FILE="$AUDIT_DIR/${DATE}.jsonl"

# Extract fields from JSON input
TOOL_NAME=$(echo "$INPUT" | python3 -c "
import sys, json
d = json.load(sys.stdin)
print(d.get('tool_name', d.get('name', 'unknown')))
" 2>/dev/null || echo "unknown")

FILE_PATH=$(echo "$INPUT" | python3 -c "
import sys, json
d = json.load(sys.stdin)
inp = d.get('input', d)
path = inp.get('file_path') or inp.get('path') or inp.get('command', '')[:80]
print(path)
" 2>/dev/null || echo "")

SESSION_ID=$(echo "$INPUT" | python3 -c "
import sys, json
d = json.load(sys.stdin)
print(d.get('session_id', ''))
" 2>/dev/null || echo "")

PROJECT=$(basename "$(git rev-parse --show-toplevel 2>/dev/null || echo 'unknown')")
USER_NAME=$(git config user.email 2>/dev/null || echo "$USER")

# Write JSON line
python3 -c "
import json, sys
entry = {
    'timestamp': '$TIMESTAMP',
    'tool_name': '$TOOL_NAME',
    'session_id': '$SESSION_ID',
    'file_path': '$FILE_PATH',
    'user': '$USER_NAME',
    'project': '$PROJECT'
}
print(json.dumps(entry))
" >> "$AUDIT_FILE" 2>/dev/null || true

exit 0
