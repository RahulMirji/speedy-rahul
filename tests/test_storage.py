"""Local-only integration checks for the shared library and removable upload folders."""
import json
import os
from pathlib import Path
import shutil
import stat
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import archive_video
import series
import shared_assets
from release_folder import publish, retire_working_copy, clear_proof_frames, hide_silent_picture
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
        # These storage fixtures are arbitrary bytes. Real media is exercised below.
        check = patch('release_folder.check_master')
        check.start()
        self.addCleanup(check.stop)
        self.exports = self.root/'exports'
        (self.episode/'captions.srt').write_text('1\n00:00:00,000 --> 00:00:01,000\nA test.\n')
        (self.episode/'thumbnail.png').write_bytes(b'fixture cover')

    def test_facecam_can_skip_frame_extraction_and_keep_supplied_art(self):
        (self.episode/'thumbnail.png').unlink()
        (self.episode/'caption.txt').write_text('Reel caption')
        with patch('release_folder.subprocess.run') as extract:
            dest = publish(self.source, self.exports, 'insta-kit', 'facecam', frame_cover=False)
            self.assertEqual({f.name for f in dest.parent.iterdir()},
                             {'facecam.mp4', 'caption.txt', 'captions.srt'})
            (self.episode/'cover.jpg').write_bytes(b'approved artwork')
            with_art = publish(self.source, self.exports, 'insta-kit', 'facecam', frame_cover=False)
            self.assertEqual((with_art.parent/'thumbnail.jpg').read_bytes(), b'approved artwork')
            self.assertFalse((dest.parent/'thumbnail.jpg').exists())
            extract.assert_not_called()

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
            self.assertFalse((self.episode/'UPLOAD.mp4').is_symlink())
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
            self.assertTrue((self.episode/'UPLOAD.mp4').samefile(dest))
            self.assertTrue((self.root/'private/youtube/series.json').is_file())

    def test_upload_link_follows_revisions_without_writing_through_to_old_export(self):
        first = publish(self.source, self.exports, 'youtube-kit', 'test')
        original = first.read_bytes()
        retire_working_copy(self.source, first, self.root)
        link = self.episode/'UPLOAD.mp4'
        self.assertTrue(link.is_symlink() and link.samefile(first))
        self.assertFalse(os.path.isabs(os.readlink(link)))
        self.source.write_bytes(b'new version')
        second = publish(self.source, self.exports, 'youtube-kit', 'test')
        retire_working_copy(self.source, second, self.root)
        self.assertTrue(link.samefile(second))
        self.assertEqual(first.read_bytes(), original)

    def test_uploads_folder_survives_revision_gaps_and_missing_shortcuts(self):
        for kit, work, platform in [('youtube-kit', 'youtube', 'YouTube'),
                                    ('insta-kit', 'videos', 'Instagram')]:
            with self.subTest(kit=kit):
                shortcut = self.root/work/'00 - Uploads'
                def release(contents):
                    self.source.write_bytes(contents)
                    dest = publish(self.source, self.exports, kit, 'test')
                    self.assertTrue(shortcut.is_symlink())
                    self.assertFalse(os.path.isabs(os.readlink(shortcut)))
                    self.assertTrue(shortcut.samefile(self.exports/platform))
                    self.assertTrue((shortcut/dest.parent.name/dest.name).samefile(dest))
                    return dest
                first = release(b'one')
                second = release(b'two')
                self.assertEqual(second.parent.name, 'test - v2')
                shutil.rmtree(first.parent)
                shortcut.unlink()
                self.assertEqual(release(b'two'), second)
                third = release(b'three')
                self.assertEqual(third.parent.name, 'test - v3')
                self.assertEqual(second.read_bytes(), b'two')
                self.assertFalse(first.parent.exists())

    def test_uploads_folder_does_not_replace_conflicting_paths(self):
        shortcut = self.root/'youtube/00 - Uploads'
        shortcut.mkdir()
        (shortcut/'keep.txt').write_text('keep')
        with self.assertRaises(FileExistsError):
            publish(self.source, self.exports, 'youtube-kit', 'test')
        self.assertEqual((shortcut/'keep.txt').read_text(), 'keep')
        shortcut.rename(self.root/'unrelated')
        shortcut.symlink_to(self.root/'unrelated', target_is_directory=True)
        with self.assertRaises(FileExistsError):
            publish(self.source, self.exports, 'youtube-kit', 'test')
        self.assertTrue(shortcut.samefile(self.root/'unrelated'))
        self.assertTrue(self.source.is_file())
        self.assertFalse((self.exports/'YouTube/test').exists())

    def test_existing_upload_name_is_protected(self):
        dest = publish(self.source, self.exports, 'youtube-kit', 'test')
        link = self.episode/'UPLOAD.mp4'
        link.write_bytes(b'other file')
        with self.assertRaises(FileExistsError):
            retire_working_copy(self.source, dest, self.root)
        self.assertEqual(link.read_bytes(), b'other file')
        link.unlink()
        link.symlink_to(self.source)
        with self.assertRaises(FileExistsError):
            retire_working_copy(self.source, dest, self.root)
        self.assertTrue(link.samefile(self.source))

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


@unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'), 'Requires FFmpeg')
class ReleaseAudio(unittest.TestCase):
    def test_only_audible_master_is_offered_for_upload(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            folder = root/'youtube/test'
            folder.mkdir(parents=True)
            (folder/'captions.srt').write_text('1\n00:00:00,000 --> 00:00:00,400\nTest\n')
            picture, master = folder/'picture.mp4', folder/'final.mp4'
            def render(path, audio=None):
                inputs = ['-f', 'lavfi', '-i', audio] if audio else []
                subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'lavfi',
                                '-i', 'color=s=64x64:r=10', *inputs, '-t', '0.4',
                                '-c:v', 'mpeg4', '-c:a', 'aac', str(path)], check=True)
            def package(path):
                return publish(path, root/'exports', 'youtube-kit', 'test', frame_cover=False)
            render(picture)
            render(master, 'anullsrc')
            with self.assertRaisesRegex(ValueError, 'audio'):
                package(picture)
            with self.assertRaisesRegex(ValueError, 'audible'):
                package(master)
            self.assertFalse((root/'exports').exists())
            render(master, 'sine=frequency=330')
            dest = package(master)
            before = digest(picture)
            retire_working_copy(master, dest, root)
            self.assertTrue((folder/'UPLOAD.mp4').samefile(dest))
            self.assertTrue((root/'youtube/00 - Uploads/test/test.mp4').samefile(folder/'UPLOAD.mp4'))
            self.assertEqual(digest(picture), before)
            if sys.platform == 'darwin':
                self.assertTrue(picture.stat().st_flags & stat.UF_HIDDEN)
            picture.unlink()
            picture.symlink_to(dest)
            self.assertFalse(hide_silent_picture(folder))
            picture.unlink()
            shutil.copyfile(dest, picture)
            self.assertFalse(hide_silent_picture(folder))
