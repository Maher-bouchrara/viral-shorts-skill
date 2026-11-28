# Title and caption (step 7)

Write `shorts/<slug>/caption.txt` in the fixed format of `specs/.../contracts/ready-folder.md`
(sections `TITLE`, `DESCRIPTION`, `HASHTAGS`, `CREDITS`, optional `LINKEDIN`), then
`scripts/deliver.mjs` copies it into the ready folder.

## TITLE (≤ 60 characters)

- Famous name in the first 3 words, a curiosity gap, at most one emoji.
- True to the video: "Netflix made billions by stopping ONE thing 🤫",
  "Spotify Wrapped, but for your team's AI 😬".

## DESCRIPTION

1. The fact, with its number, in one line.
2. The twist / bridge in 1–2 lines, in the viewer's words.
3. What the product does, exactly as it really works (from `profile.json`).
4. The closing line.

## HASHTAGS

`#Shorts` first, then 4–6 topic tags (brand hook, AI, data privacy, security), then the product tag.

## CREDITS

- Music credit line from `assets/music/CREDITS.md` (required for CC BY).
- Every fact: "<Company>, <year>" with the outlet if not the company itself.
- If the video uses imagined numbers, say so ("The team numbers in the video are imagined examples.").

## LINKEDIN (only when LinkedIn is a target)

Calmer, professional: no emoji in the first line, the business fact first, what companies
risk, how the product helps (including IT roll-out if true), the closing line, 3–4 hashtags.
