# Cursor AI Project Template

A production-ready project structure template for high-velocity agentic development with Cursor AI and Claude Code. This template implements 2026 enterprise best practices for packaging and distributing project intelligence, enabling AI to act as a fully context-aware contributor to your codebase.

## 🚀 What This Template Provides

This template combines **Cursor 2.2 native features** with **Claude Code native config** to create an optimal AI-assisted development environment for enterprise teams:

- **CLAUDE.md** — Lean root memory (loads every session, under 500 tokens)
- **Folder-based Rules** — Cursor 2.2 `RULE.md` format with proper frontmatter
- **Claude Code Skills** — 12 workflow skills (`/start-workitem`, `/security-review`, etc.)
- **Lifecycle Hooks** — Automated safety, formatting, audit, and progress updates
- **Subagents** — `codebase-explorer` and `ado-analyst` for autonomous analysis
- **Work Item Folders** — Per-ADO-item planning docs for full session reconstruction
- **MCP Integration** — Separate configs for Cursor (`.cursor/mcp.json`) and Claude Code (`.claude/mcp.json`)

## 📁 Project Structure

```
your-project/
│
├── CLAUDE.md                       ← Root memory (lean, facts only — loads every session)
├── CLAUDE.local.md                 ← Personal overrides (gitignored)
├── AGENTS.md                       ← Cross-tool agent rules (Cursor + Claude Code)
├── .gitignore                      ← Includes Claude Code-specific ignores
│
├── .claude/                        ← Claude Code native config
│   ├── settings.json               ← Team hooks (PreToolUse, PostToolUse, Stop, SessionStart)
│   ├── mcp.json                    ← Claude Code MCP format
│   │
│   ├── skills/                     ← 12 workflow skills
│   │   ├── start-workitem/         ← 9-phase agentic work item workflow
│   │   ├── resume-workitem/        ← Session reconstruction from workitems/{id}/
│   │   ├── close-workitem/         ← AC verification + PR creation
│   │   ├── feature-from-ado/       ← TDD scaffold from ADO Acceptance Criteria
│   │   ├── gap-analysis/           ← Story readiness check
│   │   ├── impact-analysis/        ← Blast radius analysis
│   │   ├── security-review/        ← OWASP Top 10 audit
│   │   ├── test-plan/              ← QA test plan from ADO story
│   │   ├── generate-ac/            ← Gherkin AC generator for PMs
│   │   ├── deploy-staging/         ← Human-in-the-loop staging deploy
│   │   ├── daily-standup/          ← Morning update from git + ADO
│   │   └── lessons-update/         ← Auto-invoked error → lessons.md
│   │
│   ├── agents/                     ← Subagent definitions
│   │   ├── codebase-explorer.md    ← Read-only blast radius explorer
│   │   └── ado-analyst.md          ← ADO work item reader + synthesiser
│   │
│   └── hooks/                      ← Lifecycle enforcement scripts
│       ├── block-dangerous-commands.sh
│       ├── format-and-lint.sh
│       ├── audit-log.sh
│       ├── session-init.sh
│       └── update-progress.sh
│
├── .cursor/                        ← Cursor 2.2 config
│   ├── rules/
│   │   ├── core/RULE.md            ← Always Apply (stack identity + universal rules)
│   │   ├── coding-standards/RULE.md  ← Auto Attached (*.ts, *.cs, *.py, etc.)
│   │   ├── security/RULE.md        ← Agent Requested (auth, data access, secrets)
│   │   ├── testing-standards/RULE.md ← Auto Attached (*.spec.*, *Tests*)
│   │   └── workflow/RULE.md        ← Agent Requested (branch naming, PR process)
│   └── mcp.json                    ← Cursor-format MCP (separate from .claude/)
│
├── docs/
│   └── ai/                         ← On-demand reference (load with @docs/ai/...)
│       ├── architecture.md         ← System patterns, modules, data flow
│       ├── domain-glossary.md      ← Business domain terms and rules
│       ├── tech-context.md         ← Stack versions, infra decisions, env vars
│       ├── feature-template.md     ← Workflow for implementing new features
│       └── testing-guide.md        ← AI-assisted TDD workflow guide
│
├── tasks/
│   ├── todo.md                     ← Current sprint tasks (checkbox format)
│   └── lessons.md                  ← Permanent error log (institutional knowledge)
│
├── workitems/                      ← Per-work-item planning folders
│   ├── README.md                   ← Explains the work item folder structure
│   └── .gitkeep
│
├── frontend/
│   └── CLAUDE.md                   ← Lazy-loaded frontend context
│
└── backend/
    └── CLAUDE.md                   ← Lazy-loaded backend context
```

## 🚀 Quick Start — 2026 Edition

### 1. Open Claude Code in your project
```bash
cd your-project
claude
```

### 2. Customise CLAUDE.md with your project facts
Fill in: build commands, tech stack, "always do X" rules.
Keep it under 500 tokens — it loads every session.

### 3. Configure MCP servers in .claude/mcp.json
Enable azure-devops, azure, playwright, or github as needed.
Set your PAT in environment variables (never hardcode).

### 4. Start your first work item
```
/start-workitem
```
Claude Code will show your assigned ADO items and run the full 9-phase workflow autonomously.

### 5. Resume work the next day
```
/resume-workitem ADO-1234
```
Claude Code reads `workitems/ADO-1234/` and picks up exactly where you left off.

## 🎯 Quick Start — Cursor (Classic)

### 1. Customise core files

**CLAUDE.md** — Fill in your project facts (build commands, stack, always-on rules)

**`.cursor/rules/core/RULE.md`** — Update with your project's identity and non-negotiable rules

### 2. Configure MCP Servers

Edit `.cursor/mcp.json` to enable the integrations you need:
```json
{
  "servers": {
    "azure-devops": {
      "env": {
        "AZURE_DEVOPS_ORG": "your-org-name"
      }
    }
  }
}
```

### 3. Fill in docs/ai/ files
- `docs/ai/architecture.md` — Your actual architecture patterns
- `docs/ai/domain-glossary.md` — Your business domain terms
- `docs/ai/tech-context.md` — Your tech stack decisions

## 🔄 Migration from v1

The original template used:
- `.cursor/memory/` — the community Memory Bank pattern
- Flat `.mdc` rule files
- No Claude Code native config

**What changed in the 2026 enterprise structure:**

| v1 (Original) | v2 (2026 Enterprise) | Why |
|--------------|---------------------|-----|
| `.cursor/memory/*.md` | `CLAUDE.md` + `docs/ai/*.md` | Lean always-loaded context vs on-demand reference |
| Flat `.mdc` files | `RULE.md` in folders | Cursor 2.2 native format |
| No Claude Code config | `.claude/` directory | Claude Code native skills, hooks, agents |
| No work item tracking | `workitems/{id}/` folders | Full session reconstruction |

**Migrated content:**
- `.cursor/memory/systemPatterns.md` → `docs/ai/architecture.md`
- `.cursor/memory/techContext.md` → `docs/ai/tech-context.md`
- `.cursor/memory/productContext.md` → `docs/ai/domain-glossary.md`
- `.cursor/memory/*.md` → distilled into `CLAUDE.md`
- `.cursor/rules/coding-standards.mdc` → `.cursor/rules/coding-standards/RULE.md`
- `.cursor/rules/security.mdc` → `.cursor/rules/security/RULE.md`
- `.cursor/rules/testing.mdc` → `.cursor/rules/testing-standards/RULE.md`

The `.cursor/memory/` files are archived (not deleted) for 30 days as a reference.

## 🧠 Core Components

### CLAUDE.md — Root Memory
Loads automatically every session. Keep it lean (under 500 tokens):
- One-sentence project description
- Build commands
- 5-7 non-negotiable always-on rules
- Architecture shorthand (2-4 lines)
- Links to `@docs/ai/` for full detail

### .cursor/rules/ — Cursor 2.2 Rules
Folder-based format with RULE.md and frontmatter:
```yaml
# Always Apply — loads for every request (keep tiny)
---
description: Core rules — always loaded
alwaysApply: true
---

# Auto Attached — loads when matching files are in context
---
description: Coding standards for TypeScript/C# files
alwaysApply: false
globs: ["**/*.ts", "**/*.cs"]
---

# Agent Requested — AI loads when description matches the task
---
description: >
  Security constraints — use when writing authentication,
  authorization, or any code touching user data or sessions.
alwaysApply: false
---
```

### .claude/skills/ — Claude Code Workflow Skills
12 skills that define agentic workflows. Invoke with `/skill-name`:
- `/start-workitem` — Full 9-phase workflow: gap analysis → impact analysis → TDD → PR
- `/resume-workitem` — Reconstructs context from `workitems/{id}/` folder
- `/close-workitem` — AC verification, security review, PR creation, ADO update
- `/security-review` — OWASP Top 10 audit on changed files
- `/daily-standup` — Morning update from git log + ADO board
- And 7 more — see `AGENTS.md` Skill Workflow Reference section

### workitems/ — Per-Work-Item Planning
Every work item gets a folder with planning documents:
```
workitems/ADO-1234/
  README.md           ← work item summary + ACs
  plan.md             ← step-by-step implementation plan
  progress.md         ← running session log
  files-changed.md    ← list of all modified files
  test-results.md     ← test run history
```
Use `/resume-workitem ADO-1234` to reconstruct full context next session.

## 🔒 Security Notes

- `CLAUDE.local.md` is gitignored — use for personal overrides only
- Store all secrets in environment variables — never hardcode in MCP configs
- `.claude/hooks/block-dangerous-commands.sh` blocks force-pushes to protected branches
- `.claude/hooks/audit-log.sh` logs all tool use to `~/.claude/audit/{date}.jsonl`
- See `.cursor/rules/security/RULE.md` for full OWASP Top 10 checklist

## ⚠️ Next Steps After Cloning

1. **Edit `CLAUDE.md`** — Fill in YOUR project's build commands and always-on rules
2. **Edit `docs/ai/architecture.md`** — Add your actual architecture patterns
3. **Edit `docs/ai/domain-glossary.md`** — Add your domain terms
4. **Edit `docs/ai/tech-context.md`** — Add your tech stack details
5. **Configure `.claude/mcp.json`** — Add your ADO org name and set `AZURE_DEVOPS_PAT` env var
6. **Test the workflow** — Run `claude` then `/start-workitem` to test end-to-end

## 📝 Version History

- **v2.0.0** — 2026 Enterprise Structure (this version)
  - CLAUDE.md lean root memory (replaces Memory Bank pattern)
  - `.claude/` directory with 12 skills, 2 subagents, 5 hooks
  - Cursor 2.2 folder-based RULE.md format
  - `workitems/` per-work-item planning folders
  - Separate MCP configs for Cursor and Claude Code
  - `.gitignore` with Claude Code-specific ignores

- **v1.0.0** — Original template release
  - Memory Bank structure (`.cursor/memory/`)
  - AGENTS.md configuration
  - Flat `.mdc` rules
  - MCP integration templates

---

*This template is maintained by the community. Adapt it to your needs and share your improvements.*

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
