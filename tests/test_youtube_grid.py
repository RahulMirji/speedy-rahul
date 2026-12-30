"""YouTube-only rotation, migration and GitHub discovery. No live calls or creator data."""
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import github_scout
import series
import studio


class YouTubeGrid(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        home = Path(tmp.name)
        state = patch.multiple(series, HOME=home, STATE=home/'series.json')
        state.start()
        self.addCleanup(state.stop)

    def test_earlier_grids_stay_intact_for_two_new_cycles(self):
        series.record('82', 'Reel', 'dev', 'short.mp4', 'instagram')
        before = series.STATE.read_bytes()
        with series.series_for('youtube-kit'):
            file = series.state_path()
            file.parent.mkdir()
            labels = ['dev', 'ai', 'vibe', 'ai', 'ai', 'systems', 'ai', 'ai']
            history = [dict(id=str(n), title='Previous', pillar=k, counted=True, versions=[str(n)])
                       for n, k in enumerate(labels, 1)]
            old = json.dumps(dict(version=1, history=history, youtube_grid_start=4,
                                  pitch='Carry me', pitch_pillar='vibe'))
            file.write_text(old)
            first = series.read()
            self.assertEqual(first['next']['episode'], 9)
            self.assertEqual(first['next']['pillar'], 'models')
            self.assertEqual(first['next']['idea'], 'Carry me')
            self.assertEqual(first['remaining'], {'models': 8, 'repos': 2})
            self.assertEqual(first['grid_completed'], 0)
            self.assertEqual(file.read_text(), old)
            for i in range(9, 29):
                series.record(str(i), 'Story', series.read()['next']['pillar'], 'film.mp4', str(i))
            db = series.read()
            self.assertEqual(db['history'][:8], history)
            self.assertEqual(db['youtube_grid_start'], 4)
            self.assertEqual(db[series.YOUTUBE_GRID_KEY], 8)
            self.assertEqual((db['cycle'], db['completed'], db['grid_completed']), (3, 28, 20))
            for start in (8, 18):
                self.assertEqual(series.Counter(r['pillar'] for r in db['history'][start:start+10]),
                                 {'models': 8, 'repos': 2})
            series.record('1', 'Edit', 'dev', 'edit.mp4', 'edited')
            self.assertEqual(series.read()['history'][0]['pillar'], 'dev')
            self.assertEqual(series.read()['grid_completed'], 20)
        self.assertEqual(before, series.STATE.read_bytes())
        self.assertEqual(series.read()['remaining'], {'vibe': 4, 'dev': 1, 'systems': 2, 'ai': 1, 'fundamentals': 1})

    def test_repo_slots_cover_any_trending_project_and_old_labels_are_extras(self):
        with series.series_for('youtube-kit'):
            for n, title in enumerate(('Replace a paid wiki', 'Trending Windows task manager')):
                series.pitch(title, 'repos')
                series.record(str(n+1), title, 'repos', 'result.mp4', str(n))
            self.assertEqual(series.read()['remaining'], {'models': 8, 'repos': 0})
            with self.assertRaises(ValueError):
                series.pitch('Another repo', 'repos')
            series.record('3', 'Third repo', 'repos', 'extra.mp4', 'extra')
            self.assertFalse(series.read()['last']['counted'])
            for n, label in enumerate(('systems', 'industry', 'ai'), 4):
                series.record(str(n), 'Explicit request', label, 'other.mp4', label)
                self.assertFalse(series.read()['last']['counted'])
                self.assertEqual(series.read()['last']['pillar'], label)
            series.record('7', 'Design', 'systems', 'design.mp4', 'design', design='instagram:A')
            self.assertFalse(series.read()['last']['counted'])
            self.assertEqual(series.read()['remaining'], {'models': 8, 'repos': 0})
            with self.assertRaises(ValueError):
                series.pitch('Old category', 'systems')

    def test_industry_brief_only_in_long_form(self):
        brief = dict(pillar='industry', shots=[dict(line='What changed?'), dict(line='Watch the price.')])
        with self.assertRaises(ValueError):
            studio.build(brief)
        self.assertEqual(len(studio.build(dict(brief, kit='youtube-kit'))), 2)
        with self.assertRaises(ValueError):
            series.record('1', 'Market', 'industry', 'short.mp4', 'reel')
        self.assertFalse(series.STATE.exists())


class Discovery(unittest.TestCase):
    @staticmethod
    def fetch(url):
        if 'trending' in url:
            label = 'today' if 'daily' in url else 'this week'
            return ('<article><a href="/unrelated/page"></a><h2><a href="/team/wiki">Wiki</a></h2>'
                    '<span>1,123 stars ' + label + '</span></article>')
        item = dict(full_name='team/wiki', stargazers_count=52000, fork=False, archived=False)
        return json.dumps({'items': [item]} if '/search/' in url else item)

    def test_separate_queries_and_metrics(self):
        report = github_scout.scan('Brand', 'offline wiki', ['team/wiki'], get=self.fetch)
        self.assertFalse(report['errors'])
        day, week, product, task, direct = report['sources']
        self.assertEqual(day['items'][0]['displayed_gain'], '1,123 stars today')
        self.assertEqual(week['items'][0]['displayed_gain'], '1,123 stars this week')
        self.assertEqual(day['items'][0]['repo'], 'team/wiki')
        self.assertIn('Brand alternative', parse_qs(urlsplit(product['source']).query)['q'][0])
        query = parse_qs(urlsplit(task['source']).query)['q'][0]
        self.assertIn('offline wiki', query)
        self.assertNotIn('Brand', query)
        self.assertIsNone(direct['items'][0]['license_hint'])
        self.assertEqual(direct['items'][0]['total_stars'], 52000)

    def test_change_requires_two_observations_and_survives_failed_lookup(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            first = github_scout.scan(repos=['team/wiki'], trending=False, get=self.fetch)
            first['checked_utc'] = '2026-01-01T00:00:00+00:00'
            github_scout.remember(first, home)
            self.assertNotIn('net_star_change', first['sources'][0]['items'][0])
            failed = github_scout.scan(repos=['team/wiki'], get=lambda url: '<error>')
            self.assertEqual(len(failed['errors']), 3)
            github_scout.remember(failed, home)
            next_run = github_scout.scan(repos=['team/wiki'], trending=False, get=self.fetch)
            item = next_run['sources'][0]['items'][0]
            item['total_stars'] = 51998
            next_run['checked_utc'] = '2026-01-02T00:00:00+00:00'
            github_scout.remember(next_run, home)
            self.assertEqual(item['net_star_change'], -2)
            self.assertEqual(item['prior_utc'], first['checked_utc'])
        with self.assertRaises(ValueError):
            github_scout.project_name('owner/../example')
