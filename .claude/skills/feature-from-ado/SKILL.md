# Skill: feature-from-ado

## Trigger
`/feature-from-ado [id]` or `scaffold feature from ADO-{id}`

## Purpose
Fetch Acceptance Criteria from an ADO work item and generate a complete TDD scaffold — failing tests that describe each AC, plus the skeleton files the implementation will go in.

## Workflow

### Step 1 — Fetch Work Item
Use ADO MCP to fetch:
- Title, Description, Acceptance Criteria (full text)
- Work Item Type, Priority, Sprint, Tags

### Step 2 — Parse Acceptance Criteria
Extract each AC from the Gherkin or prose format.
For each AC, identify:
- The subject (what entity/system is being described)
- The condition (Given/When/context)
- The expected outcome (Then/expected behaviour)
- Edge cases mentioned in the description

### Step 3 — Map ACs to Code Structure
Analyse the existing codebase to determine:
- Which files/modules will implement this feature
- Which existing tests to extend
- Which new test files to create
- Which new source files to create

### Step 4 — Generate Failing Tests
For each AC, generate a failing test that:
- Uses the naming convention: `should_{expected}_{when condition}`
- Has a descriptive `describe` block per subject
- Is marked with `// TODO: implement` comment in the test body
- Follows the Arrange-Act-Assert pattern
- Uses existing test utilities and factories (don't reinvent them)

Example output:
```typescript
describe('UserRegistration', () => {
  describe('email verification', () => {
    it('should send verification email when user registers with valid email', async () => {
      // Arrange
      const dto = UserRegistrationDtoFactory.valid();
      // Act
      // TODO: implement
      // Assert
      // TODO: implement
    });

    it('should reject registration when email domain is blacklisted', async () => {
      // TODO: implement
    });
  });
});
```

### Step 5 — Generate Source File Skeletons
For each new file identified:
- Create the file with the class/function signature
- Add method stubs that throw `NotImplementedError`
- Add JSDoc/XMLDoc referencing the AC being implemented
- Do NOT implement yet — tests come first

### Step 6 — Run Tests to Confirm They Fail
Run the test suite. Confirm all new tests are failing (not erroring — failing means the assertion fails, not that the file doesn't compile).

### Step 7 — Summary
Report:
- {n} tests generated across {n} files
- {n} ACs covered
- Files created: [list]
- Ready for TDD implementation — run `/start-workitem {id}` Phase 8 to proceed
