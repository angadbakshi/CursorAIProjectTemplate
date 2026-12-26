// loop-lib.mjs — shared state for the loop-workflow hooks.
// Hooks are stateless one-shot processes, so anything that must persist across tool calls
// (budget spent, iteration log, checkpoint, concurrency count) lives on disk here.
//
// Layout, all under <root>/.ai/loop-runs/:
//   session.json     current run: id, started, budget config, running totals, concurrency
//   metrics.jsonl    one line per tool call (append-only) — the queryable audit trail
//   checkpoint.json  last durable snapshot a loop wrote (for resume)
//
// Everything fails OPEN: if state can't be read/written, hooks must not block the agent over
// their own bookkeeping. Budget/concurrency *limits* are the only things that intentionally block.

import { readFileSync, writeFileSync, mkdirSync, existsSync, appendFileSync } from "node:fs";
import { join } from "node:path";

// Resolve repo root from $CLAUDE_PROJECT_DIR (set by Claude Code for hooks) or cwd.
export function root() {
  return process.env.CLAUDE_PROJECT_DIR || process.cwd();
}
function dir() {
  const d = join(root(), ".ai", "loop-runs");
  try { mkdirSync(d, { recursive: true }); } catch {}
  return d;
}
const sessionPath = () => join(dir(), "session.json");
const metricsPath = () => join(dir(), "metrics.jsonl");
export const checkpointPath = () => join(dir(), "checkpoint.json");

// ── config (overridable via .ai/loop-runs/session.json "budget" or env) ──
// Rough price for the running model; a ceiling, not an accountant. Override in session.json.
export const DEFAULTS = {
  maxTokens: Number(process.env.LOOP_MAX_TOKENS) || 2_000_000,   // ~2M tokens/run
  maxUsd: Number(process.env.LOOP_MAX_USD) || 20,                // $20/run
  usdPerMTokIn: 3,                                               // $/million input tokens
  usdPerMTokOut: 15,                                             // $/million output tokens
  maxConcurrentWorktrees: Number(process.env.LOOP_MAX_WORKTREES) || 3, // Rule 2
};

function readJson(p, fallback) {
  try { return JSON.parse(readFileSync(p, "utf8")); } catch { return fallback; }
}
function writeJson(p, obj) {
  try { writeFileSync(p, JSON.stringify(obj, null, 2)); return true; } catch { return false; }
}

export function loadSession() {
  const s = readJson(sessionPath(), null);
  if (s) return s;
  // lazily start a session on first hook call
  const fresh = {
    id: `run-${new Date().toISOString().replace(/[:.]/g, "-")}`,
    started: new Date().toISOString(),
    budget: { ...DEFAULTS },
    totals: { toolCalls: 0, tokensIn: 0, tokensOut: 0, usd: 0 },
    concurrency: { worktrees: 0 },
  };
  writeJson(sessionPath(), fresh);
  return fresh;
}
export function saveSession(s) { return writeJson(sessionPath(), s); }

// Estimate USD from token totals using the session's price config.
export function estimateUsd(totals, budget) {
  const b = budget || DEFAULTS;
  return (totals.tokensIn / 1e6) * b.usdPerMTokIn + (totals.tokensOut / 1e6) * b.usdPerMTokOut;
}

// Record one tool call into totals + the metrics ledger. Returns the updated session.
export function recordCall({ tool = "", tokensIn = 0, tokensOut = 0, note = "" } = {}) {
  const s = loadSession();
  s.totals.toolCalls += 1;
  s.totals.tokensIn += tokensIn;
  s.totals.tokensOut += tokensOut;
  s.totals.usd = estimateUsd(s.totals, s.budget);
  saveSession(s);
  try {
    appendFileSync(metricsPath(), JSON.stringify({
      t: new Date().toISOString(), tool, tokensIn, tokensOut,
      usd: Number(s.totals.usd.toFixed(4)), note,
    }) + "\n");
  } catch {}
  return s;
}

// Is the running budget blown? Returns { over:false } or { over:true, why }.
export function budgetStatus(s = loadSession()) {
  const b = s.budget || DEFAULTS;
  const tok = s.totals.tokensIn + s.totals.tokensOut;
  if (tok >= b.maxTokens) return { over: true, why: `token budget exhausted: ${tok} ≥ ${b.maxTokens}` };
  if (s.totals.usd >= b.maxUsd) return { over: true, why: `dollar budget exhausted: $${s.totals.usd.toFixed(2)} ≥ $${b.maxUsd}` };
  return { over: false };
}

// Concurrency accounting for worktrees (Rule 2), driven by parsing git worktree commands.
export function worktreeDelta(cmd) {
  if (/\bgit\s+worktree\s+add\b/.test(cmd)) return +1;
  if (/\bgit\s+worktree\s+remove\b/.test(cmd)) return -1;
  return 0;
}
