# Redesign an episode's visuals

Use this when Rahul asks to replace the visuals of a finished episode the way episode 9 (`yt-09.claude-tokenizer`, approved) and episode 10 (`yt-10.noca`) were redone. Every shot becomes an animated scene in HTML, CSS 3D and three.js: real pages being used, typing, scrolling, highlights that follow the voice, 3D objects and camera moves. No static screenshot or flat card carries a shot.

## Keep fixed

- The voice is final. Never run the voice step or change a spoken word. Keep the script, caption words, chapters and episode ID.
- `capWords` changes only how a caption displays, for example "N. O. C. A." shown as NOCA. `native` holds respelled voice text. Rebuild plan.json beats from the existing caption groups so timing matches the voice.
- Back up the earlier plan, studio files and `public/` copies inside the episode (for example `studio-v1-backup/` and `studio-v1-backup/public-v1/`). Never touch `exports/`. The render adds a new version folder and keeps the old one.
- Never edit another episode or a shared file. Override per episode, for example a more specific CSS rule in the episode's `index.html`.

## Evidence on screen

- Show no invented output, task events, timings, speeds or scores. If the tool was not run, nothing on screen may imply it was.
- Footage of the agent or app working must be the maker's own recording. Play it inside the page's own video box and keep the maker's credit line. Stop before an end card that disagrees with the text, as with the 2.7 h KiCad card beside the README's "About 2.6 hours".
- Every number comes from sources.md or a captured page. Numbers drawn in a scene must match the capture shown in that scene.
- Terminal output appears only where the official docs print it, copied exactly, with the docs page in view. Type the commands on the spoken words.
- Do not recreate a product's interface that was not captured, such as Skydive or ChatGPT. Use the maker's page and help text with highlights, plus a generic visual of the mechanism.
- Keep illustrations generic and unbranded, and use them only for claims the narration makes and a source backs. Examples: a street-view-style viewer and consent popup without Google branding, a stylized street plan labelled "not map data", a sandbox with doors, a router and a key. Do not write "simulated" or "illustration" on screen. Product output is never illustrated.
- No source line or other micro text in the frame (Rahul, 23 Dec 2026): no credits, date stamps, disclaimers, footnotes or evidence labels. Attribute in the voice, show the captured page when quoting it, and list every source and date in the description and sources.md.

## Layout at 1920 × 1080

| Element | Position |
| --- | --- |
| Key content | x 84–1836, y 120–800 |
| Bottom margin | y 800–840 stays empty. No source line |
| Captions | Bottom center, about y 824–1002. Text sits near y 925–990 |
| Brand | Top right. Keep pills and window corners out of x 1640–1880, y 30–100 |
| Upper left | Free of labels. Put verdict badges inside card headers instead |
| Subscribe | Strip centered near y 724. Hold the scene still from 1.31 s before to 0.99 s after the cue |

The 16:9 edge shade is light (see [Stage for 16:9](production.md#stage-for-169)), so it no longer hides a window that runs into the caption band. End windows, cards and 3D objects above y 800. Windows reaching y 818–897 can stay if nothing sits behind the caption text.

Objects placed forward (z > 0) or turned (ry) grow 10–20 % in perspective. Budget for it at the frame edges. A working split beside an 80-column Terminal: Terminal 1100 px wide at x −320 (spans about 90–1190), docs cards 560 px wide at x 500, step badges at x 470.

## Pipeline

1. Back up, then write plan.json from the caption groups and run the proof once to confirm beats, effects and frame count.
2. Copy the scene toolkit from the latest redesign (now `yt-10.noca`): `index.html`, `draw.js`, `ep-3d.js`, `ep-ui.js`, `ep-ui2.js`, `ep-ui3.js` and the `build/` tools (`capture-more.cjs`, `make-data.py`, `extract-footage.py`, `preview.cjs`, `sheet.py`). Link shared assets. Replace episode-specific data, prompts, dates and clocks.
3. Capture pages and extract footage frames (below).
4. Build `ep-data.js` with `window.EP_DATA` and `window.EP_PAGES`. Assert quoted lines against the saved page text.
5. Write the scenes. Register each with `K.sc(n, fn)`. Shots that share a set use one function on absolute time `s.t`. `draw.js` throws when a shot has no scene.
6. Preview (`node build/preview.cjs OUT seconds…`, `python3 build/sheet.py OUT 4 480`), run the layout check, run the proof and review mid-beat frames.
7. Refresh `public/` (below), render with `produce.py render`, verify the export and write sources.md.

The pipeline contract: core.js calls the scene with `s = {b, t, f, cue, p, move}` and adds the captions, brand and Subscribe strip. A scene returns `{html, canvas?, vignette?}`. checkFrame requires every `img[data-source]` at its natural size. produce.py checks say and native against words.json, that each focus word appears in its caption and that effect times are in range. widescreen.py needs chapters of at least 10 s and a runtime of 360–720 s. In 16:9, `wide.css` sets the edge shade with `!important`, so scene `vignette` presets do not change it.

## Capture pages

- Use Chrome at 1920 px and 1.5× scale with a viewport as tall as the capture. Scroll to the capture's top, measure the phrases in place with a DOM `Range` and `getClientRects()`, then take a plain viewport screenshot. Warn when text moved during the shot. A beyond-viewport screenshot re-lays out GitHub pages and shifts every box.
- Wait for images. Run a scroll pass on pages with lazy sections, such as openai.com. Replace relative times ("last week") with absolute dates so the capture stays true. Record each video box's position for footage inside the page.
- For PDFs use `pdftoppm` pages and `pdftotext -bbox` word boxes, including table rows.
- After every capture, draw all phrase boxes on a contact sheet and confirm each sits on its text. A phrase can match a hidden or sidebar copy, as "Apache-2.0 license" did on the README; measure the visible element from pixels instead.
- After any recapture, recheck every hard-coded crop window, row position and letter band against the new images. Prefer windows computed from phrase rects.

## Facts that move

- Release versions, stars, ranks and trial dates can change between the script check and the render. Re-check them before the voice and again before the render.
- If the voice is final and a fact has changed, correct it in the description and sources.md and tell Rahul. In episode 10, NOCA v0.0.2 shipped 32 minutes after the script check while the voice still says the stable release is 0.0.1.

## Sound

Re-derive effects from the earlier version's sound events. Check their clock first: episode 10's v1 `studio/mix.py` `cue()` added the shot start twice. Map onto the episode 9 sound set: blip→pop, swipe→air within 0.25 s of a shot start and slide elsewhere, tap, click and shutter→tap, keys→key, negative→fail, ding→ok, marker→paper, drop→pop. Gains in dB: pop −24, air −26, slide −25, tap −23, key −27, fail −24, ok −23, paper −27. Add 1 dB where the old gain was at least 0.7 and remove 1 dB where it was below 0.4, within −28 to −22.

## Scene code pitfalls

- Word clocks `W(n, word, i)` and `WE` need the occurrence index for repeated words. `T0(n)` and `T1(n)` give shot start and end.
- Opacity or a filter on a `preserve-3d` wrapper flattens its children. Fade each object instead.
- An overshoot ease can return about 2e-16 at zero. Compare against a threshold.
- Push one of two intersecting CSS 3D planes back in z. Preload fonts. The three.js canvas sits under the HTML, so layer with z-index.
- Let a rolling counter land at least 0.5 s before the cut, so its final value is readable.
- Leave hidden 3D objects out of the scene. Scaling them to 0.02 leaves visible specks.
- A camera push into the 3D MacBook sweeps the deck through the caption band. Ease it in (`E.in`) so the crossing lasts under half a second, and end with the screen filling the frame.

## Check before rendering

- Run the [layout check](../assets/layout-check.py): `python3 "$K/assets/layout-check.py" "$E"`. It renders the middle and end of every beat with the captions and brand hidden. It lists content behind the caption text, in the bottom margin or the brand, or past the left or right edge, and measures scene motion around the subscribe cue. Fix every caption hit except a brief camera move. Treat margin and edge hits as prompts to look.
- Watch the proof sheets and the frames before and after each click, terminal command and swap. Read every highlight against its spoken word.

## Release

- When packaging, files in `public/` win over the episode root. After any timing change, copy the new `captions.srt` into `public/` and regenerate the description so its chapters match `youtube-chapters.txt`, before the final render.
- Confirm `qc.json`, `landscape.json`, the new `exports/YouTube/<episode> - vN/` folder, its subtitles, description, chapters and cover, and the ledger revision. Sample frames from the exported movie.
- Add a "Redesigned edit (vN)" section to sources.md: the recordings with asset keys and source seconds, page captures with capture time, recreations, generic illustrations, what was not shown for real, sound changes, caption and chapter changes, shading overrides and data checks.
- Report the export path and QC numbers, what could not be shown for real, the effect fixes, and caption or chapter changes. Upload nothing.
