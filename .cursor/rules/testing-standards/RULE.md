---
description: Testing standards — structure, mocking, coverage requirements, TDD approach
alwaysApply: false
globs: ["**/__tests__/**", "**/*.test.*", "**/*.spec.*", "**/*Tests*", "**/*Test.cs"]
---

# Testing Standards

## Philosophy
- Tests are documentation — they describe expected behaviour
- Write tests BEFORE fixing bugs (TDD); test the bug first, then fix it
- Test behaviour, not implementation — tests should survive refactoring
- One assertion per test (when possible); use descriptive names

## Test Naming
```
describe('[Component/Class/Function]', () => {
  describe('[method or scenario]', () => {
    it('should [expected behaviour] when [condition]', () => { ... });
  });
});
```
C#: `[MethodName]_[Condition]_[ExpectedResult]`

## Arrange-Act-Assert
Every test follows AAA:
```typescript
it('should return discounted total', () => {
  // Arrange
  const items = [{ price: 100 }, { price: 200 }];
  // Act
  const total = calculateTotal(items, 0.1);
  // Assert
  expect(total).toBe(270);
});
```

## Test Pyramid
- **Unit (70%)** — isolated, mocked deps, < 100ms each
- **Integration (20%)** — real deps (DB, APIs), test contracts
- **E2E (10%)** — full user flows, real browser/environment

## What to Test (Always)
- ✅ Business logic and calculations
- ✅ Edge cases: empty inputs, null/undefined, boundary values
- ✅ Error conditions and exception paths
- ✅ Auth/authorization checks (100% coverage required)
- ✅ State transitions and side effects

## What NOT to Test
- ❌ Third-party library internals
- ❌ Trivial getters/setters with no logic
- ❌ Framework-generated boilerplate
- ❌ Configuration files

## Mocking Strategy
- Mock at the boundary (repositories, HTTP clients, file system, time)
- Use factories for complex test objects — never copy-paste test data
- Reset mocks between tests (`beforeEach` / `afterEach`)
- Prefer `vi.spyOn` / `jest.spyOn` for partial mocks over full module mocks

## Coverage Requirements
| Code Type | Minimum |
|-----------|---------|
| General code | 80% (statements, branches, functions) |
| Authentication/Authorization | 100% |
| Payment/Financial logic | 100% |
| Data validation | 100% |

## CI Gate
- All tests must pass before merge — no exceptions
- Coverage drop > 2% blocks the PR
- Flaky tests must be fixed or skipped with a ticket number comment
