# EP-01 TikTok · worked source

This is the approved build of release 99 (`tiktok:A`, EP-01), kept as the template for the [real look](../../../references/insta-look.md). It renders `exports/Instagram/99.tiktok-v3 - v4` with the current spacing below the progress bar and without bottom evidence labels. Media, voice and captures are not included. Copy the files into a fresh numbered episode, then replace the story.

| File | Role |
| --- | --- |
| `kit2d.js` | Cream stage, data panels, rack units, name plates, right-angle wires, tokens, odometer, photo cover-crop and thumbnails. |
| `ui.js` | The fictional feed. The iOS TikTok For You screen, measured from App Store screenshots. The front-on iPhone 18 Pro Max and the prebuffer panel. |
| `window.js` | Source pages as editorial articles inside a Chrome tab, with the original page as the figure and a line-by-line marker. Reads `DOC2` from `docs.js`. |
| `shots-head.js` | Asset loading, the global margin (x 40–1040, y 500–1650) and the progress bar under the caption. |
| `part-open.js` | The 3D tile opening and closing loop under neutral studio light on cream. |
| `shots-body.js` | Phone shots, the no-spinner stamp, the year odometer, the feed service, the billions wall, the 3D funnel, the ranked list, the links shot and the discard tray. |
| `part-pipe.js` | The Monolith pipeline: Kafka logs, Flink joiner, training parameter grid and serving racks, followed by one pan. |
| `part-crash.js` | The next-ten list, the 1,000-shard wall and the snapshot timeline. |
| `shots-tail.js` | Design boxes, the edit list with 5-frame dissolves, the blur behind source pages and the Follow card, the episode tag and the caption. The camera is locked. Shots are only fitted into the global margin. |
| `audio.py` | Cue-linked foley, including the year ticks, the wrong button and the mouse click on Follow, and the voice and limiter chain. |
| `plan.py` | Builds `plan.json` from `takes.txt` and `direction.txt`, with phonetic respellings mapped through `capWords`. |
| `render.cjs` | Frame renderer. Set `SPEEDY_RAHUL_SKILL` to the skill root before running it. Modes `still`, `render`, `artwork`, `proof` and `layout`. Every mode collects the layout check. |
| `index.html` | One 1080 × 1920 canvas, the font faces and the shared `vignette.js`, `creator-cards.js` and `score.js`. |

## Start a new episode from it

Set `S` to the skill root and `E` to the new numbered episode.

1. Run `python3 "$S/scripts/series.py" status` and note the next release ID. For a Let’s Design Reel, run `python3 "$S/scripts/products.py"` and note `next.design` and `next.tag`. Any other Reel takes no EP tag.
2. Run `python3 "$S/scripts/produce.py" init "$E" --app "Product"`. Then copy these files over the starter.
3. Write `takes.txt` and `direction.txt`.
   - `takes.txt` has one line per thought. Each line starts with a style letter, with `|` marking the caption splits.
   - `direction.txt` has one action per line.
4. In `plan.py`, replace these for the new story:
   - `SPOKEN`, the respellings
   - `FOCUS` and `HEROES`
   - the follow position
   - the line count in the assertion
   - the title
   - the `series` block: `id`, `pillar`, and for Let’s Design `design` and `tag`. Set `tag` to `None` for any other Reel, and the corner stays empty.
5. Record the voice:
   ```sh
   python3 plan.py
   python3 "$S/scripts/produce.py" script "$E"
   python3 "$S/scripts/produce.py" voice "$E"
   ```
6. Link the components, `base.js`, `package/`, fonts, logos, photos and sounds through `shared_assets.py`. Generate `docs.js` and `media/docs/*.png` for the sources.
7. Replace the shots and the edit list, then render:
   ```sh
   { cat components/rail-stage-v1.js; echo; cat docs.js kit2d.js ui.js window.js shots-head.js part-open.js shots-body.js part-pipe.js part-crash.js shots-tail.js; } > draw.js
   node --input-type=module --check <draw.js
   SPEEDY_RAHUL_SKILL="$S" node render.cjs "$PWD" still 1 5 12 25 50
   SPEEDY_RAHUL_SKILL="$S" node render.cjs "$PWD" layout 3
   SPEEDY_RAHUL_SKILL="$S" node render.cjs "$PWD" render 3
   SPEEDY_RAHUL_SKILL="$S" node render.cjs "$PWD" artwork 1
   python3 audio.py
   ```
   The `still` mode writes the listed seconds to `tests/` and prints any layout problems in them. The `layout` mode scans every third frame without encoding and writes `evidence/layout.json`; fix everything it lists before the full render, which stops on the same problems. The `artwork` mode writes `Cover.jpg` from `window.cover`.
8. Mux `picture.mp4` with `mix.wav`. Run the vignette, portrait and loop checks and the [look measurement](../../../references/insta-look.md#review-against-the-reference). Archive with `archive_video.py --episode-id <id> --pillar <pillar>`.

`docs.js` is generated per episode. Each entry holds:

- the kind, `pdf` or `web`
- the URL shown in the omnibox
- the tab title
- for a PDF: the page number, the size in points and the `pdftotext -bbox` word boxes
- for a web page: the captured CSS size, the device scale and the DOM `getClientRects()` of the quote

`media/docs/<key>.png` holds the rendered page or capture.

## Rules added after EP-01

These shot files are the record of the approved TikTok cut. Some of their content predates rules Rahul added on 23 Dec 2026, after EP-02. Don’t copy these parts:

- **Evidence labels:** shots still set `EVI` (for example `OBSERVED · 2022 STUDY`). It is a note for `sources.md` and is never drawn. See [no small text](../../../references/insta-look.md#no-small-text).
- **Small annotations:** several are now too small. Examples are `▶ PLAYING · 0 MS WAIT` (22 px), `stored before the swipe` (23 px), “BACK IN” (28 px), “your feed is one of these” (28 px) and the funnel’s second lines (24–26 px). Free text is now 40 px or more and text read inside an object 28 px or more. Tokens are now 30 px in a 48 px pill.
- **Opening layers:** the black slabs with small dark props are the “black cards” Rahul rejected. Build each layer as a lit miniature of its label with its owner’s logo on a 40 px label. See [the opening](../../../references/insta-look.md#3d-shots-the-opening-and-the-loop).
- **Layout:** the layout check registers phones, panels, racks, units, plates, logos and free text automatically. Run it on any copied shot, because the phone slide in `shotPhone1` and some free text predate it.
