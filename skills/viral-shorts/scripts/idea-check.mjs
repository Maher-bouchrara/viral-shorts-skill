// Checks a short's ideas.json: exactly 3 valid ideas, distinct, and no repeat of the last short.
// Usage: node idea-check.mjs <short-slug>   → JSON { ok, problems[] }
import { join } from "node:path";
import { paths, readJson, output } from "./lib/workspace.mjs";
import { validateIdea } from "./lib/schema.mjs";
import { readHistory } from "./history.mjs";

const slug = process.argv[2];
if (!slug) { output({ ok: false, problems: ["usage: idea-check.mjs <short-slug>"] }, false); process.exit(); }

const file = join(paths.short(slug), "ideas.json");
const doc = readJson(file);
const ideas = doc.ideas || [];
const problems = [];

if (ideas.length !== 3) problems.push(`need exactly 3 ideas, found ${ideas.length}`);
ideas.forEach((idea, i) => validateIdea(idea).forEach((m) => problems.push(`idea ${i + 1}: ${m}`)));

// the 3 ideas must differ from each other
for (const k of ["hook", "angle", "theme"]) {
  const vals = ideas.map((x) => (x[k] || "").toLowerCase());
  if (new Set(vals).size !== vals.length) problems.push(`the 3 ideas share the same ${k}: make them different`);
}

// no repeat of the previous short of this product (FR-002)
const last = readHistory().filter((e) => e.product === doc.product && e.slug !== slug).pop();
if (last) {
  ideas.forEach((idea, i) => {
    if (idea.angle === last.angle) problems.push(`idea ${i + 1}: angle "${idea.angle}" was used by the last short (${last.slug})`);
    if (idea.theme === last.theme && idea.hookType === last.hookType)
      problems.push(`idea ${i + 1}: theme + hook type "${idea.theme}/${idea.hookType}" repeat the last short (${last.slug})`);
  });
}

const ok = problems.length === 0;
output({ ok, slug, lastShort: last ? { slug: last.slug, angle: last.angle, theme: last.theme, hookType: last.hookType } : null, problems }, ok);
