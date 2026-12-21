"""Render only stills of reviewed local parts at both delivery sizes. No voice, video or ledger."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import tempfile

from components import ID, pin, sync
from shared_assets import Library
from studio import ASSETS, HERE, engine


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('output', type=Path)
    ap.add_argument('ids', nargs='+')
    ap.add_argument('--source', type=Path, help='Review one local candidate before registration')
    ap.add_argument('--requires', nargs='*', default=[])
    ap.add_argument('--three', type=Path)
    args = ap.parse_args()
    if any(not ID.fullmatch(i) for i in args.ids):
        ap.error('Invalid part ID')
    if args.source and len(args.ids) != 1:
        ap.error('Specify one candidate per source')
    if args.output.exists():
        ap.error('Use a fresh stills directory')
    with tempfile.TemporaryDirectory() as d:
        stage = Path(d)
        engine(args.three, stage/'engine')
        with Library().locked() as lib:
            sync(lib)
            keys = args.requires if args.source else args.ids
            pinned = pin(lib, stage, ['workbench-v1', *keys])
            if args.source:
                if args.ids[0] in pinned:
                    ap.error('Candidate ID conflicts with a dependency')
                shutil.copyfile(args.source, stage/'components'/(args.ids[0]+'.js'))
            lib.verify(stage)
        shutil.copyfile(ASSETS/'studio/studio.js', stage/'studio.js')
        (stage/'index.html').write_text('<!doctype html><script type="importmap">'
                                       '{"imports":{"three":"./engine/three.module.js"}}</script>')
        args.output.mkdir(parents=True)
        subprocess.run(['node', str(HERE/'part-proof.cjs'), str(stage),
                        str(args.output.resolve()), json.dumps(args.ids)], check=True)


if __name__ == '__main__':
    main()
