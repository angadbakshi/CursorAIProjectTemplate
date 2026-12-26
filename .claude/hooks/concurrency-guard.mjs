#!/usr/bin/env node
// concurrency-guard.mjs — PreToolUse hook (matcher: Bash). Promotes Rule 2 (cap fan-out) from
// prose in a skill into code the LLM can't talk past. Counts live git worktrees and blocks a
// `git worktree add` that would exceed the cap (default 3, from loop-lib DEFAULTS/session).
//
// Ground truth is `git worktree list` (actual state on disk), not a counter we maintain — so it
// stays correct even across sessions/crashes. Exit 2 = BLOCK; exit 0 = allow. Fails OPEN.

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { loadSession, root } from "../../.ai/loop-lib.mjs";

function liveWorktrees() {
  // Each worktree is one "worktree <path>" line; subtract 1 for the main checkout.
  try {
    const out = execFileSync("git", ["worktree", "list", "--porcelain"], {
      cwd: root(), stdio: ["ignore", "pipe", "ignore"],
    }).toString();
    const n = (out.match(/^worktree /gm) || []).length;
    return Math.max(0, n - 1);
  } catch { return 0; }
}

function main() {
  let payload = {};
  try { payload = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
  const cmd = payload?.tool_input?.command ?? "";
  if (!/\bgit\s+worktree\s+add\b/.test(cmd)) process.exit(0);   // only guard fan-out

  let cap = 3;
  try { cap = loadSession().budget.maxConcurrentWorktrees ?? 3; } catch {}

  const current = liveWorktrees();
  if (current >= cap) {
    console.error(
      `concurrency-guard: BLOCKED — ${current} worktree(s) already active, cap is ${cap} (Rule 2).\n` +
      `  Finish/clean an existing worktree (git worktree remove …) before adding another, ` +
      `or raise budget.maxConcurrentWorktrees in .ai/loop-runs/session.json.`
    );
    process.exit(2);
  }
  process.exit(0);
}

try { main(); } catch (e) { console.error(`[concurrency-guard] ${e.message}`); process.exit(0); }
