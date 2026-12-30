"""Cue-linked foley for episode 99 against the native 48 kHz narration. No music bed."""
import json, subprocess
from pathlib import Path
import numpy as np
rate = 48000
score = json.load(open('score.json'))
N = score['frames'] * 1600
fx = np.zeros((N, 2)); cues = []; cache = {}
beat = {b['id']: b for b in score['beats']}
Q = lambda k: beat[k]['at']
A = lambda k: beat[k]['start']
def decode(f):
    if f not in cache:
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', 'media/' + f, '-ar', '48000', '-ac', '2', '-f', 'f32le', 'pipe:1'])
        cache[f] = np.frombuffer(raw, '<f4').reshape(-1, 2).copy()
    return cache[f]
def sound(f, t, db=-24, speed=1., dur=None, pan=0., rev=False):
    if t < 0 or t >= N / rate: return
    s = decode(f)
    if dur: s = s[:int(dur * rate)]
    if rev: s = s[::-1]
    if speed != 1:
        u = np.arange(0, len(s) - 1, speed); i = u.astype('i4'); s = s[i] + (s[i + 1] - s[i]) * (u - i)[:, None]
    i0 = int(round(t * rate)); s = s[:N - i0].copy()
    s = s * 10 ** (db / 20) / max(1e-5, np.abs(s).max())
    n = len(s); env = np.clip(np.minimum(np.arange(n) / 90, np.arange(n)[::-1] / max(1, min(n * .2, 1600))), 0, 1)
    s *= env[:, None]; s *= np.array([1 - max(0, pan), 1 + min(pan, 0)])[None, :]
    fx[i0:i0 + n] += s; cues.append([round(t, 3), f, db])
def tone(t, hz, hz2, dur, db=-30, pan=0.):
    x = np.arange(int(dur * rate)) / rate; ph = x * hz + (hz2 - hz) * x * x / (2 * dur)
    q = (np.sin(2 * np.pi * ph) + .2 * np.sin(4 * np.pi * ph)) * np.exp(-5 * x / dur)
    q *= np.minimum(1, x / .006) * 10 ** (db / 20); i0 = int(t * rate); q = q[:N - i0]
    fx[i0:i0 + len(q)] += q[:, None] * np.array([1 - max(0, pan), 1 + min(pan, 0)]); cues.append([round(t, 3), 'tone', db])
def glint(t, db=-30): tone(t, 880, 900, .2, db, -.2); tone(t + .06, 1320, 1340, .26, db - 3, .2)
def ticks(t, n, d, db=-31, f='cut-tick.wav'):
    for j in range(n): sound(f, t + d * j / max(1, n - 1), db, 1 + .35 * j / max(1, n - 1), .07, -.3 + .6 * j / max(1, n - 1))
# Opening: the tile settles, the layers lift on “design”, the name lands.
sound('whoosh-short.mp3', .02, -27, 1.1, .4)
sound('impact-bass-1.mp3', Q('b0_0') - .02, -24, 1.05, .6)
ticks(Q('b0_0') + .05, 7, .55, -30)
glint(Q('b0_1'), -27)
# Hook swipe and the waiting cartridge.
sound('swipe.wav', Q('b1_0') - .12, -24, 1.1, .4)
sound('pop.mp3', Q('b1_3'), -30, 1.0, .2)
sound('slide.wav', A('b2_0') + .05, -29, 1.1, .5)
sound('focus-pop.wav', Q('b2_1'), -28, 1.0, .3)
sound('pulse.wav', Q('b3_1'), -31, 1.0, .5)
# Server sends ten.
sound('whoosh-short.mp3', A('b4_0'), -30, .9, .4)
ticks(Q('b4_3'), 10, .9, -32)
for i in range(10): sound('count.wav', Q('b5_2') + .07 * i, -36, 1.2, .08)
sound('tx-server-to-client.wav', Q('b4_5'), -27, 1.0, .6)
# Scores, then the wall of candidates.
sound('scan.wav', Q('b5_2') - .1, -30, 1.1, .6)
sound('glide.wav', Q('b5_5') - .1, -29, 1.0, .7)
sound('whoosh-cinematic.mp3', A('b6_0') + .1, -26, 1.0, 1.6)
# Funnel and ranking.
sound('focus-pop.wav', Q('b7_0'), -28); sound('focus-pop.wav', Q('b7_2'), -28, 1.12)
sound('sweep.wav', A('b7_5'), -29, 1.0, 1.2)
sound('scan.wav', Q('b7_7'), -30, 1.2, .5)
# Ranked list and the diversity rule.
sound('glide.wav', Q('b8_0') - .25, -29, 1.15, .5); glint(Q('b8_1') + .3, -30)
sound('lock.wav', Q('b9_0'), -27, 1.0, .35)
sound('reject.wav', Q('b9_3'), -33, 1.0, .4)
sound('slide.wav', Q('b9_6') - .05, -27, .95, .7)
# Links fly into the phone.
for i in range(6): sound('tray1.wav', A('b10_0') + .08 * i, -33, 1.2 + .05 * i, .15)
sound('tx-client-to-server.wav', Q('b10_2') + .4, -28, 1.0, .7)
# Five first megabytes.
for i, t0 in enumerate([Q('b11_2') - .3, Q('b11_2') + .15, Q('b11_3') - .1, Q('b11_3') + .3, Q('b11_4')]):
    sound('tray2.wav', t0, -30, 1 + .05 * i, .2); sound('tick.wav', t0 + .45, -31, 1.1 + .05 * i, .1)
# Swipe to the waiting dog, then the Follow press.
sound('swipe.wav', Q('b12_0') - .12, -24, 1.1, .4); sound('catch.wav', Q('b12_2'), -29, 1.0, .4)
sound('button.wav', Q('follow'), -24, 1.1, .13)
# Three quick skips and the discard.
for t0 in [Q('b14_1'), Q('b14_2'), Q('b14_3')]: sound('swipe.wav', t0 - .12, -26, 1.2, .35)
for i in range(3): sound('drop.wav', Q('b14_4') + .12 * i + .35, -27, 1 - .06 * i, .4)
for i in range(8): sound('tray1.wav', A('b15_0') - .9 + .17 * i, -34, .9 + .04 * i, .15)
sound('paperair.wav', Q('b15_0'), -27, 1.1, .35)
sound('impact-bass-2.mp3', Q('b15_3'), -30, 1.0, .5)
# Smaller downloads for likely skips.
sound('snap.wav', Q('b16_2'), -29, 1.0, .25); sound('snap.wav', Q('b16_2') + .12, -31, 1.1, .25)
# Signals through Monolith.
for i in range(6): sound('packet.wav', A('b17_0') + .25 + .32 * i, -31, 1 + .04 * i, .2, -.3 + .12 * i)
sound('focus-pop.wav', Q('b18_0'), -28)
sound('whoosh-short.mp3', A('b19_0') + .2, -30, .85, .5)
sound('focus-pop.wav', Q('b19_1'), -29); sound('focus-pop.wav', Q('b19_2'), -29, 1.1)
for i in range(4): sound('latch.wav', Q('b19_5') + .12 * i + .45, -30, 1.15, .2)
sound('pulse.wav', A('b20_0') + .7, -30, 1.0, .5)
ticks(A('b20_2'), 3, 1.2, -31, 'tick.wav')
sound('tx-server-to-client.wav', Q('b20_3') + .3, -27, 1.0, .8)
# Next ten.
sound('tx-client-to-server.wav', Q('b21_2'), -28, 1.0, .6)
ticks(Q('b21_2') + .1, 10, .99, -32)
glint(Q('b21_4'), -29)
# Crash and the daily snapshot.
sound('whoosh-short.mp3', A('b22_0'), -31, .8, .5)
sound('power.wav', Q('b22_2'), -24, .85, .9); sound('reject.wav', Q('b22_2') + .1, -30, .9, .4)
sound('shutter.wav', Q('b23_1'), -28, 1.0, .3)
sound('restore.wav', Q('b23_3'), -28, 1.0, 1.0)
sound('impact-bass-2.mp3', Q('b24_1'), -29, 1.05, .5)
glint(Q('b24_4'), -30)
# Final swipe and the stack closing into the first frame.
sound('swipe.wav', Q('b25_0') - .12, -24, 1.1, .4); sound('catch.wav', Q('b25_1'), -30, 1.05, .4)
sound('focus-pop.wav', Q('b25_4'), -30)
ticks(A('b26_0') + .4, 7, 1.4, -31)

# v3 additions: the year rolls, the wrong button, the mouse click on Follow, each source page, the funnel.
y0 = A('b4_0') + .05
for j in range(8): sound('tick.wav', y0 + 1.15 * (1 - (1 - (j + 1) / 8) ** .5) - .02, -27 - (j % 2) * 2, 1.0 + .05 * j, .09)
sound('focus-pop.wav', y0 + 1.18, -26, 1.0, .3)
sound('reject.wav', Q('b1_3'), -25, 1.05, .45)
sound('click.wav', Q('follow') - .01, -21, 1.0, .15)
for key, st in [('b4_1', .25), ('b11_0', .05), ('b9_1', -.1), ('b15_0', .1), ('b18_0', .05), ('b23_0', .05), ('b7_3', .1)]:
    sound('paperair.wav', (A(key) if key[-2] != '_' or key in ('b4_1', 'b11_0', 'b15_0', 'b18_0', 'b23_0', 'b7_3') else Q(key)) + st, -27, 1.1, .35)
sound('sweep.wav', A('b7_0') + .2, -27, .9, 1.6)
sound('whoosh-short.mp3', A('b6_0') + .1, -26, .85, .6)
assert np.isfinite(fx).all()
pcm = (np.clip(fx, -.95, .95) * 32767).astype('<i2')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', '48000', '-ac', '2', '-i', 'pipe:0', 'sfx.wav'], input=pcm.tobytes(), check=True)
Path('sounds.json').write_text(json.dumps(sorted(cues), indent=1))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice/narration.wav', '-i', 'sfx.wav', '-filter_complex',
    '[0:a]highpass=f=68,acompressor=threshold=0.17:ratio=2.1:attack=7:release=88:makeup=1.54,pan=stereo|c0=c0|c1=c0[v];'
    '[v][1:a]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.825:attack=4:release=58:level=0:latency=1,'
    'apad,atrim=end_sample=' + str(N) , '-ar', '48000', 'mix.wav'], check=True)
print(len(cues), 'cues')
