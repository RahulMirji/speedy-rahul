# The real look for Insta-Kit

Rahul approved this visual system on **EP-01 TikTok** (release 99, `exports/Instagram/99.tiktok-v3 - v4`, 23 Dec 2026) after a frame-by-frame study of the GitHub Let’s Design reference. Use it for every new Insta-Kit Reel. The working source is in [assets/example/ep01-tiktok](../assets/example/ep01-tiktok/README.md). All numbers are in 1080 × 1920 design pixels at 30 fps. Times are in seconds.

## Why our earlier films read as AI slop

Measured with the method in [Review against the reference](#review-against-the-reference). The GitHub reference is the 126 s clip `reference video/SaveClip.App_AQPnHu3F….mp4`. The first cut is `videos/99.tiktok/picture.mp4`, built in 3D. Values are medians over two samples per second, with the 10th–90th percentile in brackets. The colour and still rows were measured on 23 Dec 2026. The stage, wire and shot rows come from the earlier frame-by-frame study, except the approved shot lengths, which come from the edit list.

| Measure | GitHub reference | First cut (all 3D) | Approved EP-01 |
| --- | --- | --- | --- |
| Colourfulness (Hasler–Süsstrunk) | 6.6 (3.2–9.9) | 42.1 (18.7–66.4) | 18.5 (11.8–41.8) |
| Strongly coloured pixels | 0.0% (p90 0.2%) | 4.4% (p90 12.6%) | 0.5% (p90 5.7%) |
| Still half-seconds | 27.5% | 19.0% | 34.5% |
| Stage | `#0f0f0f`, neutral | dark with a blue cast, RGB (26–37, 36–47, 48–62) | cream `#f7f4ed` |
| Wires | 2 px solid grey, 1 px anti-alias, no glow | glowing tubes and halos | 2.6 px `#5d6066`, right angles |
| Shots | main shots 15–27 s, camera nearly locked | 2–8 s, a new set each time | 14 shots, 1.4–18.0 s, median 6.9 s, camera locked |

The causes, in order: coloured light and glow on everything, invented UI and cartoon art instead of the real product, generic 3D boxes standing in for hardware, curved glowing wires, a new set every few seconds, and throwaway labels. Fix those before adding anything.

The approved cut carries more colour than the reference because real photos play inside the phone. The stage, ink and wires stay neutral. Compare every new cut with the approved column. If its p90 colourfulness or strongly coloured share is well above 41.8 or 5.7%, find the shots responsible. Keep colour that belongs to real UI, photos, natural location materials, practical lighting or a meaningful state change. Remove decorative tints.

## No small text

Rahul ruled this out on 23 Dec 2026 after EP-02, pointing at the bottom label “EXAMPLE · THE ₹500 IS BETWEEN TWO BANKS”: never add micro text, at the bottom or anywhere else.

- **Never on screen:** evidence labels (EXAMPLE, PROPOSED, OBSERVED, source names), source credits, disclaimers, footnotes, sublines, notes under or beside an object, legends and axis notes.
- **Words in the scene, outside any object:** a result, a name or a big number, at **40 px or more**, one short line.
- **Text inside an object:** a panel, screen, token, plate or chart keeps its design, and anything the viewer must read in it is **28 px or more**. Smaller text inside an object is texture only, such as log lines or an ID nobody needs to read. The Stripe reference keeps its in-scene text between about 24 and 36 px at 1080.
- **Exempt:** the rebuilt product UI at its real size on the device, the source page in the Chrome tab, the progress bar labels, the top captions, the handle, the episode tag and the Follow card.
- **Where the provenance goes instead:** say it in the voice (“say you pay ₹500”, “here’s how I’d build it”, “researchers watched”). List what is illustrative in the post caption and record every source in `sources.md`.

The layout check below fails any free text under 40 px.

## Stage, palette and margin

- **Background:** cream `#f7f4ed` for the opening, technical stage and loop. [Physical scenes](insta-3d.md#physical-scenes) may use natural materials and practical lighting across the frame. In the EP-01 review Rahul found the dark `#0f0f0f` stage “a little annoying” and asked for the skill’s background. Draw a 54 px grid of 1 px lines in `#1719220d`, starting at x = 27 and y = 27, in screen space so it never scales. On the technical stage, dark comes only from real dark objects such as rack units, the phone and the gutters of the billions wall.
- **Vignette:** the `ui` preset (top 0.16, bottom 0.50) on every frame. Paint it once, after the shot, any open source page and the progress bar. Then draw the projected labels, the Follow blur and card, the handle, the tag and the captions. The caption wash still darkens the top 535 px, which keeps the white captions readable on cream.
- **Ink:** text `#171922`, secondary `#6c6e75`, faint `#a9a69e`, panel edge `#dcd8ce`, panel `#ffffff`, panel header `#f4f2ec`, wire `#5d6066`. LEDs: healthy `#3fd26b`, dead `#ff2a4a`.
- **Accents:** one brand pair, used only for state. For TikTok, cyan `#00b3ad` on cream and red `#e3264b` for skips, waste and failure. Text versions are teal `#00857f` and red `#c81e43`. Use the true brand values `#25f4ee` and `#fe2c55` only in fills, the progress bar and the real UI. For another product, take the same roles from its own official palette.
- **Never:** saturated coloured lights, glow sprites, auras, fog, bloom, colour-tinted floors or neon edges. Near-white light tints are fine, such as the funnel’s `#fff0eb` sun, `#bad8ff` fill, `#cfedff` rim and `#b8cdff` edge light. A soft white radial backing (radius 330, `#ffffffdd`) behind a logo over a 3D scene is allowed for legibility.
- **One global margin.** A location can extend to the frame edges. Keep the action, UI and labels in the safe area. Each technical shot declares a design box `[x0,y0,x1,y1]` and is scaled uniformly to fit the content box **x 40–1040, y 500–1650**, centred on (540, 1075). Clip shot drawing to y 492–1732 so nothing reaches the caption or the progress bar. The same box holds every component in every shot. Keep the progress bar at y = 404. The content starts 96 px below its centre, including source windows and phone scenes.
- **Cuts:** shots join with a 5-frame dissolve. Draw the outgoing shot at decreasing alpha over the incoming one.

## Progress bar under the caption

The production script writes the EP-07 v3 spacing to `SCORE.reelLayout` for each Reel. Use `progressY` for the bar and `contentTop` through `contentBottom` for the scene and any source windows. When reusing an older episode, keep these bindings from the current [template](../assets/example/ep01-tiktok/shots-head.js) so the layout carries over.

Use it on every Let’s Design Reel. Use it in other Reels only when the story moves through four to six named stages. Each stage names a chapter and starts on the beat that opens it. For TikTok the stages were `LIST · RANK · PRELOAD · SIGNALS · RECOVERY`.

- Node centres sit on **y = 404**, about 10 px below the tallest two-line hero caption, as Rahul asked. Nodes are at x = 262 + 150·i. The official product mark is 40 × 46 at x = 170.
- The base line is 8 px with radius 4 in `#ffffff59`. The progress line over it uses a linear gradient across the full bar, `#25f4ee → #fe2c55` for TikTok. Progress is continuous: the stage index plus the fraction of time to the next stage start. The last stage ends where the closing loop begins.
- Nodes have radius 19 and a 3 px ring. A finished stage is filled `#25f4ee` with a `#171922` ring. The current stage is `#fe2c55` with a halo of radius 30 pulsing at 0.32 + 0.18·sin(4t) opacity. A future stage is `#ffffff` with a `#17192266` ring. A 7 px ink dot fades into each reached node over 0.3 s.
- Labels are IBM Plex Mono 700, 23 px, centred 42 px below the node: current `#171922`, done `#2a2c33`, future `#6f6c66`, with an 8 px `#ffffffcc` text shadow.
- It fades in over the 0.3 s before the first stage and fades out over 0.2 s, ending 0.05 s before the closing loop. Hide it during the product opening, the closing loop and any full-bleed visual, which in EP-01 meant the billions wall and the funnel. Those hides fade over 0.3 s. Draw it before the vignette.

## Camera

**Lock the camera for UI and front-on technical explanations.** Rahul rejected ease-in focus zooms and slow pushes in the EP-01 review. Let objects change in place. The phone may slide sideways to make room for a panel (0.7 s). Parts build on their cue, wires draw on and tokens travel.

Use these exceptions on the technical stage.

- A zoom-out that reveals scale, as in the billions wall.
- A pan that follows one event along a pipeline. In EP-01 the Monolith drawing is laid out about 2,860 design px wide and drawn at 1.25×. The view steps sideways to each stage as it is named, easing 0.9 s per step over six stops.
- The 3D settle in the opening and in the funnel.

Keep controls at their original scale. In [physical scenes](insta-3d.md#physical-scenes) follow the action in depth. A build or teardown needs its own [angle and movement tests](mechanism-shots.md) before the final render. Return to a stable front-on view when the viewer needs to read or compare.

## Front-on technical drawing

Draw hardware, diagrams and data front-on in 2D, like a technical illustration. Depth comes from correct detail and a soft shadow, never from perspective.

- **Rack unit:** a vertical gradient `#2e2e31` (0) → `#252528` (0.08) → `#1a1a1c` (1) with radius 3. Add a 1.5 px top highlight in `#3e3e42` and a 1.5 px bottom line in `#0b0b0c`.
  - **Ears:** 22 px wide in `#222225`, each with two screws at 28% and 72% of the height. A screw is r 4.5 in `#6d6d71` with an r 3.3 `#4a4a4e` centre and a 1.4 px `#2a2a2c` slot.
  - **Handles:** 6 px wide and 64% of the height, in `#3b3b3f` with a 1.5 px `#55555a` highlight.
  - **Status LED:** one LED of r 3.4 with a 35% halo of r 7.
  - **Face, by kind:**
    - Drive bays are 32 px wide on a 38 px pitch, filled `#0f0f10` with a 1.3 px `#8a8a8e` outline and a 22 × 2 pull bar. Every third bay has an r 1.8 LED.
    - Vents are 3.5 px `#0c0c0d` slats every 7 px, each with a 1 px `#38383c` edge.
    - A recessed screen in `#0b0b0c` with a 1.2 px `#3a3a3e` edge holds live text.
    - A port is 30 × 22.
- **Name plate:** brushed metal, gradient `#ececee → #c4c4c8 → #a3a3a8`, a 1.2 px `#6b6b6f` edge, radius 3, a 3 px stripe texture at 12% opacity, two r 2 rivets in `#77777b` and IBM Plex Mono 700 text in `#161616`. Plates are 30 px tall on hardware and 40 px for a rule.
- **Rack frame:**
  - Body `#121213` with a 1.5 px `#2c2c2f` edge and radius 6.
  - Rails 16 px in `#1c1c1e`, with 6 × 4 holes every 16 px.
  - A title plate up to 260 px wide straddles the top edge, starting 16 px above it.
  - Units stack with 6 px gaps.
  - Shadow `rgba(0,0,0,.35)` with blur 46 and offset 22.
- **Data panel** for a real list, buffer, log or parameter store: white, radius 16, a 1.5 px `#dcd8ce` edge and a 52 px `#f4f2ec` header with a 1.5 px divider. The title is uppercase IBM Plex Mono 700 at 21 px in `#5d5f66`, written like a real UI title, such as `ON DEVICE · PREBUFFER` or `KAFKA · USER ACTIONS`. Shadow alpha 0.16, blur 40, offset 14. The value the viewer must read in a panel is 28 px or more, and the result is 40 px or more.
  - The active row gets a tint, `#e3f8f7` for the accent or `#fde9ed` for a rule, with a 5 px bar in the state colour on its left edge.
  - Rows show the real fields: a thumbnail, `@creator`, the short ID and a score.
- **Wires:** right angles only, 2.6 px `#5d6066`, miter joins and butt caps. Each starts with an r 6 dot holding an r 3 cream centre and ends with a 13 × 14 arrowhead once complete. A wire draws on along its length over 0.35–0.5 s when its part is named.
- **Tokens on wires:** a white pill with a border in the state colour and a soft shadow. It travels in 0.5–0.9 s, eased, and is the message itself, for example `GET feed`, `url` or `Δ 7 params`.
  - **Size:** since EP-02 the label is IBM Plex Mono 700 at **30 px** in a 48 px pill with radius 12 and a 2.5 px border. Width is the text plus 36 px. Keep it to about six characters, such as `−₹500`, `CHECK` or `YES ✓`. EP-01 used 20 px in a 34 px pill, which is now too small.
  - **Room:** give each wire at least twice the token’s width so the eye sees it travel. A token never sits on top of a component.
- **Graph nodes:** r 10 with a 2.4 px ring, filled with the state colour when active, otherwise cream with a `#7a7a7a` ring.
- **Numbers:** an odometer. Each digit column rolls vertically, carrying into the next column like a real counter. Two ghost copies sit at ±8% of the type size at 35% alpha for motion blur. Group thousands for counts, never for years.

## Institutions look like themselves

Rahul’s EP-02 note: the partner bank and NPCI racks looked good, but “my bank” and “my friend’s bank” were racks too and “just look like server components”. Draw every real-world participant as what it is. Keep racks for systems that are servers.

- **When it is a rack:** a switch, an API, a database or a cache. In EP-02 that meant Google Pay’s partner bank acting as the PSP switch and NPCI’s UPI switch.
- **When it is a bank:** the bank where someone’s money lives, the one that debits, credits or refunds. Draw a front-on bank branch, plus its account record showing the exact change.
  - **Building:** a three-step stone plinth, four fluted columns with capitals and bases, an entablature and a pediment with a brass ₹ medallion. Add glass doors in the middle bay, windows in the side bays and a soft shadow, at 440 × 316 design px (`bankBuilding()` in the template’s `kit2d.js`).
  - **Sign:** the bank’s name on the entablature at 40 px. Use the official logo when the story names a real bank, and a plain name such as “Your bank” when it doesn’t. Never invent a bank brand.
  - **Account record:** a passbook leaf or statement card under the building, never on top of it (`ledgerCard()`). Row 1 shows the masked account (`A/C ••4821`, 28 px) and, at the right, the entry that changes (`−₹500` in red, `+₹500` in green or a state such as `no reply`, 40 px). Row 2 shows the balance as an odometer (56 px).
  - **3D shots:** use `bank-branch-v1` and `passbook-v1` from the component library. Run `python3 "$S/scripts/components.py" show bank-branch-v1` first.
- **Other places:** a merchant is a counter with its soundbox, an ATM is an ATM and a restaurant is a kitchen pass. A person’s device is the real phone.

## Real product, real people, real places

- **Rebuild the real UI from first-party screenshots.** For an iOS app, fetch the App Store page with `curl -A "Mozilla/5.0 …" https://apps.apple.com/us/app/<slug>/id<id>`. Pull the `mzstatic.com … 600x1300bb.webp` screenshot URLs and measure the layout. Draw the UI in code in the device’s logical points, using the system font stack (`-apple-system`, SF Pro). TikTok’s For You screen, measured on a 440 × 956 logical screen:

  | Element | Position |
  | --- | --- |
  | Feed video | 440 × 863. Top shade 0–140 (`#0007` → clear), bottom shade 640–863 (clear → `#0009`). |
  | Top row | y 74. LIVE icon at x 33. “Following” right-aligned at 190 in 70% white, red dot at (195, 63), a divider at 205, “For You” bold from 214, search at 402. |
  | Right rail | Centred on x 404. Avatar y 399 r 26 with a red plus badge, heart y 482, comment 560, bookmark 642, share 723. Counts sit 29–32 px below each icon. A spinning disc at y 818 r 25. |
  | Caption block | x 16. Handle y 770, caption y 795, sound line y 821. |
  | Scrubber | 2 px at y 861. |
  | Nav bar | From y 863. Home, Friends, the cyan-red-white plus button, Inbox and Profile at x 44, 133, 220, 307 and 396, with the home indicator below. |
  | Status bar | Time, signal, Wi-Fi and battery. |

  A touch shows as a translucent white ripple that contracts from radius 54 to 34 as it fades in, then grows again as it fades out.
- **The phone:** iPhone 18 Pro Max drawn front-on.
  - **Shape:** height = 2.105 × width and corner radius 0.158 × width.
  - **Titanium band:** a horizontal gradient `#56585d` (0), `#d3d5da` (0.05), `#8d8f94` (0.18), `#6a6c71` (0.5), `#8d8f94` (0.82), `#dcdee3` (0.95), `#55575c` (1).
  - **Face:** a near-black border, then the bezel. The screen is inset 4.5% of the width and its corner radius is 0.8 × the body radius.
  - **Details:** a Dynamic Island 0.29 × 0.082 of the width, four side buttons (three left, one right), a faint diagonal glass sheen over the top 40% and a shadow of alpha 0.75, blur 70, offset 36.
  - **Rendering:** render the screen into a 2× offscreen canvas and draw it into the rounded mask.
  - **Size:** make it large enough to read without zooming. After Rahul asked for a bigger emulator, EP-01 drew it 480 design px wide beside a 450 px panel. The margin fit scales that to about 495 px on screen.
- **Real photos for feed footage.** Use licensed Wikimedia Commons photos, never cartoons.
  - **Fetching:** query the API one request at a time, because it rate-limits with HTTP 429. Download with `Special:FilePath/<name>?width=1080` and fix rotation with an EXIF transpose.
  - **Credits:** register each file in the shared library with its author and licence. Keep `photo-credits.txt` in the episode and credit the photos in the post caption.
  - **Motion:** a playing video is a still with a slow cover-crop breathing between 0 and 6% scale (a sinusoid with a period of about 18 s). Use 2% on thumbnails and 4% on wall cells.
  - Editorial portraits of named people stay still, as [people and logos](people-and-logos.md) requires.
- **One consistent fictional world.** Decide the creators, captions, counts, 19-digit video IDs (shown as `7301…7134`), request IDs, scores and clock times once. Reuse them in every shot. Label scores and IDs as examples.
- **Official marks stay intact.** Separate a mark only into its own colour layers, registered so they recombine exactly into the official mark at rest. The EP-01 opening lifts the TikTok note’s cyan, red and white layers apart. Never rebuild a mark from other images. Rahul rejected a TikTok note made of thumbnails.

## Source pages: an article inside a Chrome tab

Every cited source opens as an editorial article page inside a macOS Chrome window that fills the content box, x 40–1040 and y 500–1650. Rahul asked for a magazine or newspaper design inside a Chrome tab, in place of a raw PDF or web capture.

- **Window:** radius 14, shadow `rgba(16,18,26,.45)` with blur 80 and offset 36, and a 1 px `#00000026` outline.
  - **Tab strip:** 46 px in `#dee1e6`. Traffic lights are r 5.8 in `#ff5f57`, `#febc2e` and `#28c840`, each with an r 6.6 darker ring, 22 px apart from x + 24. There is one white 360 px active tab with curved feet, a favicon and the title, plus a new-tab `+`.
  - **Toolbar:** 50 px white. Back, a greyed forward and reload. An omnibox in `#f1f3f4`, 34 px tall with radius 17, shows a lock and the real URL: domain `#202124` 500, path `#5f6368` 400, at 15.5 px. The profile avatar and the menu sit at the right. A 1 px `#dadce0` line closes the toolbar.
- **Page:** `#fffdf8` paper with 56 px side margins, giving an 888 px text column. From the top:
  1. **Masthead** at 70 px. arXiv in Playfair Display 800, 72 px, `#b31b1b`. TikTok Newsroom as the black wordmark with “Newsroom” in Jakarta 700, 40 px. The Register as its red `#e40c0c` serif lockup.
  2. A Jakarta 600 19 px tagline in `#6a6458`.
  3. A 3 px plus 1 px double rule in `#171922`.
  4. The kicker in the brand colour, or `#fe2c55` when the brand colour is near black, with the date at right. Jakarta 800 and 600, 19 px.
  5. A 1 px `#d9d4c8` rule.
  6. The real headline in Playfair Display 700, 50 px with 60 px leading, `#141414`, three lines at most.
  7. The byline in Jakarta 600, 21 px, `#4b4f58`.
  8. **The figure.**
  9. A Jakarta 500 17 px caption in `#7a7466` naming the section, “The original page · §2.1 …”.
  10. **The pull quote** in Newsreader italic 600, 46 px with 60 px leading, beside a 6 px brand-colour bar.
- **Figure:** the original page cropped around the quote, 888 × 250, with a 1.5 px `#d9d4c8` frame and the same words highlighted.
  - **arXiv:** render the page with `pdftoppm -r 220` and find word boxes with `pdftotext -bbox`. Merge words on the same line (|Δy| < 3 pt) before highlighting. Crop at least 250 pt wide, centred on the quote.
  - **Web pages:** capture the live page or its Internet Archive copy in headless Chrome at 1280 CSS px and 1.5× scale. Find the sentence with a DOM `Range` and record `getClientRects()`. Crop at least 700 CSS px wide and cut away adverts below the quote.
- **Marker:** `#ffe45c` with `multiply`, radius 4 on the figure and 6 on the pull quote. It sweeps line by line from 1.0 s after the page opens. The sweep lasts the page duration minus 1.5 s, clamped to 0.55–1.1 s, and the pull quote fills in step with the figure.
- **Motion:** enter over 0.45 s with an ease-out cubic, rising 120 px and scaling 0.96 → 1. The article scrolls up 70 px into place over 0.9 s, starting at 0.1 s. Exit over the last 0.3 s, fading and dropping 30 px.
- **Focus:** blur the frame behind by 12 px and dim it with 16% `#171922`, easing in over 0.35 s. Play `paperair.wav` at −27 dBFS as it opens.
- **Quotes:** keep them verbatim and under 30 words. When the original is unreachable, show where the quote was actually read and say so in `sources.md`. For example, The Register quoted the SIGCOMM paper in EP-01. Drop any figure you could not verify. The unverified SIGCOMM “40%” never went on screen.

## Moments that need a picture

- **A negated UI state** (“No spinner”). Rahul asked to show the spinner and a wrong button.
  - **Spinner:** the iOS activity spinner over the video, in an r 92 `rgba(20,20,24,.72)` disc. It has 12 white 10 × 30 spokes with radius 5, stepping 12 times a second with a 25–100% opacity ramp. It fades in over 0.3 s from 0.45 s before the word and fades out over 0.3 s from 1.2 s after.
  - **Stamp:** on the word, stamp a red wrong button over the spinner’s upper right (+64, −64). It is an r 38 `#e3264b` disc on an r 44 white ring, with a white ✕ (9 px stroke, round caps, ±15 arms). It grows to about 1.15× and settles at 1× after 0.22 s. Play `reject.wav` at −25 dBFS.
  - **Positive state:** say it in the voice. If it needs words on screen, use one short line at 40 px or more. EP-01’s 22 px `▶ PLAYING · 0 MS WAIT` is now too small.
- **A spoken year.** Roll an odometer from eight years earlier up to the year over 1.15 s, eased, in IBM Plex Mono 700 at 230 px, centred at y 1040. Write “BACK IN” in Plex Mono 700 at 44 px, `#6c6e75`, at y 880. EP-01 used 28 px. Play eight `tick.wav` ticks on an ease-out schedule, from 0.05 s to 1.13 s, so the gaps grow from 0.08 s to 0.41 s. Alternate −27 and −29 dBFS and raise the pitch 1.0 → 1.35. Land on a pop (`focus-pop.wav`, −26 dBFS) at 1.18 s. Fade it out from 1.7 s over 0.35 s, then open the source page.
- **Scale** (“billions”). Shrink the current composition into the centre cell of a wall of full-frame video thumbnails, scaling from 1 to 0.052 over 1.9 s.
  - **Cells:** each is a whole 1080 × 1920 frame inset by an 18 px gutter of `#171922` with radius 46. The wall fills the screen with no cream margin, as Rahul asked.
  - **Text:** on the spoken cue, fade in over 0.4 s the line in white Jakarta 800 at 78 px with a 30 px shadow at y 1300 (“billions of videos”). Add no subline. EP-01’s 28 px “your feed is one of these” is now too small.
  - **Sound and bar:** hide the progress bar and play `whoosh-cinematic.mp3` at −26 dBFS.
- **Retrieval** (Rahul liked the earlier ByteDance funnel and asked for it to animate in from the wall).
  - **Funnel:** a 3D glass funnel from a lathe profile, `MeshStandardMaterial` `#b8d6df` with roughness 0.06, metalness 0.92, opacity 0.42, double-sided and with no depth write. Add a cyan `#25f4ee` rim ring and a red `#fe2c55` neck ring. Render it with the shared `stage(11)` rig: RoomEnvironment at intensity 0.9 plus the near-white key, fill, rim and edge lights. Use a transparent background over cream.
  - **Thumbnails:** 240 thumbnail plates start as a wall and peel off at random times within 2.2 s. Each spirals in over 1.7 s, then keeps cycling.
  - **Ranking:** eight cards ride a dark rail through a brushed ranking gate with a red line. Scores (0.55–0.97) appear above the cards that have passed the gate. The camera settles over 1.2 s.
  - **Labels:** project them from 3D points. “Retrieval” in Jakarta 800 at 50 px and “Ranking model” at 44 px. Any second line is 40 px or more; EP-01’s 24–26 px lines are now too small. The company wordmark (ByteDance, then Douyin) shows first on a soft white backing.

## 3D shots: the opening and the loop

- **Light:** neutral studio light only. A white key at 2.4 from (−3, 7, 5) with a 2048 shadow map, a fill at 0.55, a rim at 1.1 and a hemisphere at 0.55. Use a `ShadowMaterial` floor at 0.55 opacity on cream.
- **Stack:** six or seven layers under a top slab that carries the official mark’s colour layers.
  - **Timing:** the stack opens over 0.75 s, starting 0.05 s before “design” (0.23 s into EP-01). The product name lands at 0.71 s and the first story shot cuts in at 1.42 s.
  - **Wordmark:** the official product wordmark sits under the stack at y 1555, about 400 × 104.
- **Each layer is a working miniature of its label.** After EP-02 Rahul pointed at the Stripe reference: its layers carry detail that matches their labels, while ours were “just black cards”.
  - **What was wrong:** EP-01 and EP-02 used black glass slabs with a hairline edge and small dark props. On a black face, a dark prop disappears.
  - **What the reference does** (measured at 1080 wide, settled at 1.8 s): each slab is about 360 px wide with a bright rim. Slab tops sit about 106 px apart for a slab about 130 px tall on screen, so most of every face shows. Each face carries the thing its label names:
    - a card vault as a white slab inside a wire cage with an `AES-256` plate
    - idempotency keys as a screen with the real key `KG5LxwFBepaKHyUD` in white mono
    - Radar as a stepped pyramid of lit score blocks
    - the ledger as a two-cell display `-$20.00 | +$20.00`
    - Redis as lit red nodes
    - MongoDB as rows of server blades with LEDs
  - **Slab:** a light metal tray (`#d9dade`, roughness 0.3, metalness 0.6, 0.2 units thick) holding a dark glass face (`#0b0b0c`). The bright rim separates the layers.
  - **Face content:** fill at least 60% of the face with something lit and specific. Use a screen showing the real value, a raised object with height so it reads at a 22–28° camera, or both. Never put a dark prop on a dark face.
  - **Shape:** each layer differs from its neighbours. The most important one may break the slab shape, as Stripe’s vault does with its cage.
  - **Spacing:** slab tops at least 0.8 × the slab’s on-screen height apart.
- **Layer labels:** IBM Plex Mono 700 at 40 px in ink, at most nine characters a line, two lines allowed.
  - **Leader:** a 2.5 px ink leader about 50 px long, from an r 6 dot at the slab edge.
  - **Mark:** a 48 px mark between the leader end and the text, as in the reference (`aws Card vault`, `Radar ◢`).
  - **Which mark:** the official logo of the product, company or technology that owns the layer, from the shared library. A generic job, such as “your bank” or “status check”, gets a monochrome pictogram of the job: bank columns, a magnifier, a document. Never invent a brand.
- **Review:** hide the labels and check that a viewer can still tell what each layer is. Check every face at its open frame. It must be lit, distinct, and visible below the layer above.
- **Background:** a wall of feed thumbnails at 9% opacity drifts 6 px per second behind the stack, faded to cream by a radial gradient from r 100 to r 900.
- **Closing loop:** the last shot (2.2 s) returns to the opened stack. It starts folding back 0.2 s in and reaches the closed mark 0.15 s before the last frame, so the end leads into frame zero.
- **Cover:** the opening at 0.62 s with a two-line 86 px Jakarta 800 title. Line one is white at y 215 and line two is in the accent colour at y 318. Add the handle and, on a Let’s Design Reel, the episode tag.

## People and the invitation

- **Follow card:** centred vertically at **y = 960**. While it is on screen, blur the frame behind it by 16 px and dim it with 20% `#171922`. Ease in over 0.28 s from 0.75 s before “follow” and out over 0.3 s from 1.95 s after.
  - **Sound:** add a mouse click (`click.wav`, −21 dBFS, 0.01 s before the word) over the button sound (`button.wav`, −24 dBFS).
  - **Layering:** the blur covers everything drawn so far, including the vignette. Draw the card, the tag and the captions sharp on top. Hide the handle while the card shows and keep the episode tag.
- **Episode tag:** `EP-01 TikTok` at x 79, y 80, mirroring the handle, with an en space (U+2002) after the number in the EP-01 renderer. Only Let’s Design Reels carry one. Every other Reel leaves the corner empty, as the [episode tag rule](../kits/insta-kit/SKILL.md#series-defaults) sets out.

## Saying what is real without labels

EP-01 and EP-02 put a 21 px evidence label at the bottom of every shot, such as `EXAMPLE`, `PROPOSED DESIGN · DELOAD, BYTEDANCE 2025` or `OBSERVED · 2022 STUDY`. Those labels are gone (see [no small text](#no-small-text)). The same honesty now comes from three places:

- **The voice:** name who observed it, who proposed it, or that it is an example (“researchers watched the traffic”, “ByteDance engineers describe”, “say you pay ₹500”, “here’s how I’d build it”).
- **The source page:** the Chrome-tab article shows the original words.
- **The post caption and `sources.md`:** list what is illustrative (names, IDs, amounts, a proposed design) and every source.

The template keeps `EVI` as a per-shot note for `sources.md`. It is never drawn.

## Sound

- **Foley:** cue-linked, with no music bed.
  - The swipes sit at −24 dBFS, 0.12 s before the word.
  - Every source page opens with `paperair.wav` at −27 dBFS.
  - The click, wrong button, year ticks and wall use the levels above.
  - All sounds come from the shared library through `shared_assets.py use sfx/<file>`.
- **Mix in a custom renderer:**
  - **Voice:** highpass at 68 Hz, then `acompressor` with threshold 0.17, ratio 2.1, attack 7, release 88 and makeup 1.54.
  - **Effects:** mix with `amix … normalize=0`, then `alimiter` with limit 0.825.
  - **Result:** EP-01 measured −16.4 LUFS and −1.6 dBTP, inside the production target of about −16 LUFS with true peak below −1 dBTP.
- **Listening:** listen for the phonetic respellings. EP-01 needed “Doh yin” for Douyin and “Sig comm” for SIGCOMM, mapped back to the real words through `capWords`.

## Fonts

- **Families:** Plus Jakarta Sans (500, 600 and 800), IBM Plex Mono (400, 500 and 700), Playfair Display (variable, 400–900), Newsreader italic (500 and 600) and the system UI stack for product and browser chrome.
- **Weight note:** the example requests Plex Mono 800 in places. Only 400, 500 and 700 are loaded, so 700 renders. Treat 700 as the specified weight.

## Layout check: nothing overlaps

Rahul’s EP-02 note at 0:22: the phone ran into the NPCI rack and the NPCI logo sat on the rack’s title plate. Components never overlap, and every one keeps a clear gap.

- **The rule:** two components stay at least 12 px apart or one sits completely inside the other, as a row inside its panel does. Text may sit close to other text but never touch it. A logo that names a component sits beside it with the same 12 px gap.
- **What the guard registers:** while a shot draws, the template registers each top-level component’s screen box.
  - **Registered:** phones, panels, racks, standalone units and plates, logos, free text and odometer numbers.
  - **Not checked against each other:** the parts inside a component.
  - **Skipped:** tokens on wires.
- **What it reports:** each problem with its frame range, written to `evidence/layout.json`:
  - every partial overlap, naming both components
  - every piece of free text under 40 px
- **When it runs:**
  - `node render.cjs "$PWD" layout 3` scans every third frame without encoding. Run it before the full render.
  - `still` prints the problems for the stills it writes.
  - `render` stops before encoding if anything is found.
- **Intended overlaps:** declare them per shot by name prefix, for example `ALLOW.shotFeed=[['logo:kafka','rack:']]`. Set `LAYOUT=report` only to re-render an old cut as it was.
- **Moving parts:** keep the gap through motion, not only at rest. A phone that slides aside must clear the panel that fades in.
- **What it cannot see:** 3D geometry in the opening is not registered, so check the labels against the stack by eye on the open frame.

On the EP-02 frame at 22 s, the guard reports exactly the two overlaps Rahul pointed at: `phone × rack:NPCI · UPI SWITCH` and `rack:NPCI · UPI SWITCH × logo:npci`.

## Review against the reference

Before release, measure the cut the same way as the reference and compare it with the table above.

1. **Sample:** two frames per second with FFmpeg (`fps=2,scale=270:480:flags=area`, RGB). Keep rows from 33% to 72% of the height, which sits below the captions and progress bar and above presenters and evidence labels.
2. **Compute** these per frame with NumPy:
   - **Colourfulness** after Hasler and Süsstrunk. With rg = R − G and yb = (R + G)/2 − B, M = √(σrg² + σyb²) + 0.3·√(μrg² + μyb²).
   - **Strongly coloured share:** the share of pixels whose max − min channel spread is at least 100 of 255.
   - **Change:** the mean absolute luma change to the next sample.
3. **Report:** medians with the 10th and 90th percentiles. Count a half-second as still when its luma change is below 1.0.

Don’t use HSV saturation. It overstates colour on near-black frames and made the dark reference look more colourful than the approved cut.

For shot lengths, use `node <SKILLS>/hyperframes/scripts/plugin-cli.mjs measure cuts <video>` when the HyperFrames skills are installed. Inspect wire and line widths with a one-row brightness profile. A grey wire should read as one solid 2–3 px line.
