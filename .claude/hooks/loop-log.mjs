#!/usr/bin/env node
// loop-log.mjs — PostToolUse hook (matcher: .*). The audit trail: one structured line per tool
// call in .ai/loop-runs/metrics.jsonl, plus running token/dollar totals in session.json (which
// loop-budget.mjs reads to enforce the ceiling). This is what lets you reconstruct why a parallel
// run half-failed after the fact.
//
// Token counts: the PostToolUse payload carries usage on some harness versions and not others,
// so we read it if present and otherwise estimate from output size. Never blocks — always exit 0.

import { readFileSync } from "node:fs";
import { recordCall } from "../../.ai/loop-lib.mjs";

function main() {
  let payload = {};
  try { payload = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }

  const tool = payload?.tool_name ?? payload?.tool ?? "";
  // Prefer real usage if the harness provides it; else estimate ~4 chars/token.
  const usage = payload?.usage ?? payload?.tool_response?.usage ?? {};
  const resultStr = typeof payload?.tool_response === "string"
    ? payload.tool_response
    : JSON.stringify(payload?.tool_response ?? "");
  // Input dominates cost in agentic loops (big file reads). When the harness omits usage, estimate
  // input from the tool_input size too — otherwise tokensIn stays 0 and the $ budget under-counts
  // several-fold. Approximate, but keeps the ceiling honest rather than blind on that side.
  const inputStr = JSON.stringify(payload?.tool_input ?? "");
  const tokensIn = Number(usage.input_tokens) || Math.ceil((inputStr.length || 0) / 4);
  const tokensOut = Number(usage.output_tokens) || Math.ceil((resultStr.length || 0) / 4);

  const note = tool === "Bash" ? (payload?.tool_input?.command ?? "").slice(0, 80) : "";

  try { recordCall({ tool, tokensIn, tokensOut, note }); } catch {}
  process.exit(0);
}

try { main(); } catch { process.exit(0); }
