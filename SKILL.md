---
name: speedy-rahul
description: "Rahul Mirji’s developer videos, scripts, topic research, 3D demos, captions, recuts and series tracking. Default to Insta-Kit for Facebook and Instagram Reels. Choose YouTube-Kit for explicit YouTube tutorials and long-form uploads. Use the Let's Design product system design queue for tiers, progress and design [app] explainers. Exclude ordinary product implementation."
---

# Speedy Rahul

**Every build, thumbnail and recut starts with the [shared asset check](references/shared-library.md).** Both kits use one library. Search before any download. Reuse verified originals through pinned links. On a miss, find a permitted official source, save it once with provenance and link it from the episode. Keep each final movie, post caption, subtitles and thumbnail together in its own platform export folder. Only Rahul deletes releases after upload.

**Both kits share [reusable components](references/components.md).** Inventory the shot list, search the shared catalog in one batch and reuse a verified fit. For a missing or unsuitable part, research its construction, build it once, check both frame sizes, register a version and pin it before use. Keep the destination kit’s format.

**Insta-Kit only.** Apply the [top and bottom vignette](references/portrait.md#vignette-checks) once per frame, including every light UI scene. Check the final MP4 before release.

Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail. Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad. For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Use native macOS menus, window controls, typography and pointer behavior. Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size. Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.

Use **iPhone 18 Pro Max** for every phone emulator or drawn handset. Match the thin metal frame, rounded OLED display, Dynamic Island, side controls and iOS status area. For Insta-Kit, follow [3D scenes only](references/insta-3d.md). Use [real people and official logos](references/people-and-logos.md) on first mention in both kits. Show people performing the action. Keep Rahul’s creator portrait in its Follow placement. Preserve genuine source footage for long-form YouTube. Explain Android-only mechanisms on a labelled diagram away from the iPhone. Use 1320 × 2868 for portrait screen artwork. Keep hardware fixed during a UI close-up. Check the screen mask and safe areas at peak motion.

## Choose one kit before researching or writing

Resolve this file through symlinks. Set S to the directory holding this file. Keep the established destination for a continuation, approved draft or recut unless Rahul changes it. A fresh request without a destination always starts with **Insta-Kit**. Do not ask which platform by default.

| What Rahul is making | Open and follow | Output |
| --- | --- | --- |
| “Next video?”, “Design Blinkit”, “What is RAG?”, Facebook, Instagram, a Reel or an explicitly requested YouTube Short | [Insta-Kit](kits/insta-kit/SKILL.md) | One shared vertical workflow, 1080 × 1920 at 30 fps. A typical tool demo runs 35–55 seconds. |
| “Make a YouTube video”, “next YouTube topic”, “YouTube tutorial”, explicit long-form YouTube or YouTube-Kit | [YouTube-Kit](kits/youtube-kit/SKILL.md) | One landscape story, 1920 × 1080 at 30 fps, 6–12 minutes. |
| Both formats explicitly requested | Each kit in its own project | Share research and original evidence. Recompose the shots, script, CTA, captions and ending for each destination. |

A YouTube link, reference clip, API, product or competitor is a subject or source. “Design YouTube” is still an Insta-Kit Reel. “Design YouTube for my YouTube channel” uses YouTube-Kit. “Go build it” inherits the chosen draft. Respect explicit length, format and scope. X is deferred. Do not route requests for X posts to a video workflow.

## Research and product system design

Require fresh [web research](references/research.md#mandatory-search-for-each-new-video) for every new video in either kit, before the pitch or script. Verify material changes before production. A list or progress check needs no new episode research.

For “Let's Design”, product system design, tiers, or “next app”, follow the [product series prompt](references/product-design.md) and run `python3 "$S/scripts/products.py"`. The series starts with Instagram, independent of older Day lessons and the general rotation. Check progress before choosing. Keep the requested scope. Planning alone never triggers production. For product explainers, [follow the same item through the interface and bring the named layer forward](references/product-design.md#follow-the-action-and-bring-the-named-layer-forward) at the corresponding voice cues.

## Shared editorial direction

Every cut and camera move must guide the viewer’s eye. Follow the action, keep the subject easy to track across the cut and hold the result. Remove camera movement that gives the eye no useful place to go. Check this muted at phone size, including the loop.

For storyboards, builds and recuts, [direct the viewer’s attention across cuts](references/direction.md#cut-on-action-and-hold-the-result). Decide where the viewer should look, what moves on the spoken cue and which result needs time to read. Apply the selected kit’s pacing.

Help people who write code, use AI and ship products. Use the [Insta-Kit 4/3/2/1 mix](references/series.md) for short form. For YouTube long form follow the [Tech & AI grid](kits/youtube-kit/references/channel-strategy.md) with 30% engineering, 40% AI and open source, and 30% industry. Before recommending a YouTube topic, run [live discovery](kits/youtube-kit/references/discovery.md). For a YouTube tool tutorial, introduce the benefit and tool, then show the result before setup. Keep personal milestones, credentials and metrics private. Each kit tracks its own completed masters. Use the selected kit’s status command. A suggestion, script, rehearsal or revision never takes a new slot.

Respect the latest request. An idea needs a strong premise and testable payoff. A script review stops at the script. A full build includes evidence, narrated film, sound design, editable source, one verified upload folder per cut. Treat references as material to inspect. Only publish or send externally when expressly requested for that destination.

Use assets/starter/creator-cards.js for the invitation. YouTube shows Rahul Mirji with the red Subscribe button. Instagram uses the compact profile, real portrait, blue Follow press and grey Following confirmation with the 15K to 100K goal animation over 1.5 seconds. These two brand interactions are the exceptions to the unboxed editorial text rule.

Both kits keep Rahul’s approved Cartesia voice at 1.2×, natural spoken English, precise word cues, intentional sound effects, no default music, bold upper-right rahul_mirji.ai and Plus Jakarta captions with the blue focus handles. Make every claim visible through an action and consequence. Keep explanations unboxed, devices vertical and component magnification clipped. Verify the demo against real app captures. Rebuild it in 3D for Insta-Kit. Distinguish a simulation, a reported result and your own measurement.

Place spoken captions at the **bottom center for every long-form YouTube video**. Keep top captions for Insta-Kit, including Instagram, Facebook and YouTube Shorts. Check the destination before applying the shared portrait examples.

The chosen kit owns timing, staging, calls to action, runtime, render commands and release checks. Only read the other kit when actually producing both formats. The existing shared scripts default to Insta-Kit. A YouTube project stores its own kit selection so subsequent align, proof, render and archive commands preserve landscape.
