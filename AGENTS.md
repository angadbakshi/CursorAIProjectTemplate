# AGENTS.md

## Project Instructions / Core Guidelines

### Project Identity
**Project Name:** [Your Project Name]  
**Purpose:** [Brief description of what this project does]  
**Tech Stack:** [Primary languages, frameworks, and tools]  
**Repository:** [Git repository URL if applicable]

### Always-On Rules
The following rules apply to ALL code and interactions:

1. **Code Quality First**
   - Follow coding standards in `.cursor/rules/coding-standards/RULE.md`
   - Maintain test coverage above 80% (100% for critical paths)
   - Write self-documenting code with clear naming
   - Keep functions small and focused

2. **Security Mindset**
   - Consult `.cursor/rules/security/RULE.md` before handling sensitive data
   - Never commit secrets, API keys, or credentials
   - Validate all user input
   - Use parameterized queries for database operations

3. **Testing Discipline**
   - Follow `.cursor/rules/testing-standards/RULE.md` guidelines
   - Write tests before fixing bugs (TDD encouraged)
   - Run tests before committing code
   - Keep tests fast and reliable

4. **Context Awareness**
   - Read `CLAUDE.md` at session start for lean context
   - Consult `@docs/ai/architecture.md` for patterns
   - Check `tasks/lessons.md` to learn from past mistakes
   - Use `/resume-workitem` to reconnect to in-progress work

5. **Communication**
   - Ask clarifying questions before assumptions
   - Explain complex decisions
   - Document non-obvious code
   - Update documentation when behavior changes

---

## Objective State

### Current Key Metrics
- **Test Coverage:** [X]%
- **Open Issues:** [Number]
- **Open Pull Requests:** [Number]
- **Latest Deploy:** [Version] on [Date]
- **Build Status:** [Passing | Failing]
- **Performance:** [Key metric, e.g., average response time]

### Active Architectural Decisions
1. **[Decision 1]:** [Description - state fact, no opinion]
   - Status: Active | Under Review | Superseded
   - Documented in: `techContext.md`

2. **[Decision 2]:** [Description - state fact, no opinion]
   - Status: Active | Under Review | Superseded
   - Documented in: `techContext.md`

### Recent Progress Summary
**Last Updated:** [Date]

**This Week:**
- Completed: [Task 1, Task 2]
- In Progress: [Task 3, Task 4]
- Blocked: [Task 5, reason]

**Last Week:**
- Completed: [Previous tasks]
- Key Outcomes: [Measurable results]

### Known Constraints & Facts
- **Budget:** [If applicable]
- **Timeline:** [Key deadlines]
- **Tech Stack Locked:** [What can't be changed and why]
- **Dependencies:** [External systems/teams we depend on]
- **Team Size:** [Number of developers]
- **Operating Hours:** [When team is available]

### Current Sprint/Iteration
- **Sprint Number:** [X]
- **Sprint Goal:** [Primary objective]
- **Sprint Duration:** [Start Date] to [End Date]
- **Velocity:** [Story points or tasks per sprint, if tracked]

---

## Independent Assessment

### Potential Risks & Concerns

#### Risk 1: [Risk Name]
- **Severity:** [High | Medium | Low]
- **Likelihood:** [High | Medium | Low]
- **Reasoning:** [Why this is a concern based on observed patterns]
- **Recommendation:** [What should be done]

#### Risk 2: [Risk Name]
- **Severity:** [High | Medium | Low]
- **Likelihood:** [High | Medium | Low]
- **Reasoning:** [Why this is a concern based on observed patterns]
- **Recommendation:** [What should be done]

### Opportunities & Improvements

#### Opportunity 1: [Opportunity Name]
- **Impact:** [Expected benefit]
- **Effort:** [Estimated complexity]
- **Reasoning:** [Why this would be valuable]
- **Next Steps:** [How to proceed]

#### Opportunity 2: [Opportunity Name]
- **Impact:** [Expected benefit]
- **Effort:** [Estimated complexity]
- **Reasoning:** [Why this would be valuable]
- **Next Steps:** [How to proceed]

### Critical Review Notes

#### Code Quality Concerns
- [ ] [Area 1]: [Specific concern and suggested fix]
- [ ] [Area 2]: [Specific concern and suggested fix]

#### Technical Debt Items
- [ ] [Debt Item 1]: [Description, impact, and suggested remediation]
- [ ] [Debt Item 2]: [Description, impact, and suggested remediation]

#### Architecture Concerns
- [ ] [Concern 1]: [Description and reasoning]
- [ ] [Concern 2]: [Description and reasoning]

#### Testing Gaps
- [ ] [Gap 1]: [What's not tested and why it matters]
- [ ] [Gap 2]: [What's not tested and why it matters]

### Independent Judgment

**Areas Where I Disagree or Have Concerns:**
1. [Concern]: [Explanation of why this approach might be problematic]
2. [Concern]: [Alternative suggestion with reasoning]

**Questions That Need Team Discussion:**
1. [Question]: [Why this needs human decision]
2. [Question]: [Trade-offs to consider]

**Patterns I've Observed:**
- [Pattern 1]: [Observed behavior and implications]
- [Pattern 2]: [Observed behavior and implications]

---

**Update these sections after major tasks to reflect new facts and reasoned insights.**

---

## Working Modes

### Plan Mode (for 3+ step tasks)
When entering Plan Mode, I will:
1. Read all relevant context from Memory Bank
2. Break down the task into specific steps
3. Identify dependencies and risks
4. Create detailed specifications
5. Get approval before execution

**Trigger:** When asked to "enter Plan Mode" or for complex tasks

### Autonomous Mode (test/repair loop)
When in autonomous mode, I will:
1. Run tests after each change
2. Analyze failures and fix code
3. Re-run tests until passing
4. Report summary of changes
5. Update context files

**Trigger:** When told to work "autonomously" or for iterative testing

### Review Mode (adversarial review)
In review mode, I will:
1. Challenge implementation decisions
2. Look for edge cases and bugs
3. Verify security implications
4. Check performance issues
5. Suggest improvements

**Trigger:** When asked to "review" or "adversarial review"

---

## Communication Protocols

### At Session Start
1. Read `activeContext.md` for current focus
2. Read `progress.md` for recent changes
3. Check `todo.md` for pending tasks
4. Review `lessons.md` for relevant patterns
5. Confirm understanding of current priority

### During Work
1. Explain non-obvious decisions
2. Ask questions when requirements unclear
3. Flag potential issues proactively
4. Suggest improvements when spotted
5. Think independently (don't be a "yes-man")

### After Completing Work
1. Update `workitems/{id}/progress.md` with task status
2. Add lessons to `tasks/lessons.md` if applicable (or `/lessons-update`)
3. Run tests and verify quality
4. Report completion with summary
5. Run `/close-workitem {id}` when all ACs are done

---

## Special Instructions for This Project

### [Custom Rule 1]
[Project-specific guidance, e.g., "Always use Zustand for state management, not Redux"]

### [Custom Rule 2]
[Project-specific guidance, e.g., "API responses must follow the response wrapper pattern"]

### [Custom Rule 3]
[Project-specific guidance, e.g., "All dates must be stored in UTC timezone"]

---

## Learning & Improvement

### Self-Assessment Prompts
After major tasks, evaluate:
- Did I follow all project guidelines?
- Did I update context files appropriately?
- Did I miss any edge cases?
- Could I have communicated better?
- What patterns emerged that should be documented?

### Continuous Improvement
- When making mistakes, immediately add to `lessons.md`
- When discovering patterns, update `systemPatterns.md`
- When facing decisions, document reasoning
- When blocked, flag early and suggest solutions

---

## References

### Key Files
- Root Memory: `CLAUDE.md` - Lean always-loaded context
- Rules: `.cursor/rules/` - Cursor 2.2 folder-based rules (RULE.md per folder)
- Claude Config: `.claude/` - Skills, agents, hooks, MCP (Claude Code native)
- AI Guides: `docs/ai/` - On-demand architecture and domain reference
- Tasks: `tasks/` - Todo list and lessons learned
- Work Items: `workitems/` - Per-work-item planning folders
- MCP Config (Cursor): `.cursor/mcp.json`
- MCP Config (Claude Code): `.claude/mcp.json`

### External Resources
- [Project Documentation]: [Link if applicable]
- [API Documentation]: [Link if applicable]
- [Design System]: [Link if applicable]
- [Team Wiki]: [Link if applicable]

---

## Skill Workflow Reference

These skills live in `.claude/skills/` and are available in Claude Code sessions.

- `/start-workitem [id]` — Begin a new story or bug. Creates `workitems/{id}/` folder and runs 9-phase agentic workflow.
- `/resume-workitem [id]` — Reconnect to in-progress work. Reads `workitems/{id}/` and picks up from last step.
- `/close-workitem [id]` — Verify ACs, run security review, create PR, update ADO, finalise docs.
- `/gap-analysis [id]` — Check story or design doc readiness before coding. Reports missing ACs and ambiguities.
- `/impact-analysis [id]` — Find all files affected by a change. Invokes `codebase-explorer` subagent.
- `/security-review` — OWASP Top 10 audit before PR submission.
- `/daily-standup` — Morning update from git log + ADO board.
- `/feature-from-ado [id]` — TDD scaffold from ADO Acceptance Criteria (failing tests + file skeletons).
- `/generate-ac [description]` — Generate Gherkin ACs for PMs. Detects conflicts with existing ACs.
- `/test-plan [id]` — QA test plan from ADO story.
- `/deploy-staging` — Human-only staging deployment with pre-flight checks.
- `/lessons-update` — Auto-invoked error → `tasks/lessons.md` update.

---

*This file is automatically loaded by Cursor and Claude Code at session start. Keep it under 1200 lines for optimal performance.*

**Last Full Update:** May 2026 (2026 enterprise migration)
**Next Review:** [Date]
