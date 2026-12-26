# Skill: start-workitem

## Trigger
`/start-workitem [id]` or `start work on ADO-{id}`

## Purpose
Begin a new story or bug work item. Creates the `workitems/{id}/` planning folder and runs a full agentic onboarding workflow before writing a single line of code.

## Workflow (9 Phases)

### Phase 1 — Fetch Work Item
- Use ADO MCP to fetch full details of work item `{id}`
- Read: Title, Description, Acceptance Criteria, Type (Story | Bug), Priority, Sprint
- If type is Bug: also read Steps to Reproduce and Expected vs Actual behaviour
- Store summary in `workitems/{id}/README.md`

### Phase 2 — Create Work Item Folder
```bash
mkdir -p workitems/{id}
```
Create these files:
- `README.md` — work item summary (title, type, ACs, sprint)
- `gap-analysis.md` — placeholder (Phase 3 fills this)
- `impact-analysis.md` — placeholder (Phase 4 fills this)
- `plan.md` — placeholder (Phase 5 fills this)
- `progress.md` — running log with `Last updated: {timestamp}`
- `files-changed.md` — list of files modified (updated as work proceeds)
- `test-results.md` — test run history (updated by `update-progress.sh` hook)
- If Bug: `replication-report.md` — steps taken to replicate

### Phase 3 — Gap Analysis
Invoke the `/gap-analysis` skill for this work item.
- Is the story well-defined? Are ACs testable and unambiguous?
- Are there missing edge cases in the ACs?
- Are there dependencies on other teams or services?
- Output → `workitems/{id}/gap-analysis.md`
- If critical gaps found: STOP and report. Ask user to clarify before proceeding.

### Phase 4 — Bug Replication (Bugs Only)
If work item type is Bug:
- Attempt to replicate using Steps to Reproduce
- Document: confirmed | not replicated | intermittent
- Add root cause hypothesis
- Output → `workitems/{id}/replication-report.md`
- If cannot replicate: STOP and report. Ask user for clarification.

### Phase 5 — Impact Analysis
Invoke the `codebase-explorer` subagent to find all files affected.
- Use `/impact-analysis` skill
- Find: files to modify, files to create, files whose tests must be updated
- Identify risk areas (auth paths, payment, shared utilities)
- Output → `workitems/{id}/impact-analysis.md`

### Phase 6 — Create Implementation Plan
Based on ACs + impact analysis, create a step-by-step plan:
- Order: failing tests first (TDD), then implementation, then integration tests
- Each step: file to change, what to change, AC it satisfies
- Identify the smallest deployable increment
- Output → `workitems/{id}/plan.md`
- **PAUSE here** — present plan to user for approval before proceeding

### Phase 7 — Branch Creation
```bash
git checkout -b feature/ADO-{id}-short-slug   # for stories
git checkout -b fix/ADO-{id}-short-slug        # for bugs
```
Update ADO work item state to "Active".

### Phase 8 — Execute Plan (TDD Loop)
For each step in the plan:
1. Write failing test(s) that describe the expected behaviour
2. Confirm test fails (run test suite, show failure)
3. Implement minimum code to make test(s) pass
4. Run full test suite — fix any regressions before proceeding
5. Update `workitems/{id}/files-changed.md`
6. Update `workitems/{id}/progress.md`

### Phase 9 — Handoff
- Run full test suite; report coverage
- Run `/security-review` skill
- Summarise what was built, which ACs are satisfied, what's left
- Suggest next action: `/close-workitem {id}` when all ACs done

## Output
```
workitems/{id}/
  README.md              ← work item summary
  gap-analysis.md        ← AC quality analysis
  impact-analysis.md     ← blast radius
  plan.md                ← step-by-step plan (approved)
  progress.md            ← running session log
  files-changed.md       ← list of all modified files
  test-results.md        ← test run history
  replication-report.md  ← (bugs only)
```

## Reference
- WIQL query syntax: `wiql-reference.md` (in this folder)
- Work item workflow states: `@.cursor/rules/workflow/RULE.md`
