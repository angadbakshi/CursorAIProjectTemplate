---
description: >
  Security constraints — use when writing or reviewing authentication, authorization,
  data access, input validation, secrets handling, or any code that touches user data,
  sessions, tokens, or external integrations.
alwaysApply: false
---

# Security Rules

## Secrets & Credentials
- NEVER hardcode API keys, passwords, tokens, or connection strings
- ALL secrets via environment variables; validate at startup with clear error messages
- Document required vars in `.env.example` (values as `[DESCRIPTION]`, never real values)
- Production secrets via secret manager (Azure Key Vault, AWS Secrets Manager, etc.)

## Authentication & Sessions
- Passwords: bcrypt/argon2 with work factor ≥ 12 — never MD5/SHA1
- Access tokens: short-lived (15–60 min); refresh tokens: rotation on every use
- Store tokens in httpOnly, Secure, SameSite=Strict cookies — never localStorage
- Invalidate ALL tokens on logout and password change
- Rate-limit auth endpoints: max 5 attempts, then exponential backoff + lockout

## Authorization
- Check permissions on EVERY request — never trust client-side state
- Role-Based Access Control (RBAC); principle of least privilege
- Tenant isolation: always filter by tenant ID in multi-tenant systems
- Never expose internal IDs in URLs without ownership verification

## Input Validation & Output Encoding
- Validate ALL input server-side (schema validation with Zod/Joi/FluentValidation)
- Parameterized queries ONLY — no string interpolation in SQL or NoSQL
- Escape HTML output; use Content Security Policy headers
- Limit input size and format; whitelist allowed values where possible
- Never pass unsanitized user input to `eval()`, shell commands, or file paths

## Data Protection
- HTTPS/TLS everywhere — no HTTP in production
- Encrypt PII at rest (AES-256); encrypt in transit (TLS 1.2+)
- Mask sensitive fields in logs: passwords, tokens, card numbers, SSNs
- Apply data minimisation — only collect and store what is needed

## API Security
- CORS: whitelist specific origins — never `*` in production
- Security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Strict-Transport-Security`, `Content-Security-Policy`
- Rate limiting on all public endpoints
- Never expose stack traces or internal error details in API responses

## Dependencies
- Run `npm audit` / `pip-audit` before every release
- Pin dependency versions; use lockfiles
- Review changelogs before major version upgrades
- No packages with known critical CVEs in production

## OWASP Top 10 Checklist (pre-PR)
- [ ] A01 Broken Access Control — auth checked on every endpoint?
- [ ] A02 Cryptographic Failures — no weak hashing, proper TLS?
- [ ] A03 Injection — parameterized queries, no eval?
- [ ] A04 Insecure Design — threat model reviewed?
- [ ] A05 Security Misconfiguration — no default credentials, headers set?
- [ ] A06 Vulnerable Components — dependencies audited?
- [ ] A07 Auth Failures — MFA, token rotation, lockout?
- [ ] A08 Integrity Failures — dependencies verified, supply chain checked?
- [ ] A09 Logging Failures — sensitive data NOT in logs?
- [ ] A10 SSRF — external URLs validated/allowlisted?
