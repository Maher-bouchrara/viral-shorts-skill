// Thin wrapper around the pinned HyperFrames CLI.
import { execSync } from "node:child_process";

export const HF = "npx --yes hyperframes@0.9.99";

/** Run a HyperFrames command with --json in a folder; returns the parsed JSON (last JSON object in stdout). */
export function hfJson(args, cwd) {
  let out;
  try {
    out = execSync(`${HF} ${args} --json`, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    out = e.stdout || ""; // check exits non-zero when it finds errors but still prints JSON
  }
  const start = out.indexOf("{");
  if (start === -1) throw new Error(`hyperframes ${args}: no JSON output`);
  return JSON.parse(out.slice(start, out.lastIndexOf("}") + 1));
}

/** All findings from a `check --json` report. */
export function findings(report) {
  const all = [];
  for (const v of Object.values(report)) if (v && Array.isArray(v.findings)) all.push(...v.findings);
  return all;
}

/** Loudness block from an `audio --json` report. */
export function loudness(report) {
  return report.items?.[0]?.loudness || null;
}
