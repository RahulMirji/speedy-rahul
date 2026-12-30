"""Offline product queue tests with no creator data, external calls or paid voice."""
import contextlib
import io
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import archive_video
import products
import series


class ProductSeries(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        home = self.root / 'private'
        state = patch.multiple(series, HOME=home, STATE=home/'series.json')
        state.start()
        self.addCleanup(state.stop)
        self.plan = {'series': {'id': '80', 'pillar': 'systems', 'design': 'instagram:A'}}
        self.path = self.root / 'final.mp4'
        self.notes = self.root / 'sources.md'
        self.notes.write_text('Searched 2026-01-01\nhttps://example.org/a\nhttps://example.org/b\n')

    def test_queue_order_and_second_pass(self):
        rows = products.catalog()
        self.assertEqual([p['tier'] for p in rows], [str(1+i//20) for i in range(160)])
        self.assertEqual(len({p[a] for p in rows for a in 'AB'}), 320)
        self.assertEqual(len({p['name'] for p in rows}), 160)
        self.assertEqual(products.progress(series.read())['next']['design'], 'instagram:A')
        history = [{'design': r['key']+':A'} for r in rows]
        self.assertEqual(products.progress({'history': history[:20]})['next']['tier'], 2)
        self.assertEqual(products.progress({'history': history})['next']['design'], 'instagram:B')
        history.extend({'design': r['key']+':B'} for r in rows)
        self.assertIsNone(products.progress({'history': history})['next'])

    def test_design_identity_and_extra_releases(self):
        series.record('79', 'Old Instagram', 'systems', 'other.mp4', 'older')
        self.assertEqual(products.progress(series.read())['products'], 0)
        series.record('80', 'Upload', 'systems', 'master.mp4', 'v1', design='instagram:A')
        series.record('80', 'Upload', 'systems', 'edit.mp4', 'v2', design='instagram:A')
        series.record('81', 'Feed', 'systems', 'feed.mp4', 'v3', design='instagram:B')
        state = products.progress(series.read())
        self.assertEqual((state['products'], state['videos'], state['next']['design']), (1, 2, 'whatsapp:A'))
        self.assertEqual(series.read()['completed'], 2)
        self.assertEqual([e['counted'] for e in series.read()['history']], [True, True, False])
        before = series.STATE.read_bytes()
        for number, tag, sha in [('80', None, 'v4'), ('82','instagram:A','v4'),
                                 ('80','whatsapp:A','v4'), ('82','whatsapp:A','v1'),
                                 ('82','whatsapp:C','v4')]:
            with self.assertRaises(ValueError):
                series.record(number, 'Edit', 'systems', 'edit.mp4', sha, design=tag)
        self.assertEqual(before, series.STATE.read_bytes())
        with series.series_for('youtube-kit'):
            self.assertEqual(products.progress(series.read())['videos'], 0)
            self.assertNotEqual(products.dashboard().parent, series.HOME)
            self.assertFalse(series.state_path().exists())

    def test_sources_and_metadata(self):
        self.path.write_bytes(b'no movie')
        for content in ['', 'https://example.org/a https://example.org/b',
                        'Searched 2026-01-01\nhttps://example.org/a#1 https://example.org/a#2',
                        'Searched 9999-01-01\nhttps://example.org/a https://example.org/b']:
            self.notes.write_text(content)
            with self.assertRaisesRegex(ValueError,'Research required'):
                self.save()
        del self.plan['series']['id']
        with self.assertRaisesRegex(ValueError, 'stable'):
            self.save()
        self.assertFalse(series.STATE.exists())

    def save(self, section='master'):
        (self.root/'plan.json').write_text(json.dumps(self.plan))
        with contextlib.redirect_stderr(io.StringIO()):
            return archive_video.archive(self.path, section, library=self.root/'library')

    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'Requires FFmpeg')
    def test_archive_and_refresh(self):
        def fixture(source):
            subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','color=s=48x80:r=10',
                            '-f','lavfi','-i',source,'-t','0.4','-c:v','mpeg4','-c:a','aac',str(self.path)],
                           check=True)
        fixture('anullsrc')
        with self.assertRaisesRegex(ValueError, 'audible'):
            self.save()
        fixture('sine=frequency=330')
        for flag in ('rehearsal','preview'):
            self.plan[flag] = True
            self.save()
            del self.plan[flag]
        self.save('sfx')
        self.save('mobile')
        self.assertEqual(products.progress(series.read())['videos'], 0)
        dest = self.save()
        self.assertEqual(dest, self.save())
        fixture('sine=frequency=660')
        self.assertNotEqual(dest, self.save())
        state = series.read()
        self.assertEqual(len(state['last']['versions']), 2)
        self.assertEqual(products.progress(state)['next']['episode'], 2)
        page = (series.HOME/'product-design.html').read_text()
        self.assertIn('Episode 02 · WhatsApp', page)
        self.assertEqual(page.count('<details data-covered="1"'), 1)
        self.assertIn('1/160 products covered', page)
        self.assertNotIn(state['last']['versions'][0], page)


if __name__ == '__main__':
    unittest.main()
