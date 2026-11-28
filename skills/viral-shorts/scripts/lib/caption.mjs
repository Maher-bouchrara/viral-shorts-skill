// Read and write caption.txt (contracts/ready-folder.md).
// CLI: node caption.mjs <path/to/caption.txt> [platform]  → JSON { title, text, sections }
export const SECTIONS = ["TITLE", "DESCRIPTION", "HASHTAGS", "CREDITS", "LINKEDIN", "INSTAGRAM", "TIKTOK"];
const REQUIRED = ["TITLE", "DESCRIPTION", "HASHTAGS"];

export function parseCaption(raw) {
  const sections = {};
  let current = null;
  for (const line of raw.replace(/^﻿/, "").split(/\r?\n/)) {
    if (SECTIONS.includes(line.trim())) { current = line.trim(); sections[current] = []; continue; }
    if (current) sections[current].push(line);
  }
  for (const k of Object.keys(sections)) sections[k] = sections[k].join("\n").trim();
  const missing = REQUIRED.filter((k) => !sections[k]);
  if (missing.length) throw new Error("caption.txt is missing: " + missing.join(", "));
  if (sections.TITLE.includes("\n")) throw new Error("TITLE must be one line");
  return sections;
}

/** Full post text for one platform. */
export function textFor(sections, platform = "youtube") {
  const own = sections[platform.toUpperCase()];
  if (own) return own;
  return [sections.DESCRIPTION, sections.HASHTAGS, sections.CREDITS].filter(Boolean).join("\n\n");
}

export function formatCaption(sections) {
  return SECTIONS.filter((k) => sections[k]).map((k) => `${k}\n${sections[k].trim()}\n`).join("\n");
}

const isMain = process.argv[1] && process.argv[1].replace(/\\/g, "/").endsWith("/caption.mjs");
if (isMain) {
  const { readFileSync } = await import("node:fs");
  const s = parseCaption(readFileSync(process.argv[2], "utf8"));
  const platform = process.argv[3] || "youtube";
  console.log(JSON.stringify({ title: s.TITLE, titleLength: [...s.TITLE].length, platform, text: textFor(s, platform) }, null, 2));
}
