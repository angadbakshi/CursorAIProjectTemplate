# Self-Improving Agent Loop - Examples

## Overview
This guide demonstrates how to prompt Cursor AI to autonomously update the **Objective State** and **Independent Assessment** sections in AGENTS.md, creating a self-improving feedback loop.

---

## Example 1: After Completing a Feature

### Your Prompt
```
@AGENTS.md @activeContext.md @progress.md

I've just completed the user authentication feature. Please autonomously:

1. Update the "Objective State" section in AGENTS.md:
   - Add authentication to completed features
   - Update test coverage percentage
   - Note any new architectural decisions made
   - Update recent progress summary

2. Update the "Independent Assessment" section in AGENTS.md:
   - Analyze potential security risks with the auth implementation
   - Identify any technical debt introduced
   - Suggest improvements or optimizations
   - Flag any testing gaps

3. Also update:
   - @progress.md with completion status
   - @activeContext.md with next priorities

Report what you changed and why.
```

### AI's Response Would Include Updates Like

**AGENTS.md - Objective State Section:**
```markdown
### Current Key Metrics
- **Test Coverage:** 87% (up from 82%)
- **Open Issues:** 8 (down from 12)
- **Latest Deploy:** v1.2.0 on 2026-02-19
- **Build Status:** Passing
- **Performance:** avg response time 120ms

### Active Architectural Decisions
1. **JWT Authentication with Refresh Tokens:** Implemented using jsonwebtoken library
   - Status: Active
   - Documented in: `techContext.md`
   - Tokens expire: Access (15min), Refresh (7 days)

2. **Bcrypt for Password Hashing:** Cost factor of 12
   - Status: Active
   - Documented in: `security.mdc`

### Recent Progress Summary
**Last Updated:** 2026-02-19

**This Week:**
- Completed: User authentication system, JWT implementation, password reset flow
- In Progress: Role-based access control (RBAC)
- Blocked: None

**Last Week:**
- Completed: User registration endpoints, email validation
```

**AGENTS.md - Independent Assessment Section:**
```markdown
### Potential Risks & Concerns

#### Risk 1: Refresh Token Storage
- **Severity:** Medium
- **Likelihood:** Medium
- **Reasoning:** Currently storing refresh tokens in localStorage. Vulnerable to XSS attacks. HttpOnly cookies would be more secure.
- **Recommendation:** Migrate to httpOnly cookies with secure flag in production

#### Risk 2: Rate Limiting on Auth Endpoints
- **Severity:** High
- **Likelihood:** Medium
- **Reasoning:** No rate limiting observed on /login endpoint. Vulnerable to brute force attacks.
- **Recommendation:** Implement rate limiting (e.g., 5 attempts per 15 minutes per IP)

### Opportunities & Improvements

#### Opportunity 1: Add OAuth Social Login
- **Impact:** Higher user conversion, better UX
- **Effort:** Medium (2-3 days)
- **Reasoning:** Auth infrastructure in place, adding OAuth would be straightforward
- **Next Steps:** Research OAuth providers (Google, GitHub), estimate effort

### Critical Review Notes

#### Code Quality Concerns
- [x] Auth service well-structured with clear separation of concerns
- [ ] Consider extracting token generation into separate TokenService
- [ ] Add integration tests for full auth flow (currently only unit tests)

#### Testing Gaps
- [ ] Missing E2E tests for password reset flow
- [ ] No tests for token expiration and refresh scenarios
- [ ] Need security-focused tests (SQL injection, XSS attempts)
```

---

## Example 2: After Fixing a Critical Bug

### Your Prompt
```
@AGENTS.md @lessons.md

I just fixed a critical database connection leak bug. Autonomously:

1. Update AGENTS.md Objective State:
   - Update build status
   - Note the fix in recent progress
   - Update any affected metrics

2. Update AGENTS.md Independent Assessment:
   - Analyze why this bug occurred
   - Identify similar patterns that might exist elsewhere
   - Recommend preventive measures

3. Add detailed lesson to @lessons.md

Report your findings and recommendations.
```

### AI's Updates

**AGENTS.md - Objective State:**
```markdown
### Current Key Metrics
- **Open Issues:** 5 (down from 6 - closed #142 database leak)
- **Build Status:** Passing (was failing)
- **Performance:** avg response time 95ms (improved from 340ms)

### Recent Progress Summary
**This Week:**
- Completed: Fixed critical database connection leak (#142)
  - Root cause: Connections not properly released in error paths
  - Impact: 70% reduction in response time, eliminated timeouts
  - Files: src/db/connection-pool.ts, src/services/user-service.ts
```

**AGENTS.md - Independent Assessment:**
```markdown
### Patterns I've Observed:
- **Pattern 1: Inconsistent Error Handling:** Database operations across the codebase show inconsistent error handling. Some use try-finally to ensure cleanup, others don't.
  - **Implication:** High risk of similar resource leaks in file operations, external API calls, or other database queries
  - **Recommendation:** Audit all resource-accessing code for proper cleanup patterns

### Critical Review Notes

#### Code Quality Concerns
- [ ] **Database operations audit needed:** Review all database query locations for proper connection release
- [ ] **Standard error handling pattern:** Create utility functions or decorators to ensure consistent cleanup
- [ ] **Consider connection pooling limits:** Current pool max=20 might be too low under high load

#### Technical Debt Items
- [ ] **Refactor database layer:** Create a repository pattern that encapsulates connection management, preventing manual connection handling errors
  - Effort: High (1 week)
  - Impact: Prevents entire class of bugs
  - Priority: High - prevents production incidents
```

**lessons.md Entry:**
```markdown
### 2026-02-19 - Always Release Database Connections in Finally Blocks

**Context:** Production database timeouts, 340ms avg response time  
**Problem:** Database connections not released when errors occurred during queries. Connection pool exhausted after ~20 requests. Subsequent requests timed out waiting for available connections.  
**Root Cause:** Using try-catch for error handling but not try-finally for cleanup. When exceptions occurred, connection.release() was never called.  

**Solution:**
```javascript
// ❌ Bad - connection leaks on error
async function getUser(id) {
  const connection = await pool.getConnection();
  try {
    const result = await connection.query('SELECT * FROM users WHERE id = ?', [id]);
    connection.release(); // ⚠️ Never reached if query throws
    return result;
  } catch (error) {
    logger.error('Query failed', error);
    throw error;
  }
}

// ✅ Good - connection always released
async function getUser(id) {
  const connection = await pool.getConnection();
  try {
    const result = await connection.query('SELECT * FROM users WHERE id = ?', [id]);
    return result;
  } finally {
    connection.release(); // ✅ Always executed
  }
}
```

**Prevention:**
1. Always use try-finally for resource cleanup (connections, files, locks)
2. Create wrapper utilities that enforce cleanup patterns
3. Add ESLint rule or code review checklist item
4. Consider using connection pooling libraries with automatic cleanup
5. Monitor connection pool metrics in production

**Tags:** #database #resource-leak #error-handling #critical
```

---

## Example 3: End of Sprint Reflection

### Your Prompt
```
@AGENTS.md @progress.md @activeContext.md @lessons.md

Sprint 5 is complete. Please autonomously perform a comprehensive update:

1. AGENTS.md Objective State:
   - Summarize sprint achievements and metrics
   - Update velocity and completion rates
   - Note any constraint changes

2. AGENTS.md Independent Assessment:
   - Analyze sprint performance
   - Identify process improvements
   - Assess technical debt growth
   - Recommend focus areas for next sprint

3. Extract patterns from @lessons.md learned this sprint and add to assessment

Provide a sprint retrospective summary.
```

### AI's Response

**AGENTS.md - Objective State:**
```markdown
### Current Key Metrics
- **Test Coverage:** 88%
- **Open Issues:** 7
- **Latest Deploy:** v1.3.0 on 2026-02-18
- **Sprint Velocity:** 42 story points (up from 35)
- **Deployment Frequency:** 3 releases this sprint (up from 2)

### Current Sprint/Iteration
- **Sprint Number:** 6
- **Sprint Goal:** Implement role-based access control and admin dashboard
- **Sprint Duration:** 2026-02-19 to 2026-03-04
- **Previous Sprint Velocity:** 42 points (target: 40)

### Recent Progress Summary
**Sprint 5 Summary (Completed 2026-02-18):**
- **Velocity:** 42/40 points (105% of planned)
- **Completed:** 8/9 stories
  - User authentication system ✅
  - Password reset flow ✅
  - Email verification ✅
  - API rate limiting ✅
  - Database connection pooling fix ✅
  - User profile endpoints ✅
  - Avatar upload ✅
  - Security audit & fixes ✅
- **Carried Over:** OAuth social login (5 points) - moved to Sprint 6
```

**AGENTS.md - Independent Assessment:**
```markdown
### Sprint 5 Retrospective Analysis

#### What Went Well
1. **Exceeded velocity target** by 5% - team is gaining momentum
2. **Zero critical bugs in production** - improved testing discipline paying off
3. **Strong security focus** - proactive audit caught issues before deployment
4. **Better estimation** - most stories completed within estimate

#### What Could Be Improved
1. **Technical Debt:** Accumulated ~15 hours of tech debt this sprint
   - Auth middleware needs refactoring (repeated code in 4 files)
   - Test suite runtime increased to 8 minutes (up from 5)
   - Missing integration tests for multi-step workflows

2. **Process Issues:**
   - OAuth story carried over - scope was larger than estimated
   - Mid-sprint requirement change on rate limiting caused delays
   - Code review bottleneck on day 8 (3 PRs waiting >24 hours)

### Opportunities & Improvements

#### Opportunity 1: Refactor Auth Middleware
- **Impact:** Reduced tech debt, easier to maintain, faster PR reviews
- **Effort:** 1 day
- **Reasoning:** Authorization checks duplicated in 4+ route files. Extract to reusable middleware.
- **Next Steps:** Create auth-middleware.ts, update affected routes, add tests

#### Opportunity 2: Optimize Test Suite
- **Impact:** Faster CI/CD, quicker feedback loop
- **Effort:** 0.5 days
- **Reasoning:** Test runtime increased 60% this sprint. Likely running tests serially instead of parallel.
- **Next Steps:** Enable parallel test execution, identify slow tests, mock expensive operations

### Patterns Observed from Lessons This Sprint
- **Pattern 1: Resource Cleanup Critical:** 2 bugs this sprint related to not releasing resources (database connections, file handles)
  - **Implication:** Need systematic review of resource management patterns
  - **Action:** Scheduled tech debt story for Sprint 6

- **Pattern 2: Estimation Accuracy Improving:** 7/8 stories within 10% of estimate
  - **Implication:** Team understanding requirements better, should continue current planning process
  
### Recommendations for Sprint 6
1. **Focus Area:** Technical debt reduction - allocate 20% of capacity
2. **Risk Mitigation:** Add buffer for OAuth implementation (complex integration)
3. **Process Improvement:** Assign dedicated code reviewer to avoid bottlenecks
4. **Quality Gate:** No new features without integration tests
5. **Monitoring:** Add connection pool metrics dashboard to catch leaks early
```

---

## Example 4: Daily Progress Update

### Your Prompt
```
@AGENTS.md

End of day update. I completed:
- User profile edit functionality
- Unit tests for profile service
- Updated API documentation

Autonomously update AGENTS.md:
1. Objective State - recent progress
2. Assessment - any concerns or opportunities you see
Keep it brief since this is a daily update.
```

### AI's Response

**AGENTS.md - Objective State (added to Recent Progress):**
```markdown
**Today (2026-02-19):**
- Completed: User profile edit functionality with validation
- Completed: Unit tests for ProfileService (coverage now 92%)
- Completed: API docs updated for PUT /api/users/:id endpoint
- In Progress: Avatar upload feature (60% complete)
- Next: Complete avatar upload, then start role-based permissions
```

**AGENTS.md - Independent Assessment (brief update):**
```markdown
#### Today's Quick Review
- [x] Good test coverage on profile service
- [ ] **Minor concern:** Profile edit allows updating email without re-verification
  - Security risk if account compromised
  - Recommend requiring password confirmation + email verification for email changes
- [ ] **Opportunity:** Profile edit uses similar validation as registration - consider extracting to shared validator module
```

---

## Example 5: Architectural Decision Made

### Your Prompt
```
@AGENTS.md @techContext.md @systemPatterns.md

I decided to use Redis for session storage instead of in-memory sessions. Please:

1. Update AGENTS.md Objective State with this architectural decision
2. In Assessment, analyze trade-offs and potential risks
3. Update @techContext.md with technical details
4. Update @systemPatterns.md if this introduces new patterns
```

### AI's Updates

**AGENTS.md - Objective State:**
```markdown
### Active Architectural Decisions
3. **Redis for Session Storage:** Migrated from in-memory to Redis-backed sessions
   - Date: 2026-02-19
   - Status: Active
   - Documented in: `techContext.md`, `systemPatterns.md`
   - Rationale: Enable horizontal scaling, persist sessions across restarts
   - Impact: Requires Redis infrastructure, ~5ms latency per session lookup
```

**AGENTS.md - Independent Assessment:**
```markdown
#### Opportunity 3: Redis Architectural Decision
- **Impact:** Enables horizontal scaling (critical for growth)
- **Effort:** Low (implementation complete)
- **Reasoning:** Moving to Redis eliminates single-server session limitation, enables:
  - Multiple app instances behind load balancer
  - Session persistence across deployments
  - Better user experience (no forced re-login on deploy)
  
**Trade-offs Analyzed:**
- ✅ **Pro:** Horizontal scaling unlocked - can add app instances on demand
- ✅ **Pro:** Sessions survive restarts - better UX
- ⚠️ **Con:** Added infrastructure dependency - Redis must stay healthy
- ⚠️ **Con:** ~5ms additional latency vs in-memory (marginal, acceptable)
- ⚠️ **Con:** More complex local development setup

**Risks to Monitor:**
- [ ] Redis becomes single point of failure - recommend Redis cluster/sentinel setup
- [ ] No session expiration policy documented - could fill Redis over time
- [ ] Connection pool configuration not optimized - may need tuning under load

**Recommendations:**
1. Set up Redis monitoring/alerting (critical path now)
2. Document Redis connection string configuration
3. Implement Redis failover strategy (Sentinel or cluster)
4. Add session TTL policy (recommend 7 days idle timeout)
5. Load test session performance at scale
```

---

## Pro Tips for Autonomous Updates

### 1. Schedule Regular Updates
Create a habit:
```
End of every work session:
@AGENTS.md Please autonomously update your State and Assessment sections based on today's work.
```

### 2. Be Specific About What Changed
```
@AGENTS.md I just:
- Added caching layer
- Broke the monolith into 3 services  
- Increased test coverage to 91%

Update State and Assessment accordingly, focusing on scalability implications.
```

### 3. Ask for Critical Analysis
```
@AGENTS.md Update your Assessment section with critical analysis of the authentication implementation I just completed. Be a skeptic - what could go wrong?
```

### 4. Connect Updates to Context Files
```
@AGENTS.md @progress.md @lessons.md

Synthesize learnings from this sprint and update:
1. AGENTS.md Assessment with patterns observed
2. Recommendations for next sprint based on lessons learned
```

### 5. Request Comparison Analysis
```
@AGENTS.md Compare current state to last week:
- What improved?
- What degraded?
- What new risks emerged?

Update your Assessment section with trends you observe.
```

---

## Benefits of This Loop

✅ **Living Documentation** - AGENTS.md stays current automatically  
✅ **Trend Analysis** - AI spots patterns humans might miss  
✅ **Risk Prevention** - Continuous assessment catches issues early  
✅ **Knowledge Retention** - Context persists across sessions  
✅ **Better Decision Making** - Data-driven insights over time  

---

## Automation Tip

Create a shortcut for end-of-day updates:

**Prompt template:**
```
@AGENTS.md @activeContext.md @progress.md

End of day review. Today I worked on: [brief description]

Autonomously:
1. Update AGENTS.md Objective State (progress, metrics)
2. Update AGENTS.md Assessment (any new concerns/opportunities)  
3. Update @activeContext.md with tomorrow's priorities
4. Update @progress.md with completed tasks

Provide summary of state changes.
```

Save this and reuse daily for consistency.

---

*This self-improving loop is what transforms AI from a tool into a thinking partner.*
