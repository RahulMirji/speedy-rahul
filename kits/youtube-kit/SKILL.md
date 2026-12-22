---
name: youtube-kit
description: "Rahul Mirji’s Tech & AI long-form YouTube research, scripts, thumbnails, production and edits. Covers developer tutorials and system design, new AI models and GPUs, trending GitHub repos, open-source alternatives to any product, and AI industry or market stories. Use Insta-Kit for Shorts and unspecified new videos."
---

# YouTube-Kit

## Tech & AI channel grid

Use the [channel strategy](references/channel-strategy.md) for pitches, scripts and builds. Choose one main viewer question per episode. Every ten new long videos use three categories.

- **30% · Engineering and system design** (`systems`). Teach a developer how something works or how to build it. Follow one action through the system and replay a failure after the fix.
- **40% · Practical AI, hardware and open source** (`ai`). Cover models, GPUs, agents, coding, trending GitHub repos and open-source alternatives to **any product**, including non-AI tools. Follow [RepoChad and GitHub discovery](references/repochad.md). Pair each relevant launch with a search for independent alternatives by product name and by task. Verify feature coverage, licensing, real cost and chronology.
- **30% · AI industry and technology** (`industry`). Use the [industry guide](references/ai-industry.md) for business, market shifts, chips, supply, RAM prices, jobs and infrastructure. Show a real consequence and test the explanation against evidence.

Every open pitch refreshes all three categories, including live GitHub Trending. The grid guides planning. Respect a specific subject or approved script. Keep Shorts and the Instagram rotation separate.

**Every build, thumbnail and recut starts with the [shared asset check](../../references/shared-library.md).** Both kits use one library. Search before any download. Reuse verified originals through pinned links. On a miss, find a permitted official source, save it once with provenance and link it from the episode. Keep each final movie, post caption, subtitles and thumbnail together in its own platform export folder. Only Rahul deletes releases after upload.

For 3D assets only, follow the [shared component workflow](../../references/components.md) and [physical direction](../../references/physical-direction.md). Search first. Research, model, test and register missing parts for both kits. Reframe verified parts in the existing landscape layout. Retain all YouTube timing, captions, footage and delivery rules.

**Show real identities and human actions.** On the first meaningful mention, show a verified real photo of each named person and the original official logo or crest of each named company, product or organisation. Keep editorial photos still. Show people performing the narrated action in context, including each participant and the result. Text, icons and checkmarks alone cannot carry that shot. Verify sources and check first mentions and actions muted on the final encode. Follow [people and logos](../../references/people-and-logos.md).

**Use the [Glimmer vs Qwen edit](references/glimmer-edit.md) as the long-form visual reference.** Read it before storyboarding or revising a film. Show a consequential action early, animate the mechanism, highlight actual sources and return to the same test for the payoff. Adapt the objects to the topic. Preserve new approved techniques in the guide and reusable drawing code.

Use a **MacBook emulator** whenever a laptop appears in a scene, mockup, cover or thumbnail. Match the aluminum unibody, hinged 16:10 display, thin black bezel, camera notch, black keyboard and large centered trackpad. For 3D scenes, link `components/macbook-3d.js` from the shared library and pass the scene helpers listed in `macbook3D`. Use native macOS menus, window controls, typography and pointer behavior. Keep the chassis fixed during screen close-ups. Track the screen content to the lid and check text at phone size. Keep genuine footage intact. Show steps exclusive to Windows or Linux in a native screen crop or a clearly labeled virtual machine.

Use **iPhone 18 Pro Max** for every phone emulator or drawn handset. Match the thin metal frame, rounded OLED display, Dynamic Island, side controls and iOS status area. Preserve genuine source footage. Explain Android-only mechanisms on a labelled diagram away from the iPhone. Use 1320 × 2868 for portrait screen artwork. Keep hardware fixed during a UI close-up. Check the screen mask and safe areas at peak motion.

Help a developer understand a system, choose a tool or explain what changed in the industry. Before recommending the next video, check what changed today. For a tutorial, say what the viewer will be able to do, introduce the tool and show it working before installation.

Resolve symlinks. Set S to the speedy-rahul directory two levels above the resolved kit folder. On Rahul's machine use `S="$HOME/.codex/skills/speedy-rahul"`. Set K to `"$S/kits/youtube-kit"`. Share rendering, voice, evidence and assets with Speedy Rahul. This kit owns long-form story, pacing, presentation and ending.

Apply [mandatory live search](../../references/research.md#mandatory-search-for-each-new-video) before each new video, including user-selected subjects. For explicit product system design episodes, use the [product series prompt](../../references/product-design.md) with `--kit youtube-kit`. Preserve the landscape rules, duration and separate history below.

## Match the request

- **Thumbnail or cover.** Follow the [thumbnail system prompt](references/thumbnails.md) for title pairings, upload packages and revisions. Use faceless artwork for every primary and alternate. Portrait layouts 01–08 are dormant until Rahul confirms face cam use and wants them back. An explicit one-off portrait request applies only to that cover. For a thumbnail-only request, stay with the artwork. Leave the video, voice, model and episode tracking alone.
- **Next YouTube idea.** Read [discovery](references/discovery.md) before giving any recommendation, including a suggestion after finishing another episode. Search across engineering, AI launches, GitHub Trending, alternatives, local inference, hardware and industry developments. Refresh public repository data with `scripts/github_scout.py` as described in the GitHub guide. Compare today’s best verified opportunity with the queued idea. Ask “Could this reach a million viewers, and what would make developers share it?” Pitch one winner with evidence, first line, proof shot and timing. Stop at the pitch. A stored candidate is a lead.
- **Script or outline.** Use [discovery](references/discovery.md) to choose an angle within Rahul’s subject. Follow the [narrator prompt](references/story.md), using the structure for the selected category. Use the [tutorial opening](references/story.md#tutorial-opening) for tool walkthroughs. Give the spoken script and estimated runtime. Keep visuals separate. Stop before synthesis when asked for review.
- **Build.** If choosing the subject yourself, run the full pitch research first. Respect approved choices. Refresh availability and claims, follow [story](references/story.md) and [production](references/production.md), and use the [YouTube ledger](../../references/series.md). Deliver the verified film, chapters, upload materials, proof and editable files. Confirm the folder under `exports/YouTube/`.
- **Edit or continue.** Preserve approved audio, framing, episode ID and working master unless the request changes them. A narrow edit needs only the relevant checks. A new topic recommendation always needs fresh research. Use the separate Insta-Kit skill for an explicit Short. Publish only on an explicit request to do so.

## Thumbnail direction

**Faceless by default.** Build the separate 16:9 cover around one verified result. Follow the [faceless layouts and review checks](references/thumbnails.md). For a head-to-head test, start with two large product marks, contrasting illuminated tiles, a short white headline and one visual clue about the result. Keep essential details clear of the lower-right timer. Verify at 160 × 90. Do not load the creator photo or a substitute face for thumbnail work. Keep the creator card and film rules below unchanged.

## Direct this format

- Use [matched cuts, eased close-ups and selective lighting](../../references/direction.md#cut-on-action-and-hold-the-result) for demonstrations. Hold the command, output and comparison long enough to reproduce the step. Keep the long-form story rhythm.
- Default to 6–12 minutes, 1920 × 1080, 16:9, 30 fps. The four-minute Playwright pilot was a one-time exception.
- **Unboxed text.** For new episodes, place spoken captions directly over the picture at (960, 952), wrapping upward. Keep the upper-right `rahul_mirji.ai` handle as plain text. Both backgrounds are transparent. Never paint a box, pill, border or backing strip behind either. Keep the blue word highlight and two selection handles. Use subtle text shadows or a continuous edge gradient for contrast. Keep the upper left clear. Follow the [landscape layout](references/production.md#stage-for-169) in HTML, Canvas and custom edits. Leave existing masters unchanged unless an edit is requested.
- **Show the proof.** Engineering needs a traceable interaction and a working fix. Tool tutorials need a visible result before setup. Industry stories need a dated comparison, a causal explanation and a competing interpretation. Highlight original evidence and use authentic marks. Review repeated shots using the [editing checks](references/production.md#edit-around-the-result).
- **Tool tutorials.** Keep Rahul’s supplied hook and cadence. For a release, lead with the surprising thing a viewer can now do. Show it immediately, name the tool, add one verified reason to care and then promise the exact setup. See [tutorial opening](references/story.md#tutorial-opening). A free local promise requires a complete free local path including any speech model. Check the first 30 seconds and the actual setup against the promise. Use [realistic desktop footage](references/production.md#laptop-and-desktop-tutorials).
- **Other stories.** A numbered lesson can promise eight distinct payoffs. A search explainer can answer a question using one example. A release video should demonstrate a change the viewer can use today.
- Keep one example through the story. Resolve a question and introduce another roughly every minute. Give one brief subscription invitation after viewers learn something. Use the shared creator-cards.js Rahul Mirji photo strip with a cursor click and pop timed to “subscribe”. Keep the demo moving. End on the answer and one practical next move.
- Preserve Cartesia at 1.2×, emotional range, word-timed animation, purposeful sound effects and no default music. Reuse the 3D lighting, cream or dark scenes, clipped upright phones, blue caption focus and upper-right rahul_mirji.ai. Place code beside real outcomes. No progress strip or presenter.
- Check [evidence](../../references/research.md), [screen direction](../../references/direction.md) and [voice](../../references/voice.md) as needed. Distinguish demonstrations, measured results and reported claims. Use verified costs, access conditions and performance. Never invent sponsorships or personal experience.

Use the [eight-minute map](references/story.md#eight-minute-example) for numbered lessons. The [JSON rehearsal](assets/example.json) tests layout and stays outside tracking. The [project instructions](assets/AGENTS.md) travel with new projects.
