#!/usr/bin/env node
// loop-budget.mjs — PreToolUse hook (matcher: .*). The exit condition the framework preaches
// but didn't practice: a token/dollar ceiling per run. MAX_ITER caps *how many* iterations;
// this caps *how expensive* they're allowed to get, which is the real 2026 exit.
//
// Reads the running totals from .ai/loop-runs/session.json (maintained by loop-log.mjs) and
// blocks the NEXT tool call once the ceiling is hit. Exit 2 = BLOCK; exit 0 = allow.
// Fails OPEN — a bookkeeping error must never wedge the agent.

import { readFileSync } from "node:fs";
import { loadSession, budgetStatus } from "../../.ai/loop-lib.mjs";

function main() {
  // Drain stdin so the harness doesn't see a broken pipe; payload unused here.
  try { readFileSync(0, "utf8"); } catch {}

  let s;
  try { s = loadSession(); } catch { process.exit(0); }
  const status = budgetStatus(s);
  if (status.over) {
    console.error(
      `loop-budget: BLOCKED — ${status.why}.\n` +
      `  Run so far: ${s.totals.toolCalls} calls, ` +
      `${s.totals.tokensIn + s.totals.tokensOut} tokens, ~$${s.totals.usd.toFixed(2)}.\n` +
      `  Raise the ceiling in .ai/loop-runs/session.json (budget.maxUsd / maxTokens) or start a fresh run, ` +
      `and confirm with a human before continuing.`
    );
    process.exit(2);
  }
  process.exit(0);
}

try { main(); } catch (e) { console.error(`[loop-budget] ${e.message}`); process.exit(0); }
