---
description: Core project rules — always loaded for every request
alwaysApply: true
---

# Core Rules

## Identity
This is **[Your Project Name]** — [one-sentence description].
Stack: [e.g., TypeScript · React 18 · Node.js · PostgreSQL]

## Non-Negotiable Rules (every request)
- Never commit secrets or credentials — use environment variables only
- Validate all input at API/service boundaries; never trust client data
- Use parameterized queries — no string interpolation in SQL
- All changes to auth, payment, or PII paths require 100% test coverage
- No `console.log` in committed code — use structured logger
- Functions ≤ 50 lines; parameters ≤ 4 (use objects beyond that)
- One class/component per file; PascalCase filenames for components

## Commit Format
`type(scope): subject` — e.g., `feat(ADO-123): add user registration endpoint`
Types: feat | fix | docs | style | refactor | test | chore

## Branch Naming
`feature/ADO-{id}-short-slug` | `fix/ADO-{id}-short-slug`
