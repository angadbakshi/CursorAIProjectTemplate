---
name: loop-worktree
description: Parallel fan-out loop. One isolated git worktree + one sub-agent per work item, each with an inner implement→test feedback loop, ending in a PR. Triggers on "implement the selected items", "work these issues in parallel", "fan out the work".
---

# Worktree Loop

## Purpose
Implement the **Selected** items from `.ai/kanban.md` — safely, in parallel. Each item gets
its own git worktree (isolated checkout + branch) so agents never collide on the working tree.
This is the fan-out pattern with a concurrency cap.

## Choose the execution mode first (don't leave it implicit)
Before touching any item, pick **one** mode by this threshold and **state which and why** in your
first message. This decision was previously left to per-run judgment and silently varied; it is now
explicit so a run can't claim isolation it didn't use.

- **Inline-sequential** — allowed only when **all** of: ≤ 2 items, each a small/localized change
  (e.g. test-only or a single-file edit), and no two items touch the same file. Do the items one
  after another; you may still use a branch per item, but a full worktree is optional here.
- **Worktree fan-out** (the default for anything else) — required when **any** of: > 2 items,
  a non-trivial change, or two items could touch the same file. Create a real `git worktree` per
  item and process up to `MAX_CONCURRENT = 3` at once. Isolation is the point — do not "simulate"
  it by editing branches in the main checkout.

**Honesty rule (closes the gap):** report the mode you *actually* used. If you say "worktree
fan-out," `git worktree list` must show those worktrees while they're live. Never narrate isolation
you didn't perform — the Stop hook (`loop-done-check.mjs`) checks real git state, and a false claim
will diverge from it.

## The loop
For each Selected item, per the chosen mode (fan-out: up to `MAX_CONCURRENT` = **3** at a time —
Rule 2: cap concurrency):

1. **Create the branch (and, in fan-out mode, a worktree)** off `main`:
   ```
   # fan-out mode — real isolation:
   git worktree add -b fix/issue-<n>-<slug> ../worktrees/fix-issue-<n> main   # bug
   git worktree add -b feat/issue-<n>-<slug> ../worktrees/feat-issue-<n> main  # feature
   # inline-sequential mode — branch only (no worktree):
   git switch -c feat/issue-<n>-<slug> main
   ```
2. **Inner feedback loop** (implement → test → fix), `MAX_ITER = 6` (Rule 1: cap iterations):
   - iter 1: implement the change.
   - iter 2+: read the test failures and fix them.
   - **Stuck-detection (gap 06):** if two consecutive iterations produce the same test failure or
     the same edit, stop early and escalate — don't crawl to `MAX_ITER` repeating a failed fix.
   - stop when tests pass or the cap is hit. If capped without green → mark **failed**, don't push.
   - **Checkpoint (gap 03):** after each item's PR opens, `node .ai/checkpoint.mjs mark <id> done`
     so an interruption can resume via `/loop-checkpoint` instead of re-doing merged work.
3. **Commit and push** the branch (`fix:` / `feat:` conventional message).
4. **Open a PR** to `main` with a body summarizing the change and the test result.
5. Move the kanban item to **In Review**.
6. **Clean up** the worktree (fan-out mode) only after the PR is open and the tree is clean.

## Guardrails (the three rules, here)
- **MAX_ITER = 6** on the inner loop — never loop forever chasing green tests.
- **MAX_CONCURRENT = 3** — do not spawn unbounded agents (rate limits, merge chaos).
  `concurrency-guard.mjs` enforces this in code against real `git worktree add` calls.
- **Human gate** before merge — this skill stops at PR-open. Merging is `/loop-merge`.
- Never touch `main` directly. Every change goes through a branch + PR.
- Use a context manager / `try…finally` so worktrees always get cleaned up, even on failure.

## Output
Per item: branch, PR link, test status. Summary of ready-for-review vs failed.
