// Short state machine (data-model.md "Short and state").
// A short can only move one step forward, and the three approval steps need a recorded approval.

export const STATES = [
  "idea-picked", "scripted", "script-approved", "built", "frames-approved",
  "rendered", "copy-ready", "scheduled", "posted",
];
const APPROVALS = { "script-approved": "scriptApprovedAt", "frames-approved": "framesApprovedAt", "scheduled": "posting.approvedAt" };

function get(obj, path) {
  return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

/** Returns the short with its new state, or throws with a reason Maher can read. */
export function advance(short, to) {
  const from = short.state || "idea-picked";
  if (to === "failed") return { ...short, state: "failed" };
  if (from === "failed" && to === "scheduled") {
    // retrying a failed post still needs the post approval
  } else {
    const i = STATES.indexOf(from), j = STATES.indexOf(to);
    if (j === -1) throw new Error(`Unknown state "${to}"`);
    if (j !== i + 1) throw new Error(`Cannot go from "${from}" to "${to}": next step is "${STATES[i + 1]}"`);
  }
  const field = APPROVALS[to];
  if (field && !get(short, field)) throw new Error(`"${to}" needs Maher's approval first (${field} is empty)`);
  return { ...short, state: to };
}

export function canPost(short) {
  return Boolean(get(short, "posting.approvedAt")) && ["copy-ready", "failed"].includes(short.state);
}
