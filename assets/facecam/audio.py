#!/usr/bin/env python3
"""Mix Rahul's own recorded voice with the cue-linked sound effects.

The voice is the original webcam take, untouched in words and timing. It only gets
the kit's cleanup chain (68 Hz high-pass and gentle compression). Effects are placed
from sfx.json at their peak levels, then the mix is limited and set to about -16 LUFS.
"""
import json, subprocess
from pathlib import Path
import numpy as np

E = Path(__file__).resolve().parent
SR = 48000
score = json.loads((E / 'score.json').read_text())
DUR = score['frames'] / score['fps']
N = int(round(DUR * SR))

def decode(path, filters=None):
    cmd = ['ffmpeg', '-v', 'error', '-nostdin', '-i', str(path)]
    if filters:
        cmd += ['-af', filters]
    cmd += ['-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, check=True, capture_output=True).stdout, dtype=np.float32).copy()

voice = decode(E / 'voice/take48k.wav',
               'highpass=f=68,acompressor=threshold=0.17:ratio=2.1:attack=7:release=88:makeup=1.54')
voice = voice[:N] if len(voice) >= N else np.pad(voice, (0, N - len(voice)))
# soften the very first and last 8 ms so the loop join has no click
f = int(.008 * SR); ramp = np.linspace(0, 1, f, dtype=np.float32)
voice[:f] *= ramp; voice[-f:] *= ramp[::-1]

fx = np.zeros(N, dtype=np.float32)
cache = {}
cues = json.loads((E / 'sfx.json').read_text())
for t, name, db in cues:
    if name not in cache:
        cache[name] = decode(E / 'media/sfx' / name)
    s = cache[name]
    if isinstance(db, str) and db.startswith('x'):
        s = s * float(db[1:])                 # plain clip volume, e.g. 'x0.6' = 60%
    else:
        peak = float(np.max(np.abs(s))) or 1.0
        s = s * (10 ** (db / 20) / peak)
    a = int(round(t * SR))
    if a < 0:
        s, a = s[-a:], 0
    b = min(N, a + len(s))
    if b > a:
        fx[a:b] += s[:b - a]

(E / 'voice').mkdir(exist_ok=True)
def write(path, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'pcm_s24le', str(path)], input=x.astype(np.float32).tobytes(), check=True)
write(E / 'voice/narration.wav', voice)
write(E / 'sfx.wav', fx)

raw = E / 'mix-raw.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-i', str(E / 'voice/narration.wav'), '-i', str(E / 'sfx.wav'),
                '-filter_complex', '[0][1]amix=inputs=2:normalize=0,alimiter=limit=0.825:level=false', '-c:a', 'pcm_s24le', str(raw)], check=True)
# two-pass loudness to -16 LUFS, true peak below -1 dBTP
m = subprocess.run(['ffmpeg', '-v', 'info', '-nostdin', '-i', str(raw), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
meas = json.loads(m[m.rfind('{'):m.rfind('}') + 1])
lf = ('loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:'
      'measured_thresh={input_thresh}:offset={target_offset}').format(**meas)
subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', '-i', str(raw), '-af', lf + ',aresample=48000', '-c:a', 'pcm_s24le', str(E / 'mix.wav')], check=True)
raw.unlink()
chk = subprocess.run(['ffmpeg', '-v', 'info', '-nostdin', '-i', str(E / 'mix.wav'), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
summary = chk[chk.rfind('Summary:'):]
print(len(cues), 'cues mixed')
print(summary.strip())
