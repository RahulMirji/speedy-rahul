"""Check the series voice boundary offline, without recording or loading real credentials."""
import contextlib
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import cartesia_voice as recording
import produce


class SeriesVoice(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.profile = self.root / 'series-voice.json'
        self.speaker = '00000000-0000-4000-8000-000000000001'
        self.profile.write_text(json.dumps({'voiceId': self.speaker}))
        self.script = self.root / 'script.json'
        self.output = self.root / 'voice'
        self.take = dict(id='intro', text='Hi.', performance={'emotion': 'curious', 'pause': 'keep'})
        self.script.write_text(json.dumps([self.take]))
        for hook in [patch.object(recording, 'PROFILE', self.profile),
                     patch.object(produce, 'ROOT', self.root),
                     patch.dict(os.environ, {}, clear=True)]:
            hook.start()
            self.addCleanup(hook.stop)
        net = patch.object(recording.urllib.request, 'urlopen', side_effect=AssertionError('Unexpected network request'))
        self.http = net.start()
        self.addCleanup(net.stop)

    def cli(self, *options):
        argv = ['cartesia_voice.py', '--script', str(self.script), '--output', str(self.output), *options]
        with patch.object(sys, 'argv', argv), contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):
            recording.main()

    def test_only_profile_selects_speaker(self):
        (self.root / 'videos/32.lets-design-blinkit').mkdir(parents=True)
        (self.root / '.env').write_text('CARTESIA_VOICE_ID=unapproved\nVOICE_API=fixture\n')
        env = produce.voice_env()
        self.assertEqual(env['CARTESIA_VOICE_ID'], self.speaker)
        self.assertEqual(env['VOICE_API'], 'fixture')
        os.environ['CARTESIA_VOICE_ID'] = 'unapproved'
        with self.assertRaises(SystemExit):
            produce.voice_env()
        with self.assertRaises(SystemExit):
            self.cli('--voice', self.speaker)
        self.http.assert_not_called()

    def test_profile_required_even_with_environment_and_cache(self):
        os.environ['CARTESIA_VOICE_ID'] = self.speaker
        self.profile.unlink()
        for data in [None, '{', 'null', '{}', '{"voiceId": "invalid"}']:
            if data is not None:
                self.profile.write_text(data)
            with self.subTest(data=data), self.assertRaises(SystemExit):
                self.cli('--resume')
        self.http.assert_not_called()

    def test_cli_and_direct_requests_reject_overrides(self):
        os.environ['CARTESIA_API_KEY'] = 'fixture'
        for options in [('--voice', 'unapproved'), ('--speed', '1.3'), ('--model', 'other')]:
            with self.subTest(options=options), self.assertRaises(SystemExit):
                self.cli(*options)
        with self.assertRaises(SystemExit):
            recording.synthesize('Hi.', 'fixture', 'unapproved', recording.MODEL, '2025-04-16', 48000, 1.2, 'curious')
        self.http.assert_not_called()

    def test_missing_key_or_undirected_later_take_blocks_all_requests(self):
        with self.assertRaises(SystemExit):
            self.cli()
        os.environ['CARTESIA_API_KEY'] = 'fixture'
        self.script.write_text(json.dumps([self.take, dict(id='two', text='Next.')]))
        with self.assertRaises(SystemExit):
            self.cli('--resume')
        self.http.assert_not_called()
        self.assertFalse((self.output / 'narration.wav').exists())

    def test_request_uses_series_profile_and_stops_on_provider_failure(self):
        os.environ['CARTESIA_API_KEY'] = 'fixture'
        self.http.side_effect = OSError('offline')
        with self.assertRaises(OSError):
            self.cli()
        self.http.assert_called_once()
        request = self.http.call_args.args[0]
        payload = json.loads(request.data)
        self.assertEqual(request.full_url, 'https://api.cartesia.ai/tts/sse')
        self.assertEqual(payload['voice'], {'mode': 'id', 'id': self.speaker})
        self.assertEqual(payload['model_id'], 'sonic-3.6')
        self.assertEqual(payload['generation_config'], {'speed': 1.2, 'volume': 1, 'emotion': 'curious'})
        self.assertTrue(payload['add_timestamps'])
        self.assertFalse((self.output / 'narration.wav').exists())
