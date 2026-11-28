// Checks a product profile: required fields, asset files exist, no key-like strings.
// Usage: node profile-check.mjs <product-id>   → JSON { ok, problems[], missing[] }
import { existsSync } from "node:fs";
import { join } from "node:path";
import { paths, readJson, output } from "./lib/workspace.mjs";
import { validateProfile } from "./lib/schema.mjs";

const id = process.argv[2];
if (!id) { output({ ok: false, problems: ["usage: profile-check.mjs <product-id>"] }, false); process.exit(); }

const dir = paths.product(id);
const file = join(dir, "profile.json");
if (!existsSync(file)) { output({ ok: false, problems: [`no profile at ${file}`] }, false); process.exit(); }
const profile = readJson(file);

const problems = validateProfile(profile);
const missing = [];
for (const rel of [profile.logo, ...(profile.screens || [])].filter(Boolean)) {
  if (!existsSync(join(dir, rel))) missing.push(rel);
}
if (!profile.screens?.length) missing.push("screens: no real screenshots yet");
if (profile.id && profile.id !== id) problems.push(`id "${profile.id}" does not match folder "${id}"`);

// Secrets scan: anything that looks like a key, token or password in the profile text
const SECRET = [
  /sk-[A-Za-z0-9]{20,}/, /ghp_[A-Za-z0-9]{20,}/, /AKIA[0-9A-Z]{16}/, /xox[bap]-[A-Za-z0-9-]{10,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /password\s*[:=]\s*\S+/i, /\b[A-Za-z0-9_\-]{40,}\b/,
];
const text = JSON.stringify(profile);
for (const re of SECRET) if (re.test(text)) problems.push(`possible secret matching ${re} — remove it`);

const ok = problems.length === 0 && missing.length === 0;
output({ ok, product: id, status: profile.status, problems, missing }, ok);
