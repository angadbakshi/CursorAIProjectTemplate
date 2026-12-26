# Skill: impact-analysis

## Trigger
`/impact-analysis [id or description]` or `what does changing X affect?` or `blast radius of ADO-{id}`

## Purpose
Determine all files, modules, tests, and systems affected by a proposed change before any code is written. Prevents unexpected regressions and surfaces integration risks early.

## Workflow

### Step 1 — Define the Change
From the work item (or user description), identify:
- What entities/models are changing?
- What API endpoints are changing?
- What database schema is changing?
- What shared utilities or services are changing?
- What configuration is changing?

### Step 2 — Invoke Codebase Explorer Subagent
Invoke the `codebase-explorer` subagent with the change description.
The subagent will return:
- All files that import/reference the changed symbols
- All test files that test the changed code
- All API contracts (routes/controllers) affected
- All database queries affected

### Step 3 — Categorise Impact

**Direct Impact** (files that directly change):
- Files you will edit to implement the feature
- Test files for those files

**Indirect Impact** (files affected by the change):
- Files that import the changed files
- Files that depend on the changed API contract
- Files that depend on the changed DB schema

**Test Impact** (tests that need updating or running):
- Unit tests for changed modules
- Integration tests for changed endpoints
- E2E tests for changed user workflows

**Integration Points at Risk:**
- External services that call our APIs (consumers)
- Our code that calls external services (producers)
- Shared libraries or packages (if this is a library change)

### Step 4 — Risk Assessment

For each area of impact, assign risk:
| Risk | Criteria |
|------|---------|
| 🔴 High | Auth/payment paths, shared utilities used everywhere, DB schema breaking change |
| 🟡 Medium | Service-level changes, API contract changes with known consumers |
| 🟢 Low | Isolated feature files, new files, test-only changes |

### Step 5 — Output Report

Write to `workitems/{id}/impact-analysis.md` (or print if no work item folder):

```markdown
# Impact Analysis — {Change Description}
Analyst: Claude Code (codebase-explorer subagent)
Date: {date}
Work Item: ADO-{id}

## Summary
{1-2 sentences: what's changing and the overall risk level}

## Direct Impact ({n} files)
- `{file path}` — {reason}

## Indirect Impact ({n} files)
- `{file path}` — {how it's affected}

## Test Impact
### Must Run
- `{test file}` — {reason}

### Should Update
- `{test file}` — {what needs updating}

## Integration Risks
- 🔴 {High risk item} — {mitigation}
- 🟡 {Medium risk item} — {mitigation}

## Recommended Test Strategy
1. {Test type}: {what to test}
2. {Test type}: {what to test}

## Go / No-Go
{GO — proceed with plan} | {NO-GO — reason and what's needed}
```
