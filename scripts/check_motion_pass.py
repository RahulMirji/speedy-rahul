"""Check a numbered 60 fps image sequence before sampling it for a 30 fps Reel."""
import argparse
import json
import math
from pathlib import Path


def audit(folder, edit_frames, *, first=1, pattern='f{:04d}.jpg', start_time=None):
    """Optionally compare sibling JSON 'time' values with the actual source clock."""
    if edit_frames <= 0 or first < 0:
        raise ValueError('Expected a positive edit length and a nonnegative first frame')
    total = edit_frames * 2
    missing, mistimed, identical = [], [], []
    seen = set()
    previous = None
    for i in range(total):
        number = first + i
        path = Path(folder) / pattern.format(number)
        if path in seen:
            raise ValueError('The pattern must name a different file for each frame')
        seen.add(path)
        if not path.is_file() or not path.stat().st_size:
            missing.append(number)
            previous = None
            continue
        # Inspect potential held frames without decoding or rewriting the artwork.
        if previous and previous.stat().st_size == path.stat().st_size:
            if previous.read_bytes() == path.read_bytes():
                identical.append(number)
        previous = path
        if start_time is not None:
            try:
                time = float(json.loads(path.with_suffix('.json').read_text())['time'])
                if not math.isclose(time, start_time + i/60, abs_tol=.0001, rel_tol=0):
                    mistimed.append(number)
            except (OSError, ValueError, KeyError, TypeError):
                mistimed.append(number)
    return dict(expected=total, found=total-len(missing), first=first, last=first+total-1,
                last_edit_sample=first+total-2, checked_time=start_time is not None,
                missing=missing, mistimed=mistimed, identical_to_previous=identical,
                coverage_ok=not missing and not mistimed)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('edit_frames', type=int, help='Duration in 30 fps frames, including handles')
    parser.add_argument('--pattern', default='f{:04d}.jpg')
    parser.add_argument('--first', type=int, default=1)
    parser.add_argument('--start-time', type=float, help='Check JSON time in seconds from this origin')
    args = parser.parse_args()
    result = audit(**vars(args))
    print(json.dumps(result))
    raise SystemExit(0 if result['coverage_ok'] else 1)
