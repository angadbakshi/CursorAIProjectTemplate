# Gaps & roadmap

An honest audit of where this framework did not hold to the standard it preaches, and the
changes that closed the distance. Ordered by severity.

> **Status (all addressed):** budget hook, observability log, checkpoint/resume, concurrency
> hook, guard hardening, stuck-detection, bounded discovery, and a Stop-time gate are now
> implemented. Each item below is annotated with **✅ how**.

## 01 · No cost or token budget — **Critical**
Every loop caps `MAX_ITER` but nothing caps tokens or dollars. Six cheap iterations and six that
each read a huge file cost the same to the guard — and wildly different to the invoice. The one
2026 exit the framework preaches, it doesn't practice.

**✅ how:** `loop-budget.mjs` (PreToolUse `.*`) blocks once `.ai/loop-runs/session.json` totals cross `maxTokens`/`maxUsd`; `loop-log.mjs` maintains the totals.

## 02 · No observability or audit trail — **Critical**
Nothing records what a loop did — no per-iteration log, no metrics, no artifact. When a parallel
run half-fails, there's nothing to reconstruct why. Standard now is a session log plus a metrics
table you can query after the fact.

**✅ how:** `loop-log.mjs` (PostToolUse `.*`) appends one line per call to `.ai/loop-runs/metrics.jsonl` and keeps running totals in `session.json`.

## 03 · No checkpoint / resume — **High**
The worktree loop fans out three agents through six inner iterations with zero persisted state. A
crash, a rate limit, or a closed laptop loses the run and re-does merged work. Durability is table
stakes for anything that runs for hours.

**✅ how:** `.ai/checkpoint.mjs` + the `loop-checkpoint` skill persist per-item state to `checkpoint.json`; a run resumes and skips completed items.

## 04 · Rule 2 is prose, not a hook — **High**
Rules 1 and 3 are enforced in code; the concurrency cap lives only in a skill's markdown. Nothing
stops an agent spawning fifteen worktrees. By the framework's own creed — safety in code the LLM
can't bypass — the one rule about resource exhaustion is the one left unenforced.

**✅ how:** `concurrency-guard.mjs` (PreToolUse Bash) counts live `git worktree list` and blocks a `git worktree add` past `maxConcurrentWorktrees` (3).

## 05 · The `while true` block has blind spots — **High**
The guard catches `while (true)` and `while True` — but not `for(;;)`, `while(1)`, base-case-less
recursion, or a cap added in a later edit than the loop. It's an honest nudge (the header says so),
not a fence. Worth knowing what it doesn't catch.

**✅ how:** `loop-guard.mjs` now also blocks `for(;;)` / `for(;true;)` / `loop {`; the message states plainly what it still can't catch (later-edit caps, recursion).

## 06 · No timeout or stuck-detection — **High**
The pattern sheet lists `TIMEOUT = 300`, but no loop implements a per-iteration timeout or a
"no progress in N iterations → escalate" check. A loop making the same failed edit six times crawls
to `MAX_ITER` instead of bailing on repetition.

**✅ how:** the worktree + `loop-checkpoint` skills add stuck-detection — same failure/edit twice ⇒ escalate — plus a per-iteration timeout as a hard stop.

## 07 · Discovery has no real bound — **High**
`/loop-discover` says "sample if the repo is huge" — but that's the agent's discretion, not a
mechanism. On a ten-thousand-file monorepo, the least-guarded loop is exactly where cost detonates.

**✅ how:** `loop-discover` sets `MAX_FILES = 400`; above it, stratified-sample by directory and report coverage. `loop-budget.mjs` is the hard backstop.

## 08 · No post-hoc (Stop) gates — **High**
All enforcement is `PreToolUse`. Nothing verifies after the fact that a worktree is actually clean
or a PR really opened before the loop reports "done." Completion is trusted to prose, not checked
in code.

**✅ how:** `loop-done-check.mjs` (Stop hook) refuses to stop while a worktree is dirty or a `fix/`|`feat/` branch has unpushed commits.

---

## 🧭 The one-line roadmap
Add a `loop-budget.mjs` hook (token/dollar ceiling), a structured iteration log, checkpoint state
per iteration, and promote the concurrency cap from prose into a hook. Four changes turn a
well-designed framework into one that holds under the standard it sets.

---

## The whole thing, on one hand
*If you remember nothing else.*

- Scope unknown → discovery loop. Scope known → simple iteration.
- Items independent → parallel fan-out. Items ordered / shared-state → sequential.
- Quality must be met → feedback loop with a real exit condition, never an open-ended one.
- Every `while` gets a `max_iterations` guard. No exceptions — a hook is watching.
- Every fan-out gets a concurrency cap. Every irreversible action gets a human gate.
- Put judgment in skills, safety in hooks. When they disagree, the hook wins.

Loops give agents autonomy over open-ended work. Worktrees give parallel agents safe isolation.
Human gates keep you in control of what matters. Put them together and "I have a repo I know
nothing about" becomes shipped, tested, reviewed code — with a full audit trail and no chaos.
That's the job.
