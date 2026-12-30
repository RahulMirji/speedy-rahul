"""Offline Instagram rotation and review checks. All episode writes use temporary ledgers."""
import csv
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import instagram_review
import products
import series

OLD = ['dev', 'vibe', 'ai', 'dev', 'vibe', 'dev', 'systems', 'ai', 'dev', 'vibe']
NEW = ['vibe', 'dev', 'systems', 'vibe', 'fundamentals', 'ai', 'vibe', 'dev', 'systems', 'vibe']


class Rotation(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        home = Path(temp.name)
        state = patch.multiple(series, HOME=home, STATE=home/'series.json')
        state.start()
        self.addCleanup(state.stop)

    def legacy(self, pillars):
        return [dict(id=str(i), title=f'Previous {i}', pillar=p, counted=True, versions=[str(i)])
                for i, p in enumerate(pillars, 1)]

    def test_each_legacy_boundary(self):
        for n in range(21):
            with self.subTest(n=n):
                history = self.legacy((OLD * 2)[:n])
                db = series.snapshot(dict(history=history))
                self.assertEqual(db['order'], OLD[n % 10:] if n % 10 else NEW)
                self.assertEqual(db['completed'], n)
                self.assertEqual(db['cycle'], n // 10 + 1)
                self.assertEqual(series.snapshot(db)['order'], db['order'])

    def test_partial_cycle_preserves_pitch_history_extras_and_revisions(self):
        history = self.legacy(['dev','vibe','ai','systems','dev','vibe','ai','dev','dev'])
        history.append(dict(id='109', title='Extra', pillar='ai', counted=False, versions=['extra']))
        series.STATE.write_text(json.dumps(dict(version=1, history=history, pitch='Reproduce the bug')))
        before = series.STATE.read_bytes()
        first = series.read()
        self.assertEqual(first['order'], ['vibe'])
        self.assertEqual(first['next']['episode'], 110)
        self.assertEqual(first['next']['idea'], 'Reproduce the bug')
        self.assertEqual(series.STATE.read_bytes(), before)
        series.record('facecam', 'Take', 'extra', 'take.mp4', 'face')
        series.record('109', 'Extra', 'ai', 'recut.mp4', 'revision')
        self.assertEqual(series.read()['next'], first['next'])
        series.record('110', 'Test first', 'vibe', 'test.mp4', 'test')
        after = series.read()
        self.assertEqual(after['history'][:9], history[:9])
        self.assertEqual(after['last']['pitch'], 'Reproduce the bug')
        self.assertEqual(after['order'], NEW)
        self.assertEqual(after['cycle'], 2)
        self.assertEqual(after['next']['episode'], 111)
        self.assertEqual(after[series.INSTA_GRID_KEY], 2)
        self.assertNotIn('pitch', after)

    def test_two_product_slots_delegate_to_the_existing_queue(self):
        for i, pillar in enumerate(NEW, 1):
            state = series.read()
            self.assertEqual(state['next']['pillar'], pillar)
            self.assertIsNone(state['next']['tag'])
            design = None
            if pillar == 'systems':
                product = products.progress(state)['next']
                self.assertIn(product['name'], state['next']['idea'])
                design = product['design']
            series.record(str(i), f'Story {i}', pillar, 'reel.mp4', str(i), design=design)
        after = series.read()
        self.assertEqual(after['order'], NEW)
        self.assertEqual([r['design'] for r in after['history'] if r.get('design')],
                         ['instagram:A','whatsapp:A'])
        self.assertEqual(products.progress(after)['next']['design'], 'google-maps:A')

    def test_fundamentals_can_move_forward_without_leaking_into_youtube(self):
        series.record('1', 'Traceback', 'fundamentals', 'one.mp4', 'one')
        self.assertEqual(series.read()['order'], [p for p in NEW if p!='fundamentals'])
        series.record('2', 'Git', 'fundamentals', 'two.mp4', 'two')
        self.assertEqual(series.read()['completed'], 1)
        with series.series_for('youtube-kit'):
            with self.assertRaises(ValueError):
                series.record('1', 'Git', 'fundamentals', 'wide.mp4', 'wide')
            self.assertEqual(series.read()['remaining'], {'models':8,'repos':2})


class Audience(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.path = Path(temp.name)/'reels.csv'

    def write(self, labels):
        with self.path.open('w', newline='') as stream:
            out = csv.writer(stream)
            out.writerow(['Reel URL','Reel topic','Published (IST)','Accounts reached','Saves','Shares','Pillar'])
            for i in labels:
                out.writerow([f'https://www.instagram.com/reel/example{i}/', 'Demo', f'2026-12-{i:02}',
                              0 if i==1 else 100, '' if i==2 else i, 0, 'dev'])

    def test_only_ten_distinct_published_posts_and_no_imputed_metrics(self):
        self.write(range(11,0,-1))
        before = self.path.read_bytes()
        report = instagram_review.review(self.path, next_ten=True)
        self.assertEqual(report['sample'], 10)
        self.assertEqual(report['later_posts'], 1)
        self.assertEqual(report['last_date'], '2026-12-10')
        metrics = report['by_pillar']['dev']
        self.assertEqual(metrics['Follows per 1000 reached'], {'n':0,'median':None})
        self.assertEqual(metrics['Saves per 1000 reached'], {'n':8,'median':65})
        self.assertEqual(metrics['Shares per 1000 reached'], {'n':9,'median':0})
        self.assertEqual(self.path.read_bytes(), before)

    def test_incomplete_review_and_duplicate_post(self):
        self.write(range(1,10))
        self.assertEqual(instagram_review.review(self.path, True)['needed'], 1)
        self.write([1,1])
        with self.assertRaisesRegex(ValueError, 'Duplicate Reel'):
            instagram_review.review(self.path)
