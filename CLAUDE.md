# CLAUDE.md — [Your Project Name]

## Project
[One sentence: what this project does and who it's for.]
Tech: [e.g., TypeScript · React 18 · Node.js · PostgreSQL · Azure]

## Build Commands
```bash
# Install
[e.g., npm install]

# Run dev server
[e.g., npm run dev]

# Run tests
[e.g., npm test]

# Build for production
[e.g., npm run build]

# Lint
[e.g., npm run lint]
```

## Always-On Rules
- Never commit secrets, API keys, or credentials — use environment variables
- Validate all user input at API boundaries (server-side, not just frontend)
- Use parameterized queries — never raw string interpolation for SQL
- Follow naming: camelCase (variables/functions), PascalCase (classes), UPPER_SNAKE_CASE (constants)
- Write tests before fixing bugs; keep coverage above 80% (100% for auth/payment paths)
- No `console.log` in committed code — use structured logging
- All PRs must link to a work item (format: `feat(ADO-{id}): description`)

## Architecture (shorthand)
[2-4 lines: the most critical patterns. E.g.:]
- API layer → Service layer → Repository layer (no business logic in controllers)
- CQRS: Commands mutate state; Queries never mutate
- DI via constructor injection — no service locator pattern
→ Full detail: @docs/ai/architecture.md

## Domain Shorthand
- **[Term 1]:** [One-line definition]
- **[Term 2]:** [One-line definition]
- **[Term 3]:** [One-line definition]
→ Full glossary: @docs/ai/domain-glossary.md

## Key Docs (load on demand)
- @docs/ai/architecture.md — patterns, module structure, data flow
- @docs/ai/tech-context.md — stack versions, infra decisions, env vars
- @docs/ai/domain-glossary.md — business terms and code references
- @docs/ai/feature-template.md — workflow for implementing new features
- @tasks/todo.md — current sprint tasks
- @tasks/lessons.md — past mistakes to avoid
