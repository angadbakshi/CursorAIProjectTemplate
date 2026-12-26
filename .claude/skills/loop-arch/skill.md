---
name: loop-arch
description: Map the complete architecture of a repository. Generate dependency graphs, module hierarchies, data flow, and component relationships. Output as interactive docs + queryable JSON. Triggers on "show me the architecture", "map the codebase structure", "architecture diagram", "how does this system fit together".
---

# Architecture Loop

## Purpose
You're dropped into an unknown system. This skill generates a **complete, queryable architecture map** — the what, how it connects, and why it's shaped that way. Output: a structured artifact (diagram + JSON) that answers "what are the major components?" and "how do they talk?"

This is the **architecture discovery** pattern: single-pass analysis (no iteration), high-level abstraction, bounded scope, and human-readable + machine-parseable output.

## Scope & Guardrails
- **Single-pass, read-only.** No edits, no loops, no iteration — just analysis.
- **Bounded:** analyze up to **MAX_FILES = 500** (looser than `/loop-discover`; architecture is higher-level). If the repo is huge, stratified-sample: cap 30 files per top-level directory.
- **Timeout:** hard stop at 10 minutes of analysis. Incomplete maps are better than hung runs.
- **Output:** a single structured artifact (`.ai/architecture.json` + HTML diagram) saved, not appended to kanban.

## The analysis (order matters)

### 1. Orientation (5 min max)
Read:
- `README.md`, `ARCHITECTURE.md`, `docs/*.md` (if they exist)
- Package manifests: `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `pom.xml`, etc.
- `.claude/`, `.ai/` (if loop-workflow is in use)

Extract and report:
- **Project name, language(s), framework(s)**
- **High-level purpose** (one sentence)
- **Tech stack** (runtime, major deps, architecture pattern)
- **Entry points** (main file(s), server startup, CLI command)

### 2. Module / Package Structure (3 min max)
Scan the directory tree at depth 1-3:
- Identify major folders (src/, lib/, services/, components/, etc.)
- For each top-level module:
  - What does it do? (scan its README if it has one, or the first 20 lines of main file)
  - What files does it contain? (count, list top 5)
  - What does it depend on? (internal deps: other modules; external deps: from package manifest)

Output a **hierarchy** (nested tree):
```
root/
├── core/          # The runtime / kernel
│   ├── scheduler.ts
│   ├── types.ts
│   └── [3 more]
├── hooks/         # User-provided hooks
│   ├── bash-guard.mjs
│   └── [4 more]
└── skills/        # Agentic skill templates
    ├── loop-discover/
    └── [6 more]
```

### 3. Dependency Graph (3 min max)
Build a **connection map**: which modules talk to which?

For each module found in step 2:
- Scan `import`/`require`/`use` statements (top 30 lines, or first 5 files in the module)
- Extract **internal** deps (imports from other modules in the repo)
- Extract **external** deps (third-party; reference from package manifest)

Output as a **graph adjacency list** (JSON):
```json
{
  "core": { "imports": ["types"], "external": ["node:fs"] },
  "hooks": { "imports": ["core"], "external": ["node:child_process"] }
}
```

### 4. Data Flow & State (2 min max)
Identify **how data moves** through the system:
- What's the input? (user prompt, file, API call, event)
- What's the processing pipeline? (which modules touch the data, in order)
- What's the output? (result, side effect, persisted state)
- Where's state stored? (memory, files, database, network)

Express as a **flow diagram** (plain text or ASCII):
```
User Input
    ↓
[Parser] → [Analyzer] → [Formatter]
                ↓
         [State: .ai/]
                ↓
            Output Artifact
```

### 5. Integration Points & APIs (2 min max)
List **the boundaries** — where this system talks to the outside world:
- **Inbound APIs:** what can call into this? (CLI, SDK, hooks, events)
- **Outbound APIs:** what does this call? (GitHub, LLM, filesystem, external tools)
- **Persistence:** where does it read/write? (files, env, config, database)

Output as a table:
```
| Layer | Type | Example |
|-------|------|---------|
| Inbound | CLI | /loop-discover |
| Inbound | Hooks | PreToolUse |
| Outbound | GitHub | gh issue create |
| Outbound | LLM | Claude Code API |
| Persistence | Files | .ai/loop-runs/session.json |
```

### 6. Architecture Decision Record (1 min max)
Summarize **the why**:
- **Pattern:** (e.g., "hook + skill separation for safety")
- **Constraints:** (e.g., "must work offline except for GitHub")
- **Key tradeoffs:** (e.g., "fail-open on errors; minimal deps")
- **Extensibility:** how do users add to this? (write new skills, add hooks)

## Output Format

Save to `.ai/architecture.json`:
```json
{
  "project": {
    "name": "loop-workflow",
    "description": "Agentic loop framework",
    "languages": ["JavaScript", "Markdown"],
    "entryPoints": [".claude/settings.json", ".ai/loop-patterns.md"]
  },
  "modules": {
    "hooks": { "purpose": "...", "files": [...], "depends_on": [...] },
    "skills": { "purpose": "...", "files": [...], "depends_on": [...] }
  },
  "dependencies": {
    "internal": {"hooks": ["core"], "skills": ["core"]},
    "external": {"node:fs": ["hooks", "skills"], "node:child_process": ["hooks"]}
  },
  "dataFlow": [
    { "from": "user", "to": "skill", "via": "CLI" },
    { "from": "skill", "to": "hook", "via": "tool call" },
    { "from": "hook", "to": "state", "via": ".ai/loop-runs/" }
  ],
  "integrationPoints": {
    "inbound": ["CLI", "hooks"],
    "outbound": ["GitHub", "git", "filesystem"],
    "persistence": [".ai/loop-runs/", "env vars"]
  },
  "decisions": {
    "pattern": "hook + skill separation",
    "extensibility": "write new skills in .claude/skills/"
  }
}
```

Generate an **HTML/Markdown diagram** and display it:
- A visual dependency graph (boxes + arrows)
- A module tree (nested, collapsible)
- A data-flow diagram (swim lanes or sequence style)
- A summary table of integrations

Output both as **one artifact** (so the user can read/share it) and **save the JSON** to `.ai/architecture.json` (so other tools can query it).

## Example invocation
```
/loop-arch
```

## Example output
```
✓ Architecture analysis complete.

Project: loop-workflow (JavaScript)
Modules: 7 (hooks × 1, skills × 6, core × 1)
Dependencies: internal 8, external 4 (node:fs, node:child_process, …)
Data flow: user → CLI → skill → hook → state (.ai/loop-runs/)

Artifact saved:
  - .ai/architecture.json (queryable)
  - Diagram (interactive HTML view below)
```

## Guardrails (same as /loop-discover)
- **Read-only.** No edits, no commits.
- **Bounded:** MAX_FILES = 500; stratified sample if needed.
- **Timeout:** 10 min hard stop.
- **Budget:** respects `loop-budget.mjs` token ceiling.
