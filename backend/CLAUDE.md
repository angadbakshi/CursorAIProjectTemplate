# CLAUDE.md — Backend

> Lazy-loaded context for the backend layer.
> Only loaded when Claude Code reads files in this directory.

## Backend Stack
- **Language:** [e.g., TypeScript (Node.js) | C# (.NET 8) | Python (FastAPI)]
- **Framework:** [e.g., Express 4 | ASP.NET Core 8 | FastAPI 0.110]
- **Database:** [e.g., PostgreSQL 16 via TypeORM | Entity Framework Core 8]
- **Auth:** [e.g., JWT via Azure AD B2C | ASP.NET Identity]
- **Testing:** [e.g., Jest + Supertest | xUnit + Moq + EF InMemory]
- **ORM/Query:** [e.g., TypeORM | Dapper | SQLAlchemy]

## Commands
```bash
# Install
npm install   # or: dotnet restore

# Run dev server
npm run dev   # or: dotnet run --project src/Api

# Run tests
npm test      # or: dotnet test

# Build
npm run build  # or: dotnet build --configuration Release

# Database migrations
npm run migration:run   # or: dotnet ef database update

# Generate migration
npm run migration:generate -- --name MigrationName
# or: dotnet ef migrations add MigrationName
```

## API Structure
```
src/
  Api/           ← Controllers, DTOs, Middleware (ASP.NET) / Routes (Node)
  Application/   ← Commands, Queries, Handlers (CQRS)
  Domain/        ← Entities, Value Objects, Domain Events, Interfaces
  Infrastructure/  ← Repository implementations, DB context, External services
```

## Patterns — Enforce Always
- **CQRS:** Commands → ICommandHandler; Queries → IQueryHandler — never mix
- **Repository:** All DB access via `I{Entity}Repository` — no raw queries in application layer
- **DI:** Constructor injection only — no `ServiceLocator` or static access
- **DTO boundary:** Never return domain entities from controllers — use response DTOs
- **Validation:** FluentValidation / Zod on command/request objects at the API boundary

## Error Handling
- Domain errors: typed exceptions (`UserNotFoundException`, `InsufficientFundsException`)
- Global exception middleware catches unhandled → logs with correlation ID → returns generic 500
- Validation errors → 422 with field-level error objects
- Auth errors → 401 (unauthenticated) or 403 (forbidden)

## Database Conventions
- All queries scoped by `tenant_id` in multi-tenant systems
- Migrations: always include rollback (`down` migration)
- No `SELECT *` — always specify columns
- Use indexes for all foreign keys and frequently-filtered columns
- Connection pooling: configured in `DATABASE_POOL_SIZE` env var

## Testing Approach
- Unit tests: mock repositories and external services (no real DB)
- Integration tests: EF InMemory / test containers for DB; real services
- API tests: Supertest / `WebApplicationFactory` — test full HTTP pipeline
- 100% coverage on auth, payment, and validation paths

## Full Context
- Architecture: @docs/ai/architecture.md
- Tech decisions: @docs/ai/tech-context.md
- Security rules: @.cursor/rules/security/RULE.md
- Coding standards: @.cursor/rules/coding-standards/RULE.md
