// Creates shorts/<slug>/project (video) and project/cover (thumbnail) from the templates,
// with the skill's sounds and music and the product's logos.
// Usage: node new-short.mjs <product-id> <slug>   → JSON { ok, project, cover }
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";
import { SKILL_DIR, paths, readJson, writeJson, output } from "./lib/workspace.mjs";

const [productId, slug] = process.argv.slice(2);
if (!productId || !slug) { output({ ok: false, error: "usage: new-short.mjs <product-id> <slug>" }, false); process.exit(); }

const productDir = paths.product(productId);
const profile = readJson(join(productDir, "profile.json"));
if (profile.status !== "approved") { output({ ok: false, error: `profile "${productId}" is not approved yet` }, false); process.exit(); }

const shortDir = paths.short(slug);
const project = join(shortDir, "project");
if (existsSync(join(project, "index.html"))) { output({ ok: false, error: `${project} already exists` }, false); process.exit(); }

const T = join(SKILL_DIR, "templates", "project");
cpSync(T, project, { recursive: true });
mkdirSync(join(project, "compositions"), { recursive: true });
mkdirSync(join(project, "assets", "voice"), { recursive: true });
// sound effects are not in the repo (Pixabay licence): fetch them from HyperFrames once
if (!existsSync(join(SKILL_DIR, "assets", "sfx", "pop.mp3"))) execSync(`node "${join(SKILL_DIR, "scripts", "fetch-sfx.mjs")}"`, { stdio: "ignore" });
cpSync(join(SKILL_DIR, "assets", "sfx"), join(project, "assets", "sfx"), { recursive: true, filter: (s) => !s.endsWith(".md") });
cpSync(join(SKILL_DIR, "assets", "music"), join(project, "assets", "music"), { recursive: true, filter: (s) => !s.endsWith(".md") });

// product logos → assets/brand, under the neutral names the blocks use
const brand = join(project, "assets", "brand");
mkdirSync(brand, { recursive: true });
const ext = (p) => p.slice(p.lastIndexOf("."));
const logos = {
  "product-logo": profile.logo, "product-logo-on-light": profile.logoOnLight, "product-icon": profile.icon,
  "product-icon-3d": profile.icon3d || profile.icon, "maker-logo": profile.maker?.logo, "maker-logo-stacked": profile.maker?.logoStacked,
};
for (const [name, rel] of Object.entries(logos)) if (rel && existsSync(join(productDir, rel))) cpSync(join(productDir, rel), join(brand, name + ext(rel)));

const html = readFileSync(join(project, "index.html"), "utf8").replace("{{TITLE}}", `${profile.name}: ${slug}`);
writeFileSync(join(project, "index.html"), html, "utf8");

// thumbnail sub-project
const cover = join(project, "cover");
mkdirSync(cover, { recursive: true });
for (const f of ["hyperframes.json", "package.json"]) cpSync(join(T, f), join(cover, f));
cpSync(join(T, "assets", "icons"), cover, { recursive: true });
if (profile.maker?.logo && existsSync(join(productDir, profile.maker.logo))) cpSync(join(productDir, profile.maker.logo), join(cover, "maker-logo" + ext(profile.maker.logo)));

const shortFile = join(shortDir, "short.json");
const short = readJson(shortFile, { slug, product: productId });
writeJson(shortFile, { ...short, slug, product: productId, state: short.state || "idea-picked", createdAt: short.createdAt || new Date().toISOString() });

output({ ok: true, project, cover, blocks: join(SKILL_DIR, "templates", "blocks") });
