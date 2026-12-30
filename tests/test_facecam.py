"""The facecam category: routing, the approved style in the template and its tools."""
import contextlib
import io
import json
from pathlib import Path
import re
import sys
import tempfile
import unittest

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
FACECAM = ROOT / 'assets/facecam'
sys.path.insert(0, str(FACECAM / 'tools'))
import face_center
import probe_take


def section(text, heading):
    start = text.index(heading)
    nxt = text.find('\n## ', start + len(heading))
    return text[start:nxt if nxt >= 0 else len(text)]


class Facecam(unittest.TestCase):
    def test_own_footage_routes_to_the_facecam_playbook(self):
        root = (ROOT / 'SKILL.md').read_text()
        kit = (ROOT / 'kits/insta-kit/SKILL.md').read_text()
        for text in (root, kit):
            head = text.split('---')[1].lower()
            self.assertIn('facecam', head)
            self.assertIn('recorded voice', head)
            self.assertIn('facecam.md', text)
            self.assertIn('assets/facecam', text)
            self.assertIn('probe_take.py', text)
        rows = [line for line in root.splitlines() if line.startswith('| ')]
        self.assertIn('footage of himself', rows[2])
        rule = section(kit, '## Facecam takes').lower()
        for phrase in ('never synthesize', 'cartesia', 'my web cam', 'extra', 'no bottom evidence labels'):
            self.assertIn(phrase, rule)
        defaults = section(kit, '## Series defaults')
        self.assertIn('A facecam take keeps his own recorded voice', defaults)
        self.assertIn('takes no EP number', defaults)
        for guide in ('references/voice.md', 'references/production.md', 'assets/starter/AGENTS.md'):
            self.assertIn('facecam', (ROOT / guide).read_text().lower(), guide)

    def test_facecam_docs_links_resolve(self):
        for doc in (ROOT / 'references/facecam.md', FACECAM / 'README.md'):
            for link in re.findall(r'\]\(([^)]+)\)', doc.read_text()):
                if '://' not in link:
                    self.assertTrue((doc.parent / link.split('#')[0]).exists(), (doc.name, link))

    def test_probe_decision(self):
        take = dict(has_video=True, has_audio=True, speech_db=-31.0, voiced_share=.848, person_coverage=.331)
        self.assertTrue(probe_take.decide(take))
        for change in (dict(person_coverage=.016),             # screen recording with a face bubble
                       dict(has_audio=False, speech_db=None, voiced_share=None),   # sound removed
                       dict(person_coverage=0.0),              # test pattern with a tone
                       dict(person_coverage=None),             # no swiftc, person check skipped
                       dict(speech_db=-60.0),                  # room tone only
                       dict(voiced_share=.2)):                 # mostly silence
            self.assertFalse(probe_take.decide(dict(take, **change)), change)

    def test_face_center_anchors_every_shot_on_its_own_face(self):
        # The zoom that fills both edges: HyperProbe's x 509 needs the approved 1.064, x 496 needs 1.092.
        self.assertEqual((face_center.cover_scale(509), face_center.cover_scale(496)), (1.064, 1.092))
        # Full screen with his face left, a circle, then full screen with it right and a punch-in at 5 s.
        modes = [[0.0, 'F'], [2.0, 'C', 'demo'], [4.0, 'F']]
        nose = lambda f: 500.0 if f < 60 else 530.0 if f < 120 else 560.0 if f < 150 else 600.0
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'score.json').write_text(json.dumps({'modes': modes, 'duration': 6.0}))
            (root / 'faces.jsonl').write_text(''.join(
                json.dumps({'f': f, 'w': 1080, 'h': 1920, 'faces': [{'x': 0, 'y': 500, 'w': 300, 'h': 300, 'nose': nose(f)}]}) + '\n'
                for f in range(0, 180, 2)))
            masks = root / 'mattes' / 'p'
            masks.mkdir(parents=True)
            for i in range(4):
                m = np.zeros((1920, 1080), np.uint8)
                m[437:1920, 400:640] = 255                      # head top at y 437, hair included
                Image.fromarray(m).save(masks / ('%05d.png' % i))
            with contextlib.redirect_stdout(io.StringIO()):
                r = face_center.main([tmp, '--punch', '5', '--json'])
        self.assertEqual(r['face_x'], [500, 530, 560])
        self.assertEqual(r['zoom'], [1.083, .35, 1.064])
        self.assertEqual((r['punch_x'], r['punch_zoom']), (600, 1.2))
        self.assertEqual((r['fy'], r['head_top'], r['py_bottom']), (712, 437, 1293))

    def test_template_keeps_the_approved_style(self):
        film = (FACECAM / 'film.js').read_text()
        self.assertIn('const TD = .62;', film)
        self.assertIn("SFX.push([0.0, 'premium-riser-1s.wav', 'x0.4']);", film)
        self.assertIn('C: {x: 70, y: 1285, w: 310, h: 310, q: 1, s: .35, px: 227, py: 1420}', film)
        self.assertIn('const morphEase = bezier(.72, 0, .16, 1);', (FACECAM / 'lib.js').read_text())
        overlay = (FACECAM / 'overlay.js').read_text()
        self.assertNotIn('function evidence', overlay)
        self.assertNotIn('function odometer', overlay)
        self.assertIn('loudnorm=I=-16', (FACECAM / 'audio.py').read_text())
        # Every shot centres on its own measured face; v2's single anchor sat 23 px right.
        self.assertIn('const FACE_X = [', film)
        self.assertIn('g.px - g.x - g.fx * g.s', film)
        self.assertNotIn('FOCUS.fx', film)
        # Rahul's original picture and voice: ungraded frames, no speech provider.
        self.assertIn("'media/face/'", film)
        code = [p for p in FACECAM.rglob('*') if p.suffix in {'.js', '.py', '.cjs', '.mjs', '.html', '.css', '.swift'}]
        for p in code:
            text = p.read_text().lower()
            self.assertNotIn('cartesia', text, p)
            self.assertNotIn('face-graded', text, p)

    def test_asset_list_covers_every_sound_in_the_template(self):
        rows = [line.split('\t') for line in (FACECAM / 'assets.tsv').read_text().splitlines()
                if line and not line.startswith('#')]
        self.assertTrue(all(len(r) == 3 and r[0] in ('core', 'hyperprobe') for r in rows))
        listed = {Path(rel).name for _, rel, _ in rows}
        sounds = set()
        for p in FACECAM.glob('*.js'):
            sounds |= set(re.findall(r"'([\w.-]+\.(?:wav|mp3))'", p.read_text()))
        self.assertTrue(sounds)
        self.assertEqual(sounds - listed, set())
        core = {Path(rel).name for kind, rel, _ in rows if kind == 'core'}
        for name in ('premium-riser-1s.wav', 'whoosh-short.mp3', 'thock.wav', 'laptop-key-01.wav', 'whip.wav'):
            self.assertIn(name, core)


if __name__ == '__main__':
    unittest.main()
