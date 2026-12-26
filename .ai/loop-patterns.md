# Loop patterns — pick the right one

The core skill of loop engineering is choosing the loop type, then giving it an exit condition
and a cap. Use this table.

| Signal in the task | Loop type | Skill |
|---|---|---|
| "Show me the architecture" | Single-pass analysis (high-level structure) | `/loop-arch` |
| "Explore this repo, find all the issues" | Discovery + accumulate (BFS/DFS work queue) | `/loop-discover` |
| "File these bugs as issues" | Simple iteration over a known list | `/loop-bug` |
| "File these enhancements as issues" | Simple iteration, grouped into epics | `/loop-feature` |
| "Implement these N items" | Parallel fan-out, one worktree per item | `/loop-worktree` |
| "Keep fixing until tests pass" | Feedback / refinement (`while !green`) | inside `/loop-worktree` |
| "Merge the approved PRs" | Sequential (cannot parallelize merges) | `/loop-merge` |
| "Retry the flaky call" | Retry + exponential backoff | inline |

## The anatomy of a safe loop

```
INIT   goal + context, set MAX_ITER
OBSERVE  read the environment
THINK    plan the next action
ACT      run one tool / command
VERIFY   done? error? → loop back to OBSERVE, or EXIT
```

Every loop must have: a **max_iterations guard**, a **binary exit condition**, error handling
that surfaces (never `except: pass`), and — for parallel loops — a **concurrency cap**.

## Loop vs sub-agent

- **Loop (one agent):** tasks share state, are sequential/dependent, cost is the priority.
- **Sub-agents (many):** items are independent, need isolation, benefit from parallel speed.
- **The power move:** a loop *discovers and enqueues*; sub-agents *execute in parallel worktrees*.

## Where human gates go

BEFORE executing discovery results · BEFORE merge to main · BEFORE deploy ·
BEFORE any irreversible action · DURING when the agent is stuck · AFTER each PR for review.
