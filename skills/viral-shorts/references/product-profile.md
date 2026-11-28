# Adding a product (step 1)

The user never fills a form. They point at what they already have; you study it, draft the
profile, and they correct and approve it. Any product works: an app, a browser extension, a
SaaS, a service.

## 1. Collect the sources

Ask once: "What do you have for this product? A repo, a folder, a website, a README, pictures?"
Take whatever comes, in any mix.

| Source | How to study it |
|---|---|
| GitHub repo | `gh repo view <owner/name>`, `gh api repos/<owner/name>/readme`, browse `docs/`; clone only if needed |
| Local folder | Read `README*`, `docs/`, `package.json` / manifest, the UI folder; grep for the product's core behaviour |
| Website | Fetch the page text; take 1080-wide screenshots of the key screens with the browser |
| README / docs | Read fully; they usually hold the one-liner, the problem and the features |
| Pictures | Look at each; keep the ones that show real screens or the logo |

Optionally run the product (dev server, extension, demo page) to capture real screens with demo data.

## 2. What never to copy

- `.env*`, key files, `credentials*`, anything under `secrets/`, CI secrets
- Values that look like keys or tokens (`sk-…`, `ghp_…`, `AKIA…`, long random strings), passwords, private emails
- Real customer or employee data in screenshots — use demo data, or blur it
- Internal-only roadmaps or prices unless the user says they're public

`scripts/profile-check.mjs` scans the finished profile for key-like strings, but don't rely on it.

## 3. Draft the profile

Write `products/<id>/profile.json` (from `templates/profile.json`) and `profile.md`
(from `templates/profile.md`, the human-readable version for review). Fill:

- **oneLiner** (≤ 15 words) and **problem**: the pain in the viewer's words, since it is the bridge target of every short
- **audience**: who buys, who uses
- **features**: 3–6 real ones, each as it really works (alerts vs blocks, manual vs automatic)
- **screens**: real screenshots copied into `products/<id>/assets/`
- **colors**: from the product's CSS, theme file or logo (`primary`, `accent`, `ink`, `paper`)
- **logo**: the real file (SVG or PNG) in `assets/`
- **voice**: default `af_heart` unless the user wants another
- **closingLines**: 1–3 memorable end lines; propose some, the user picks
- **cta**: text plus URL if there is a public page
- **sources**: what you studied

## 4. Check and show

1. Run `node scripts/profile-check.mjs <id>` and fix what it reports.
2. Show the user `profile.md` with a short "Missing / please confirm" list at the top.
3. **Stop.** Only when the user approves, set `"status": "approved"`. Shorts never use a
   draft profile.
