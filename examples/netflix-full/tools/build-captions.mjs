// Builds compositions/captions.html: burned-in word-group captions with the active word in yellow.
// Usage: node build-captions.mjs <project-dir>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
// [voice file, global start, groups as word counts]
const clips = [
  ["v2", 4.6, [4, 2]],
  ["v3", 6.6, [3, 4]],
  ["v4", 9.35, [3, 3, 3, 2]],
  ["v5", 14.75, [4, 5]],
  ["v5b", 16.85, [4, 4]],
  ["v6", 20.2, [2, 3, 3, 3, 3]],
];
const groups = [];
for (const [name, at, sizes] of clips) {
  let words = JSON.parse(readFileSync(join(dir, "assets/voice", name + ".json"), "utf8"));
  if (words.words) words = words.words;
  // "Vami" + "Guard" are transcribed as two words: join them
  const merged = [];
  for (const w of words) {
    const prev = merged[merged.length - 1];
    if (prev && prev.text === "Vami" && w.text.startsWith("Guard")) { prev.text = "Vami" + w.text; prev.end = w.end; }
    else merged.push({ ...w });
  }
  let i = 0;
  for (const n of sizes) {
    const ws = merged.slice(i, i + n); i += n;
    if (!ws.length) continue;
    groups.push(ws.map((w) => ({ text: w.text, t: +(at + w.start).toFixed(2), e: +(at + w.end).toFixed(2) })));
  }
  if (i < merged.length) throw new Error(`${name}: ${merged.length - i} words not grouped`);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
let html = "", js = "";
groups.forEach((g, gi) => {
  const start = g[0].t;
  const next = groups[gi + 1];
  const end = Math.min(next ? next[0].t : g[g.length - 1].e + 0.35, g[g.length - 1].e + 0.35);
  const dur = +(end - start).toFixed(2);
  html += `    <div id="cap${gi}" class="cap clip" data-start="${start}" data-duration="${dur}"><b>` +
    g.map((w, wi) => `<span id="cap${gi}w${wi}">${esc(w.text)}</span>`).join(" ") + `</b></div>\n`;
  js += `    tl.fromTo("#cap${gi}", { opacity: 0, y: 24, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "power3.out" }, ${start});\n`;
  g.forEach((w, wi) => {
    js += `    tl.fromTo("#cap${gi}w${wi}", { color: "#ffffff" }, { color: "#facc15", duration: 0.04 }, ${w.t});\n`;
    if (wi < g.length - 1) js += `    tl.to("#cap${gi}w${wi}", { color: "#ffffff", duration: 0.04 }, ${g[wi + 1].t});\n`;
  });
});
const total = 28.8;
const out = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    .cap { position: absolute; left: 110px; right: 170px; top: 1225px; display: flex; justify-content: center; }
    .cap b { display: inline-block; padding: 10px 26px 14px; border-radius: 22px; background: rgba(10, 10, 12, 0.86); font-family: "Archivo Black", sans-serif; font-weight: 400; font-size: 54px; line-height: 1.1; letter-spacing: -0.01em; color: #fff; white-space: nowrap; }
  </style>
  <div id="root" data-composition-id="caps" data-width="1080" data-height="1920">
${html}  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${js}    tl.to({}, { duration: ${total} }, 0);
    window.__timelines["caps"] = tl;
  </script>
</template>
`;
writeFileSync(join(dir, "compositions/captions.html"), out, "utf8");
console.log(`${groups.length} caption groups written`);
