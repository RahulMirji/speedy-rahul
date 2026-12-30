# Produce a landscape Speedy Rahul episode

**Check facecam first.** When Rahul presents the episode or `plan.json` has `"facecam":true`, use [YouTube facecam editing](facecam.md). Its recorded audio, presenter layouts, selective text and custom timeline replace the standard studio, voice, caption and Glimmer review steps. Retain the landscape format, evidence, YouTube ledger and packaging below.

Verify [real portraits, original marks and human actions](../../../references/people-and-logos.md) at storyboard and final review. Check each identity on the first spoken mention and each participant at the moment of action.

## Start from a working example

When available, check `youtube/reusable/README.md` under the series root for saved techniques. Use the shared catalog for the GPU, train, messaging and coding race scenes. Open only relevant entries in `production-patterns.zip` when an example helps. Start a fresh project with current evidence, narration and timing. Historical scripts can refer to retired exports or dormant portrait templates. To replace the visuals of a finished episode while keeping its voice, follow [scene redesign](scene-redesign.md) and start from the latest redesigned episode's toolkit.

Resolve S to the Speedy Rahul directory. Keep stories outside the skill. Keep existing youtube/ projects intact. Use the folder prefix yt- for YouTube-Kit episodes. Set a numeric id from the YouTube status in the brief. Use the same id for revisions.

```sh
S="$HOME/.codex/skills/speedy-rahul"
K="$S/kits/youtube-kit"
python3 "$S/scripts/series.py" status --kit youtube-kit
python3 "$S/scripts/series.py" history --kit youtube-kit
```

Use the [shared series strategy](../../../references/series.md) for privacy and the [YouTube grid](channel-strategy.md) for the 8/2 mix. Append `--kit youtube-kit` to status, history and pitch. The two ledgers are independent. Insta-Kit uses private/series.json. YouTube-Kit uses private/youtube/series.json. A single cross-post to Facebook and Instagram counts once. Only a separately produced YouTube master enters the YouTube ledger. Keep all ledgers and voice settings local.

For an open choice, run [live discovery](discovery.md) before saving the strongest candidate. Use the real pillar from the remaining mix. A same-day release can take its open slot early. Use `models` for open models, local inference, runtimes, hardware fit and local AI tools. Use `repos` for trending repositories and alternatives to any product. An explicit engineering or industry request records as an extra with `systems` or `industry`.

```sh
python3 "$S/scripts/series.py" pitch "Chosen YouTube idea" --kit youtube-kit --pillar models
```

Pitching uses zero slots. The next build uses the selected pillar. Confirm the brief and plan agree with the actual lesson. A new pitch without a pillar returns to the usual rotation. Respect an explicit topic even if the default slot differs. Only register a completed, checked release. Do not assume a video was posted.

Use the reusable [script template](../assets/script-template.md) for new spoken drafts. The YouTube project setup copies it to `script-template.md` without replacing an existing project copy. Begin with “In today’s video, I’ll show you…”, then the viewer's task, demonstration or comparison, and practical benefit. Keep authored narration in `plan.json`; the compiler preserves that text rather than inserting template wording into an approved script.

## Choose the visual evidence

- Engineering, as an explicit extra. Track one request across a real interface, a labelled architecture model, the failing state and the corrected replay. Keep the same request identifier visible.
- Local and open models, and trending repos. Follow the [Glimmer edit](glimmer-edit.md). Show the actual announcement, official repository and release, then the same task on both options. Mark simulated sequences. Distinguish RAM, VRAM, file size, speed, quality and cost. Hold the correct download and fallback long enough to use them.
- Industry, as an explicit extra. Follow [documentary checks](ai-industry.md). Highlight dated evidence, animate proportional charts and timelines, then show the real-world effect. Use original charts or custom scenes instead of generic terminal shots. Leave tutorial milestones off documentaries.

## Plan the viewer experience

1. Record the title promise, primary question, audience, claim sources, starting screen, final proof, test environment, actual inputs, sources of uncertainty and recovery path. A link or sample is reference material. Preserve supplied originals and distinguish a proposed architecture from observed internals.
2. Pick a target between 6 and 12 minutes. Eight minutes at 165 spoken words per minute is roughly 1,320 words. This is only a planning estimate. Measure a representative read at Rahul’s 1.2× setting, then use actual speech rate including pauses. If the run falls short, add a useful counterexample or second test. If it runs over, cut repetition. Do not pad the ending or speed through code.
3. Use [the narrator prompt](story.md) and [script template](../assets/script-template.md). Begin with Rahul’s “In today’s video, I’ll show you…” promise, followed by the task, demonstration or comparison, and practical benefit. Show the visual payoff during or immediately after it. Use a recorded demonstration when available. For a requested simulation, establish the version, expected behavior and visible disclosure before scripting. Distinguish a documented illustration from measured results throughout. Read the first 30 seconds aloud and inspect them muted. Confirm that viewers can identify the tool, job and payoff. Keep the spoken script separate from the shot sheet.

| Expected then measured time | Chapter | Spoken trigger | Subject before | Visible action and result | Evidence and source ID | Camera and sound | What question now? |
| --- | --- | --- | --- | --- | --- | --- | --- |

4. Pick contact frames and one change per spoken clause. A question about a second request should visibly add a second request with the same order ID. Let users predict the count. Leave results readable before moving. Do a muted pass at 640 × 360, then listen without the picture.

## Edit around the result

- Open on a meaningful change. For an app, tap the control and let viewers see or hear the output. Leave a short gap in the narration for the sound. Return to that same task after setup and test one more thing the viewer cares about.
- Capture the maker’s actual announcement, product interface and download or version page with the [in-place viewport method](scene-redesign.md#capture-pages). Highlight the exact line on the word that explains it. Zoom from the surrounding page into the relevant number, row or control. Verify the highlight in the exported frame. Use the correct brand asset. Credit sources in the description.
- Build the demonstration from connected actions. A click should lead to a visible change. A command should lead to its recorded output. A comparison should keep the subject in the same place. Use a timer for a shortened run, disclose time compression and distinguish a browser preview from a physical phone. Label recreations and any hand-edited fixes.
- Check the sequence muted at phone size. Each cut should add evidence, teach a step or answer a question. A cursor, new subtitle, slow zoom or fresh camera angle on an unchanged chip, keyboard or terminal does not count as a new demonstration. Inspect repeated preset warnings in the estimate and timed review. Replace filler with a source, interaction, result, failure or retry. Let useful code and complex actions stay readable.
- Match production to the laptop. Reuse verified captures and measured runs. Avoid launching a large local model or repeating inference during an edit. Respect stop requests immediately. If an outcome is unknown, state the limit or change the claim. Use source material and the app itself as the main visual subjects. Keep the presenter avatar out.

## Laptop and desktop tutorials

Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail. Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad. For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Use native macOS menus, window controls, typography and pointer behavior. Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size. Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.

Use a real desktop capture or faithful, version-matched reconstruction. When the brief calls for a simulation, keep “Simulated walkthrough” readable from its first frame. Show original announcement pages and verified controls. Keep private data off the screen. Do not run a model or grant permissions merely to illustrate the documentation.

- Match one laptop, OS build and display scale per sequence. Check native fonts, menu bar or taskbar, window chrome, button order, icons, title paths, cursor shape, caret blink, focus and scrolling against reference material. Separate Mac and Windows steps. Never transplant a feature from one platform to another.
- For a physical laptop shot, preserve bezel geometry, screen perspective, keyboard alignment, ambient reflections and contact shadows. Move to a sharp, straight-on screen crop for commands and critical details. Keep fine text readable on a phone.
- Carry one task through cuts. Start at the previous pointer and scroll positions. Follow a real path to the control, show hover, click, focus, wait and the resulting state in order. A pointing mode leaves the control untouched. A background action need not move the user’s pointer.
- Check each simulated transition against the versioned UI. Distinguish placeholders and expected output from tested evidence. Never fabricate proof of offline operation, successful commands or speed. Watch the first 30 seconds muted and check the last task against the opening promise.

## Stage for 16:9

The original materials, secondary lights, shadows, typography, real UI and source conventions carry over. Recompose positions and the camera for landscape. Do not stretch a vertical master to fill a wide frame or center a narrow Reel between blurred copies.

| Element | Starting coordinates at 1920 × 1080 | How it moves |
| --- | --- | --- |
| Captions | Bottom center x 960. Last line near y 952. Plus Jakarta 50 or 54 px. Two lines maximum. | Short spoken groups, quieter gray context, white focus with the two blue handles. |
| Sources | The video description and `sources.md` only. No source line, credit, date stamp or other micro text in the frame (Rahul, 23 Dec 2026) | Keep the upper left clear. Attribute reported tests in the narration and identify illustrative examples in the narration or the description. |
| Brand | Top 43, right 65, size 31 | Bold rahul_mirji.ai. Hide the duplicate during the invitation. |
| Action | x 84–1836 and y 120–800 | Establish full geography, then isolate the changing value. Preserve left-to-right cause and return the answer to its origin. |
| Code versus output | Left center x 571, right center x 1480 | Line highlight, input change, output change, readable hold. Keep code large enough for a phone. |
| Vertical device | Center x 423, shell top 122, inner height 672 | Clip all children. Isolate only the selected region, ease toward it in about 270 ms, return over 240 ms. Keep outer scale fixed. Explain the consequence beside it. |
| Subscribe | Centered near y 724 | Use the white rounded creator strip with Rahul’s circular photo, bold italic Rahul Mirji and a red Subscribe button. Pop in, click on the word, show Subscribed, ease away. For custom Canvas work use CreatorCards.paint(ctx,"youtube",secondsFromSubscribe,portrait) from assets/starter/creator-cards.js. |
| Edit | Start camera moves around 0.8–1.3 seconds for new geography | Motivate moves with a change of subject. Use faster direct-manipulation cues, fewer moves for code reading and no automatic zoom cycle. |

Use bottom-center speech captions throughout the intro, demonstrations, subscription beat and outro. At 1080p anchor the text block 94 px above the lower edge and wrap upward. In a custom Canvas render, center a single line at (960, 952). Keep a second line above it near y 880. Leave breathing room under the focus handles and above player controls. Use the edge shade from wide.css for contrast. Since December 2026 it is light: a top band and a matching bottom band, each 15.2 % of the frame (164 px), at most 58 % dark. Rahul set the bottom as tall as the top and both 30 % lighter. The bottom band no longer hides a window that runs past y 800, so end content above y 800 and run the [layout check](../assets/layout-check.py) before the proof. The upper caption examples in the shared portrait references apply only to Insta-Kit.

**Caption and handle backgrounds stay transparent.** Keep the timed blue word selection and its two handles. Remove the rounded dark sentence box and the backing behind `rahul_mirji.ai`. Use a soft glyph shadow, change text color or use a continuous frame-wide gradient when needed. Never add a localized panel, outline, blur or opaque strip under either label. The separate Subscribe card, genuine product UI and thumbnail headline treatments retain their own styling.

HTML projects inherit [wide.css](../assets/wide.css). For a custom 1920 × 1080 Canvas master, use [youtube-overlays.js](../assets/youtube-overlays.js), supplied in each new project. Replace prior caption and brand drawing entirely. Draw the overlay once after the scene. Provide the current timed group, split across at most two lines. Keep the full group fixed as the word changes. Hide the handle during the Subscribe card. Use `light: true` on a bright frame without a vignette.

```js
const {paint} = require('./youtube-overlays.js')
paint(ctx, {lines: [currentGroup.tokens], time: seconds, hideHandle: showingSubscribe})
```

Check at phone size on light and dark frames. Inspect the widest spoken group, both handle extremes, prices, device bottoms, the Subscribe entrance, its click and exit. Compare the pixels just outside the letters with the underlying scene. Only the active word may have a blue fill. If content conflicts, adjust the action or split a long group at a spoken boundary. Keep the caption anchor stable across cuts. When changing only caption position, reuse existing voice, timing, SFX, episode ID and measured chapter times.

Use one continuous edge shade. No chapter bar, decorative dashboard, floating stat pills or bottom character. Keep real controls in their product. Use custom 3D sets when the preset cannot show the mechanism. Each object needs a reason to exist and a physical action tied to the narration. A first-click setup, surprising failure and final replay often deserve bespoke scenes. Keep separate voice and contact sounds. Do not import the music or voice defaults of another template.

## Author the brief

Read [the small rehearsal](../assets/example.json) for the JSON shape. Run the following in a new scratch path for a silent camera check. No synthesis or registration occurs.

```sh
DEMO=$(mktemp -d)
python3 "$S/scripts/studio.py" "$DEMO/rahul-wide-demo" "$K/assets/example.json" --kit youtube-kit --preview
```

The shared [studio reference](../../../references/studio.md) documents the 3D presets, dependency setup, source regions and evidence files. Use only those implementation details. The landscape rules here control the script and release. Each brief row is one camera shot or connected thought. The shared compiler stores shots as plan.chapters. **Viewer chapters** group many shots via section markers.

- Put `"kit":"youtube-kit"`, topic, a unique numeric string id, one pillar, a verifiable sources string and an array of shots in the actual brief. The example is an excluded short rehearsal. Begin a new real brief without the rehearsal flag.
- For tool tutorials set `"tutorial":true` on the brief. On the first shot naming the tool, mark `"milestone":"tool"`. On the first actual result, mark `"milestone":"result"`. On the first setup action, mark `"milestone":"setup"`. Use each shot's cue for that event. For example, cue “Playwright”, “caught” and “terminal” in three successive shots. Review the measured times in `tutorialSeconds`. These are editorial checks. Leave the fields off unrelated video types.
- For each shot set line, cue matching a single spoken word, mode and action. Set section on the first shot and at each actual story chapter. Put rehook on the first line of each new turn as a short description of the question. Mark one invitation with subscribe true and cue subscribe. A technical “follow the request” never triggers a social prompt.
- For proof and phone, supply a relative file below the brief directory. For phone, supply region as normalized [left, top, width, height] and a concise aside for the adjacent teaching point. For proof the image fits the available stage. Use an explicit normalized width and anchor for a detail crop. A portrait source can use an aside beside it. Supply enough video for measured shot length. For a terminal reenactment set illustration true. Use proof captures for genuine output. Replace shots whose visual is only a text restatement.
- A project explicitly commissioned at another length can use runtimeSeconds as [minimum, maximum] in seconds. When a subscription ask is explicitly excluded, set omitSubscribe true and remove the corresponding line. A rehearsal can be short. Do not mark real work as rehearsal to skip validation.

## Record, measure and export

For facecam skip the commands in this section and follow [the take workflow](facecam.md). For standard generated narration use [only Rahul’s saved Cartesia speaker](../../../references/voice.md) with Sonic 3.6 at 1.20× during synthesis and per-thought emotion. If blocked, stop narration and report the issue. Never try substitutes. Keep the delivery excited at a result and measured at code or costs. Vary pauses around real turns. No continuous music. Use the shared [production dependencies](../../../references/production.md). Keep audio keys out of projects.

```sh
# E is a new project path such as "$ROOT/youtube/yt-01-ticket-checkout".
# BRIEF is the path to the finished episode JSON.
python3 "$S/scripts/studio.py" "$E" "$BRIEF" --kit youtube-kit
python3 "$S/scripts/produce.py" script "$E"
python3 "$S/scripts/produce.py" voice "$E"
python3 "$S/scripts/produce.py" align "$E"
python3 "$S/scripts/produce.py" proof "$E"
python3 "$S/scripts/produce.py" render "$E" --jobs 2
python3 "$S/scripts/series.py" status --kit youtube-kit
```

Use the studio entry point for a new landscape episode. The standard init command creates a portrait starter. For approved existing audio, supply voice/narration.wav and voice/words.json and skip synthesis. Recompile after timing changes. Inspect youtube-estimate.json before recording, then use youtube-review.json from the actual voice. It lists duration, transitions, invitation timing, chapter errors and intervals over 75 seconds to review. A warning calls for editorial judgment. A marker alone cannot make a line interesting. Check each claim and frame against the voice. Verify joins, caption placement, cutaways, readable type, actual proof, sound levels and the last frame before release.

## Package either YouTube format

Use the measured youtube-chapters.txt. When packaging, `public/` copies win over the episode root. After any timing change, copy the new captions.srt into `public/` and regenerate the description so its chapters match, before the final render. Re-check release versions, stars, ranks and trial dates before the voice and again before the render. If the voice is final and a fact has changed, correct it in the description and `sources.md` and tell Rahul. [YouTube chapter rules](https://support.google.com/youtube/answer/9884579?hl=en) require the first at 00:00, at least three ascending starts and at least ten seconds per chapter. Prepare a selected title, alternative title and thumbnail tests, a 16:9 thumbnail, concise description with chapters, source links and relevant code, pinned comment, SRT, evidence notes and editable files. Keep the end purposeful. There is no forced loop.

Run the [one-second curiosity check](thumbnails.md#sell-curiosity) on the artwork alone, then with the actual title beside recent episodes. Make sure the viewer can grasp the stakes without knowing the plot. Check the artwork at full size, 320 × 180 and 160 × 90. Verify the headline, genuine marks and timer clearance. When Rahul presents on camera, use the [three-line facecam cover](../../../references/facecam-cover.md) and review the original portrait and chosen copy at both preview sizes. Check that every variant for a faceless video stays faceless. Keep any retained portrait backups outside the upload folder and packaging inputs. Keep reference screenshots and review overlays out of the upload files.

Apply the [shared library rules](../../../references/shared-library.md). Review facecam with [the facecam checklist](facecam.md) and standard videos with [the Glimmer edit review](glimmer-edit.md). The standard render checks the mixed file and decoded frame times before packaging a standalone release under `exports/YouTube/<episode or revision>/`. Only Rahul deletes finished releases. Check qc.json and landscape.json, inspect the encoded result with sound, confirm the correct ID and verify the bundled movie, subtitles, post copy and cover. Keep any corrected release as a distinct version. For an independently rendered and reviewed master, use the following once.

```sh
python3 "$S/scripts/archive_video.py" "$E/final.mp4" --kit youtube-kit --episode-id "$ID" --pillar "$PILLAR"
python3 "$S/scripts/series.py" status --kit youtube-kit
```

Link the verified movie first. Include any limits. Report tracking progress separately. Only recommend the next topic after [fresh research](discovery.md). Record actual performance separately when it becomes available. No upload, scheduled publication, external message or thumbnail experiment follows from a local build alone.
