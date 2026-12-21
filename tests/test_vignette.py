"""Regression checks for skipped, incomplete, and duplicated Reel fades."""
import subprocess
import sys
import unittest
from pathlib import Path

SKILL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SKILL / 'scripts'))
from check_vignette import HEIGHT, WIDTH, measure


def frame(top=52, bottom=138):
    return bytes([top] * (2 * WIDTH) + [231] * ((HEIGHT - 4) * WIDTH) + [bottom] * (2 * WIDTH))


class VignetteTests(unittest.TestCase):
    def test_normal_and_dark(self):
        report = measure(frame() + frame(11, 8))
        self.assertTrue(report['pass'])
        self.assertEqual(report['frames'], 2)

    def test_light_scene_between_dark_shots(self):
        clip = frame(7, 9) + frame(214, 214) * 2 + frame(11, 8)
        self.assertEqual(measure(clip)['missing'], {'top': [[1, 2]], 'bottom': [[1, 2]]})

    def test_each_edge_independent(self):
        report = measure(frame(211, 21) + frame(10, 210))
        self.assertFalse(report['pass'])
        self.assertEqual(report['missing'], {'top': [[0, 0]], 'bottom': [[1, 1]]})

    def test_invalid_stream(self):
        for payload in [b'', frame()[:-1]]:
            with self.assertRaises(ValueError):
                measure(payload)

    def test_browser_guard(self):
        subprocess.run(['node', str(SKILL / 'tests/vignette.cjs')], check=True)
