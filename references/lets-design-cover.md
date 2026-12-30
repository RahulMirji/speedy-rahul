# Let’s Design · Numbered Instagram covers

Use `series-title` for requested numbered series artwork. The default for new covers is the [Headroom portrait cover](mechanism-shots.md#portrait-cover). Cover-only work leaves the Reel, audio, captions, series history and earlier exports alone.

## Start from the original every time

Resolve `S` to the Speedy Rahul root through the installed skill symlink. Keep these two files private.

| File under `$S/private/facecam-cover/` | Purpose |
| --- | --- |
| [lets-design-blank.png](../private/facecam-cover/lets-design-blank.png) | **Only photo input.** Rahul’s text-free 941 × 1672 RGB upload. Read-only. Start each render from these bytes, including revisions that change a single digit. |
| [series-title-approved.png](../private/facecam-cover/series-title-approved.png) | **Visual reference only.** Rahul’s 941 × 1671 Instagram Episode 01 artwork. Use it to inspect the typography, arrangement and proportions. Never draw over it or erase its text. |

The [shared renderer](../assets/facecam/cover.cjs) reads the blank directly from the skill root and checks SHA-256 `554fa99396efb4015facb450d43944309891e07548b64afd4814f2bbb332ad14`. It ignores legacy portrait and heading overrides. If the file is missing or changed, restore the byte-identical original upload as a read-only file. If unavailable, report the missing original. Never substitute a frame, reference image, prior export, screenshot, retouched picture or generated portrait. Never change the checksum to accept a substitute.

Keep the blank out of episode media, shared assets, version control and release bundles. The original stays local. No image generator is required. Never send the photo through an image model, including for text edits. Preserve the eyes, teeth, hair, beard, skin, raised hand, hoodie, chair, microphone, lighting and navy studio exactly as supplied.

## Locked layout

The master is **1080 × 1920**, 9:16, sRGB. Draw the original once with high-quality interpolation, centred and scaled uniformly by `max(1080/941, 1920/1672)`. This fills the height and clips about 0.287 px per side. Do not zoom, move or stretch the photo. No tonal changes, gradient, blur, colour wash, skin smoothing, sharpening, vignette or added backdrop. The table gives the numbered Let’s Design copy.

Overlay exactly four elements. Use **Times Bold Italic** throughout. The CSS font stack is `italic 700 <size>px Times, "Times New Roman", serif`. Set the fill to solid ivory `#F8F1E5`, opacity 100%, normal width, kerning off. Use one line per text element. No synthetic slant, outline, shadow, stroke or glow. Every coordinate below uses the top-left origin and CSS pixels at master size. Align the visible ink, including overhangs and descenders. A font size describes the em, not the visible letter height.

| Element | Typography or artwork | Position on master |
| --- | --- | --- |
| `Let’s Design` | **95.375 px**, 700 italic, 0 px tracking. Use the curly apostrophe U+2019. | Left ink edge x 86, alphabetic baseline y 462. Expected ink top y 396.806, width 494.406, height 84.660. |
| App icon | **198.555 × 184 px** visible tile, approximately 199 × 184 px. No lettering alongside the symbol inside the tile. | Top left x 94.113, y 511. Bottom y 695. Clip to a rounded rectangle with horizontal and vertical radii of 23.5% of the corresponding dimension. |
| Product name | **160 px maximum**, 700 italic. Fit the exact official name with the rule below. | Left ink edge x 336.281. Vertical ink centre y 607. Right limit x 1019. Gap from tile to text 43.613 px. |
| `Episode NN` | **95.375 px**, 700 italic, 0 px tracking. Use the same font object settings as the first line. | Right ink edge x 1020.319, alphabetic baseline y 802. Let the left edge move with the digits. Never shrink this line. |

Keep the open space above the title. The first visible ink starts near y 397. Keep the episode label above the hair. No additional copy, feature name, subtitle, hook, gold highlight, sticker, arrow, extra logo, handle, badge, CTA, border or diagram. Use only the product name even when the story covers one feature.

### App icon and name

Use the verified full-colour app tile with its native background and internal padding. Prefer a square source of at least 512 × 512 when available. Use the [shared asset library](shared-library.md) and inspect the real artwork. Avoid a white silhouette, combined wordmark, improvised symbol, fake tile or app-store screenshot. Preserve the symbol’s aspect ratio. Scale uniformly to fill the fixed tile, centre it and clip only the outer padding. If the symbol gets cut, select a better official asset. Keep the tile geometry fixed.

Use the product’s official spelling, spaces and capitals, such as `WhatsApp` and `Google Maps`. Never use a brand’s custom wordmark font for the label. Fit only this line. Measure actual ink width and height with Canvas `measureText`, including both side bearings, ascent and descent. Follow the renderer’s exact calculation.

1. Measure the product at 160 px with zero tracking. Call the visible width and height `w0` and `h0`.
2. Set `W = floor(888 × 1080 / 941) − 293 × 1080 / 941` (682.719447 px), `H = 140` px. Set `size = 160 × min(1, W / w0, H / h0)`. Keep fractional precision.
3. Measure the name again at that size with zero tracking to get `naturalWidth`. Use `tracking = min(0.03 × size, max(0, W − naturalWidth) / max(1, name.length − 1))` in px. Short names can leave space on the right.
4. Measure once more with tracking applied. Align the left ink edge and centre the visible height on y 607. Never squeeze, wrap, truncate, enlarge over 160 px or move the icon to fill the row.

The WhatsApp Episode 02 render used **154.733 px** with **+4.311 px** tracking. Its name occupied x 336.281, y 537.001, width 682.719, height 139.997. Its episode label occupied x 591.061, y 735.362, width 429.258, height 86.289. These are checks for this particular text. Preserve the same fit rules for other names.

### Episode 01 measurement grid

The reference layout uses the **941 × 1671 titled design**. The blank photo is one pixel taller. For the overlay use `X(n) = n × 1080 / 941` and `Y(n) = round(n × 1920 / 1671)`. These are measured reference bounds, before scaling.

| Visible element | Left | Top | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| Let’s Design | 75 | 345 | 431 | 74 |
| Instagram icon | 82 | 445 | 173 | 160 |
| Instagram | 293 | 467 | 595 | 122 |
| Episode 01 | 515 | 640 | 374 | 75 |

The stagger matters. The top line and icon share a near-left alignment. The icon and label form one row with 38 reference pixels between them. The episode finishes near the product’s right edge. The visible vertical gaps are 26 px from the top label to the tile and 35 px from the tile to the episode. Use the master anchors above when letters change.

## Render an episode

1. Keep Rahul’s specified cover number or the existing episode assignment on revisions. For a new queued product, use the [product series](product-design.md#choose-the-episode) episode number. The first three are Instagram 01, WhatsApp 02 and Google Maps 03. For the next queued episode, check `next.episode` in `python3 "$S/scripts/products.py"`. The release ID and in-video `EP-NN` tag have separate numbering. Write `Episode 01` through `Episode 09`, then `Episode 10`, `Episode 11` and so on. Preserve three digits at 100 and above.
2. For a standalone cover, use a fresh private revision folder for `E`. For a new release use its editable project. Locate and pin the relevant official icon. The example below uses the existing WhatsApp icon. Replace the product, asset and episode for each new brief.

```sh
S="$(cd "$HOME/.codex/skills/speedy-rahul" && pwd -P)"
E="$(mktemp -d "$S/private/facecam-cover/whatsapp-02-XXXXXX")"
python3 "$S/scripts/shared_assets.py" find whatsapp
python3 "$S/scripts/shared_assets.py" use icons/whatsapp-ios-310633997-232f435a.jpg --project "$E" --as media/whatsapp.jpg
```

3. Write exactly these fields in `$E/cover.json`. The three variable values are `brand`, `logo` and `episode`. The renderer supplies the heading and original portrait. Never pass a portrait path, typography override, hook, cue or custom background.

```json
{
  "template": "series-title",
  "brand": "WhatsApp",
  "logo": "media/whatsapp.jpg",
  "episode": "Episode 02"
}
```

4. Use the current shared renderer from the installed skill, even if the episode contains an older copy. It uses local Chrome and Puppeteer. No timeline, movie, score, speech or image generation step is needed.

```sh
python3 "$S/scripts/shared_assets.py" verify --project "$E"
node "$S/assets/facecam/render.cjs" "$E" cover
```

## Check every delivery

- Open `proof/cover.json`. Verify `template`, `portrait.source`, `portrait.sha256`, colour, kerning, spelling, episode number, font settings and all four bounds. Both labels must report 95.375 px, 700 italic and 0 px tracking. The renderer stops when the heading’s width or height changes by more than 1 px. Check Times Bold Italic and Chrome before retrying.
- Compare the lossless `proof/cover.png` with the blank and the Episode 01 reference. Check the gap, product fit, baseline, hair clearance, pose and studio. Only the four overlays may cover the original photo. The JPEG is a delivery copy. Always rerender from the blank.
- Inspect `proof/cover-grid.jpg` (centred 3:4 crop, x 0, y 240, 1080 × 1440) and `proof/cover-phone.png` (236 × 315 at actual size). Check all text and the icon are legible, with the face unobstructed. Deliver the full `cover.jpg` (1080 × 1920, JPEG quality 0.98) and show the preview.
- For a release, stage the approved cover with the matching cut. Check for stale artwork in `public/` or higher-priority `thumbnail.*` files. Use a fresh staging folder when necessary and package with `--no-frame-cover`. Verify the packaged thumbnail matches the selected artwork. Never package the blank, reference or crops. Keep previous releases intact.
