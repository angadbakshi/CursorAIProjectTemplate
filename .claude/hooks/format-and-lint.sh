#!/usr/bin/env bash
# format-and-lint.sh
# PostToolUse formatter — runs after Write/Edit/MultiEdit tool use.
# Detects file type from tool_input.file_path and runs appropriate formatter.
# Always exits 0 — cannot block after the fact, but surfaces warnings.

set -uo pipefail

# Read tool input from stdin
INPUT=$(cat)

# Extract file path from JSON
FILE_PATH=$(echo "$INPUT" | python3 -c "
import sys, json
d = json.load(sys.stdin)
# Handle both 'file_path' and nested structures
path = d.get('file_path') or d.get('input', {}).get('file_path', '')
print(path)
" 2>/dev/null || echo "")

if [[ -z "$FILE_PATH" ]] || [[ ! -f "$FILE_PATH" ]]; then
  exit 0
fi

EXT="${FILE_PATH##*.}"

case "$EXT" in
  ts|tsx)
    # TypeScript — prettier then eslint
    if command -v npx &>/dev/null; then
      npx --no -- prettier --write "$FILE_PATH" 2>/dev/null || true
      npx --no -- eslint --fix "$FILE_PATH" 2>/dev/null || true
    fi
    ;;
  js|jsx)
    if command -v npx &>/dev/null; then
      npx --no -- prettier --write "$FILE_PATH" 2>/dev/null || true
      npx --no -- eslint --fix "$FILE_PATH" 2>/dev/null || true
    fi
    ;;
  html|css|scss|json|yaml|yml|md)
    if command -v npx &>/dev/null; then
      npx --no -- prettier --write "$FILE_PATH" 2>/dev/null || true
    fi
    ;;
  cs)
    # C# — dotnet format (scoped to the file)
    if command -v dotnet &>/dev/null; then
      dotnet format --include "$FILE_PATH" 2>/dev/null || true
    fi
    ;;
  py)
    # Python — black
    if command -v black &>/dev/null; then
      black "$FILE_PATH" 2>/dev/null || true
    elif command -v python3 &>/dev/null; then
      python3 -m black "$FILE_PATH" 2>/dev/null || true
    fi
    ;;
esac

exit 0
