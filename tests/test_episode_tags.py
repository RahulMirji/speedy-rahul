"""EP tags belong only to Let’s Design Reels from Tier 2 on. Offline, with a temporary ledger."""
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import archive_video
import products
import series


class EpisodeTags(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        home = self.root / 'private'
        state = patch.multiple(series, HOME=home, STATE=home / 'series.json')
        state.start()
        self.addCleanup(state.stop)
        # The real order on 23 Dec 2026: two Let’s Design Reels, the Opus 5.6 Reel kept as EP-03, then GPT-Ada.
        series.record('99', 'Let’s design TikTok · The next swipe', 'systems', 'tiktok.mp4', 'a', design='tiktok:A')
        series.record('100', 'Let’s design Google Pay · The payment nobody can confirm', 'systems', 'gpay.mp4', 'b',
                      design='google-pay:A')
        series.record('101', 'Opus 5.6 · The tokenizer it won’t write', 'ai', 'tokenizer.mp4', 'c')
        series.record('102', 'GPT-Ada · The AI the public can’t use', 'ai', 'gpt-ada.mp4', 'd')
        self.history = series.read()['history']

    def test_numbers_follow_lets_design_only(self):
        tag = lambda rid, design=None: series.episode_tag(rid, self.history, design)
        self.assertEqual(tag('99', 'tiktok:A'), 'EP-01')
        self.assertEqual(tag('100', 'google-pay:A'), 'EP-02')
        self.assertEqual(tag('101'), 'EP-03')
        self.assertIsNone(tag('102'))
        self.assertEqual(tag('103', 'swiggy:A'), 'EP-04')
        self.assertEqual(series.next_episode_tag(self.history), 'EP-04')
        # A Tier 1 product, the general rotation and an unnumbered extra take no EP number.
        self.assertIsNone(tag('103', 'instagram:A'))
        self.assertIsNone(tag('103'))
        self.assertIsNone(tag('hyperprobe-claude'))

    def test_status_never_hands_out_an_ep_number(self):
        state = series.read()
        self.assertIsNone(state['next']['tag'])
        self.assertIsNone(state['last']['tag'])
        series.record('100', 'Let’s design Google Pay · The payment nobody can confirm', 'systems', 'gpay - v2.mp4',
                      'e', design='google-pay:A')
        self.assertEqual(series.episode_tag('100', series.read()['history'], 'google-pay:A'), 'EP-02')

    def test_product_queue_carries_the_tag(self):
        state = series.read()
        rows = products.catalog()
        tier1 = [{'id': str(i + 1), 'design': r['key'] + ':A'} for i, r in enumerate(rows) if r['tier'] == '1']
        upcoming = products.progress({'history': state['history'] + tier1})['next']
        self.assertEqual(upcoming['tier'], 2)
        self.assertEqual(upcoming['tag'], 'EP-04 ' + upcoming['name'])
        self.assertNotIn('tag', products.progress(state)['next'])

    def test_plan_checks(self):
        check = lambda meta: series.tag_problem(meta, meta.get('id'), self.history)
        self.assertIsNone(check({'id': '103', 'pillar': 'systems', 'design': 'swiggy:A', 'tag': 'EP-04 Swiggy'}))
        self.assertIn('EP-04', check({'id': '103', 'pillar': 'systems', 'design': 'swiggy:A', 'tag': None}))
        self.assertIn('EP-04', check({'id': '103', 'pillar': 'systems', 'design': 'swiggy:A', 'tag': 'EP-05 Swiggy'}))
        self.assertIsNone(check({'id': '101', 'pillar': 'ai', 'tag': 'EP-03 Opus 5.6'}))
        self.assertIsNone(check({'id': '104', 'pillar': 'vibe', 'tag': None}))
        self.assertIn('null', check({'id': '104', 'pillar': 'vibe', 'tag': 'EP-05 Codex'}))
        self.assertIn('null', check({'id': '102', 'pillar': 'ai', 'tag': 'EP-04 GPT-Ada'}))

    def test_archive_refuses_an_ep_number_outside_lets_design(self):
        folder = self.root / 'videos' / 'codex'
        folder.mkdir(parents=True)
        (folder / 'plan.json').write_text(json.dumps({'series': {'id': '104', 'pillar': 'vibe', 'tag': 'EP-05 Codex'}}))
        (folder / 'final.mp4').write_bytes(b'not a video')
        with self.assertRaisesRegex(ValueError, 'Only Let’s Design'):
            archive_video.archive(folder / 'final.mp4')

    def test_kept_number_needs_the_original_release(self):
        with patch.multiple(series, STATE=self.root / 'other' / 'series.json'):
            series.record('101', 'Some other Reel', 'ai', 'other.mp4', 'f')
            self.assertIsNone(series.episode_tag('101', series.read()['history']))


if __name__ == '__main__':
    unittest.main()
