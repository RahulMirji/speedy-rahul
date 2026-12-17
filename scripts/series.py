#!/usr/bin/env python3
"""Private series ledger. Only verified, distinct new masters consume slots."""
import argparse
from collections import Counter
from contextlib import contextmanager
from datetime import datetime, timezone
import fcntl
import json
import os
from pathlib import Path
import re
import tempfile

SKILL = Path(__file__).resolve().parents[1]
HOME = Path(os.environ.get('SPEEDY_RAHUL_HOME', SKILL / 'private')).expanduser().resolve()
PROJECT = Path(os.environ.get('SPEEDY_RAHUL_ROOT',
    SKILL.parents[1] if SKILL.parent.name == 'skills' and (SKILL.parents[1]/'videos').is_dir()
    else Path.cwd())).expanduser().resolve()
CONFIG = json.loads((SKILL / 'assets/rotation.json').read_text())
ORDER = CONFIG['order']
TARGET = {'dev':4, 'vibe':3, 'ai':2, 'systems':1}
if Counter(ORDER) != TARGET:
    raise ValueError('Expected four dev, three vibe, two AI and one systems slot.')
STATE = HOME / 'series.json'

def identity(value):
    raw = str(value).strip().casefold()
    number = re.match(r'^(\d+)(?:[. _-]|$)', raw)
    if number:
        return str(int(number.group(1)))
    slug = re.sub(r'[^\w]+', '-', raw).strip('-')
    if not slug:
        raise ValueError('Supply a stable episode ID')
    return slug

def snapshot(db):
    history = db['history']
    done = [e for e in history if e.get('counted')]
    # Each explicit choice takes the earliest still-free slot of its own kind.
    free = ORDER.copy()
    for e in done[len(done)//10*10:]:
        free.remove(e['pillar'])
    last = history[-1] if history else None
    pillar = free[0]
    used = {e['title'].casefold() for e in history}
    used.update(e.get('pitch','').casefold() for e in history)
    idea = db.get('pitch') or next((v for v in CONFIG['ideas'][pillar] if v.casefold() not in used), None)
    seq = max([int(e['id']) for e in history if e['id'].isdigit()] or [0])+1
    db.update(last=last, cycle=1+len(done)//10, completed=len(done),
              remaining={k:free.count(k) for k in TARGET}, order=free,
              next={'episode':seq, 'slot':1+len(done)%10, 'pillar':pillar,
                    'idea':idea, 'status':'candidate' if idea else 'research a fresh topic'})
    return db

@contextmanager
def edit():
    HOME.mkdir(mode=0o700, parents=True, exist_ok=True)
    with (HOME/'series.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        db = read()
        previous = json.dumps(db, sort_keys=True)
        yield db
        snapshot(db)
        if previous == json.dumps(db, sort_keys=True) and STATE.exists():
            return
        with tempfile.NamedTemporaryFile('w',dir=HOME,delete=False,encoding='utf-8') as tmp:
            json.dump(db,tmp,indent=2,ensure_ascii=False)
            tmp.write('\n')
            tmp.flush()
            os.fsync(tmp.fileno())
        os.replace(tmp.name,STATE)

def read():
    db = json.loads(STATE.read_text()) if STATE.exists() else {'version':1,'history':[]}
    if db.get('version') != 1:
        raise ValueError('Unknown series ledger version. Preserve it and migrate first.')
    return snapshot(db)

def view(db):
    return {k:db[k] for k in ('last','cycle','completed','remaining','order','next')}

def pitch(title):
    if not title.strip():
        raise ValueError('Supply a candidate to research')
    with edit() as db:
        db['pitch'] = title.strip()
    return view(db)

def record(key, title, pillar, filename, sha, baseline=False):
    """Track only one entry per episode, even for renamed or revised exports."""
    key = identity(key)
    title = title.strip()
    if not title:
        raise ValueError('A completed episode needs a title')
    with edit() as db:
        for e in db['history']:
            if sha in e['versions']:
                return 'identical master already recorded'
        for e in db['history']:
            if e['id'] == key:
                e['versions'].append(sha)
                e['file'] = filename
                e['revised'] = datetime.now(timezone.utc).isoformat(timespec='seconds')
                return 'revision saved, quota unchanged'
        if baseline and db['history']:
            raise ValueError('Can only seed a new ledger')
        if pillar not in TARGET and not baseline and pillar != 'extra':
            raise ValueError('Set the primary pillar to dev, vibe, ai, systems or extra')
        counted = not baseline and pillar in db['order']
        entry = dict(id=key,title=title,pillar=pillar,file=filename,versions=[sha],
                     created=datetime.now(timezone.utc).isoformat(timespec='seconds'),counted=counted)
        if counted:
            entry.update(cycle=db['cycle'],slot=db['next']['slot'])
            if pillar == db['next']['pillar']:
                entry['pitch'] = db['next']['idea'] or ''
                db.pop('pitch',None)
        else:
            entry['reason'] = 'before rotation' if baseline else 'extra release outside quota'
        db['history'].append(entry)
        return 'slot complete' if counted else entry['reason']

def register(source, dest, checksum, *, pillar=None, episode=None, title=None):
    source = Path(source).resolve()
    plan = source.parent / 'plan.json'
    data = json.loads(plan.read_text()) if plan.is_file() else {}
    if data.get('rehearsal') or data.get('preview'):
        return 'rehearsal skipped'
    meta = data.get('series',{})
    stem = source.parent.name if source.stem.lower()=='final' else source.stem
    if source.stem.lower()=='final' and not episode and not meta.get('id'):
        try:
            stem = source.parent.relative_to(PROJECT/'videos').parts[0]
        except (ValueError, IndexError):
            pass
    key = episode or meta.get('id') or stem
    category = pillar or meta.get('pillar')
    if not category:
        # No guessing on a custom film. Older recuts can inherit an existing ID.
        category = next((item['pillar'] for item in read()['history'] if item['id']==identity(key)),None)
    if not category:
        raise ValueError('Library copy saved. Rerun archive_video.py with --pillar and --episode-id to complete tracking.')
    result = record(key, title or meta.get('title') or data.get('app') or stem,
                    category, dest.name, checksum.hex())
    return result

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command',choices=['status','history','pitch'],nargs='?',default='status')
    parser.add_argument('idea',nargs='?')
    args=parser.parse_args()
    if args.command=='pitch' and not args.idea:
        parser.error('Supply one short candidate title')
    data = pitch(args.idea) if args.command=='pitch' else read()
    if args.command=='status':
        data = view(data)
    print(json.dumps(data,indent=2,ensure_ascii=False))
