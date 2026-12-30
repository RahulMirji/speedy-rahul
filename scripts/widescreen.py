"""YouTube-specific layout, timed editorial report, release and stream checks."""
import json
import math
import shutil
import subprocess
from pathlib import Path

ASSETS=Path(__file__).resolve().parents[1]/'kits/youtube-kit/assets'
TUTORIAL_STEPS=('tool','result','setup')

def prepare(brief,plan):
    plan['kit']='youtube-kit'
    if brief.get('facecam') is True:
        plan['facecam']=True
    if brief.get('tutorial') or any('milestone' in r for r in brief['shots']):
        plan['tutorial']=True
    if brief.get('omitSubscribe') and any(r.get('subscribe') for r in brief['shots']):
        raise ValueError('Remove the subscribe invitation when omitting it')
    for row,shot in zip(brief['shots'],plan['chapters']):
        for key in ('section','rehook'):
            if key in row:
                value=row[key]
                if not isinstance(value,str) or not value.strip() or '\n' in value:
                    raise ValueError(f'{key} needs a short, single-line description')
                shot[key]=value.strip()
        if 'milestone' in row:
            if row['milestone'] not in TUTORIAL_STEPS:
                raise ValueError('A tutorial milestone must be tool, result or setup')
            cue=next(b for b in shot['beats'] if b['id']==shot['visual']['cue'])
            cue['tutorialMilestone']=row['milestone']
        if row.get('subscribe'):
            b=next(b for b in shot['beats'] if b['id']==shot['visual']['cue'])
            if b['say'].split()[b['hit']].casefold().strip('.,!?')!='subscribe':
                raise ValueError("Choose subscribe as the spoken cue for the invitation")
            b['subscribe']=True
        if row.get('aside'):
            if not isinstance(row['aside'],str) or len(row['aside'])>72:
                raise ValueError("Use a short beside-the-action explanation")
            shot['visual']['aside']=row['aside']
        if row.get('illustration'):
            shot['visual']['illustration']=True
        if shot['visual']['mode']=='phone' and not row.get('aside'):
            raise ValueError('Supply aside for the explanation next to the vertical phone')
        if 'gap' not in row.get('performance',{}) and shot is not plan['chapters'][-1]:
            shot['performance']['gap']=.17 if row['line'].endswith('?') else .10
    if brief.get('runtimeSeconds'):
        plan['runtimeSeconds']=brief['runtimeSeconds']
    if brief.get('omitSubscribe'):
        plan['omitSubscribe']=True

def install(folder):
    from shared_assets import attach
    shutil.copyfile(ASSETS/'AGENTS.md',folder/'AGENTS.md')
    template=folder/'script-template.md'
    if not template.exists():
        shutil.copyfile(ASSETS/template.name,template)
    for name in ['wide.css','youtube-overlays.js']:
        attach(folder, name, 'components', ASSETS/name)
    p=folder/'index.html'
    p.write_text(p.read_text().replace('content="width=1080"','content="width=1920"')
                 .replace('</head>','<link rel="stylesheet" href="wide.css"></head>'))

def estimate(folder,plan,wpm=165):
    """Catch missing transitions and chapter problems while the script is still cheap to change."""
    rows=[]
    clock=0
    for i,shot in enumerate(plan['chapters']):
        for beat in shot['beats']:
            start=clock
            words=beat['say'].split()
            clock+=len(words)*60/wpm
            rows.append(dict(chapter=i,start=start,at=start+beat.get('hit',0)*60/wpm,
                             tutorialMilestone=beat.get('tutorialMilestone'),
                             subscribe=beat.get('subscribe',False)))
    report=timeline(plan,dict(duration=round(clock+plan.get('tail',0),3),beats=rows))
    report['estimateWPM']=wpm
    (folder/'youtube-estimate.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
    print(f'YouTube draft estimate at {wpm} wpm: {clock/60:.1f} min. Review youtube-estimate.json before recording.')

def timeline(plan,score):
    """Group short production shots into meaningful viewer chapters."""
    first={}
    for beat in score['beats']:
        first.setdefault(beat['chapter'],beat)
    chapters,turns=[],[]
    for i,ch in enumerate(plan['chapters']):
        t=0 if i==0 else first[i]['start']
        if ch.get('section'):
            chapters.append([int(t),ch['section']])
        if ch.get('rehook'):
            turns.append([round(t,3),ch['rehook']])
    stop=score['duration']
    times=[0]+[x[0] for x in turns]+[stop]
    gaps=[[a,b] for a,b in zip(times,times[1:]) if b-a>75]
    limits=plan.get('runtimeSeconds',[360,720])
    if not (isinstance(limits,list) and len(limits)==2 and all(type(x) in (float,int) and math.isfinite(x) for x in limits) and 0<limits[0]<=limits[1]):
        raise ValueError('Use [minimum, maximum] seconds for an explicit duration override')
    errors=[]
    if not limits[0]<=stop<=limits[1]:
        errors.append(f'Duration {stop:.2f}s is outside {limits} seconds')
    if len(chapters)<3 or chapters[0][0]!=0:
        errors.append('Begin the first shot with a section and include at least three chapters')
    starts=[c[0] for c in chapters]+[stop]
    if any(b-a<10 for a,b in zip(starts,starts[1:])):
        errors.append('Keep each published chapter at least ten seconds long')
    calls=[round(b['at'],3) for b in score['beats'] if b.get('subscribe')]
    warnings=[]
    # A plain-script fallback can silently alternate the same props for minutes.
    # Flag the pattern for editorial review without blocking legitimate demos.
    modes=[ch.get('visual',{}).get('mode') for ch in plan['chapters']]
    props=sum(m in ('chip','key','terminal') for m in modes)
    if len(modes)>=6 and props/len(modes)>=.75:
        warnings.append(f'{props} of {len(modes)} shots use chip, key or terminal presets. '
                        'Check for repeated filler. Show the source, real interaction and tested result.')
    if gaps:
        warnings.append('Review unresolved stretches over 75 seconds. Close a question and introduce fresh stakes.')
    if not plan.get('omitSubscribe') and (len(calls)!=1 or not .25*stop<=calls[0]<=.75*stop):
        warnings.append('Check for one natural subscription invitation after a useful result.')
    report=dict(duration=stop,chapters=chapters,rehooks=turns,reviewGaps=gaps,
                subscription=calls,errors=errors,warnings=warnings)
    if plan.get('tutorial'):
        # Use actual event words so a long lead-in can't hide late proof.
        seconds={}
        for b in score['beats']:
            key=b.get('tutorialMilestone')
            if key in TUTORIAL_STEPS:
                seconds.setdefault(key,round(b['at'],3))
        report['tutorialSeconds']=seconds
        missing=[step for step in TUTORIAL_STEPS if step not in seconds]
        if missing:
            warnings.append('Mark the first tutorial cue for ' + ', '.join(missing) + '.')
        if seconds.get('result',0)>30:
            warnings.append('Move the visible tutorial result into the first 30 seconds.')
        if seconds.get('tool',0)>seconds.get('result',float('inf')):
            warnings.append('Introduce the tool before showing its result.')
        if seconds.get('setup',float('inf'))<=seconds.get('result',-1):
            warnings.append('Show the working result before walking through setup.')
    return report

def annotate(folder,plan,score):
    score['kit']='youtube-kit'
    report=timeline(plan,score)
    (folder/'youtube-review.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
    (folder/'youtube-chapters.txt').write_text(''.join(
        f'{s//60:02d}:{s%60:02d} {label}\n' for s,label in report['chapters']))

def check(folder,plan,score):
    report=timeline(plan,score)
    for warning in report['warnings']:
        print('Editorial review:',warning)
    if plan.get('rehearsal') or plan.get('preview'):
        return
    if report['subscription'] and not score['creatorPhoto']:
        raise ValueError('Supply Rahul’s approved media/profile.png for the subscription shot')
    if report['errors']:
        raise ValueError(' '.join(report['errors']))

def verify(folder):
    """Stream frame times rather than loading a twelve-minute movie into RAM."""
    movie=folder/'final.mp4'
    cmd=['ffprobe','-v','error','-select_streams','v:0','-show_entries']
    v=json.loads(subprocess.check_output(cmd+['stream=width,height,display_aspect_ratio,r_frame_rate,pix_fmt','-of','json',str(movie)]))['streams'][0]
    expected=json.loads((folder/'score.json').read_text())['frames']
    n=0
    drift=0.
    with subprocess.Popen(cmd+['frame=best_effort_timestamp_time','-of','csv=p=0',str(movie)],stdout=subprocess.PIPE,text=True) as proc:
        for line in proc.stdout:
            val=line.split(',')[0].strip()
            if val:
                drift=max(drift,abs(float(val)-n/30))
                n+=1
        result=proc.wait()
    ok=(not result and v['width']==1920 and v['height']==1080 and v.get('display_aspect_ratio','16:9')=='16:9'
        and v['r_frame_rate']=='30/1' and v['pix_fmt']=='yuv420p' and n==expected and drift<.001)
    (folder/'landscape.json').write_text(json.dumps(dict(stream=v,frames=n,maxDrift=drift,technical_pass=ok),indent=2)+'\n')
    if not ok:
        raise ValueError('Verify landscape export and frame timing before release')
