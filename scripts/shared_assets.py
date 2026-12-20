"""One local, versioned asset library for both Speedy Rahul kits."""
import argparse
import fcntl
import hashlib
import json
import os
import re
import shutil
import tempfile
import urllib.parse
import urllib.request
from contextlib import contextmanager
from pathlib import Path

from series import PROJECT

KINDS = {'logos','fonts','icons','portraits','illustrations','images','sfx',
         'music','3d-models','textures','backgrounds','video','runtime','components'}
MANIFEST = 'assets-manifest.json'


def digest(path):
    h = hashlib.sha256()
    with Path(path).open('rb') as src:
        for chunk in iter(lambda: src.read(1024 * 1024), b''):
            h.update(chunk)
    return h.hexdigest()


def write_json(path, obj):
    with tempfile.NamedTemporaryFile('w', dir=path.parent, delete=False) as f:
        json.dump(obj, f, indent=2, ensure_ascii=False)
        f.write('\n')
        f.flush()
        os.fsync(f.fileno())
    os.replace(f.name, path)


def read(path, default):
    return json.loads(path.read_text()) if path.exists() else default


def validate_key(key):
    parts = key.split('/')
    if '\\' in key or any(ord(c)<32 for c in key) or len(parts) != 2 or parts[0] not in KINDS or not parts[1] or parts[1] in {'.','..'}:
        raise ValueError('Use a kind and a flat filename such as logos/meta.svg')
    return key


def download(url, dest):
    if urllib.parse.urlparse(url).scheme != 'https':
        raise ValueError('Use an official HTTPS asset URL')
    types = {'.png':b'\x89PNG', '.jpg':b'\xff\xd8', '.jpeg':b'\xff\xd8', '.svg':b'<svg',
             '.woff2':b'wOF2', '.woff':b'wOFF', '.ttf':b'\x00\x01\x00\x00', '.otf':b'OTTO',
             '.webp':b'RIFF', '.glb':b'glTF', '.wav':b'RIFF', '.gif':b'GIF8'}
    ext = dest.suffix.lower()
    if ext not in types:
        raise ValueError('Review other file formats locally, then import with --source')
    with urllib.request.urlopen(url, timeout=30) as response:
        if urllib.parse.urlparse(response.geturl()).scheme != 'https':
            raise ValueError('Refusing insecure redirect')
        data = response.read(32 * 1024 * 1024 + 1)
    if len(data) > 32 * 1024 * 1024:
        raise ValueError('Import large assets locally after review')
    if ext == '.svg':
        from xml.etree import ElementTree as ET
        if re.search(br'<!DOCTYPE|<!ENTITY', data, re.I):
            raise ValueError('Unexpected SVG declaration')
        root = ET.fromstring(data)
        if root.tag.split('}')[-1] != 'svg':
            raise ValueError('Expected SVG artwork')
        for node in root.iter():
            if node.tag.split('}')[-1].lower() in ('script','foreignobject'):
                raise ValueError('Active SVG content')
            for key, value in node.attrib.items():
                k = key.split('}')[-1].lower()
                if k.startswith('on') or (k in ('href','src') and not value.startswith('#')):
                    raise ValueError('Active or external SVG reference')
        if re.search(br'@import|url\(\s*[^#\s]',data,re.I):
            raise ValueError('External SVG dependency')
    elif not data.startswith(types[ext]):
        raise ValueError('File bytes do not match asset extension')
    dest.write_bytes(data)


class Library:
    def __init__(self, root=PROJECT):
        self.root = Path(root).resolve()
        self.base = self.root / 'shared'
        self.store = self.base / 'assets'
        self.catalog = self.base / 'catalog.json'

    @contextmanager
    def locked(self):
        self.base.mkdir(parents=True, exist_ok=True)
        with (self.base/'.assets.lock').open('a') as fd:
            fcntl.flock(fd, fcntl.LOCK_EX)
            self.data = read(self.catalog, {'version':2, 'assets':{}})
            self.rows = self.data['assets']
            self.alias = self.data.setdefault('aliases', {})
            self.by_hash = {r['sha256']:k for k,r in self.rows.items()}
            self.dirty = False
            try:
                yield self
            finally:
                self.flush()

    def flush(self):
        if self.dirty:
            self.data['version'] = 2
            write_json(self.catalog, self.data)
            self.dirty = False

    def checked(self, key):
        key = self.alias.get(validate_key(key),key)
        row = self.rows[key]
        path = self.root / row['path']
        if self.store.resolve() not in path.resolve().parents or not path.is_file():
            raise ValueError('Asset missing or outside library: '+key)
        if digest(path) != row['sha256']:
            raise ValueError('Asset checksum failed: '+key)
        return path

    def obtain(self, key, source=None, url=None, license_note=None):
        """Exact keys hit first. An explicitly supplied different source is a new version."""
        validate_key(key)
        if source is None:
            if key in self.rows or key in self.alias:
                self.checked(key)
                return self.alias.get(key,key)
            if not url:
                raise KeyError('Supply an approved URL or local source for '+key)
            with tempfile.TemporaryDirectory(dir=self.base) as tmp:
                temp = Path(tmp)/Path(key).name
                download(url,temp)
                return self.obtain(key,temp,url,license_note)
        src = Path(source).resolve(strict=True)
        if not src.is_file() or not src.stat().st_size:
            raise ValueError('Empty or invalid asset')
        sha = digest(src)
        if sha in self.by_hash:
            existing = self.by_hash[sha]
            self.checked(existing)
            if key != existing and key not in self.rows and key not in self.alias:
                self.alias[key] = existing
                self.dirty = True
            row = self.rows[existing]
            if url and not row.get('source_url'):
                row['source_url'] = url
                self.dirty = True
            if license_note and (not row.get('license') or row['license'].startswith('Unknown')):
                row['license'] = license_note
                self.dirty = True
            return existing
        dst = self.store / key
        if key in self.rows or key in self.alias or (dst.exists() and digest(dst)!=sha):
            dst = dst.with_name(dst.stem+'-'+sha[:12]+dst.suffix)
            key = dst.relative_to(self.store).as_posix()
        dst.parent.mkdir(parents=True,exist_ok=True)
        if self.store.resolve() not in dst.resolve().parents or dst.is_symlink():
            raise ValueError('Invalid asset destination')
        if not dst.exists():
            with tempfile.NamedTemporaryFile(dir=dst.parent,delete=False) as tmp:
                with src.open('rb') as f:
                    shutil.copyfileobj(f,tmp)
            tmp_path = Path(tmp.name)
            try:
                if digest(tmp_path)!=sha:
                    raise OSError('Incomplete asset import')
                tmp_path.chmod(0o444)
                os.link(tmp_path,dst)
            finally:
                tmp_path.unlink(missing_ok=True)
        if digest(dst)!=sha:
            raise ValueError('Version conflict, keep both originals for review')
        origin = str(src.relative_to(self.root)) if self.root in src.parents else src.name
        self.rows[key] = dict(kind=key.split('/')[0], path=dst.relative_to(self.root).as_posix(),
                              sha256=sha,origins=[url or origin],source_url=url,
                              license=license_note or 'Unknown. Verify rights before use.')
        self.by_hash[sha] = key
        self.dirty = True
        return key

    def link(self, project, relative, key, migrate=False):
        """Keep historical filenames. Never write through a link to a shared original."""
        project = Path(project).resolve()
        rel = Path(relative)
        if rel.is_absolute() or '..' in rel.parts or rel.name in ('',MANIFEST):
            raise ValueError('Choose an episode-relative filename')
        dst = project/rel
        src = self.checked(key)
        if project not in dst.parent.resolve().parents and project!=dst.parent.resolve():
            raise ValueError('Destination leaves episode')
        exports = self.root/'exports'
        if project==self.root or self.base in project.parents or project==self.base or project==exports or exports in project.parents:
            raise ValueError('Choose an episode folder')
        dst.parent.mkdir(parents=True,exist_ok=True)
        sha = self.rows[self.alias.get(key,key)]['sha256']
        mf = project/MANIFEST
        if mf.is_symlink():raise ValueError('Manifest must be local')
        manifest = read(mf,{'version':1,'assets':{}})
        old = manifest['assets'].get(rel.as_posix())
        if old and old['sha256']!=sha:
            raise ValueError('This episode already pins a different version')
        if src==dst:raise ValueError('Refusing to replace an original')
        if dst.is_symlink():
            if dst.resolve()!=src.resolve():
                raise ValueError('Different existing link: '+str(dst))
        else:
            if dst.exists() and (not migrate or digest(dst)!=sha):
                raise ValueError('Existing project asset: '+str(dst))
            self.flush()
            with tempfile.TemporaryDirectory(dir=dst.parent) as tmp:
                link = Path(tmp)/'link'
                link.symlink_to(os.path.relpath(src,dst.parent))
                os.replace(link,dst)
            if digest(dst)!=sha:
                raise OSError('Link check failed: '+str(dst))
        manifest['assets'][rel.as_posix()] = dict(key=key,sha256=sha)
        write_json(mf,manifest)
        return dst

    def verify(self,project):
        folder = Path(project).resolve()
        needed = read(folder/MANIFEST,{'assets':{}})['assets']
        for rel,item in needed.items():
            path = folder/rel
            if not path.is_symlink() or path.resolve()!=self.checked(item['key']).resolve() or digest(path)!=item['sha256']:
                raise ValueError('Broken shared asset link: '+str(path))
        return len(needed)


def attach(folder, relative, kind, source, name=None):
    with Library().locked() as lib:
        key = lib.obtain(kind+'/'+(name or Path(source).name),source)
        return lib.link(folder, relative, key)


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('action',choices=['find','use','verify','add','audit'])
    ap.add_argument('key',nargs='?',default='')
    ap.add_argument('--root',type=Path,default=PROJECT)
    ap.add_argument('--project',type=Path)
    ap.add_argument('--as',dest='relative')
    ap.add_argument('--source',type=Path)
    ap.add_argument('--url')
    ap.add_argument('--license')
    a=ap.parse_args()
    with Library(a.root).locked() as lib:
        if a.action=='find':
            for k in sorted(set(lib.rows)|set(lib.alias)):
                if a.key.lower() in k.lower():
                    print(k,lib.alias.get(k,''))
        elif a.action=='verify':
            if not a.project:
                ap.error('verify needs --project')
            print(lib.verify(a.project),'verified project links')
        elif a.action=='audit':
            for key in list(lib.rows)+list(lib.alias):
                lib.checked(key)
            print(len(lib.rows),'verified originals')
        else:
            if a.action=='use' and not (a.project and a.relative):
                ap.error('use needs --project and --as')
            key=lib.obtain(a.key,a.source,a.url,a.license)
            print(lib.link(a.project,a.relative,key) if a.action=='use' else key)


if __name__=='__main__':
    main()
