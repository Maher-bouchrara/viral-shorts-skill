# Themes, palettes and thumbnails

## Thumbnail rules (from the user's review of the first thumbnail)

1. **Premium type.** Headline in a tall condensed display face (`League Gothic`, bundled) set
   huge and bold, cinematic like a streaming title. Body and numbers in `Inter` 700–800.
2. **One accent colour, used once.** Background dark (or light) and calm; the accent goes on
   the single key phrase only ("1 THING"). Never a red card on a red background.
3. **Every line looks different.** Line 1 solid white, line 2 outline or lighter weight,
   line 3 the accent. Two adjacent lines never share colour and style.
4. **Stats are crisp, solid UI cards.** Never see-through glass over a busy or blurred
   background (it reads as blurry). Default: a solid white "ticker" card, slightly tilted
   (−2°), a coloured icon tile (green ↗ growth, red ↘ loss), big black `Inter 900` number, one
   grey label line with the year in the tile colour, strong drop shadow. Other card styles to
   rotate (see the variety rules below): solid dark card with a coloured left bar; bare giant
   number with an underline stroke; receipt / sticker card; phone notification card.
5. **2–5 huge words + one small subline** with the curiosity gap ("…and your team does it
   every day").
6. **Keep it inside 160–1330 px from the top** (the platform UI covers the rest). Background
   glow sits behind the accent, not at the edges.
7. **No real logo**; the brand name in our own type and colours is fine, but never its
   wordmark colour + shape together (e.g. NETFLIX in red condensed caps = their logo → use white).
8. **Brand hint in the background**: the brand's logo shape (Phosphor brand icon such as
   `spotify-logo-fill`, or the brand's letter, e.g. Netflix "N") huge behind the text in the
   brand colour, softened (blur ~18–24 px, opacity 0.3–0.55). It must be **clearly
   recognisable** (a plain blurred blob is not enough), but it stays in the background.
   When text has the same colour as the hint, give the text a dark edge (stroke + shadow)
   so it keeps full contrast.
9. **Maker logo**: if the profile has `maker.logo` (e.g. VamiSec for VamiGuard), place it
   small and centred at the top of the safe zone (~175 px from the top, ~46 px high) on every
   thumbnail, and as "by <logo>" under the product name in every outro.

Reference: `examples/netflix-full/cover/` (white ticker card version).

## Speak the hook brand's design language (most important)

The thumbnail and the hook scenes must **look like the brand we talk about**: use the whole
screen and rebuild that brand's own UI patterns with our story in them (our own drawing, no
copied artwork). A generic title + card is not enough.

| Hook brand | Design language to rebuild |
|---|---|
| Netflix | full-screen title page: key art fading to black, "N · SERIES"-style kicker, big condensed title, red TOP 10 badge, green match/number line, rating boxes (2023 · HD), white ▶ Play + grey ⓘ More Info buttons, "Continue watching" tiles with red progress bars |
| Spotify | black + green: now-playing screen (big square art, title/artist, scrubber, green ▶ button), Wrapped story cards (bold colour blocks, giant numbers), playlist rows |
| Facebook / Meta | white/blue feed: post card (avatar, name, time, text), reaction bar (like/love counts), "People you may know" cards with Add friend buttons, notification badges |
| Instagram | story frame with progress bars at top, profile ring, heart / comment / share column, grid of posts |
| YouTube | player with red progress bar, title, views · date, subscribe button, recommended list |
| Apple | white space, SF-like thin type, product on a pedestal, keynote-style one-liner |
| LinkedIn | feed post with profile, reactions, "Promoted", job/notification cards |
| No brand hook | the product's own UI and colours |

Reference: `examples/netflix-full/cover/` (Netflix title-page thumbnail).

## Variety: never the same design twice

Thumbnails, scene looks and stat cards must change from short to short. Before designing,
read the last 2 history entries' `coverStyle`, `theme` and `cardStyle` and pick different ones.
Log the choices in the history entry.

| `coverStyle` | Layout |
|---|---|
| `stacked-title` | 3 stacked headline lines (solid / outline / accent) + stat card + subline (Netflix) |
| `logo-hint` | huge recognisable brand-shape hint behind, kicker line + 2-line title + icon card (Spotify) |
| `split` | screen split in two: before / after, or "them" vs "you", with a diagonal cut |
| `big-number` | one giant number fills the frame, a 3-word line above, source under |
| `presenter` | the presenter's circle large, 2–3 words beside or above, small accent sticker |
| `product-shot` | the product's real screen tilted in 3D with a glow, 2-word headline over it |
| `question` | one big question with a highlighted word and a blurred scene behind |
| `inspired` | built from the user's reference image (below) |

## User's reference image (optional)

At kickoff, ask whether the user has a thumbnail or a style they like (an image file, a
screenshot or a link). If they give one, study it (layout, type size and weight, colours,
contrast, where the face or object sits, how much text) and build an **original** cover in
that spirit with the short's own words, product and colours. Never copy its artwork, logos,
photos or text. Log `coverStyle: "inspired"`.

## Hook-brand palettes (cover and video)

| Hook brand | Background | Accent (once) | Notes |
|---|---|---|---|
| Netflix | near-black `#050506` | red `#E50914` | brand name in white, never red |
| Spotify | black `#0B0B0B` | green `#1ED760` | name in white |
| Facebook / Meta | deep navy `#0A1A3F` → `#0F2A66` | bright blue `#1877F2` | premium: gradient navy, white type |
| Instagram | black | warm gradient (pink → orange) on one word | never the camera icon |
| YouTube | black | red `#FF0033` | name in white |
| Apple | white `#F5F5F7` | black or one system colour | thin elegant type |
| none | product `paper` / `ink` | product `primary` | from the profile |

## Video themes

| Theme | Use for | Look |
|---|---|---|
| `dark-cinematic` | big brands, drama, hooks | near-black, soft glow behind the subject, condensed titles, film grain ≤ 4% |
| `light-ui` | product demos, chats, forms | off-white `#f4f4f5`, white cards with 3 px ink border, Inter |
| `editorial-paper` | facts, numbers, "Wrapped"-style cards | flat colour cards, huge numbers, bold sans |
| `3d-scene` | wow openings, objects | Three.js scene, one key light, depth of field |
| `avatar` | presenter talking to camera | 3D avatar or mascot over a theme background |

Rotate themes between shorts; switch theme inside a short when the story turns (hook → problem → product).
