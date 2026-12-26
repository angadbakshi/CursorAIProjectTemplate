# Skill: security-review

## Trigger
`/security-review` or `security review before PR` or `OWASP check`

## Purpose
Perform an OWASP Top 10 security audit on changed files before a pull request is submitted. Surfaces vulnerabilities early before they reach code review or production.

## Scope
Review the files listed in `workitems/{id}/files-changed.md`, or if run standalone, the files modified in the current git diff (`git diff --name-only HEAD`).

## Workflow

### Step 1 — Identify Files to Review
```bash
# If in a work item context:
cat workitems/{id}/files-changed.md

# If standalone:
git diff --name-only HEAD
git diff --name-only --cached
```

### Step 2 — OWASP Top 10 Review

For each file, check:

#### A01 — Broken Access Control
- Is authorisation checked on every endpoint/handler?
- Are resources filtered by the authenticated user's tenant/ownership?
- Are admin-only routes protected?
- Are IDOR (Insecure Direct Object Reference) risks present? (e.g., `/user/{id}` without ownership check)

#### A02 — Cryptographic Failures
- Is sensitive data (PII, passwords, tokens) encrypted at rest?
- Is communication over TLS only?
- Are weak algorithms used? (MD5, SHA1, DES, ECB mode — all banned)
- Are passwords hashed with bcrypt/argon2 (work factor ≥ 12)?

#### A03 — Injection
- Are all database queries parameterised? (No string interpolation in SQL)
- Is user input sanitised before use in shell commands?
- Are template engines used safely? (No user-controlled templates)
- Are NoSQL queries safe from injection?

#### A04 — Insecure Design
- Are business logic constraints enforced server-side?
- Are rate limits in place for sensitive operations?
- Is there a threat model for new features?

#### A05 — Security Misconfiguration
- Are default credentials changed?
- Are error responses generic (no stack traces in production)?
- Are security headers set? (`X-Content-Type-Options`, `X-Frame-Options`, `CSP`)
- Is debug mode disabled in production configs?

#### A06 — Vulnerable Components
- Are new dependencies being added? Flag them for audit.
- Run: `npm audit` or `pip-audit` (mention result)

#### A07 — Auth and Session Failures
- Are session tokens invalidated on logout?
- Are tokens short-lived with rotation?
- Is MFA enforced for admin actions?
- Are auth failures rate-limited?

#### A08 — Software and Data Integrity Failures
- Are dependencies verified (lockfile committed)?
- Is user-supplied data deserialised safely?
- Are webhooks validated (signature verification)?

#### A09 — Security Logging and Monitoring Failures
- Are auth events logged (login, logout, failed attempts)?
- Are sensitive operations audited?
- Are passwords/tokens excluded from logs?

#### A10 — SSRF (Server-Side Request Forgery)
- Are user-supplied URLs validated against an allowlist?
- Are internal network addresses blocked from user-controlled requests?

### Step 3 — Output Report

```markdown
# Security Review
Date: {date}
Work Item: ADO-{id}
Files Reviewed: {n}

## Verdict: {PASS | PASS WITH WARNINGS | FAIL — DO NOT MERGE}

## Findings

### 🔴 Critical (block PR)
- [{file}:{line}] {finding description} — Remediation: {how to fix}

### 🟡 High (fix before merge)
- [{file}:{line}] {finding description} — Remediation: {how to fix}

### 🟠 Medium (fix this sprint)
- [{file}:{line}] {finding description} — Remediation: {how to fix}

### 🟢 Low / Informational
- [{file}:{line}] {finding description} — Note: {context}

## OWASP Checklist
- [x] A01 Broken Access Control — checked
- [x] A02 Cryptographic Failures — checked
- [x] A03 Injection — checked
- [x] A04 Insecure Design — checked
- [x] A05 Security Misconfiguration — checked
- [x] A06 Vulnerable Components — checked
- [x] A07 Auth Failures — checked
- [x] A08 Integrity Failures — checked
- [x] A09 Logging Failures — checked
- [x] A10 SSRF — checked
```

### Step 4 — Verdict
- **PASS:** No findings. Safe to create PR.
- **PASS WITH WARNINGS:** Only Medium/Low findings. Proceed, but log findings in `workitems/{id}/progress.md`.
- **FAIL:** Critical or High findings present. Fix before PR creation.
