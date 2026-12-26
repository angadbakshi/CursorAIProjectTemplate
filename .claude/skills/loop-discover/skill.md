---
name: loop-discover
description: Discovery + accumulate loop. Map an unknown repository and fill the kanban Backlog with bugs, features, and tech debt. Triggers on "explore this repo", "find all the issues", "what work is here".
---

# Discovery Loop

## Purpose
You know nothing about this repo. Explore it and produce a **work queue** — not fixes.
This is the discovery + accumulate pattern: a queue that grows as you find new paths.

## The loop
1. **Map structure first.** Read README, package manifests (`package.json`, `pyproject.toml`,
   `go.mod`, etc.), and the top-level directory tree. This is your orientation pass.
2. **Collect source files** (skip `node_modules`, `.git`, `dist`, `build`, `__pycache__`).
3. **Iterate over each file** — a bounded loop, the file list is known after step 2:
   - Read it. Note bugs, missing tests, and enhancement opportunities.
   - Accumulate findings; do not fix anything.
4. **Cross-file pass:** dependency smells, dead code, duplicated logic.
5. **Deduplicate and rank** by severity (bugs) / value (features).

## Guardrails
- This is **read-only.** No edits, no commits, no issues — that's `/loop-bug` and `/loop-feature`.
- **Bound the file loop explicitly (gap 07).** Before iterating, count candidate files. If the
  count exceeds **`MAX_FILES = 400`**, do NOT read them all — stratified-sample by directory
  (cap per-directory), state the sample size and coverage %, and flag that discovery was bounded.
  The budget hook (`loop-budget.mjs`) is the hard backstop; this is the deliberate mechanism.

## Output
Append findings to `.ai/kanban.md` under **Backlog**, one line each:
```
- [ ] BUG (high|med|low) <area>: <one-line> — <file:line>
- [ ] FEAT (S|M|L) <one-line>
- [ ] DEBT <one-line> — <file>
```
Then summarize counts and stop. A human reviews the Backlog before anything gets built.
