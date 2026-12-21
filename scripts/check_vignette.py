"""Check the outer edges of every encoded Insta-Kit frame before release."""
import argparse
import json
from pathlib import Path
import subprocess
from statistics import median

# The lightest kit preset is UI. On pure white its top wash and bottom
# gradient yield at most about 50 and 137 luma at these rows. Allow for
# YUV conversion and block artifacts. Render-time checks also cover dark art.
LIMITS = {'top': 65, 'bottom': 148}
WIDTH, HEIGHT = 16, 160


def measure(raw):
    size = WIDTH * HEIGHT
    if not raw or len(raw) % size:
        raise ValueError('No complete frames for vignette inspection')
    frames = len(raw) // size
    report = {'frames': frames, 'limits': LIMITS, 'peak_median': {}, 'missing': {}}
    for name, row in [('top', 1), ('bottom', HEIGHT - 2)]:
        peak = 0
        failed = []
        for f in range(frames):
            start = f * size + row * WIDTH
            value = median(raw[start + 1:start + WIDTH - 1])
            peak = max(peak, value)
            if value > LIMITS[name]:
                if failed and failed[-1][1] == f - 1:
                    failed[-1][1] = f
                else:
                    failed.append([f, f])
        report['peak_median'][name] = peak
        report['missing'][name] = failed
    report['pass'] = not any(report['missing'].values())
    return report


def verify(movie, report_path=None):
    raw = subprocess.check_output([
        'ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-i', str(movie), '-an',
        '-map', '0:v:0', '-vf', f'scale={WIDTH}:{HEIGHT}:flags=area,format=gray',
        '-fps_mode', 'passthrough', '-f', 'rawvideo', '-'])
    report = measure(raw)
    if report_path:
        report_path = Path(report_path)
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(json.dumps(report, indent=2) + '\n')
    if not report['pass']:
        examples = {k: v[:8] for k, v in report['missing'].items() if v}
        raise ValueError(f'Insta-Kit vignette missing or too weak at frame ranges {examples}. '
                         'Apply the two gradients once, including on light shots, then re-encode.')
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('movie', type=Path)
    parser.add_argument('--report', type=Path)
    args = parser.parse_args()
    try:
        print(json.dumps(verify(args.movie, args.report)))
    except ValueError as exc:
        raise SystemExit(str(exc)) from exc
