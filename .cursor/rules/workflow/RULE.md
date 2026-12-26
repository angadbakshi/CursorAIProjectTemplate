---
description: >
  Development workflow — use when creating branches, submitting PRs, linking work items,
  or asking about the branching strategy, code review process, or ADO work item workflow.
alwaysApply: false
---

# Workflow Rules

## Branch Naming
```
feature/ADO-{id}-short-descriptive-slug   ← new features
fix/ADO-{id}-short-descriptive-slug       ← bug fixes
hotfix/ADO-{id}-description               ← production hotfixes
chore/description                         ← tooling, deps, config (no ticket required)
```
Example: `feature/ADO-4821-user-registration-email-verification`

## Commit Message Format
```
type(scope): subject [ADO-{id}]

[optional body — why, not what]
[optional footer — breaking change, closes ticket]
```
Types: `feat` | `fix` | `docs` | `style` | `refactor` | `test` | `chore`
Subject: imperative mood, ≤ 72 chars, lowercase, no period
Example: `feat(auth): add JWT refresh token rotation [ADO-4821]`

## Pull Request Process
1. Self-review against `@.cursor/rules/coding-standards/RULE.md` checklist
2. Self-review against `@.cursor/rules/security/RULE.md` OWASP checklist
3. All tests passing; coverage not dropped
4. PR title follows commit format; body links to ADO item
5. At least 1 approval required before merge
6. Squash merge to main/develop (no merge commits)

## ADO Work Item Linking
- Every branch maps to one ADO work item (Story or Bug)
- PR description must include: `Closes ADO #{id}` or `Related ADO #{id}`
- Update work item state before creating PR: `In Progress` → `In Review`
- After merge: update to `Done` and close any child tasks

## Work Item Workflow
```
New → Active (when starting) → In Review (PR open) → Done (merged)
Bug: New → Active → [Replication confirmed] → Fixed → Verified → Done
```

## Release Process
1. Merge to `develop` (integration testing)
2. Deploy to staging via `/deploy-staging` skill
3. QA sign-off (link test results to ADO)
4. Merge `develop` → `main`
5. Tag: `v{major}.{minor}.{patch}`
6. Deploy to production (human approval required)

## Definition of Done
- [ ] Code complete and self-reviewed
- [ ] All acceptance criteria met (verified with product owner)
- [ ] Tests written and passing (coverage gate met)
- [ ] Security checklist completed
- [ ] Documentation updated (CLAUDE.md if patterns changed)
- [ ] ADO work item updated and closed
- [ ] PR reviewed and approved
