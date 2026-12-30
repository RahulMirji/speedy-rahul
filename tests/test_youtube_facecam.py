"""Exercise long-form facecam routing without credentials, synthesis or releases."""
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import cartesia_voice
import produce
import widescreen


class YouTubeFacecam(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.folder = Path(scratch.name)
        self.script = self.folder / 'script.json'
        self.script.write_text('[]')
        self.voice = self.folder / 'voice'
        self.voice.mkdir()
        self.audio = self.voice / 'narration.wav'
        self.audio.write_bytes(b'original take')
        self.brief = json.loads((widescreen.ASSETS / 'example.json').read_text())
        self.brief['shots'] = []
        for mod, fn in [(produce, 'voice_env'), (cartesia_voice, 'series_voice'),
                        (produce.subprocess, 'run'), (cartesia_voice.urllib.request, 'urlopen')]:
            guard = patch.object(mod, fn, side_effect=AssertionError('unexpected synthesis step'))
            guard.start()
            self.addCleanup(guard.stop)

    def plan(self, **options):
        plan = {'chapters': []}
        widescreen.prepare(dict(self.brief, **options), plan)
        produce.save(self.folder / 'plan.json', plan)
        return plan

    def test_facecam_continuation_protects_mic_before_any_writes(self):
        self.assertTrue(self.plan(facecam=True)['facecam'])
        with self.assertRaisesRegex(SystemExit, 'recorded voice'):
            produce.voice(self.folder)
        with patch.object(sys, 'argv', ['produce.py', 'voice', str(self.folder)]):
            with self.assertRaisesRegex(SystemExit, 'recorded voice'):
                produce.main()
        self.assertEqual(self.audio.read_bytes(), b'original take')
        self.assertEqual(self.script.read_text(), '[]')

    def test_direct_cli_blocks_script_or_output_from_marked_episode(self):
        self.plan(facecam=True)
        other = self.folder / 'other'
        other.mkdir()
        for script, output in [(self.script, other / 'voice'), (other / 'script.json', self.voice)]:
            argv = ['cartesia_voice.py', '--script', str(script), '--output', str(output), '--resume']
            with self.subTest(script=script), patch.object(sys, 'argv', argv):
                with self.assertRaisesRegex(SystemExit, 'recorded voice'):
                    cartesia_voice.main()
        self.assertEqual(self.audio.read_bytes(), b'original take')
        self.assertFalse((other / 'voice').exists())

    def test_standard_youtube_keeps_existing_voice_route(self):
        for options in ({}, {'facecam': False}):
            self.assertNotIn('facecam', self.plan(**options))
            with patch.object(produce, 'voice_env', return_value={}), patch.object(produce.subprocess, 'run') as run:
                produce.voice(self.folder)
                run.assert_called_once()
                self.assertEqual(Path(run.call_args.args[0][1]).name, 'cartesia_voice.py')


if __name__ == '__main__':
    unittest.main()
