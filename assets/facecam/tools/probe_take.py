#!/usr/bin/env python3
"""Is this a facecam take? Probe a supplied video before choosing the workflow.

usage: probe_take.py <video> [--json]

A facecam take is Rahul talking to camera: a video stream, an audio stream with
speech for most of its length, and one person filling a large part of the frame.
When it is, edit his recording with the Facecam template (references/facecam.md)
and never synthesize a voice. Person coverage comes from Apple Vision on this Mac
(tools/matte.swift), so nothing leaves the machine. The probe checks the shape of
the take only. Who is in it comes from Rahul ("my webcam", "my take").
"""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
CACHE = Path.home() / '.cache' / 'speedy-rahul'
# The HyperProbe take measured speech level -31 dBFS, voiced .85 and person .33.
SPEECH_DB, VOICED, PERSON = -45, .5, .08


def streams(video):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries',
                          'format=duration:stream=codec_type,width,height,r_frame_rate,channels,sample_rate',
                          '-of', 'json', str(video)], capture_output=True, text=True, check=True).stdout
    info = json.loads(out)
    vid = next((s for s in info.get('streams', []) if s.get('codec_type') == 'video'), None)
    aud = next((s for s in info.get('streams', []) if s.get('codec_type') == 'audio'), None)
    report = {'video': str(video), 'duration': round(float(info['format'].get('duration', 0)), 3),
              'has_video': bool(vid), 'has_audio': bool(aud)}
    if vid:
        report.update(width=vid['width'], height=vid['height'], fps=vid['r_frame_rate'],
                      orientation='portrait' if vid['height'] > vid['width'] else 'landscape')
    if aud:
        report.update(channels=aud.get('channels'), sample_rate=aud.get('sample_rate'))
    return report


def speech(video):
    """Speech level (95th percentile of 50 ms windows, dBFS) and the share of windows
    within 20 dB of it. Relative to the take, so a quiet webcam mic still counts."""
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-i', str(video), '-vn', '-ac', '1', '-ar', '16000',
                          '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 800
    n = len(x) // hop
    if not n:
        return -120.0, 0.0
    db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
    level = float(np.percentile(db, 95))
    share = float(np.mean(db > max(level - 20, -55)))
    return round(level, 1), round(share, 3)


def matte_binary():
    """The Vision matte tool, built once from matte.swift into ~/.cache/speedy-rahul."""
    src, binary = HERE / 'matte.swift', CACHE / 'matte'
    if binary.exists() and binary.stat().st_mtime >= src.stat().st_mtime:
        return binary
    if not shutil.which('swiftc'):
        return None
    CACHE.mkdir(parents=True, exist_ok=True)
    subprocess.run(['swiftc', '-O', str(src), '-o', str(binary)], check=True, capture_output=True)
    return binary


def person_coverage(video, duration, binary, samples=5):
    """Mean share of the frame Vision marks as a person, over evenly spaced frames."""
    from PIL import Image
    tmp = Path(tempfile.mkdtemp(prefix='probe-take-'))
    try:
        (tmp / 'face').mkdir()
        for i in range(samples):
            t = duration * (i + .5) / samples
            subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-ss', '%.3f' % t, '-i', str(video),
                            '-frames:v', '1', '-q:v', '3', str(tmp / 'face' / ('%05d.jpg' % i))], check=True)
        subprocess.run([str(binary), str(tmp / 'face'), str(tmp / 'm'), '0', str(samples - 1)],
                       capture_output=True, check=True)
        cover = [float(np.asarray(Image.open(m), np.float32).mean() / 255)
                 for m in sorted((tmp / 'm' / 'p').glob('*.png'))]
        return round(sum(cover) / len(cover), 3) if cover else 0.0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def decide(report):
    """A facecam take has picture, speech for most of its length and a person filling the frame."""
    return bool(report.get('has_video') and report.get('has_audio')
                and (report.get('speech_db') or -120) > SPEECH_DB
                and (report.get('voiced_share') or 0) > VOICED
                and (report.get('person_coverage') or 0) > PERSON)


def probe(video):
    video = Path(video).resolve()
    report = streams(video)
    if report['has_audio']:
        report['speech_db'], report['voiced_share'] = speech(video)
    if report['has_video']:
        binary = matte_binary()
        if binary:
            report['person_coverage'] = person_coverage(video, report['duration'], binary)
        else:
            report['person_coverage'] = None
            report['note'] = 'swiftc is missing, so the person check could not run. Look at the frames.'
    report['facecam'] = decide(report)
    return report


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    paths = [a for a in argv if not a.startswith('--')]
    if len(paths) != 1:
        sys.exit(__doc__.strip().splitlines()[2])
    report = probe(paths[0])
    if '--json' in argv:
        print(json.dumps(report, indent=1))
        return report
    for k, v in report.items():
        print('%-16s %s' % (k, v))
    print()
    if report['facecam']:
        print("Facecam take: edit Rahul's recording with references/facecam.md. Do not synthesize a voice.")
    else:
        print('Not a facecam take by these checks. Ask Rahul before choosing the workflow.')
    return report


if __name__ == '__main__':
    main()
