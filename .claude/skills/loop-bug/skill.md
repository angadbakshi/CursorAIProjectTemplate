---
name: loop-bug
description: Simple iteration loop over discovered bugs. Enrich each with repro steps and file a GitHub issue. Triggers on "file the bugs", "create bug issues", "triage the bugs".
---

# Bug Loop

## Purpose
Turn the bugs in `.ai/kanban.md` Backlog into well-formed GitHub issues. This is a simple
iteration loop — the list is known before the loop starts. **No code changes** here; fixing
is a separate implementation loop (`/loop-worktree`).

## The loop
For each bug in the Backlog:
1. **Idempotency check** — does an issue with this title already exist? (`gh issue list`).
   If yes, skip. Re-running must never create duplicates.
2. **Enrich** — read the relevant file around the cited line and write:
   title, steps to reproduce, expected vs actual, suggested fix, affected components.
3. **Create the issue** with `gh issue create`, labels `bug` and `severity:<level>`.
4. Log `Created #<n>: <title>`.

## Guardrails
- Iterate only over items explicitly marked `BUG` in the Backlog.
- Skip-on-duplicate is mandatory — check before every create.
- If `gh` isn't authenticated, stop and tell the human; don't guess.

## Output
Summary of created vs skipped issue numbers. Leave Backlog lines in place (a human moves
selected ones to **Selected**).
