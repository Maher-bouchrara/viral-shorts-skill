// Fills ready/<slug>/ with exactly video.mp4, thumbnail.jpg, caption.txt (contracts/ready-folder.md).
// Levels the audio to about −15 LUFS without letting the true peak go above −1 dBTP.
// Usage: node deliver.mjs <slug> <rendered.mp4> <cover.png> <caption.txt>
import { mkdirSync, readFileSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";
import { workspaceDir, output } from "./lib/workspace.mjs";
import { hfJson, loudness } from "./lib/hf.mjs";
import { parseCaption } from "./lib/caption.mjs";

const [slug, video, cover, caption] = process.argv.slice(2);
if (!slug || !video || !cover || !caption) { output({ ok: false, error: "usage: deliver.mjs <slug> <rendered.mp4> <cover.png> <caption.txt>" }, false); process.exit(); }

const sections = parseCaption(readFileSync(caption, "utf8")); // throws if the format is wrong
if ([...sections.TITLE].length > 60) { output({ ok: false, error: `TITLE is ${[...sections.TITLE].length} characters, max 60` }, false); process.exit(); }

const ready = join(workspaceDir(), "ready", slug);
mkdirSync(ready, { recursive: true });
for (const f of readdirSync(ready)) if (!["video.mp4", "thumbnail.jpg", "caption.txt"].includes(f)) rmSync(join(ready, f), { recursive: true });

const before = loudness(hfJson(`audio "${video}"`, ready));
const TARGET = -15;
let gain = before ? TARGET - before.lufsIntegrated : 0;
if (before) gain = Math.min(gain, -1.1 - before.truePeakDb); // keep true peak ≤ −1.1
gain = Math.round(gain * 10) / 10;
const out = join(ready, "video.mp4");
// a plain gain cannot reach the target when the peak is the limit (quiet recorded voices): use loudnorm then
const needLoudnorm = before && before.lufsIntegrated + gain < -16;
const af = needLoudnorm ? `-af "loudnorm=I=${TARGET}:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k`
  : Math.abs(gain) >= 0.2 ? `-af "volume=${gain}dB" -c:a aac -b:a 192k` : "-c:a copy";
execSync(`ffmpeg -y -loglevel error -i "${video}" -c:v copy ${af} "${out}"`);
execSync(`ffmpeg -y -loglevel error -i "${cover}" -q:v 2 "${join(ready, "thumbnail.jpg")}"`);
writeFileSync(join(ready, "caption.txt"), readFileSync(caption, "utf8"), "utf8");
const after = loudness(hfJson(`audio "${out}"`, ready));

const files = readdirSync(ready).sort();
const ok = files.join(",") === "caption.txt,thumbnail.jpg,video.mp4" && after && after.truePeakDb <= -1 && after.lufsIntegrated >= -16.5;
output({ ok, ready, files, title: sections.TITLE, gainDb: gain, lufs: after?.lufsIntegrated, truePeak: after?.truePeakDb }, ok);
