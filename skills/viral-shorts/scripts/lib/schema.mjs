// Validators for every workspace file (see specs/001-viral-shorts-skill/data-model.md).
// Each validator returns a list of problems; an empty list means valid.

export const ENUMS = {
  hookType: ["brand-fact", "pop-culture", "what-if", "stat-shock", "myth-bust", "story", "use-case"],
  theme: ["dark-cinematic", "light-ui", "editorial-paper", "3d-scene", "avatar"],
  avatar: ["none", "3d", "mascot"],
  engine: ["hyperframes", "onetake"],
  voiceTool: ["kokoro", "heygen"],
  language: ["en", "de", "fr", "ar"],
  profileStatus: ["draft", "approved"],
  historyStatus: ["rendered", "scheduled", "posted", "failed"],
  platform: ["youtube", "instagram", "tiktok", "linkedin"],
};
const KOKORO_LANGS = ["en", "fr"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const hex = (v) => typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v);

function need(problems, obj, key, test, msg) {
  if (!test(obj?.[key])) problems.push(`${key}: ${msg}`);
}
function oneOf(problems, obj, key, list) {
  if (!list.includes(obj?.[key])) problems.push(`${key}: must be one of ${list.join(", ")}`);
}

export function validateSettings(s) {
  const p = [];
  need(p, s, "postsPerWeek", (v) => Number.isInteger(v) && v > 0, "positive integer");
  if (!Array.isArray(s?.slots) || !s.slots.length) p.push("slots: at least one slot");
  else s.slots.forEach((x, i) => {
    if (!DAYS.includes(x.day)) p.push(`slots[${i}].day: one of ${DAYS.join(", ")}`);
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time || "")) p.push(`slots[${i}].time: HH:MM`);
  });
  need(p, s, "timezone", isStr, "IANA name, e.g. Europe/Berlin");
  need(p, s?.uploadPost, "user", isStr, "Upload-Post profile name");
  const lim = s?.uploadPost?.monthlyLimit;
  if (!(lim === null || (Number.isInteger(lim) && lim > 0))) p.push("uploadPost.monthlyLimit: integer or null");
  for (const k of ["postUrl", "platformsUrl"]) need(p, s?.n8n, k, (v) => /^https:\/\//.test(v || ""), "https URL");
  need(p, s?.n8n, "tokenEnv", (v) => /^[A-Z][A-Z0-9_]*$/.test(v || ""), "env var NAME (never the token)");
  return p;
}

export function validateProfile(pr) {
  const p = [];
  need(p, pr, "id", (v) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v || ""), "kebab-case");
  for (const k of ["name", "problem", "audience"]) need(p, pr, k, isStr, "required");
  need(p, pr, "oneLiner", (v) => isStr(v) && v.trim().split(/\s+/).length <= 15, "required, ≤ 15 words");
  need(p, pr, "features", (v) => Array.isArray(v) && v.length >= 3 && v.length <= 6, "3–6 real features");
  need(p, pr, "screens", (v) => Array.isArray(v), "list of screenshot paths");
  for (const c of ["primary", "accent", "ink", "paper"]) need(p, pr?.colors, c, hex, "#rrggbb");
  need(p, pr, "logo", isStr, "path in assets/");
  need(p, pr, "voice", isStr, "Kokoro voice id, e.g. af_heart");
  need(p, pr, "closingLines", (v) => Array.isArray(v) && v.length >= 1 && v.length <= 3, "1–3 lines");
  // cta is optional: empty text/url means "no link yet, end on the closing line"
  if (pr?.cta?.url && !/^https?:\/\//.test(pr.cta.url)) p.push("cta.url: http(s) URL or empty");
  need(p, pr, "sources", (v) => Array.isArray(v) && v.length > 0, "what the profile was built from");
  oneOf(p, pr, "status", ENUMS.profileStatus);
  return p;
}

export function validateIdea(i) {
  const p = [];
  for (const k of ["hook", "angle", "ending"]) need(p, i, k, isStr, "required");
  oneOf(p, i, "hookType", ENUMS.hookType);
  oneOf(p, i, "theme", ENUMS.theme);
  oneOf(p, i, "avatar", ENUMS.avatar);
  if (i?.hookType === "brand-fact" || i?.fact) {
    need(p, i, "fact", isStr, "required for a brand fact");
    need(p, i, "source", isStr, "public source required for every fact");
    need(p, i, "year", (v) => Number.isInteger(v) && v > 1900, "year required for every fact");
  }
  return p;
}

export function validateScript(s) {
  const p = [];
  need(p, s, "durationTarget", (v) => isNum(v) && v > 0 && v <= 40, "seconds, ≤ 40");
  oneOf(p, s, "engine", ENUMS.engine);
  oneOf(p, s, "language", ENUMS.language);
  oneOf(p, s?.voice, "tool", ENUMS.voiceTool);
  need(p, s?.voice, "id", isStr, "voice id");
  if (s?.voice?.tool === "kokoro" && !KOKORO_LANGS.includes(s?.language))
    p.push(`voice.tool: Kokoro has no ${s.language} voice — use heygen`);
  if (!Array.isArray(s?.beats) || !s.beats.length) { p.push("beats: at least one beat"); return p; }
  s.beats.forEach((b, i) => {
    if (!isNum(b.start) || !isNum(b.end) || b.end <= b.start) p.push(`beats[${i}]: start < end`);
    if (!isStr(b.onScreen)) p.push(`beats[${i}].onScreen: required`);
    if (typeof b.isProduct !== "boolean") p.push(`beats[${i}].isProduct: true/false`);
  });
  return p;
}

export function validateHistoryEntry(h) {
  const p = [];
  for (const k of ["date", "product", "slug", "hook", "angle"]) need(p, h, k, isStr, "required");
  oneOf(p, h, "hookType", ENUMS.hookType);
  oneOf(p, h, "theme", ENUMS.theme);
  oneOf(p, h, "avatar", ENUMS.avatar);
  oneOf(p, h, "status", ENUMS.historyStatus);
  need(p, h, "duration", isNum, "seconds");
  need(p, h, "platforms", (v) => Array.isArray(v) && v.every((x) => ENUMS.platform.includes(x)), "known platforms");
  need(p, h, "uploadsCounted", (v) => Number.isInteger(v) && v >= 0, "integer ≥ 0");
  return p;
}
