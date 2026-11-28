// Quality gates for a built short (constitution I–IV). Writes short.json "gates".
// Usage: node gates.mjs <slug> [video.mp4]   (default video: the newest project/renders/*.mp4)
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { paths, readJson, writeJson, output } from "./lib/workspace.mjs";
import { hfJson, findings, loudness } from "./lib/hf.mjs";

const [slug, videoArg] = process.argv.slice(2);
if (!slug) { output({ ok: false, error: "usage: gates.mjs <slug> [video]" }, false); process.exit(); }
const dir = paths.short(slug);
const project = join(dir, "project");

const script = readJson(join(dir, "script.json"), null);
const check = findings(hfJson("check", project));
const errors = check.filter((f) => f.severity === "error");

let video = videoArg;
if (!video) {
  const r = join(project, "renders");
  const mp4 = existsSync(r) ? readdirSync(r).filter((f) => f.endsWith(".mp4")).map((f) => join(r, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs) : [];
  video = mp4[0];
}
const loud = video ? loudness(hfJson(`audio "${video}"`, project)) : null;

const beats = script?.beats || [];
const duration = beats.length ? beats[beats.length - 1].end : null;
const product = beats.find((b) => b.isProduct);
const gates = {
  checkErrors: errors.length,
  lufs: loud?.lufsIntegrated ?? null,
  truePeak: loud?.truePeakDb ?? null,
  productStart: product && duration ? +(product.start / duration).toFixed(3) : null,
  hookAtZero: beats[0]?.start === 0 && beats[0]?.role === "hook",
  safeZoneWarnings: check.filter((f) => f.code === "outside_safe_zone").length,
  video: video || null,
  checkedAt: new Date().toISOString(),
};
const problems = [];
if (gates.checkErrors) problems.push(`${gates.checkErrors} check errors: ${errors.slice(0, 3).map((e) => e.code).join(", ")}`);
if (!video) problems.push("no rendered video found");
if (gates.lufs != null && (gates.lufs < -16.5 || gates.lufs > -13.5)) problems.push(`loudness ${gates.lufs} LUFS outside −16…−14 (deliver.mjs can level it)`);
if (gates.truePeak != null && gates.truePeak > -1) problems.push(`true peak ${gates.truePeak} dBTP above −1`);
if (gates.productStart != null && gates.productStart < 0.7) problems.push(`product starts at ${Math.round(gates.productStart * 100)}%, must be ≥ 70%`);
if (!gates.hookAtZero) problems.push("script beat 1 must be the hook at 0 s");

const shortFile = join(dir, "short.json");
writeJson(shortFile, { ...readJson(shortFile, { slug }), gates });
const ok = problems.length === 0;
output({ ok, slug, gates, problems }, ok);
