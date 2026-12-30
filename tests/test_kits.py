"""Exercise production logic with temporary data and no paid speech calls."""
import contextlib
import io
import json
from pathlib import Path
import re
import sys
import tempfile
import unittest
from unittest.mock import patch
import wave

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import archive_video
import produce
import series
import studio
import widescreen

class Kits(unittest.TestCase):
    def setUp(self):
        tmp=tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base=Path(tmp.name)
        patches=patch.multiple(series,HOME=self.base/'private',STATE=self.base/'private/series.json')
        patches.start()
        self.addCleanup(patches.stop)

    def test_series_and_library_isolation(self):
        # The same ID may be in both series.
        root=self.base/'library'
        src=self.base/'01.ticket'/'final.mp4'
        src.parent.mkdir()
        src.write_bytes(b'fixture for the short master')
        plan=dict(app='Ticket',series=dict(id='1',pillar='dev'))
        (src.parent/'plan.json').write_text(json.dumps(plan))
        with contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(archive_video.archive(src,library=root).parent,root)
            before=series.STATE.read_bytes()
            plan.update(kit='youtube-kit',series=dict(id='1',pillar='models'))
            (src.parent/'plan.json').write_text(json.dumps(plan))
            src.write_bytes(b'different long version')
            dest=archive_video.archive(src,library=root)
            self.assertEqual(dest.parent,root/'YouTube')
            self.assertEqual(dest.read_bytes(),src.read_bytes())
            self.assertEqual(archive_video.archive(src,library=root),dest)
            src.write_bytes(b'revision')
            archive_video.archive(src,library=root)
            with self.assertRaises(ValueError):
                archive_video.archive(src,library=root,kit='insta-kit')
        with series.series_for('youtube-kit'):
            self.assertEqual(len(series.read()['last']['versions']),2)
            self.assertEqual(series.read()['next']['episode'],2)
            series.pitch('Long episode only')
            for i in range(2,11):
                series.record(str(i),str(i),series.read()['next']['pillar'],'test.mp4',str(i))
            self.assertEqual(series.read()['remaining'],series.YOUTUBE_TARGET)
        self.assertEqual(before,series.STATE.read_bytes())
        self.assertEqual(series.state_path(),series.STATE)
        self.assertEqual(series.read()['completed'],1)
        with self.assertRaises(ValueError):
            with series.series_for('x-kit'):
                pass

    def test_early_youtube_release_keeps_mix_and_resumes_rotation(self):
        with series.series_for('youtube-kit'):
            series.record('1','Local model','models','pilot.mp4','pilot')
            before=series.read()
            self.assertEqual(before['next']['pillar'],'models')
            selected=series.pitch('Trending repo today','repos')
            self.assertEqual(selected['remaining'],before['remaining'])
            self.assertEqual(selected['next']['pillar'],'repos')
            self.assertEqual(series.read()['order'][0],'repos')
            series.record('2','Trending repo today','repos','second.mp4','second')
            self.assertEqual(series.read()['last']['pitch'],'Trending repo today')
            self.assertEqual(series.read()['next']['pillar'],'models')
            self.assertNotIn('pitch_pillar',series.read())
            for i in range(3,11):
                series.record(str(i),str(i),series.read()['next']['pillar'],'test.mp4',str(i))
            self.assertEqual(series.Counter(r['pillar'] for r in series.read()['history']),series.YOUTUBE_TARGET)
        self.assertFalse(series.STATE.exists())

    def test_pitch_replacement_and_full_category(self):
        with series.series_for('youtube-kit'):
            series.pitch('Breaking repo','repos')
            self.assertEqual(series.pitch('Back to the regular idea')['next']['pillar'],'models')
            series.pitch('Trending repo','repos')
            series.record('1','Repo','repos','repo.mp4','first')
            series.record('2','Repo','repos','test.mp4','2')
            before=series.state_path().read_bytes()
            with self.assertRaises(ValueError):
                series.pitch('Third repo','repos')
            self.assertEqual(before,series.state_path().read_bytes())
        with self.assertRaises(ValueError):
            series.pitch('Accidental Reel override','models')

    def test_tutorial_checks_use_the_spoken_cue(self):
        brief={'tutorial':True,'pillar':'dev','omitSubscribe':True,'shots':[
            dict(line='Here is Playwright.',cue='Playwright',milestone='tool',section='Tool'),
            dict(line='The receipt failed.',cue='failed',milestone='result',section='Proof'),
            dict(line='Open your terminal.',cue='terminal',milestone='setup',section='Setup')]}
        plan={'chapters':studio.build(brief)}
        widescreen.prepare(brief,plan)
        with contextlib.redirect_stdout(io.StringIO()):
            widescreen.estimate(self.base,plan,180)
        estimate=produce.load(self.base/'youtube-estimate.json')
        self.assertEqual(estimate['tutorialSeconds'],dict(tool=.667,result=1.667,setup=2.667))
        beats=[dict(ch['beats'][0],chapter=i,start=t,at=t+2)
               for i,(ch,t) in enumerate(zip(plan['chapters'],[0,15,36]))]
        score=dict(duration=70,beats=beats)
        report=widescreen.timeline(plan,score)
        self.assertEqual(report['tutorialSeconds'],dict(tool=2,result=17,setup=38))
        self.assertEqual(report['warnings'],[])
        beats[1]['at']=30.1
        self.assertEqual(len(widescreen.timeline(plan,score)['warnings']),1)
        beats[1]['at']=17
        beats[1]['tutorialMilestone'],beats[2]['tutorialMilestone']='setup','result'
        self.assertEqual(len(widescreen.timeline(plan,score)['warnings']),2)
        del beats[2]['tutorialMilestone']
        self.assertEqual(len(widescreen.timeline(plan,score)['warnings']),1)

    def test_bottom_captions_only_in_landscape(self):
        template=(ROOT/'assets/starter/index.html').read_text()
        self.assertNotIn('wide.css',template)
        self.assertRegex(template,r'\.caption\{[^}]*top:\s*142px')
        page=self.base/'index.html'
        page.write_text(template)
        widescreen.install(self.base)
        self.assertIn('href="wide.css"',page.read_text())
        css=(self.base/'wide.css').read_text()
        rules=re.search(r'#canvas \.caption\s*\{([^}]*)\}',css)[1]
        style=dict(pair.strip().split(':',1) for pair in rules.split(';') if ':' in pair)
        self.assertEqual(style['top'].strip(),'auto')
        self.assertEqual(style['align-content'].strip(),'end')
        px=lambda key:int(style[key].strip().removesuffix('px'))
        self.assertEqual(px('left')*2+px('width'),1920)
        self.assertEqual(px('bottom')+px('padding-bottom'),94)
        self.assertGreaterEqual(px('height')-px('padding-bottom'),144)
        self.assertEqual((self.base/'youtube-overlays.js').read_bytes(),
                         (widescreen.ASSETS/'youtube-overlays.js').read_bytes())
        transparent=next(selectors for selectors,props in re.findall(r'([^{}]+)\{([^}]*)\}',css)
                         if 'background:transparent' in props)
        for selector in ('.caption', '.brand', '.caption > div'):
            self.assertIn('#canvas '+selector,transparent)
        self.assertNotIn('.selection i',transparent)

    def test_repetitive_visuals_flagged_without_blocking(self):
        shots=[dict(visual=dict(mode=m)) for m in ['chip','terminal','key']*3]
        for i in (0,3,6):
            shots[i]['section']=str(i)
        score=dict(duration=90, beats=[dict(chapter=i,start=10*i,at=10*i) for i in range(9)])
        plan=dict(chapters=shots,omitSubscribe=True,runtimeSeconds=[60,110])
        report=widescreen.timeline(plan,score)
        self.assertEqual(report['errors'],[])
        self.assertTrue(any('9 of 9 shots' in w for w in report['warnings']))
        for i in (1,3,5):
            shots[i]['visual']['mode']='proof'
        self.assertFalse(any('presets' in w for w in widescreen.timeline(plan,score)['warnings']))

    def test_example_and_subscription(self):
        src=produce.load(widescreen.ASSETS/'example.json')
        plan={'chapters':studio.build(src)}
        widescreen.prepare(src,plan)
        self.assertEqual(plan['kit'],'youtube-kit')
        self.assertEqual(sum(b.get('subscribe',False) for c in plan['chapters'] for b in c['beats']),1)
        self.assertFalse(any(b.get('follow') for c in plan['chapters'] for b in c['beats']))
        with self.assertRaises(ValueError):
            widescreen.prepare(dict(src,omitSubscribe=True),plan)
        src['shots'][0]['subscribe']=True
        with self.assertRaises(ValueError):
            widescreen.prepare(src,plan)

    def test_reel_progress_spacing(self):
        voice=self.base/'voice'
        voice.mkdir()
        produce.save(voice/'words.json',[dict(word='Goal',start=0,end=.5)])
        with wave.open(str(voice/'narration.wav'),'wb') as wav:
            wav.setparams((1,2,8000,0,'NONE','none'))
            wav.writeframes(bytes(16000))
        plan=dict(app='Test',chapters=[dict(label='Start',beats=[dict(id='open',say='Goal')])])
        expected=dict(progressY=404,contentTop=500,contentBottom=1650)
        for episode in (plan,dict(plan,kit='insta-kit')):
            produce.compile_score(self.base,episode)
            self.assertEqual(produce.load(self.base/'score.json')['reelLayout'],expected)
            js=(self.base/'score.js').read_text().strip()
            self.assertEqual(json.loads(js.removeprefix('window.SCORE=').removesuffix(';'))['reelLayout'],expected)

    def test_eight_minute_narration_and_missing_turn(self):
        # A clock fixture with one thought every six seconds. No content is released.
        marks=[];shots=[]
        for i in range(80):
            ch={'label':str(i),'beats':[{'id':'s'+str(i),'say':'Check again.','action':'Show receipt','hit':1}]}
            if i%20==0:ch['section']='Test '+str(i//20+1)
            if i>0 and i%10==0:ch['rehook']='Which part changed?'
            if i==40:ch['beats'][0]['subscribe']=True
            shots.append(ch)
            marks.extend([dict(word='Check',start=i*6,end=i*6+.31),dict(word='again.',start=i*6+.5,end=i*6+.95)])
        plan=dict(app='Eight minutes',kit='youtube-kit',chapters=shots,tail=0)
        v=self.base/'voice';v.mkdir()
        produce.save(v/'words.json',marks)
        with wave.open(str(v/'narration.wav'),'wb') as w:
            w.setparams((1,2,8000,0,'NONE','none'))
            w.writeframes(bytes(2*8000*480))
        score=produce.compile_score(self.base,plan)
        self.assertNotIn('reelLayout',score)
        report=produce.load(self.base/'youtube-review.json')
        self.assertEqual(report['duration'],480)
        self.assertEqual(len(report['rehooks']),7)
        self.assertEqual(report['subscription'],[240.5])
        self.assertEqual(report['warnings']+report['errors'],[])
        self.assertEqual((self.base/'youtube-chapters.txt').read_text().splitlines(),
            ['00:00 Test 1','02:00 Test 2','04:00 Test 3','06:00 Test 4'])
        shots[30].pop('rehook')
        self.assertEqual(widescreen.timeline(plan,score)['reviewGaps'],[[120,240]])
        shots[1]['section']='Too short'
        self.assertTrue(widescreen.timeline(plan,score)['errors'])
        del plan['kit']
        self.assertNotIn('kit',produce.compile_score(self.base,plan))

    def test_limits_and_rehearsal(self):
        plan={'chapters':[{'section':s} for s in ('First','Second','Third')]}
        for duration in [359,360,540,720,721]:
            score={'duration':duration,'beats':[dict(chapter=i,start=60*i) for i in range(3)]}
            self.assertEqual(bool(widescreen.timeline(plan,score)['errors']),duration not in range(360,721))
        with self.assertRaises(ValueError):
            widescreen.check(self.base,plan,score)
        widescreen.check(self.base,dict(plan,rehearsal=True),score)

    def test_people_and_logos_in_both_kits(self):
        # A generated episode should inherit the same rule as its installed kit.
        guide=ROOT/'references/people-and-logos.md'
        self.assertTrue(guide.is_file())
        for kit,starter in [('insta-kit','assets/starter'),('youtube-kit','kits/youtube-kit/assets')]:
            skill=ROOT/'kits'/kit/'SKILL.md'
            self.assertEqual((skill.parent/'../../references/people-and-logos.md').resolve(),guide)
            for file in (skill,ROOT/starter/'AGENTS.md'):
                content=file.read_text().lower()
                for phrase in ('people-and-logos.md','real photo','original official logo','muted'):
                    self.assertIn(phrase,content,file)
                self.assertNotIn('only photo',content,file)
        self.assertNotIn('one photo exception',(ROOT/'references/insta-3d.md').read_text().lower())

    def test_portable_kit_links(self):
        self.assertTrue((ROOT/'kits/youtube-kit/SKILL.md').is_file())
        docs=[ROOT/'SKILL.md',*ROOT.glob('kits/**/*.md')]
        for f in docs:
            for link in re.findall(r'\]\(([^)]+)\)',f.read_text()):
                if '://' not in link:
                    self.assertTrue((f.parent/link.split('#')[0]).exists(), (f.name,link))

if __name__=='__main__':
    unittest.main()
