# Quickstart: Validate the Viral Shorts Skill

## Prerequisites

1. Node.js 20+ and `npx hyperframes@0.9.99` working (already true on Maher's PC).
2. Skill installed: `skills/viral-shorts/` linked into `%USERPROFILE%\.claude\skills\`.
3. Workspace folder exists with `settings.json` (see [data-model.md](data-model.md)).
4. n8n workflows `short-platforms` and `post-short` imported and active, with the
   Upload-Post API key and the webhook token stored as n8n credentials.
5. Environment variable for the webhook token set on the PC (Maher sets it himself; never in chat).

## Scenario 1 — Add VamiGuard (User Story 5)

- Ask: "add product VamiGuard from <path to the product repo>".
- Expect: `products/vamiguard/profile.md` with all fields, a list of missing ones, status
  `draft`; no secrets in it. Approve → status `approved`.

## Scenario 2 — Ideas (User Story 1)

- Ask: "ideas for the next VamiGuard short".
- Expect: 3 ideas with different hooks, angles and themes; facts with source and year.
- Repeat after one short is logged: the previous angle is not reused.

## Scenario 3 — Build and render (User Story 2)

- Pick an idea, approve the script, review frames, approve.
- Expect: `renders/<slug>.mp4`, 1080×1920, ≤ 40 s; `gates.mjs` exits 0 (check errors 0,
  LUFS −16…−14, true peak ≤ −1, product after 70%, hook at frame 0).

## Scenario 4 — Post (User Story 3)

- Ask "post it". Expect: platform list with recommendations (only YouTube connected today),
  next slot (Tue/Thu 18:00 Berlin), approval prompt.
- After approval: n8n returns `jobId`; at the slot the video is **public** on YouTube Shorts;
  `short.json` and `history.jsonl` hold the URL; `quota.mjs` shows one more upload used.

## Scenario 5 — Safety checks

- Quota: set `monthlyLimit` to the used count → "post it" stops before sending.
- No approval: running `post.mjs` without `posting.approvedAt` refuses to send.
- Brand rule: an idea that needs a real logo or clip is rejected or reworked.
