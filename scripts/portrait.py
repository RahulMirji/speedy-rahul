#!/usr/bin/env python3
"""Scan the complete encoded Reel. Flag framing and edit candidates for human review."""
import argparse
import json
from pathlib import Path
import subprocess as sp
from fractions import Fraction
import numpy as np

def ranges(mask, minimum=1):
    edges=np.diff(np.r_[0,mask,0].astype('i'))
    return [[int(a),int(b-1)] for a,b in zip(np.where(edges==1)[0],np.where(edges==-1)[0]) if b-a>=minimum]

def measure(path):
    data=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries',
        'stream=width,height,display_aspect_ratio,r_frame_rate:frame=best_effort_timestamp_time',
        '-of','json',str(path)]))
    v=data['streams'][0]
    ts=np.array([float(f['best_effort_timestamp_time']) for f in data['frames']])
    raw=sp.check_output(['ffmpeg','-v','error','-i',str(path),'-map','0:v:0','-fps_mode','passthrough',
        '-vf','scale=90:160','-pix_fmt','gray','-f','rawvideo','-'])
    frame=np.frombuffer(raw,dtype='u1').reshape(-1,160,90)
    if len(ts)<2 or len(ts)!=len(frame):raise ValueError('Cannot verify frame times')
    top,low=frame[:,31:48],frame[:,110:130]
    # Look inside the safe picture area, avoiding captions, footer and UI overlay zones.
    bars=(np.percentile(top,95,axis=(1,2))<6)&(np.percentile(low,95,axis=(1,2))<6)
    flat=(top.std((1,2))<1.2)&(low.std((1,2))<1.2)&(frame[:,55:105].std((1,2))>18)
    z=frame[:,38:141].astype('i2')
    d=np.abs(np.diff(z,axis=0)).mean((1,2))
    neighbors=np.minimum(d[:-1],d[1:])
    flash=np.where((neighbors>9)&(np.abs(z[2:]-z[:-2]).mean((1,2))<neighbors*.51))[0]+1
    err=float(np.max(abs(np.diff(ts)-1/30)))
    ok=(v['width'],v['height'])==(1080,1920) and v.get('display_aspect_ratio','9:16')=='9:16' and Fraction(v['r_frame_rate'])==30 and err<.001
    return dict(stream=v,decoded_frames=len(ts),max_frame_interval_error_ms=round(err*1000,5),technical_pass=bool(ok),
        possible_black_bars=ranges(bars),possible_flat_mattes=ranges(flat),
        isolated_frames=flash.tolist(),low_motion=ranges(d<.035,24))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('movie',type=Path)
    p.add_argument('--report',type=Path)
    args=p.parse_args()
    report=measure(args.movie)
    save=args.report or args.movie.parent/'portrait.json'
    save.write_text(json.dumps(report,indent=2)+'\n')
    print(report['decoded_frames'],'decoded frames. Inspect inclusive frame ranges in',save)
    if not report['technical_pass']:raise SystemExit('Check portrait size, display aspect or frame timing.')
