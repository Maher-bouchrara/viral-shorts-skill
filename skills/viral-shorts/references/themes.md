# Themes, palettes and thumbnails

## Thumbnail rules (from the user's review of the first thumbnail)

1. **Premium type.** Headline in a tall condensed display face (`League Gothic`, bundled) set
   huge and bold, cinematic like a streaming title. Body and numbers in `Inter` 700–800.
2. **One accent colour, used once.** Background dark (or light) and calm; the accent goes on
   the single key phrase only ("1 THING"). Never a red card on a red background.
0. **Every word must be read instantly (hard rule, thumbnails and video).** Solid fills
   only: no outline-only text, no faded/transparent text (opacity < 1 or rgba alpha < 0.9) for
   anything meant to be read. Text never sits on a background of its own colour family (no red
   label on a red glow): use a contrasting solid strip instead (white strip + black text, or
   black strip + white text). White text over imagery gets a dark drop shadow. Aim for at
   least 4.5:1 contrast; check every frame and cover before showing it.
3. **Every line looks different, all solid.** Vary size, letter-spacing and colour (white /
   white wide-spaced / accent) — never by making a line outline or faded. Two adjacent lines
   never share colour and size.
4. **Stats are set in the same type as the title, not in a card.** A huge number in the
   title font (e.g. `+29.5M` in League Gothic, white), a thin accent rule above it, and one
   small label strip in the brand colour under it (`NEW PAYING SUBSCRIBERS · 2023`, white
   bold spaced caps). Never a see-through glass card (it reads as blurry) and no UI widgets.
5. **2–5 huge words + one small subline** with the curiosity gap ("…and your team does it
   every day").
6. **Use the whole screen.** Spread the composition from the top (~150 px) to about 1600 px;
   no big empty half. Background glow sits behind the accent, not at the edges.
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

Reference: `examples/netflix-full/cover/`.

## Speak the hook brand's design language (most important)

The thumbnail and the hook scenes follow the **look and feel** of the brand we talk about:
its type style, colours, textures and mood, across the whole screen. This means **fonts,
colours and typographic treatment, not UI widgets**: never add buttons, player bars or app
chrome to a thumbnail (the user rejected a Netflix "Play / More Info" version).

| Hook brand | Type and colour language |
|---|---|
| Netflix | tall condensed caps, black → deep red glow, red `#E50914` accent strip labels, cinematic grain |
| Spotify | rounded bold sans, black + green `#1ED760`, Wrapped-style bold colour blocks and giant numbers |
| Facebook / Meta | clean sans, white + premium deep blue `#0A1A3F`/`#1877F2`, soft rounded shapes |
| Instagram | warm gradient (pink → orange) on one word, white space |
| YouTube | black + red `#FF0033`, heavy sans |
| Apple | white space, thin elegant type, one product shot |
| LinkedIn | white + LinkedIn blue, professional sans |
| No brand hook | the product's own fonts and colours |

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
