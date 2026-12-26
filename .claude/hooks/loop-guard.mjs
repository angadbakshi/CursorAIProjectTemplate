#!/usr/bin/env node
// loop-guard.mjs — PreToolUse hook (matcher: Edit|Write).
// The #1 loop-engineering bug: a `while` loop with no iteration cap → runaway cost.
// This hook inspects code being written and WARNS (non-blocking) when it sees an unbounded
// loop, and BLOCKS an obvious infinite loop (`while True:` / `while (true)`) with no visible break.
//
// Advisory by design: it nudges, it doesn't police style. Exit 2 blocks; exit 0 (with stderr) warns.

import { readFileSync } from "node:fs";

function newContent(input) {
  // Write → content; Edit → new_string.
  return input?.content ?? input?.new_string ?? "";
}

function main() {
  let payload = {};
  try { payload = JSON.parse(readFileSync(0, "utf8") || "{}"); }
  catch { process.exit(0); }

  const path = payload?.tool_input?.file_path ?? "";
  const code = newContent(payload?.tool_input ?? "");
  if (!/\.(py|js|mjs|ts|tsx|jsx|go|rb|rs|java)$/.test(path) || !code) process.exit(0);

  // Hard block: a literal infinite loop with no break/return anywhere in the written chunk.
  // Catches while(true|True|1), for(;;), for(;true;), and `loop {` (Rust) — gap 05.
  const infinite = /(\bwhile\s*\(?\s*(true|True|1)\s*\)?\s*[:{])|(\bfor\s*\(\s*;\s*(true)?\s*;\s*\)\s*\{)|(\bloop\s*\{)/;
  if (infinite.test(code) && !/\b(break|return|raise|throw)\b/.test(code)) {
    console.error(
      "loop-guard: BLOCKED — infinite loop (`while true` / `for(;;)` / `loop {`) with no break/return/raise in this chunk.\n" +
      "  Add an exit condition and a max_iterations guard before writing an infinite loop."
    );
    process.exit(2);
  }

  // Soft warn: an unbounded loop form with no iteration counter nearby. Honest nudge, not a fence —
  // it can't see a cap added in a later edit than the loop, and won't catch base-case-less recursion.
  const hasLoop = /(\bwhile\b|\bfor\s*\(\s*;\s*;\s*\)|\bloop\s*\{)/.test(code);
  const hasCap = /(max_iter|maxIter|max_iterations|iteration\s*<|attempts?\s*<|MAX_ITER|budget|timeout)/i.test(code);
  if (hasLoop && !hasCap) {
    console.error(
      "loop-guard: ⚠ a loop here has no visible max_iterations / budget guard.\n" +
      "  Rule 1: every unbounded loop caps its iterations. Add one if this can run unbounded.\n" +
      "  (Nudge only — this cannot see a cap in a separate edit, or catch runaway recursion.)"
    );
    // Exit 0 — warning only, does not block.
  }
  process.exit(0);
}

try { main(); } catch (e) { console.error(`[loop-guard] ${e.message}`); process.exit(0); }
