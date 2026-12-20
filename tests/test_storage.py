"""Local-only integration checks for the shared library and removable upload folders."""
import json
from pathlib import Path
import shutil
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import archive_video
import series
import shared_assets
from release_folder import publish, retire_working_copy, clear_proof_frames
from shared_assets import Library, digest


class Storage(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.episode = self.root/'youtube/yt-01.test'
        self.episode.mkdir(parents=True)
        self.source = self.episode/'final.mp4'
        self.source.write_bytes(b'fixture for packaging')
        self.exports = self.root/'exports'
        (self.episode/'captions.srt').write_text('1\n00:00:00,000 --> 00:00:01,000\nA test.\n')
        (self.episode/'thumbnail.png').write_bytes(b'fixture cover')

    def test_lookup_before_download_and_shared_versions(self):
        reel = self.root/'videos/reel'
        with Library(self.root).locked() as lib:
            with patch.object(shared_assets, 'download',
                              side_effect=lambda url, dest: dest.write_bytes(b'mark')) as fetch:
                key = lib.obtain('logos/sample.svg', url='https://example.org/mark.svg')
                a = lib.link(self.episode, 'media/sample.svg', key)
                b = lib.link(reel, 'brand.svg', lib.obtain(key, url='https://example.org/other.svg'))
                fetch.assert_called_once()
            self.assertTrue(a.is_symlink() and b.is_symlink() and a.samefile(b))
            self.assertEqual(lib.obtain('logos/alias.svg', b), key)
            self.assertEqual(lib.checked('logos/alias.svg'), lib.checked(key))
            revision = self.root/'mark-v2.svg'
            revision.write_bytes(b'new mark')
            newer = lib.obtain(key, revision)
            self.assertNotEqual(key, newer)
            with self.assertRaises(ValueError):
                lib.link(reel, 'brand.svg', newer)
            self.assertEqual(lib.verify(reel), 1)
            self.assertEqual(lib.verify(self.episode), 1)
            self.assertEqual(b.read_bytes(), b'mark')
            with self.assertRaises(ValueError):
                lib.link(reel, '../escape.svg', key)
            with self.assertRaises(ValueError):
                lib.link(self.exports/'YouTube/test', 'logo.svg', key)
            b.unlink()
            with self.assertRaises(ValueError):
                lib.verify(reel)

    def test_missing_or_damaged_assets_stop_release(self):
        with Library(self.root).locked() as lib:
            key = lib.obtain('images/cover.png', self.episode/'thumbnail.png')
            lib.link(self.episode, 'media/cover.png', key)
            original = lib.checked(key)
            original.chmod(0o600)
            original.write_bytes(b'corrupt')
            with self.assertRaises(ValueError):
                lib.verify(self.episode)
        with patch.multiple(archive_video, PROJECT=self.root, LIBRARY=self.exports):
            with self.assertRaises(ValueError):
                archive_video.archive(self.source, kit='youtube-kit', episode='1', pillar='dev')
        self.assertTrue(self.source.is_file())
        self.assertFalse(self.exports.exists())

    def test_packaging_revisions_and_user_deletion(self):
        (self.episode/'caption.txt').write_text('Post copy')
        dest = publish(self.source, self.exports, 'insta-kit', 'test')
        self.assertEqual(dest, self.exports/'Instagram/test/test.mp4')
        self.assertEqual(dest, publish(self.source, self.exports, 'insta-kit', 'test'))
        self.assertFalse(dest.samefile(self.source))
        self.assertTrue(all(f.is_file() and not f.is_symlink() for f in dest.parent.iterdir()))
        self.assertEqual((dest.parent/'caption.txt').read_text(), 'Post copy')
        self.source.write_bytes(b'new version')
        with self.assertRaises(ValueError):
            retire_working_copy(self.source, dest, self.root)
        changed = publish(self.source, self.exports, 'insta-kit', 'test')
        self.assertEqual(changed.parent.name, 'test - v2')
        mobile = publish(self.source, self.exports, 'insta-kit', 'test', 'mobile')
        self.assertNotEqual(mobile.parent, changed.parent)
        with self.assertRaises(ValueError):
            publish(dest, self.exports, 'insta-kit', 'test')
        shutil.rmtree(dest.parent)
        self.assertEqual(changed.read_bytes(), self.source.read_bytes())
        self.assertTrue(mobile.is_file())
        self.assertTrue((self.episode/'thumbnail.png').is_file())

    def test_missing_subtitles_and_unrecorded_master_stay_safe(self):
        with patch.multiple(archive_video, PROJECT=self.root, LIBRARY=self.exports):
            with patch.object(archive_video, 'register', side_effect=ValueError('ledger failed')):
                with self.assertRaisesRegex(ValueError, 'ledger failed'):
                    archive_video.archive(self.source, kit='youtube-kit')
            self.assertTrue(self.source.is_file())
            (self.episode/'captions.srt').write_text('no timestamps')
            with self.assertRaisesRegex(ValueError, 'SRT'):
                archive_video.archive(self.source, kit='youtube-kit')
            (self.episode/'captions.srt').unlink()
            with self.assertRaisesRegex(ValueError, 'captions.srt'):
                archive_video.archive(self.source, kit='youtube-kit')
            self.assertTrue(self.source.is_file())

    def test_default_archive_updates_ledger_before_retiring_duplicate(self):
        with patch.multiple(archive_video, PROJECT=self.root, LIBRARY=self.exports), \
                patch.multiple(series, HOME=self.root/'private', STATE=self.root/'private/series.json'):
            sha = digest(self.source)
            dest = archive_video.archive(self.source, kit='youtube-kit', episode='1', pillar='dev')
            self.assertEqual(dest, self.exports/'YouTube/yt-01.test/yt-01.test.mp4')
            self.assertEqual(sha, digest(dest))
            self.assertEqual((dest.parent/'caption-draft.txt').read_text(), 'A test.\n')
            self.assertFalse(self.source.exists())
            marker = json.loads((self.episode/'export-locations.json').read_text())['final.mp4']
            self.assertEqual(sha, marker['sha256'])
            self.assertTrue((self.episode/marker['export']).samefile(dest))
            self.assertTrue((self.root/'private/youtube/series.json').is_file())

    def test_proof_cleanup_preserves_modified_frames_and_external_files(self):
        proof = self.episode/'proof'
        proof.mkdir()
        generated = proof/'00000.jpg'
        changed = proof/'00001.jpg'
        linked = proof/'00002.jpg'
        generated.write_bytes(b'preview')
        changed.write_bytes(b'edited')
        linked.symlink_to(self.source)
        stamp = {generated.name: digest(generated), changed.name: digest(generated),
                 linked.name: digest(self.source), '../final.mp4': digest(self.source)}
        (proof/'.generated-frames.json').write_text(json.dumps(stamp))
        self.assertEqual(clear_proof_frames(self.episode), 0)
        (proof/'sheet-001.jpg').write_bytes(b'overview')
        self.assertEqual(clear_proof_frames(self.episode), 1)
        self.assertTrue(changed.is_file() and linked.is_symlink() and self.source.is_file())
        self.assertFalse(generated.exists())
