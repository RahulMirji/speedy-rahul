# Build once, reuse across formats

The kit chooses the format. The shared component owns shape, materials, scale, joints and deterministic motion. Both presets and custom scenes use the same part. Keep editorial text, world lighting, timing, product data and the room outside its geometry.

## Inventory before modelling

1. From the script and cover, list distinct objects including supporting parts, host, interaction and closest view. Group repeats. Distinguish physical props from UI, actual data and explicit teaching models. Search once for all names. Keep normal factual research on every story. Only repeat asset research on a miss, change of model, incompatible shot or uncertain provenance.
2. With S set to the skill root, run the batch lookup below. It reads the bundled index, local shared catalog and loose component filenames. Search alternative names and inspect local candidates before declaring a miss. The short result is enough for triage. Avoid loading the full catalog, old episodes or mesh source into context.
3. Read only the chosen card. Check the real host, action, limits, scale, rights and tightest crop. A related name is a lead. A phone board cannot take a laptop stick. A software model cannot be represented faithfully by changing a chip label. Reuse an existing asset by ID and configure its exposed options. A camera or colour change alone rarely warrants a new asset.
4. For ordinary files such as marks, textures, fonts and existing 3D models, use [the shared library](shared-library.md). Inspect the actual bytes and rights. Keep private material local. Never run downloaded component code without review.

```sh
C="$S/scripts/components.py"
python3 "$C" plan "laptop RAM" "phone RAM" "server" "speaker" "MacBook"
python3 "$C" show rack-1u-v1
```

Set SPEEDY_RAHUL_ROOT to the same absolute project root for both kits outside an installed workspace. Use plan without --project before studio.py creates a new folder. An optional --project "$E" saves the search inside an editable project. The lookup installs missing bundled modules locally. It never downloads assets.

## Use a hit

In a studio brief include one shot like the following among the other shots. The compiler pins its module and dependencies automatically. Use explicit action and cue. Give the mechanism time to reach contact before the named word and enough time to read the result.

```json
{"line":"Watch the carrier handle open before the drive slides out.","mode":"part","component":"rack-1u-v1","options":{"bay":5},"cue":"open","sound":"tap","action":"Open bay 05 on its hinge. Slide only that tray. Keep the number and empty recess in view."}
```

For a custom scene use the existing episode E. Link only the required modules. Import the named build function from the episode-relative path in a Three.js module. The existing MacBook adapter uses its own listed helpers. Verify pins before proof and packaging.

```sh
python3 "$C" use rack-1u-v1 woofer-v1 --project "$E"
python3 "$S/scripts/shared_assets.py" verify --project "$E"
```

```js
import {build} from './components/rack-1u-v1.js'
const server = build({T, RoundedBoxGeometry}, {bay: 5})
scene.add(server.root)
// Run on every frame, including backwards seeks.
server.seek(Math.min(1, Math.max(0, (time - start) / duration)))
```

## On a miss

The coding agent owns this whole loop. Do not hand research or registration back to the creator.

1. Search primary product drawings, assembly guides, cutaways and real examples. Record linked evidence, host and version, one dimension or ratio, two identifying features and the real joint. Check each working side and the installed view. State any simplified internals. Use references for study. Build original 3D geometry.
2. Reuse existing modules for subassemblies. Keep a new part in a scratch folder until it passes [construction and motion review](physical-direction.md). Export a self-contained local ES module. Each new dependency must already have its own versioned ID. Import it by relative filename in the same directory. Use injected Three.js, no live network, hidden state, wall clock, credentials, private media or shot-specific captions.
3. For automatic studio use, export `build({T, RoundedBoxGeometry}, options)`. Return `{root, seek, wide, close}`. Use millimetres, Y up, Z facing camera, support plane y=0. Each view is [targetX, targetY, targetZ, visibleWidth, azimuthDegrees, elevationDegrees]. Optional landscape scales visible width for a wider frame. The workbench settles the view at 34% progress. Drive the joint after that point. seek(p) must reconstruct any pose for p from zero to one. Supply the contact fraction on the card. A static prop can use identical views and a fixed pose. Use type adapter for a custom renderer contract.
4. Run the still check below with a fresh output directory. For other dependencies supply --requires followed by IDs. Inspect the two sizes and check a second angle and contact ±1 frame for moving joints. Use the native renderer for adapters and other formats. Correct gaps, clipping, dark or blown highlights and implausible travel before recording approval. Each card describes a specific source version. Make the five review flags true only after the checks pass.
5. Register the reviewed version in the local catalog and link it into this episode. Run plan again to confirm discoverability. Never overwrite a linked file, reuse an ID for different bytes or edit a previous export. Choose a new version for a changed contract or geometry. Share only redistributable source and cards in Git when requested. A local addition persists for future episodes on this installation.

```sh
python3 "$S/scripts/component_stills.py" "$WORK/stills" example-v1 --source "$WORK/example-v1.js"
python3 "$C" add "$WORK/example-v1.js" --card "$WORK/example-v1.json"
python3 "$C" plan "example"
python3 "$C" use example-v1 --project "$E"
python3 "$S/scripts/shared_assets.py" verify --project "$E"
```

Copy one card from [the small bundled index](../assets/components/index.json) and replace every field with verified information. The five flags record human or agent inspection. They cannot establish visual quality automatically. For an existing part, inspect stills with `python3 "$S/scripts/component_stills.py" "$WORK/stills" rack-1u-v1`. This uses the same local Three.js and Chromium prerequisites as studio proof. It creates JPEGs only.

Keep ledger, research and proof frames in the working project. The reusable library stores code once by checksum and indexes each part by name, version, aliases, scope, sources, usage, constraints and dependencies. An unregistered asset should never remain stranded in an episode.
