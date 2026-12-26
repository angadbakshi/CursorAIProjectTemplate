#!/usr/bin/env bash
# session-init.sh
# SessionStart context loader — runs at the beginning of every Claude Code session.
# Checks required tools, shows current sprint tasks, reports lesson count.
# Exits 0 always (informational only).

set -uo pipefail

PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo ""
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${BLUE}  Session Init — $(basename "$PROJECT_ROOT")${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# ─── 1. Required Tools Check ──────────────────────────────────────────────────
echo -e "${BLUE}[Tools]${NC}"
TOOLS=("git" "node" "npx" "jq")
for tool in "${TOOLS[@]}"; do
  if command -v "$tool" &>/dev/null; then
    VERSION=$(${tool} --version 2>/dev/null | head -1 || echo "")
    echo -e "  ${GREEN}✓${NC} $tool — $VERSION"
  else
    echo -e "  ${YELLOW}⚠${NC} $tool — NOT FOUND"
  fi
done

# Optional tools
OPTIONAL_TOOLS=("dotnet" "az" "docker")
for tool in "${OPTIONAL_TOOLS[@]}"; do
  if command -v "$tool" &>/dev/null; then
    VERSION=$(${tool} --version 2>/dev/null | head -1 || echo "")
    echo -e "  ${GREEN}✓${NC} $tool (optional) — $VERSION"
  fi
done
echo ""

# ─── 2. Git Status ────────────────────────────────────────────────────────────
echo -e "${BLUE}[Git]${NC}"
BRANCH=$(git symbolic-ref --short HEAD 2>/dev/null || echo "detached HEAD")
LAST_COMMIT=$(git log --oneline -1 2>/dev/null || echo "no commits")
CHANGED_FILES=$(git status --porcelain 2>/dev/null | wc -l | tr -d ' ')
echo -e "  Branch:  $BRANCH"
echo -e "  Last:    $LAST_COMMIT"
echo -e "  Changed: $CHANGED_FILES file(s)"
echo ""

# ─── 3. Current Sprint Tasks (first 10 unchecked from todo.md) ───────────────
TODO_FILE="$PROJECT_ROOT/tasks/todo.md"
if [[ -f "$TODO_FILE" ]]; then
  echo -e "${BLUE}[Current Tasks — tasks/todo.md]${NC}"
  grep -E "^- \[ \]" "$TODO_FILE" | head -10 | while IFS= read -r line; do
    echo -e "  ${YELLOW}○${NC} ${line#- \[ \] }"
  done
  TOTAL_OPEN=$(grep -c "^- \[ \]" "$TODO_FILE" 2>/dev/null || echo 0)
  echo -e "  (${TOTAL_OPEN} open tasks total)"
  echo ""
fi

# ─── 4. Lessons Count ─────────────────────────────────────────────────────────
LESSONS_FILE="$PROJECT_ROOT/tasks/lessons.md"
if [[ -f "$LESSONS_FILE" ]]; then
  LESSON_COUNT=$(grep -c "^### " "$LESSONS_FILE" 2>/dev/null || echo 0)
  echo -e "${BLUE}[Lessons]${NC}"
  echo -e "  ${LESSON_COUNT} lessons recorded in tasks/lessons.md"
  echo ""
fi

# ─── 5. Work Items in Progress ────────────────────────────────────────────────
WORKITEMS_DIR="$PROJECT_ROOT/workitems"
if [[ -d "$WORKITEMS_DIR" ]]; then
  IN_PROGRESS=$(find "$WORKITEMS_DIR" -mindepth 1 -maxdepth 1 -type d 2>/dev/null | wc -l | tr -d ' ')
  if [[ "$IN_PROGRESS" -gt 0 ]]; then
    echo -e "${BLUE}[Work Items in Progress]${NC}"
    find "$WORKITEMS_DIR" -mindepth 1 -maxdepth 1 -type d | while IFS= read -r dir; do
      ID=$(basename "$dir")
      echo -e "  ${GREEN}→${NC} $ID"
    done
    echo ""
  fi
fi

# ─── 6. MCP Servers Configured ───────────────────────────────────────────────
MCP_FILE="$PROJECT_ROOT/.claude/mcp.json"
if [[ -f "$MCP_FILE" ]] && command -v jq &>/dev/null; then
  echo -e "${BLUE}[MCP Servers]${NC}"
  ENABLED=$(jq -r '.mcpServers | to_entries[] | select(.value.disabled != true) | .key' "$MCP_FILE" 2>/dev/null)
  DISABLED=$(jq -r '.mcpServers | to_entries[] | select(.value.disabled == true) | .key' "$MCP_FILE" 2>/dev/null)
  while IFS= read -r server; do
    [[ -n "$server" ]] && echo -e "  ${GREEN}✓${NC} $server (enabled)"
  done <<< "$ENABLED"
  while IFS= read -r server; do
    [[ -n "$server" ]] && echo -e "  ${YELLOW}○${NC} $server (disabled)"
  done <<< "$DISABLED"
  echo ""
fi

echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "  CLAUDE.md loaded. Ready. Type /start-workitem to begin."
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

exit 0
