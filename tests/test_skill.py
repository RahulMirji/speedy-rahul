"""Offline checks. No voice credentials, private data, network or real episode required."""
from pathlib import Path
import contextlib
import hashlib
import io
import json
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import archive_video
import series
import studio
from motion import sync

class Ledger(unittest.TestCase):
    def setUp(self):
        folder=tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root=Path(folder.name)
        fake=patch.multiple(series, HOME=self.root, STATE=self.root/'series.json')
        fake.start()
        self.addCleanup(fake.stop)

    def record(self,n,pillar=None):
        return series.record(str(n),f'film {n}',pillar or series.read()['next']['pillar'],
                             f'{n}.mp4',hashlib.sha256(str(n).encode()).hexdigest())

    def test_two_cycles(self):
        order=[]
        for i in range(1,21):
            order.append(series.read()['next']['pillar'])
            self.record(i)
            self.assertEqual(series.read()['next']['episode'],i+1)
        self.assertEqual(order,series.ORDER*2)
        self.assertEqual(series.read()['remaining'],{'vibe':4,'dev':2,'systems':2,'ai':1,'fundamentals':1})
        self.assertEqual(series.read()['cycle'],3)
        self.assertEqual(series.read()['last']['title'],'film 20')

    def test_overrides_and_extras(self):
        series.pitch('A reproducible result')
        self.record(1,'systems')
        self.record(2,'systems')
        self.record(3,'systems')
        self.assertEqual(series.read()['completed'],2)
        self.assertEqual(series.read()['next']['idea'],'A reproducible result')
        for n in range(4,12):
            self.record(n)
        self.assertEqual(series.read()['cycle'],2)
        self.assertNotEqual(series.read()['next']['idea'],'A reproducible result')
        self.assertEqual(len(series.read()['history']),11)

    def test_archive_and_revision(self):
        source=self.root/'65.tool'/ 'final.mp4'
        source.parent.mkdir()
        (source.parent/'plan.json').write_text(json.dumps({'app':'Tool','series':{'id':'65','pillar':'dev'}}))
        source.write_bytes(b'verified file copy fixture')
        def copy(section='master',**kwargs):
            with contextlib.redirect_stderr(io.StringIO()):
                return archive_video.archive(source,section,self.root/'lib',**kwargs)
        original=copy()
        self.assertEqual(copy(),original)
        source.write_bytes(b'short export')
        copy('mobile')
        copy('sfx')
        second=copy(episode='65.tool-short')
        self.assertNotEqual(original,second)
        self.assertEqual(source.read_bytes(),second.read_bytes())
        copy(episode='66.other-name')
        self.assertEqual(len(series.read()['history']),1)
        self.assertEqual(len(series.read()['last']['versions']),2)
        self.assertEqual(series.read()['next']['pillar'],'vibe')
        self.assertEqual(series.read()['completed'],1)
        self.record(66)
        source.write_bytes(b'another revision')
        copy()
        self.assertEqual(series.read()['last']['id'],'66')
        self.assertEqual(series.read()['completed'],2)
        (source.parent/'plan.json').write_text('{"rehearsal":true}')
        source.write_bytes(b'rehearsal')
        copy(episode='67')
        self.assertEqual(series.read()['completed'],2)
        with self.assertRaises(FileNotFoundError):
            archive_video.archive(self.root/'missing.mp4',library=self.root/'lib')
        self.assertEqual(series.read()['completed'],2)

    def test_baseline_and_recovery(self):
        series.record('64','Previous','ai','64.mp4','a',baseline=True)
        self.assertEqual(series.read()['next']['episode'],65)
        self.assertEqual(series.read()['completed'],0)
        old=series.STATE.read_bytes()
        with self.assertRaises(ValueError):
            self.record(65,'unknown')
        self.assertEqual(old,series.STATE.read_bytes())

class Studio(unittest.TestCase):
    def test_brief_and_caption_coverage(self):
        data=json.loads((ROOT/'assets/studio/example.json').read_text())
        chapters=studio.build(data)
        self.assertEqual([s['text'] for s in studio.script_from({'app':'demo','chapters':chapters})],
                         [row['line'] for row in data['shots']])
        for row,c in zip(data['shots'],chapters):
            focus=next(b for b in c['beats'] if b['id']==c['visual']['cue'])
            self.assertEqual(studio.norm(row['cue']),studio.norm(focus['say'].split()[focus['hit']]))
        self.assertEqual(chapters[1]['visual']['count'],2)
        data['shots'][0]['cue']='unspoken'
        with self.assertRaises(ValueError):
            studio.build(data)

    def test_example_outcome(self):
        attempts=[42,42]
        self.assertEqual(len([order for order in attempts]),2)
        tickets={}
        responses=[tickets.setdefault(order,len(tickets)+1) for order in attempts]
        self.assertEqual(responses,[1,1])
        self.assertEqual(len(tickets),1)

    def test_travel_timing(self):
        for cue in [0,1.72]:
            v={'mode':'request','count':2,'cue':'action'}
            s={'fps':30,'frames':66,'visuals':[v],
               'beats':[dict(id='action',chapter=0,start=0,at=cue,end=2.2)],
               'fx':[dict(id='action',kind='ok',time=cue,db=-23)]}
            sync(s)
            flights=s['visuals'][0]['flights']
            self.assertEqual(len(flights),2)
            self.assertTrue(all(0<=cue+a<cue+b<2.2 for a,b in flights))
            self.assertEqual([cue+b for a,b in flights],[event['time'] for event in s['fx']])
            self.assertTrue(all(0<=f<66 for f in s['inspectFrames']))
            self.assertNotIn('flights',v)

    def test_3d_only_for_new_reels(self):
        for mode in ('phone','proof'):
            for file in ('still.png','recording.mp4'):
                shot=dict(line='Tap here.',mode=mode,file=file,region=[.2,.5,.3,.1])
                brief=dict(pillar='dev',shots=[shot,dict(line='Done.')])
                with self.assertRaisesRegex(ValueError,'3D scenes'):
                    studio.build(brief)
                wide=studio.build(dict(brief,kit='youtube-kit'))
                self.assertEqual(wide[0]['visual']['file'],file)

    def test_plain_text_and_proof_errors(self):
        for pillar in series.TARGET:
            chapters=studio.build(dict(pillar=pillar,shots=[{'line':'Run the test.'},{'line':'Follow for more.'}]))
            self.assertEqual(chapters[0]['visual']['mode'],'key')
            self.assertTrue(chapters[1]['beats'][0]['follow'])
        for item in [dict(mode='phone',region=[0,0,.5,.5]),dict(mode='proof'),dict(mode='request',count=0)]:
            with self.assertRaises(ValueError):
                studio.build(dict(pillar='dev',shots=[dict(line='Try it.',**item),dict(line='Done.')]))

if __name__=='__main__':
    unittest.main()
