// History log of all shorts (workspace history.jsonl, one JSON object per line).
// Usage:
//   node history.mjs recent [--n 5] [--product id]   → last entries, newest first
//   node history.mjs add '<json>' | @entry.json        → validate and append (or update same slug)
//   node history.mjs report                            → spread of themes, hooks, angles, avatars
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { paths, output } from "./lib/workspace.mjs";
import { validateHistoryEntry } from "./lib/schema.mjs";

export function readHistory() {
  const file = paths.history();
  if (!existsSync(file)) return [];
  return readFileSync(file, "utf8").split(/\r?\n/).filter((l) => l.trim()).map((l) => JSON.parse(l));
}

export function writeEntry(entry) {
  const problems = validateHistoryEntry(entry);
  if (problems.length) throw new Error("Invalid history entry: " + problems.join("; "));
  const all = readHistory().filter((e) => e.slug !== entry.slug);
  all.push(entry);
  all.sort((a, b) => a.date.localeCompare(b.date));
  writeFileSync(paths.history(), all.map((e) => JSON.stringify(e)).join("\n") + "\n", "utf8");
  return entry;
}

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : fallback;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isMain) {
  const cmd = process.argv[2];
  try {
    if (cmd === "recent") {
      const n = Number(arg("--n", 5));
      const product = arg("--product");
      const list = readHistory().filter((e) => !product || e.product === product).reverse().slice(0, n);
      output({ count: list.length, entries: list });
    } else if (cmd === "add") {
      // accepts inline JSON or @path/to/entry.json (easier from PowerShell)
      const raw = process.argv[3] || "";
      const json = raw.startsWith("@") ? readFileSync(raw.slice(1), "utf8") : raw;
      output({ ok: true, entry: writeEntry(JSON.parse(json.replace(/^﻿/, ""))) });
    } else if (cmd === "report") {
      const all = readHistory();
      const tally = (k) => all.reduce((m, e) => ((m[e[k]] = (m[e[k]] || 0) + 1), m), {});
      const withRet = (a) => all.filter((e) => typeof e.retention === "number" && (a ? e.avatar !== "none" : e.avatar === "none"));
      const avg = (l) => (l.length ? +(l.reduce((s, e) => s + e.retention, 0) / l.length).toFixed(1) : null);
      output({
        total: all.length, themes: tally("theme"), hookTypes: tally("hookType"), angles: tally("angle"), avatars: tally("avatar"),
        retention: { withAvatar: avg(withRet(true)), withoutAvatar: avg(withRet(false)), note: "add 'retention' (% watched) to entries from platform analytics" },
      });
    } else {
      output({ ok: false, error: "usage: history.mjs recent|add|report" }, false);
    }
  } catch (e) {
    output({ ok: false, error: e.message }, false);
  }
}
