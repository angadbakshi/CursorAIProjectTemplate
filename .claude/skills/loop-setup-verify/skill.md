---
name: loop-setup-verify
description: Health-check the loop-workflow framework before running any loop — confirms hooks load and behave, settings use the right project-dir variable, and all skills are present. Triggers on "verify the setup", "is the framework wired", "check the hooks", "loop setup verify".
---

# Setup Verify

## Purpose
Run this **first**, before any other loop. It catches the failure modes that make the framework
look like it's working while the guardrails are silently dead — most importantly the
`{{PROJECT_ROOT}}` placeholder bug, which makes every hook throw
`node:internal/modules/cjs/loader:1148` on each tool call (non-blocking, so loops still run —
but unguarded).

## What it does
1. Run the deterministic checker:
   ```
   node .ai/verify-setup.mjs
   ```
   It verifies:
   - `.claude/settings.json` is valid JSON and uses `$CLAUDE_PROJECT_DIR` (not `{{PROJECT_ROOT}}`).
   - Every hook referenced in settings **exists, loads, and behaves** (probes `bash-guard` and
     `loop-guard` with known-good and known-bad inputs, asserting exit codes 0 / 2).
   - All five loop skills are present (`loop-discover/bug/feature/worktree/merge`).
   - `.ai/kanban.md` exists.
2. Read the output. Every line is `✓` or `✗`.

## If anything is ✗
- **`{{PROJECT_ROOT}}` still present** → replace it with `$CLAUDE_PROJECT_DIR` in
  `.claude/settings.json`, then tell the user to **restart the session / reopen the folder** so
  Claude Code reloads settings.
- **hook missing / wrong exit code** → the hook file is absent or broken; report which one and
  what the probe expected vs got.
- **skill missing** → name it so the user can restore it.

## Output
Relay the pass/fail summary. If all green, say the framework is wired and it's safe to run
`/loop-discover`. If not, list exactly what to fix — do not proceed to other loops until green.
