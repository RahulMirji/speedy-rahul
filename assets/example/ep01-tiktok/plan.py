"""Build plan.json from takes.txt (style + caption splits) and direction.txt (one action per line)."""
from pathlib import Path
import json
styles = {'r': ('reveal', 'excited'), 'e': ('explain', 'confident'), 'q': ('question', 'curious'),
          'd': ('disbelief', 'surprised'), 's': ('smile', 'enthusiastic'), 'p': ('playful', 'confident'),
          'a': ('aside', 'skeptical'), 't': ('quiet', 'determined')}
# Spoken respellings keep the caption intact. capWords maps each caption word to its first spoken word.
SPOKEN = {'Douyin,': 'Doh yin,', 'SIGCOMM': 'Sig comm', '2022,': 'twenty twenty-two,', '2022': 'twenty twenty-two'}
WEAK = set('a i the to in at by how from into and its under through that before it this we they are you an '
           'while as can our each let so do with of on have which is me my your or over for if get lets when up '
           'be using was them did us had could still just there even who then out too every only same what '
           'one more those it’s that’s i’d won’t you’ll'.split())
FOCUS = {(0, 0): 1, (13, 0): 0, (1, 0): 1, (12, 0): 1, (25, 0): 0, (24, 1): 1, (6, 0): 3, (8, 1): 1}
HEROES = {0, 1, 2, 6, 8, 12, 15, 17, 22, 25}
lines = Path('takes.txt').read_text().splitlines()
moves = Path('direction.txt').read_text().splitlines()
assert len(lines) == len(moves) == 27, (len(lines), len(moves))
chapters = []
for i, (row, move) in enumerate(zip(lines, moves)):
    sty, parts = row.split(' ', 1)
    shape, emotion = styles[sty]
    beats = []
    for j, words in enumerate(parts.split('|')):
        bid = 'follow' if (i, j) == (13, 0) else f'b{i}_{j}'
        say = words
        for a, b in SPOKEN.items():
            say = say.replace(a, b)
        disp, spoken = words.split(), say.split()
        k = FOCUS.get((i, j), next((m for m in reversed(range(len(disp)))
                                    if disp[m].strip('.,?!…').lower() not in WEAK), len(disp) - 1))
        beat = dict(id=bid, say=say, cap=words, focus=disp[k], action=move, hero=i in HEROES)
        if len(disp) != len(spoken):
            # Walk both lists: a respelled caption word owns one or more spoken words.
            idx, n = [], 0
            for w in disp:
                idx.append(n)
                n += len(SPOKEN[w].split()) if w in SPOKEN else 1
            assert n == len(spoken), (words, say)
            beat['capWords'] = idx
            beat['hit'] = idx[k]
        else:
            beat['hit'] = k
        if bid == 'follow':
            beat.update(follow=True, creatorCenterY=960)
        beats.append(beat)
    text = ' '.join(b['say'] for b in beats)
    perf = dict(emotion=emotion,
                stress=' '.join(b['focus'].strip('.,?!…') for b in beats)[:70],
                gap=0 if i == 26 else .12 if sty in 'qdr' else .05,
                pause='hold' if sty in 'qdt' else 'flow', shape=shape)
    chapters.append(dict(label=f'{i+1:02d} ' + text[:30], performance=perf, beats=beats))
title = 'Let’s design TikTok · The next swipe before the video loads'
plan = dict(app=title, kit='insta-kit',
            series=dict(id='99', pillar='systems', design='tiktok:A', title=title, tag='EP-01 TikTok'), tail=0, chapters=chapters)
Path('plan.json').write_text(json.dumps(plan, ensure_ascii=False, indent=2) + '\n')
print(sum(len(b['say'].split()) for c in chapters for b in c['beats']), 'spoken words,',
      sum(len(c['beats']) for c in chapters), 'beats')
