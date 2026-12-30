#!/usr/bin/env python3
"""Time the facecam edit to Rahul's own recorded take. Run in the episode folder.

Nothing here makes or changes a voice. It reads the whisper.cpp DTW word times of the
original take, snaps them to real speech onsets and compiles edit.json into the clock the
renderer uses: caption beats, views, named cues, the typed prompt and one face anchor per
shot. Writes score.json, score.js (SCORE and EDIT), captions.srt, voice/words.json and
transcript.md. An empty beats list in edit.json is drafted from the words first.

usage: python3 score.py [--draft]   (--draft rewrites the beats from the words)
"""
import json
import math
import re
import sys
import wave
from pathlib import Path

import numpy as np

E = Path(__file__).resolve().parent
sys.path.insert(0, str(E))
import edit_format  # noqa: E402  (copied next to this file)
import face_center  # noqa: E402

FPS = 30
TD = .62
EDIT_PATH = E / 'edit.json'
EDIT = json.loads(EDIT_PATH.read_text())
FRAMES = len(list((E / 'media/face').glob('*.jpg')))   # the take's frames at 30 fps
if not FRAMES:
    sys.exit('No frames in media/face. Run facecam.py new first.')
DUR = FRAMES / FPS
WARN = []


# ---------- words from the recording ----------
def dtw_words(path, offset=0.0):
    d = json.loads(Path(path).read_text())
    out = []
    for s in d['transcription']:
        for t in s['tokens']:
            tx = t['text']
            if tx.startswith('[_'):
                continue
            td = offset + t['t_dtw'] / 100.0
            if tx.startswith(' ') or not out:
                out.append({'w': tx.strip(), 'd': td})
            else:
                out[-1]['w'] += tx
    return out


W_SPEC = EDIT.get('words', {})
main = dtw_words(E / 'voice/whisper-dtw.json')
# Optional: a focused re-run over a mumbled stretch (HyperProbe needed one for the last
# 4.5 s, "comment DEBUG … in your DM"). facecam.py retranscribe writes it.
tail_spec = W_SPEC.get('tail')
if tail_spec and (E / tail_spec['file']).exists():
    tail = [w for w in dtw_words(E / tail_spec['file'], tail_spec['at']) if w['w'] not in ('.',)]
    cut = next((i for i, w in enumerate(main) if w['d'] > tail[0]['d'] - .1), len(main))
    words = main[:cut] + tail
else:
    words = main
# merge stray punctuation tokens into the word before
merged = []
for w in words:
    if merged and re.fullmatch(r'[.,?!"”]+', w['w']):
        merged[-1]['w'] += w['w']
    else:
        merged.append(dict(w))
words = merged

# ---------- snap to speech onsets after pauses ----------
wf = wave.open(str(E / 'voice/take16k.wav'))
sr = wf.getframerate()
x = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
hop = sr // 100
n = len(x) // hop
db = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
quiet = db < -40
pauses = []
i = 0
while i < n:
    if quiet[i]:
        j = i
        while j < n and quiet[j]:
            j += 1
        if j - i >= 25:
            pauses.append((i / 100, j / 100))
        i = j
    else:
        i += 1

for w in words:
    s = w['d'] - 0.08
    for a, b in pauses:
        # A DTW mark that lands well inside a pause means the word really starts where
        # the pause ends. A mark near the pause start belongs to a soft word tail, so keep it.
        if b - a >= 0.25 and a + 0.6 * (b - a) <= w['d'] < b + 0.06:
            s = b
            break
    w['s'] = round(max(0.0, s), 3)
for k in range(1, len(words)):
    if words[k]['s'] <= words[k - 1]['s'] + 0.04:
        words[k]['s'] = round(words[k - 1]['s'] + 0.05, 3)
for k, w in enumerate(words):
    nxt = words[k + 1]['s'] if k + 1 < len(words) else DUR
    end = nxt
    for a, b in pauses:
        if w['s'] < a < nxt:
            end = a
            break
    w['e'] = round(min(end, DUR), 3)

# Display spellings. The spoken words stay exactly as recorded.
# "codecs": "Codex", or {"to": "DEBUG", "from": 80} to change only words from 80 s on.
for w in words:
    base = w['w'].strip('"“”')
    rule = W_SPEC.get('fix', {}).get(base.lower())
    if rule is None:
        continue
    to, start = (rule, None) if isinstance(rule, str) else (rule['to'], rule.get('from'))
    if start is not None and base == base.lower() and w['s'] < start:
        continue
    w['w'] = w['w'].replace(base, to)


def find(token, after=0.0):
    for k, w in enumerate(words):
        if w['s'] >= after and w['w'].strip('".,?!“”').lower() == token.lower():
            return k
    near = [w['w'] + '@' + str(w['s']) for w in words if abs(w['s'] - after) < 3]
    raise SystemExit('edit.json: no spoken word "%s" at or after %s s. Words near there: %s' % (token, after, ' '.join(near)))


def T(expr):
    """A time expression: a number, a cue name or cue+0.1-0.02, as lib.js at() reads it."""
    if isinstance(expr, (int, float)):
        return float(expr)
    m = re.fullmatch(r'([A-Za-z_]\w*)((?:[+-]\d*\.?\d+)*)', str(expr).replace(' ', ''))
    if not m or m.group(1) not in cues:
        raise SystemExit('edit.json: bad time "%s". Use a number or a cue from cues.' % expr)
    v = cues[m.group(1)]
    for sign, num in re.findall(r'([+-])(\d*\.?\d+)', m.group(2)):
        v = v + float(num) if sign == '+' else v - float(num)
    return v


# ---------- views: F full screen, C circle over the demo, S bottom half under a prompt ----------
modes = EDIT.get('modes') or [[0.0, 'F']]
for k, m in enumerate(modes):
    if m[1] not in ('F', 'C', 'S'):
        raise SystemExit('edit.json modes[%d]: view must be F, C or S, not %r' % (k, m[1]))
    if m[1] != 'F' and len(m) < 3:
        raise SystemExit('edit.json modes[%d] at %s s: a %s view needs a scene name' % (k, m[0], m[1]))
    if k and m[0] <= modes[k - 1][0]:
        raise SystemExit('edit.json modes must be in time order (%s after %s)' % (m[0], modes[k - 1][0]))
S_SPANS = [(m[0], modes[k + 1][0] if k + 1 < len(modes) else DUR) for k, m in enumerate(modes) if m[1] == 'S']


# ---------- caption beats ----------
def draft_beats():
    """Group the words into short caption beats: at pauses, sentence ends, or 7 words."""
    out, cur = [], []
    def close():
        if not cur:
            return
        text = ' '.join(w['w'] for w in cur)
        plain = [re.sub(r'[^\w₹\']', '', w['w']) for w in cur]
        focus_i = max(range(len(cur)), key=lambda i: (len(plain[i]), i))
        hero = len(cur) <= 3 and text.rstrip('"”').endswith(('!', '?'))
        out.append({'word': cur[0]['w'].strip('".,?!“”'), 'after': math.floor((cur[0]['s'] - .05) * 10) / 10,
                    'text': text, 'focus': cur[focus_i]['w'], 'hero': hero})
        cur.clear()
    for k, w in enumerate(words):
        if any(a <= w['s'] < b for a, b in S_SPANS):
            close()
            continue
        if cur:
            gap = any(cur[-1]['e'] <= a and b <= w['s'] + .01 and b - a >= .25 for a, b in pauses)
            if gap or len(cur) >= 7 or len(' '.join(c['w'] for c in cur)) > 34 or cur[-1]['w'].endswith(('.', '?', '!')):
                close()
        cur.append(w)
    close()
    return out


if not EDIT.get('beats') or '--draft' in sys.argv:
    EDIT['beats'] = draft_beats()
    EDIT_PATH.write_text(edit_format.dump(EDIT))
    WARN.append('Drafted %d caption beats from the words into edit.json. Read them against the take.' % len(EDIT['beats']))
B = [(b['word'], b['after'], b['text'], b['focus'], b.get('hero', False)) for b in EDIT['beats']]
for b in EDIT['beats']:
    if b['focus'] not in b['text']:
        raise SystemExit('edit.json beat "%s": focus "%s" must appear in the text' % (b['text'], b['focus']))
starts = [find(w0, after) for (w0, after, *_rest) in B]
# The caption-free prompt starts on the opening quote spoken in the first S segment.
prompt0 = prompt1 = None
if S_SPANS:
    prompt0 = next((k for k, w in enumerate(words) if w['w'].startswith('"') and w['s'] > S_SPANS[0][0]), None)
    if prompt0 is None:
        WARN.append('S view at %.2f s: no quoted prompt found in the words, so nothing is typed from his voice.' % S_SPANS[0][0])
if prompt0 is not None:
    prompt1 = next((k for k in range(prompt0, len(words)) if words[k]['w'].endswith('"')), len(words) - 1)
beats = []
for j, (w0, after, cap, focus, hero) in enumerate(B):
    a = starts[j]
    b = (starts[j + 1] - 1) if j + 1 < len(B) else len(words) - 1
    if prompt0 is not None and a <= prompt0 <= b:
        b = prompt0 - 1
    if b < a:
        raise SystemExit('edit.json beat "%s" has no words. Check its word and after.' % cap)
    ws = [{'word': words[k]['w'], 'start': words[k]['s'], 'end': words[k]['e']} for k in range(a, b + 1)]
    toks = cap.split(' ')
    # map each caption token to the native word it is spoken with
    spoken = [re.sub(r'[^0-9a-z₹\']', '', w['word'].lower()) for w in ws]
    cw, k = [], 0
    for t in toks:
        tt = re.sub(r'[^0-9a-z₹\']', '', t.lower()).replace('₹', '')
        while k < len(spoken) - 1 and spoken[k] != tt and not spoken[k].startswith(tt[:3] or '#'):
            k += 1
        cw.append(min(k, len(ws) - 1))
        if k < len(spoken) - 1:
            k += 1
    for q in range(1, len(cw)):
        cw[q] = max(cw[q], cw[q - 1])
    beats.append({'id': 'b%d' % j, 'cap': cap, 'focus': focus, 'hero': hero,
                  'words': ws, 'capWords': cw, 'start': round(ws[0]['start'] - 0.05, 3)})
for j, b in enumerate(beats):
    nxt = beats[j + 1]['start'] if j + 1 < len(beats) else DUR
    last = b['words'][-1]['end']
    gap_end = min(nxt, last + 0.55) if (nxt - last) > 1.2 else nxt
    b['end'] = round(min(gap_end, DUR), 3)
    b['at'] = b['words'][0]['start']
# Captions step aside while a prompt is typed on screen (every S segment).
for s0, _s1 in S_SPANS:
    for b in beats:
        if b['start'] < s0 < b['end']:
            b['end'] = round(s0 + .15, 3)

# ---------- named cues: word onsets the scenes and sounds hang on ----------
cues = {}
for name, (tok, after) in EDIT.get('cues', {}).items():
    cues[name] = words[find(tok, after)]['s']
for key in ('in', 'type', 'send'):
    if EDIT.get('cta') and isinstance(EDIT['cta'].get(key), str):
        T(EDIT['cta'][key])          # fails early on a CTA cue that is not defined

prompt_words = [] if prompt0 is None else [
    {'word': words[k]['w'].strip('"'), 'start': words[k]['s'], 'end': words[k]['e']}
    for k in range(prompt0, prompt1 + 1)]

# ---------- face: one anchor per shot, from Vision face landmarks ----------
FR = EDIT.get('framing', {})
punch = FR.get('punch')
punch_t = T(punch['at']) if punch else None
face = {'x': [540] * len(modes), 'punch': 540 if punch else None, 'fy': 712, 'bottomPy': 1320, 'circle': .35, 'cover': 540}
if (E / 'faces.jsonl').exists():
    nose = face_center.noses(E / 'faces.jsonl')
    shots, px = face_center.anchors(nose, modes, DUR, punch_t)
    face['x'], face['punch'] = shots, (px if punch else None)
    widths = face_center.widths(E / 'faces.jsonl')
    face['circle'] = face_center.circle_scale(widths)
    tops = face_center.head(E / 'mattes' / 'p') if (E / 'mattes' / 'p').exists() else None
    if tops:
        face['fy'] = round(tops[0] + face_center.EYE)
        s_zoom = next((max(face_center.BASE, face_center.cover_scale(xx)) for m, xx in zip(modes, shots) if m[1] == 'S'), face_center.BASE)
        face['bottomPy'] = round(960 + face_center.GAP + (face['fy'] - tops[1]) * s_zoom)
    else:
        WARN.append('No mattes/p, so FOCUS.fy and the bottom-half framing use the HyperProbe defaults.')
    cv = EDIT.get('cover', {})
    cf = cv.get('frame', round(cv.get('time', 1) * FPS))
    near = [xx for f, xx in nose if abs(f - cf) <= 3]
    face['cover'] = round(float(np.median(near))) if near else round(float(np.median([xx for _f, xx in nose])))
else:
    WARN.append('No faces.jsonl: every shot is anchored at x 540. Run facecam.py faces.')
for k in ('fy', 'bottomPy', 'circle'):
    if k in FR:
        face[k] = FR[k]
if 'x' in EDIT.get('cover', {}):
    face['cover'] = EDIT['cover']['x']

# ---------- checks the edit against Rahul's rules ----------
def quiet_run(t):
    """Length in seconds of the silence (below -40 dBFS) the cut at t sits in."""
    i = int(round(t * 100))
    j = next((i + d for d in (0, -1, 1, -2, 2, -3, 3, -4, 4) if 0 <= i + d < n and quiet[i + d]), None)
    if j is None:
        return 0.0
    a = b = j
    while a > 0 and quiet[a - 1]:
        a -= 1
    while b + 1 < n and quiet[b + 1]:
        b += 1
    return (b - a + 1) / 100


for k, m in enumerate(modes):
    if k and quiet_run(m[0]) < .15:
        WARN.append('Cut at %.2f s is not in a gap between words (quiet for %.2f s). Move it into a pause.' % (m[0], quiet_run(m[0])))
    end = modes[k + 1][0] if k + 1 < len(modes) else DUR
    if end - m[0] < 2.5 and k + 1 < len(modes):
        WARN.append('The %s view at %.2f s holds only %.2f s.' % (m[1], m[0], end - m[0]))
if modes[0][1] != 'F' or modes[-1][1] != 'F':
    WARN.append('Open and close on F so the loop joins face to face.')
captioned = {(w['start'], w['word']) for b in beats for w in b['words']}
uncaptioned = [w['w'] for w in words if (w['s'], w['w']) not in captioned and not any(a <= w['s'] < b for a, b in S_SPANS)]
if uncaptioned:
    WARN.append('%d spoken words have no caption beat: %s' % (len(uncaptioned), ' '.join(uncaptioned[:12])))

score = {'fps': FPS, 'frames': FRAMES, 'duration': DUR,
         'words': [{'word': w['w'], 'start': w['s'], 'end': w['e']} for w in words],
         'beats': beats, 'modes': modes, 'cues': cues, 'prompt': prompt_words, 'face': face,
         'pauses': [[round(a, 2), round(b, 2)] for a, b in pauses], 'warnings': WARN}
(E / 'score.json').write_text(json.dumps(score, indent=1, ensure_ascii=False))
(E / 'score.js').write_text('window.SCORE=' + json.dumps(score, ensure_ascii=False) + ';\nwindow.EDIT=' + json.dumps(EDIT, ensure_ascii=False) + ';\n')
(E / 'voice/words.json').write_text(json.dumps(score['words'], indent=1, ensure_ascii=False))
if not (E / 'code.js').exists():
    (E / 'code.js').write_text('window.CODE={};\n')


# ---------- captions.srt (what Rahul says, as recorded) ----------
def ts(t):
    t = max(0.0, t)
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return '%02d:%02d:%06.3f' % (h, m, s)


srt, n_ = [], 1
lines = [(b['words'][0]['start'], b['words'][-1]['end'] + .15, b['cap']) for b in beats]
if prompt_words:
    lines.append((prompt_words[0]['start'], prompt_words[-1]['end'] + .1,
                  '“' + ' '.join(w['word'] for w in prompt_words) + '”'))
lines.sort()
for a, b, cap in lines:
    srt.append('%d\n%s --> %s\n%s\n' % (n_, ts(a).replace('.', ','), ts(b).replace('.', ','), cap))
    n_ += 1
(E / 'captions.srt').write_text('\n'.join(srt))

# ---------- transcript.md: what the agent reads to mark the views ----------
md = ['# Transcript and timing', '',
      'Spoken words with their start times, as recorded. Cut between views only inside a pause.', '',
      '## Pauses of 0.25 s or more (cut points)', '',
      ', '.join('%.2f-%.2f' % (a, b) for a, b in pauses if b - a >= .25), '',
      '## Words', '']
line, t0 = [], None
for w in words:
    if t0 is None:
        t0 = w['s']
    line.append(w['w'])
    if w['w'].endswith(('.', '?', '!')) or len(line) >= 14:
        md.append('- %6.2f  %s' % (t0, ' '.join(line)))
        line, t0 = [], None
if line:
    md.append('- %6.2f  %s' % (t0, ' '.join(line)))
md += ['', '## Shots and face anchors', '']
for k, m in enumerate(modes):
    md.append('- %6.2f  %s  %s  face x %s' % (m[0], m[1], m[2] if len(m) > 2 else '', face['x'][k]))
(E / 'transcript.md').write_text('\n'.join(md) + '\n')

print(len(words), 'words', len(beats), 'beats', len(modes), 'shots', len(cues), 'cues')
for b in beats:
    print('%6.2f-%6.2f %-48s focus=%s' % (b['start'], b['end'], b['cap'], b['focus']))
if prompt_words:
    print('prompt %.2f-%.2f: %s' % (prompt_words[0]['start'], prompt_words[-1]['end'], ' '.join(w['word'] for w in prompt_words)))
print('face x per shot', face['x'], 'punch', face['punch'], 'fy', face['fy'], 'bottom py', face['bottomPy'], 'circle', face['circle'], 'cover', face['cover'])
for w in WARN:
    print('WARNING', w)
