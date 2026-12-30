"""Build one self-contained upload folder for each distinct approved cut."""
from pathlib import Path
import fcntl
import os
import shutil
import stat
import subprocess
import tempfile
import re
from products import check_master
from shared_assets import digest, read, write_json

PLATFORM={'youtube-kit':'YouTube','insta-kit':'Instagram'}
WORKSPACE={'youtube-kit':'youtube','insta-kit':'videos'}


def ensure_uploads_folder(exports, kit):
    """Expose all revisions in the project's file picker without copying any media."""
    exports = Path(exports).absolute()
    workspace = exports.parent/WORKSPACE[kit]
    platform = exports/PLATFORM[kit]
    if workspace.is_symlink() or platform.is_symlink():
        raise ValueError('Workspace and platform folders must be real directories')
    platform.mkdir(exist_ok=True, parents=True)
    workspace.mkdir(exist_ok=True, parents=True)
    shortcut = workspace/'00 - Uploads'
    try:
        shortcut.symlink_to(os.path.relpath(platform, workspace), target_is_directory=True)
    except FileExistsError:
        # Preserve user files, folders and links pointing elsewhere.
        if not shortcut.is_symlink() or not shortcut.is_dir() or not shortcut.samefile(platform):
            raise FileExistsError(f'Cannot create upload shortcut at {shortcut}. Existing item left intact.')
    if not shortcut.samefile(platform):
        raise ValueError('Upload shortcut does not resolve to the platform export folder')
    return shortcut


def companion_files(folder):
    locations = [folder/'public', folder]
    def pick(*names):
        for base in locations:
            if base.is_dir():
                files={p.name.lower():p for p in base.iterdir() if p.is_file() and p.stat().st_size}
                for name in names:
                    if name.lower() in files:
                        return files[name.lower()]
    result={}
    for key, names in {
        'captions':('captions.srt','YouTube-English.srt','subtitles.srt'),
        'thumbnail':('thumbnail.png','thumbnail.jpg','cover.jpg','cover.png','thumb.jpg','thumbnail.jpeg','cover.jpeg'),
        'caption':('Instagram-caption.txt','Facebook-caption.txt','caption.txt','post.txt','description.txt'),
        'thumbnail-alt':('thumbnail-alt.png','thumbnail-alt.jpg'),
        'upload':('upload.txt',),'title':('title.txt',),'chapters':('chapters.txt','youtube-chapters.txt'),
        'pinned-comment':('pinned-comment.txt',),'script':('script.md',),
        'title-options':('title-options.txt',),'challenge':('challenge.txt',),
        'scores':('scores.csv',),'setup-guide':('setup-guide.pdf','setup-guide.md','setup-guide.txt')
    }.items():
        p=pick(*names)
        if p:
            result[key+p.suffix.lower()]=p
    for base in locations:
        if not base.is_dir():continue
        for p in sorted(base.glob('*-caption.txt')):
            if p.stat().st_size:result.setdefault('caption.txt',p)
    return result


def check_files(folder, expected):
    return folder.is_dir() and not folder.is_symlink() and all(
        not (folder/name).is_symlink() and (folder/name).is_file() and digest(folder/name)==sha
        for name,sha in expected.items())


def publish(source, exports, kit, stem, section='master', *, frame_cover=True):
    source=Path(source).absolute()
    exports=Path(exports).resolve()
    if not source.is_file() or source.is_symlink() or not source.stat().st_size:
        raise ValueError('Expected a regular video file')
    if source.suffix.lower() not in ('.mp4','.mov','.m4v') or not stem or Path(stem).name!=stem or stem in ('.','..'):
        raise ValueError('Invalid movie or release name')
    if Path(source).resolve().parent == exports or exports in source.resolve().parents:
        raise ValueError('Use the working render as input. Existing export folders are protected.')
    check_master(source)
    platform=exports/PLATFORM[kit]
    stem+=dict(master='',mobile=' - mobile',sfx=' - sound edit')[section]
    sha=digest(source)
    parts=companion_files(source.parent)
    if 'captions.srt' not in parts:
        raise ValueError('Prepare captions.srt next to the working movie or in public/')
    lines=parts['captions.srt'].read_text(encoding='utf-8-sig').splitlines()
    if not any(re.match(r'^\d{2}:\d\d:\d\d[,.]\d{3}\s+-->\s+\d{2}:\d\d:\d\d[,.]\d{3}',s.strip()) for s in lines):
        raise ValueError('Missing SRT timings. Keep the working render.')
    ensure_uploads_folder(exports, kit)
    with tempfile.TemporaryDirectory(prefix='.packing-',dir=platform) as temp:
        temp=Path(temp)
        if frame_cover and not any(name.startswith('thumbnail.') for name in parts):
            # Preserve a usable cover on a first pass even when artwork is pending.
            still=temp/'thumbnail.jpg'
            subprocess.run(['ffmpeg','-nostdin','-v','error','-threads','1','-filter_threads','1',
                            '-i',str(source),'-vf','thumbnail=30','-frames:v','1','-q:v','2',str(still)],check=True)
            if not still.is_file() or not still.stat().st_size:raise ValueError('Missing cover')
            parts[still.name]=still
            print('Used a frame cover. Inspect it before upload.')
        if 'caption.txt' not in parts:
            draft=temp/'caption-draft.txt'
            text=' '.join(s.strip() for s in lines if not s.strip().isdigit() and '-->' not in s and s.strip())
            if not text:raise ValueError('No subtitle text for a draft post')
            print('Used caption-draft.txt. Review the post text before upload.')
            draft.write_text(re.split(r'(?<=[.!?])\s+',text,1)[0][:350].strip()+'\n')
            parts[draft.name]=draft
        hashes={name:digest(path) for name,path in parts.items()}
        for name,path in parts.items():
            if path.parent!=temp:shutil.copy2(path,temp/name)
        with (platform.parent.parent/'.speedy-release.lock').open('a') as lock:
            fcntl.flock(lock,fcntl.LOCK_EX)
            # Earlier releases may have been removed after upload. Check surviving
            # revisions before assigning a number, even when the original is gone.
            revision = re.compile(re.escape(stem) + r' - v([1-9][0-9]*)')
            versions = {1}
            for entry in platform.iterdir():
                match = revision.fullmatch(entry.name)
                if match:
                    versions.add(int(match[1]))
            for version in sorted(versions) + [max(versions)+1]:
                label=stem if version==1 else f'{stem} - v{version}'
                folder=platform/label
                name=label+source.suffix.lower()
                expected={**hashes,name:sha}
                if not folder.exists() and not folder.is_symlink():
                    if version < max(versions):
                        continue
                    break
                if check_files(folder,expected):return folder/name
            else:
                raise FileExistsError('Another release appeared during packaging. Retry with the same master.')
            shutil.copy2(source,temp/name)
            if not check_files(temp,expected):
                raise OSError('Upload package did not verify. Keep working files.')
            os.rename(temp,folder)
            if not check_files(folder,expected):
                raise OSError('Export verification failed. Keep working files.')
            return folder/name


def hide_silent_picture(episode):
    """Keep the mux input at its build path, out of Finder and Mac file pickers."""
    picture = Path(episode)/'picture.mp4'
    if not hasattr(os, 'chflags') or not hasattr(stat, 'UF_HIDDEN') or picture.is_symlink() or not picture.is_file():
        return False
    info = picture.stat()
    if info.st_nlink != 1 or info.st_flags & stat.UF_HIDDEN:
        return False
    probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type',
                            '-of', 'default=nw=1:nk=1', str(picture)], capture_output=True, text=True)
    if probe.returncode or probe.stdout.split() != ['video']:
        return False
    current = picture.lstat()
    if not os.path.samestat(info, current) or current.st_ctime_ns != info.st_ctime_ns:
        return False
    os.chflags(picture, info.st_flags | stat.UF_HIDDEN, follow_symlinks=False)
    return True


def link_upload(episode, dest, previous=None):
    """Point the episode's upload shortcut at an already verified master."""
    shortcut = Path(episode)/'UPLOAD.mp4'
    target = os.path.relpath(dest, episode)
    if not shortcut.is_symlink():
        # symlink_to fails safely if a real file already occupies the name.
        shortcut.symlink_to(target)
    elif os.readlink(shortcut) != target:
        if os.readlink(shortcut) != previous:
            raise FileExistsError(f'Unmanaged shortcut at {shortcut}')
        with tempfile.TemporaryDirectory(dir=episode, prefix='.upload-') as tmp:
            staged = Path(tmp)/shortcut.name
            staged.symlink_to(target)
            staged.replace(shortcut)
    if not shortcut.samefile(dest):
        raise ValueError('Upload shortcut does not resolve to the verified export')
    return shortcut


def retire_working_copy(source, dest, project):
    """Only retire the generated staging file after the release and ledger succeed."""
    src=Path(source).absolute()
    dest=Path(dest).absolute()
    project=Path(project).resolve()
    if src.is_symlink() or src.name!='final.mp4' or src.parent.resolve()!=src.parent:
        return
    if not any((project/k) in src.parent.parents for k in ('videos','youtube')):return
    if (project/'exports') not in dest.resolve().parents or dest.is_symlink() or dest==src or dest.samefile(src):
        raise ValueError('Missing independent export')
    sha=digest(dest)
    if sha!=digest(src):raise ValueError('Working render changed. Keeping both files.')
    marker=src.parent/'export-locations.json'
    entries=read(marker,{})
    previous = entries.get(src.name, {}).get('export')
    if src.name in entries and entries[src.name].get('sha256')!=sha:
        prior=entries[src.name]
        entries.setdefault('revision-'+prior['sha256'],prior)
    entries[src.name]=dict(export=os.path.relpath(dest,src.parent),sha256=sha)
    link_upload(src.parent, dest, previous)
    hide_silent_picture(src.parent)
    write_json(marker,entries)
    if not src.is_symlink() and digest(src)==sha and digest(dest)==sha:
        src.unlink()


def clear_proof_frames(episode):
    """Retain the contact sheets, index and any image edited since the last proof."""
    folder = Path(episode)/'proof'
    stamp = folder/'.generated-frames.json'
    if folder.is_symlink() or stamp.is_symlink() or not stamp.is_file():
        return 0
    if not any(p.is_file() and p.stat().st_size for p in folder.glob('sheet-*.jpg')):
        return 0
    recorded = read(stamp, {})
    count = 0
    for name, sha in recorded.items():
        if not re.fullmatch(r'[0-9]{5}\.jpg', name):
            continue
        frame = folder/name
        if (not frame.is_symlink() and frame.is_file() and frame.stat().st_nlink == 1
                and digest(frame) == sha):
            frame.unlink()
            count += 1
    stamp.unlink()
    return count
