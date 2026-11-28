# Contract: Ready Folder (one per short)

`<workspace>/ready/<YYYY-MM-DD>-<slug>/` holds exactly three files. People post from it by
hand; automation (n8n, a scheduled Claude run) reads the same files.

| File | Format |
|---|---|
| `video.mp4` | 1080×1920, 30 fps, H.264 + AAC, ≤ 40 s |
| `thumbnail.jpg` | 1080×1920 JPEG |
| `caption.txt` | UTF-8, sections below |

## `caption.txt`

Section headers are UPPERCASE words alone on a line, in this order. Text runs until the next
header. `TITLE`, `DESCRIPTION`, `HASHTAGS` are required; others are optional.

```text
TITLE
<one line, ≤ 60 characters, used as YouTube title>

DESCRIPTION
<paragraphs>

HASHTAGS
#Shorts #Tag …

CREDITS
<music and fact credits, one per line>

LINKEDIN
<full LinkedIn post text, only when LinkedIn differs>
```

Building the text for a platform: `DESCRIPTION + "\n\n" + HASHTAGS + "\n\n" + CREDITS`
(LinkedIn: the `LINKEDIN` section if present). Parser: `skills/viral-shorts/scripts/lib/caption.mjs`.
