"""Compile contact times once for WebGL, foley and inspection frames."""
from copy import deepcopy

def sync(score):
    fps=score['fps']
    score['visuals']=deepcopy(score['visuals'])
    frames=set()
    def inspect(t):
        f=round(t*fps)
        frames.update(n for n in (f-1,f,f+1) if 0<=n<score['frames'])
    for i,v in enumerate(score['visuals']):
        if not v:
            continue
        beats=[b for b in score['beats'] if b['chapter']==i]
        start=beats[0]['start'] if i else 0
        stop=beats[-1]['end']
        b=next(b for b in beats if b['id']==v['cue'])
        hit=b['at']
        inspect(start)
        inspect(hit)
        mode=v['mode']
        if mode in ('request','reply'):
            count=v.get('count',1)
            span=.71+.29*(count-1)
            if hit-start>=.32+.17*(count-1):
                length=min(span,hit-start)
                begin=hit-length
            else:
                begin=hit
                length=min(span,stop-hit-1/fps)
            if length<.12*count:
                raise ValueError(f"{b['id']}: give this transfer more speech time or move its cue")
            flights=[]
            for j in range(count):
                a=begin+.29*j*length/span
                z=a+.71*length/span
                flights.append([a-hit,z-hit])
                inspect(a)
                inspect((a+z)/2)
                inspect(z)
            v['flights']=flights
            sounds=[event for event in score['fx'] if event['id']==b['id']]
            if sounds:
                sounds[0]['time']=hit+flights[-1][1]
                for _,land in flights[:-1]:
                    score['fx'].append(dict(kind='tap',time=hit+land,db=-24,id=b['id']))
        elif mode=='part':
            # Camera settles first, then the named mechanical event lands on its word.
            contact=v['contact']
            hold=12/fps
            usable=stop-start-hold
            if usable<.4:
                raise ValueError(f"{b['id']}: allow the assembly to move and settle for 12 readable frames")
            # Prefer a shorter move that still lands exactly on the cue.
            aligned=min((hit-start)/contact,(stop-hold-hit)/(1-contact))
            length=min(1.65,usable,max(.4,aligned))
            begin=min(max(start,hit-length*contact),stop-hold-length)
            v['travel']=[begin-hit,length]
            event=begin+contact*length
            if abs(event-hit) > 1/fps:
                print(f"{b['id']}: contact at {event:.3f}s, cue at {hit:.3f}s. Adjust the cue or shot length.")
            for fraction in (0,.34,contact,.6,.85,1):
                inspect(begin+fraction*length)
            inspect(stop-1/fps)
            for sound in score['fx']:
                if sound['id']==b['id'] and not b.get('follow') and not b.get('subscribe'):
                    sound['time']=event
        elif mode=='chip':
            inspect(min(stop-1/fps,hit+.37))
        elif mode=='key':
            inspect(max(start,hit-.13))
            inspect(min(stop-1/fps,hit+.195))
        if mode=='phone':
            inspect(min(stop-1/fps,hit+.28))
        if mode in ('proof','phone') and v.get('count') and v['count']<round((stop-start)*fps):
            raise ValueError(f"Shot {i+1}: trim a longer source. Never repeat the last frame silently.")
    score['inspectFrames']=sorted(frames)
    score['fx'].sort(key=lambda x:x['time'])
