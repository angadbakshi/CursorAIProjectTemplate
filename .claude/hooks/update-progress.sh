#!/usr/bin/env bash
# update-progress.sh
# Stop hook — auto-updates work item progress when a session ends.
# Detects work item ID from git branch name (feature/ADO-{id}-slug).
# If workitems/{id}/ exists and test results were written recently, appends them.
# Always exits 0.

set -uo pipefail

PROJECT_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"

# ─── Detect Work Item ID from Branch ─────────────────────────────────────────
BRANCH=$(git symbolic-ref --short HEAD 2>/dev/null || echo "")
WORK_ITEM_ID=$(echo "$BRANCH" | grep -oE 'ADO-[0-9]+' | head -1 || echo "")

if [[ -z "$WORK_ITEM_ID" ]]; then
  # No ADO work item in branch name — nothing to update
  exit 0
fi

WORKITEM_DIR="$PROJECT_ROOT/workitems/$WORK_ITEM_ID"

if [[ ! -d "$WORKITEM_DIR" ]]; then
  exit 0
fi

# ─── Check for Recent Test Results (.trx files written in last 60 seconds) ───
RECENT_TRX=$(find "$PROJECT_ROOT" -name "*.trx" -newer "$WORKITEM_DIR" -mmin -1 2>/dev/null | head -5)

if [[ -n "$RECENT_TRX" ]]; then
  TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
  TEST_RESULTS_FILE="$WORKITEM_DIR/test-results.md"

  echo "" >> "$TEST_RESULTS_FILE"
  echo "## Run: $TIMESTAMP" >> "$TEST_RESULTS_FILE"
  echo "" >> "$TEST_RESULTS_FILE"

  while IFS= read -r trx_file; do
    echo "### $(basename "$trx_file")" >> "$TEST_RESULTS_FILE"
    # Extract summary from TRX (basic XML grep — no xq/xmllint dependency)
    TOTAL=$(grep -oE 'total="[0-9]+"' "$trx_file" | head -1 | grep -oE '[0-9]+' || echo "?")
    PASSED=$(grep -oE 'passed="[0-9]+"' "$trx_file" | head -1 | grep -oE '[0-9]+' || echo "?")
    FAILED=$(grep -oE 'failed="[0-9]+"' "$trx_file" | head -1 | grep -oE '[0-9]+' || echo "?")
    echo "- Total: $TOTAL | Passed: $PASSED | Failed: $FAILED" >> "$TEST_RESULTS_FILE"
    echo "" >> "$TEST_RESULTS_FILE"
  done <<< "$RECENT_TRX"
fi

# ─── Update progress.md timestamp ────────────────────────────────────────────
PROGRESS_FILE="$WORKITEM_DIR/progress.md"
if [[ -f "$PROGRESS_FILE" ]]; then
  TIMESTAMP=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
  # Update last-modified line if it exists
  if grep -q "^Last updated:" "$PROGRESS_FILE"; then
    sed -i.bak "s/^Last updated:.*/Last updated: $TIMESTAMP/" "$PROGRESS_FILE" 2>/dev/null && \
      rm -f "${PROGRESS_FILE}.bak" || true
  fi
fi

exit 0
