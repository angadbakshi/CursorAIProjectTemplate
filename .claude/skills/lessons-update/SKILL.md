# Skill: lessons-update

## Trigger
Auto-invoked after any bug fix, unexpected error resolution, or failed approach.
Manual: `/lessons-update` or `add this to lessons learned`

## Purpose
Capture errors, surprising discoveries, and non-obvious solutions into `tasks/lessons.md` as permanent institutional knowledge. Prevents the same mistake from being made twice — by humans or AI.

## Auto-Invocation Criteria
This skill should be invoked automatically when:
- A bug fix required more than 2 attempts
- A test was failing for a non-obvious reason
- A library/framework behaved unexpectedly
- An approach was tried and abandoned (with a reason)
- A security issue was found during review
- A performance issue was discovered

## Workflow

### Step 1 — Extract the Lesson
From the session context, identify:
- **What was the problem?** (specific, not generic)
- **What did NOT work?** (approaches tried and abandoned)
- **What DID work?** (the solution)
- **Why did it happen?** (root cause)
- **How can it be prevented?** (specific prevention action)

### Step 2 — Check for Duplicates
Read `tasks/lessons.md` and check if a similar lesson already exists.
- If yes: update the existing entry with additional context
- If no: create a new entry

### Step 3 — Write the Entry

Append to `tasks/lessons.md`:

```markdown
### {Date} — {Concise Title (10 words max)}
**Context:** {What was being worked on when this happened}
**Problem:** {Specific description of what went wrong or was surprising}
**Failed Approaches:** {What was tried and why it didn't work — helps avoid re-trying}
**Solution:** {The specific fix or approach that worked}
**Root Cause:** {Why did this happen?}
**Prevention:** {Specific, actionable steps to prevent recurrence}
  - {e.g., "Add to PR checklist: verify X before merging"}
  - {e.g., "Update .cursor/rules to include: never do Y"}
**Tags:** #{tag1} #{tag2} #{tag3}
```

### Step 4 — Rule Update (if applicable)
If the lesson reveals a gap in the existing rules:
- Suggest an update to the relevant `.cursor/rules/*/RULE.md`
- Suggest an update to `CLAUDE.md` if it's an always-on rule
- Present the suggested change for user approval — never update rules autonomously

### Step 5 — Confirm
Report: "Lesson added to tasks/lessons.md: {title}"

## Quality Guidelines
- Be specific: "Never use `Promise.all` with database transactions" not "be careful with async"
- Include the error message or symptom that surfaces the problem
- Include the file/pattern where this commonly occurs
- Keep entries under 150 words
