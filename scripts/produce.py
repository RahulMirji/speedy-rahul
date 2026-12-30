#!/usr/bin/env python3
"""Prepare, voice, align, inspect or render a Speedy Rahul episode. Resolve paths from the episode, never the shell."""
import argparse, json, math, os, re, shutil, subprocess, sys, unicodedata, wave
from pathlib import Path
from cartesia_voice import check_episode_voice, series_voice
from performance import validate
from shared_assets import Library, attach

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parent / 'assets'
from series import PROJECT as ROOT, read as series_state, identity, TARGET, tag_problem
# The offline rehearsal reuses a short excerpt of the Blinkit v2 take. The original series project keeps
# it in the episode folder. A standalone checkout keeps the same files in assets/example/rehearsal.
PREVIOUS = next((p for p in (ROOT/'videos/32.lets-design-blinkit', ASSETS/'example/rehearsal')
                 if (p/'voice/words.json').is_file()), ROOT/'videos/32.lets-design-blinkit')
FPS = 30
# EP-07 v3, in pixels on the 1080 × 1920 canvas. All Reel renderers read the same bounds.
REEL_LAYOUT = dict(progressY=404, contentTop=500, contentBottom=1650)

def load(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))

def save(path, value):
    Path(path).write_text(json.dumps(value, ensure_ascii=False, indent=2)+'\n',encoding='utf-8')

def require(test, reason):
    if not test:
        raise SystemExit(reason)

def init(folder, app, sample, pillar=None):
    require(not folder.exists(), 'Use a fresh episode folder. Existing files were left alone.')
    if sample:
        require((PREVIOUS/'voice/words.json').exists(),'The local rehearsal needs the Blinkit project or assets/example/rehearsal. Normal episodes work independently.')
    starter = ASSETS/'starter'
    shared = ('core.js','creator-cards.js','vignette.js')
    shutil.copytree(starter, folder, ignore=shutil.ignore_patterns('fonts', *shared))
    for name in shared:
        attach(folder, name, 'components', starter/name)
    for font in sorted((starter/'fonts').iterdir()):
        if font.is_file() and not font.name.startswith('.'):
            attach(folder, Path('fonts')/font.name, 'fonts', font)
    (folder/'media').mkdir()
    (folder/'voice').mkdir()
    with Library().locked() as lib:
        portrait = 'portraits/rahul.png'
        cached = lib.checked(portrait) if portrait in lib.rows or portrait in lib.alias else None
    for photo in (cached, ROOT/'profile pic.png', PREVIOUS/'assets/images/profile-pic.png'):
        if photo and photo.is_file():
            attach(folder, 'media/profile.png', 'portraits', photo, 'rahul.png')
            break
    if not sample:
        category=pillar or series_state()['next']['pillar']
        print('Confirm series.pillar before voice. Proposed:',category)
        rid=identity(folder.name)
        # Only a Let’s Design Reel shows an EP tag. Add series.design and the tag from products.py next.tag.
        meta={'id':rid,'pillar':category,'tag':None}
        save(folder/'plan.json', {'app':app,'series':meta,'tail':0,'chapters':[]})
        (folder/'draw.js').write_text("// Define shot(s). See AGENTS.md for the mid-story follow beat and the voice and picture loop.\n")
        return
    for f in ('plan.json','draw.js','sources.md'):
        shutil.copyfile(ASSETS/'example'/f, folder/f)
    save(folder/'plan.json', dict(load(folder/'plan.json'), rehearsal=True))
    for f in ('images/blinkit-app-icon.png','products/milk.jpg'):
        attach(folder, Path('media')/Path(f).name, 'images', PREVIOUS/'assets'/f)
    # Preserve the native word timing of the user's recorded take.
    a,b=50.05,63.79
    with wave.open(str(PREVIOUS/'voice/narration.wav')) as v, wave.open(str(folder/'voice/narration.wav'),'wb') as clipped:
        sr=v.getframerate()
        clipped.setparams(v.getparams())
        v.setpos(round(a*sr))
        clipped.writeframes(v.readframes(round((b-a)*sr)))
    words=[dict(w,start=w['start']-a,end=w['end']-a) for w in load(PREVIOUS/'voice/words.json') if a<=w['start']<b]
    save(folder/'voice/words.json',words)
    save(folder/'voice/voice-manifest.json',{'provider':'Cartesia','source':'Blinkit v2, previously recorded','range':[a,b]})

def script_from(plan):
    require(plan.get('app') and plan.get('chapters'), 'Author the episode in plan.json first.')
    seen=set()
    script=[]
    for i,ch in enumerate(plan['chapters']):
        require(ch.get('label') and ch.get('beats'),f'Chapter {i+1} needs a label and beats')
        for b in ch['beats']:
            k=b.get('id','')
            require(k and k not in seen and re.fullmatch(r'[a-z][A-Za-z0-9_-]*',k),f'Use a unique beat id: {k}')
            seen.add(k)
            require(all(b.get(key,'').strip() for key in ('say','action')),f'{k}: add spoken words and an observable action')
        text=' '.join(b['say'] for b in ch['beats'])
        perf=validate(text,ch.get('performance',{}))
        script.append({'id':f'p{i+1}', 'text':text, 'performance':perf})
    return script

def voice_env():
    env=os.environ.copy()
    # Do not source shell code. Only parse the known provider keys in the series project.
    # Credentials may come from the environment. Speaker selection always comes from the private profile.
    env['CARTESIA_VOICE_ID']=series_voice()
    settings=ROOT/'.env'
    # Trust .env only in the series project itself: the original project, or this standalone repository.
    trusted=(ROOT/'videos/32.lets-design-blinkit').is_dir() or ROOT==HERE.parent
    if trusted and settings.is_file():
        for line in settings.read_text().splitlines():
            k,sep,v=line.strip().removeprefix('export ').partition('=')
            if sep and k in ('CARTESIA_API_KEY','VOICE_API'):
                env.setdefault(k,v.strip().strip('"').strip("'"))
    return env

def voice(folder):
    check_episode_voice(folder)
    env=voice_env()
    subprocess.run([sys.executable,str(HERE/'cartesia_voice.py'),'--script',str(folder/'script.json'),'--output',str(folder/'voice'),
        '--model',env.get('CARTESIA_MODEL','sonic-3.6'),'--speed',env.get('CARTESIA_SPEED','1.2'),
        '--api-version',env.get('CARTESIA_VERSION','2025-04-16'),'--resume'],env=env,check=True)

def norm(value):
    return ''.join(c for c in unicodedata.normalize('NFKD',value.casefold()) if c.isalnum())

def compile_score(folder,plan):
    src=folder/'voice/narration.wav'
    require(src.exists(),'Record or supply voice/narration.wav and voice/words.json first.')
    with wave.open(str(src)) as w:
        length=w.getnframes()/w.getframerate()
    words=[w for w in load(folder/'voice/words.json') if norm(w['word'])]
    require(words and all(0<=w['start']<=w['end']<=length+.1 for w in words)
        and all(a['start']<=b['start'] for a,b in zip(words,words[1:])), 'Check native word timestamps against the final WAV')
    beats=[]
    fx=[]
    cursor=0
    script_srt=[]
    for i,ch in enumerate(plan['chapters']):
        for b in ch['beats']:
            expected=norm(b.get('native',b['say']))
            first=cursor
            spoken=''
            while len(spoken)<len(expected) and cursor<len(words):
                spoken += norm(words[cursor]['word'])
                cursor+=1
            require(spoken and spoken==expected, f"{b['id']}: heard {spoken!r}, expected {expected!r}. Check take and spelling. Use native only for equivalent wording.")
            group=words[first:cursor]
            start=group[0]['start']
            caption=b.get('cap',b['say'])
            require(caption.strip(),f"{b['id']}: empty caption")
            focus=b.get('focus','')
            require(not focus or focus in caption,f"{b['id']}: highlight must occur verbatim in caption")
            hit=b.get('hit',0)
            require(isinstance(hit,int) and 0<=hit<len(group),f"{b['id']}: hit indexes the native words, starting at 0")
            if 'capWords' in b:
                ids=b['capWords']
                require(isinstance(ids,list) and len(ids)==len(caption.split()) and
                        all(type(j)==int and 0<=j<len(group) for j in ids) and ids==sorted(ids),
                        f"{b['id']}: capWords needs one ordered native index per visible word")
            beat=dict(b,chapter=i,words=group,start=start,at=group[hit]['start'],cap=caption,ink=ch.get('ink',False))
            require(not beats or start>beats[-1]['start'],f"{b['id']}: duplicate caption start. Combine or move the boundary.")
            for effect in b.get('fx',[]):
                sound,offset,gain=effect
                at=beat['at']+offset
                require(0<=at<length+plan.get('tail',1) and -50<=gain<=0, f"{b['id']}: check effect time or gain")
                fx.append(dict(kind=sound,time=at,db=gain,id=b['id']))
            beats.append(beat)
    require(cursor==len(words),f'{len(words)-cursor} uncovered narration words')
    tail=float(plan.get('tail',1))
    require(tail>=0,'Negative tail')
    n=math.ceil((length+tail)*FPS)
    for i,b in enumerate(beats):
        b['end']=beats[i+1]['start'] if i+1<len(beats) else n/FPS
        b['frame']=round(b['at']*FPS)
        def stamp(t):
            ms=round(t*1000)
            return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
        script_srt.append(f"{i+1}\n{stamp(b['start'])} --> {stamp(b['end'])}\n{b['cap']}\n")
    score=dict(tag=plan.get('series',{}).get('tag'),visuals=[c.get('visual') for c in plan['chapters']], creatorPhoto=(folder/'media/profile.png').is_file(), app=plan['app'],fps=FPS,frames=n,duration=n/FPS,chapters=[ch['label'] for ch in plan['chapters']],beats=beats,fx=fx)
    if (folder/'studio.js').exists() or any(score['visuals']):
        from motion import sync
        sync(score)
    if plan.get('kit')=='youtube-kit':
        from widescreen import annotate
        annotate(folder,plan,score)
    else:
        score['reelLayout'] = REEL_LAYOUT.copy()
    save(folder/'score.json',score)
    (folder/'score.js').write_text('window.SCORE='+json.dumps(score,ensure_ascii=False)+';\n')
    (folder/'captions.srt').write_text('\n'.join(script_srt))
    return score

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('step',choices=['init','example','script','voice','align','proof','render'])
    parser.add_argument('folder',type=Path)
    parser.add_argument('--pillar',choices=[*TARGET,'extra'])
    parser.add_argument('--app',help='Product to research')
    parser.add_argument('--jobs',type=int,default=2,choices=range(1,7))
    args=parser.parse_args()
    path=args.folder.resolve()
    if path == ROOT/'exports' or ROOT/'exports' in path.parents:
        raise SystemExit('Keep exports intact. Work in an episode folder.')
    if args.step in ('init','example'):
        require(args.step=='example' or args.app,'Include --app "Product"')
        init(path,args.app,args.step=='example',args.pillar)
        if args.step=='init':
            print(f'Prepared {path}. Research the topic and author plan.json, sources.md and draw.js.')
            return
    plan=load(path/'plan.json')
    if args.step=='voice':
        check_episode_voice(path)
    if args.step in ('voice','render'):
        from products import check_sources
        check_sources(path,plan)
    from series import KITS
    require(plan.get("kit",KITS[0]) in KITS,"Unknown kit in plan.json")
    wide=plan.get("kit")=="youtube-kit"
    require(wide==(path/'wide.css').exists() or not (path/'studio.js').exists(),
            'Project layout and kit differ. Prepare a fresh project for a different format.')
    script=script_from(plan)
    save(path/'script.json',script)
    (path/'script.md').write_text('\n\n'.join(p['text'] for p in script)+'\n')
    if args.step=='script':
        if wide:
            from widescreen import estimate
            estimate(path,plan)
        return
    if args.step=='voice':
        voice(path)
    score=compile_score(path,plan)
    print(f"{len(score['beats'])} beats, {len(score['fx'])} effects, {score['frames']} frames at {FPS} fps",flush=True)
    for b in score['beats']:
        if b.get('follow') is True:
            print(f"Follow cue at {b['at']:.2f}s ({b['at']/score['duration']:.0%} of the edit). Check the midpoint and tap.",flush=True)
    if args.step in ('proof','render'):
        with Library().locked() as lib:
            lib.verify(path)
        require((path/'sources.md').is_file() and (path/'sources.md').stat().st_size>40,'Record the evidence and modelling assumptions in sources.md.')
        cmd=['node',str(HERE/'frames.cjs'),str(path),args.step,str(args.jobs)]
        if args.step=='render':
            if not wide and not plan.get('rehearsal'):
                meta=plan.get('series',{})
                problem=tag_problem(meta,meta.get('id'),series_state()['history'])
                require(not problem,problem or '')
                require(score['creatorPhoto'] or not any(b.get('follow') for b in score['beats']), 'Supply the approved media/profile.png before final render.')
            if (path/'studio.js').exists() and not plan.get('rehearsal'):
                if any(v and v.get('illustration') for v in score['visuals']):
                    print('Illustrated script excerpts are present. Use recorded evidence for factual results.')
            require(score['fx'],'Add cue-linked effects before the final render.')
            if wide:
                from widescreen import check
                check(path,plan,score)
            from mix import mix, finish
            mix(path,score)
        subprocess.run(cmd,check=True)
        if args.step=='render':
            finish(path,score)
            if wide:
                from widescreen import verify
                verify(path)
            else:
                subprocess.run([sys.executable,str(HERE/'portrait.py'),str(path/'final.mp4')],check=True)
                subprocess.run([sys.executable,str(HERE/'loop_preview.py'),str(path/'final.mp4')],check=True)
            if not plan.get('rehearsal') and not plan.get('preview') and plan != load(ASSETS/'example/plan.json'):
                from archive_video import archive
                dest = archive(path/'final.mp4')
                print(f"Verified export: {dest}", flush=True)
                # The silent mux input was generated by this invocation. Keep the editable mix.
                picture = path/'picture.mp4'
                if picture.is_file() and not picture.is_symlink() and picture.stat().st_nlink == 1:
                    picture.unlink()
                from release_folder import clear_proof_frames
                clear_proof_frames(path)

if __name__=='__main__':
    main()
