import assert from "node:assert/strict";
// Run: node scripts/test/lib.test.mjs (uses the real workspace settings.json)
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const lib = join(dirname(fileURLToPath(import.meta.url)), "..", "lib");
const { validateSettings, validateScript, validateIdea, validateProfile } = await import(pathToFileURL(lib + "/schema.mjs"));
const { advance, canPost } = await import(pathToFileURL(lib + "/state.mjs"));
const { readJson, paths } = await import(pathToFileURL(lib + "/workspace.mjs"));

// real settings file is valid
assert.deepEqual(validateSettings(readJson(paths.settings())), []);
// Kokoro + German is rejected
const script = { durationTarget: 29, engine: "hyperframes", language: "de", voice: { tool: "kokoro", id: "af_heart" }, beats: [{ start: 0, end: 2, onScreen: "NETFLIX", isProduct: false }] };
assert.ok(validateScript(script).some((m) => m.includes("Kokoro has no de")));
assert.deepEqual(validateScript({ ...script, language: "en" }), []);
// brand fact without source is rejected
assert.ok(validateIdea({ hook: "Netflix", hookType: "brand-fact", angle: "ai-paste", theme: "dark-cinematic", avatar: "none", ending: "x", fact: "29.5M" }).some((m) => m.startsWith("source")));
// empty profile lists many problems
assert.ok(validateProfile({}).length > 10);
// approvals cannot be skipped
assert.throws(() => advance({ state: "scripted" }, "script-approved"), /approval/);
assert.equal(advance({ state: "scripted", scriptApprovedAt: "2026-11-27" }, "script-approved").state, "script-approved");
assert.throws(() => advance({ state: "idea-picked" }, "built"), /Cannot go/);
assert.equal(canPost({ state: "copy-ready" }), false);
assert.equal(canPost({ state: "copy-ready", posting: { approvedAt: "x" } }), true);
console.log("all 10 checks passed");
