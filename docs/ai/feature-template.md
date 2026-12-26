# New Feature Implementation Guide

## Overview
This guide provides a template workflow for implementing new features with AI assistance.

## Pre-Implementation Checklist
- [ ] Feature requirements documented in `productContext.md`
- [ ] Technical design reviewed in `systemPatterns.md`
- [ ] Dependencies identified
- [ ] Test strategy defined
- [ ] Performance implications considered

## Implementation Workflow

### 1. Planning Phase
**Prompt the AI to enter Plan Mode for features with 3+ steps:**

```
@activeContext.md Enter Plan Mode. I need to implement [feature name].
Requirements: [brief description]
Please create a detailed implementation plan.
```

**Expected Plan Output:**
- Step-by-step implementation sequence
- Files to create/modify
- Dependencies to install
- Test cases to cover
- Potential risks/challenges

### 2. Implementation Phase

#### Create Feature Branch
```bash
git checkout -b feature/[feature-name]
```

#### Implement Core Logic
**Prompt template:**
```
Following the plan, implement step X: [description]
Ensure:
- Follows coding standards in @coding-standards.mdc
- Includes error handling
- Maintains type safety
- Follows existing patterns in @systemPatterns.md
```

#### Add Tests
**Prompt template:**
```
@testing.mdc Create unit tests for [component/function]
Cover:
- Happy path scenarios
- Edge cases
- Error conditions
```

#### Update Documentation
**Prompt template:**
```
Update the following documentation:
1. Add feature details to @productContext.md
2. Update @activeContext.md with current status
3. Update @progress.md with completion
4. Add inline documentation/comments
```

### 3. Review Phase

#### Self-Review Checklist
- [ ] Code follows project style guide
- [ ] All tests passing
- [ ] Test coverage meets requirements (80%+)
- [ ] Security guidelines followed
- [ ] Performance acceptable
- [ ] Documentation updated
- [ ] No console.logs or debug code
- [ ] Error handling implemented

#### AI-Assisted Review
**Prompt:**
```
Perform an adversarial review of the implementation:
1. Check for potential bugs
2. Identify security concerns
3. Suggest performance improvements
4. Verify test coverage
5. Check for edge cases we missed
```

### 4. Integration Phase

#### Merge Preparation
```bash
# Update from main
git fetch origin
git rebase origin/main

# Run full test suite
npm test

# Run linter
npm run lint

# Check types
npm run type-check
```

#### Update Context Files
**Prompt:**
```
Update project state:
1. Move task from "In Progress" to "Completed" in @progress.md
2. Update @activeContext.md with next priorities
3. Add any lessons learned to @tasks/lessons.md
```

#### Create Pull Request
```markdown
## Feature: [Feature Name]

### Changes
- [Change 1]
- [Change 2]

### Testing
- [Test scenario 1]
- [Test scenario 2]

### Documentation
- Updated [file names]

### Screenshots/Demo
[If applicable]

Closes #[issue number]
```

### 5. Post-Deployment

#### Verify in Production
- [ ] Feature visible to users
- [ ] Monitoring shows no errors
- [ ] Performance metrics acceptable
- [ ] User feedback positive

#### Update Memory Bank
**Prompt:**
```
Feature [name] is now deployed. Please:
1. Update @techContext.md with any new patterns established
2. Add to @systemPatterns.md if new patterns emerged
3. Update @progress.md milestone status
```

## Common Scenarios

### Adding a New API Endpoint
```
@systemPatterns.md @coding-standards.mdc
Create a new API endpoint:
- Route: [path]
- Method: [GET/POST/etc]
- Purpose: [description]
- Input: [payload structure]
- Output: [response structure]
Include: validation, error handling, tests
```

### Creating a New Component
```
@systemPatterns.md @coding-standards.mdc
Create a new [React/Vue/etc] component:
- Name: [ComponentName]
- Purpose: [description]
- Props: [list with types]
- State: [if applicable]
Include: PropTypes/TypeScript types, tests, stories
```

### Fixing a Bug
```
@activeContext.md
Bug: [description]
Steps to reproduce: [list]
Expected behavior: [description]
Actual behavior: [description]

1. Create test case that reproduces the bug
2. Fix the bug
3. Verify test passes
4. Add to @tasks/lessons.md for future reference
```

## Tips for AI Collaboration

### Effective Prompts
- Reference relevant context files with @mentions
- Be specific about requirements
- Ask for explanations of complex logic
- Request multiple approaches for critical decisions

### Iterative Development
- Break large features into smaller tasks
- Implement and test incrementally
- Update progress frequently
- Keep context files current

### Quality Assurance
- Use "Adversarial Review" approach
- Ask AI to challenge assumptions
- Request edge cases you may have missed
- Have AI verify security implications

## Troubleshooting

### If Implementation Gets Stuck
1. Review the plan - is it still accurate?
2. Check dependencies - are they installed/configured?
3. Consult @systemPatterns.md - am I following established patterns?
4. Ask AI for alternative approaches
5. Break the problem into smaller pieces

### If Tests Are Failing
1. Read error messages carefully
2. Check test data/mocks setup
3. Verify async operations are handled
4. Ask AI to debug specific failures
5. Simplify test to isolate issue

---

*This workflow is a starting point. Adapt it to your team's specific needs.*
