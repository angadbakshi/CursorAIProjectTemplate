# AI Testing Guide

## Testing Workflow with Cursor AI

## Philosophy
Testing is not just verification—it's documentation, safety net, and design feedback. Use AI to accelerate testing without compromising quality.

## Test-Driven Development (TDD) with AI

### 1. Write Failing Test First
**Prompt:**
```
@testing.mdc @[feature-file]
I want to implement [feature]. Help me write a failing test that describes the expected behavior:
- Feature: [description]
- Input: [what goes in]
- Expected output: [what should come out]
- Edge cases: [any special scenarios]
```

### 2. Implement Until Test Passes
**Prompt:**
```
@[test-file] @[implementation-file]
The test is failing with: [error message]
Implement the minimum code needed to make this test pass, following @coding-standards.mdc
```

### 3. Refactor with Confidence
**Prompt:**
```
@[implementation-file] @[test-file]
Refactor this code for better [readability/performance/maintainability] while keeping all tests passing.
```

## Test Loop Strategy

### Enable Full Agent Autonomy
For rapid iteration, enable autonomous test execution:

**Prompt:**
```
I want you to autonomously run tests and self-correct. For each implementation:
1. Run tests: npm test [file]
2. If tests fail, analyze the failure
3. Fix the code
4. Re-run tests
5. Repeat until all tests pass
6. Report summary of fixes made
```

### Autonomous Test Coverage
**Prompt:**
```
Autonomously improve test coverage for @[file] to 80%+:
1. Run coverage: npm test -- --coverage [file]
2. Identify uncovered lines/branches
3. Write tests for uncovered code
4. Verify coverage increased
5. Repeat until target met
Report coverage before/after and what was added.
```

## Test Generation Strategies

### Unit Tests from Implementation
**Prompt:**
```
@testing.mdc @[implementation-file]
Generate comprehensive unit tests covering:
- Happy path (main use case)
- Edge cases (boundary values, empty inputs, nulls)
- Error conditions (invalid inputs, exceptions)
- State changes (if stateful)
Use test data factories for complex objects.
```

### Integration Tests
**Prompt:**
```
@testing.mdc @systemPatterns.md
Create integration tests for [feature/module]:
- Test multiple components working together
- Use real dependencies where practical
- Mock only external services
- Verify end-to-end data flow
```

### Test Data Builders
**Prompt:**
```
Create test data factories for:
- [Entity 1]: [fields]
- [Entity 2]: [fields]
Include:
- Default values for all fields
- Builder pattern for customization
- Related entities pre-configured
```

## Common Testing Patterns

### Testing Async Code
**Prompt:**
```
@testing.mdc
Test this async function: @[function]
Ensure:
- Proper async/await usage
- Promise resolution/rejection handled
- Timeouts considered
- Loading states tested
```

### Testing Components (React/Vue/etc)
**Prompt:**
```
@testing.mdc
Create component tests for @[component]:
- Render with various props
- User interactions (clicks, inputs)
- State changes
- Conditional rendering
- Accessibility
Use testing-library best practices.
```

### Testing API Endpoints
**Prompt:**
```
@testing.mdc
Create API tests for [endpoint]:
- Valid requests → expected response
- Invalid requests → proper error codes
- Authentication/authorization
- Rate limiting
- Input validation
```

### Mocking External Dependencies
**Prompt:**
```
@testing.mdc
Mock these external dependencies for testing:
- [Service 1]: [what it does]
- [Service 2]: [what it does]
Include:
- Success scenarios
- Failure scenarios
- Edge cases
```

## Test Debugging

### When Tests Fail
**Prompt:**
```
This test is failing: @[test-file]
Error: [paste error message]
Debug: 
1. Explain what the test expects
2. Explain what's actually happening
3. Identify the root cause
4. Suggest fix with explanation
```

### Flaky Tests
**Prompt:**
```
This test is flaky (sometimes passes, sometimes fails): @[test-file]
Help me:
1. Identify likely causes (timing, state, randomness)
2. Add debugging to isolate the issue
3. Fix the flakiness
4. Make the test more robust
```

### Performance Issues
**Prompt:**
```
This test suite is too slow: @[test-file]
Current time: [X seconds]
Target time: [Y seconds]
Optimize:
1. Identify bottlenecks
2. Suggest faster alternatives
3. Consider appropriate mocking
4. Reduce unnecessary setup
```

## Coverage Analysis

### Check Coverage
**Run command:**
```bash
npm test -- --coverage
```

### Improve Coverage
**Prompt:**
```
Coverage report shows: [paste relevant sections]
For lines/branches not covered:
1. Determine if they need testing
2. Write tests if needed
3. Ignore if trivial (with comment)
4. Refactor if untestable code
```

### Critical Path Coverage
**Prompt:**
```
@systemPatterns.md @productContext.md
Identify critical paths in the application that must have 100% test coverage.
For each critical path:
1. Verify tests exist
2. Check coverage is 100%
3. Add missing tests
4. Document why it's critical
```

## Advanced Testing

### Property-Based Testing
**Prompt:**
```
Create property-based tests for @[function]:
- Generate random valid inputs
- Verify invariants hold
- Check edge cases automatically
- Use [fast-check/hypothesis/etc]
```

### Snapshot Testing
**Prompt:**
```
Add snapshot tests for @[component]:
- Capture output for various states
- Verify no unintended changes
- Update snapshots when intentional
- Review diffs carefully
```

### Visual Regression Testing
**Prompt:**
```
Set up visual regression tests for:
- [Component 1]
- [Component 2]
Include:
- Different viewport sizes
- Different states/variants
- Before/after comparison
```

## Test Maintenance

### Update Tests After Refactoring
**Prompt:**
```
I refactored @[file]. Update corresponding tests:
1. Verify tests still pass
2. Update test names if behavior changed
3. Add tests for new functionality
4. Remove obsolete tests
5. Improve test clarity if needed
```

### Remove Redundant Tests
**Prompt:**
```
Review tests in @[test-file]:
1. Identify redundant/duplicate tests
2. Identify tests of trivial functionality
3. Suggest which tests to keep/remove
4. Consolidate where appropriate
```

## CI/CD Integration

### Pre-Commit Hook Setup
**Prompt:**
```
Set up pre-commit hooks to:
1. Run tests for changed files
2. Run linter
3. Check types
4. Block commit if failures
Show me the configuration.
```

### CI Pipeline Tests
**Prompt:**
```
Create CI pipeline test configuration:
- Run full test suite
- Generate coverage report
- Run E2E tests
- Block PR if coverage drops
- For: [GitHub Actions/GitLab CI/CircleCI]
```

## Test Documentation

### Document Test Strategy
**Prompt:**
```
Based on our codebase review:
1. Document current test approach
2. Identify gaps in coverage
3. Recommend test strategy going forward
4. Estimate effort to reach target coverage
Update @testing-guide.md with findings.
```

### Test Case Documentation
**Prompt:**
```
For these complex tests: @[test-file]
Add documentation comments explaining:
- What is being tested
- Why this test is important
- What edge cases are covered
- How to debug failures
```

## Troubleshooting Common Issues

### Import/Module Issues
```
ERROR: Cannot find module '@/utils/helper'

Solution checklist:
- Verify file exists at correct path
- Check tsconfig/jest config for path aliases
- Verify correct file extension
- Check for circular dependencies
```

### Async Timing Issues
```
ERROR: Timeout waiting for element

Solutions:
- Increase timeout for slow operations
- Use waitFor instead of fixed delays
- Check if event is actually triggered
- Verify async operations complete
```

### Mock Not Working
```
ERROR: Mock is not being called

Solutions:
- Verify mock is set up before import
- Check if correct function is mocked
- Ensure mock path matches import path
- Clear mocks between tests
```

## Best Practices Checklist

- [ ] Tests have descriptive names
- [ ] One assertion per test (when possible)
- [ ] Tests are independent (no shared state)
- [ ] Mocks are appropriate (not over-mocking)
- [ ] Edge cases are covered
- [ ] Error conditions are tested
- [ ] Tests run fast (optimize slow tests)
- [ ] Tests are maintainable
- [ ] Coverage meets requirements
- [ ] Critical paths have 100% coverage

---

*Testing gives you confidence to move fast. Use AI to move even faster while maintaining quality.*
