"""Layout check for a 1920 × 1080 HTML episode, captions and brand hidden.

Renders the middle and end of every beat, then lists frames where scene content sits behind the
caption text, the empty bottom margin (y 810–840) or the brand, or runs off the left or right edge. It also measures
scene motion around the subscribe cue. It reports and never edits.

Usage: python3 layout-check.py EPISODE [--frames DIR]
"""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
# name: x0, x1, y0, y1, luma threshold, largest allowed bright fraction
ZONES = {
    'caption': (300, 1620, 900, 1004, 150, .04),
    'margin': (80, 1150, 810, 840, 205, .06),
    'brand': (1640, 1880, 30, 100, 120, .06),
    'right': (1882, 1920, 120, 800, 100, .12),
    'left': (0, 38, 120, 800, 100, .12),
}
CALM_BEFORE, CALM_AFTER, CALM_LIMIT = 1.31, .99, 3.0


def render(episode, out, secs):
    out.mkdir(parents=True, exist_ok=True)
    listing = out / 'seconds.txt'
    listing.write_text(' '.join(f'{s:.3f}' for s in secs))
    run = subprocess.run(['node', str(HERE / 'layout-check.cjs'), str(episode), str(out), str(listing)], capture_output=True, text=True)
    if run.returncode:
        sys.exit('Render failed:\n' + (run.stderr or run.stdout)[-3000:])


def luma(path):
    return np.asarray(Image.open(path).convert('L'), dtype=np.float32)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('episode', type=Path)
    ap.add_argument('--frames', type=Path, help='keep the rendered frames in this folder')
    a = ap.parse_args()
    episode = a.episode.resolve()
    score = json.loads((episode / 'score.json').read_text())
    beats = score['beats']
    secs = sorted({round((b['start'] + b['end']) / 2, 3) for b in beats} | {round(b['end'] - .08, 3) for b in beats})
    spans = {}
    for b in beats:
        s, e = spans.get(b['chapter'] + 1, (1e9, 0))
        spans[b['chapter'] + 1] = (min(s, b['start']), max(e, b['end']))
    shot = lambda t: next((c for c, (s, e) in sorted(spans.items()) if s - .05 <= t < e + .4), 0)
    with tempfile.TemporaryDirectory() as tmp:
        root = a.frames.resolve() if a.frames else Path(tmp)
        render(episode, root / 'beats', secs)
        flagged = {}
        for f in sorted((root / 'beats').glob('*.jpg')):
            g, t = luma(f), int(f.stem) / 30
            hits = {k: round(float((g[y0:y1, x0:x1] > th).mean()), 3) for k, (x0, x1, y0, y1, th, mx) in ZONES.items()
                    if (g[y0:y1, x0:x1] > th).mean() > mx}
            if hits:
                flagged.setdefault(shot(t), []).append((t, hits))
        for n in sorted(flagged):
            print(f'shot {n:3d}: ' + '  '.join(f'{t:.2f}s ' + ','.join(f'{k}={v}' for k, v in h.items()) for t, h in flagged[n]))
        print(f'{sum(map(len, flagged.values()))} of {len(secs)} frames flagged in {len(flagged)} shots')
        sub = next((b for b in beats if b.get('subscribe')), None)
        if sub:
            cue = next((w['start'] for w in sub.get('words', []) if w['word'].lower().startswith('subscrib')), sub['start'])
            steps = [round(cue - 1.4 + i / 10, 3) for i in range(26)]
            render(episode, root / 'calm', steps)
            frames = sorted((root / 'calm').glob('*.jpg'))
            moving = []
            for p, q in zip(frames, frames[1:]):
                t = int(q.stem) / 30
                d = float(np.abs(luma(q)[120:630, 84:1836] - luma(p)[120:630, 84:1836]).mean())
                if cue - CALM_BEFORE <= t <= cue + CALM_AFTER and d > CALM_LIMIT:
                    moving.append(f'{t:.1f}s ({d:.1f})')
            print(f'subscribe cue {cue:.2f}s: ' + ('scene moves at ' + ', '.join(moving) if moving else
                  f'scene holds still from {cue - CALM_BEFORE:.2f} to {cue + CALM_AFTER:.2f}s'))


if __name__ == '__main__':
    main()
