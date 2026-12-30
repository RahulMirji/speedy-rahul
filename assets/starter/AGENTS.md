# Authoring this Speedy Rahul episode

Rahul explicitly requests **Cartesia only** for all generated speech, including tests and pickups. Use the installed Speedy Rahul `scripts/produce.py voice` workflow, the saved series speaker and Sonic 3.6 at 1.20× during synthesis. Follow `references/voice.md` for emotion and pauses per thought. Never try another voice, use a fallback or speed up a take afterward. If unavailable, stop narration and report the blocker. Preserve original facecam audio.

If Rahul supplied his own webcam or talking-to-camera footage, this starter is the wrong template. Follow the installed Speedy Rahul references/facecam.md and start from assets/facecam. Never synthesize a voice for his take.

Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail. Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad. For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Use native macOS menus, window controls, typography and pointer behavior. Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size. Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.

For modelled assets follow the installed Speedy Rahul references/components.md and references/physical-direction.md. Inventory and search first with scripts/components.py plan. Reuse and pin verified parts. Research, build, inspect and register missing components before linking them. Keep this kit’s format and recheck contact, lighting, camera stops and readability in this shot.

For physical builds, teardowns and internal mechanisms follow references/mechanism-shots.md in the installed skill. Test the most difficult move and compare real camera angles at the working joint before the full render. Lock the camera for UI and diagrams. Keep captions top centred and the physical action clear.

Use **iPhone 18 Pro Max** for every phone emulator or drawn handset. Match the thin metal frame, rounded OLED display, Dynamic Island, side controls and iOS status area. Study real captures as references. Explain Android-only mechanisms on a separate labelled drawing. Use 1320 × 2868 for portrait screen artwork. Keep hardware fixed during a UI close-up. Check the screen mask and safe areas at peak motion.

For Insta-Kit, read references/insta-look.md in the installed skill and start from assets/example/ep01-tiktok, the approved EP-01 TikTok build. It uses a cream stage, front-on 2D technical drawing, real UI rebuilt from first-party captures, licensed real photos, sources shown as articles in a Chrome tab and a locked camera. For new Let’s Design episodes use the Shazam V2 story guidance in references/product-design.md. Follow references/insta-3d.md for the opening, loop, physical mechanisms and real-world scenes. Use Forma and headless Blender for detailed physical inserts, with 60 fps source motion and exact sampling for 30 fps delivery. Follow the installed Speedy Rahul references/people-and-logos.md. On first mention show a verified real photo of each named person and the original official logo or crest of each named company, product or organisation. Keep editorial photos still. Show human roles acting in context, with a visible result. Log asset sources and check the exported actions muted with labels covered. Preserve Rahul’s Follow portrait. Use the legacy crop and phone helpers below only for existing edits or layout studies.

Read Speedy Rahul’s SKILL.md and its linked look, story, voice, direction, portrait, research and production guides before building. Review the applicable episode study. Respect any approved interval, copy or request for a narrower edit. Work here, leaving the starter and old releases intact. Preserve the original media. Use media/ for local assets and check that profile.png belongs to the creator before using it in the CTA.

## Match each shot to its voice cue

Read the progress bar and content bounds from `SCORE.reelLayout`. Keep the bar at `progressY` and fit all components below it between `contentTop` and `contentBottom`, including source windows. Reuse the current template bindings when adapting an earlier episode.

For every new technical Reel, apply the “Technical explanation check for Insta-Kit” in the installed Speedy Rahul guide `references/product-design.md`. In the narration, name each essential mechanism and explain the input, decision, state change, result and trade-off. Animate the same example working, failing and recovering. Check the explanation by listening without the picture, then follow the evidence muted. Resolve anything that only appears as a label.

Make every camera move and cut guide the viewer’s eye. Name the subject, the motion to follow and where the eye should land. Keep that path continuous through the loop. Remove aimless swings and check it muted at phone size.

Use the installed Speedy Rahul guide `references/direction.md`, section “Cut on action and hold the result”. In each handoff's action notes, name the object that carries across the cut, its lighting or focus change, the sound cue and the result that needs a pause.

For a layered explanation, mark the active component in the shot notes. On its name, give that layer its own front-on shot and show it working: the part appears, its wires draw on and a token carries the request. Keep the camera locked. Never zoom in and settle back. For an interaction, identify the control, the item that travels and the visible result. Animate the tap inside the app. Check the exported sequence muted and confirm that the item arrives before anyone acts on it. See the installed Speedy Rahul product guide for the WhatsApp example.

## Keep the series in sequence

For new videos run the installed Speedy Rahul references/research.md live search before scripting. For the Let's Design product series also read references/product-design.md in that skill. Keep series.design in plan.json with the same release ID on revisions. Verify the private product index after archiving.

Use the installed skill’s references/series.md and references/studio.md. Run scripts/series.py status before selecting a topic. Keep the generated series.id and confirm series.pillar in plan.json. Use the same ID for a revision. Preserve the visual object and its cue ID when editing 3D chapters. Change content in plan.json and keep native word anchors. Never paste private goals, voice settings or series history into an episode.

## Save every completed render

For all new shorts including system design, follow the Headroom cover instructions in the installed Speedy Rahul references/mechanism-shots.md under Portrait cover. Use a fresh pose from the video if Rahul appears on camera. Otherwise use the saved template portrait.

Follow references/shared-library.md in the installed Speedy Rahul skill. Check shared assets first and link verified originals. Package each master and revision with its thumbnail, captions and post text under exports/Instagram in its own folder. Only Rahul deletes finished releases. The installed render command handles packaging. For custom renders run the following after final checks.

```sh
python3 "$HOME/.codex/skills/speedy-rahul/scripts/archive_video.py" "$E/final.mp4"
```

Verify audible speech through `UPLOAD.mp4` and confirm the same revision under `videos/00 - Uploads`. Never deliver `picture.mp4` or render into either shortcut.

If a custom master lacks plan metadata, add --episode-id and --pillar to the archive command. Confirm the last and next entries with scripts/series.py status. Set `E` to this episode's absolute path. Verify and link the printed release file. See the skill’s production guide for additional mobile or sound versions. Skip previews, proof clips, rehearsals and unfinished renders.

## Every screen, every build and edit

**What can I make better on this screen to give this video a shot at tens of millions of views? What’s the X factor I’m adding?**

Ask this privately about each shot, insert, transition, hold, caption change, sound cue and loop join at planning and again in the finished cut. Give each one a specific reason to watch, replay or share. Record the concrete direction in the shot notes. Check at phone size muted and with sound. Improve weak moments and recheck within the requested edit scope. Protect the evidence, approved intervals and intentional quiet. Never promise reach.

## Use unboxed typography for all editorial text

**Never put editorial text in a pill, box, card, chip, badge or floating bar.** Editorial text means captions, evidence labels, results, counts, annotations, legends and credits. This applies to every new shot and edit in every renderer. Remove decorative backgrounds, outlines, dividers and status icons. Keep the useful information. Set it directly in clear space with deliberate alignment, type weight and spacing. Reframe the action or adjust the continuous edge shading if contrast is poor. Check each text entrance, hold and exit on the encoded video at phone size.

Add no small text anywhere: no evidence labels, credits, disclaimers, footnotes, sublines or notes. Free text is at least 40 px. Text the viewer must read inside an object is at least 28 px. Draw a bank that holds someone’s money as a bank building with its account record, not a server rack. Keep every component 12 px clear of the next. In the EP-01 template, run `node render.cjs "$PWD" layout 3` before rendering. See references/insta-look.md.

Some objects exist in the system being explained, so they are drawn as themselves with their real outline. They are data panels that model a real list, buffer, log or parameter store, name plates on hardware or on the rule a system enforces, tokens that are messages travelling on a wire, the product’s own UI, the Chrome window around a source page and the progress bar. Each must take part in the mechanism on screen. references/insta-look.md gives their exact styles.

Preserve the approved blue focus outline and handles on the spoken word at the top. Keep genuine controls inside the product or device being demonstrated. Never borrow that UI style for added explanations.

## Story and performance

Choose the checkable payoff first. Plan the first visible action, first spoken claim, timed text and first sound as one event. Write a connected English story with contractions. Keep the typical full Reel under 120 seconds. Do not add ambient sound or music by default.

- For system design, follow a request through the actual backend participants, the authoritative decision and the replies back to the device. Show one concrete failure or race and the mechanism that handles it. Say in the voice which implementations are proposed. Insta-Kit puts no evidence labels on screen.
- Give one spoken invitation to follow near the middle after a useful reveal. Keep the story moving underneath it. Leave the closing moments for the answer and loop.
- Write the final phrase into the opening line and split one continuous shot across the cut. Match movement, camera, sound, captions and voice. Check the encoded last seconds directly into frame zero twice, both with sound and muted.

- Direct a chapter with performance fields emotion, read, gap, pause, shape and stress. See assets/example/astra-performance.json for a worked script and references/voice.md for actual settings. Use the installed Cartesia speaker at 1.2×. Preserve the original text in say. Read allows case and punctuation changes. Typical joins add 0.02–0.06 seconds. Use pause hold around reveals and keep for a fragile phrase. Listen to edited joins and verify every cue against the updated word times.
- Every shot uses the full 1080 × 1920 canvas. Track the subject of a landscape source or stack crops. Use portrait(src,{iw,ih,cx,cy,sw,x,y,w,h}) for a clamped crop. Use its html and its point(px,py) projection for callouts. Supply the actual source dimensions. Never center wide B-roll between blank bands. Review the final portrait.json report in addition to inspecting the pictures.

## Episode plan

Use plan.json with a topic name, a tail in seconds and chronological chapters. Start with zero tail and zero final performance gap for the loop. This short fragment illustrates the schema. Write a complete story before synthesizing.

```json
{
  "app": "Example tickets",
  "tail": 0,
  "chapters": [{
    "label": "Hold",
    "performance": {"emotion":"curious","gap":0.045,"pause":"hold","shape":"question","stress":"seat held"},
    "ink": false,
    "beats": [
      {"id":"seat","say":"One seat left.","focus":"seat","hit":1,"action":"Keep B12 visible in both maps. One seat glows."},
      {"id":"press","say":"You tap it.","focus":"tap","hit":1,"action":"Touch B12. Launch the request at contact.","fx":[["tap",0,-18]]},
      {"id":"held","say":"Now it’s held.","focus":"held","hit":2,"action":"The one row changes from free to held. The other map dims.","fx":[["match",0,-22]]}
    ]
  }]
}
```

- A chapter is a natural narration paragraph. Each beat has a unique id, say and action. Join the say fields with single spaces to read the script. Use punctuation for cadence. cap can show a short equivalent (e.g. “₹84” for spoken words). focus must occur literally in the visible caption. Keep the entire phrase within two lines. hit is the zero-based native word within the beat at which the highlight and action land. Check the actual words. Default is 0. Only use native to match an equivalent tokenization when provider spelling differs. Never use it to hide a rewritten line.
- fx is a list of [sound, offset in seconds relative to hit, peak dBFS before mix]. Use tap, key, fail, air, slide, match, ok, pop, paper or a short cleared local sound like media/train.wav. Avoid a sound per word. Allowed gain range is −50 to 0. Keep sounds under the voice. Keep effects inside the timeline with sufficient tail.
- The tool creates script.md, script.json, score.js, score.json and captions.srt. Change plan.json or the take, then regenerate. Preserve unedited provider marks in the raw take cache. Use the remapped native starts and ends for final cues.

- Match the Queen of Clubs reel. Center one or two short lines near y=269 in Plus Jakarta Sans (local alias Jakarta), 72 px or 82 px for hero beats, with 1.33 line spacing. Use muted gray Medium 500 for context and white ExtraBold 800 for focus. Include punctuation in one square-corner blue outline with a faint blue fill. Add white-rimmed blue handles only at top left and bottom right. Never underline. Reserve word positions and reveal them on speech.
- Captions follow native word times. For condensed display tokens, capWords lists the zero-based native word index for each displayed word. Example — “GPT six point three is a” becomes “GPT-6.3 is a” using [0,4,5]. Set hero true for a short emphasis. Use reveal false for an intentional whole phrase. Never give away a later reveal.

## Scene code

The starter automatically adds the soft navy top and bottom vignette and caption gradient from episode 52. Keep the center clear and text sharp. The default is `footage`. Use `vignette: 'stage'` for cinematic 3D, `'table'` for object demonstrations or `'ui'` for screens. On the cream stage of the real look use `'ui'` for every shot. See vignette.js for all presets. Set `vignette: false` only when this frame has already received the shared Canvas pass. Every Reel frame needs one visible top and bottom vignette, including light backgrounds, UI close-ups, transitions, the Follow shot and the loop. Choose strength by scene. Never skip either edge based on brightness, palette or text color. Keep captions and the handle light above the navy wash. Inspect the brightest and darkest encoded shots and both sides of each palette change. A failed vignette check blocks release. Custom Puppeteer captures must install the guard in `scripts/vignette-guard.cjs` as shown in `references/portrait.md`. For a custom 2D canvas compositor call `rahulVignette.paint(ctx, 'stage')` after the scene and before the captions, handle and Follow interaction. Apply the gradients once. Avoid full-frame blur, except the timed blur behind an open source page (12 px) and behind the Follow card (16 px).

Define `function shot(s)` in draw.js. Return an object with html (the full visible mechanism), and optional ink for charcoal. The template places brand and caption above footage. Return hideBrand true when a CTA already carries the handle. A custom caption HTML string replaces the default for bespoke titles. A Let’s Design Reel carries the progress bar under the caption from references/insta-look.md. The HTML starter has no built-in progress bar. Draw it inside the scene html so it sits under the vignette, following shots-head.js in assets/example/ep01-tiktok. Add no other timeline or chapter strip. Place any relevant counters directly in the demonstration. All script tags are classic scripts loaded in order. Call the reusable helpers from within shot or functions invoked by it, after core.js has loaded.

```js
function shot(s) {
  const held = s.t >= cue('held');
  const pulse = s.p(cue('press'), .22);
  const seats = ['B10','B11','B12','B13','B14'];
  const map = seats.map((id,i) => {
    const chosen = id === 'B12';
    const bg = chosen ? (held ? 'var(--wash)' : 'var(--blueBg)') : 'var(--line)';
    const label = chosen ? (held ? 'Held' : 'Free') : 'Sold';
    const y = 740 + (chosen ? 12*Math.sin(Math.PI*pulse) : 0);
    return box(92+182*i,y,168,'<b>'+id+'</b><br>'+label,
      'font-size:39px;text-align:center;padding:40px 0;border-radius:32px 32px 12px 12px;background:'+bg,'',true);
  }).join('');
  return {html:map + receipt('B12',held?'Held':'Free'),value:held?0:1,unit:'available'};
}
```

This tiny state example demonstrates the API only. Draw the tap, second shopper, request path, actual row and response in an episode. Never deliver unchanged example scenes.

- `s.t` is absolute time in seconds, `s.f` the frame, `s.b` the current beat with id, words, start, at, end, chapter and frame. `cue(id)` returns absolute action time. `cue(id,wordIndex)` returns a particular native word start. `s.p(seconds,duration)` and `s.move(id,duration,offset)` give smooth 0…1 progress. `ease`, `out`, `clamp`, `lerp`, `esc` are global. Calculate every state from time. Use a stable seed for any generated positions. Avoid CSS animation, setTimeout, live network, autoplay video and order-dependent side effects. Predecode time-based media into deterministic local frames.
- `box(x,y,w,html,style,cssClass,guard)` and `htmlImg(src,size,style)` return strings. Use `surface` and `mono` where appropriate. Mark key objects with guard=true to catch canvas escape or overflowing text. Keep essential values inside the global content box from references/insta-look.md, x=40…1040 and y=500…1650, and use the same box in every shot. `route([x1,y1],[x2,y2],progress,color,arcHeight,tokenHtml)` draws an independent backend journey. `receipt(title,value,progress)` sets a short result as plain text in clear space below the subject. Omit redundant readouts. Keep `surface` for actual surfaces in the scene.
- `phone(x,y,width,height,content,{zoom,fx,fy})` creates a fixed shell with a 12px rim on all sides. Use constant width and height. Normalized fx and fy anchor the inner zoom. For real chrome leave phone zoom=1. Wrap just the active app component in `detail(x,y,w,h,content,{zoom,fx,fy})` inside the screen. For new Insta-Kit Reels leave the detail zoom at 1 and make the phone large enough to read. Keep status and navigation bars in fixed sibling layers above it. Never place app UI in a sibling, use fixed positioning or transform the shell or a parent to enlarge it. Verify all four corners at peak motion. A backend counterpart is a separate data object.
- Mark the spoken invitation beat with `"follow":true` and set `hit` to the native index for “follow”. For example, `{"id":"invite","say":"Enjoying this? Follow for more.","focus":"Follow","hit":2,"follow":true,"creatorCenterY":960,"action":"Keep the two requests visible.","fx":[["tap",0,-24],["media/click.wav",-0.01,-21]]}`. Link `sfx/click.wav` from the shared library as `media/click.wav` for the mouse click. The HTML starter plays the approved creator-cards.js Instagram profile over the surrounding caption cuts. Allow 0.70 seconds before and 1.93 seconds after the spoken invitation. Use the compact sheet with the real media/profile.png, no goal footer. At t=0 the pointer presses blue Follow. At frame +3 it becomes grey ✓ Following. The aspirational count animates from 15K to 100K over 1.50 seconds. In custom renderers call CreatorCards.paint(ctx, "instagram", t, portrait). Set `creatorCenterY: 960` to centre the card vertically, as approved on EP-01. The HTML starter positions the card but does not blur behind it yet. A custom renderer blurs the frame by 16 px and dims it with 20% `#171922` while the card shows. See shots-tail.js in the EP-01 example.
- `window.seekFrame(frameNumber)` draws one frame. Open index.html?frame=90 after compilation to inspect. The renderer seeks every frame independently. For nontrivial data state, write small explicit tests for the conserved count, the denied operation and recovery in the episode. Code checks cannot verify that an animation matches its narration.
