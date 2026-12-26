# Architecture — [Your Project Name]

> On-demand reference. Load with `@docs/ai/architecture.md`.
> Shorthand summary lives in CLAUDE.md.

## System Overview

[High-level description of the system. What is it? What does it do at a system level?]

```
┌─────────────────────────────────────────────────────────┐
│                        [Your System]                     │
│                                                         │
│  [Client Layer]  →  [API Layer]  →  [Service Layer]     │
│                              ↓                          │
│                      [Repository Layer]                  │
│                              ↓                          │
│                       [Data Store]                       │
└─────────────────────────────────────────────────────────┘
```

Replace the diagram above with your actual architecture.

---

## Design Patterns

### Pattern 1: Repository Pattern
- **Context:** All database access goes through a repository interface
- **Implementation:** `I{Entity}Repository` interface → concrete `{Entity}Repository`
- **Rule:** Services depend on the interface, never the concrete class
- **Location:** `src/repositories/` (or equivalent)
- **Why:** Decouples business logic from data access; enables unit testing without a DB

### Pattern 2: CQRS (Command Query Responsibility Segregation)
- **Context:** Separating read and write operations
- **Commands:** Mutate state; validated before execution; no return value (or ID only)
- **Queries:** Read-only; never mutate state; can be optimised independently
- **Location:** `src/commands/` and `src/queries/` (or equivalent)
- **Why:** Scalability, clarity of intent, easier optimisation

### Pattern 3: Dependency Injection
- **Context:** All class dependencies injected via constructor
- **Rule:** No `new ConcreteClass()` inside services — use DI container
- **Rule:** No singleton access patterns (`getInstance()`)
- **Why:** Testability, loose coupling, explicit dependencies

### Pattern 4: DTO (Data Transfer Objects)
- **Context:** API layer uses DTOs; domain layer uses domain models
- **Rule:** Never expose domain entities directly via the API
- **Rule:** Map at the API boundary (controller/handler level)
- **Why:** API contract decoupled from internal model; protects sensitive fields

---

## Module Structure

### [Module 1 Name — e.g., Users]
- **Responsibility:** [What this module owns]
- **Public API:** [Key interfaces/endpoints it exposes]
- **Dependencies:** [Other modules it depends on]
- **Key Files:** [List of important files]

### [Module 2 Name — e.g., Orders]
- **Responsibility:** [What this module owns]
- **Public API:** [Key interfaces/endpoints it exposes]
- **Dependencies:** [Other modules it depends on]
- **Key Files:** [List of important files]

### [Module 3 Name — e.g., Notifications]
- **Responsibility:** [What this module owns]
- **Public API:** [Key interfaces/endpoints it exposes]
- **Dependencies:** [Other modules it depends on]
- **Key Files:** [List of important files]

---

## Data Flow

### Happy Path (read)
```
Client → API Controller → Query Handler → Repository → Database
                                                    ↓
Client ← Response DTO  ← Mapper        ← Domain Model
```

### Happy Path (write)
```
Client → API Controller → Command Validator → Command Handler
                                                    ↓
                                         Repository.Save()
                                                    ↓
                                          Domain Event(s)
                                                    ↓
                                         Event Handler(s)
```

---

## Integration Points

| External System | Purpose | Pattern | Auth Method |
|----------------|---------|---------|-------------|
| [System 1] | [Purpose] | REST/webhook/queue | API Key / OAuth |
| [System 2] | [Purpose] | REST/webhook/queue | API Key / OAuth |

---

## Error Handling Strategy

- **Domain errors:** Typed exceptions (`UserNotFoundError`, `InsufficientFundsError`)
- **Unhandled errors:** Global middleware catches, logs with correlation ID, returns 500
- **Validation errors:** Return 422 with structured field-level errors
- **Auth errors:** Return 401 (unauthenticated) or 403 (unauthorised) — never 404 for auth
- **Correlation IDs:** Every request tagged with `X-Correlation-Id`; propagated to logs

---

## Security Architecture

- **Authentication:** [Method — e.g., JWT Bearer tokens via Azure AD B2C]
- **Authorization:** [Model — e.g., RBAC with roles: Admin, Manager, User]
- **Tenant Isolation:** [Approach — e.g., Row-level filtering by `tenant_id`]
- **Data Encryption:** [At rest: AES-256 via DB provider. In transit: TLS 1.3]

---

## Performance Considerations

- **Caching:** [What is cached, where, and for how long]
- **Pagination:** [Default page size, max page size, cursor vs offset]
- **Query patterns:** [Known N+1 risks and how they're addressed]
- **Background jobs:** [Queue system, retry policy]

---

*Source: migrated from `.cursor/memory/systemPatterns.md` — 2026 enterprise migration*
*Last Updated: [Date]*
