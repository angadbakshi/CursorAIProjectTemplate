# Cursor AI Project Template

A production-ready project structure template for high-velocity agentic development with Cursor AI. This template implements best practices for packaging and distributing project intelligence, enabling AI to act as a fully context-aware contributor to your codebase.

## 🚀 What This Template Provides

This template combines **Cursor's native features** with **community-proven patterns** to create an optimal AI-assisted development environment:

- **Memory Bank** - External brain for project context and history
- **Modular Rules** - Scoped AI guidance with `.mdc` files
- **Agent Configuration** - Structured reasoning with Objective State and Independent Assessment
- **Task Management** - Progress tracking and lessons learned
- **AI Workflow Guides** - Templates for common development tasks
- **MCP Integration** - Pre-configured Model Context Protocol servers

## 📁 Project Structure

```
your-project/
├── .cursor/
│   ├── memory/                   # "External Brain" (Memory Bank)
│   │   ├── projectbrief.md       # High-level vision and core features
│   │   ├── productContext.md     # Business logic and requirements
│   │   ├── systemPatterns.md     # Architecture and design patterns
│   │   ├── techContext.md        # Technical specs and decisions
│   │   ├── activeContext.md      # Current focus and recent work
│   │   └── progress.md           # Ongoing task tracking
│   ├── rules/                    # Modular AI guidance (.mdc files)
│   │   ├── coding-standards.mdc  # Project-specific conventions
│   │   ├── security.mdc          # Sensitive data handling rules
│   │   └── testing.mdc           # Testing standards and practices
│   └── mcp.json                  # MCP server configurations
├── docs/
│   └── ai/                       # AI-specific onboarding manuals
│       ├── new-feature.md        # Templates for standard workflows
│       └── testing-guide.md      # Best practices for testing loop
├── tasks/                        # Active task management
│   ├── todo.md                   # Checklist with progress tracking
│   └── lessons.md                # Living log of past AI mistakes/fixes
├── AGENTS.md                     # Agent behavior and reasoning patterns
└── README.md                     # This file
```

## 🎯 Quick Start

### 1. Copy This Template

```bash
# Clone or download this template
git clone [template-url] your-project-name
cd your-project-name

# Remove template git history (optional)
rm -rf .git
git init
```

### 2. Customize Core Files

Fill in the placeholder content in these key files:

**AGENTS.md** - Define your project identity and guidelines
```markdown
### Project Identity
**Project Name:** Your Actual Project Name
**Purpose:** What your project does
**Tech Stack:** React, Node.js, PostgreSQL, etc.
```

**Memory Bank Files** (`.cursor/memory/`)
- `projectbrief.md` - Your project vision and features
- `productContext.md` - Your business requirements
- `systemPatterns.md` - Your architecture and patterns
- `techContext.md` - Your technology decisions

### 3. Configure MCP Servers

Edit `.cursor/mcp.json` to enable the integrations you need:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/your/project/path"]
    }
  }
}
```

Remove `"disabled": true` from servers you want to use and add your API keys.

### 4. Customize Rules

Edit the `.mdc` files in `.cursor/rules/` to match your project's standards:

- `coding-standards.mdc` - Your naming conventions, code style, etc.
- `security.mdc` - Your security requirements
- `testing.mdc` - Your testing approach

### 5. Start Development

Open your project in Cursor AI and start a new chat:

```
@AGENTS.md I'm ready to start development. 
Please read the project context and confirm understanding.
```

The AI will automatically load your configuration and be ready to work within your project's guidelines.

## 🧠 Core Components Explained

### AGENTS.md - Agent Configuration

The heart of your AI setup. It's automatically loaded by Cursor at session start and contains:

**Project Instructions** - Always-on rules and guidelines  
**Objective State** - Facts, metrics, current status (updated by AI)  
**Independent Assessment** - AI's reasoned judgments and concerns  
**Working Modes** - Plan Mode, Autonomous Mode, Review Mode  

**Why it works:**
- Native auto-loading by Cursor (no @-references needed)
- Single source of truth (prevents fragmentation)
- Structured reasoning (separates facts from judgments)
- Token efficient (one file, ~800-1200 lines)

### Memory Bank (.cursor/memory/)

Your project's "external brain" - persistent context that survives across sessions:

- **projectbrief.md** - The "why" - vision, goals, stakeholders
- **productContext.md** - The "what" - features, requirements, workflows
- **systemPatterns.md** - The "how" - architecture, patterns, integrations
- **techContext.md** - The "with what" - stack, tools, decisions
- **activeContext.md** - The "now" - current work, blockers, discoveries
- **progress.md** - The "done" - completed tasks, velocity, metrics

### Rules (.cursor/rules/)

Modular, scoped AI guidance using `.mdc` files:

```markdown
---
description: Security guidelines
globs: ["**/*.ts", "**/*.js"]
alwaysApply: true
---

# Your rules here
```

**Features:**
- Frontmatter metadata for targeting specific files
- Can be enabled/disabled per rule
- More powerful than legacy `.cursorrules`

### Task Management (tasks/)

- **todo.md** - Current task list with priorities and status
- **lessons.md** - Knowledge base of mistakes and solutions

The AI should update these after completing work.

## 📊 Advanced Agentic Workflows

### The 5-Step Workflow

**1. Context Initialization (10-15 seconds)**
```
@activeContext.md @progress.md
What should I focus on today?
```

**2. Plan Mode (for 3+ step tasks)**
```
Enter Plan Mode. I need to implement [feature].
See @productContext.md for requirements.
```

**3. Parallel Execution**
```
Work on these concurrently:
1. Implementation (@systemPatterns.md for patterns)
2. Unit tests (@testing.mdc for standards)
3. Documentation updates
```

**4. Autonomous Test/Repair Loop**
```
Autonomously run tests and fix failures until all pass:
npm test [file]
```

**5. State Synchronization**
```
Update project state:
- Mark task complete in @progress.md
- Update @activeContext.md with next priorities
- Add lessons to @lessons.md if applicable
```

### Example: Implementing a New Feature

```
@new-feature.md @AGENTS.md
I want to add user authentication.
Requirements:
- JWT tokens
- Email/password login
- Refresh token rotation
- Role-based access

Enter Plan Mode and create a detailed implementation plan.
```

The AI will:
1. Read your project context
2. Create a step-by-step plan
3. Implement following your patterns
4. Write tests per your standards
5. Update all context files
6. Report completion

## 🔧 MCP Integrations

Pre-configured Model Context Protocol servers:

### Filesystem (enabled by default)
Access project files for reading/writing

### Git (enabled by default)
Git operations and repository information

### Postgres (optional)
Direct database queries - configure with your connection string

### Browserbase (optional)
Browser automation for testing - requires API key

### Firecrawl (optional)
Web scraping and data extraction - requires API key

**To enable optional servers:**
1. Remove `"disabled": true` from `.cursor/mcp.json`
2. Add your API keys to the `env` section
3. Restart Cursor

## 📈 Expected Impact

Based on user reports, teams using this structure see:

- **20-40 minutes saved per feature** - Less time providing context
- **50%+ faster complex workflows** - Parallel agent execution
- **Fewer repeated mistakes** - lessons.md prevents rework
- **Better code consistency** - Persistent rules and patterns

## 🎓 Learning Resources

### Included Guides (docs/ai/)

**new-feature.md** - Step-by-step workflow for implementing features  
**testing-guide.md** - How to use AI for test-driven development

### Usage Tips

**Start each session:**
```
@AGENTS.md @activeContext.md
Confirm project context and current priorities.
```

**When stuck:**
```
@lessons.md
Have we solved something similar before?
```

**Before implementing:**
```
@systemPatterns.md @techContext.md
What patterns should I follow?
```

**For complex decisions:**
```
Enter Plan Mode and provide multiple approaches with trade-offs.
```

## 🔒 Security Notes

- `.cursor/mcp.json` may contain sensitive credentials - add to `.gitignore` if needed
- Never commit API keys or secrets
- See `security.mdc` for comprehensive guidelines
- Consider using environment variables for MCP credentials

## 🛠 Customization

### Adding New Rules

Create a new `.mdc` file in `.cursor/rules/`:

```markdown
---
description: API endpoint conventions
globs: ["**/api/**/*.ts"]
alwaysApply: false
---

# Your rules here
```

### Adding Memory Bank Files

Create additional context files in `.cursor/memory/` as needed:
- `apiDesign.md` - API conventions
- `deployment.md` - Deployment procedures
- `troubleshooting.md` - Common issues

Reference them with `@` in prompts.

### Modifying AGENTS.md

Keep it under 1200 lines for optimal performance. Split into sections:
- Project Instructions (stable, rarely changes)
- Objective State (updated frequently by AI)
- Independent Assessment (AI's critical thinking)

## 🤝 Contributing to This Template

This template is based on community best practices. Improvements welcome:

1. Fork the template
2. Make improvements
3. Share back with the community

## 📝 Version History

- **v1.0.0** - Initial template release
  - Memory Bank structure
  - AGENTS.md configuration
  - .mdc rules support
  - MCP integration templates
  - AI workflow guides

---

## 🚀 Ready to Start?

1. ✅ Customize AGENTS.md with your project details
2. ✅ Fill in Memory Bank files with your context
3. ✅ Update .mdc rules to match your standards
4. ✅ Configure MCP servers you'll use
5. ✅ Open Cursor and start your first AI session

**First prompt to try:**
```
@AGENTS.md I'm starting a new session. 
Please:
1. Confirm you've loaded project context
2. Summarize current priorities from @activeContext.md
3. Check @todo.md for pending tasks
4. Suggest what to work on next
```

Welcome to high-velocity agentic development! 🎯

---

*This template is maintained by the community. Adapt it to your needs and share your improvements.*
