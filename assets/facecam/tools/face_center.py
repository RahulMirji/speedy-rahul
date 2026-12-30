#!/usr/bin/env python3
"""Where does Rahul's face sit in each shot? Prints FACE_X, PUNCH_X and FOCUS for film.js.

usage: face_center.py [episode] [--punch SECONDS] [--mattes DIR] [--json]

Reads, inside the episode:
  faces.jsonl   tools/faces run on media/face (Apple Vision face landmarks)
  score.json    the modes table written by build_score.py
  mattes/p/     tools/matte person mattes, for the head top (optional; --mattes DIR)

He moves between shots, so every shot gets its own anchor: the median x of his nose
over that shot's settled frames, after the 0.62 s morph. Full-width views then zoom
only as far as both edges need once he is centred, never below the approved 1.064.
HyperProbe v2 used one anchor for the whole take (x 509, the head centroid of the
person matte). His face sat a median 23 px right of centre and 35-53 px right in the
shots where he leaned right, and Rahul saw it. On that take this prints
FACE_X [499, 519, 539, ...], PUNCH_X 504, FOCUS.fy 712 and bottom-half py 1321.
"""
import argparse
import json
import math
import sys
from pathlib import Path

import numpy as np

FPS, TD, BASE = 30, .62, 1.064
EYE = 275      # FOCUS.fy sits this far below the median head top, about eye level
GAP = 40       # bottom half: the head top (hair included) this far under the split at y 960
# The circle Rahul approved: s .35 with his face 352.7 px wide in the raw HyperProbe take
# (Vision face box, median). Another take scales the circle so his face keeps that size.
CIRCLE, REF_FACE_W = .35, 352.6741361618042


def widths(path):
    """Vision face-box width of the largest face in each line of faces.jsonl."""
    out = []
    for line in Path(path).read_text().splitlines():
        faces = json.loads(line)['faces']
        if faces:
            out.append(max(faces, key=lambda f: f['w'])['w'])
    return out


def circle_scale(ws):
    """Circle zoom that keeps his face the approved size inside the bubble."""
    if not ws:
        return CIRCLE
    r = round(REF_FACE_W / float(np.median(ws)), 2)
    return round(min(.5, max(.25, CIRCLE * r)), 3)


def cover_scale(fx, width=1080):
    """The least zoom that keeps both edges filled with the face at the centre."""
    half = width / 2
    return math.ceil((half / min(fx, width - fx) + .003) * 1000) / 1000


def noses(path):
    """(frame, nose x) of the largest face in each line of faces.jsonl."""
    out = []
    for line in Path(path).read_text().splitlines():
        r = json.loads(line)
        faces = [f for f in r['faces'] if 'nose' in f]
        if faces:
            out.append((r['f'], max(faces, key=lambda f: f['w'])['nose']))
    return out


def anchors(nose, modes, duration, punch=None, fps=FPS):
    """One anchor per shot from its settled frames, plus one for a punch-in."""
    shots = []
    for i, m in enumerate(modes):
        end = modes[i + 1][0] if i + 1 < len(modes) else duration
        start = m[0] + (TD if i else 0)
        stop = punch if punch and m[1] == 'F' and m[0] < punch < end else end
        xs = [x for f, x in nose if start <= f / fps < stop] or [x for f, x in nose if m[0] <= f / fps < end]
        shots.append(round(float(np.median(xs))) if xs else 540)
    xs = [x for f, x in nose if punch and f / fps >= punch]
    return shots, (round(float(np.median(xs))) if xs else None)


def head(mask_dir, samples=220):
    """Median and 10th-percentile head top (hair included) from the person mattes."""
    from PIL import Image
    masks = sorted(Path(mask_dir).glob('*.png'))
    tops = []
    for m in masks[::max(1, len(masks) // samples)]:
        p = np.asarray(Image.open(m), np.float32) / 255
        w = p.shape[1]
        rows = np.where(p[:, int(w * .28):int(w * .72)].max(1) > .5)[0]
        if len(rows):
            tops.append(int(rows[0]))
    return (float(np.median(tops)), float(np.percentile(tops, 10))) if tops else None


def check(root, video, step=6, binary=None):
    """Measure the encode: his nose offset from x 540 in each settled full-width shot."""
    import shutil
    import subprocess
    import tempfile
    modes = json.loads((Path(root) / 'score.json').read_text())['modes']
    binary = binary or Path.home() / '.cache' / 'speedy-rahul' / 'faces'
    tmp = Path(tempfile.mkdtemp(prefix='face-check-'))
    try:
        subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-i', str(video), '-vf',
                        'select=not(mod(n\\,%d))' % step, '-fps_mode', 'passthrough', '-start_number', '0',
                        '-q:v', '3', str(tmp / '%05d.jpg')], check=True, stdin=subprocess.DEVNULL)
        last = len(list(tmp.glob('*.jpg'))) - 1
        lines = subprocess.run([str(binary), str(tmp), '0', str(last)], capture_output=True, text=True,
                               check=True).stdout.splitlines()
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    per = {}
    for line in lines:
        r = json.loads(line)
        t = r['f'] * step / FPS
        i = max(k for k, m in enumerate(modes) if m[0] <= t)
        faces = [f for f in r['faces'] if 'nose' in f and (modes[i][1] == 'F' or f['y'] > 960)]
        if modes[i][1] in 'FS' and t >= modes[i][0] + (TD if i else 0) and faces:
            per.setdefault(i, []).append(max(faces, key=lambda f: f['w'])['nose'] - 540)
    offsets = np.array([x for xs in per.values() for x in xs])
    return {'shots': {i: round(float(np.median(xs)), 1) for i, xs in sorted(per.items())},
            'median': round(float(np.median(offsets)), 1), 'right': round(float(np.mean(offsets > 15)), 2),
            'left': round(float(np.mean(offsets < -15)), 2), 'frames': len(offsets)}


def measure(root, punch=None, mattes=None):
    root = Path(root)
    score = json.loads((root / 'score.json').read_text())
    modes = score['modes']
    shots, punch_x = anchors(noses(root / 'faces.jsonl'), modes, score['duration'], punch)
    zoom = [.35 if m[1] == 'C' else max(BASE, cover_scale(x)) for m, x in zip(modes, shots)]
    r = {'modes': [m[1] for m in modes], 'starts': [m[0] for m in modes], 'face_x': shots, 'zoom': zoom,
         'punch_x': punch_x, 'punch_zoom': max(1.2, cover_scale(punch_x)) if punch_x else None}
    tops = head(mattes or root / 'mattes' / 'p')
    if tops:
        fy = tops[0] + EYE
        s_zoom = next((z for m, z in zip(modes, zoom) if m[1] == 'S'), BASE)
        r.update(fy=round(fy), head_top=round(tops[1]), py_bottom=round(960 + GAP + (fy - tops[1]) * s_zoom))
    return r


def main(argv=None):
    ap = argparse.ArgumentParser(description='One face anchor per shot for film.js.')
    ap.add_argument('episode', nargs='?', default='.')
    ap.add_argument('--punch', type=float, help='time of a closing punch-in, in seconds')
    ap.add_argument('--mattes', help='person mattes for the head top (default mattes/p)')
    ap.add_argument('--check', metavar='VIDEO', help='measure an encode instead: face offset per full-width shot')
    ap.add_argument('--json', action='store_true')
    a = ap.parse_args(sys.argv[1:] if argv is None else argv)
    if a.check:
        r = check(a.episode, a.check)
        if a.json:
            print(json.dumps(r))
            return r
        for i, x in r['shots'].items():
            print('shot %2d   face %+6.1f px from centre' % (i, x))
        print('all %d full-width frames: median %+.1f px, %d%% more than 15 px right, %d%% more than 15 px left' % (
            r['frames'], r['median'], 100 * r['right'], 100 * r['left']))
        return r
    r = measure(a.episode, a.punch, a.mattes)
    if a.json:
        print(json.dumps(r))
        return r
    print('shot  start  view  nose x  raw offset   zoom')
    for i, (m, t, x, z) in enumerate(zip(r['modes'], r['starts'], r['face_x'], r['zoom'])):
        print('%4d %6.2f   %s   %6d      %+6d   %.3f' % (i, t, m, x, x - 540, z))
    print('\nconst FACE_X = [%s];' % ', '.join(map(str, r['face_x'])))
    if r['punch_x']:
        print('const PUNCH_X = %d;   // punch-in zoom %.3f' % (r['punch_x'], r['punch_zoom']))
    if 'fy' in r:
        print('const FOCUS = {fy: %d};   // head top %d (10th percentile, hair included)' % (r['fy'], r['head_top']))
        print('GEOM.S py %d' % r['py_bottom'])
    return r


if __name__ == '__main__':
    main()
