// Builds compositions/captions.html (burned-in captions, active word yellow, dark pill) from a groups file.
// Usage: node captions.mjs <project-dir> [groups.json]
// groups.json: { "total": 29.6, "top": 1225, "groups": [ { "text": "Everyone wants to see", "start": 3.4, "end": 4.44 }, … ] }
// Group times come from `hyperframes transcribe`; words inside a group light up evenly unless
// "words": [{ "text", "start" }] is given. Captions use the script's wording, not the transcript's.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
const spec = JSON.parse(readFileSync(process.argv[3] || join(dir, "captions.json"), "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
let html = "", js = "";
spec.groups.forEach((g, gi) => {
  const words = g.words || (() => {
    const parts = g.text.split(/\s+/);
    const step = (g.end - g.start) / parts.length;
    return parts.map((text, i) => ({ text, start: +(g.start + i * step).toFixed(2) }));
  })();
  const next = spec.groups[gi + 1];
  const end = Math.min(next ? next.start : g.end + 0.35, g.end + 0.35);
  html += `    <div id="cap${gi}" class="cap clip" data-start="${g.start}" data-duration="${+(end - g.start).toFixed(2)}"><b>` +
    words.map((w, wi) => `<span id="cap${gi}w${wi}">${esc(w.text)}</span>`).join(" ") + `</b></div>\n`;
  js += `    tl.fromTo("#cap${gi}", { opacity: 0, y: 24, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.12, ease: "power3.out" }, ${g.start});\n`;
  words.forEach((w, wi) => {
    js += `    tl.fromTo("#cap${gi}w${wi}", { color: "#ffffff" }, { color: "#facc15", duration: 0.04 }, ${w.start});\n`;
    if (wi < words.length - 1) js += `    tl.to("#cap${gi}w${wi}", { color: "#ffffff", duration: 0.04 }, ${words[wi + 1].start});\n`;
  });
});
const out = `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    .cap { position: absolute; left: 110px; right: 170px; top: ${spec.top || 1225}px; display: flex; justify-content: center; }
    .cap b { display: inline-block; padding: 10px 26px 14px; border-radius: 22px; background: rgba(10, 10, 12, 0.86); font-family: "Archivo Black", sans-serif; font-weight: 400; font-size: 54px; line-height: 1.1; letter-spacing: -0.01em; color: #fff; white-space: nowrap; }
  </style>
  <div id="root" data-composition-id="caps" data-width="1080" data-height="1920">
${html}  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${js}    tl.to({}, { duration: ${spec.total} }, 0);
    window.__timelines["caps"] = tl;
  </script>
</template>
`;
writeFileSync(join(dir, "compositions/captions.html"), out, "utf8");
console.log(JSON.stringify({ ok: true, groups: spec.groups.length }));
