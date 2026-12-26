# Skill: resume-workitem

## Trigger
`/resume-workitem [id]` or `resume work on ADO-{id}` or `pick up where I left off`

## Purpose
Reconstruct full session context from the `workitems/{id}/` folder and the git branch, so work can continue without re-reading the entire codebase from scratch.

## Workflow

### Step 1 — Locate Work Item Folder
Check `workitems/{id}/` exists. If not, suggest running `/start-workitem {id}` first.

### Step 2 — Read All Work Item Documents
Read in this order:
1. `workitems/{id}/README.md` — work item summary, ACs, type
2. `workitems/{id}/plan.md` — approved plan, identify completed vs remaining steps
3. `workitems/{id}/progress.md` — last session notes, where we stopped
4. `workitems/{id}/files-changed.md` — what has already been modified
5. `workitems/{id}/gap-analysis.md` — known issues with the ACs
6. `workitems/{id}/impact-analysis.md` — blast radius, at-risk files
7. `workitems/{id}/test-results.md` — last test run state

### Step 3 — Check Git State
```bash
git status
git log --oneline -5
git branch --show-current
```
Verify we are on the correct branch: `feature/ADO-{id}-*` or `fix/ADO-{id}-*`.
If not on the right branch, offer to checkout: `git checkout feature/ADO-{id}-*`

### Step 4 — Run Tests
Run the test suite to confirm current state (passing / failing / how many).
Identify any regressions introduced since the last session.

### Step 5 — Synthesise Context Summary
Present a structured summary:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESUMING: ADO-{id} — {Title}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Type:     {Story | Bug}
Branch:   {branch-name}
Sprint:   {sprint}

Plan Progress:
  ✅ Completed: {n} of {total} steps
  ⏳ Next:      {next step description}
  ❌ Remaining: {n} steps

Tests:
  {passing} passing / {failing} failing / {skipped} skipped

Files Changed: {n} files
  (see workitems/{id}/files-changed.md for full list)

ACs Status:
  ✅ {AC 1 — satisfied}
  ⏳ {AC 2 — in progress}
  ○  {AC 3 — not started}

Ready to continue. Proceeding with: {next step}.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 6 — Continue Execution
Resume from the next incomplete step in `workitems/{id}/plan.md`.
Follow the TDD loop from `/start-workitem` Phase 8.
