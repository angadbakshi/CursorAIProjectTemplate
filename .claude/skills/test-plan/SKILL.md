# Skill: test-plan

## Trigger
`/test-plan [id]` or `generate test plan for ADO-{id}` or `QA plan for ADO-{id}`

## Purpose
Generate a structured QA test plan from an ADO Story's Acceptance Criteria. Useful for QA sign-off and for guiding manual exploratory testing alongside automated tests.

## Workflow

### Step 1 — Fetch Work Item
Read the work item (ADO MCP or `workitems/{id}/README.md`):
- Title, Description, Acceptance Criteria
- Impact Analysis (from `workitems/{id}/impact-analysis.md`)
- Feature type and user personas affected

### Step 2 — Map ACs to Test Cases
For each AC, generate test cases at three levels:

**Happy Path Tests (must pass for sign-off):**
- Standard input → expected output
- Main user workflow
- Integration with adjacent features

**Negative Path Tests (must pass for sign-off):**
- Invalid input → correct error response
- Missing required fields → validation error
- Unauthorised access → 401/403

**Edge Cases (recommended):**
- Boundary values (min, max, empty, null)
- Concurrent actions
- Retry/idempotency

### Step 3 — Determine Test Types

For each test case:
| Type | When to Use |
|------|------------|
| Unit Test | Pure logic, no I/O |
| Integration Test | DB, queue, or API call involved |
| API Test | HTTP endpoint behaviour |
| E2E Test | Full user journey through UI |
| Manual/Exploratory | Visual, UX, or hard-to-automate flows |

### Step 4 — Output Test Plan

```markdown
# Test Plan — ADO-{id}: {Title}
Generated: {date}
Sprint: {sprint}
Author: Claude Code

## Scope
{Brief description of what is being tested}

## Test Environment
- Environment: [staging / dev]
- Browser(s): [if applicable]
- Test Data: [what data is needed, and how to set it up]

## Automated Tests

### Unit Tests
| ID | Test Name | Description | Status |
|----|-----------|-------------|--------|
| UT-001 | {name} | {description} | ○ Not Run |

### Integration Tests
| ID | Test Name | Description | Status |
|----|-----------|-------------|--------|
| IT-001 | {name} | {description} | ○ Not Run |

### API Tests
| ID | Endpoint | Scenario | Expected Response | Status |
|----|---------|----------|------------------|--------|
| AT-001 | POST /api/v1/users | Valid registration | 201 + user object | ○ Not Run |
| AT-002 | POST /api/v1/users | Missing email | 422 + field error | ○ Not Run |

## Manual / Exploratory Tests
| ID | Scenario | Steps | Expected Result | Tester | Status |
|----|---------|-------|----------------|--------|--------|
| MT-001 | {scenario} | 1. {step} 2. {step} | {expected} | — | ○ Not Run |

## Acceptance Criteria Coverage
| AC | Test IDs that cover it |
|----|----------------------|
| AC 1 — {text} | UT-001, AT-001 |
| AC 2 — {text} | IT-001, MT-001 |

## Definition of Done (QA)
- [ ] All automated tests passing
- [ ] All manual test cases executed
- [ ] No critical or high-severity defects open
- [ ] Test coverage meets threshold ({n}%)
- [ ] Sign-off from QA engineer

## Out of Scope
- [What is explicitly NOT being tested in this story]
```
