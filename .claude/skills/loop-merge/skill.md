---
name: loop-merge
description: Sequential merge loop. Merge approved PRs one at a time (never parallel), pausing for a human on any conflict. Triggers on "merge the approved PRs", "reconcile the branches", "land the work".
---

# Merge Loop

## Purpose
Land the approved PRs. Merging **cannot be parallelized** — each merge changes `main`, so the
next merge must rebase against it. This is a sequential loop with a human gate on conflict.

## The loop
1. **Order the PRs:** bugs first (smaller, less likely to conflict), then features.
2. For each approved PR, one at a time:
   - Attempt `gh pr merge <n> --squash`.
   - **On success:** log `Merged #<n>`, continue.
   - **On conflict:** stop. Do NOT force anything.
     - Try only trivial auto-resolution (formatting / import order). If that's not it,
       **hand it to a human** with the conflict details and wait — this is a HITL gate.
   - **On other error:** record it, skip the PR, keep going.
3. After the loop, move merged items to **Done** in `.ai/kanban.md`.

## Guardrails
- **Strictly sequential** — never merge two PRs concurrently.
- **No force-push, no `--no-verify`** — `bash-guard.mjs` blocks these anyway.
- Complex conflicts are a human decision, not an agent guess.

## Output
`Merged: N · Conflicts needing a human: M`, with the specifics for each conflict.
