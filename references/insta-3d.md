# 3D shots for Insta-Kit

Use [EP-01 TikTok’s technical style](insta-look.md) for the cream stage, front-on drawings, real UI rebuilt in code and locked explanations. **Shazam V2** is Rahul’s reference for the surrounding physical story. Use 3D for the following shots.

- the Let’s Design product opening and closing loop
- an object whose volume is the point, such as the EP-01 retrieval funnel
- a location or physical action that makes the viewer’s problem or the way a device senses it immediately clear
- an entire assembly, teardown or mechanical explanation where the viewer must see how parts fit. Follow the [camera and modelling guide](mechanism-shots.md) from shot planning through review.

This guide covers those 3D shots and takes precedence over older shot examples. Keep approved footage in untouched parts of older edits. Long-form YouTube keeps its own rules.

Use real geometry, lights and a camera in Three.js, Blender or an equivalent renderer.

- **Studio light.** For the opening, loop and technical stage use a white key, a weak fill, a rim and a hemisphere over a shadow-catching floor on cream. The values are in [the real look](insta-look.md#3d-shots-the-opening-and-the-loop). Avoid saturated coloured lights, glow, fog and bloom. Near-white tints are fine.
- **Photos:** they may appear only as what they are in the story, such as feed thumbnails on plates in the opening and the funnel. Keep screenshots, still backgrounds, screen recordings and flat maps out of 3D shots. Panning, warping or tilting a picture does not add depth.
- **Identity assets:** the ones below are required where relevant.
- **Sources:** rendered sequences from the actual animated 3D project are fine. Keep the editable source.

**Identity assets.** Follow [people and logos](people-and-logos.md). Show a stationary real photo of each named person and original official logos on first mention. Show anonymous human actions through the real product UI and licensed real photos, as the real look describes. Use Rahul’s approved creator headshot inside the circular Instagram Follow portrait. Keep the local file out of the public skill. Timed captions, the creator handle, labels, leader lines, interactive controls and the Follow overlay can be drawn over the scene. They cannot replace the scene.

## Physical scenes

Use the [Shazam story](product-design.md#write-and-stage-the-story) to choose the location, the hero prop and the exact point of contact. Establish the place briefly, show what creates the input, then follow it to the part of the device that receives it. Cut close enough to see the effect. In Shazam the guitar drives expanding waves from the speaker grille. They meet a microphone port, become a single trace and then a spectrogram. The full iPhone shows the tap, listening state, result and later playback. Keep the hardware steady and controls readable during interaction.

### Forma and headless Blender

1. Check [shared components](components.md) and the asset library first. Local Shazam examples include `3d-models/terra-cafe-v1.blend`, `3d-models/soundbar-grille-v1.obj`, `3d-models/phone-mic-rail-v1.obj` and `shazam-ios-v1`. Work on a copy of a pinned model.
2. Prefer [Forma](https://github.com/cxz/headless-blender-forma) for lightweight Rust solid modelling such as bores, grilles, ports and repeated cuts. Check `command -v forma` and the local build at `$S/videos/118.shazam-v2/sets/tools/forma/target/release/forma`. The tested build is 0.4.2, revision `bbd102391bb58932fdbcc3a5865486ccb5245487`. Keep the source alongside the mesh. Example command in a new shot folder, with `FORMA` set to the verified executable, is `"$FORMA" eval --strict --out part.obj part.forma`. Inspect the openings, normals and units. Convert millimetres to metres once. Instance repeated sections. If Forma is unavailable or the shape is organic, model directly in Blender.
3. Use Blender Cycles headlessly for the set, materials, focus, camera, lighting and moving geometry. On a supported Mac check the Metal device. Run a low-resolution motion proof before the final pass. A typical invocation is `blender -b --factory-startup --python-exit-code 1 -P scene.py`. Keep the editable .blend, camera markers, scripts and numbered frames. Inspect the actual asset at the closest angle.
4. Light the location from believable windows and fixtures. Use bevels, roughness, reflections, contact shadows and restrained depth of field to separate the subject. Move the camera to reveal a cause, then stop on the consequence. Return to the cream technical stage for diagrams. Reuse proven screens and matching sequences, retimed to the new words.
5. Anchor an explanatory overlay to projected 3D coordinates on every frame. Sync gesture, contact, sound and reaction. For a sound demo, use a cleared or original cue under the voice, derive the waveform and peaks from that cue, and let the listener hear it again at the payoff. Distinguish slowed or illustrative effects from measured results. Keep a separate test clearly identified.

### Smooth motion

**Render moving 3D location and detail passes at 60 native fps.** The Shazam V2 edit ran at 30 fps, but its five moving café passes supplied about 10–13 different camera samples per second. Blending neighbouring samples softened moving edges. Keep its pace and increase the real sampling rate.

- Mark the first and exclusive last **30 fps edit frames** from the voice cues, including transition handles. For a span of `N` edit frames, render `2*N` consecutive source frames. Set Blender’s frame rate to 60 with `fps_base = 1`. Evaluate camera, focus, geometry, particles and projected anchors at `j/60` seconds from the start. Preserve duration when retiming existing keys or simulations. A two-second move uses 120 unique evaluations.
- Keep the Reel at **1080 × 1920, 30 fps**. Local edit frame `i` reads zero-based source frame `2*i` and its matching anchors. Use `1+2*i` for files numbered from one. Preserve the 60 fps pass for inspection. Never fill missing motion by holding, duplicating or blending sparse stills, or by changing an FPS label. Deliberate still holds and a locked plate under animated UI are fine.
- Check frame coverage on the source pass before compositing. For numbered Blender plates use the [source frame check](mechanism-shots.md#review-the-moving-shot). Review the fastest move and contact at normal speed, then step through adjacent frames on both sides. Look for stutter, double contours, flicker, moving masks and a signal missing its target. Check the encoded Reel muted at phone size and again with sound through the callback and loop.

Local study under `videos/118.shazam-v2` — `sets/studio.py` builds the set, `sets/dolly.py` sets the camera paths, `sets/pressure.rs` projects the waves, `riff.py` measures the cue and `cafe.js` joins the views. Replace the old frame counts and fractional frame blending when reusing these files.

## Research, then stage the action

Start with [component inventory and reuse](components.md). Apply [physical direction](physical-direction.md) to each prop and its environment. Give hero hardware the same evidence standard as real UI. Compare shape, joints and installed action against actual reference views. Hold the working state through any teaching cutaway.

- **Search and reference.** Still run the mandatory search. Study reference screenshots, recordings, diagrams and real test runs privately, and record their sources and limits. Rebuild the verified state with working controls and exact output on the device. Identify reconstructions, examples and proposed designs. A render cannot establish a real measurement.
- **MacBook.** Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail.
  - Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad.
  - For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Model the hinge, keyboard, deck and trackpad in real 3D.
  - Use native macOS menus, window controls, typography and pointer behavior.
  - Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size.
  - Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.
- **Staging each line.** For each line specify the object, visible verb, contact cue, changed state, camera and sound. Show the situation the speaker names. At “8 AM” a person holds the iPhone, the clock reads 8:00 AM, a thumb opens Maps and taps Directions.
  - Rig a believable grip, joints, contact, occlusion and reaction, and keep the target readable at contact.
  - Use the iPhone 18 Pro Max form throughout. Drive the screen from live UI or a second 3D camera with a clipped display.
- **One item through the mechanism.** Carry one recognisable item from gesture through the mechanism to the receiving screen. Keep its colour, identity, direction and destination consistent. Let it arrive before the next action. Show what breaks under load and how the fix changes the outcome.
- **Logos.** Mount the original approved artwork on a lit object or show it directly on the name, as with Google DeepMind. Preserve the original face of the mark.
  - A mark may separate only into its own colour layers, registered so they recombine exactly at rest. The EP-01 opening lifts the TikTok note’s cyan, red and white layers apart. Never rebuild a mark from other images.
  - Keep the correct era and scope. Never imply an undocumented partnership.

## Match the real interface

Before storyboarding, choose one platform, theme and version. Study first-party screens for the gesture, pending state, success, failure and recovery. For iOS apps, the App Store screenshots are first-party captures. See [the real look](insta-look.md#real-product-real-people-real-places) for how to fetch and measure them. Keep an annotated reference for each shot. Copy the product's real control names, type scale, icons, spacing, borders, indentation, status colours and disabled states into editable screen components. Keep demonstration data fictional and consistent. Verify that the permissions and settings in the example allow each action.

**The GitHub reference** shows the timing to borrow.

- It opens a stack around 0.4 seconds, settles the callouts by about 1 second and carries the same commit into the interface.
- Around 67–85 seconds it follows a job from the Actions list into the runner and back to a completed step.
- Around 106 seconds it revisits a lock shown near 47 seconds.

Borrow the continuity and timing. Leave out the red cartoon presenter and bottom mascot. Its chapter strip became our [progress bar under the caption](insta-look.md#progress-bar-under-the-caption). Verify technical claims independently.

For a GitHub check, keep the pull request number, branch and commit attached to the correct row. Click the real control, follow that row into the job and open the exact log line that explains the result. Keep the camera locked. Highlight the row in place and open the log in its own front-on shot. Animate only the state that changed. Keep previous results tied to previous versions.

**Compare the rebuilt UI with the source** at the same viewport and scale.

- Check an overlay of the two at rest, contact and completion. Correct drift in silhouettes, spacing, controls and text.
- Remove documentation highlights and private data.
- At phone size, make the device large enough that the decisive value reads without a crop or zoom, and hold it.
- Use the space beside the device for the system and its consequences, as EP-01 puts the prebuffer panel beside the phone.

## Open a Let’s Design episode

Start with the official product mark, dimensional, on the cream stage under neutral studio light. On “design” stagger the separation into distinct working layers. Aim for six or seven when the story supports them. Use real functions or teaching steps the voice names as such. Never invent infrastructure to fill the stack. Place the smaller mark and wordmark centred below. Check the silhouette, readable gaps, leaders and safe areas at phone size.

**Build every layer as a working miniature of its label.** Rahul compared our EP-02 stack with the Stripe reference: its layers are detailed according to what they are labelled, ours were “just black cards”.
- **Slab:** a light metal tray with a dark glass face, so a bright rim separates each layer.
- **Face content:** fill at least 60% of the face with something lit and specific to the job. Use a screen showing the real value, a raised object with height, or both:
  - a caged vault
  - a key on a screen
  - lit score blocks
  - a two-cell ledger
  - a bank hall
  - rows of server blades
- **Spacing:** slab tops at least 0.8 × the slab’s on-screen height apart, so each face shows below the one above.
- **Labels:** 40 px labels on short leaders, alternating left and right. Each carries the official logo of the layer’s owner, or a monochrome pictogram for a generic job.

Hide the labels and check that a viewer can still name each layer. The numbers are in [each layer is a working miniature](insta-look.md#3d-shots-the-opening-and-the-loop).

Don’t fly the camera into the stack or ease a layer toward it. Rahul rejected that as too much motion on EP-01. Hold the opened stack while the product name lands, then cut to the first front-on story shot. Each layer gets its own shot when the story reaches it, and the progress bar names the chapter. Close the Reel by folding the same stack back into the mark for the loop.

## Make scale, time and computation visible

These are 3D options for when depth itself explains the idea. For a spoken scale word in a 2D story, use the full-screen thumbnail wall from [the real look](insta-look.md#moments-that-need-a-picture).

- **Distance and traffic.** Build roads, buildings, junctions, lane markings, moving vehicles and the destination. Keep the route attached to the road as perspective changes. Show an individual brake light, then pull up and back like a drone until the queue stretches into the distance. Establish real scale with repeated geometry, spacing and parallax. Check that the spoken distance fits the model.
- **Past and future.** For a speed comparison, replay the same route at matched times on separate physical road layers. Change spacing and speed. Distinguish measured, historical, live and predicted conditions. Let the viewer see the changed decision on the original device. A static line chart cannot carry this beat.
- **Graphs and messages.** Give each node a meaningful state. Animate a message along a real edge. Show receipt, combine the arriving values, visibly update the node and only then send the next round. For fan-out, show the branching point and who is eligible. Preserve sequence where it matters. Avoid decorative pulses across unrelated edges.

## Direct and check the cut

- **Pacing.** Plan a new consequence every 10–20 seconds. Cut within that interval whenever the next angle reveals more. Match the moving object and eye position through the cut.
- **Motion and light.** Use anticipation, acceleration, eased stops and secondary settling. Give the subject a shaped key, restrained fill, rim separation and grounded shadows. Keep the brightest contrast on the decision.
- **Sound and holds.** Sync a short sound to physical contact. Hold the proof long enough to read.

Review the 3D source first. Then inspect these at phone size:

- the opening and the split
- each peak, and each contact ±1 frame
- delivery, failure and recovery
- the invitation and the loop

Check muted for cause and effect, then with voice and effects. Confirm every scene has depth and purpose, all labels clear the action, and all named people and official marks match their sources. Verify each human action reads with labels hidden.

## Follow interaction

Use the shared creator-cards.js above the continuing action.

- **Portrait:** decode the real local media/profile.png before the first visible frame. Never substitute a modelled avatar, generated face or initials in a release.
- **Card:** keep the compact 792 × 414 sheet in design units, centred vertically at y = 960. Leave about one text line of padding between the bio and buttons. Keep Message neutral.
- **Blur:** while the card shows, blur the frame behind it by 16 px and dim it with 20% `#171922`, as [the real look](insta-look.md#people-and-the-invitation) describes.
- **Press:** show white Follow on blue through pointer contact at the spoken word, with a mouse click over the button sound. Switch to grey ✓ Following three frames later at 30 fps. Keep the click ripple aligned.
- **Count:** preserve the in-profile 45-frame aspirational count. No goal text, footer or duplicate follower line beneath the card.
