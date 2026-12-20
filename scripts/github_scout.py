"""Read public GitHub signals for YouTube topic research. Never clone or execute projects."""
import argparse
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
import re
import sys
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from series import HOME
from shared_assets import write_json

REPO = re.compile(r'[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9_.-]+')
API = 'https://api.github.com/'


def project_name(value):
    if not REPO.fullmatch(value) or value.split('/')[1] in ('.', '..'):
        raise ValueError('Expected owner/repository')
    return value


def fetch(url):
    request = Request(url, headers={'User-Agent': 'YouTube-Kit-topic-research/1.0'})
    with urlopen(request, timeout=15) as response:
        raw = response.read(5_000_001)
    if len(raw) > 5_000_000:
        raise ValueError('Result too large. Check the source directly.')
    return raw.decode('utf-8')


class Trending(HTMLParser):
    """Use repository heading links and the explicitly labelled period gain."""
    def __init__(self):
        super().__init__()
        self.rows = []
        self.text = None
        self.heading = False

    def handle_starttag(self, tag, attrs):
        if tag == 'article':
            self.text, self.name, self.heading = [], None, False
        elif self.text is not None:
            if tag == 'h2':
                self.heading = True
            if self.heading and tag == 'a':
                href = (dict(attrs).get('href') or '').strip('/')
                if REPO.fullmatch(href):
                    self.name = project_name(href)

    def handle_data(self, value):
        if self.text is not None:
            self.text.append(value)

    def handle_endtag(self, tag):
        if tag == 'h2':
            self.heading = False
        if tag == 'article' and self.text is not None:
            if self.name:
                found = re.search(r'([\d,]+)\s+stars?\s+(today|this week)\b', ' '.join(self.text))
                self.rows.append({'repo': self.name, 'url': 'https://github.com/' + self.name,
                                  'displayed_gain': found.group() if found else None})
            self.text = None


def metadata(item):
    name = project_name(item['full_name'])
    return dict(repo=name, url='https://github.com/' + name, total_stars=item['stargazers_count'],
                license_hint=(item.get('license') or {}).get('spdx_id'),
                created=item.get('created_at'), pushed=item.get('pushed_at'),
                archived=item.get('archived'), fork=item.get('fork'))


def scan(product='', task='', repos=(), limit=8, trending=True, get=fetch):
    now = datetime.now(timezone.utc).isoformat(timespec='seconds')
    report = {'checked_utc': now, 'sources': [], 'errors': []}

    def collect(kind, url, parse):
        try:
            rows = parse(get(url))
            report['sources'].append(dict(kind=kind, source=url, items=rows[:limit]))
        except (OSError, ValueError, TypeError, KeyError) as exc:
            report['errors'].append(dict(kind=kind, source=url, error=str(exc)[:180]))

    def trend_rows(text):
        parser = Trending()
        parser.feed(text)
        if not parser.rows:
            raise ValueError('Trending page could not be parsed. Check GitHub directly.')
        return parser.rows

    def results(text):
        response = json.loads(text)
        if response.get('incomplete_results'):
            raise ValueError('Incomplete GitHub results. Check the web search before making a claim.')
        return [metadata(item) for item in response['items']]

    if trending:
        for period in ('daily', 'weekly'):
            collect(period, 'https://github.com/trending?since=' + period, trend_rows)
    queries = []
    if product.strip():
        queries.append(('product', product.strip() + ' alternative'))
    if task.strip():
        queries.append(('capability', task.strip()))
    for kind, query in queries:
        params = urlencode({'q': query + ' archived:false', 'per_page': limit})
        collect(kind, API + 'search/repositories?' + params, results)
    for repo in dict.fromkeys(repos):
        collect('direct', API + 'repos/' + project_name(repo), lambda text: [metadata(json.loads(text))])
    return report


def remember(report, directory):
    """Retain only the latest total per observed repository. Missing data never becomes zero."""
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    file = directory/'github-stars.json'
    previous = json.loads(file.read_text()) if file.is_file() else {}
    current = {}
    for source in report['sources']:
        for item in source['items']:
            if 'total_stars' not in item:
                continue
            key = item['repo'].casefold()
            prior = previous.get(key)
            if prior and prior['utc'] < report['checked_utc']:
                item['prior_utc'] = prior['utc']
                item['net_star_change'] = item['total_stars'] - prior['stars']
            current[key] = dict(utc=report['checked_utc'], stars=item['total_stars'])
    if current:
        previous.update(current)
        latest = sorted(previous.items(), key=lambda pair: pair[1]['utc'], reverse=True)
        write_json(file, dict(latest[:500]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--product', default='', help='Public product name to find alternatives for')
    parser.add_argument('--task', default='', help='Separate capability query without the brand name')
    parser.add_argument('--repo', action='append', type=project_name, default=[], help='owner/repo')
    parser.add_argument('--limit', type=int, default=8, choices=range(1, 26))
    parser.add_argument('--skip-trending', action='store_true')
    parser.add_argument('--remember', action='store_true', help='Compare totals with the last private check')
    args = parser.parse_args()
    if args.skip_trending and not (args.product.strip() or args.task.strip() or args.repo):
        parser.error('Include a product, task or repository to look up')
    report = scan(args.product, args.task, args.repo, args.limit, not args.skip_trending)
    if args.remember:
        remember(report, HOME/'youtube')
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 1 if report['errors'] else 0


if __name__ == '__main__':
    sys.exit(main())
