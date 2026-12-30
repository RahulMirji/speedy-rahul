#!/usr/bin/env python3
"""Private series ledger. Only verified, distinct new masters consume slots."""
import argparse
from contextvars import ContextVar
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
def _project():
    """SPEEDY_RAHUL_ROOT wins. A standalone checkout that holds shared/ or videos/ is its own project.
    The original layout keeps the skill in <project>/skills/. A bare portable copy uses the working folder."""
    if os.environ.get('SPEEDY_RAHUL_ROOT'):
        return Path(os.environ['SPEEDY_RAHUL_ROOT'])
    if (SKILL/'shared').is_dir() or (SKILL/'videos').is_dir():
        return SKILL
    if SKILL.parent.name == 'skills' and (SKILL.parents[1]/'videos').is_dir():
        return SKILL.parents[1]
    return Path.cwd()
PROJECT = _project().expanduser().resolve()
CONFIG = json.loads((SKILL / 'assets/rotation.json').read_text())
ORDER = CONFIG['order']
TARGET = {'vibe':4, 'dev':2, 'systems':2, 'ai':1, 'fundamentals':1}
if Counter(ORDER) != TARGET or set(CONFIG['ideas']) != set(TARGET):
    raise ValueError('Expected four vibe, two dev, two systems, one AI and one fundamentals slot.')
LEGACY_ORDER = ['dev', 'vibe', 'ai', 'dev', 'vibe', 'dev', 'systems', 'ai', 'dev', 'vibe']
INSTA_GRID_KEY = 'instagram_teaching_from_cycle'
YOUTUBE = json.loads((SKILL / 'kits/youtube-kit/assets/topics.json').read_text())
YOUTUBE_TARGET = {'models': 8, 'repos': 2}
if Counter(YOUTUBE['order']) != YOUTUBE_TARGET or set(YOUTUBE['ideas']) != set(YOUTUBE_TARGET):
    raise ValueError('Expected eight local and open-source AI slots and two trending repo slots.')
# Labels from the earlier 3/4/3 grid stay valid for recorded history, revisions and explicit extras.
YOUTUBE_LEGACY = ('systems', 'ai', 'industry')
# Each YouTube grid counts from its own boundary, so earlier releases keep their slots and labels.
YOUTUBE_GRID_KEY = 'youtube_grid_80_20_start'
PILLARS = tuple(dict.fromkeys((*TARGET, *YOUTUBE_TARGET, *YOUTUBE_LEGACY)))
STATE = HOME / 'series.json'

KITS = ('insta-kit', 'youtube-kit')
_current = ContextVar("speedy_rahul_kit", default=KITS[0])

@contextmanager
def series_for(kit):
    if kit not in KITS:
        raise ValueError(f'Unknown Speedy Rahul kit: {kit}')
    token = _current.set(kit)
    try:
        yield
    finally:
        _current.reset(token)

def state_path():
    return HOME / 'youtube' / 'series.json' if _current.get()=='youtube-kit' else STATE

def identity(value):
    raw = str(value).strip().casefold()
    number = re.match(r'^(\d+)(?:[. _-]|$)', raw)
    if number:
        return str(int(number.group(1)))
    slug = re.sub(r'[^\w]+', '-', raw).strip('-')
    if not slug:
        raise ValueError('Supply a stable episode ID')
    return slug

# Insta-Kit on-screen episode tags. Rahul, 23 Dec 2026: EP numbers belong only to the
# Let’s Design system design Reels from Tier 2 on. Every other Reel takes none.
# Release 99, Let’s design TikTok (Tier 2), is EP-01 and each new Let’s Design release adds one.
# Revisions keep their ID and therefore their tag.
EP_FIRST = 99
EP_TIER = 2
# Released with an EP number before the rule. Rahul kept it as it is: the Opus 5.6 tokenizer Reel is EP-03.
EP_KEPT = {'101': 'Opus 5.6'}

def _ep_design(design):
    """A Let’s Design product key from Tier 2 on."""
    if not design:
        return False
    from products import catalog
    key = str(design).split(':')[0]
    return any(r['key'] == key and int(r['tier']) >= EP_TIER for r in catalog())

def episode_numbers(history):
    """Map each release ID that carries an EP tag to its number, in release order."""
    ids = set()
    for e in history:
        rid = str(e.get('id', ''))
        if not rid.isdigit() or int(rid) < EP_FIRST:
            continue
        kept = EP_KEPT.get(rid)
        if _ep_design(e.get('design')) or (kept and e.get('title', '').startswith(kept)):
            ids.add(rid)
    return {rid: n for n, rid in enumerate(sorted(ids, key=int), 1)}

def episode_tag(release_id, history, design=None):
    """The EP tag for this release, or None. A new Let’s Design release takes the next number."""
    rid = identity(release_id)
    numbers = episode_numbers(history)
    if rid in numbers:
        return f'EP-{numbers[rid]:02d}'
    if rid.isdigit() and int(rid) >= EP_FIRST and _ep_design(design):
        return f'EP-{max(numbers.values(), default=0) + 1:02d}'
    return None

def next_episode_tag(history):
    """The tag the next Let’s Design Reel will carry."""
    return f'EP-{max(episode_numbers(history).values(), default=0) + 1:02d}'

def tag_problem(meta, key, history):
    """Check plan.json’s series.tag against the EP rule. Return a message, or None when it is right."""
    if not key:
        return None
    want = episode_tag(key, history, meta.get('design'))
    have = (meta.get('tag') or '').strip()
    if want and not have.startswith(want + ' '):
        return f'Set series.tag to "{want} <product name>". Only Let’s Design Reels take an EP number, and this one is {want}.'
    if not want and re.match(r'EP-\d', have):
        return ('Only Let’s Design Reels from Tier 2 take an EP number (Rahul, 23 Dec 2026). '
                'Set series.tag to null and leave the top-left corner empty.')
    return None
def primary(pillar, kit):
    """Accept old production briefs without relabelling recorded episodes."""
    if kit == 'youtube-kit':
        pillar = {'dev': 'systems', 'vibe': 'ai'}.get(pillar, pillar)
        # Legacy labels have no slot in the current grid, so new releases with them record as extras.
        allowed = (*YOUTUBE_TARGET, *YOUTUBE_LEGACY)
    else:
        allowed = TARGET
    if pillar not in allowed:
        raise ValueError(f"Choose a {kit} pillar from {', '.join(allowed)}")
    return pillar


def snapshot(db):
    history = db['history']
    wide = _current.get() == 'youtube-kit'
    config, target = (YOUTUBE, YOUTUBE_TARGET) if wide else (CONFIG, TARGET)
    start = 0
    if wide:
        # Keep earlier entries, including their original slot and category, intact.
        # Reads are side-effect free. The next normal edit persists this boundary.
        start = db.setdefault(YOUTUBE_GRID_KEY, len(history))
        if not isinstance(start, int) or not 0 <= start <= len(history):
            raise ValueError('Invalid YouTube history boundary')
        if db.get('pitch_pillar'):
            db['pitch_pillar'] = primary(db['pitch_pillar'], 'youtube-kit')
    done = [e for e in history[start:] if e.get('counted')]
    # Each explicit choice takes the earliest still-free slot of its own kind.
    free = config['order'].copy()
    teaching_cycle = False
    if not wide:
        # Finish a partially filled cycle under its original rules. The first ordinary
        # edit persists the boundary. Release IDs, extras and revisions never advance it.
        cycle = 1 + len(done) // 10
        boundary = cycle + 1 if len(done) % 10 else cycle
        first = db.setdefault(INSTA_GRID_KEY, boundary)
        if type(first) is not int or not 1 <= first <= boundary:
            raise ValueError('Invalid Instagram rotation boundary')
        teaching_cycle = cycle >= first
        if not teaching_cycle:
            free = LEGACY_ORDER.copy()
            target = Counter(free)
    for e in done[len(done)//10*10:]:
        free.remove(e['pillar'])
    # An editorial choice can bring an open slot forward. Only a released master
    # consumes it, and the next snapshot rebuilds the usual rotation from history.
    if _current.get() == 'youtube-kit' and db.get('pitch') and db.get('pitch_pillar') in free:
        free.insert(0, free.pop(free.index(db['pitch_pillar'])))
    last = history[-1] if history else None
    pillar = free[0]
    used = {e['title'].casefold() for e in history}
    used.update(e.get('pitch','').casefold() for e in history)
    ideas = config['ideas']
    idea = db.get('pitch') or next((v for v in ideas[pillar] if v.casefold() not in used), None)
    if teaching_cycle and pillar == 'systems' and not db.get('pitch'):
        # Read the existing product queue. Only products.py assigns the design key and EP tag.
        from products import progress
        product = progress(db)['next']
        if product:
            idea = f"Let’s Design {product['name']} · {product['lead']}"
    seq = max([int(e['id']) for e in history if e['id'].isdigit()] or [0])+1
    if wide:
        db['grid_completed'] = len(done)
    db.update(last=last, cycle=1+len(done)//10, completed=sum(bool(e.get('counted')) for e in history),
              remaining={k:free.count(k) for k in target}, order=free,
              next={'episode':seq, 'slot':1+len(done)%10, 'pillar':pillar,
                    'idea':idea, 'status':'candidate' if idea else 'research a fresh topic'})
    if not wide:
        # The rotation’s next Reel takes no EP number. products.py gives the next Let’s Design tag.
        db['next']['tag'] = None
        if last:
            db['last'] = dict(last, tag=episode_tag(last['id'], history, last.get('design')))
    return db

@contextmanager
def locked():
    state=state_path()
    state.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with (state.parent/'series.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        yield state

@contextmanager
def edit():
    with locked() as state:
        db = read()
        previous = json.dumps(db, sort_keys=True)
        yield db
        snapshot(db)
        if previous == json.dumps(db, sort_keys=True) and state.exists():
            return
        with tempfile.NamedTemporaryFile('w',dir=state.parent,delete=False,encoding='utf-8') as tmp:
            json.dump(db,tmp,indent=2,ensure_ascii=False)
            tmp.write('\n')
            tmp.flush()
            os.fsync(tmp.fileno())
        os.replace(tmp.name,state)

def read():
    state=state_path()
    db = json.loads(state.read_text()) if state.exists() else {'version':1,'history':[]}
    if db.get('version') != 1:
        raise ValueError('Unknown series ledger version. Preserve it and migrate first.')
    return snapshot(db)

def view(db):
    return {k:db[k] for k in ('last','cycle','completed','grid_completed','remaining','order','next') if k in db}

def pitch(title, pillar=None):
    if not title.strip():
        raise ValueError('Supply a candidate to research')
    if pillar is not None and _current.get() != 'youtube-kit':
        raise ValueError('An early category choice applies only to YouTube pitches')
    with edit() as db:
        if pillar is not None and pillar not in db['order']:
            raise ValueError('This category has no open slot in the current cycle')
        if pillar is None:
            db.pop('pitch_pillar', None)
        else:
            db['pitch_pillar'] = pillar
        db['pitch'] = title.strip()
    return view(db)

def record(key, title, pillar, filename, sha, baseline=False, *, design=None):
    """Track only one entry per episode, even for renamed or revised exports."""
    key = identity(key)
    title = title.strip()
    if not title:
        raise ValueError('A completed episode needs a title')
    if design is not None:
        from products import validate_key
        validate_key(design, pillar)
        if baseline:
            raise ValueError('Previous releases cannot seed the product series')
    with edit() as db:
        for e in db['history']:
            if e['id'] == key and e.get('design') != design:
                raise ValueError('This episode ID already belongs to a different story. Preserve series.design on revisions.')
            if design is not None:
                if e['id'] != key and e.get('design') == design:
                    raise ValueError(f"Use the original series.id {e['id']} for this product revision")
                if sha in e['versions'] and e.get('design') != design:
                    raise ValueError('This master already belongs to a different story')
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
        if not baseline and pillar != 'extra':
            pillar = primary(pillar, _current.get())
        counted = not baseline and pillar in db['order']
        entry = dict(id=key,title=title,pillar=pillar,file=filename,versions=[sha],
                     created=datetime.now(timezone.utc).isoformat(timespec='seconds'),counted=counted)
        if design is not None:
            entry['design'] = design
        if counted:
            entry.update(cycle=db['cycle'],slot=db['next']['slot'])
            if pillar == db['next']['pillar'] and design is None:
                entry['pitch'] = db['next']['idea'] or ''
                db.pop('pitch',None)
                db.pop('pitch_pillar',None)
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
                    category, dest.name, checksum.hex(), design=meta.get('design'))
    return result

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command',choices=['status','history','pitch'],nargs='?',default='status')
    parser.add_argument('idea',nargs='?')
    parser.add_argument('--kit',choices=KITS,default=KITS[0])
    parser.add_argument('--pillar',choices=tuple(YOUTUBE_TARGET),help='Bring an open YouTube category forward for this pitch')
    args=parser.parse_args()
    if args.command=='pitch' and not args.idea:
        parser.error('Supply one short candidate title')
    if args.pillar and (args.command!='pitch' or args.kit!='youtube-kit'):
        parser.error('--pillar applies to pitch --kit youtube-kit')
    with series_for(args.kit):
        try:
            data = pitch(args.idea,args.pillar) if args.command=='pitch' else read()
        except ValueError as exc:
            parser.error(str(exc))
    if args.command=='status':
        data = view(data)
    print(json.dumps(data,indent=2,ensure_ascii=False))
