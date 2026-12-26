#!/usr/bin/env node
// checkpoint.mjs — tiny CLI for durable loop state (gap 03). A loop calls this after each item
// so a crash / rate-limit / closed laptop can resume instead of re-doing merged work.
//
//   node .ai/checkpoint.mjs save '<json>'   # persist a snapshot (merged JSON into checkpoint.json)
//   node .ai/checkpoint.mjs load            # print the last snapshot (or {} if none)
//   node .ai/checkpoint.mjs mark <id> done  # mark one work item complete
//   node .ai/checkpoint.mjs clear           # remove the checkpoint (run finished cleanly)

import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { checkpointPath } from "./loop-lib.mjs";

const P = checkpointPath();
const read = () => { try { return JSON.parse(readFileSync(P, "utf8")); } catch { return {}; } };
const write = (o) => writeFileSync(P, JSON.stringify(o, null, 2));

const [cmd, ...rest] = process.argv.slice(2);
switch (cmd) {
  case "save": {
    const incoming = JSON.parse(rest[0] || "{}");
    const merged = { ...read(), ...incoming, updated: new Date().toISOString() };
    write(merged);
    console.log(`checkpoint saved → ${P}`);
    break;
  }
  case "load":
    console.log(JSON.stringify(read(), null, 2));
    break;
  case "mark": {
    const [id, state = "done"] = rest;
    const cp = read();
    cp.items = cp.items || {};
    cp.items[id] = { state, at: new Date().toISOString() };
    cp.updated = new Date().toISOString();
    write(cp);
    console.log(`marked ${id} = ${state}`);
    break;
  }
  case "clear":
    if (existsSync(P)) rmSync(P);
    console.log("checkpoint cleared");
    break;
  default:
    console.error("usage: checkpoint.mjs save '<json>' | load | mark <id> [state] | clear");
    process.exit(1);
}
