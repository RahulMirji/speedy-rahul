#!/usr/bin/env python3
"""Save a completed Speedy Rahul film without replacing earlier cuts."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import tempfile
import sys

from series import PROJECT, register, read, PILLARS, primary, series_for, KITS, tag_problem
import json

from release_folder import ensure_uploads_folder, publish, retire_working_copy
from shared_assets import Library

LIBRARY = PROJECT / "exports"
SECTIONS = {"master": "", "mobile": "Mobile", "sfx": "Sound edits"}


def digest(path):
    checksum = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            checksum.update(chunk)
    return checksum.digest()


def title(source):
    if source.stem.casefold() != "final":
        return source.stem
    try:
        parts = source.parent.relative_to(PROJECT / "videos").parts
    except ValueError:
        parts = ()
    return " - ".join(parts) or source.parent.name


def archive(source, section="master", library=None, *, pillar=None, episode=None, title_override=None, kit=None, frame_cover=True):
    plan = Path(source).resolve().parent/'plan.json'
    data = json.loads(plan.read_text()) if plan.exists() else {}
    picked = data.get('kit')
    product = (section == 'master' and 'design' in data.get('series', {})
               and not data.get('preview') and not data.get('rehearsal'))
    if kit and picked and kit!=picked:
        raise ValueError("Destination conflicts with the episode kit")
    kit = kit or picked or KITS[0]
    with series_for(kit):
        category = pillar or data.get('series', {}).get('pillar')
        if category and category != 'extra':
            primary(category, kit)
        if kit == 'insta-kit' and section == 'master' and not data.get('preview') and not data.get('rehearsal'):
            # EP numbers belong only to Let’s Design Reels. Stop before a wrong corner tag reaches the library.
            meta = data.get('series', {})
            problem = tag_problem(meta, episode or meta.get('id'), read()['history'])
            if problem:
                raise ValueError(problem)
        if product:
            from products import check_master, check_sources, dashboard, progress
            if not (episode or data['series'].get('id')):
                raise ValueError('Product tracking requires a stable series.id or --episode-id')
            check_sources(plan.parent, data)
            if library is not None:  # The default publisher checks every kit's master.
                check_master(Path(source).resolve())
        if library is None:
            if data.get('preview') or data.get('rehearsal'):
                raise ValueError('Only full releases belong in exports')
            if kit == 'insta-kit':
                from check_vignette import verify
                verify(source, plan.parent / 'evidence' / (Path(source).stem + '-vignette.json'))
            with Library(PROJECT).locked() as assets:
                assets.verify(plan.parent)
        path = library/'YouTube' if library is not None and kit=='youtube-kit' else library
        dest = _archive(source, section, path, pillar, episode, title_override, kit, frame_cover)
        if product:
            index = dashboard()
            state = progress(read())
            print(f"Product design: {state['products']}/160 covered. Next: {state['next']}. Index: {index}", file=sys.stderr)
        if library is None and section == 'master':
            retire_working_copy(source, dest, PROJECT)
        return dest

def _archive(source, section, library, pillar, episode, title_override, kit, frame_cover):
    dest = (publish(source, LIBRARY, kit, title(Path(source).absolute()), section, frame_cover=frame_cover)
            if library is None else copy_verified(source, section, library))
    if section == "master":
        result = register(source, dest, digest(dest), pillar=pillar, episode=episode, title=title_override)
        upcoming = read()['next']
        hint = ('Check current releases before pitching.' if kit == 'youtube-kit'
                else upcoming['idea'] or upcoming['status'])
        print(f"Series: {result}. Next #{upcoming['episode']} ({upcoming['pillar']}) {hint}", file=sys.stderr)
    return dest


def copy_verified(source, section, library):
    source = Path(source).resolve(strict=True)
    if not source.is_file() or not source.stat().st_size or source.suffix.lower() not in {".mp4", ".mov", ".m4v"}:
        raise ValueError(f"Expected a nonempty finished video at {source}")
    folder = library / SECTIONS[section]
    folder.mkdir(parents=True, exist_ok=True)
    checksum = digest(source)
    stem = title(source)
    suffix = source.suffix.lower()
    version = 1
    temp = None
    try:
        while True:
            label = stem if version == 1 else f"{stem} - v{version}"
            dest = folder / (label + suffix)
            if dest.is_symlink() or dest.exists():
                if (not dest.is_symlink() and dest.is_file()
                        and dest.stat().st_size == source.stat().st_size and digest(dest) == checksum):
                    return dest
                version += 1
                continue
            # Publish a separate, verified copy atomically. A concurrent render
            # cannot replace an earlier version or expose a partial video.
            if temp is None:
                with tempfile.NamedTemporaryFile(dir=folder, prefix=".copy-", delete=False) as output:
                    temp = Path(output.name)
                    with source.open("rb") as original:
                        shutil.copyfileobj(original, output, 1024 * 1024)
                if digest(temp) != checksum:
                    raise OSError(f"Copy verification failed for {source}")
            try:
                os.link(temp, dest)
            except FileExistsError:
                continue
            return dest
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("video", type=Path, nargs="*", help="Verified full-length release files")
    parser.add_argument("--ensure-uploads", action="store_true",
                        help="Create or verify the platform folder shortcut without packaging a video")
    parser.add_argument("--section", choices=SECTIONS, default="master")
    parser.add_argument("--pillar", choices=[*PILLARS,"extra"])
    parser.add_argument("--episode-id", help="Stable ID shared by all versions of one film")
    parser.add_argument("--title")
    parser.add_argument("--kit", choices=KITS)
    parser.add_argument("--no-frame-cover", dest="frame_cover", action="store_false",
                        help="Include supplied cover art if present. Skip automatic thumbnail extraction.")
    args = parser.parse_args()
    if args.ensure_uploads:
        if not args.kit or args.video:
            parser.error("--ensure-uploads requires --kit and no video files")
        print(ensure_uploads_folder(LIBRARY, args.kit))
        sys.exit(0)
    if not args.video:
        parser.error("Provide a finished video or use --ensure-uploads with --kit")
    if len(args.video)>1 and (args.episode_id or args.title):
        parser.error("Use an episode override with a single file")
    for video in args.video:
        print(archive(video, args.section, pillar=args.pillar, episode=args.episode_id, title_override=args.title,
                      kit=args.kit, frame_cover=args.frame_cover))
