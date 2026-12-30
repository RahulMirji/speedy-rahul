# Rahul’s three-line facecam covers

For new thumbnails, use the [Headroom portrait cover](mechanism-shots.md#portrait-cover). This guide applies when Rahul requests the three-line Sarvam format or revises an existing cover in that format. Keep the featured product’s official logo and name together on line two.

The visual reference is Rahul’s approved Sarvam cover in `exports/Instagram/sarvam-dub - v2/thumbnail.jpg`. Use the [original text-free portrait](lets-design-cover.md#start-from-the-original-every-time) for each render. A finished cover is only a reference. Leave existing exports alone. Reuse approved artwork for the same cut unless Rahul requests a revision.

## Write one headline in three lines

1. Read the take or its transcript. Use the script if the recording is pending. When they differ, follow what Rahul actually says and shows. Identify the one action, problem, result or question that makes this video distinct.
2. Choose the featured product first. For a tutorial or debugging story, identify the tool Rahul uses. For a comparison, pick the product being put to the test. Use its official name as the entire middle line, with its own logo on the left. Keep verbs, claims and descriptions on the outer lines. Never invent a brand or substitute an unrelated logo.
3. Write the **lead** at upper left and the **tail** at lower right around the product name. Read all three lines aloud as one sentence or question. If a draft puts the product at the end, rewrite the sentence so the name lands on line two. Choose the copy yourself unless Rahul has supplied it.
4. Check the copy against the video. Reject an unsupported result, invented time saving, generic slogan or headline that would fit an unrelated video just by changing a name. Keep the title short enough to read at phone size. Rewrite a long phrase before shrinking the type.

Examples of writing around the product name

| Video | Lead | Logo and product name | Tail |
| --- | --- | --- | --- |
| Sarvam voice demo | Let’s Test | Sarvam AI | in 3 languages |
| Design demo | I made | Claude | Design this |
| Coffee website tutorial | I asked | Claude | to build a café site |
| Debugging walkthrough | How I used | HyperProbe | to trace a retry |

“Let’s Test” belongs only where it fits. Use “Let’s Design” and an episode number together for deliberately [numbered series artwork](lets-design-cover.md). Never add an episode number by default to an on-camera story.

## Use the same artwork

- The shared renderer reads the verified read-only `$S/private/facecam-cover/lets-design-blank.png`. Preserve Rahul’s expression, pose, hoodie, hand, mic, lighting and studio. Never generate a portrait, extract a camera still, paint over an old cover or alter the photo. No image generation tool is needed.
- Match the [fixed layout](lets-design-cover.md#locked-layout) on the 1080 × 1920 master. Use ivory `#F8F1E5` Times Bold Italic throughout, kerning off. Place the lead at x 86, baseline y 462 and the tail against x 1020.319, baseline y 802. Both use 95.375 px and zero tracking. Keep the headroom and hair clear.
- Centre the product name vertically at y 607, up to 160 px. Keep the official logo in the fixed slot immediately to its left. Pin it from the [shared library](shared-library.md). Use the full-colour app tile with the default rounded crop. For an official transparent symbol such as the Claude spark, set `logoFit` to `contain` so every edge stays visible. No extra tagline, handle, sticker or fourth line.
- For an explicit landscape facecam assignment, carry the same portrait, three-line hierarchy and type into the requested aspect ratio. Keep the face and all three lines visible. The command below produces the vertical version.

## Render and review

Resolve `S` to the Speedy Rahul skill root. Use the editable project for `E` or a fresh private folder for a cover-only revision. Use the current shared renderer even if a project contains an older copy. Write `$E/cover.json` with `template` set to `facecam-title`. Supply `lead`, `brand`, `logo` and `tail`. The renderer draws `brand` directly beside `logo` on the middle row.

```json
{
  "template": "facecam-title",
  "lead": "I made",
  "brand": "Claude",
  "logo": "media/claude.png",
  "logoFit": "contain",
  "tail": "Design this"
}
```

Verify the pinned logo with `python3 "$S/scripts/shared_assets.py" verify --project "$E"`. Render with `node "$S/assets/facecam/render.cjs" "$E" cover`. No film project, score or audio is required.

Read `proof/cover.json` for the three strings, their measured bounds and the original portrait checksum. Inspect `proof/cover.png`, the centred 1080 × 1440 crop `proof/cover-grid.jpg` and the 236 × 315 preview `proof/cover-phone.png`. Check that the headline reads in order, the middle phrase stands out, and no text touches the face or the edges. Verify the product spelling and that the logo matches the name on line two.

Deliver `cover.jpg` with the phone preview. For a cover-only request, stop there. For an Insta-Kit release, package with `--no-frame-cover` and verify `thumbnail.jpg` matches the approved cover. Watch for stale artwork under `public/` or an earlier `thumbnail.*`. Leave prior releases intact.
