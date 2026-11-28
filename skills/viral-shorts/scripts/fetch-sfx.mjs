// Copies the sound effects bundled with HyperFrames (Pixabay Content License) into a folder.
// They are not stored in this repo because Pixabay does not allow redistributing the raw files.
// Usage: node fetch-sfx.mjs [targetDir]   (default: the skill's assets/sfx)
import { existsSync, readdirSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { execSync } from "node:child_process";
import { SKILL_DIR, output } from "./lib/workspace.mjs";

const target = process.argv[2] || join(SKILL_DIR, "assets", "sfx");
const WANT = { "typing.mp3": "typing.mp3", "click.mp3": "click-soft.mp3", "whoosh-short.mp3": "whoosh-short.mp3",
  "pop.mp3": "pop.mp3", "impact-bass-1.mp3": "impact-bass-1.mp3", "error.mp3": "error.mp3",
  "sparkle.mp3": "sparkle.mp3", "chime.mp3": "chime.mp3" };

function findBundled() {
  const caches = [join(process.env.LOCALAPPDATA || "", "npm-cache", "_npx"), join(homedir(), ".npm", "_npx")];
  for (const c of caches) {
    if (!existsSync(c)) continue;
    for (const d of readdirSync(c)) {
      const p = join(c, d, "node_modules", "hyperframes", "dist", "skills", "media-use", "audio", "assets", "sfx");
      if (existsSync(join(p, "pop.mp3"))) return p;
    }
  }
  return null;
}

let src = findBundled();
if (!src) { execSync("npx --yes hyperframes@0.9.99 --version", { stdio: "ignore" }); src = findBundled(); }
if (!src) { output({ ok: false, error: "HyperFrames bundled sound effects not found; run `npx hyperframes@0.9.99 --version` once and retry" }, false); process.exit(); }

mkdirSync(target, { recursive: true });
const copied = [];
for (const [name, from] of Object.entries(WANT)) {
  if (existsSync(join(src, from))) { copyFileSync(join(src, from), join(target, name)); copied.push(name); }
}
output({ ok: copied.length === Object.keys(WANT).length, from: src, to: target, copied });
