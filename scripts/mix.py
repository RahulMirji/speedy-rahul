"""Cue-linked, locally generated foley and measured audio delivery."""
import json, math, random, re, subprocess, sys, wave
from array import array
from pathlib import Path

SR=48000
TAU=math.tau

def run(*args):
    return subprocess.run(['ffmpeg','-nostdin','-hide_banner','-y',*map(str,args)],capture_output=True,check=False)

def checked(*args):
    result=run(*args)
    if result.returncode:
        raise SystemExit(result.stderr.decode(errors='replace')[-1500:])
    return result

def foley(kind,path,seed):
    if kind.startswith('media/'):
        f=(path/kind).resolve()
        if not f.is_file() or (path/'media').resolve() not in f.parents:
            raise SystemExit(f'Check local sound {kind}')
        pcm=checked('-i',f,'-vn','-ac',1,'-ar',SR,'-f','f32le','-').stdout
        x=array('f',pcm)
        if sys.byteorder!='little':x.byteswap()
        return x
    sizes={'tap':.104,'key':.071,'fail':.34,'air':.38,'match':.21,'ok':.54,'paper':.46,'pop':.15,'slide':.22}
    if kind not in sizes:
        raise SystemExit(f'Unknown sound {kind}. Choose {list(sizes)} or a local media/ file.')
    rng=random.Random(372+seed)
    x=array('f')
    lp=0
    smooth=0
    dur=sizes[kind]
    detune=1+rng.uniform(-.022,.022)
    for i in range(round(dur*SR)):
        t=i/SR
        u=t/dur
        noise=rng.uniform(-1,1)
        lp+=.18*(noise-lp)
        smooth+=.045*(lp-smooth)
        def ping(freq,decay,delay=0):
            a=t-delay
            return 0 if a<0 else math.sin(TAU*freq*a*detune)*math.exp(-a*decay)*min(1,850*a)
        if kind=='tap':
            s=ping(345,53)+.45*ping(1110,87)+.85*noise*math.exp(-240*t)+.18*ping(630,88,.021)
        elif kind=='key':
            s=.72*ping(760,125)+1.6*(noise-lp)*math.exp(-210*t)+.38*ping(369,72,.016)
        elif kind=='fail':
            s=ping(330,13)+.85*ping(246.94,14,.102)+.18*ping(494,18,.10)
        elif kind=='match':
            s=ping(831,24)+.41*ping(1662,38)+.65*ping(1246,26,.048)
        elif kind=='ok':
            s=.78*ping(659.26,11)+ping(987.77,10,.097)+.29*ping(1975.54,17,.097)
        elif kind=='paper':
            s=(.52*lp+.24*noise+.21*math.sin(TAU*(95*t+67*t*t)))*(.6+.4*math.sin(TAU*32*t))*math.sin(math.pi*u)**.8+.42*ping(260,66,.35)
        elif kind=='pop':
            s=math.sin(TAU*(640*t-1580*t*t))*math.exp(-31*t)+.4*ping(289,38)
        else:
            s=(lp-smooth+.12*math.sin(TAU*(102*t+225*t*t)))*math.sin(math.pi*u)**(3 if kind=='air' else 1.8)
        x.append(s*min(1,t*1600,(dur-t)*250))
    return x

def meter(f):
    r=checked('-i',f,'-vn','-af','loudnorm=I=-16:LRA=8:TP=-2:print_format=json','-f','null','-')
    return json.loads(re.findall(r'\{[^{}]*"input_i"[^{}]*\}',r.stderr.decode())[-1])

def mix(path,score):
    n=round(score['duration']*SR)
    track=array('f',[0])*n
    for i,event in enumerate(score['fx']):
        samples=foley(event['kind'],path,i)
        peak=max(map(abs,samples),default=0)
        if not peak:raise SystemExit('Silent effect: '+event['kind'])
        gain=10**(event['db']/20)/peak
        start=round(event['time']*SR)
        for k,s in enumerate(samples):
            if start+k>=n:break
            track[start+k]+=gain*s*min(1,(n-start-k)/480)
    peak=max(map(abs,track))
    if not peak or peak>=1:raise SystemExit('SFX stem clips or is empty. Rebalance the events.')
    data=array('h',(round(v*32767) for v in track))
    if sys.byteorder!='little':data.byteswap()
    with wave.open(str(path/'sfx.wav'),'wb') as out:
        out.setparams((1,2,SR,n,'NONE','none'))
        out.writeframes(data.tobytes())
    src=path/'voice/narration.wav'
    voice_i=float(meter(src)['input_i'])
    if not math.isfinite(voice_i):raise SystemExit('Silent narration')
    args=['-i',src,'-i',path/'sfx.wav']
    chain=f'[0:a]volume={-16-voice_i:.3f}dB,aresample={SR},apad=whole_len={n}[v];[v][1:a]amix=inputs=2:duration=first:normalize=0,atrim=end_sample={n}'
    base=path/'premix.wav'
    checked(*args,'-filter_complex',chain,'-ar',SR,'-c:a','pcm_f32le',base)
    stats=meter(base)
    cfg='loudnorm=I=-16:TP=-2:LRA=8:linear=true'+''.join(':'+k+'='+stats[v] for k,v in
        [('measured_I','input_i'),('measured_LRA','input_lra'),('measured_TP','input_tp'),('measured_thresh','input_thresh'),('offset','target_offset')])
    checked('-i',base,'-af',f'{cfg},aresample={SR},apad=whole_len={n},atrim=end_sample={n}','-c:a','pcm_s24le',path/'mix.wav')
    base.unlink()

def finish(path,score):
    tmp=path/'pending.mp4'
    checked('-i',path/'picture.mp4','-i',path/'mix.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-ar',SR,'-movflags','+faststart',tmp)
    streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(tmp)]))['streams']
    v,a=streams
    levels=meter(tmp)
    report={'frames':int(v['nb_frames']),'video':float(v['duration']),'audio':float(a['duration']),
            'fps':v['r_frame_rate'],'size':[v['width'],v['height']],'audio_codec':a['codec_name'],
            'video_codec':v['codec_name'],'LUFS':float(levels['input_i']),'dBTP':float(levels['input_tp']),
            'fx_count':len(score['fx'])}
    ok=(report['frames']==score['frames'] and max(abs(report[k]-score['duration']) for k in ['video','audio'])<.05 and
        report['size']==([1920,1080] if score.get('kit')=='youtube-kit' else [1080,1920]) and report['fps']=='30/1' and v['codec_name']=='h264' and
        a['codec_name']=='aac' and -18<=report['LUFS']<=-14 and report['dBTP']<=-1)
    report['technical_pass']=ok
    (path/'qc.json').write_text(json.dumps(report,indent=2)+'\n')
    print(report)
    if not ok:raise SystemExit('Technical review failed. Inspect pending.mp4 and qc.json before release.')
    checked('-v','error','-xerror','-i',tmp,'-f','null','-')
    tmp.replace(path/'final.mp4')
    print(path/'final.mp4')
