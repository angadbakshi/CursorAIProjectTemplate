# Domain Glossary — [Your Project Name]

> On-demand reference. Load with `@docs/ai/domain-glossary.md`.
> 3-5 key terms live in CLAUDE.md shorthand section.

## How to Use This File
Each entry follows this structure:
- **Term** — what it's called in the business
- **Definition** — plain-language explanation
- **Business Rules** — constraints and invariants that apply
- **Code Reference** — where it appears in the codebase

---

## Core Domain Terms

### [Term 1 — e.g., Order]
- **Definition:** [Plain-language explanation of what this concept means in the business]
- **Business Rules:**
  - [Rule 1: e.g., An Order must have at least one line item]
  - [Rule 2: e.g., An Order cannot be modified after it is in "Shipped" status]
  - [Rule 3: e.g., Order total is always calculated from line items, never stored independently]
- **Valid States:** [e.g., Draft → Confirmed → Processing → Shipped → Delivered | Cancelled]
- **Code Reference:** `src/domain/order/Order.ts`, `src/repositories/IOrderRepository.ts`

### [Term 2 — e.g., Customer]
- **Definition:** [Plain-language explanation]
- **Business Rules:**
  - [Rule 1]
  - [Rule 2]
- **Code Reference:** `src/domain/customer/`

### [Term 3 — e.g., Product]
- **Definition:** [Plain-language explanation]
- **Business Rules:**
  - [Rule 1]
  - [Rule 2]
- **Code Reference:** `src/domain/product/`

### [Term 4 — e.g., Tenant]
- **Definition:** [Plain-language explanation — especially important for multi-tenant systems]
- **Business Rules:**
  - [Rule 1: e.g., All data is scoped to a single tenant — no cross-tenant data access]
  - [Rule 2]
- **Code Reference:** `src/middleware/tenantContext.ts`

### [Term 5 — e.g., Audit Log]
- **Definition:** [Plain-language explanation]
- **Business Rules:**
  - [Rule 1: e.g., Audit log entries are immutable — no UPDATE or DELETE allowed]
  - [Rule 2: e.g., Every state-changing action must produce an audit entry]
- **Code Reference:** `src/domain/audit/`

---

## Status / State Enumerations

### [Entity] States
| State | Meaning | Allowed Transitions |
|-------|---------|---------------------|
| [State 1] | [Meaning] | → [State 2], [State 3] |
| [State 2] | [Meaning] | → [State 3] |
| [State 3] | [Meaning] | Terminal — no transitions |

---

## Business Rules Reference

| Rule ID | Description | Enforced In |
|---------|-------------|------------|
| BR-001 | [Rule description] | `OrderService.create()` |
| BR-002 | [Rule description] | `ProductRepository.update()` |
| BR-003 | [Rule description] | Database constraint |

---

## Ubiquitous Language

Words that mean something specific in this domain (avoid using them loosely in code):

| Word | Means in this domain | Do NOT confuse with |
|------|---------------------|---------------------|
| [Word 1] | [Domain meaning] | [Common alternative meaning] |
| [Word 2] | [Domain meaning] | [Common alternative meaning] |

---

## External System Terminology

If your system integrates with external systems (ADO, Salesforce, SAP, etc.), document
their term mappings here to avoid confusion:

| Our Term | External System | Their Term |
|----------|----------------|-----------|
| [Our term] | [System name] | [Their term] |
| [Our term] | [System name] | [Their term] |

---

*Source: migrated from `.cursor/memory/productContext.md` — 2026 enterprise migration*
*Last Updated: [Date]*
