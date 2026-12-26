---
name: loop-checkpoint
description: Make a long loop durable and resumable. Checkpoint state after each item so a crash, rate limit, or closed laptop resumes instead of re-doing merged work. Triggers on "resume the loop", "checkpoint the run", "recover the loop", "where did the loop stop".
---

# Checkpoint / Resume

## Purpose
Closes gap 03: the worktree loop fans out agents through inner iterations with no persisted state,
so any interruption loses the run. This skill makes long loops **durable** — they record progress
per item and can resume from the last good point.

## Checkpointing (do this inside any long loop)
After finishing each work item (PR opened / merged), persist progress:
```
node .ai/checkpoint.mjs mark <item-id> done
node .ai/checkpoint.mjs save '{"phase":"implement","remaining":["#7","#8"]}'
```
When the whole run finishes cleanly:
```
node .ai/checkpoint.mjs clear
```

## Resuming
1. Load the last snapshot:
   ```
   node .ai/checkpoint.mjs load
   ```
2. If it's `{}` → nothing to resume; start fresh.
3. Otherwise, read `items` (which are already `done`) and `remaining`. **Skip completed items**
   — never re-implement or re-merge something already marked done. Continue from `remaining`.
4. Reconcile with reality before acting: `git worktree list`, `gh pr list` — the checkpoint is a
   hint, on-disk/remote state is the truth. If they disagree, trust git/gh and update the checkpoint.

## Stuck-detection (gap 06 — apply in feedback loops)
Inside an implement→test loop, don't just count to `MAX_ITER` — bail early on no progress:
- Track the failing-test signature (or the diff you applied) each iteration.
- If two consecutive iterations produce the **same failure** or the **same edit**, stop and escalate
  to a human. Repeating the same failed fix six times is worse than stopping at two.
- Treat a per-iteration wall-clock `TIMEOUT` (≈300s) as a hard stop for a single iteration.

## Output
On resume: state what was already done (from the checkpoint), what remains, and where you're
continuing from. On checkpoint: confirm the snapshot was saved.
