"""Inventory, register and pin reusable 3D components for both kits. Never execute candidates."""
import argparse
import json
from pathlib import Path
import re

from shared_assets import Library, PROJECT, digest, read, write_json

BUNDLE = Path(__file__).resolve().parents[1] / 'assets/components'
ID = re.compile(r'[a-z][a-z0-9-]{1,60}')
CHECKS = ('silhouette', 'fit', 'light', 'motion', 'delivery')


def words(text):
    return re.findall(r'[a-z0-9]+', text.casefold().replace('so-dimm', 'sodimm'))


def validate(card):
    if not isinstance(card, dict):
        raise ValueError('Supply one component card object')
    name = card.get('id')
    if not isinstance(name, str) or not ID.fullmatch(name):
        raise ValueError('Use a lowercase component ID such as rack-1u-v1')
    for k in ('fit', 'api', 'license', 'limits'):
        if not isinstance(card.get(k), str) or not card[k].strip():
            raise ValueError(f'{name} needs {k}')
    for k in ('aliases', 'sources', 'requires'):
        if not isinstance(card.get(k), list) or not all(isinstance(x, str) and x.strip() for x in card[k]):
            raise ValueError(f'{name} needs a list of {k}')
    if not card['aliases'] or not card['sources'] or not all(s.startswith('https://') for s in card['sources']):
        raise ValueError('Supply search names and HTTPS research sources')
    if not all(ID.fullmatch(dep) and dep != name for dep in card['requires']):
        raise ValueError('Invalid dependency ID')
    if card.get('type') == 'part':
        t = card.get('contact')
        if type(t) not in (float, int) or not 0 < t < 1:
            raise ValueError('Mark contact as a fraction strictly between 0 and 1')
    if card['license'].casefold().startswith(('unknown','unverified')):
        raise ValueError('Check rights before registration')
    if card.get('type') not in ('part', 'helper', 'adapter'):
        raise ValueError('Choose part, helper or adapter')
    if not isinstance(card.get('review'), dict) or any(card['review'].get(k) is not True for k in CHECKS):
        raise ValueError('Review silhouette, fit, light, motion and delivery before registration')


def bundled():
    return read(BUNDLE / 'index.json', [])


def register(lib, card, source):
    validate(card)
    name = card['id']
    if source.suffix not in ('.js', '.mjs') or not source.is_file() or not source.stat().st_size:
        raise ValueError('Supply reviewed, self-contained local JS or ESM source')
    index = lib.data.setdefault('components', {})
    for dep in card['requires']:
        if dep not in index:
            raise ValueError('Register the dependency first: '+dep)
    if name in index:
        old = index[name]
        if old['card'] != card or digest(source) != old['sha256']:
            raise ValueError('Immutable component. Use a new versioned ID: '+name)
        check(lib, name)
        return
    key = lib.obtain('components/'+name+'.js', source, license_note=card['license'])
    index[name] = dict(card=card, key=key, sha256=lib.rows[key]['sha256'])
    lib.dirty = True


def check(lib, name):
    row = lib.data['components'][name]
    lib.checked(row['key'])
    if lib.rows[row['key']]['sha256'] != row['sha256']:
        raise ValueError('Changed component pin: '+name)
    return row


def sync(lib):
    for card in bundled():
        register(lib, card, BUNDLE/(card['id']+'.js'))


def dependencies(index, names):
    result = []
    def visit(name, stack):
        if name in stack or name not in index:
            raise ValueError('Missing or cyclic component: '+name)
        if name in result:
            return
        for dep in index[name]['card']['requires']:
            visit(dep, stack+[name])
        result.append(name)
    for name in names:
        visit(name, [])
    return result


def pin(lib, project, names):
    # Preflight the complete dependency tree before linking any part.
    ordered = dependencies(lib.data.get('components', {}), names)
    rows = [(name, check(lib, name)) for name in ordered]
    for name, row in rows:
        lib.link(project, 'components/'+name+'.js', row['key'])
    return ordered


def search(lib, term):
    q = words(term)
    if not q:
        raise ValueError('Supply an asset name')
    hits = []
    for name, item in lib.data.get('components', {}).items():
        card = item['card']
        labels = [words(x) for x in [name, *card['aliases']]]
        candidates = set(sum(labels, []))
        rank = 3 if q in labels else 2 if set(q) <= candidates else 1 if set(q) & candidates else 0
        if rank:
            check(lib, name)
            hits.append((rank, name, card['fit']))
    hits.sort(key=lambda h: (-h[0], h[1]))
    linked = {r['key'] for r in lib.data.get('components', {}).values()}
    raw = sorted(k for k in set(lib.rows) | set(lib.alias)
                 if set(q) <= set(words(k)) and lib.alias.get(k,k) not in linked)
    for kind in ('components','3d-models'):
        location = lib.store/kind
        if location.is_dir():
            raw.extend(str(f.relative_to(lib.base)) for f in sorted(location.iterdir())
                       if f.is_file() and set(q) <= set(words(f.name))
                       and kind+'/'+f.name not in lib.rows)
    loose = lib.base/'components'
    if loose.is_dir():
        raw.extend('shared/'+str(f.relative_to(lib.base)) for f in sorted(loose.rglob('*'))
                   if f.is_file() and set(q) <= set(words(f.name)))
    # Candidates always require a host and action check, including exact aliases.
    status = 'candidate' if any(r>1 for r,_,_ in hits) else ('inspect' if raw else 'research')
    return dict(need=term, status=status,
                components=[dict(id=name,fit=fit,related=r==1) for r,name,fit in hits[:4]],
                inspect=raw[:4])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=PROJECT)
    sub = parser.add_subparsers(dest='op', required=True)
    sub.add_parser('sync')
    plan = sub.add_parser('plan')
    plan.add_argument('needs', nargs='+')
    plan.add_argument('--project', type=Path)
    sub.add_parser('show').add_argument('id')
    use = sub.add_parser('use')
    use.add_argument('ids', nargs='+')
    use.add_argument('--project', type=Path, required=True)
    add = sub.add_parser('add')
    add.add_argument('source', type=Path)
    add.add_argument('--card', type=Path, required=True)
    args = parser.parse_args()
    with Library(args.root).locked() as lib:
        sync(lib)
        if args.op == 'sync':
            print(len(lib.data['components']), 'registered components')
        elif args.op == 'plan':
            needs = [search(lib, term) for term in dict.fromkeys(args.needs)]
            if args.project:
                project = args.project.resolve()
                if project == lib.root or any(p in (project,*project.parents) for p in (lib.base,lib.root/'exports')):
                    raise ValueError('Choose an editable project')
                project.mkdir(parents=True, exist_ok=True)
                write_json(project/'component-search.json', needs)
            for row in needs:
                print(json.dumps(row, ensure_ascii=False))
        elif args.op == 'show':
            print(json.dumps(check(lib, args.id), indent=2, ensure_ascii=False))
        elif args.op == 'use':
            print('Pinned', *pin(lib, args.project, args.ids))
        elif args.op == 'add':
            card = json.loads(args.card.read_text())
            register(lib, card, args.source)
            print('Saved', card['id'])


if __name__ == '__main__':
    try:
        main()
    except (KeyError, ValueError, OSError) as e:
        raise SystemExit(str(e)) from e
