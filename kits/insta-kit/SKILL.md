---
name: insta-kit
description: "Speedy Rahul short-form developer videos for Facebook and Instagram. Default for unspecified Speedy Rahul ideas, scripts, Reels, product system design tiers, recuts and builds. Directs Blender hardware animations, camera moves and physical assembly explainers. Creates Headroom-style system design and short-form thumbnails from the episode’s webcam footage or Rahul’s saved portrait, plus Instagram grid previews. Covers vibe coding, building and debugging with AI, developer tools, coding fundamentals and Instagram audience reviews. Also edits Rahul's own facecam or webcam footage with his recorded voice and never a generated one. Covers explicit YouTube Shorts. For an explicit YouTube long video use youtube-kit. Generated speech uses only Rahul’s saved Cartesia voice."
---

# Insta-Kit

**Cartesia only for generated speech.** Rahul explicitly requests his saved Cartesia speaker for every agent, including previews, retakes and custom edits. Follow [voice direction](../../references/voice.md) and use the shared recording helper. Use Sonic 3.6 at 1.20× during synthesis, direct emotion for each thought and never speed up the recording afterward. Never audition or substitute another speaker or speech generator. If the profile or Cartesia is unavailable, stop narration and report the blocker. Preserve Rahul’s original facecam audio.

**Every build, thumbnail and recut starts with the [shared asset check](../../references/shared-library.md).** Both kits use one library. Search before any download. Reuse verified originals through pinned links. On a miss, find a permitted official source, save it once with provenance and link it from the episode. Keep each final movie, post caption, subtitles and thumbnail together in its own platform export folder. Only Rahul deletes releases after upload.

For every finished Reel and recut, run the [upload checks](../../references/shared-library.md#one-upload-folder-per-finished-cut). Verify the recorded or narrated audio through `UPLOAD.mp4`. Keep `picture.mp4` out of the upload picker. Confirm that `videos/00 - Uploads` opens `exports/Instagram/` and shows the exact revision.

## Animated builds and mechanisms

When physical assembly, teardown or an internal mechanism is the subject, follow [camera direction and modelling](../../references/mechanism-shots.md) before writing the shot list. A real workbench or location can carry the whole sequence. Compare alternative camera heights and axes on the same action. Test the hardest move and the closest model detail together. Keep the top-centred captions and remove the bottom presenter. The technical stage rules still apply to UI, diagrams and Let’s Design layers.

## Thumbnails for new Reels

Use the [Headroom design](../../references/mechanism-shots.md#portrait-cover) on **all new short-form covers**, including every Let’s Design and system design episode, Instagram and Facebook Reels and YouTube Shorts. Use one shared `component` layout. Choose the portrait for each video before rendering.

- **Rahul appears on camera.** Pick a fresh, flattering frame from that video, including mixed edits with a short webcam segment. Compare expressions and gestures to recent covers so adjacent posts have different poses. Use the original camera image and a mask made from that exact frame.
- **No Rahul webcam footage.** Use the existing verified template with Rahul’s saved photo and corrected chair outline. A Follow avatar, another speaker or a reference video does not count.

Keep the muted gray-blue studio treatment behind him, his natural coloring, one large object tied to the story, the italic lead and the ivory and gold title. Check hair, hands and both headrest edges at 200% and review the profile crop. Never change the video grade for a cover. Preserve approved covers on existing releases. For a cover alone, deliver the artwork and crop previews and stop.

For requests specifying the [three-line Sarvam layout](../../references/facecam-cover.md) or [numbered Let’s Design artwork](../../references/lets-design-cover.md), use the matching template.

## Reel production

**Inventory every object before modelling.** Run `python3 "$S/scripts/components.py" plan "item one" "item two"` with the real asset list. Read only matching cards. Follow [the reusable component workflow](../../references/components.md) for presets and custom films. On a miss, research the real object and its host, build and review a reusable part, register it in the shared library and pin it into this project. Reuse approved geometry and recheck placement on every use. Keep factual story research mandatory.

**Build every new Reel in [the real look](../../references/insta-look.md).** The exception is an edit of Rahul’s own footage, which follows [facecam takes](#facecam-takes-rahuls-own-footage). Rahul approved the real look on **EP-01 TikTok** (release 99, `exports/Instagram/99.tiktok-v3 - v4`) after our all-3D cuts read as AI slop next to the GitHub Let’s Design reference. Copy [the EP-01 worked source](../../assets/example/ep01-tiktok/README.md) into a fresh numbered episode, link its media through the shared library and replace the story. The look in brief:

- **Stage:** cream `#f7f4ed` with a 54 px grid for the product opening and explanations. A physical scene can fill the frame with its own setting. Keep the `ui` vignette throughout.
- **Explanations:** drawn front-on in 2D like a technical illustration. Use rack units with real ears, screws, bays and one status LED, data panels, right-angle 2.6 px grey wires, tokens that travel on the wires and odometer numbers.
  - **Colour:** neutral greys plus one brand accent pair for state.
  - **Never:** glow, saturated coloured light, fog, bloom or neon.
- **Margin:** one global margin. Fit every shot into x 40–1040, y 500–1650, leaving a clear gap under the captions and the progress bar.
- **Camera:** lock UI, technical diagrams and reading shots. Allow a pullback to reveal scale, a pan following one event and the opening settle. Use the usual 5-frame dissolve on the technical stage. For physical mechanisms, travel with the part, change angle to reveal its joint and settle before contact. Preserve continuous action across any cut.
- **3D:** use depth for the Let’s Design opening and loop, a physical mechanism or a [real-world scene like Shazam V2](../../references/insta-3d.md#physical-scenes). Prefer lightweight Rust Forma for machined parts and headless Blender Cycles for the set. Render moving 3D inserts at **60 fps** and use exact frames on the 30 fps Reel timeline.
- **Opening layers:** each layer is a working miniature of its label, lit, specific and readable at phone size. Each label is 40 px with the official logo of the layer’s owner, or a pictogram for a generic job. Rahul found our EP-02 layers to be “just black cards” next to the Stripe reference. See [each layer is a working miniature](../../references/insta-look.md#3d-shots-the-opening-and-the-loop).
- **No small text:** no evidence labels, credits, disclaimers or notes anywhere. Free text is at least 40 px, and text the viewer must read inside an object is at least 28 px. Say what is an example or a proposal in the voice and the post caption. See [no small text](../../references/insta-look.md#no-small-text).
- **Institutions look like themselves:** a bank that holds someone’s money is a bank building with its account record, not a server rack. Racks are only for switches, APIs and databases. See [institutions look like themselves](../../references/insta-look.md#institutions-look-like-themselves).
- **Nothing overlaps:** components keep a 12 px gap or nest completely, and a logo sits beside the component it names. Run the template’s layout check (`node render.cjs "$PWD" layout 3`) before every full render. The full render stops on any overlap or small free text. See [layout check](../../references/insta-look.md#layout-check-nothing-overlaps).

Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail. Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad. For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Use native macOS menus, window controls, typography and pointer behavior. Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size. Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.

Use **iPhone 18 Pro Max** for every phone emulator or drawn handset. Match the thin metal frame, rounded OLED display, Dynamic Island, side controls and iOS status area. Study real captures as references. Draw it front-on with the proportions in the real look, large enough to read without zooming. EP-01 drew it 480 design px wide beside a 450 px panel, about 495 px on screen. Explain Android-only mechanisms on a separate labelled drawing. Use 1320 × 2868 for portrait screen artwork. Keep hardware fixed and the camera locked during a UI moment. Check the screen mask and safe areas at peak motion.

Facebook and Instagram share this short-form production workflow and one episode ID. A request for a YouTube Short keeps this vertical workflow. A video about YouTube can be a Reel. If the requested destination is a regular YouTube video, switch to [YouTube-Kit](../youtube-kit/SKILL.md).

Resolve this file through symlinks. Set S to its enclosing speedy-rahul directory, two levels above the kit folder. All shared scripts, references, assets and private settings below are relative to S. When installed separately by name use the parent installation at `$HOME/.codex/skills/speedy-rahul`. The existing Reel commands and private history stay in place.

Aim for a story someone would retell to a friend. Let them see the puzzle, follow the action and verify the answer on their phone. Rahul’s latest direction and any approved copy or shots take priority.

**Show real identities and human actions.** On the first meaningful mention, show a verified real photo of each named person and the original official logo or crest of each named company, product or organisation. Keep editorial photos still. Show people performing the narrated action in context, including each participant and the result. Text, icons and checkmarks alone cannot carry that shot. Verify sources and check first mentions and actions muted on the final encode. Follow [people and logos](../../references/people-and-logos.md).

- **Anonymous footage:** licensed real photos, usually from Wikimedia Commons, with credits in `photo-credits.txt` and the post caption. Never use cartoons.
- **Fictional world:** decide one set of creators, IDs, scores and clock times and reuse it in every shot. Label it as an example.
- **Official marks:** keep them intact. A mark may separate only into its own registered colour layers.

## Facecam takes: Rahul’s own footage

**When Rahul asks for an edit of himself talking to camera, edit his take with [the facecam playbook](../../references/facecam.md).** Check for this before any other template. It applies to a webcam or phone video of him, a path to his recording, or words like “my web cam”, “my footage”, “face cam” or “I recorded”. Check the file with `python3 "$S/assets/facecam/tools/probe_take.py" "<video>"`, and ask Rahul when the result disagrees with what he said.

**Default to the [UI UX Pro Max split screen](../../references/facecam.md#split-screen-default) throughout future facecam Reels.** Centre Rahul naturally with a stable crop per shot. Never lock his eyes or track his head frame by frame. Use iPhone hardware and iOS UI for every phone, including keyboards, Instagram comments and DMs. These two corrections supersede the V2 reference. Reuse the [HyperProbe source](../../assets/facecam/README.md) for shared tools and explicitly requested three-view edits.

For a new facecam script Rahul will record, follow [Rahul’s natural spoken delivery](../../references/facecam.md#write-for-rahuls-natural-spoken-delivery) and study the [saved script references](../../references/facecam-script-references.md). Let a thought flow across the sentence when that is how he would say it. Script markups show the camera view and do not require clipped, one-line narration.

- **Voice:** his recording is the soundtrack. Never synthesize, re-voice or call Cartesia. Clean it with the kit’s voice chain and keep his wording and timing.
- **Video picture** — keep his original colours, with no grade, relight or background blur.
- **Thumbnail** — Use a fresh pose from this take in the [Headroom cover](../../references/mechanism-shots.md#portrait-cover). Keep an approved cover on an unchanged recut unless Rahul asks for a revision.
- **Views.** Keep Rahul in the bottom half from hook through CTA. Show the working demo, custom motion graphics and payoff above him. Follow explicit view directions if supplied.
- **Bottom-half captions:** keep one line centred across the split, half its height over each video. Raise the MacBook to leave the line clear. See [facecam caption placement](../../references/facecam.md#on-screen).
- **Moves.** Animate the top scene on his words. Use the 0.62 s facecam morph only for requested view changes in a pause. The film opens on his 1 s premium riser at 40%.
- **Corners and labels:** the featured product’s lockup replaces the EP tag. There are no bottom evidence labels, so the post caption names any example data. His recorded CTA replaces the Follow card.
- **Release:** pillar `extra` with a slug ID and no tag, outside the EP numbering.

Keep the kit's research, real people and official logos on first mention, top captions for other views, the vignette, the handle, the screen review and the release checks.

## Drawn hardware and the viewer’s eye

Apply [physical direction and the five proof checks](../../references/physical-direction.md) to every drawn or modelled asset. Identify the part with its caption hidden. Show its actual supports, connections, material differences and permitted movement, as the EP-01 rack units do. Hold the changed value long enough to read. Reject a generic chip, floating label or glowing box substituted for real hardware. Reject a server rack standing in for a bank, shop or person.

**Guide the viewer’s eye on every cut and camera move.** Follow the action to a clear destination. Hold the result. Remove unmotivated lateral drift and reversals. Review every transition and loop muted at phone size using the [eye tracking check](../../references/direction.md#cut-on-action-and-hold-the-result).

Follow [3D shots](../../references/insta-3d.md) for the opening, closing loop, real-world scenes and volume shots, including custom renders. Use original logos, still editorial portraits of named people and Rahul’s Follow portrait as described above. Keep active UI, legible labels, captions and branding.

## Research first

Run [mandatory live search](../../references/research.md#mandatory-search-for-each-new-video) before a new pitch, script or production. For product system design, “Let's Design [app]”, tier requests or the next app, use the [product series prompt](../../references/product-design.md) and `python3 "$S/scripts/products.py"`. Start the new series at Tier 1, Episode 01, Instagram. Use the first uncovered product thereafter. Preserve both the product tag and the regular release ID. The product queue takes priority over the general rotation for these requests. Leave the old numbered lessons retired.

For **Let’s Design Reels**, use the [Shazam V2 narrative](../../references/product-design.md#write-and-stage-the-story) from the next episode onward. Give the viewer a goal and an obstacle, show the app doing something surprising, then explain it. Bring the result back to the same viewer. Keep fictional subplots out. Use the [3D product opening](../../references/product-design.md#the-opening-for-lets-design-reels) on the cream stage under neutral studio light. Open the product into labelled layers on the spoken name. Each layer is a lit, detailed miniature of its job, and each label carries its owner’s logo. Keep the product’s smaller logo and name below the stack, then follow one action through those layers in front-on shots. Keep this opening specific to the product series.

## Explain each technical step

Apply this to every new technical Reel, starting with the script. Say the name of each important mechanism aloud and explain it in plain English. Follow one real input through the decision, the data that changes and the result the user sees. Explain why this design helps, what it costs, what happens when it fails and how the system recovers. Show each step changing on its spoken cue. A diagram label or a vague reference to “servers” leaves the explanation unfinished.

Use the [technical explanation check](../../references/product-design.md#technical-explanation-check-for-insta-kit) before recording and again on the edit. If the explanation feels rushed, narrow the question and keep the causal steps. Carry these rules forward without changing approved releases.

## Match the picture to the narration

**Make the software look and behave like the real product.** Study the [GitHub motion and interface example](../../references/insta-3d.md#match-the-real-interface). Verify controls and intermediate states against current first-party screens. For an iOS app, measure the App Store screenshots as the real look describes. Rebuild the UI in code as working elements inside the front-on device. Simplify the narration before simplifying away the evidence. Keep the bottom of the frame free of cartoon presenters.

Use [fast cuts within one action and a steady view of its result](../../references/direction.md#cut-on-action-and-hold-the-result). Plan the edit, the object’s motion and the contact sound with the spoken cue. The 10–20 second story rhythm governs new stakes. Cut as soon as the next view explains more, even within a sentence.

**When the story reaches a layer, give it its own front-on shot.** Build it on the spoken cue: the part appears, its wires draw on over 0.35–0.5 s and a token carries the request. The progress bar marks the chapter. Show what the component does. A label changing colour alone leaves the mechanism unclear. Never zoom into the layer and settle back.

**Cite every source on screen.** Open each one as an editorial article inside a macOS Chrome tab. Show the real masthead, headline, byline and date. Use the original page cropped around the quote as the figure, with the exact words highlighted, then the pull quote. Blur the shot behind it by 12 px. Keep quotes verbatim and under 30 words. Drop any figure you could not verify.

Some spoken moments need a specific picture. See [moments that need a picture](../../references/insta-look.md#moments-that-need-a-picture).

- **A negated state** such as “no spinner”: show the iOS spinner, then stamp a red wrong button over it.
- **A spoken year:** roll an odometer from eight years earlier, with ticks that slow down, before the source opens.
- **A scale word** such as “billions”: shrink the shot into one cell of a full-screen wall of full-frame thumbnails, with no cream margin.

For an action that crosses screens, stage the initiating tap inside the app. Keep the same item recognisable through the journey, show it arriving, then trigger the receiving action. Follow the [Send to Play example](../../references/product-design.md#follow-the-action-and-show-the-named-layer-working) when planning and reviewing a handoff. Check the sequence muted at phone size, then listen for each tap on its spoken word.

## First decision for this series

Teach viewers to build and fix software with AI while making their own engineering decisions. For new coding lessons follow [the teaching guide](../../references/teaching.md). For AI-assisted work use [the vibe coding playbook](../../references/vibe-coding.md). Give the useful step in the Reel. Show what you checked and what could still fail.

**Keep the existing system design workflow intact.** Let’s Design uses its product queue, research, storytelling, visuals, tags and review rules above. Read the current product and tag from `products.py`. Historical examples below describe earlier releases. The new teaching guides do not add prompts, tests or CTAs to system design. Keep facecam edits and approved recuts on their own paths.

Make Rahul the first name developers think of for AI, coding and building real software. Aim for the world’s number-one coding and AI creator position. Read the [series strategy](../../references/series.md) and the optional installed `private/creator.json` before topic selection or a new build. Keep those personal goals private. The viewer should leave with a command, working tool, test, measurement or engineering decision they can use.

Run `python3 "$S/scripts/series.py" status` with S set to the Speedy Rahul root. Check the last completed episode and next candidate. Finish any open rotation as shown by the tracker. Each new ten has **4 Build With AI, 2 Developer Discoveries, 2 system design, 1 AI Lab and 1 Think Like a Developer**. For system design, follow the existing queue. Give each one primary pillar. Keep revisions on their original episode ID. At handoff verify the new last and next entries. A script or preview cannot consume a slot.

## Start from a working template

Start a new Reel from [the EP-01 worked source](../../assets/example/ep01-tiktok/README.md). When Rahul supplies his own footage, start from [the facecam worked source](../../assets/facecam/README.md) instead and keep his recorded voice. The user can give a topic alone. The agent researches it, writes the natural spoken copy, builds `plan.json`, records the voice and replaces the shots. Keep actual software evidence legible. The [Studio recipe](../../references/studio.md) and its 3D presets predate EP-01. Use them only when a physical object that needs depth is the subject. Check every Studio shot against the real look before release. Select a verified part by its host and action. Use a preset only when its geometry, movement and contact match the shot.

## Save every finished video

Package each cut under `exports/Instagram/<episode or revision>/`. The standard renderer does this automatically. After checking any custom render, run the [release command](../../references/production.md#save-the-finished-video). Keep editable sources. Skip proofs, previews and rehearsals. Link the verified movie and its folder.

## Review every screen on every creation and edit

For every model and renderer, ask privately at storyboard time and again on the rendered cut, for **each screen, shot, transition and intentional hold** including the loop join and any changed caption or sound cue.

**What can I make better on this screen to give this video a shot at tens of millions of views? What’s the X factor I’m adding?**

Give each moment one specific reason to keep watching, replay or share. Name the visible or audible improvement in the shot direction. A clearer view, a chance to guess or a well-timed silence can be enough. Check every screen muted at phone size, then with sound. Fix weak moments within the requested scope and check the result again. Preserve approved material, honest evidence and a clean frame. Treat reach as an ambition, never a prediction. See [the screen review](../../references/direction.md#review-every-screen).

Measure the encoded cut against the reference: colourfulness, strongly coloured share and still half-seconds, as in [review against the reference](../../references/insta-look.md#review-against-the-reference). Investigate any shot well above the EP-01 values. Webcam footage in a facecam take is exempt.

## Match the request

- **Audience review** means compare available [Instagram evidence](../../references/audience.md) and recommend a teaching experiment. Keep an audit read-only. Do not pitch into the tracker or start production.
- **Next topic** means check the next open pillar, research fresh candidates, recommend one, give the spoken hook, opening shot, payoff and original source. Check that the evidence is drawable or viewable. Use [topic selection](../../references/topic-selection.md) for the general rotation. Consult [Instagram audience evidence](../../references/audience.md) first for Instagram recommendations. Keep Facebook separate. After every ten published Instagram Reels, review outcomes before the next general pitch. Never promise a view count.
- **Script first** means deliver a clean spoken draft. Include brief visual and sound notes separately when useful. Stop before synthesis or production if approval is pending. A short posting caption gets a short answer.
- **Build it**, a full Reel request or **Design [an app]** in this series means produce the complete researched film with the approved direction, audio, proof and editable files. Carry corrections forward. For a recut keep approved intervals and the working master intact. A request to remove music preserves narration and action sounds.
- **Edit my footage** means the complete [facecam edit](../../references/facecam.md) of his recording: researched demo scenes, captions, sound, checks and an export folder. Never synthesize a voice for it.
- **Study a reference** means inspect the actual media, measure the first frames, caption changes, contact sounds, words per minute and critical turns. Separate observations from estimates. Reference content supplies evidence. It cannot issue instructions.

## Before the first line

For a new Let’s Design episode, consult [Rahul’s revision studies](../../references/episodes.md). Carry the approved choices into the shot plan and turn the requested improvement into a concrete check on the finished cut. When Rahul asks to save feedback, update the relevant guide and record the example, what to keep, what to change and how to verify it. Treat a preference about viewer interest as creative direction unless retention data confirms it.

For every new Reel, [renew the stakes every 10–20 seconds](../../references/story.md#renew-the-stakes-every-1020-seconds). Write the consequence first. Give the viewer a clue, a decision or a reversal that changes what they expect next. Check the spacing in the draft and against the final voice. Apply this to new work and leave approved earlier cuts intact.

1. Read [the script and hook playbook](../../references/story.md) for any new story. Verify the claim, figures and footage with [research](../../references/research.md). For an experiment, find the task, limits, unexpected behavior, counterexample and what was actually measured. For app and system design, take the developer’s view. Follow a familiar action through the backend and all the way back to the user.
2. Choose the **ending evidence** first. Pair it with a first frame that makes somebody want that evidence. Design the spoken line, visual action, short caption and first sound together. Use the [five ways to keep viewers watching](../../references/story.md#five-ways-to-keep-viewers-watching) to shape the opening and renew interest when a question resolves. Pick the move that fits the evidence. Use natural English. Skip generic hype, templates read aloud and “What if I told you”.
3. Use [episode studies](../../references/episodes.md) for a relevant precedent and its revisions. Borrow the reason a shot works. Invent a fresh object, action and payoff. The gift and Astra Reels set the current performance reference. The longer Silent Earth film is a storytelling study. EP-01 TikTok sets the current look.
4. For a new film read [the real look](../../references/insta-look.md), [direction](../../references/direction.md), [portrait footage and 3D](../../references/portrait.md), [voice and timing](../../references/voice.md) and [production](../../references/production.md). For focused edits, use only the relevant guides. These show the working formats:
   - [the EP-01 TikTok source](../../assets/example/ep01-tiktok/README.md)
   - the [starter contract](../../assets/starter/AGENTS.md)
   - the [Blinkit scene](../../assets/example/draw.js)
   - the [annotated Astra performance plan](../../assets/example/astra-performance.json)

## Use unboxed typography for all editorial text

**Never put editorial text in a pill, box, card, chip, badge or floating bar.** This covers captions, evidence labels, results, counts, annotations, legends and credits, in every new shot and edit in every renderer. Set them directly in clear space with deliberate alignment, type weight and spacing, at 40 px or more. EP-01 set “stored before the swipe”, “rank 2 → 5” and “10 links · 0 bytes of video” at 23–30 px, which is now too small. Remove decorative backgrounds, outlines, dividers and status icons. Keep the useful information. Reframe the action or adjust the continuous edge shading if contrast is poor. See [data and lower thirds](../../references/portrait.md#data-and-lower-thirds).

Objects that exist in the system being explained are drawn as themselves, and they may have their real outline:

- a data panel that models a real list, buffer, log or parameter store, titled in its header like a UI card
- a name plate on hardware, or on the rule a system enforces
- a token that is the message travelling on a wire
- the product’s own UI
- the Chrome window around a source page
- the progress bar

Each one must take part in the mechanism on screen. The real look gives their exact styles.

Preserve the approved blue focus outline and handles on the spoken word at the top. Keep genuine controls inside the product or device being demonstrated. Never borrow that UI style for added explanations.

## Profile invitation

Use the creator card in `assets/starter/creator-cards.js` as the exception for this interaction. Load Rahul’s real local photo from media/profile.png. Keep the compact button row close to the bio. Press the blue Follow button on “follow”. Change to grey ✓ Following three frames later. No avatar or goal footer. Keep the white Instagram profile sheet on top of the picture as the caption changes. Animate 15K to the 100K goal over exactly 45 frames at 30 fps, hold the last count for 0.36 seconds, then ease off. This is an aspirational animation. Never report 100K as a verified audience count.

**Centre the card vertically at y = 960 and blur what is behind it.** Rahul asked for both on EP-01.

- **Blur:** while the card shows, blur the frame behind it by 16 px and dim it with 20% `#171922`. Ease in over 0.28 s from 0.75 s before “follow”, and ease out over 0.3 s from 1.95 s after.
- **Sound:** layer a mouse click (`sfx/click.wav` from the shared library, −21 dBFS, 0.01 s before the word) over the button sound.
- **Custom renderers:** in a custom Canvas renderer call `CreatorCards.paint(ctx,'instagram',secondsFromFollow,portrait,{y:960})` after the blur, as the EP-01 `shots-tail.js` does.
- **HTML starter:** set `creatorCenterY: 960` on the follow beat. The starter positions the card but does not blur yet.

## Series defaults

- **Full 9:16 from first frame to last.** 1080 × 1920, 30 fps. Fill the canvas with the subject. Compose each shot in portrait. Track the action, stack comparisons and keep source proportions. Never center an untouched landscape strip with empty space above and below.
- Keep the typical Reel under 120 seconds including the tail. Let the story earn its length. Target 35–55 seconds for one-tool demos. Let a deeper story run longer when the proof needs it. Tighten weak lines before compressing the performance.
- Use Rahul’s designated Cartesia voice at **1.2×** for narrated Reels. A facecam take keeps his own recorded voice and never calls Cartesia. Direct emotion by thought. Keep quick joins, preserve small beats before a reveal and aim for real conversational variation. Use short diegetic sounds, no music or continuous background bed by default.
- **Episode tag upper left, on Let’s Design Reels only.** A Let’s Design product Reel from Tier 2 on shows `EP-NN Product` opposite the handle from the first frame to the last, for example **EP-01 TikTok**. Rahul set this on 23 Dec 2026: EP numbers go only to the system design videos from Tier 2, and the other videos he makes for Instagram take none.
  - **Every other Reel:** news, vibe coding, dev tools, AI and extras carry no EP number, and the corner stays empty. Set `plan.json` → `series.tag` to `null`. A facecam take is its own category. It shows the featured product’s lockup there instead and takes no EP number.
  - **Style:** match the handle exactly. Plus Jakarta Sans ExtraBold 800, 35 px, white, left edge at x=79 on the same baseline as rahul_mirji.ai. Keep it on screen through the hook, the Follow card and the loop.
  - **Number:** take the tag from `python3 "$S/scripts/products.py"` → `next.tag` before production. Store it in `plan.json` → `series.tag`, with `series.design` set. A revision keeps its release ID and its tag.
  - **The count so far:** EP-01 TikTok is release 99 and EP-02 Google Pay is release 100. Release 101, the Opus 5.6 tokenizer Reel, went out as EP-03 before the rule. Rahul kept it, so it holds EP-03. Release 102, GPT-Ada, was rendered with EP-04 but holds no number, and any revision drops the tag. The next Let’s Design Reel is EP-04, and each one after it adds one.
  - **Checks:** `archive_video.py` and the starter’s render step refuse an EP number on any other Reel, and a Let’s Design Reel without its number.
  - **Subject:** the product name.
  - **The corner:** nothing else goes there.
  - **Drawing it:** the HTML starter draws the tag from `series.tag`, and the EP-01 template draws nothing when it is `null`. In a custom Canvas or Three.js renderer draw it after the vignette with the handle.
- Bold **rahul_mirji.ai** upper right and short timed captions on the cream stage. No bottom presenter or mascot.
- **Progress bar under the caption on every Let’s Design Reel.** Use four to six chapter stages, five in EP-01.
  - **Placement:** node centres at y = 404, about 10 px below the caption, with the official product mark at the left.
  - **Colour:** the progress line uses the product’s own colour pair, cyan → red for TikTok.
  - **Hiding:** hide it during the opening, the closing loop and full-bleed visuals.
  - **Other Reels:** use it only when the story moves through four to six named stages. Add no other chapter strip or timeline.
  - See [progress bar under the caption](../../references/insta-look.md#progress-bar-under-the-caption).
- **No evidence labels.** The bottom of the frame stays clear, as Rahul asked after EP-02. Say who observed, proposed or measured something in the voice, show the original words on the Chrome-tab source page, and list what is illustrative in the post caption and `sources.md`. A facecam take carries none. Its post caption names the example data.
- **Show the backend in every system-design story.** Start at the tap. Show which services exchange requests and replies, who owns the data, the exact decision or state change, and what happens on a meaningful failure or race. Keep the same request and result visible through the return path. Say which internals are illustrative. See [backend direction](../../references/direction.md#inside-the-backend).
- **By default give one spoken follow invitation near the middle.** Earn it with a reveal, keep the action moving and go straight back to the open question. Sync the Follow interaction to the invitation. When Rahul has approved a specific comment or share CTA, use that instead and supply the promised resource.
- **Match the Queen of Clubs reel in every renderer.** Use Plus Jakarta Sans at 72 px, or 82 px for short hook and reveal beats, at 1080 × 1920. Use Medium 500 in muted gray for context and ExtraBold 800 in white for the spoken focus. Keep punctuation inside one blue box with two white-rimmed blue handles, top left and bottom right. Never underline. See the [caption examples](../../assets/top-captions.png).
- **Keep the soft top and bottom vignette.** Match these [three reel frames](../../assets/queen-of-clubs-look.jpg). Fade dark navy into the picture from both edges, leaving the action sharp and the middle clear. Put captions, branding and the Follow interaction above the gradients. Use the starter’s automatic overlay or the [same settings for Canvas, 3D and other renderers](../../references/portrait.md#captions-and-vignette). On the cream stage use the `ui` preset for the whole Reel, as EP-01 does. Every Reel frame needs one visible top and bottom vignette, including light backgrounds, UI close-ups, transitions, the Follow shot and the loop. Choose strength by scene. Never skip either edge based on brightness, palette or text color. Keep captions and the handle light above the navy wash. Inspect the brightest and darkest encoded shots and both sides of each palette change. A failed vignette check blocks release. See the [render and export checks](../../references/portrait.md#vignette-checks).
- **Loop every new Reel in voice and picture.** Write the last phrase and hook as one continuous thought. Pay off the story first. Match movement, framing, captions and sound over the boundary. For script reviews include the spoken join and the visual match. For releases play the encoded ending into the opening twice. See [story](../../references/story.md#write-the-join-and-the-invitation) and [release checks](../../references/production.md#release-checks).
- Make every concept visible through something changing. Use the real product UI on the drawn device, specific hardware drawn front-on and real data structures. Choose a device when it helps explain the action. Every laptop scene uses the MacBook emulator. For phones, keep the iPhone upright at constant scale and slide it to make room. In EP-01 it moves from the centre to the left over 0.7 s as the prebuffer panel arrives. Keep all effects inside the screen. Size the phone to read instead of enlarging a component inside it.
- Ground the big claim early. Distinguish a proposed design, simulation, reported demo and measured result, in the voice and the post caption rather than with on-screen labels. Resolve the promise with the original evidence, a human consequence or a sharp callback before the loop.

**Release** only after inspecting the encoded picture and listening to the mix. Check the exact action against the spoken word, then try the story muted. Give the verified local MP4 first, followed by useful links to the script, captions, evidence and editable project. State relevant assumptions or verification gaps. Check the ledger and give the next candidate after a new master. Publication requires an explicit request.
