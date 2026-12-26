# Work Items Directory

This directory contains per-work-item planning and progress folders.

## Structure

One folder per ADO work item, created automatically by `/start-workitem`:

```
workitems/
  ADO-1234/
    README.md              ← Work item summary (title, type, ACs, sprint)
    gap-analysis.md        ← AC quality analysis — is it ready to develop?
    impact-analysis.md     ← Blast radius — what files are affected?
    plan.md                ← Step-by-step implementation plan (approved by user)
    progress.md            ← Running log of session notes and decisions
    files-changed.md       ← List of all files modified during this work item
    test-results.md        ← Test run history (auto-updated by update-progress.sh)
    replication-report.md  ← (Bugs only) Steps taken to replicate the bug
```

## Usage

### Start a new work item
```
/start-workitem ADO-1234
```
Claude Code fetches the work item, creates this folder, runs gap and impact analysis,
creates an implementation plan, and starts the TDD loop.

### Resume work the next day
```
/resume-workitem ADO-1234
```
Claude Code reads all documents in `ADO-1234/` and picks up from the last incomplete step.

### Close out and create PR
```
/close-workitem ADO-1234
```
Claude Code verifies all ACs, runs security review, creates the PR, and updates ADO.

## Lifecycle

```
/start-workitem → folder created → implementation → /close-workitem → PR merged
```

After the PR is merged and the work item is Done, the folder is kept as a record
for 90 days, then archived or deleted.

## Gitignore Note

The `workitems/` folder IS committed — it contains planning and progress docs that
should be shared with the team. The `.gitkeep` file ensures the directory is tracked
even when empty.

Do NOT commit secrets or credentials to work item folders.
