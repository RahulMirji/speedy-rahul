# Speedy Rahul

Start with [SKILL.md](SKILL.md). Use [Insta-Kit](kits/insta-kit/SKILL.md) for vertical reels and [YouTube-Kit](kits/youtube-kit/SKILL.md) for long-form videos. Keep the checkout together. Both kits depend on the same scripts, components and references.

## First run for an agent

From the repository root on macOS or Linux, use Python 3.9+ and Node.js. Point both kits at the same persistent production workspace. Keep existing workspace and ledger settings when upgrading. The example defaults below are for a new installation.

```sh
S="$(pwd -P)"
export SPEEDY_RAHUL_ROOT="${SPEEDY_RAHUL_ROOT:-$HOME/speedy-rahul-work}"
export SPEEDY_RAHUL_HOME="${SPEEDY_RAHUL_HOME:-$SPEEDY_RAHUL_ROOT/private}"
mkdir -p "$SPEEDY_RAHUL_ROOT" "$SPEEDY_RAHUL_HOME"
python3 "$S/scripts/components.py" plan "laptop RAM" "phone RAM" "server" "speaker"
python3 "$S/scripts/shared_assets.py" audit
```

This installs the bundled components locally and checks their files. A fresh checkout has no episode history. To resume an existing series, use its private ledger and workspace. Run `python3 "$S/scripts/products.py"` for the next Let’s Design episode.

## From a script to a scene

1. List the objects, their hosts and actions. Run one batch search like the example above. Read only relevant cards with `python3 "$S/scripts/components.py" show sodimm-v1`.
2. Follow [component reuse](references/components.md) to pin a match. For a missing part, research the real assembly, build it, inspect both formats, register it and pin it. Recheck scale, camera, contact and lighting [in the shot](references/physical-direction.md).
3. For rendering, follow [production setup](references/production.md) and the [3D workflow](references/studio.md). Use a Python environment with NumPy, Pillow and praat-parselmouth. Provide Chrome or Chromium with WebGL2, puppeteer-core, npm, FFmpeg with libx264 and FFprobe. See the production guide for private voice setup or supplied narration.

To check both layouts without creating a video, run this after installing the rendering tools. The first run can fetch Three.js 0.178.0. Use `--three` with a local copy for offline work.

```sh
check_dir="$(mktemp -d)"
python3 "$S/scripts/component_stills.py" "$check_dir/stills" sodimm-v1
```

## Share a reusable change

Keep new parts in the local library until publication is requested. To share an approved, redistributable part, add its versioned source and required dependencies to [assets/components](assets/components/) and the corresponding cards to [index.json](assets/components/index.json). Test against an empty library. Run `python3 -m unittest discover -s tests -q` from the checkout and review `git diff --cached --stat` before pushing. Stage the specific files only.

Keep raw media, renders, generated proofs, credentials, local speaker settings, private release history and the working asset catalog outside Git. The repository includes the shared code, templates, licensed fonts and selected style references.
