#!/usr/bin/env node
// bash-guard.mjs — PreToolUse hook (matcher: Bash).
// Blocks destructive / gate-bypassing shell commands that a loop agent might run at scale.
// A loop that runs `rm -rf` or `git push --force` on every iteration is a very bad day.
//
// Reads { tool_input: { command } } on stdin. Exit 2 = BLOCK (stderr shown to agent). Exit 0 = allow.
// Fails OPEN on a malformed payload — never block a whole run over a bad parse.

import { readFileSync } from "node:fs";

const BLOCK = [
  { re: /git\s+commit\b[^\n]*--no-verify/, why: "git commit --no-verify bypasses the verify gate — never allowed" },
  { re: /\bgit\s+push\b[^\n]*--force(?!-with-lease)/, why: "git push --force can destroy remote history; use --force-with-lease and get human approval" },
  { re: /\bgit\s+reset\s+--hard\b/, why: "git reset --hard discards uncommitted work irreversibly — confirm with a human first" },
  { re: /\brm\s+-rf?\s+(\/(?!tmp\b|private\/tmp\b)\S*|~\S*)(\s|$)/, why: "rm -rf on a system/home path is destructive — confirm with a human (/tmp is exempt)" },
  { re: /\brm\s+-rf?\s+\.(\s|$)/, why: "rm -rf . wipes the working tree — confirm with a human first" },
  { re: /\b(drop|truncate)\s+(table|database|schema)\b/i, why: "destructive SQL (DROP/TRUNCATE) needs human approval" },
  { re: /\bgit\s+worktree\s+remove\b[^\n]*--force/, why: "git worktree remove --force can drop uncommitted work in a worktree — verify it's clean first" },
];

function main() {
  let payload = {};
  try { payload = JSON.parse(readFileSync(0, "utf8") || "{}"); }
  catch { process.exit(0); }

  const cmd = payload?.tool_input?.command ?? "";
  if (!cmd) process.exit(0);

  for (const { re, why } of BLOCK) {
    if (re.test(cmd)) {
      console.error(`bash-guard: BLOCKED — ${why}\n  command: ${cmd.slice(0, 200)}`);
      process.exit(2);
    }
  }
  process.exit(0);
}

try { main(); } catch (e) { console.error(`[bash-guard] ${e.message}`); process.exit(0); }
