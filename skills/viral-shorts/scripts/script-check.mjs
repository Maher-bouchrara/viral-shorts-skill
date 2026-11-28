// Checks shorts/<slug>/script.json against the timing rules in references/script.md.
// Usage: node script-check.mjs <short-slug>   → JSON { ok, duration, productStartPct, problems[] }
import { join } from "node:path";
import { paths, readJson, output } from "./lib/workspace.mjs";
import { validateScript } from "./lib/schema.mjs";

const slug = process.argv[2];
if (!slug) { output({ ok: false, problems: ["usage: script-check.mjs <short-slug>"] }, false); process.exit(); }
const s = readJson(join(paths.short(slug), "script.json"));
const problems = validateScript(s);
const beats = s.beats || [];
const WPS = 2.9; // words per second we allow (Kokoro at speed 1.1 speaks ~2.7)

let duration = 0, productStart = null;
if (beats.length) {
  duration = beats[beats.length - 1].end;
  const first = beats[0];
  if (first.start !== 0) problems.push("beat 1 must start at 0 s");
  if (first.role !== "hook") problems.push("beat 1 must be the hook");
  if (first.end > 3) problems.push(`hook ends at ${first.end} s: must end by 3 s`);
  if (duration > 40) problems.push(`total ${duration} s: maximum is 40 s`);
  beats.forEach((b, i) => {
    if (i > 0 && Math.abs(b.start - beats[i - 1].end) > 0.01) problems.push(`beat ${i + 1} starts at ${b.start} s but beat ${i} ends at ${beats[i - 1].end} s`);
    const len = b.end - b.start;
    const needMotion = Math.ceil(len / 3);
    if (len > 3 && (b.motion || []).length < needMotion) problems.push(`beat ${i + 1} is ${len.toFixed(1)} s: list at least ${needMotion} motions`);
    const words = (b.voice || "").trim().split(/\s+/).filter(Boolean).length;
    if (words / len > WPS) problems.push(`beat ${i + 1}: ${words} words in ${len.toFixed(1)} s is too fast — cut words or lengthen`);
    if (/\d/.test(b.onScreen || "") && b.role !== "ending" && !b.source && /\d{2,}|%/.test(b.onScreen)) {
      if (!beats.some((x) => x.source && x.start <= b.start)) problems.push(`beat ${i + 1} shows a number: add "source" (e.g. "Spotify, 2025")`);
    }
  });
  const p = beats.find((b) => b.isProduct);
  if (!p) problems.push("no product beat");
  else {
    productStart = p.start;
    if (p.start < 0.7 * duration) problems.push(`product starts at ${p.start} s = ${Math.round((100 * p.start) / duration)}%: must be ≥ 70% (≥ ${(0.7 * duration).toFixed(1)} s)`);
  }
}
const ok = problems.length === 0;
output({ ok, slug, duration, productStartPct: productStart == null ? null : Math.round((100 * productStart) / duration), problems }, ok);
