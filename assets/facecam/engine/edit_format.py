"""Write edit.json so a person can read it: one shot, beat or cue per line."""
import json

ROWS = ('modes', 'beats')          # lists written one item per line
MAPS = ('cues',)                   # objects written one key per line


def _one(v):
    return json.dumps(v, ensure_ascii=False)


def dump(edit):
    out = ['{']
    keys = list(edit)
    for n, k in enumerate(keys):
        v = edit[k]
        end = ',' if n + 1 < len(keys) else ''
        if k in ROWS and isinstance(v, list) and v:
            out.append(' %s: [' % _one(k))
            out += ['  %s%s' % (_one(x), ',' if i + 1 < len(v) else '') for i, x in enumerate(v)]
            out.append(' ]' + end)
        elif k in MAPS and isinstance(v, dict) and v:
            out.append(' %s: {' % _one(k))
            items = list(v.items())
            out += ['  %s: %s%s' % (_one(a), _one(b), ',' if i + 1 < len(items) else '') for i, (a, b) in enumerate(items)]
            out.append(' }' + end)
        else:
            out.append(' %s: %s%s' % (_one(k), _one(v), end))
    out.append('}')
    text = '\n'.join(out) + '\n'
    assert json.loads(text) == edit
    return text
