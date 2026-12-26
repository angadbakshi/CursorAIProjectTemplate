# Skill: close-workitem

## Trigger
`/close-workitem [id]` or `close out ADO-{id}` or `ready to PR ADO-{id}`

## Purpose
Verify all Acceptance Criteria are met, create the Pull Request, update the ADO work item state, and finalise the `workitems/{id}/` folder.

## Pre-conditions
- All tests passing
- Branch: `feature/ADO-{id}-*` or `fix/ADO-{id}-*`
- `workitems/{id}/` folder exists

## Workflow

### Step 1 — AC Verification
Read `workitems/{id}/README.md` for the Acceptance Criteria.
For each AC, determine:
- ✅ Satisfied — which test(s) or code change proves it?
- ❌ Not satisfied — what is missing?
- ⚠️ Partial — what remains?

If any AC is not satisfied: **STOP**. Report gaps. Do not proceed to PR.

### Step 2 — Final Test Run
Run the full test suite. Report:
- Total: {n} | Passing: {n} | Failing: {n} | Coverage: {n}%
- If coverage dropped below threshold: **STOP** and fix.

### Step 3 — Security Review
Invoke `/security-review` skill on all files in `workitems/{id}/files-changed.md`.
Block PR creation if any High/Critical findings are unresolved.

### Step 4 — Self-Code-Review
Check each changed file against `@.cursor/rules/coding-standards/RULE.md`:
- No `console.log` or debug statements
- No TODO without a ticket number
- No hardcoded secrets or environment-specific values
- Error handling present
- No commented-out code blocks

### Step 5 — Create Pull Request
Use the GitHub/ADO MCP to create a PR with:

**Title:** `feat(ADO-{id}): {work item title}` (or `fix(ADO-{id}): ...`)

**Body template:**
```markdown
## Summary
{1-2 sentence description of what was implemented}

## Work Item
Closes ADO #{id}
[Link to work item]

## Acceptance Criteria
- [x] AC 1 — {how it's satisfied}
- [x] AC 2 — {how it's satisfied}

## Changes
{List of files changed with brief reason}

## Testing
- Unit tests: {n} new / {n} total
- Coverage: {n}%
- Test types: Unit | Integration | E2E

## Security Review
- [ ] OWASP checklist completed — no critical findings

## Checklist
- [ ] Tests passing
- [ ] Coverage meets threshold
- [ ] No console.log or debug code
- [ ] No hardcoded secrets
- [ ] Documentation updated
```

### Step 6 — Update ADO Work Item
Update the work item:
- State: "In Review"
- Add comment: "PR created: {PR URL}"
- Link PR to work item

### Step 7 — Finalise Work Item Folder
Update `workitems/{id}/progress.md`:
- Add final entry: "PR created: {PR URL} — {timestamp}"
- Mark all completed ACs
Append test run to `workitems/{id}/test-results.md`.

### Step 8 — Summary Report
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CLOSED: ADO-{id} — {Title}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACs:       {n}/{n} satisfied ✅
Tests:     {passing} passing, {coverage}% coverage
PR:        {PR URL}
ADO State: In Review

Next: Wait for review. Use /resume-workitem {id} if changes requested.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```
