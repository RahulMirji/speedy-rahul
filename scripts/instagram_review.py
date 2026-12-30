#!/usr/bin/env python3
"""Read an Instagram-only Reel CSV. Do not modify the series or publication history."""
import argparse
import csv
from datetime import datetime
import json
import math
from pathlib import Path
from statistics import median
from urllib.parse import urlsplit


def number(row, key):
    raw = (row.get(key) or '').strip()
    if not raw:
        return None
    value = float(raw.replace(',', ''))
    if not math.isfinite(value) or value < 0 or (key == 'Skip rate (%)' and value > 100):
        raise ValueError(f'Invalid {key} for {row["Reel topic"]}')
    return value


def load_posts(path):
    posts = []
    seen = set()
    with path.open(encoding='utf-8-sig', newline='') as source:
        rows = csv.DictReader(source)
        required = {'Reel URL', 'Published (IST)', 'Reel topic', 'Accounts reached', 'Saves', 'Shares'}
        missing = required.difference(rows.fieldnames or [])
        if missing:
            raise ValueError('Missing CSV columns: ' + ', '.join(sorted(missing)))
        for row in rows:
            link = urlsplit(row['Reel URL'].strip())
            parts = link.path.strip('/').split('/')
            if (link.hostname not in ('www.instagram.com', 'instagram.com') or
                    len(parts) != 2 or parts[0] not in ('reel', 'reels') or not parts[1]):
                raise ValueError(f'Expected an Instagram Reel permalink on line {rows.line_num}')
            shortcode = parts[1]
            if shortcode in seen:
                raise ValueError(f'Duplicate Reel on line {rows.line_num}. Use one observation per Reel.')
            seen.add(shortcode)
            published = datetime.fromisoformat(row['Published (IST)'].strip())
            if published.tzinfo is not None:
                raise ValueError('Use local IST dates or timestamps without a timezone suffix.')
            values = {k: number(row, k) for k in ('Views', 'Accounts reached', 'Skip rate (%)', 'Average watch (s)')}
            reach = values['Accounts reached']
            for key in ('Saves', 'Shares', 'Follows'):
                count = number(row, key)
                values[key + ' per 1000 reached'] = 1000 * count / reach if reach and count is not None else None
            posts.append(dict(topic=row['Reel topic'], published=published,
                              url=f'https://www.instagram.com/reel/{shortcode}/',
                              pillar=(row.get('Pillar') or '').strip(), metrics=values))
    if not posts:
        raise ValueError('No published Reels in the supplied CSV.')
    return sorted(posts, key=lambda post: post['published'])


def summarize(posts):
    result = {}
    for key in posts[0]['metrics']:
        observed = [post['metrics'][key] for post in posts if post['metrics'][key] is not None]
        result[key] = dict(n=len(observed), median=round(median(observed), 2) if observed else None)
    return result


def review(path, next_ten=False):
    posts = load_posts(path)
    if next_ten and len(posts) < 10:
        return dict(ready=False, published=len(posts), needed=10-len(posts))
    if next_ten and len(posts)>10 and posts[9]['published']==posts[10]['published']:
        raise ValueError('Add distinct publication times for the two Reels at the ten-post boundary.')
    batch = posts[:10] if next_ten else posts
    groups = sorted({p['pillar'] for p in batch if p['pillar']})
    return dict(sample=len(batch), later_posts=len(posts)-len(batch),
                first_date=batch[0]['published'].date().isoformat(),
                last_date=batch[-1]['published'].date().isoformat(), last_url=batch[-1]['url'],
                metrics=summarize(batch),
                by_pillar={k:summarize([p for p in batch if p['pillar']==k]) for k in groups})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv', type=Path)
    parser.add_argument('--next-ten', action='store_true', help='Use the oldest ten rows of unreviewed posts')
    args = parser.parse_args()
    try:
        print(json.dumps(review(args.csv, args.next_ten), indent=2))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
