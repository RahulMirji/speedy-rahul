# Facecam Reels: editing Rahul’s own take

A facecam Reel uses Rahul’s own recorded picture, voice, wording and timing. Follow the split screen below for new edits. Keep the [HyperProbe worked source](../assets/facecam/README.md) for shared tools and requests for its original three views.

## Split screen default

Use `videos/ui-ux-skill-claude/UPLOAD.mp4` as the visual reference. Its `proof/changed-scenes.mp4` isolates the hook, device transition and ending. Two corrections apply to future edits. Keep a stable centred crop and use iOS throughout. Leave that finished cut intact.

1. Keep Rahul in the lower half from the first frame through the last. Choose a natural centred crop with balanced space, hair clear of the caption and room for gestures. Hold it steady. Adjust once at a real cut if the framing changes. Preserve normal head movement. Skip eye alignment, landmark-driven camera motion and automatic zoom. Do not copy the V2 tracking pass.
2. Put the demo in the upper half of a 1080 × 1920 frame. Centre one caption line at y 960, half over each panel, including during typing. Raise the MacBook to make room. Keep the dark navy background, soft edge shading, product mark and handle. Clear competing elements for a full upper-panel close-up.
3. Lead with the result in motion. For a comparison, show the desired behaviour in the first two seconds, then perform the same action on the weaker version on Rahul’s cue. Scroll both sites into new content. Keep the difference visible. When the line promises a timed fix, show a round countdown for one second on that line and clear it.
4. Show the real workflow. Match the live product’s layout, fonts, icons and actions using captures or a faithful reconstruction. Show the search, result, correct project, exact commands, prompt and output as spoken. Keep cursor movement, taps, typing and sound in sync. Frame details large enough to read on a phone.
5. Give each spoken idea a visible action. In this example, five hands held type, swatches, a layout, animation and a phone. Each tool changed the same website on cue. Build a fresh illustration for the next concept. Give the finished result a clean moving shot and time to register.
6. Use a MacBook for desktop. For a responsive demo, smoothly morph the occupied display into an upright iPhone. Reflow the live content as the width changes and keep it interactive. Never show an empty device. Use iOS for all phone scenes, including the status bar, keyboard, taps, Instagram and DMs. Replace the Android ending when adapting the example.
7. On a comment-to-DM invitation, clear the laptop and fill the upper half with a legible Instagram close-up on iPhone. Use Rahul’s saved profile portrait (`portraits/rahul.png`) and `rahul_mirji.ai`. Open comments, type the spoken keyword, tap send, show it posted, then reveal the promised item arriving from Rahul. Match the actual prompt or resource. Stage these interactions locally. Do not publish or message anyone as part of an edit.
8. Keep the recorded voice prominent. Sync quiet effects to actual actions. Review the full export with sound, muted at phone size and across the loop. Check the framing at every cut, readable captions, populated screens throughout transitions, and the final message. For revisions, provide a short preview of the changed shots alongside the full version.

Use the story and assets specific to each take. The can, five hands, countdown value and keyword belong to the example. The older view changes, face positioning measurements and standalone comment pill below apply only when the corresponding HyperProbe layout is requested.

Use the [Headroom portrait cover](mechanism-shots.md#portrait-cover) with a fresh pose from the current take for every new facecam video. Match the muted studio background on the cover alone. The [three-line cover](facecam-cover.md) remains available on request. Pass `--no-frame-cover` when packaging to preserve the designed thumbnail.

## Detect it before anything else

Use this playbook whenever Rahul supplies footage of himself. That includes a webcam or phone take, a path to a video of him, or words like “my web cam”, “my footage”, “face cam” or “I recorded”. It replaces these Insta-Kit defaults:

- **Voice:** his recording replaces the Cartesia voice.
- **Template.** Use the split screen above unless Rahul requests a different composition.
- **Corner:** the featured product’s lockup replaces the EP tag.
- **Labels:** there are no bottom evidence labels. The post caption names the examples.
- **Invitation:** his own spoken CTA replaces the mid-video Follow card.

Confirm a supplied file with the probe. It uses FFmpeg, plus Apple Vision through `swiftc` for the person check, and nothing leaves the Mac.

```sh
python3 "$S/assets/facecam/tools/probe_take.py" "/path/to/take.mp4"
```

It reports `facecam True` when the file has picture, speech for most of its length and a person filling the frame. These are the measured cases:

| Clip | Speech level | Voiced share | Person coverage | Result |
| --- | --- | --- | --- | --- |
| HyperProbe webcam take, 1080 × 1920 | −31 dBFS | .85 | .33 | facecam |
| The same take turned landscape | −32 dBFS | .91 | .31 | facecam, crop to 9:16 |
| A mock screen recording with a 300 px face bubble | −32 dBFS | .91 | .02 | not facecam |
| The take with its sound removed | none | none | .32 | not facecam |
| Test pattern with a tone | −35 dBFS | 1.0 | 0 | not facecam |

The probe checks the shape of the file. Who is in it comes from Rahul. Footage of another creator is a reference to study. Ask before choosing a workflow if the probe disagrees with what Rahul said.

The rest of Insta-Kit still applies:

- [fresh research](research.md#mandatory-search-for-each-new-video) on the subject
- [real people and official logos](people-and-logos.md) on first mention
- Queen of Clubs captions with placement by view, the [top and bottom vignette](portrait.md#vignette-checks) and the handle
- the screen review and the [release checks](production.md#release-checks)

## His voice is the soundtrack

- **No generated voice.** Never synthesize, re-voice or patch a word. Cartesia is never called and no key is needed. In Rahul’s words: “already my video has voice I don’t need any generated voice, you will just be editing.”
- **The whole take.** Keep the take whole by default. If Rahul approves a cut for a false start or dead air, cut the picture and the sound together in the source, inside a pause. Then build from the cut file.
- **His wording.** A marked script is the plan, and the recording wins where they differ. In the HyperProbe take he says “our app”, “which is VS Code”, “existed for every developer” and “I’ll drop the link in your DM”.
- **Cleanup only.** Apply this chain to the voice and nothing else:
  - a 68 Hz high-pass
  - `acompressor` with threshold .17, ratio 2.1, attack 7, release 88 and makeup 1.54
  - `amix normalize=0` with the effects
  - `alimiter` at .825
  - two-pass `loudnorm` to −16 LUFS and −1.5 dBTP

  HyperProbe measured −16.2 LUFS and −1.5 dBTP.
- **Keep the video as recorded.** Add no grade, relight, skin smoothing or background blur. The cover has its own separate studio treatment.
- **Word timing from the recording.** Time captions and cues with whisper.cpp DTW. Fix the display spelling of a misheard word and leave the spoken word alone. Whisper heard “codecs” for Codex, “come and debug” for comment DEBUG and “radium” for your DM.

## The script and its marks

For the usual split screen, mark the top action against Rahul’s words. Keep his camera in place. Emphasis in a script alone does not imply a camera change. Use the following older legend only when a script explicitly requests the HyperProbe views.

- **A supplied script or transcript:** mark it the same way before editing.
- **A script for Rahul to record:** write in his first person, then mark the view for each thought. Keep connected spoken sentences flowing across lines when they belong to one natural thought.

## Write for Rahul’s natural spoken delivery

Use [Rahul’s recorded Sarvam AI take](facecam-script-references.md#sarvam-ai) as a reference for how he talks to viewers. Read the draft aloud alongside his take. Keep the way he connects an action to the next thought, reacts in plain language and talks directly to “you guys” when he wants their input.

For hands-on tests and comparisons, let Rahul explain what he’s trying with a real example of his own. Cue the demo, give viewers time to judge for themselves, then come back to his first reaction. Use his actual verdict and reason when available. Leave a recording cue for any reaction he has yet to give. If viewers can judge something he can’t, ask them that specific question.

For vibe-coding tutorials and quick tool demos, use [Rahul’s coffee website rewrite](facecam-script-references.md#coffee-website). Show the finished result while Rahul tells viewers what they can build. Reveal the tool, show how to set it up, then let him talk through his own input and say the prompt naturally. Give the result a moment on screen. End with one short invitation tied to the demo.

For debugging stories, use Rahul’s HyperProbe script as the main voice reference. Write like a developer explaining a real problem to another developer. Let the viewer follow what happened, what Rahul checked, what surprised him, and how he found the answer. Keep the technical explanation clear while making it sound like something Rahul would say out loud.

Study the [saved facecam script references](facecam-script-references.md) for the original HyperProbe script and the scripts Rahul shared as style examples. Use each for the qualities listed there. Do not treat their claims as verified sources or reuse their wording in a new script.

- Start with the concrete stakes, then move through the investigation in the order the discovery happened. Let each answer raise the next useful question.
- Use first person for Rahul’s own actions and observations. Address the viewer when it helps them follow or try the same thing.
- Connect related ideas in complete, conversational sentences. Let longer sentences carry one causal thought. Use short sentences for a reveal, reaction or emphasis, as in “Same order ID, but two completely different idempotency keys.”
- Use transitions like “so”, “now”, “well”, “you see” and “but” when they fit Rahul’s voice. Treat them as natural joins, not required catchphrases. Keep genuine reactions, curiosity, frustration and opinions where the story earns them.
- Read the draft out loud. Join lines that sound artificially chopped up. Rework formal or stiff wording into words Rahul would use while preserving the exact technical meaning.
- Avoid a steady stream of fragments, repeated rhetorical questions, manufactured surprise, empty setup and repeated claims. Natural delivery comes from a real thought moving forward, not filler.
- Keep claims, figures and conclusions within the verified evidence. Natural phrasing does not permit stronger claims than the sources or demo support.

Keep the marked script readable for recording. A line break selects the shot for that thought. It does not force a pause or a short sentence. Do not rewrite the words of an already recorded take when marking its transcript.

The HyperProbe take follows this order:

1. **The money at stake.** “Let’s say you built an app where a customer places an order worth ₹50,000, but unfortunately, for some reason, our app charges him twice. And that is ₹1 lakh!” The amount lands at 3.9 s and “twice” at 7.6 s.
2. **The question.** “But why? What’s wrong with our application?”
3. **The dead end.** He checks the production logs. The one variable he needed is the one he forgot to log. Does he really need another console log and a redeploy?
4. **The turn.** “Well, here’s something interesting nobody tells you about.”
5. **The tool and its proof.** He names HyperProbe and inserts a snapshot from VS Code. Then he reproduces the bug and reads the result: same order ID, two different idempotency keys.
6. **The cause in one sentence.** “My application timed out and retried with a new key.”
7. **The second turn.** “I don’t even have to do this manually anymore.” Codex uses HyperProbe’s MCP server to inspect the runtime variables and suggest the fix.
8. **The payoff.** “Without adding any extra logs or redeploying my entire application.”
9. **One call to action.** “If you guys want to try this out, just comment DEBUG and I’ll drop the link in your DM.”

## Choose the view for each line

Use S throughout by default. The following three-view schedule describes the optional HyperProbe version.

| View | It carries | Frame |
| --- | --- | --- |
| **F** full screen | The hook, reactions, questions, emotional turns and the closing CTA | His face fills 1080 × 1920, centred on the measured face |
| **C** circle | Every line where the screen explains: the product, code, logs, the demo and its result | A 310 px bubble at the bottom left over the rebuilt UI |
| **S** bottom half | A prompt or command typed while he reads it aloud | He fills y 960–1920 and the screen sits above him |

- **Cut points.** Cut inside his own pauses, at least 0.25 s below −40 dBFS. Never cut mid-word.
- **Pace.** Change view on a new idea. HyperProbe changes view 16 times in 88.9 s, about every 5.6 s, and the shortest hold is 2.8 s.
- **Balance.** HyperProbe spends 36 s in F (41%), 45 s in C (51%) and 8 s in S (9%).
- **Ends.** Open and close on F, so the loop joins face to face.

HyperProbe’s views and the scene behind each circle:

| Start (s) | View | Scene | What is on screen |
| --- | --- | --- | --- |
| 0.00 | F | | The hook |
| 2.93 | C | checkout | The order and two bank SMS debits on an iPhone |
| 7.92 | F | | “₹1 lakh!”, “But why?” |
| 11.20 | C | logs | Production logs in VS Code |
| 14.62 | F | | “And guess what?” |
| 18.80 | C | redeploy | Another console log and a redeploy, then the ✕ stamp on “just to check that?” |
| 24.25 | F | | “Well, here’s something interesting” |
| 27.08 | C | site | The HyperProbe plate, backed by Y Combinator |
| 30.75 | F | | “I have already integrated HyperProbe’s SDK” |
| 34.42 | C | snapshot | Right-click › HyperProbe › Create Snapshot in VS Code |
| 40.38 | F | | “Now, when I reproduce this issue … look at this.” |
| 44.25 | C | hits | Two hits with the same order ID and two keys, then the retry diagram |
| 53.48 | F | | “That’s why the customer got charged twice”, then the second turn |
| 59.35 | C | mcp | `codex mcp add hyperprobe …` typed in the terminal |
| 63.00 | S | prompt | He reads the prompt as Codex types it |
| 70.70 | C | agent | Codex calls the tools, finds the cause and edits the line |
| 79.30 | F | | The verdict and the CTA |

## The move between views

There is one transition: the face layer morphs from one view to the next. Use no dissolves, wipes, spins or zoom-and-settle moves on the face.

- **Timing:** 0.62 s on `bezier(.72, 0, .16, 1)`, fast through the middle with a long soft landing.
- **Corners:** going into the circle they round early, with `eOut` over the first 75%. Coming out they stay round until late, with `eIn` over 90%.
- **The reveal behind him:** on F→C the scene settles from a 9 px blur and 1.045 scale to sharp. On C→F it softens to 7 px and 1.035 as his face grows.
- **Circle edge:** a 7 px white ring and the shadow `0 22px 50px rgba(23,25,34,.36)`, both scaled by the roundness so they arrive with the shape.
- **Bottom-half edge:** while moving into or out of S, the top edge carries `0 -16px 40px rgba(10,12,20,.30)`. The terminal window moves between its circle and bottom-half sizes on the same progress, so the screen makes room as he moves.
- **Vignette:** one per frame. Use the `footage` preset [.23, .87] over the face in F and S and the `ui` preset [.16, .50] over the stage in C. Blend between them through the morph.
- **Closing punch-in:** a hard cut from s 1.064 to 1.2 on “If you guys want to try this out”, with `thump.wav` underneath. The punch-in gets its own measured face anchor, 12 px higher.
- **Behind the circle:** one scene hands over to the next with the kit’s 5-frame dissolve. HyperProbe dissolves from VS Code to the retry diagram at 48.1 s.

## Frame his face

For new edits, centre the picture by eye, hold the crop and check the cut at phone size. Let Rahul move naturally. The measurements below document HyperProbe’s original framing.

- **Centre every shot on its own face.** He moves between shots: on HyperProbe his nose sat anywhere from x 496 to 565 in the raw take. Run `tools/faces` (Apple Vision face landmarks) on the frames and `tools/face_center.py` on the result. It takes the median x of his nose over each shot’s settled frames and prints one anchor per shot, `FACE_X`, for `film.js`. The views morph between shots, so a new anchor never shows as a jump.
- **What went wrong twice.**
  - The raw take put his face left of centre: “my full footage looks a little bit left aligned.”
  - v2 then used one anchor for the whole take, x 509, measured as the head centroid of the person matte. That left his face a median 23 px right of centre and 35–53 px right in the shots where he leaned right, and Rahul saw it: “the full webcam footage looks a little bit right aligned.”
  - With an anchor per shot, the median face position over the encode’s full-width frames is 0.6 px from centre (every 6th frame measured). He now sways about as often to the left as to the right.
- **Keep his sway.** Within a shot he still moves about ±90 px as he talks. Keep the frame locked on the shot’s median and never follow him.
- **F:** zoom only as far as both edges need once he is centred, and never below the approved 1.064. Three HyperProbe shots needed 1.086 to 1.092, which nobody can see. The vertical anchor is FOCUS.fy 712, about eye level.
- **When creating a cover**, pick an expressive clean frame from this video and inspect its own mask. Reserve the saved portrait for videos without Rahul on camera.
- **C:** a bottom-left bubble at x 70, y 1285, 310 × 310 px, s .35, with the face anchor at (227, 1420). It is zoomed out so his head, shoulders and a little room show inside it. Rahul asked for both: “align my small circle web view to left” and “only face is zoomed in a lot, zoom out and inside the circle give some space”.
- **S:** the bottom half, y 960–1920, at the F scale, with py 1320 so his hair sits about 40 px under the split. The first cut used py 1452, and Rahul asked to “reduce” the space above his head.
- **A landscape take:** crop 9:16 around the measured face during extraction. A 1920 × 1080 take leaves only 608 px of width, so ask for a portrait or 4K take when his face must fill the screen.

## Sound

The levels are clip peaks in dBFS (`audio.py` scales each clip to its level). An `xN` value is a plain gain on the file. All files come from the shared library.

| Moment | Sound |
| --- | --- |
| The first second | `premium-riser-1s.wav` at 0.0 s, gain x0.4 |
| F → C | `whoosh-short.mp3` −23 at +0.04 s, then `thock.wav` −28 at +0.52 s |
| C → F | `whoosh.wav` −26 at +0.02 s, then `poplow.wav` −30 at +0.50 s |
| Into S | `glide.wav` −26 at +0.02 s, then `thock.wav` −29 at +0.52 s |
| S → C | `glide.wav` −27 at +0.02 s, then `thock.wav` −29 at +0.52 s |
| Closing punch-in | `thump.wav` −33 |
| Logo on first mention | `popout.wav` −27 (VS Code), `focus-pop.wav` −25 (Codex) |
| Product plate | `glide.wav` −28, `thock.wav` −24 as the tile lands, `sparkle.mp3` −28 and `impact-bass-1.mp3` −32 on the name, `tick.wav` −30 on “Backed by” |
| Mouse clicks | `click.wav` −21 to −22, 0.01 s before the click; `tab.wav` −35 as a menu opens |
| A result arrives | `shutter.wav` −24 and `correct.wav` −31 when the snapshot goes live; `ding.wav` −28 per hit; `focus-pop.wav` −30 on the match; `denied.wav` −28 on the mismatch |
| Money | `notification.mp3` −27 and −25 for the two SMS; `impact-bass-1.mp3` −33 on “twice”; `coin.wav` −31 on “50,000”; `cash.wav` −26 on “lakh” |
| Enter | `key-press.mp3` −26 to −29, and −24 for sending the prompt |
| The comment CTA | `popout.wav` −29 as it appears; four `keytap.wav` −30 to −32 across DEBUG; `click.wav` −22 and `message.wav` −27 on send; `whip.wav` −31 as it leaves |

- **Riser:** `premium-riser-1s.wav` is the first 1.0 s of Rahul’s `1.Premium Riser.wav` with a 0.15 s fade-out. Rahul rejected two versions:
  - a riser built from `riser.mp3` with a reverb tail at −25 (“the riser is so bad”)
  - his full 2.46 s file at 60%

  He asked: “keep it only 1 sec and reduce the volume to 40%.”
- **No music and no bed.** The voice carries the film. HyperProbe has 182 cues in 89 s, each tied to a move or an action on screen.
- **Gaps:** S → F did not occur in HyperProbe. Give it the C → F pair if a take needs it.

### Typing

Play one real laptop keystroke for each character as it appears. Rahul asked for “keyboard typing sfx cleanly, not just a random sfx”.

- **Letters:** `laptop-key-01…06.wav` at −32 ±1.5 dB, never the same key twice in a row.
- **Spaces:** `laptop-space-01…02.wav` at about −30.5.
- **Timing:** ±6 ms of human looseness, and strokes at least 64 ms apart (50 ms for a space). That gives about 12 strokes a second on a command and 9 on the prompt.
- **A read-aloud prompt:** each word’s characters appear across that spoken word, over 0.12–0.5 s.

Rejected: random bursts of `keys1.wav`, `keys2.wav` and `keytap.wav`, and uncapped strokes at about 50 a second, which buzz. HyperProbe’s VS Code scenes still use the older bursts. Use the per-character rule for all typing in a new take.

## On screen

- **Captions:** the kit’s Queen of Clubs captions, ported in `overlay.js`.
  - **Style:** Plus Jakarta 72 px, or 82 px for hero beats. Context words are Medium 500 in grey `#c6ced8` and the spoken focus is ExtraBold 800 in white. One blue box with two handles marks the focus.
  - **Full screen and circle:** centre the caption on y 269. Rows are at most 886 px wide and there are at most two.
  - **Bottom half (S):** keep captions visible, including during typing. Centre one line on the horizontal split at (540, 960) for 1080 × 1920. Half the height of each letter sits over the demo and half over Rahul's footage. Break long phrases into shorter beats. Keep the blue focus outline and use a soft shadow for contrast. Move the MacBook higher to clear the line. Leave room above Rahul's hair. When adapting the HyperProbe starter, replace its S-mode caption suppression with this placement.
- **Corners:**
  - **Top left:** the featured product’s official lockup replaces the EP tag. HyperProbe uses a 40 px mark at x 72 and HYPERPROBE in Inter 700, 27 px, 0.08em, at x 116. Leave the corner empty when no single product is featured.
  - **Top right:** bold rahul_mirji.ai as in every Reel.
- **No evidence labels.** Rahul removed the bottom labels such as “EXAMPLE · FICTIONAL STORE, ORDER AND BANK SMS”. State in the post caption which store, order, bank SMS or snapshot values are examples.
- **Numbers:** static lines that land on the spoken word.
  - “₹50,000 × 2” shows from 8.3 to 10.0 s in Jakarta 700, 46 px, at y 1392, low in the frame below his face.
  - “₹1,00,000” punches in on “lakh”, Jakarta 800, 156 px at y 1512, scaling from 1.28 to 1.
  - The phone shows a fixed ₹50,000 that pulses once on “50,000”.
- **The original HyperProbe comment CTA.** Use this standalone pill only on request. The [split screen default](#split-screen-default) uses the Instagram interaction on iPhone.
  - **The pill:** white, 800 × 150, centred at (540, 1418).
  - **Avatar:** a black disc with the product’s white mark, r 52.
  - **Typing:** “Add a comment…” until the word, then DEBUG in Jakarta 800, 68 px with a blinking `#1f6fff` cursor.
  - **Send button:** blue with a white arrow. It stays pale until the word is complete.
  - **Motion:** it appears 0.16 s before “comment” with `eOutBack(1.25)` over 0.42 s and types DEBUG in 0.34 s from the spoken word. Send presses 0.2 s before “link”, then the pill lifts 70 px and fades.
  - **Other CTAs:** change the word and the avatar for a new take and keep the timing. Use the Follow card only when he says “follow”.
- **Product plate:** used when the product is introduced. It shows:
  - the cream stage with a 300 px black app tile and the white mark
  - the wordmark in Inter 700, 86 px, rising letter by letter on the spoken name
  - “Backed by” and the backer’s logo, only when verified. HyperProbe’s Y Combinator backing comes from its YC company page.
- **Logo pops:** on first mention, the official logo pops over the scene for under a second. HyperProbe pops VS Code and Codex.
- **The link band:** while the prompt is typed, the top shows HyperProbe and Codex joined by an MCP wire. A packet travels the wire with each spoken word.

## The demo behind the circle

- **The real software.** Rebuild it in code from first-party sources so it reads as real at phone size. Rahul asked for the VS Code scene to be “so so so real”. HyperProbe used:
  - **VS Code:** Dark Modern colours from `dark_modern.json`, Codicons and Seti icons and the native macOS context menu.
  - **The extension:** its own menus (HyperProbe › Create Log, Create Snapshot), gutter icon and webview fields, from the 1.2.36 extension package.
  - **Code:** coloured by Shiki with VS Code’s TextMate grammars (`dark-plus`).
  - **Codex CLI:** the layout of 0.180.0 from the official splash and the TUI source. That covers “• Called server.tool(args)”, results under “└” and a 58-column wrap.
- **Placement.** In C the scene fills x 40–1040 and y 420–1330, and the bubble overlaps its lower-left corner. In S the terminal shrinks to y 420–940. A terminal fills from the top and scrolls once it is full.
- **The phone.** It is the iPhone 18 Pro Max from the kit, front-on, 470 px wide.
- **Example data.** Keep one consistent world: order #8421, card ···· 4821, ₹50,000. Name it as examples in the post caption.
- **Kit rules.** These still hold behind the circle:
  - Show cause and effect on the spoken cue.
  - Draw a diagram front-on in the real look.
  - Keep the wrong-button stamp for a negated state.
  - Show the product’s real UI only.

## Release

- **Its own category.** A facecam Reel takes no EP number (“no EP 02 for this video, this is a different category”). Set `plan.json` → `series` to `{"id": "<slug>", "pillar": "extra", "tag": null}`. The rotation and the next EP stay unchanged.
- **Folder.** Use `videos/<subject>-claude`. Rahul asked for “claude” in the folder name of the HyperProbe edit.
- **Checks:**
  - Run `check_vignette.py`, `portrait.py` and `loop_preview.py` on `final.mp4`.
  - Listen to the whole mix, including the riser under the first words.
  - Check each view change muted at phone size, at its midpoint and its landing.
  - The EP-01 colour measurement is for drawn Reels and does not apply to webcam footage.
- **Cover check.** Check both sides of the headrest at full size. Compare the new pose with recent grid thumbnails before packaging. Keep approved artwork on an unchanged recut unless Rahul asks for a revision.
- **Deliverables.** `archive_video.py --no-frame-cover` packages the movie, `captions.srt`, `caption.txt` and any approved cover in a new folder for every cut. Only Rahul deletes releases.

## What we dropped

| Dropped | Why | Now |
| --- | --- | --- |
| Cartesia or any generated voice | “I don’t need any generated voice” | His recording with the cleanup chain |
| Colour grade, relight and background lens blur in the video | “I don’t like colour grading, roll back” | Original colours |
| Bottom evidence labels | “remove these kind of texts from the bottom” | Examples noted in the post caption |
| Random key-burst typing | “not just a random sfx” | One laptop keystroke per character |
| Uncapped keystrokes, about 50 a second | They buzz | At least 64 ms apart |
| A riser built from `riser.mp3` with a reverb tail | “the riser is so bad” | Rahul’s Premium Riser |
| His full 2.46 s riser at 60% | “keep it only 1 sec … 40%” | 1.0 s at x0.4 |
| A centred circle at (395, 1355), 290 px, s .47 | Face too big, wrong side | Bottom-left 310 px circle at s .35 |
| Bottom half at py 1452 | Too much wall above his head | py 1320 |
| The raw webcam position | His face sat left of centre | His face centred |
| One anchor for the whole take, x 509 from the person matte | v2 sat a median 23 px right, 35–53 px in some shots | One measured anchor per shot from Vision face landmarks |
| A dark Instagram comment bar with “Post” | Rahul sent the design he wanted | The white DEBUG pill |
| A rolling odometer for the total | It showed amounts that never happened, such as ₹91,219 | ₹50,000 × 2, then ₹1,00,000 |
| The phone amount counting up from ₹0 | A paid amount is fixed | A static ₹50,000 that pulses |
| A dark `#0a0a0a` brand plate with rays | Rahul’s reference shows a cream plate | Cream plate with the tile, wordmark and YC |
| An EP-02 tag | “this is a different category” | Product lockup, pillar `extra` |

## A new facecam take

1. Probe the file. Confirm with Rahul that it is his take and what the video is about.
2. Research the subject as for any new Reel. Collect official logos, current UI captures and versions.
3. Extract the frames and audio, transcribe with DTW and mark the script with the legend.
4. Write the modes, caption beats and cues in `build_score.py`, then measure his face in every shot.
5. Replace the HyperProbe scenes with the new demo, then render stills at every view change and check them at phone size.
6. Render, mix and run the checks. Measure the face in the encode as well. Then archive as an `extra`.

The [facecam worked source](../assets/facecam/README.md) lists the commands and what to keep or replace in each file.
