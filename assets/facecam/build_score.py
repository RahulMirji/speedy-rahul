#!/usr/bin/env python3
"""Time captions and cues to Rahul's own recorded take (Facecam template).

Nothing here makes or changes a voice. It reads the whisper.cpp word times of
the original webcam audio, snaps them to real speech onsets and writes the
caption beats, picture modes and cue table the renderer uses.

For a new take, replace the four tables below with the new script: `fix`
(display spellings), `modes` (which view plays when), `B` (caption beats) and
the cue names. They hold the HyperProbe edit as a worked example. Captions step
aside in every S (bottom half) segment, and the first quoted phrase spoken in
the first S segment becomes the typed prompt. See references/facecam.md.
"""
import json, wave, re
from pathlib import Path
import numpy as np

E = Path(__file__).resolve().parent
FPS = 30
FRAMES = len(list((E / 'media/face').glob('*.jpg')))   # the take's frames at 30 fps
DUR = FRAMES / FPS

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

main = dtw_words(E / 'voice/whisper-dtw.json')
# Optional: a focused re-run over a mumbled stretch (HyperProbe needed one for the
# last 4.5 s, "comment DEBUG … in your DM"). Set TAIL_AT to where that clip starts.
TAIL, TAIL_AT = E / 'voice/tailclip.json', 84.5
if TAIL.exists():
    tail = [w for w in dtw_words(TAIL, TAIL_AT) if w['w'] not in ('.',)]
    cut = next((i for i, w in enumerate(main) if w['d'] > tail[0]['d'] - .1), len(main))
    words = main[:cut] + tail
else:
    words = main
# whisper splits "I'll" into one token already; merge stray punctuation tokens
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
        # A DTW mark that lands well inside a pause means the word really
        # starts where the pause ends. A mark near the pause start belongs to
        # a soft word tail, so keep it.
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
fix = {'codecs': 'Codex', 'debug': 'DEBUG'}
for w in words:
    base = w['w'].strip('"“”')
    if base.lower() in fix and not (base == 'debug' and w['s'] < 80):
        w['w'] = w['w'].replace(base, fix[base.lower()])

def find(token, after=0.0):
    for k, w in enumerate(words):
        if w['s'] >= after and w['w'].strip('".,?!“”').lower() == token.lower():
            return k
    raise KeyError(token + ' after ' + str(after))

# ---------- picture modes, cut points sit in Rahul's own pauses ----------
# F full screen (hooks, reactions, turns, CTA), C circle over the demo, S bottom
# half while a prompt is typed above him. [start, mode, scene behind the face]
modes = [
    [0.0, 'F'],
    [2.93, 'C', 'checkout'],
    [7.92, 'F'],
    [11.20, 'C', 'logs'],
    [14.62, 'F'],
    [18.80, 'C', 'redeploy'],
    [24.25, 'F'],
    [27.08, 'C', 'site'],
    [30.75, 'F'],
    [34.42, 'C', 'snapshot'],
    [40.38, 'F'],
    [44.25, 'C', 'hits'],
    [53.48, 'F'],
    [59.35, 'C', 'mcp'],
    [63.00, 'S', 'prompt'],
    [70.70, 'C', 'agent'],
    [79.30, 'F'],
]
S_SPANS = [(m[0], modes[i + 1][0] if i + 1 < len(modes) else DUR)
           for i, m in enumerate(modes) if m[1] == 'S']

# ---------- caption beats (spoken words, kit top-caption style) ----------
# (first word, last word, caption text, focus, hero). Caption text keeps the
# recorded wording; ₹ amounts collapse "rupees" into the symbol.
B = [
    ("Let's", 0, "Let's say you built an app", "app", False),
    ("where", 0, "where a customer places an order worth", "order", False),
    ("50,000", 0, "₹50,000", "₹50,000", True),
    ("but", 4, "but unfortunately, for some reason,", "unfortunately,", False),
    ("our", 6, "our app charges him twice,", "twice,", False),
    ("and", 7.5, "And that is ₹1 lakh!", "₹1 lakh!", True),
    ("But", 9, "But why?", "why?", True),
    ("What's", 10, "What's wrong with our application?", "wrong", False),
    ("So", 11, "So to find out what's wrong,", "find out", False),
    ("I", 12.5, "I started looking at my production logs.", "production logs.", False),
    ("And", 14.5, "And guess what?", "guess what?", True),
    ("The", 15.3, "The one variable I actually needed", "one variable", False),
    ("is", 17.2, "is the one I forgot to log.", "forgot", False),
    ("So", 18.7, "So now, do I really need", "really", False),
    ("to", 20.2, "to add another console log", "console log", False),
    ("and", 21.5, "and redeploy my entire application", "redeploy", False),
    ("just", 23.2, "just to check that?", "check that?", False),
    ("Well", 24.3, "Well, here's something interesting", "interesting", False),
    ("nobody", 26, "nobody tells you about.", "nobody", False),
    ("I", 27.2, "I am using an AI tool called HyperProbe", "HyperProbe", False),
    ("to", 29.4, "to debug this issue.", "debug", False),
    ("I", 30.8, "I have already integrated", "integrated", False),
    ("HyperProbe's", 32.2, "HyperProbe's SDK into my application,", "SDK", False),
    ("which", 34.3, "which is VS Code.", "VS Code.", False),
    ("Now", 35.3, "Now I simply right-click on this line of code", "right-click", False),
    ("and", 37.6, "and select “Insert a snapshot”", "“Insert a snapshot”", False),
    ("into", 39.4, "into my VS Code.", "VS Code.", False),
    ("Now", 40.4, "Now, when I reproduce this issue", "reproduce", False),
    ("with", 42.3, "with a test payment,", "test payment,", False),
    ("look", 43.4, "look at this.", "look", True),
    ("Same", 44.3, "Same order ID,", "Same order ID,", True),
    ("but", 45.1, "but two completely different", "different", False),
    ("idempotency", 46.8, "idempotency keys.", "idempotency keys.", True),
    ("So", 47.9, "So basically, my app went through properly,", "properly,", False),
    ("but", 50.3, "but my application timed out", "timed out", False),
    ("and", 51.9, "and retried with a new key.", "new key.", False),
    ("And", 53.5, "And that's why the customer got charged twice.", "charged twice.", False),
    ("But", 55.7, "But you know what's even more interesting?", "interesting?", False),
    ("I", 57.3, "I don't even have to do this manually anymore.", "manually", False),
    ("Because", 59.5, "Because I can simply connect", "connect", False),
    ("HyperProbe's", 60.9, "HyperProbe's MCP server to Codex", "MCP server", False),
    # 63.1–70.9: the prompt itself is typed in Codex on screen, so no top caption
    ("And", 70.8, "And then my Codex agent", "Codex agent", False),
    ("can", 72.1, "can inspect actual runtime variables", "runtime variables", False),
    ("and", 74.1, "and investigate the issue for me,", "investigate", False),
    ("without", 75.8, "without adding any extra logs", "extra logs", False),
    ("or", 77.4, "or redeploying my entire application.", "redeploying", False),
    ("So", 79.3, "So this tool solves one of the biggest problems", "biggest problems", False),
    ("existed", 81.6, "existed for every developer", "every developer", False),
    ("over", 83.1, "over a long period of time.", "long period", False),
    ("If", 84.8, "If you guys want to try this out,", "try this out,", False),
    ("just", 86.4, "just comment “DEBUG”", "“DEBUG”", True),
    ("and", 87.5, "and I'll drop the link in your DM.", "link", False),
]
starts = [find(w0, after) for (w0, after, *_rest) in B]
# The caption-free prompt starts on the opening quote spoken in the first S segment.
prompt0 = prompt1 = None
if S_SPANS:
    prompt0 = next((k for k, w in enumerate(words) if w['w'].startswith('"') and w['s'] > S_SPANS[0][0]), None)
if prompt0 is not None:
    prompt1 = next(k for k in range(prompt0, len(words)) if words[k]['w'].endswith('"'))
beats = []
for j, (w0, after, cap, focus, hero) in enumerate(B):
    a = starts[j]
    b = (starts[j + 1] - 1) if j + 1 < len(B) else len(words) - 1
    if prompt0 is not None and a <= prompt0 <= b:
        b = prompt0 - 1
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

# ---------- cue table: named word onsets the scenes and sounds hang on ----------
def W(token, after):
    return words[find(token, after)]['s']

cues = {}
for name, (tok, after) in {
    'fifty': ('50,000', 0), 'unfortunately': ('unfortunately', 0), 'charges': ('charges', 6),
    'twice1': ('twice', 7), 'lakh': ('1', 8), 'why': ('why', 9),
    'started': ('started', 12), 'production': ('production', 13), 'logs': ('logs', 14),
    'guess': ('guess', 14.5), 'forgot': ('forgot', 17),
    'add': ('add', 20), 'console': ('console', 20.5), 'redeploy': ('redeploy', 21.5),
    'entire': ('entire', 22), 'check': ('check', 23.5), 'that': ('that', 24),
    'well': ('Well', 24.3), 'using': ('using', 27.5), 'hyperprobe': ('HyperProbe', 28.5),
    'debug1': ('debug', 29.5), 'sdk': ('SDK', 33), 'vscode1': ('VS', 34.5),
    'rightclick': ('right-click', 36), 'line': ('line', 37), 'select': ('select', 38),
    'insert': ('Insert', 38.3), 'snapshot': ('snapshot', 39), 'vscode2': ('VS', 39.8),
    'reproduce': ('reproduce', 41), 'payment': ('payment', 42.8), 'look': ('look', 43.4),
    'same': ('Same', 44.3), 'orderid': ('ID', 44.7), 'different': ('different', 46.5),
    'idem': ('idempotency', 46.8), 'keys': ('keys', 47.5), 'basically': ('basically', 48.3),
    'went': ('went', 49.3), 'properly': ('properly', 49.8), 'timed': ('timed', 51.3),
    'retried': ('retried', 52.2), 'newkey': ('new', 53), 'charged2': ('charged', 55),
    'manually': ('manually', 58.8), 'because': ('Because', 59.5), 'connect': ('connect', 60.5),
    'mcp1': ('MCP', 61.5), 'server': ('server', 62), 'codex1': ('Codex', 62.5),
    'prompt': ('prompt', 63.8), 'fix': ('fix', 70), 'agent': ('agent', 71.5),
    'inspect': ('inspect', 72.4), 'runtime': ('runtime', 73), 'variables': ('variables', 73.5),
    'investigate': ('investigate', 74.5), 'without': ('without', 75.8), 'extra': ('extra', 76.8),
    'redeploying': ('redeploying', 77.5), 'solves': ('solves', 80), 'biggest': ('biggest', 80.8),
    'developer': ('developer', 82.5), 'ifyou': ('If', 84.8), 'try': ('try', 85.8),
    'comment': ('comment', 86.6), 'DEBUG': ('DEBUG', 87), 'link': ('link', 88),
}.items():
    cues[name] = W(tok, after)

prompt_words = [] if prompt0 is None else [
    {'word': words[k]['w'].strip('"'), 'start': words[k]['s'], 'end': words[k]['e']}
    for k in range(prompt0, prompt1 + 1)]

score = {'fps': FPS, 'frames': FRAMES, 'duration': DUR,
         'words': [{'word': w['w'], 'start': w['s'], 'end': w['e']} for w in words],
         'beats': beats, 'modes': modes, 'cues': cues, 'prompt': prompt_words}
(E / 'score.json').write_text(json.dumps(score, indent=1, ensure_ascii=False))
(E / 'score.js').write_text('window.SCORE=' + json.dumps(score, ensure_ascii=False) + ';\n')
(E / 'voice/words.json').write_text(json.dumps(score['words'], indent=1, ensure_ascii=False))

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
print(len(words), 'words', len(beats), 'beats')
for b in beats:
    print('%6.2f-%6.2f %-48s focus=%s cw=%s' % (b['start'], b['end'], b['cap'], b['focus'], b['capWords']))
print('cues', json.dumps(cues))
if prompt_words:
    print('prompt', prompt_words[0], prompt_words[-1])
