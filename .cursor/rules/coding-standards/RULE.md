---
description: Coding standards — naming, patterns, async, error handling, code style
alwaysApply: false
globs: ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx", "**/*.cs", "**/*.py"]
---

# Coding Standards

## Naming Conventions
- **Variables/functions:** camelCase (`getUserById`, `isActive`)
- **Classes/components/interfaces:** PascalCase (`UserService`, `OrderRepository`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`)
- **Private members:** underscore prefix (`_internalCache`)
- **Booleans:** is/has/should prefix (`isLoading`, `hasPermission`, `shouldRetry`)
- **Test files:** `*.spec.ts` or `*.test.ts` alongside the file under test

## File Organisation
- One exported class/component per file
- Filename matches default export: `UserService.ts` exports `UserService`
- Group by feature/domain, not by type (`user/` not `services/`)
- Use `index.ts` barrel files for clean imports within a module only

## Functions
- Max 50 lines (guideline); max 4 parameters (use object/DTO beyond that)
- Return early to avoid nesting — no if/else pyramids
- Pure functions preferred; side effects isolated to service/repository layer
- Async/await over raw Promises; always `await` before returning in try/catch

## Error Handling
- Use typed/domain errors (`UserNotFoundError extends AppError`)
- Log with context: `logger.error('fetchUser failed', { userId, error })`
- Never swallow exceptions silently (`catch (e) {}` is forbidden)
- Propagate errors up; handle them at the appropriate boundary (controller/middleware)

## Patterns
- Favour composition over inheritance
- Dependency injection via constructor — no service locator or singleton access
- Repository pattern for data access — no raw queries in services
- DTOs for API in/out; never expose domain models directly to the API layer

## Code Review Checklist
- [ ] Follows naming conventions above
- [ ] No raw SQL string concatenation
- [ ] No hardcoded secrets or environment-specific values
- [ ] Error handling present; no empty catch blocks
- [ ] Tests included (unit + integration where appropriate)
- [ ] No `console.log`, commented-out code, or TODO without a ticket number
