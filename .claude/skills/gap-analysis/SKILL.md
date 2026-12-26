# Skill: gap-analysis

## Trigger
`/gap-analysis [id]` or `check story readiness for ADO-{id}` or `is ADO-{id} ready to develop?`

## Purpose
Analyse a work item and/or design document for gaps before development begins. Identify missing ACs, ambiguous requirements, missing edge cases, and dependency risks. Prevent mid-sprint clarification loops.

## Workflow

### Step 1 — Fetch Work Item
Read from ADO (or from `workitems/{id}/README.md` if already fetched):
- Title, Description, Acceptance Criteria, Story Points
- Links: parent Epic, child Tasks, related work items
- Attachments: design docs, wireframes, API specs

### Step 2 — AC Quality Checks
For each Acceptance Criterion:

**Testability check:** Is this AC measurable and automatable?
- ✅ "The API returns HTTP 422 with field-level errors when email is missing" — testable
- ❌ "The system should behave correctly" — NOT testable

**Completeness check:**
- Is the happy path covered?
- Are error/unhappy paths covered?
- Are boundary conditions covered (empty, null, max-length, negative numbers)?
- Are concurrent/race conditions considered (where relevant)?

**Ambiguity check:**
- Are there undefined terms? (e.g., "recent" — how recent?)
- Are there implicit assumptions not stated?
- Are there missing acceptance criteria for non-functional requirements (performance, security)?

### Step 3 — Dependency Analysis
- Are there ADO dependencies on other teams/services that are not yet resolved?
- Are there API contracts that need to be agreed before development?
- Are there database migrations required that need DBA approval?
- Are there third-party services involved with unknown rate limits or SLAs?

### Step 4 — Design Document Review (if attached)
If a design doc exists, check:
- Does it match the ACs? Are there conflicts?
- Are all edge cases in the design covered by ACs?
- Is the technical approach compatible with `@docs/ai/architecture.md`?

### Step 5 — Output Report

Write to `workitems/{id}/gap-analysis.md`:

```markdown
# Gap Analysis — ADO-{id}: {Title}
Analyst: Claude Code
Date: {date}

## Verdict: {READY | NEEDS CLARIFICATION | BLOCKED}

## AC Coverage: {n}/{n} testable

## Gaps Found

### Missing ACs
- [ ] {gap description} — Suggested AC: "{proposed AC text}"

### Ambiguous ACs
- [ ] AC {n}: "{original text}" — Ambiguity: {explanation}

### Missing Edge Cases
- [ ] {edge case description} — Suggested AC: "{proposed AC text}"

### Dependency Risks
- [ ] {dependency description} — Risk: {High|Medium|Low} — Action: {what to do}

## Recommended Actions
1. {Action 1 — owner}
2. {Action 2 — owner}

## Sign-off Required From
- [ ] Product Owner — review gaps and add missing ACs
- [ ] Tech Lead — review dependency risks
```

### Step 6 — Verdict
- **READY:** No gaps found. Safe to proceed to `/start-workitem`.
- **NEEDS CLARIFICATION:** Gaps found but not blocking. Can start with caveats.
- **BLOCKED:** Critical gaps or blocked dependencies. Do NOT start development.
