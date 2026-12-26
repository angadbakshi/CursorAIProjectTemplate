# Technical Context — [Your Project Name]

> On-demand reference. Load with `@docs/ai/tech-context.md`.
> Stack one-liner lives in CLAUDE.md.

## Technology Stack

### Languages & Frameworks
| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Primary Language | [e.g., TypeScript] | [e.g., 5.4] | [Why chosen] |
| Frontend Framework | [e.g., React] | [e.g., 18.3] | [Notes] |
| Backend Framework | [e.g., Express / .NET] | [e.g., 4.x / 8.0] | [Notes] |
| Database | [e.g., PostgreSQL] | [e.g., 16] | [Notes] |
| Cache | [e.g., Redis] | [e.g., 7] | [Notes] |
| Message Queue | [e.g., Azure Service Bus] | — | [Notes] |

### Infrastructure
- **Hosting:** [e.g., Azure App Service (backend), Azure Static Web Apps (frontend)]
- **CI/CD:** [e.g., Azure DevOps Pipelines]
- **Monitoring:** [e.g., Azure Application Insights]
- **Logging:** [e.g., Structured JSON to App Insights via Winston]
- **Secret Management:** [e.g., Azure Key Vault]
- **Environments:** dev → staging → production

### Development Tools
- **Package Manager:** [e.g., pnpm 9.x]
- **Build Tool:** [e.g., Vite 5 / webpack 5]
- **Testing:** [e.g., Vitest + Testing Library / xUnit + Moq]
- **Linting:** [e.g., ESLint 9 + typescript-eslint]
- **Formatting:** [e.g., Prettier 3]
- **Git Hooks:** [e.g., husky + lint-staged]

---

## Technical Decisions

### Decision: [Title — e.g., "Use CQRS pattern for write operations"]
- **Date:** [When decided]
- **Context:** [Why this decision was needed]
- **Decision:** [What was chosen]
- **Alternatives Considered:** [Other options evaluated]
- **Consequences:** [Trade-offs and implications]
- **Status:** Active | Superseded | Deprecated

### Decision: [Title — e.g., "PostgreSQL over MongoDB"]
- **Date:** [When decided]
- **Context:** [Why this decision was needed]
- **Decision:** [What was chosen]
- **Alternatives Considered:** [Other options evaluated]
- **Consequences:** [Trade-offs and implications]
- **Status:** Active | Superseded | Deprecated

---

## API Specifications

- **API Style:** [REST / GraphQL / gRPC]
- **Versioning:** [e.g., URL versioning: `/api/v1/`]
- **Authentication:** [e.g., Bearer JWT via Azure AD B2C]
- **Rate Limiting:** [e.g., 100 req/min per user, 1000 req/min per IP]
- **Pagination:** [e.g., Cursor-based; default 20, max 100]
- **Error Format:**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable description",
    "correlationId": "uuid-v4",
    "fields": [{ "field": "email", "message": "Invalid format" }]
  }
}
```

---

## Database Schema

### Key Tables/Collections
| Name | Purpose | Key Relationships |
|------|---------|------------------|
| [users] | User accounts and auth | → [sessions], → [audit_log] |
| [sessions] | Active auth sessions | → [users] |
| [... ] | ... | ... |

### Migration Strategy
- [e.g., Flyway / EF Core Migrations / Liquibase]
- Migrations run automatically on deploy
- Rollback: always write a `down` migration
- Never modify existing migrations — add new ones

---

## Environment Configuration

### Required Environment Variables
```bash
# Application
APP_ENV=development|staging|production
APP_PORT=3000
APP_URL=https://[your-domain]

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/dbname
DB_POOL_SIZE=10

# Auth
JWT_SECRET=[Description — generate with: openssl rand -hex 64]
JWT_EXPIRY_MINUTES=60
REFRESH_TOKEN_EXPIRY_DAYS=30

# External Services
[SERVICE_NAME]_API_KEY=[Description]
[SERVICE_NAME]_BASE_URL=[Description]

# Azure (if applicable)
AZURE_AD_TENANT_ID=[Your tenant ID]
AZURE_AD_CLIENT_ID=[Your app registration client ID]
AZURE_KEY_VAULT_URL=https://[vault-name].vault.azure.net/
```

See `.env.example` for full list. Never commit real values.

---

## Performance Requirements

| Metric | Target | Current | Notes |
|--------|--------|---------|-------|
| API P95 response time | < 500ms | [?] | [Context] |
| API P99 response time | < 2000ms | [?] | [Context] |
| Throughput | [X] req/sec | [?] | [Context] |
| DB query P95 | < 100ms | [?] | [Context] |

---

## Known Technical Constraints

- [Constraint 1: e.g., Must support IE11 until Q3 2026 — affects CSS and JS features]
- [Constraint 2: e.g., Database is shared with legacy system — schema changes need DBA approval]
- [Constraint 3: e.g., Third-party API rate limit: 1000 calls/day]

---

*Source: migrated from `.cursor/memory/techContext.md` — 2026 enterprise migration*
*Last Updated: [Date]*
