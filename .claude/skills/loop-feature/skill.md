---
name: loop-feature
description: Nested iteration loop over discovered enhancements. Group into epics, then file a GitHub issue per feature. Triggers on "file the features", "create feature issues", "triage enhancements".
---

# Feature Loop

## Purpose
Turn the `FEAT` items in `.ai/kanban.md` Backlog into GitHub issues, grouped into epics.
Runs the same shape as `/loop-bug` but with an outer grouping loop. **No code changes.**

## The loop (nested)
1. **Group into epics** — cluster related features into coherent themes
   (e.g. "Auth & Security", "Reporting", "Performance"). This is the outer loop.
2. For each epic:
   - Ensure an `epic:<name>` label exists (`gh label create`, ignore "already exists").
   - **Inner loop** — for each feature in the epic:
     - Idempotency check (skip if an issue with the title exists).
     - Enrich: title, user story, acceptance criteria, rough effort (S/M/L).
     - `gh issue create` with labels `enhancement`, `epic:<name>`, `effort:<size>`.

## Guardrails
- Iterate only over `FEAT` items.
- Skip-on-duplicate before every create.
- Keep epics small and coherent — don't force one giant epic.

## Output
Summary: epics created and issue numbers per epic. Can run in parallel with `/loop-bug`
(no shared state — different labels, different items).
