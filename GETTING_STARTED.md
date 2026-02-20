# Getting Started - Quick Setup Guide

## ⚡ 5-Minute Setup

### Step 1: Customize AGENTS.md (2 minutes)

Open `AGENTS.md` and fill in:

```markdown
### Project Identity
**Project Name:** My Awesome Project
**Purpose:** A web app that helps users manage tasks
**Tech Stack:** React, TypeScript, Node.js, PostgreSQL
```

### Step 2: Fill Memory Bank Basics (2 minutes)

**`.cursor/memory/projectbrief.md`**
```markdown
## Vision
Build a modern task management app for remote teams

## Core Features
1. Task creation and assignment
2. Real-time collaboration
3. Project dashboards
```

**`.cursor/memory/techContext.md`**
```markdown
### Technology Stack
- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, PostgreSQL
- **Hosting:** Vercel (frontend), Railway (backend)
```

### Step 3: Configure MCP (30 seconds)

Edit `.cursor/mcp.json` - update the filesystem path:

```json
{
  "mcpServers": {
    "filesystem": {
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/actual/path/to/your/project"]
    }
  }
}
```

### Step 4: Start Your First Session (30 seconds)

Open Cursor AI and try this prompt:

```
@AGENTS.md Hello! I've just set up the project structure. 
Please confirm you can see the project context and summarize what you understand about this project.
```

## ✅ Verification Checklist

After setup, verify:

- [ ] AGENTS.md has your project name and tech stack
- [ ] Memory Bank files have at least basic information
- [ ] MCP filesystem path points to your project
- [ ] AI can read and summarize your project context
- [ ] AI follows rules from `.cursor/rules/*.mdc`

## 🎯 Your First Tasks

### 1. Document Your Current State

**Prompt:**
```
Help me document current project state:
1. Review existing codebase (if any)
2. Update @systemPatterns.md with patterns you observe
3. Update @activeContext.md with current status
4. Create initial task list in @todo.md
```

### 2. Implement Your First Feature

**Prompt:**
```
@new-feature.md @AGENTS.md
Enter Plan Mode. I want to implement [your first feature].
Create a detailed plan following the new-feature workflow.
```

### 3. Set Up Testing

**Prompt:**
```
@testing-guide.md
Help me set up the testing infrastructure:
1. Configure test framework (Jest/Vitest)
2. Create first test following @testing.mdc
3. Set up test scripts in package.json
4. Demonstrate the autonomous test/repair loop
```

## 📚 Key Concepts to Understand

### The Memory Bank
Your AI's "long-term memory" - context that persists across sessions.

**Update these regularly:**
- `activeContext.md` - After each work session
- `progress.md` - When tasks complete
- `lessons.md` - When you learn something important

### AGENTS.md Sections

**Project Instructions** (you maintain)
- Core rules that don't change often
- Project identity and stack

**Objective State** (AI updates)
- Current metrics and facts
- Progress summaries
- Constraints

**Independent Assessment** (AI updates)  
- AI's critical thinking
- Risks and opportunities
- Independent judgments

### Working Modes

**Plan Mode** - For complex tasks (3+ steps)
```
Enter Plan Mode for [task description]
```

**Autonomous Mode** - For test/repair loops
```
Autonomously run tests and fix until passing
```

**Review Mode** - For quality checks
```
Perform adversarial review of [code/feature]
```

## 🔄 Daily Workflow

### Morning (Session Start)
```
@AGENTS.md @activeContext.md @progress.md
Start of day check-in:
1. What's the current priority?
2. Any blockers from yesterday?
3. What should I focus on today?
```

### During Work
Use @ to reference relevant context:
- `@systemPatterns.md` - When implementing features
- `@coding-standards.mdc` - When writing code
- `@testing.mdc` - When writing tests
- `@lessons.md` - When encountering issues

### Evening (Session End)
```
End of day wrap-up:
1. Update @activeContext.md with today's progress
2. Update @progress.md with completed tasks
3. Add any lessons to @lessons.md
4. Note priorities for tomorrow
```

## 💡 Pro Tips

### Effective Prompting
```
# ❌ Vague
"Make the app better"

# ✅ Specific with context
"@systemPatterns.md @coding-standards.mdc
Refactor the UserService class to follow our repository pattern.
Ensure it maintains 100% test coverage."
```

### Context Efficiency
```
# Reference multiple files at once
@activeContext.md @systemPatterns.md @techContext.md
```

### Autonomous Workflows
```
# Let AI work independently
"Autonomously implement [feature] following all project guidelines.
Run tests after each step and fix any failures.
Update context files when done."
```

## 🚨 Common Pitfalls to Avoid

### ❌ Don't: Let context files go stale
Update `activeContext.md` and `progress.md` regularly

### ✅ Do: Make updating context part of your workflow
```
After completing work:
1. Update @progress.md
2. Update @activeContext.md  
3. Add lessons to @lessons.md if applicable
```

### ❌ Don't: Ignore the lessons.md file
Past mistakes contain valuable knowledge

### ✅ Do: Reference lessons when facing similar issues
```
@lessons.md
Have we solved authentication issues before?
```

### ❌ Don't: Work without a plan on complex tasks
Leads to over-engineering or missing requirements

### ✅ Do: Use Plan Mode for anything with 3+ steps
```
Enter Plan Mode for [complex task]
```

## 🎓 Learning Path

### Week 1: Foundation
- ✅ Set up all template files
- ✅ Document current project state
- ✅ Complete one feature using new-feature.md workflow
- ✅ Update context files consistently

### Week 2: Advanced Workflows
- ✅ Use Plan Mode for complex features
- ✅ Enable autonomous test/repair loops
- ✅ Try adversarial review mode
- ✅ Configure additional MCP servers

### Week 3: Optimization
- ✅ Refine your AGENTS.md based on experience
- ✅ Add custom rules to `.cursor/rules/`
- ✅ Build up lessons.md with patterns
- ✅ Measure time savings

### Month 2+: Mastery
- ✅ Fully autonomous for standard tasks
- ✅ AI handles most context updates
- ✅ Team members onboarded to template
- ✅ Contributing improvements back

## 🆘 Getting Help

### AI Not Understanding Context?
```
@AGENTS.md
List all the context files you have access to and summarize each one.
```

### Rules Not Being Followed?
```
@coding-standards.mdc @security.mdc @testing.mdc
Confirm you understand these rules and will apply them.
```

### Need to Reset?
```
Clear your understanding of this project and re-read:
@AGENTS.md @projectbrief.md @systemPatterns.md
Confirm what you now understand.
```

## 📈 Measuring Success

Track these metrics to see the impact:

- **Time to Context** - How long to get AI up to speed? (Target: <1 min)
- **Context Accuracy** - Does AI understand project correctly? (Target: 95%+)
- **Autonomy Level** - How much can AI do independently? (Target: 70%+)
- **Time Savings** - Minutes saved per feature? (Target: 20-40 min)
- **Mistake Prevention** - Using lessons.md? (Track frequency)

## 🎉 You're Ready!

You now have everything you need to start high-velocity agentic development.

**Next Steps:**
1. Complete the 5-minute setup above
2. Try your first AI session
3. Implement your first feature
4. Update this guide with your own learnings

**Remember:**
- Keep context files current
- Use Plan Mode for complex work
- Let AI work autonomously when possible
- Build institutional knowledge in lessons.md

Happy coding! 🚀

---

*Have questions or improvements? Add them to this guide as you learn.*
