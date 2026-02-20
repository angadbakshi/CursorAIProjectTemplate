# Lessons Learned

## Purpose
This file captures mistakes, fixes, and patterns discovered during development. It serves as institutional knowledge that helps both humans and AI avoid repeating past errors.

---

## How to Use This File

### When to Add an Entry
- After fixing a bug that took significant time
- When discovering a non-obvious solution
- After making a mistake that could be prevented
- When establishing a new pattern or convention

### Format
Each entry should include:
- **Date:** When the lesson was learned
- **Context:** What was being worked on
- **Problem:** What went wrong or was challenging
- **Solution:** How it was resolved
- **Prevention:** How to avoid in the future
- **Tags:** Keywords for easy searching

---

## Lessons

### [Date] - Always Validate Input at API Boundaries
**Context:** Adding new user registration endpoint  
**Problem:** Assumed frontend validation was sufficient. Database accepted invalid email format, caused issues in email service.  
**Solution:** Added server-side validation using joi/zod schema validation before database insert.  
**Prevention:** Always validate at API boundaries, regardless of frontend validation. Add to API endpoint template.  
**Tags:** #api #validation #security

---

### [Date] - Mock External APIs in Tests
**Context:** Writing integration tests for payment flow  
**Problem:** Tests were flaky and slow because they called real Stripe API in test mode. Sometimes failed due to network issues.  
**Solution:** Used msw (Mock Service Worker) to intercept API calls and return controlled responses.  
**Prevention:** Mock all external API calls in tests. Only test real APIs in dedicated E2E smoke tests.  
**Tags:** #testing #mocking #api

---

### [Date] - Use TypeScript Strict Mode
**Context:** Found runtime errors that could have been caught at compile time  
**Problem:** `strictNullChecks` was disabled. Code assumed values were always present, led to "Cannot read property of undefined" errors in production.  
**Solution:** Enabled TypeScript strict mode. Added null checks where needed. Fixed ~20 potential bugs.  
**Prevention:** Always use strict mode. Update tsconfig.json template.  
**Tags:** #typescript #bugs #configuration

---

### [Date] - Avoid N+1 Query Problems
**Context:** Dashboard loading slowly with many users  
**Problem:** Fetching user data in a loop caused N+1 queries. With 100 users, made 101 database queries.  
**Solution:** Used `SELECT * WHERE id IN (...)` or ORM's eager loading to fetch all needed data in one query.  
**Prevention:** Always think about query patterns. Use database query logging in development. Add to performance checklist.  
**Tags:** #database #performance #queries

---

### [Date] - Environment Variables Must Have Fallbacks
**Context:** App crashed in development because missing env var  
**Problem:** Code accessed `process.env.API_KEY` directly without checking if it exists. Crashed with cryptic error.  
**Solution:** Created config module that validates required env vars at startup with clear error messages.  
**Prevention:** Never access process.env directly. Use config module. Fail fast at startup if required vars missing.  
**Tags:** #configuration #errors #environment

---

### [Date] - Always Clean Up Event Listeners
**Context:** Memory leak in React component  
**Problem:** Added event listener in useEffect but forgot to remove it. Each component mount added another listener, never cleaned up.  
**Solution:** Returned cleanup function from useEffect to remove listener on unmount.  
**Prevention:** Always return cleanup function when adding side effects. ESLint rule to catch this.  
**Tags:** #react #memory-leak #cleanup

---

### [Date] - Index Database Columns Used in WHERE Clauses
**Context:** Search query timing out with moderate data  
**Problem:** Querying users by email without index. Full table scan on 100k+ rows took 3+ seconds.  
**Solution:** Added index on email column. Query time dropped to <50ms.  
**Prevention:** Review slow queries in development. Add indexes for frequently queried columns. Include in schema review checklist.  
**Tags:** #database #performance #indexes

---

### [Date] - Use Specific Error Types
**Context:** Error handling was too generic  
**Problem:** All errors caught as generic `Error`. Couldn't differentiate between validation errors, auth errors, and system errors for proper handling.  
**Solution:** Created custom error classes (ValidationError, AuthError, etc.). Allowed specific handling in error middleware.  
**Prevention:** Define error type hierarchy. Use specific errors. Document in error handling guide.  
**Tags:** #errors #architecture #patterns

---

### [Date] - Version Lock Dependencies
**Context:** Build broke unexpectedly in CI  
**Problem:** Using `^1.2.3` in package.json allowed minor version updates. A dependency released breaking change in minor version.  
**Solution:** Use exact versions or lockfiles. Review dependency updates before accepting.  
**Prevention:** Commit package-lock.json/yarn.lock. Review automated dependency PRs carefully. Pin critical dependencies.  
**Tags:** #dependencies #ci #builds

---

### [Date] - Test Async Code with Proper Matchers
**Context:** Tests passing but code was broken  
**Problem:** Testing promise-returning function with regular expect. Test completed before promise resolved, never actually testing anything.  
**Solution:** Used `await expect(promise).resolves.toBe()` or async/await properly.  
**Prevention:** Always await async operations in tests. Use appropriate async matchers. Add to testing guide.  
**Tags:** #testing #async #bugs

---

## Patterns That Work Well

### Pattern: Feature Flags for Gradual Rollout
**When:** Releasing significant new features  
**Why:** Allows testing in production with small percentage of users. Can quickly disable if issues found.  
**Implementation:** Using LaunchDarkly / environment-based flags  
**Tags:** #deployment #feature-flags

---

### Pattern: API Response Wrapper
**When:** All API responses  
**Why:** Consistent response format makes frontend handling easier. Can include meta information.  
**Implementation:**
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "meta": { "timestamp": "...", "requestId": "..." }
}
```
**Tags:** #api #patterns

---

### Pattern: Repository Pattern for Data Access
**When:** Database operations  
**Why:** Abstracts database details. Makes testing easier with mock repositories. Can swap databases.  
**Implementation:** Create repository classes for each entity  
**Tags:** #architecture #patterns #database

---

## Common Mistakes to Avoid

| Mistake | Why It's Bad | What to Do Instead |
|---------|-------------|-------------------|
| Not handling errors | Silent failures, hard to debug | Always handle errors explicitly |
| Hardcoding configuration | Can't change without code deploy | Use environment variables |
| Testing implementation details | Tests break on refactor | Test behavior, not implementation |
| Committing secrets | Security risk | Use .env files, secret managers |
| Ignoring TypeScript errors | Runtime bugs | Fix all type errors |
| Deep nesting | Hard to read and reason about | Return early, extract functions |
| Magic numbers | Unclear meaning | Use named constants |
| Premature optimization | Wasted effort | Profile first, optimize bottlenecks |

---

## Questions to Ask Before Implementing

- [ ] Have we solved this before? (Check this file)
- [ ] What could go wrong? (Add error handling)
- [ ] How will this scale? (Consider performance)
- [ ] How will we test this? (Write tests)
- [ ] What are the edge cases? (Handle them)
- [ ] Is this secure? (Check security guide)
- [ ] Do we need this now? (Avoid over-engineering)

---

## AI Instructions

When you encounter an error or challenge:
1. **Document it here** once resolved
2. **Format**: Date, Context, Problem, Solution, Prevention, Tags
3. **Be specific**: Include file names, error messages, solutions
4. **Think future**: How can this be prevented?
5. **Update references**: If this affects guides/templates, note it

When starting work:
1. **Search this file** for relevant lessons
2. **Apply learnings** proactively
3. **Suggest updates** if you find patterns

---

*This is a living document. Update it frequently to build institutional knowledge.*
