# Skill: generate-ac

## Trigger
`/generate-ac [description]` or `write ACs for: {feature description}` or `generate acceptance criteria for {feature}`

## Purpose
Generate structured Gherkin Acceptance Criteria for a feature description. Designed for Product Managers and Business Analysts. Detects conflicts with existing ACs and flags ambiguity.

## Workflow

### Step 1 — Understand the Feature
Parse the description to identify:
- **Actor(s):** Who is performing the action?
- **Goal:** What are they trying to achieve?
- **Context:** What state must exist before the action?
- **System boundaries:** What systems are involved?
- **Business rules:** Any explicit constraints mentioned?

Ask clarifying questions if the description is ambiguous (max 3 questions before proceeding with assumptions).

### Step 2 — Conflict Detection
Check existing ACs (from related ADO items or the current work item) for:
- Contradictions (AC A says X, new AC would say not-X)
- Duplicates (same scenario already covered)
- Scope overlap (two ACs testing the same behaviour differently)

Report conflicts before generating new ACs.

### Step 3 — Generate Acceptance Criteria

Generate ACs in Gherkin format (Given/When/Then):

**Format:**
```gherkin
GIVEN [initial context — system state before the action]
WHEN [the actor performs an action]
THEN [the observable outcome]
AND [additional outcome if needed]
```

**Coverage Requirements (generate all that apply):**
1. Happy path — primary success scenario
2. Alternative path — secondary success scenario (if any)
3. Error path — invalid input
4. Auth path — unauthenticated / unauthorised access
5. Edge cases — boundary values, empty states, maximum limits
6. Performance AC — if performance is relevant (e.g., "within 2 seconds")

### Step 4 — Validate ACs

For each generated AC, verify:
- **Testable:** Can a developer write an automated test for this?
- **Unambiguous:** Is there exactly one interpretation?
- **Independent:** Can this AC be tested without other ACs?
- **Estimable:** Can a developer estimate the work?

### Step 5 — Output

```markdown
# Acceptance Criteria — {Feature Name}
Generated: {date}
Status: Draft — review required by Product Owner

## Summary
{1-2 sentence description of what is being accepted}

## Acceptance Criteria

### AC-1: {Scenario Name — Happy Path}
```
GIVEN {context}
WHEN {action}
THEN {outcome}
```
**Notes:** {any clarifying notes}
**Test Type:** Unit | Integration | E2E

### AC-2: {Scenario Name}
...

## Edge Cases (Recommended ACs)
{ACs that are recommended but not required for MVP}

## Conflicts Detected
{List of conflicts with existing ACs, or "None"}

## Assumptions Made
{List of assumptions made where description was ambiguous}

## Questions for Product Owner
{List of questions that need human decision before finalising}
```
