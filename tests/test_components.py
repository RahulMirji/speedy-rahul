"""No network, media generation, paid services or real library writes."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'scripts'))
import components
import motion
import studio
from shared_assets import Library


class Components(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.lib = Library(self.root)
        with self.lib.locked() as lib:
            components.sync(lib)

    def test_search_and_host(self):
        with self.lib.locked() as lib:
            for q, first in [('phone ram','lpddr-v1'), ('SO-DIMM','sodimm-v1'),
                             ('speaker','woofer-v1'), ('rack server','rack-1u-v1')]:
                self.assertEqual(components.search(lib,q)['components'][0]['id'],first)
            self.assertEqual(components.search(lib,'microscope')['status'],'research')
            (lib.base/'components').mkdir()
            (lib.base/'components/microscope.js').touch()
            self.assertEqual(components.search(lib,'microscope')['status'],'inspect')
            self.assertEqual(len(components.search(lib,'RAM')['components']),2)

    def test_registration_and_pin_across_kits(self):
        src=self.root/'new.js'
        src.write_text('export const version = 1')
        card=dict(components.bundled()[1],id='instrument-v1',aliases=['new instrument'])
        with self.lib.locked() as lib:
            components.register(lib,card,src)
        a=self.root/'videos/a'
        b=self.root/'youtube/b'
        with self.lib.locked() as lib:
            before=len(lib.rows)
            components.sync(lib)
            self.assertEqual(components.search(lib,'new instrument')['components'][0]['id'],card['id'])
            for project in (a,b):
                keys=components.pin(lib,project,[card['id'],card['id']])
                self.assertEqual(keys,['workbench-v1','instrument-v1'])
                self.assertEqual(lib.verify(project),2)
            self.assertEqual(len(lib.rows),before)
            link=Path('components/instrument-v1.js')
            self.assertEqual((a/link).resolve(),(b/link).resolve())
            src.write_text('export const version = 2')
            with self.assertRaisesRegex(ValueError,'Immutable'):
                components.register(lib,card,src)
            components.register(lib,dict(card,id='instrument-v2'),src)
            self.assertIn('version = 1',(a/link).read_text())
            self.assertEqual(lib.verify(b),2)

    def test_missing_proof_and_unsafe_ids(self):
        card=components.bundled()[1]
        for bad in [dict(id='../new'),dict(requires=['../outside']),dict(review={}),
                    dict(license='Unknown'),dict(sources=[]),dict(contact=0)]:
            with self.assertRaises(ValueError):
                components.validate(dict(card,**bad))
        with self.assertRaises(ValueError):
            components.dependencies({'a':{'card':{'requires':['a']}}},['a'])

    def test_checksum_fail_closed(self):
        with self.lib.locked() as lib:
            src=lib.checked(components.check(lib,'woofer-v1')['key'])
            src.chmod(0o644)
            src.write_text('changed')
            with self.assertRaisesRegex(ValueError,'checksum'):
                components.pin(lib,self.root/'videos/c',['woofer-v1'])

    def test_physical_vs_logical(self):
        for line,name in [('Insert the SO-DIMM.','sodimm-v1'),
                          ('Expose the LPDDR5 contacts.','lpddr-v1'),
                          ('Pull the drive tray.','rack-1u-v1'),
                          ('Watch the speaker cone vibrate.','woofer-v1')]:
            self.assertEqual(studio.named_part(line),name)
        for word in ['weights','layer','RAM','memory','SSD','GPU']:
            self.assertNotEqual(studio.guess(word,'ai',0),'chip')
        with self.assertRaisesRegex(ValueError,'resolve the host'):
            studio.build(dict(pillar='ai',shots=[dict(line='Look at RAM.'),dict(line='Done.')]))

    def test_contact_and_hold(self):
        score=dict(fps=30,frames=90,visuals=[dict(mode='part',cue='x',contact=.52)],
                   beats=[dict(id='x',chapter=0,start=0,at=1.31,end=3)],
                   fx=[dict(id='x',kind='tap',time=1.31)])
        motion.sync(score)
        offset,duration=score['visuals'][0]['travel']
        self.assertAlmostEqual(offset+.52*duration,0)
        self.assertLessEqual(1.31+offset+duration,2.6)
        self.assertTrue(set(range(38,41)).issubset(score['inspectFrames']))
        score['beats'][0]['at']=.03
        motion.sync(score)
        self.assertAlmostEqual(score['fx'][0]['time'],.52*score['visuals'][0]['travel'][1])
        score['beats'][0]['end']=.38
        with self.assertRaisesRegex(ValueError,'settle'):
            motion.sync(score)

    def test_studio_linking_in_both_formats(self):
        # Tiny local runtime fixture. Never start Chrome or install npm dependencies.
        runtime=self.root/'three'
        for file in ['build/three.module.js','build/three.core.js','LICENSE',
                     'examples/jsm/geometries/RoundedBoxGeometry.js',
                     'examples/jsm/environments/RoomEnvironment.js']:
            (runtime/file).parent.mkdir(exist_ok=True,parents=True)
            (runtime/file).write_text(file)
        (runtime/'package.json').write_text(json.dumps(dict(version=studio.THREE)))
        brief=self.root/'brief.json'
        brief.write_text(json.dumps(dict(topic='Asset check',pillar='systems',rehearsal=True,
            shots=[dict(line='Insert the SO-DIMM.'),dict(line='Pull the drive tray.',options={'bay':2})])))
        env=dict(os.environ,SPEEDY_RAHUL_ROOT=str(self.root),SPEEDY_RAHUL_HOME=str(self.root/'private'))
        for kit in ['insta-kit','youtube-kit']:
            project=self.root/kit/'1.demo'
            project.parent.mkdir()
            cmd=[sys.executable,str(ROOT/'scripts/studio.py'),str(project),str(brief),
                 '--kit',kit,'--three',str(runtime)]
            proc=subprocess.run(cmd,env=env,capture_output=True,text=True)
            self.assertEqual(proc.returncode,0,proc.stderr)
            plan=json.loads((project/'plan.json').read_text())
            self.assertEqual(plan.get('kit','insta-kit'),kit)
            self.assertEqual(plan['chapters'][1]['visual']['options'],{'bay':2})
            self.assertEqual(plan['chapters'][0]['visual']['contact'],.89)
            self.assertTrue((project/'components/rack-1u-v1.js').is_symlink())
            self.assertFalse((project/'components/woofer-v1.js').exists())
            with self.lib.locked() as lib:
                self.assertGreater(lib.verify(project),3)


if __name__=='__main__':
    unittest.main()
