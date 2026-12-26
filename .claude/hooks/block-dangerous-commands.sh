#!/usr/bin/env bash
# block-dangerous-commands.sh
# PreToolUse guard — blocks dangerous Bash commands before execution.
# Claude Code calls this with tool input on stdin as JSON.
# Exit 2 = BLOCK the command. Exit 0 = ALLOW the command.
# Exit 1 = error (treated as allow to avoid false positives).

set -euo pipefail

# Read tool input from stdin
INPUT=$(cat)

# Extract the command string from JSON
COMMAND=$(echo "$INPUT" | python3 -c "import sys, json; d=json.load(sys.stdin); print(d.get('command',''))" 2>/dev/null || echo "")

if [[ -z "$COMMAND" ]]; then
  exit 0
fi

# ─── RULE 1: No force-push to protected branches ─────────────────────────────
if echo "$COMMAND" | grep -qE "git push.*--force|git push.*-f"; then
  BRANCH=$(git symbolic-ref --short HEAD 2>/dev/null || echo "unknown")
  if echo "$BRANCH" | grep -qE "^(main|master|develop|release)$"; then
    echo "BLOCKED: Force-push to protected branch '$BRANCH' is not allowed." >&2
    exit 2
  fi
fi

# ─── RULE 2: No rm -rf on root or critical paths ─────────────────────────────
if echo "$COMMAND" | grep -qE "rm -rf[[:space:]]+(\/|~|\.\/\.\.|\/etc|\/usr|\/var|\/home)"; then
  echo "BLOCKED: rm -rf on root or system path detected." >&2
  exit 2
fi

# ─── RULE 3: No production config file overwrites ────────────────────────────
if echo "$COMMAND" | grep -qE "(>|tee)[[:space:]].*\.(env\.production|env\.prod|appsettings\.Production)"; then
  echo "BLOCKED: Overwriting production config files is not allowed." >&2
  exit 2
fi

# ─── RULE 4: No DROP DATABASE on production-named databases ─────────────────
if echo "$COMMAND" | grep -qiE "DROP (DATABASE|SCHEMA)[[:space:]]+(prod|production|live|main)"; then
  echo "BLOCKED: DROP DATABASE/SCHEMA on production-named database detected." >&2
  exit 2
fi

# ─── RULE 5: No git reset --hard on protected branches ──────────────────────
if echo "$COMMAND" | grep -qE "git reset --hard"; then
  BRANCH=$(git symbolic-ref --short HEAD 2>/dev/null || echo "unknown")
  if echo "$BRANCH" | grep -qE "^(main|master|develop)$"; then
    echo "BLOCKED: git reset --hard on protected branch '$BRANCH' is not allowed." >&2
    exit 2
  fi
fi

# All checks passed — allow the command
exit 0
