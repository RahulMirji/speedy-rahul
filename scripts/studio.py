#!/usr/bin/env python3
"""Build a seekable, art-directed 3D episode from one script or a short JSON brief."""
from pathlib import Path
import argparse
import json
import re
import shutil
import subprocess
import tempfile
import wave
import textwrap

from produce import ASSETS, HERE, compile_score, init, load, save, script_from
from series import PILLARS, primary, read, KITS, series_for
from shared_assets import Library, attach, digest
import components

THREE = '0.178.0'
ACTIONS = {
    'part': ('Show the selected physical assembly and hold its settled state.', ''),
    'key': ('Press the labeled key until the switch bottoms out.', 'key'),
    'terminal': ('Reveal the relevant line on the actual display.', 'tap'),
    'chip': ('Separate and inspect the selected layer of the package.', 'slide'),
    'request': ('Follow one payload to the receiving port.', 'match'),
    'reply': ('Follow the same payload back to the caller.', 'match'),
    'phone': ('Magnify only the chosen control inside the fixed handset.', 'tap'),
    'proof': ('Track the evidence at its original aspect ratio.', 'tap')
}
DEFAULTS = {
    'dev': ['key','terminal','key','terminal'],
    'vibe': ['key','terminal','key','terminal'],
    'fundamentals': ['key','terminal','key','terminal'],
    'ai': ['key','terminal','request','reply'],
    'systems': ['request','terminal','reply','terminal'],
    'industry': ['request','terminal','key','reply'],
    'models': ['key','terminal','request','reply'],
    'repos': ['key','terminal','key','terminal']
}
def need(ok,msg):
    if not ok:
        raise ValueError(msg)

def engine(root, target):
    files = ('build/three.module.js','build/three.core.js','LICENSE',
             'examples/jsm/geometries/RoundedBoxGeometry.js','examples/jsm/environments/RoomEnvironment.js')
    names = {fn:'three-'+THREE+'-'+Path(fn).name for fn in files}
    if not root:
        with Library().locked() as lib:
            if all('runtime/'+name in lib.rows or 'runtime/'+name in lib.alias for name in names.values()):
                for fn,name in names.items():
                    lib.link(target.parent, Path(target.name)/Path(fn).name, 'runtime/'+name)
                return
        root=Path.home()/'.cache'/'speedy-rahul'/THREE/'node_modules'/'three'
        if not (root/'package.json').is_file():
            root.parents[1].mkdir(parents=True,exist_ok=True)
            subprocess.run(['npm','install','--ignore-scripts','--no-audit','--no-fund',
                '--no-save','--prefix',str(root.parents[1]),'three@'+THREE],check=True)
    need(load(root/'package.json')['version']==THREE,'Use three@'+THREE)
    target.mkdir(exist_ok=True)
    for fn,name in names.items():
        attach(target.parent, Path(target.name)/Path(fn).name, 'runtime', root/fn, name)

def named_part(line):
    """Only select a physical rig when both host and action fit."""
    text = line.casefold()
    for noun, action, name in (
        (r'so-?dimm', r'insert|install|latch|seat|clip', 'sodimm-v1'),
        (r'lpddr5?|soldered (?:ram|memory)', r'solder|contact|expose|cutaway', 'lpddr-v1'),
        (r'drive (?:tray|carrier)|server bay', r'slide|withdraw|remove|pull|unlatch', 'rack-1u-v1'),
        (r'woofer|speaker cone', r'move|pulse|bass|vibrat', 'woofer-v1')
    ):
        if re.search(noun,text) and re.search(action,text):
            return name


def guess(line,category,index):
    if named_part(line):
        return 'part'

    for kind,pattern in [
        ('reply',r'response|returned|replies|sends? back'),
        ('request',r'request|forward|send|routes?|payload|webhook'),
        ('part',r'gpu|ram|vram|hardware|memory|ssd|chip|so-?dimm|lpddr\d*|hbm\d*|woofer|rack server'),
        ('terminal',r'logs?|diff|error|output|result|passed|failed|assert|terminal'),
        ('key',r'run|press|click|prompt|type|enter')
    ]:
        if re.search(r'\b('+pattern+r')\b',line.lower()):
            return kind
    return DEFAULTS[category][index%4]

def pieces(words):
    """Short timed captions, with no single-word tail forced by the split."""
    start=0
    while start<len(words):
        end=start
        while end<len(words) and end-start<4:
            if end>start and len(' '.join(words[start:end+1]))>22:
                break
            end+=1
            if end-start>=2 and words[end-1].endswith((',', '?', '!', '.', '…')):
                break
        if end-start==4 and len(words)-end==1:
            end-=1
        yield start,words[start:end]
        start=end

def caption_focus(words, preferred):
    if preferred is not None:
        return preferred
    return max(range(len(words)),key=lambda i:len(words[i].strip('.,?!')))

def norm(word):
    return word.strip('.,!?:“”"').casefold()

def build(brief):
    cat=primary(brief['pillar'], brief.get('kit', KITS[0]))
    rows=brief['shots']
    need(len(rows)>=2,'Split the script at camera changes. Use one thought per line.')
    out=[]
    for i,r in enumerate(rows):
        line=r['line'].strip()
        words=line.split()
        need(words and all(any(c.isalnum() for c in w) for w in words),
             f'Line {i+1} needs spoken words. Attach punctuation to its word.')
        mode=r.get('mode') or ('part' if r.get('component') else guess(line,cat,i))
        need(mode in ACTIONS,f'Shot {i+1}: choose {list(ACTIONS)}')
        if brief.get('kit',KITS[0])=='insta-kit':
            need(mode not in ('proof','phone') and 'file' not in r,
                 f'Shot {i+1}: Insta-Kit requires 3D scenes. Use a 3D preset or build a custom 3D scene with live controls.')
        key=r.get('cue')
        choices=[j for j,w in enumerate(words) if key and norm(w)==norm(key)]
        need(not key or choices,f'Shot {i+1}: cue must match a spoken word')
        j=choices[0] if choices else max(range(min(len(words),5)),key=lambda k:len(words[k]))
        j=r.get('index',j)
        need(type(j) is int and 0<=j<len(words),f'Shot {i+1}: invalid cue index')
        follow=next((n for n,w in enumerate(words) if norm(w)=='follow'),None)
        if follow is not None and not key and 'index' not in r:
            j=follow
        if r.get('follow') is False:
            follow=None
        state=r.get('state','neutral')
        need(state in ('neutral','fail','ok'),'State must be neutral, fail or ok')
        visual={k:r[k] for k in ('label','rows','before','from','to','anchor','width','file','trim','action') if k in r}
        for k in ('label','from','to'):
            if k in visual:
                need(isinstance(r[k],str) and 1<=len(r[k])<=12,f'Shot {i+1}: {k} needs 1–12 characters')
        for k in ('rows','before'):
            if k in visual:
                need(isinstance(r[k],list) and 1<=len(r[k])<=5 and
                     all(isinstance(v,str) and len(v)<=26 for v in r[k]),
                     f'Shot {i+1}: screen text needs up to five rows, 26 characters per row')
        if mode=='part':
            name=r.get('component') or named_part(line)
            need(isinstance(name,str) and components.ID.fullmatch(name),
                 f'Shot {i+1}: resolve the host and action with components.py plan. '
                 'Choose mode part plus component ID, a custom scene, or an explicit logical view.')
            options=r.get('options',{})
            need(isinstance(options,dict),'Provide component options as an object')
            if name=='rack-1u-v1':
                bay=options.get('bay',5)
                need(type(bay) is int and 1<=bay<=8,'Choose bay 1 to 8')
            visual.update(component=name,options=options)
        if mode in ('request','reply'):
            count=r.get('count',2 if any(norm(w)=='twice' for w in words) else 1)
            need(type(count) is int and 1<=count<=3,'Show one to three payloads per transfer')
            visual['count']=count
        if mode=='phone':
            region=r.get('region')
            need(isinstance(region,list) and len(region)==4 and all(isinstance(n,(int,float)) for n in region),
                 'Supply region [left,top,width,height] in fractions of the entire screenshot')
            x,y,w,h=region
            need(.01<=x and .055<=y and w>0 and h>0 and x+w<=.99 and y+h<=.94,
                 'Select a control inside the app body away from edge chrome')
            visual['region']=region
        if mode in ('proof','phone'):
            need(visual.get('file'),'Supply original footage or image for proof')
        if mode=='terminal' and 'rows' not in visual:
            # A raw script supplies no proof. Keep a typographic illustration honest.
            visual['rows']=textwrap.wrap(line,21)[:5]
            visual['illustration']=True
        if 'label' not in visual:
            visual['label']={'key':'ENTER','chip':'GPU' if 'gpu' in line.lower() else 'CHIP'}.get(mode,'')
        visual.update(mode=mode,state=state)
        action,fx=ACTIONS[mode]
        beats=[]
        for start,group in pieces(words):
            hit=start<=j<start+len(group)
            focus=caption_focus(group,j-start if hit else None)
            bid=f's{i+1}b{len(beats)+1}'
            b=dict(id=bid,say=' '.join(group),focus=group[focus],hit=focus,
                   action=r.get('action',action) if hit else f'Keep the {mode} in view. Track the same subject.',
                   hero=i==0 or (hit and state=='ok'))
            if hit:
                visual['cue']=bid
                sound=r.get('sound',{'fail':'fail','ok':'ok'}.get(state,fx))
                if sound:
                    b['fx']=[[sound,0,-21 if state=='fail' else -23]]
            if follow is not None and start<=follow<start+len(group):
                need(j==follow,'Use Follow as the cue on its own spoken line')
                b.update(follow=True,followY=1480)
                b['fx']=[['tap',0,-23]]
            beats.append(b)
        shape='threat' if i==0 else 'question' if line.endswith('?') else 'smile' if follow is not None else 'reveal' if state=='ok' else 'explain'
        perf=dict(emotion='determined' if i==0 else 'curious' if shape=='question' else 'confident',
                  shape=shape,pause='hold' if state!='neutral' else 'flow',
                  gap=0 if i==len(rows)-1 else .035, stress=words[j])
        perf.update(r.get('performance',{}))
        out.append(dict(label=f'{i+1} {mode}',ink=True,beats=beats,performance=perf,visual=visual))
    return out

def evidence(root,folder,v,i,seconds):
    if v['mode'] not in ('proof','phone'):
        return
    path=(root/v.pop('file')).resolve()
    if root.resolve() not in path.parents:
        with Library().locked() as lib:
            key = lib.by_hash.get(digest(path)) if lib.store in path.parents and path.is_file() else None
            need(key and lib.checked(key).resolve()==path,'Use local evidence or a verified shared asset')
    need(path.is_file(),'Missing local evidence')
    info=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0',
        '-show_entries','stream=width,height','-of','json',str(path)]))['streams'][0]
    v.update(iw=info['width'],ih=info['height'])
    if v['mode']=='phone':
        need(1.5<=v['ih']/v['iw']<=2.45,'Use an upright phone recording')
    anchor=v.get('anchor',[.5,.5])
    need(len(anchor)==2 and all(0<=x<=1 for x in anchor) and 0<v.get('width',1)<=1,'Set a normalized anchor and width')
    dest=folder/'media'/f'proof{i}'
    if path.suffix.lower() in ('.png','.jpg','.jpeg','.webp'):
        dest=dest.with_suffix(path.suffix.lower())
        attach(folder, dest.relative_to(folder), 'images', path)
    else:
        dest.mkdir(exist_ok=True)
        # Decode a bounded interval. The final check below rejects a short source.
        subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-noautorotate',
            '-ss',str(float(v.get('trim',0))),'-i',str(path),'-t',str(seconds),'-an',
            '-vf','fps=30','-start_number','0','-q:v','2',str(dest/'%05d.jpg')],check=True)
        v['count']=len(list(dest.glob('*.jpg')))
        need(v['count']>0,'No frames at that trim point')
    v['src']=dest.relative_to(folder).as_posix()

def rehearsal(folder,plan):
    # Timing estimates live only in a temporary directory. Keep the real voice untouched.
    with tempfile.TemporaryDirectory() as path:
        tmp=Path(path)
        (tmp/'voice').mkdir()
        if (folder/'media').exists():
            (tmp/'media').symlink_to(folder/'media',target_is_directory=True)
        ws=[w for ch in plan['chapters'] for b in ch['beats'] for w in b['say'].split()]
        save(tmp/'voice/words.json',[{'word':w,'start':i*.32,'end':i*.32+.28} for i,w in enumerate(ws)])
        with wave.open(str(tmp/'voice/narration.wav'),'wb') as audio:
            audio.setparams((1,2,8000,0,'NONE','none'))
            audio.writeframes(bytes(len(ws)*5120))
        compile_score(tmp,plan)
        for name in ('score.js','score.json'):
            shutil.copyfile(tmp/name,folder/name)
    subprocess.run(['node',str(HERE/'frames.cjs'),str(folder),'proof','1'],check=True)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('folder', type=Path)
    p.add_argument('input',type=Path,help='JSON brief or plain text with one spoken thought per line')
    p.add_argument('--kit',choices=KITS)
    p.add_argument('--topic')
    p.add_argument('--pillar',choices=PILLARS)
    p.add_argument('--three',type=Path,help='Existing three package for offline setup')
    p.add_argument('--preview',action='store_true',help='Also make silent contact sheets at estimated times')
    a=p.parse_args()
    src=a.input.resolve()
    folder=a.folder.resolve()
    if src.suffix.lower()=='.json':
        brief=load(src)
    else:
        brief={'shots':[dict(line=line,cue='follow' if 'follow' in map(norm,line.split()) else None)
                        for line in src.read_text().splitlines() if line.strip()]}
    brief['topic']=a.topic or brief.get('topic')
    if 'design' in brief:
        from products import validate_key
        brief['pillar']=a.pillar or brief.get('pillar') or 'systems'
        validate_key(brief['design'], brief['pillar'])
    kit = a.kit or brief.get('kit',KITS[0])
    brief['kit']=kit
    wide = kit=='youtube-kit'
    with series_for(kit):
        upcoming=read()['next']
        brief['pillar']=primary(a.pillar or brief.get('pillar') or upcoming['pillar'], kit)
        if wide:
            brief.setdefault('id',str(upcoming['episode']))
    if wide:
        for row in brief['shots']:
            row['follow']=False
    need(brief['topic'],'Pass --topic or supply a brief with a topic')
    need(not folder.exists(),'Use a fresh episode folder')
    chapters=build(brief)
    parts=[c['visual'] for c in chapters if c['visual']['mode']=='part']
    if parts:
        with Library().locked() as lib:
            components.sync(lib)
            for v in parts:
                name=v['component']
                need(name in lib.data['components'],f'Run components.py plan and register {name} first')
                card=components.check(lib,name)['card']
                need(card['type']=='part',name+' needs a custom adapter')
                v['contact']=card['contact']
    plan=dict(app=brief['topic'],chapters=chapters,tail=0)
    if wide:
        from widescreen import prepare
        prepare(brief,plan)
    script=script_from(plan)
    init(folder,brief['topic'],False,brief['pillar'])
    plan['series']=load(folder/'plan.json')['series']
    if 'design' in brief:
        plan['series']['design']=brief['design']
    if brief.get('rehearsal') or src.parent in {ASSETS/'studio', ASSETS.parent/'kits/youtube-kit/assets'}:
        plan['rehearsal']=True
    if brief.get('preview'):
        plan['preview']=True
    if 'id' in brief:
        plan['series']['id']=brief['id']
    if wide:
        from widescreen import install
        install(folder)
    if parts:
        with Library().locked() as lib:
            components.pin(lib,folder,['workbench-v1',*(v['component'] for v in parts)])
    engine(a.three,folder/'engine')
    for i,c in enumerate(chapters):
        evidence(src.parent,folder,c['visual'],i,max(4,sum(len(b['say'].split()) for b in c['beats'])*.55+2))
    attach(folder, 'studio.js', 'components', ASSETS/'studio/studio.js')
    shutil.copyfile(ASSETS/'studio/draw.js',folder/'draw.js')
    html=folder/'index.html'
    html.write_text(html.read_text().replace('<script src="score.js">',
        '<script type="importmap">{"imports":{"three":"./engine/three.module.js"}}</script><script src="score.js">'))
    save(folder/'plan.json',plan)
    save(folder/'script.json',script)
    (folder/'script.md').write_text('\n\n'.join(t['text'] for t in script)+'\n')
    if wide:
        from widescreen import estimate
        estimate(folder,plan)
    if brief.get('sources'):
        (folder/'sources.md').write_text(brief['sources']+'\n')
    if not (folder/'media/profile.png').exists():
        print('Preview uses text-only invitation. Add the approved portrait at media/profile.png for release.')
    if plan.get('facecam') is True:
        print('Use the YouTube-Kit references/facecam.md timeline with the original recording. Skip voice synthesis.')
    else:
        print('Edit plan.json, check evidence, then run produce.py voice, proof and render.')
    if a.preview:
        rehearsal(folder,plan)
if __name__=='__main__':
    main()
