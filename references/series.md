# Build an audience of developers

## Purpose

Make Rahul Mirji the first creator a builder thinks of for coding, AI and vibe coding. Within two years, aim for the world's number-one position in that category. Treat that as a direction, never a ranking claim. On the installed skill read the optional local file `private/creator.json` for Rahul’s two-year and six-year personal milestones. Respect the dates. Never reset the clock when a new session starts. These are private editorial priorities. Keep private values out of episodes, production logs, archives, sponsor copy and Git.

Build trust through things the audience can reproduce. Each episode should leave a developer with something useful after the app closes, such as a working command, a test, a code diff, a repo, a measurement or a design decision. Prefer a tool builders would keep using, a recurring engineering problem and a result they can verify. An unrelated viral story has little value for this series. Keep the ambition separate from factual claims. No forecasts of earnings, audience growth or views.

## Pick the ledger first

For a product system design request use [Let's Design](product-design.md) to choose the next product and angle, even when the next general slot is different. Read the ordinary ledger to choose a fresh release ID. Keep the product episode number separate. A completed product story counts toward its own series even if it falls outside the current systems quota. Skip the general pitch replacement step for these requests.

The default commands below operate on Insta-Kit. Facebook and Instagram share one short-form episode. For explicit YouTube long-form, append `--kit youtube-kit` to every series command, including pitch, status and history. YouTube runs its own [Tech & AI grid](../kits/youtube-kit/references/channel-strategy.md). In each ten, plan eight trending local and open-source AI episodes (`models`) and two trending GitHub repo episodes (`repos`). Engineering (`systems`) and industry (`industry`) films are explicit extras outside the grid. It reads its leads from [YouTube research seeds](../kits/youtube-kit/assets/topics.json) and keeps state under private/youtube/. Check [the YouTube build guide](../kits/youtube-kit/references/production.md) for long-form setup, publishing materials and release checks. Avoid treating existing untracked draft directories as posted work.

## Start from the current release

Set S to this skill directory. Run these commands locally. The tracker lives in `$S/private/series.json` by default. Set SPEEDY_RAHUL_HOME to use a different persistent private directory. Keep that location fixed across sessions, including when updating the skill. SPEEDY_RAHUL_ROOT points to the project containing videos/ and the library. A standalone install defaults to the working directory unless that variable is set.

```sh
python3 "$S/scripts/series.py" status
python3 "$S/scripts/series.py" history
```

Check last, next, slot and remaining before recommending or building. Compare recent releases with the library. If a custom export is missing, verify it against its episode before registering it. A new install starts empty. Never assume an example video or a scheduled idea shipped.

## Every ten new Insta-Kit episodes

| Key | Slots | What the audience gets | Minimum visual evidence |
| --- | ---: | --- | --- |
| vibe | 4 | Build With AI. Plan, implement, debug or review with an AI partner | A specific instruction, a human decision, the relevant change and a working check |
| dev | 2 | Developer Discoveries. A tool or open-source alternative that solves a recurring problem | Exact command or click, input, result, one real limitation or cost |
| systems | 2 | System design, defensive security or a production incident | One request, failure boundary, recovery and evidence of the result |
| ai | 1 | The AI Lab. A reproducible experiment or a surprising verified research finding | Task, constraints, baseline, outcome and limits of the evidence |
| fundamentals | 1 | Think Like a Developer. Debugging, Git, Python, Linux, data or deployment | Let viewers predict what happens, show the result and explain the rule they can reuse |

For a fresh cycle use **vibe, dev, systems, vibe, fundamentals, ai, vibe, dev, systems, vibe**. Any cycle already underway at the upgrade finishes in its existing order. Use the live status for the remaining slots. The change starts after the tenth counted master, regardless of release ID. New installations start with the new mix.

Count the primary skill the viewer learns. Debugging with a coding agent is `vibe`. Learning to read the same stack trace independently is `fundamentals`. Installing a profiler is `dev`. Testing a model against a baseline is `ai`. A systems slot defaults to the next [Let’s Design product](product-design.md). Use the existing product workflow unchanged, including its research, tier, tag and second-angle rules. An explicit incident or defensive security brief still fits `systems`.

An explicit user topic takes priority. Use the earliest available slot of its kind and leave the other slots in order. If the category is already full, recommend the next available pillar first. If Rahul still requests a different category, record it as an extra outside the planned ten. State that exception. Never mislabel it to balance a count. If Rahul requests an off-series story, use `extra`.

## Pick the next video

For YouTube use [live discovery](../kits/youtube-kit/references/discovery.md) instead of the short-form comparison below. Compare across categories. A timely winner may take any remaining slot of its own kind using the [YouTube pitch command](../kits/youtube-kit/references/production.md). Keep the long-form 8/2 totals. Every pick needs a live trending signal. Trending repos and open-source replacements for any product use `repos`. Open models, runtimes and local AI tools use `models`. Check today’s evidence before recommending a stored candidate. An unresearched queue entry is internal planning only.

For general Insta-Kit pitches use [topic selection](topic-selection.md) and [Instagram audience evidence](audience.md). Give the strongest supported hook, opening action, proof and primary link. Follow [the teaching guide](teaching.md) for practical lessons and [the AI companion playbook](vibe-coding.md) for `vibe`. For a system design request, follow the dedicated workflow above. A pitch or script review stops at the requested scope.

Save a researched candidate for the current general slot with the pitch command. Replacing a lead consumes no slot.

```sh
python3 "$S/scripts/series.py" pitch "A specific developer problem, tool and visible result"
```

The starter leads in [rotation.json](../assets/rotation.json) are prompts for research. Refresh a stale or exhausted list with a real candidate via pitch. Do this before handing off a release if next.idea is empty. Do not claim that the next video is approved or filmed.

## On every new master or revision

Set `plan.json` → `series` to a stable ID and primary pillar. For Insta-Kit use entries such as `{"id":"18","pillar":"dev","tag":null}`. Only a Let’s Design Reel from Tier 2 on adds `design` and an on-screen `tag` such as `"EP-04 Swiggy"`, taken from `products.py` → `next.tag`. The general rotation never assigns an EP number. For YouTube use `models` or `repos`, or `systems` or `industry` for an explicit extra, and include `"kit":"youtube-kit"` at the plan root. Keep that same ID for alternate lengths and revisions. A leading episode number such as `18.tool-short` resolves to 18. For a fresh film use a fresh ID. A project name can serve as the ID for an unnumbered film.

- The installed render command archives and registers a new verified master. For a custom or copied renderer, use the [archive helper](production.md#save-the-finished-video) once after review. If metadata is missing, supply the proper overrides. The archive can retry an identical file safely.
- The helper locks the ledger and replaces last, next and remaining together. Revisions update the file and checksum history without consuming another slot. An older recut stays in its original history entry. Repeated hashes, rehearsal plans, mobile copies, previews and separate sound edits consume zero slots. The tenth counted release opens a fresh cycle. A generated video does not mean it was posted.
- Recheck status against the actual export filename. After a new master show progress briefly. For YouTube share a new candidate only after the current discovery pass. For Insta-Kit show the next pillar and candidate. Keep a backup of the private folder when moving machines. Use one authoritative ledger across installations. Never push the live ledger to a public repo.

```sh
python3 "$S/scripts/archive_video.py" "$E/final.mp4" --episode-id 18 --pillar dev --title "Find the broken commit"
python3 "$S/scripts/series.py" status
```

After each ten **published Instagram Reels**, use the [audience review](audience.md) before the next general pitch. Review comparable Facebook posts separately. Published posts and completed masters have independent counts. Keep the allocation fixed unless Rahul changes it.
