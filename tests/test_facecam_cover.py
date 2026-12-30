"""Exercise the standalone cover renderer, including local fixed-portrait checks when available."""
import json
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RENDER = ROOT / 'assets/facecam/render.cjs'
CHROME = Path(os.environ.get('CHROME_BIN', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))


class CoverRouting(unittest.TestCase):
    def test_cover_instructions_are_reachable(self):
        guide = ROOT / 'references/facecam-cover.md'
        self.assertTrue(guide.is_file())
        for doc in ('SKILL.md', 'kits/insta-kit/SKILL.md', 'references/facecam.md', 'assets/facecam/README.md'):
            src = ROOT / doc
            self.assertIn('](' + os.path.relpath(guide, src.parent) + ')', src.read_text())
        self.assertNotIn('window.cover', (RENDER.parent / 'film.js').read_text())


@unittest.skipUnless(CHROME.is_file() and shutil.which('node'), 'Requires local Chrome and Node')
class FacecamCover(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        (self.folder / 'plate.svg').write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">'
            '<rect width="1080" height="1920" fill="#29364f"/>'
            '<circle cx="540" cy="1200" r="320" fill="#dfa882"/></svg>')
        (self.folder / 'mark.svg').write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60">'
            '<circle cx="30" cy="30" r="30" fill="white"/></svg>')
        self.spec = dict(portrait='plate.svg', lead='₹50,000', hero='Charged', tail='twice?')

    def render(self, fail=False, **changes):
        (self.folder / 'cover.json').write_text(json.dumps({**self.spec, **changes}))
        cmd = ['node', str(RENDER), str(self.folder), 'cover']
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=40)
        if fail:
            self.assertNotEqual(proc.returncode, 0)
            return proc.stderr
        self.assertEqual(proc.returncode, 0, proc.stderr)
        return json.loads((self.folder / 'proof/cover.json').read_text())

    def test_grid_and_paired_type(self):
        info = self.render(logo='mark.svg', brand='EXAMPLE')
        for filename, size in [('cover.jpg', (1080, 1920)), ('proof/cover.png', (1080, 1920)),
                               ('proof/cover-grid.jpg', (1080, 1440)), ('proof/cover-phone.png', (236, 315))]:
            with Image.open(self.folder / filename) as image:
                self.assertEqual(image.size, size)
        with Image.open(self.folder / 'proof/cover.png') as image:
            self.assertEqual(len(image.crop((0, 0, 1080, 384)).getcolors()), 1)
        self.assertEqual(info['grid'], [0, 240, 1080, 1440])
        self.assertGreaterEqual(info['logo']['y'], 384)
        a, word, b = (info[key] for key in ('lead', 'hero', 'tail'))
        self.assertEqual(a['font'], b['font'])
        self.assertEqual(a['spacing'], b['spacing'])
        self.assertEqual(a['x'], word['x'])
        self.assertLessEqual(abs(word['x'] + word['w'] - b['x'] - b['w']), 1)
        self.assertLessEqual(b['y'] + b['h'], 834)
        compact = self.render(heroWidth=.67)
        self.assertLess(compact['hero']['w'], word['w'])
        self.assertEqual(compact['lead']['font'], a['font'])
        self.assertNotIn('logo', compact)

    def test_different_copy_and_overflow(self):
        info = self.render(lead='One deploy', hero='Broke', tail='checkout?')
        self.assertEqual(info['hero']['text'], 'Broke')
        self.assertEqual(info['lead']['font'], info['tail']['font'])
        self.assertNotIn('brand', info)
        last = (self.folder / 'cover.jpg').read_bytes()
        self.assertIn('Shorten', self.render(fail=True, hero='Overlong title ' * 8))
        self.assertEqual((self.folder / 'cover.jpg').read_bytes(), last)

    def prepare_component(self):
        art = self.folder / 'art'
        art.mkdir()
        for name in ['Anton-Regular.ttf', 'Instrument-Serif-Italic.woff2']:
            font = ROOT / 'shared/assets/fonts' / name
            if not font.is_file():
                self.skipTest('Requires the shared cover fonts')
            (art / name).symlink_to(font)
        # Put a bright object behind the entire chair. Even with the portrait
        # shadow, its red channel stays well above the dark studio pixels.
        (self.folder / 'prop.svg').write_text(
            '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="740">'
            '<rect width="1080" height="740" fill="#ffef92"/></svg>')
        self.spec = dict(lead='92% fewer', hero='AI', accent='TOKENS?', component='prop.svg',
                         placement=dict(width=1080, y=1170, angle=0))

    @unittest.skipUnless((ROOT / 'private/facecam-cover/lets-design-blank.png').is_file(),
                         'Requires the local fixed portrait')
    def test_component_follows_both_sides_of_the_headrest(self):
        self.prepare_component()
        media = self.folder / 'media'
        media.mkdir()
        (media / 'reference.mp4').touch()
        (media / 'profile.png').touch()
        layout = self.render()
        self.assertEqual(layout['template'], 'component')
        self.assertEqual(layout['mask'], 'portrait-headrest-v2')
        with Image.open(self.folder / 'proof/cover.png') as image:
            def rgb(x, y):
                return image.getpixel((round(x * 1080 / 941), round(y * 1920 / 1672)))[:3]
            for pos in [(312, 1048), (300, 1087), (312, 1088), (663, 1025),
                        (674, 1034), (700, 1041), (675, 1123), (688, 1164)]:
                self.assertGreater(rgb(*pos)[0], 130, pos)
            # Preserve the upholstery, ears and hoodie on both sides.
            with Image.open(ROOT / layout['portrait']['source']) as source:
                for pos in [(326, 1098), (330, 1114), (644, 1021), (649, 1134),
                            (316, 1030), (611, 1016), (306, 1141), (670, 1182)]:
                    expected = source.getpixel(pos)
                    self.assertLess(max(abs(a-b) for a, b in zip(rgb(*pos), expected)), 16, pos)

    @unittest.skipUnless((ROOT / 'private/facecam-cover/lets-design-blank.png').is_file(),
                         'Requires the local fixed portrait')
    def test_webcam_requires_a_frame_from_this_take(self):
        self.prepare_component()
        fallback = self.render()
        old = (self.folder / 'cover.jpg').read_bytes()
        self.assertIn('missing', self.render(fail=True, webcam={'frame': 7}))
        take = self.folder / 'media/face'
        take.mkdir(parents=True)
        (take / '00007.jpg').touch()
        self.assertIn('webcam.frame', self.render(fail=True))
        self.assertIn('webcam.frame', self.render(fail=True, webcam={'frame': 8}))
        self.assertEqual((self.folder / 'cover.jpg').read_bytes(), old)
        self.assertEqual(fallback['mask'], 'portrait-headrest-v2')

    @unittest.skipUnless(shutil.which('swiftc') and
                         (ROOT / 'private/facecam-cover/lets-design-blank.png').is_file() and
                         (ROOT / 'videos/hyperprobe-claude/media/face/00735.jpg').is_file(),
                         'Requires local Vision and a recorded webcam frame')
    def test_selected_pose_preserves_cover_type_and_replaces_the_face(self):
        self.prepare_component()
        original = self.render()
        output = self.folder / 'proof/cover.png'
        with Image.open(output) as image:
            text = image.crop((0, 0, 1080, 600)).tobytes()
            face = image.crop((410, 1100, 670, 1330)).tobytes()
        source = ROOT / 'videos/hyperprobe-claude/media/face/00735.jpg'
        frames = self.folder / 'media/face'
        frames.mkdir(parents=True)
        (frames / source.name).symlink_to(source)
        fresh = self.render(webcam={'frame': 735})
        self.assertEqual(fresh['mask'], 'webcam-vision')
        self.assertEqual(fresh['studio'], original['portrait'])
        self.assertEqual(fresh['portrait']['seconds'], 24.5)
        self.assertEqual(fresh['portrait']['sha256'], hashlib.sha256(source.read_bytes()).hexdigest())
        with Image.open(output) as image:
            self.assertEqual(image.crop((0, 0, 1080, 600)).tobytes(), text)
            self.assertNotEqual(image.crop((410, 1100, 670, 1330)).tobytes(), face)

    @unittest.skipUnless((ROOT / 'private/facecam-cover/lets-design-blank.png').is_file(),
                         'Requires the local fixed portrait')
    def test_product_and_logo_always_share_line_two(self):
        self.spec = dict(lead='I made', brand='Claude', logo='mark.svg', tail='Design this')
        story = self.render()
        self.assertEqual(story['template'], 'facecam-title')
        self.assertEqual(story['brand']['text'], 'Claude')
        demo = self.render(template='facecam-title', lead='How I used', brand='HyperProbe',
                           tail='to trace a retry', logoFit='contain')
        self.assertEqual(demo['portrait'], story['portrait'])
        self.assertEqual(demo['logo']['fit'], 'contain')
        for key, expected in zip(('lead', 'brand', 'tail'), ('How I used', 'HyperProbe', 'to trace a retry')):
            self.assertEqual(demo[key]['text'], expected)
            self.assertNotEqual(story[key]['text'], expected)
        for cover in (story, demo):
            self.assertEqual(cover['type']['colour'], '#f8f1e5')
            self.assertEqual(cover['lead']['x'], 86)
            self.assertEqual(cover['lead']['y'] + cover['lead']['up'], 462)
            self.assertEqual(cover['tail']['y'] + cover['tail']['up'], 802)
            self.assertAlmostEqual(cover['tail']['x'] + cover['tail']['w'], 1020.319, places=3)
            name, icon = cover['brand'], cover['logo']
            self.assertGreater(name['px'], cover['lead']['px'])
            self.assertLess(icon['x'] + icon['w'], name['x'])
            self.assertAlmostEqual(name['y'] + name['h'] / 2, 607)
            self.assertAlmostEqual(icon['y'] + icon['h'] / 2, 603)
        previous = (self.folder / 'cover.jpg').read_bytes()
        for field in ('brand', 'logo'):
            with self.subTest(field=field):
                self.assertIn(field, self.render(fail=True, **{field: ''}))
        for field in ('lead', 'brand', 'tail'):
            with self.subTest(field=field):
                self.assertIn('Shorten', self.render(fail=True, **{field: 'Too long ' * 10}))
        self.assertEqual((self.folder / 'cover.jpg').read_bytes(), previous)
