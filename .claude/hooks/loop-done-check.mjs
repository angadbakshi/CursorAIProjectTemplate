#!/usr/bin/env node
// loop-done-check.mjs — Stop hook. Enforcement so far is all PreToolUse; this closes gap 08 by
// checking, *after* the agent thinks it's done, that the run didn't leave a mess: no leftover
// worktrees with uncommitted changes, no unpushed loop branches silently abandoned.
//
// A Stop hook that exits 2 tells the agent it's NOT actually done and feeds the reason back, so
// it can finish cleanup instead of reporting success on a dirty tree. Fails OPEN on any error —
// we never want to trap the agent in a stop loop over our own check. Also self-limits: honors
// stop_hook_active so we don't re-block an already-continued stop.

import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { root } from "../../.ai/loop-lib.mjs";

function git(args) {
  return execFileSync("git", args, { cwd: root(), stdio: ["ignore", "pipe", "ignore"] }).toString();
}

function main() {
  let payload = {};
  try { payload = JSON.parse(readFileSync(0, "utf8") || "{}"); } catch { process.exit(0); }
  if (payload?.stop_hook_active) process.exit(0);   // already continued once — don't re-trap

  const problems = [];

  // 1. Any worktree (other than the main checkout) with uncommitted changes?
  try {
    const wt = git(["worktree", "list", "--porcelain"]);
    const paths = [...wt.matchAll(/^worktree (.+)$/gm)].map((m) => m[1]);
    const main = paths[0];
    for (const p of paths.slice(1)) {
      let dirty = "";
      try {
        dirty = execFileSync("git", ["status", "--porcelain"], {
          cwd: p, stdio: ["ignore", "pipe", "ignore"],
        }).toString().trim();
      } catch { continue; }
      if (dirty) problems.push(`worktree has uncommitted changes: ${p.replace(main + "/", "")} (${dirty.split("\n").length} file(s))`);
    }
  } catch {}

  // 2. Local loop branches (fix/… or feat/…) with commits not on any remote → abandoned work?
  // Only meaningful if a remote exists. In a local-only repo, `--not --remotes` matches the whole
  // branch and every loop branch would look "abandoned" — a false positive that blocks every stop.
  try {
    const hasRemote = git(["remote"]).trim().length > 0;
    if (hasRemote) {
      const branches = git(["branch", "--format=%(refname:short)"]).split("\n").map((s) => s.trim()).filter(Boolean);
      for (const b of branches) {
        if (!/^(fix|feat)\//.test(b)) continue;
        let unpushed = "";
        try {
          // commits on b not present on any remote-tracking branch
          unpushed = git(["log", "--oneline", b, "--not", "--remotes"]).trim();
        } catch { continue; }
        if (unpushed) problems.push(`branch "${b}" has ${unpushed.split("\n").length} commit(s) not pushed to any remote`);
      }
    }
  } catch {}

  if (problems.length) {
    console.error(
      "loop-done-check: the loop is not actually clean before stopping:\n" +
      problems.map((p) => `  • ${p}`).join("\n") +
      "\n  Finish cleanup: commit or discard worktree changes, push or remove abandoned branches, " +
      "then stop. (Override by stopping again if this is intentional.)"
    );
    process.exit(2);   // tell the agent it's not done
  }
  process.exit(0);
}

try { main(); } catch (e) { console.error(`[loop-done-check] ${e.message}`); process.exit(0); }
