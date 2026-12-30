"""Product system design queue. Derive progress from the current kit's verified masters."""
import argparse
import csv
from collections import Counter
from datetime import date
from html import escape
import json
from pathlib import Path
import re
import subprocess
import tempfile

ASSETS = Path(__file__).resolve().parents[1] / 'assets'


def catalog():
    with (ASSETS / 'products.tsv').open(encoding='utf-8', newline='') as stream:
        rows = list(csv.DictReader(stream, delimiter='\t'))
    if len({r['key'] for r in rows}) != len(rows):
        raise ValueError('Duplicate product key')
    return rows


def validate_key(design, pillar):
    if pillar != 'systems':
        raise ValueError('Product system design needs series.pillar = systems')
    if not isinstance(design, str) or design not in {r['key'] + ':' + a for r in catalog() for a in 'AB'}:
        raise ValueError('Use the product key and angle from products.tsv, e.g. instagram:A')


def check_sources(folder, plan):
    """Require evidence notes. Only editorial review can verify that sources support claims."""
    meta = plan.get('series', {})
    if 'design' not in meta or plan.get('rehearsal') or plan.get('preview'):
        return
    validate_key(meta['design'], meta.get('pillar'))
    notes = folder / 'sources.md'
    content = notes.read_text(encoding='utf-8') if notes.is_file() else ''
    stamp = re.search(r'(?im)^Searched\s+(\d{4}-\d{2}-\d{2})\b', content)
    links = {u.split('#')[0].rstrip('/') for u in re.findall(r'https?://[^\s<>)|]+', content)}
    if not stamp or date.fromisoformat(stamp[1]) > date.today() or len(links) < 2:
        raise ValueError('Research required. Record Searched YYYY-MM-DD and two supporting source URLs in sources.md')


def check_master(path):
    result = subprocess.run(['ffprobe', '-v', 'error', '-show_entries',
                             'stream=codec_type:format=duration', '-of', 'json', str(path)],
                            capture_output=True, text=True)
    data = json.loads(result.stdout) if result.returncode == 0 else {}
    streams = {s['codec_type'] for s in data.get('streams', [])}
    if not {'video', 'audio'} <= streams or not float(data.get('format', {}).get('duration', 0)) > 0:
        raise ValueError('A finished master requires video and audio. Check the mix before exporting.')
    # An empty soundtrack can still be a valid AAC stream. Stop after the first audible frame.
    sound = subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-i', str(path), '-map', '0:a:0',
                            '-af', 'silenceremove=start_periods=1:start_duration=0.05:start_threshold=-60dB',
                            '-frames:a', '1', '-f', 's16le', 'pipe:1'], capture_output=True)
    if sound.returncode or not sound.stdout:
        raise ValueError('The master has no audible content. Check the final narration and mix.')


def progress(db):
    completed = {e['design'] for e in db['history'] if e.get('design')}
    rows = []
    for index, product in enumerate(catalog(), 1):
        done = [angle for angle in 'AB' if product['key'] + ':' + angle in completed]
        rows.append(dict(product, rank=index, done=done))
    # Cover every product once before proposing a second angle on any product.
    upcoming = None
    for row in sorted(rows, key=lambda item: len(item['done'])):
        if len(row['done']) < 2:
            angle = 'B' if 'A' in row['done'] else 'A'
            upcoming = dict(episode=len(completed)+1, tier=int(row['tier']), name=row['name'],
                            design=row['key']+':'+angle, lead=row[angle])
            import series
            if upcoming['tier'] >= series.EP_TIER:
                # The on-screen tag for plan.json → series.tag. Only Let’s Design Reels carry one.
                upcoming['tag'] = f"{series.next_episode_tag(db['history'])} {row['name']}"
            break
    counts = Counter(r['tier'] for r in rows if r['done'])
    return dict(products=sum(counts.values()), videos=len(completed),
                tiers={t:counts[t] for t in dict.fromkeys(r['tier'] for r in rows)},
                next=upcoming, rows=rows)


def dashboard():
    """Refresh a private, portable view. Never embed filenames, checksums or general history."""
    import series
    path = series.state_path().with_name('product-design.html')
    # Serialize refreshes with archive operations so an older snapshot cannot win.
    with series.locked():
        state = progress(series.read())
        todo = state['next']
        if todo:
            label = f"Next · Episode {todo['episode']:02} · {escape(todo['name'])}"
            lead = escape(todo['lead'])
        else:
            label, lead = 'Complete', 'All the scheduled stories have a master.'
        template = (ASSETS / 'products.html').read_text(encoding='utf-8')
        grid = []
        for tier, count in state['tiers'].items():
            grid.append(f'<section data-tier="{tier}"><h2>Tier {tier} <span class="label">{count}/20 covered</span></h2>')
            for r in state['rows']:
                if r['tier'] != tier:
                    continue
                done = r['done']
                badge = f"Covered · {len(done)}/2" if done else ''
                if todo and todo['name'] == r['name']:
                    badge = 'Next' if not done else 'Next · 1/2'
                grid.append(f'<details data-covered="{int(bool(done))}" data-category="{escape(r["category"])}">'
                            f'<summary><span class="num">{r["rank"]:03}</span>{escape(r["name"])}'
                            f'<small>{badge}</small></summary>')
                for a in 'AB':
                    complete = ' <strong>Completed</strong>' if a in done else ''
                    grid.append(f'<p><span>{escape(r[a])}{complete}</span></p>')
                grid.append('</details>')
            grid.append('</section>')
        content = (template.replace('@@LABEL@@', label).replace('@@LEAD@@', lead)
                   .replace('@@KIT@@', 'Insta-Kit' if path.parent == series.HOME else 'YouTube-Kit')
                   .replace('@@COUNT@@', f"{state['products']}/160 products covered · {state['videos']}/320 videos generated")
                   .replace('@@GRID@@', '\n'.join(grid)))
        with tempfile.NamedTemporaryFile('w', encoding='utf-8', dir=path.parent, delete=False) as output:
            output.write(content)
        Path(output.name).replace(path)
    return path


if __name__ == '__main__':
    import series
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--kit', choices=series.KITS, default=series.KITS[0])
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--tier', type=int, choices=range(1, 9))
    group.add_argument('--all', action='store_true')
    parser.add_argument('--html', action='store_true', help='Refresh the private product index')
    args = parser.parse_args()
    with series.series_for(args.kit):
        data = progress(series.read())
        if args.tier:
            data['rows'] = [r for r in data['rows'] if int(r['tier']) == args.tier]
        elif not args.all:
            del data['rows']
        if args.html:
            data['index'] = str(dashboard())
        print(json.dumps(data, ensure_ascii=False, indent=2))
