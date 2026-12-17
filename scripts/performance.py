"""Reusable versions of the Claude gift and Astra voice edits. Never modify cached takes."""
import math
import unicodedata

# Level in dB, shift in semitones, expansion around the speaker's own median and phrase contour.
PRESETS={
    "threat":(.95,-.27,1.24,"rise"),
    "playful":(.91,.44,1.19,"rise"),
    "disbelief":(.58,.42,1.23,"rise"),
    "explain":(-.12,.08,1.16,"level"),
    "aside":(-.53,-.39,1.10,"fall"),
    "smile":(.43,.29,1.2,"level"),
    "question":(.62,.41,1.21,"rise"),
    "read":(-.16,-.22,1.10,"level"),
    "reveal":(.84,.35,1.20,"rise"),
    "quiet":(-1.56,-.61,1.08,"fall"),
}

def norm(value):
    return ''.join(c for c in unicodedata.normalize('NFKD',value.casefold()) if c.isalnum())

def validate(text,settings):
    allowed={'read','gap','emotion','pause','shape','stress'}
    if not isinstance(settings,dict) or set(settings)-allowed:
        raise ValueError('Use performance fields '+', '.join(sorted(allowed)))
    if settings.get('pause','flow') not in ('flow','hold','keep'):
        raise ValueError('Choose flow, hold or keep')
    if settings.get('shape','off') not in (*PRESETS,'off'):
        raise ValueError('Unknown performance shape')
    if any(not isinstance(settings[k],str) or not settings[k].strip() for k in settings if k!='gap'):
        raise ValueError('Read, emotion, pause, shape and stress must be strings')
    if 'gap' in settings and (not isinstance(settings['gap'],(int,float)) or not math.isfinite(settings['gap']) or settings['gap']<0):
        raise ValueError('Gap must be a finite nonnegative number of seconds')
    if norm(settings.get('read',text))!=norm(text):
        raise ValueError('Performance read must preserve the spoken words and order')
    return settings

def edit(pcm,words,settings,sr):
    # Keep the unedited path usable without scientific Python packages.
    if settings.get('pause')=='keep' and settings.get('shape','off')=='off':
        return pcm,words,0,'off'
    import numpy as np
    raw=np.frombuffer(pcm,dtype='<i2')/32768.
    marks=[dict(w) for w in words]
    audio,cuts=trim(raw,marks,settings.get('pause','flow'),sr)
    for before,after in zip(words,marks):
        if norm(before['word']) and before['end']>before['start'] and after['end']<=after['start']:
            raise ValueError('Pause edit removed a word. Listen to the raw take and use pause=keep or retake.')
    style=settings.get('shape','off')
    if style!='off':
        accent=' '.join(norm(w) for w in settings.get('stress','').split())
        audio=shape(audio,marks,style,accent,sr)
    data=np.rint(np.clip(audio,-.999,.999)*32767).astype('<i2').tobytes()
    return data,marks,cuts,style

# Keep the complete spoken rhythm inside each phrase. Shorten only quiet sections.
def trim(x,times,pace,SR):
    """Return edited mono PCM and map both endpoints of every word into the new samples."""
    import numpy as np
    if pace == 'keep':
        return x,0
    step=max(1,round(SR*.005))
    levels=np.max(np.abs(x[:len(x)//step*step]).reshape(-1,step),axis=1)
    fired=np.flatnonzero(levels>.0038)
    if not len(fired):
        raise ValueError('Empty or inaudible voice take')
    a=max(0,int(fired[0]-5)*step)
    b=min(len(x),int(fired[-1]+9)*step)
    energy=np.sqrt(np.mean(x[:len(x)//step*step].reshape(-1,step)**2,axis=1))
    quiet=(energy<.009).astype('i')
    boundaries=np.diff(np.r_[0,quiet,0])
    cuts=[]
    for i,j in zip(np.where(boundaries==1)[0],np.where(boundaries==-1)[0]):
        cap=26 if pace=='hold' else 16
        if i*step<=a or j*step>=b or j-i<max(25,cap+6):continue
        left=int((i+cap//2)*step)
        right=int((j-cap+cap//2)*step)
        cuts.append((left,right))
    pieces=[]; cursor=a
    for left,right in cuts:
        pieces.append(x[cursor:left].copy());cursor=right
    pieces.append(x[cursor:b].copy())
    for piece in pieces:
        n=min(step,len(piece)//3)
        if n:
            piece[:n]*=np.linspace(0,1,n)
            piece[-n:]*=np.linspace(1,0,n)
    def remap(t):
        p=min(b,max(a,round(t*SR)))
        return (p-a-sum(min(max(0,p-l),r-l) for l,r in cuts))/SR
    y=np.concatenate(pieces)
    for w in times:
        for f in ['start','end']:w[f]=remap(w[f])
    return y,len(cuts)

def shape(x,marks,style,accent,sr):
    import numpy as np
    import parselmouth as pm
    from parselmouth.praat import call
    db,key,spread,contour=PRESETS[style]
    stresses=[(.44*w['end']+.56*w['start'],max(.074,min(.175,(w['end']-w['start'])*.38))) for w in marks if norm(w['word']) in accent.split()]
    snd=pm.Sound(x,sampling_frequency=sr)
    man=call(snd,'To Manipulation',.01,72,370)
    tier=call(man,'Extract pitch tier')
    ix=range(1,call(tier,'Get number of points')+1)
    t=np.array([call(tier,'Get time from index',j) for j in ix])
    pitch=np.array([call(tier,'Get value at index',j) for j in ix])
    if not len(pitch):
        return x
    def focus(t):
        return np.minimum(1,sum(np.exp(-.5*((t-b)/wid)**2) for b,wid in stresses))
    cents=12*np.log2(pitch/np.median(pitch))
    delta=key+np.clip((spread-1)*cents,-.79,.96)+(.7 if db>0 else .34)*focus(t)
    hz=pitch*2**(np.clip(delta,-1.2,1.92)/12)
    changed=call('Create PitchTier','shaped',0,len(x)/sr)
    for a,b in zip(t,hz):call(changed,'Add point',a,b)
    call([changed,man],'Replace pitch tier')
    sound=call(man,'Get resynthesis (overlap-add)').values[0]
    if len(sound)!=len(x) or not np.all(np.isfinite(sound)):
        raise ValueError('Pitch processing changed timing or produced invalid audio')
    u=np.arange(len(x))/sr
    envelope=db+1.12*focus(u)
    if contour=='fall':
        envelope+=np.interp(u/u[-1],[0,.4,.83,1],[0,.48,-.85,-1.28])
    if contour=='rise':
        envelope+=np.interp(u/u[-1],[0,.38,.85,1],[-.41,.44,.75,.24])
    gain=np.clip(.082/np.sqrt(np.mean(sound**2)),.34,2.3)
    y=sound*gain*10**(envelope/20.)
    high=np.abs(y)>.84
    y[high]=np.sign(y[high])*(.84+.15*np.tanh((np.abs(y[high])-.84)/.15))
    return y
