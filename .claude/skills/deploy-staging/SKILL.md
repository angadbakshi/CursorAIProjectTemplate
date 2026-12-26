# Skill: deploy-staging

## Trigger
`/deploy-staging` or `deploy to staging`

## Purpose
Run a structured pre-flight check and initiate a deployment to the staging environment. This is a **human-in-the-loop** deployment — Claude Code prepares and validates, but a human must confirm before the deployment runs.

## ⚠️ Safety Rules
- NEVER deploy to production using this skill — production deploys require a formal release process
- NEVER skip the pre-flight checklist — every step must pass before proceeding
- If ANY pre-flight check fails: STOP and report. Do not attempt to work around failures.
- Deployment commands are shown to the user for explicit confirmation before running

## Workflow

### Phase 1 — Pre-flight Checks

#### 1.1 Git State
```bash
git status          # must be clean (no uncommitted changes)
git log --oneline -1  # show what's being deployed
```
- Branch must be `develop` or a `release/*` branch
- No uncommitted changes allowed

#### 1.2 Tests
Run the full test suite. ALL tests must pass:
```bash
[your test command, e.g.: npm test / dotnet test]
```
- Report: {passing} / {total} tests
- Report: {coverage}%
- If any tests fail: **STOP**

#### 1.3 Build
Confirm a clean build:
```bash
[your build command, e.g.: npm run build / dotnet build]
```

#### 1.4 Security Checks
Run: `npm audit --audit-level=high` (or equivalent)
- Critical/High vulnerabilities: **STOP**
- Medium and below: report but proceed

#### 1.5 Environment Checks
Confirm required environment variables are set in staging:
- List from `.env.example` — check each is configured in staging secrets/Key Vault
- Do NOT display values — just confirm they exist

#### 1.6 Migration Check
If database migrations are pending:
- List the pending migrations
- Confirm they are backwards-compatible (rollback safe)
- Flag any destructive migrations (DROP COLUMN, DROP TABLE) for explicit human approval

### Phase 2 — Pre-flight Report

Present to the user:
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PRE-FLIGHT CHECK — STAGING DEPLOYMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Branch:     {branch}
Commit:     {hash} — {message}
Tests:      ✅ {n}/{n} passing | Coverage: {n}%
Build:      ✅ Clean
Security:   ✅ No high/critical vulnerabilities
Migrations: {✅ None pending | ⚠️ {n} pending — listed below}

Pending Migrations:
  - {migration name} — {description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚠️  HUMAN CONFIRMATION REQUIRED
Deployment command that will run:
  {exact deployment command}

Type YES to proceed, or NO to abort.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**WAIT for explicit human YES before running any deployment command.**

### Phase 3 — Deploy (only after YES)

Run the deployment command provided in `.claude/mcp.json` or the project's deploy script.
Stream output to the user.

### Phase 4 — Post-Deploy Verification
```bash
# Smoke test — check staging health endpoint
curl -f https://[staging-url]/health || echo "HEALTH CHECK FAILED"
```

Run smoke tests if they exist.
Report: deployment successful | failed with {error}.

### Phase 5 — Update ADO
If a work item is associated with this deploy:
- Add comment: "Deployed to staging: {timestamp} | Commit: {hash}"
- Update work item state if appropriate

---

## Configuration
Configure your deploy command in `CLAUDE.md` or pass it to this skill:
```
/deploy-staging command="your deploy command here"
```
