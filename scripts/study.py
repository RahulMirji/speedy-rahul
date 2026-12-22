#!/usr/bin/env python3
"""Extract local reference contact sheets and exact frame samples. No network, no copied soundtrack."""
import argparse, json, math, subprocess
from pathlib import Path
from fractions import Fraction
from PIL import Image, ImageDraw

FILMS = {
 'argus': ('Video-40166.mp4',[.1,.6,1.21,2.16,3.44,5.27,7.35,10.85,17,24.5,35.4,48.86]),
 'supabase': ('AQOnV0N-hmvwgbmhnAAIl9FprbO-WvFuEr9IQ0cy6MgP7888jigdvtPTezF6xCFgMl1h7dYMQSz2lDwJPPIQCY0rX2GAxwMtGZO_Ve0.mp4',
  [1.2,3.6,8.4,12,14.4,21.6,22.8,25.2,28.8,30.06,32.4,34.8,44.4,50.4,55.2,62.4,68.4,72,76.8,79.2,87.6,92.4,97.2,111.6,120,124.8,127.2,130.55,132,134.4,142.8,146.4]),
 'stripe': ('AQPmtNegM93e_qaIZ_tZMB2PAf0vw6t1S5Wzn8ColrAYAxDIDTXVIOftjHgqQ6Oi0-i8srm8egs9OWAjn49nADML_ZDU0Z9mH5-sy2A.mp4',
  [1.2,5.35,8.05,12.5,15.1,16.2,18.5,21.1,25.5,30.6,36.97,38,39.4,42.03,44.14,60.1,65.25,68.1,72.8,87.1,88.9,89.98,105.8,107.4,109.25,120.65,123.65,127.05])}

# Study local releases without redistributing clips, voices or the profile image.
SERIES={
 'shortlag': ('43.ai-lag/short',[.25,2.1,4.12,6.3,9.8,13,20,27,36,42,51,58.4]),
 'earth': ('40.silent-earth-urgent',[.1,1.88,3.76,4.8,6.14,12,17,39,72,134,178,197]),
 'vercel': ('41.vercel-bash',[.2,.55,1.16,3.97,6.1,8,22,44,68,89,105,118.3]),
 'compiler': ('42.typescript-go',[.1,3.1,4.32,6.51,10.7,21,43,69,89,104,111,116.5]),
 'lag': ('43.ai-lag',[.4,2.13,3.3,6.1,14,29,42,55,68,76,81,87.98]),
 'gift': ('44.claude-gift',[.1,2.85,4.75,5.61,6.58,19,42,61,65,68.77,71.12,77.94]),
 'astra': ('45.astra-monster',[.08,1.74,2.06,2.13,2.23,2.84,5.12,15.27,42.4,59.99,66.84,71.47]),
}

def extract(src, out, seconds, label):
    info=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries',
        'stream=avg_frame_rate,width,height,duration','-of','json',str(src)]))['streams'][0]
    rate=float(Fraction(info['avg_frame_rate']))
    out.mkdir(exist_ok=True,parents=True)
    manifest=[]
    sheet=None
    for i,s in enumerate(seconds):
        if s<0 or ('duration' in info and s>=float(info['duration'])):raise SystemExit(f'Outside clip at {s}')
        f=round(s*rate)
        image=out/f'{label}-{i:03d}.png'
        subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-ss',f'{math.floor(f*1000000/rate)/1000000:.6f}','-i',str(src),
            '-frames:v','1',str(image)],check=True)
        if i%12==0:sheet=Image.new('RGB',(4*242,3*452),'#262727')
        with Image.open(image) as im:
            im.thumbnail((235,417))
            x,y=i%4*242,i%12//4*452
            sheet.paste(im,(x+(242-im.width)//2,y+4))
        d=ImageDraw.Draw(sheet)
        d.text((x+8,y+426),f'{label}    {f/rate:.2f}s    f{f}',fill='white')
        manifest.append(dict(image=image.name,seconds=f/rate,frame=f))
        if i%12==11 or i==len(seconds)-1:sheet.save(out/f'{label}-sheet-{i//12+1:02d}.jpg',quality=92)
    (out/f'{label}-index.json').write_text(json.dumps(manifest,indent=2)+'\n')
    print(f'{label}: {len(seconds)} frames in {out}')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('source',help='supabase, stripe, argus, '+', '.join(SERIES)+' or a local video path')
    p.add_argument('output',type=Path)
    p.add_argument('--times',type=float,nargs='+')
    args=p.parse_args()
    if args.source in SERIES:
        name,default=SERIES[args.source]
        from series import PROJECT
        src=PROJECT/'videos'/name/'final.mp4'
        times=args.times or default
        label=args.source
    elif args.source in FILMS:
        name,default=FILMS[args.source]
        src=Path.home()/'Downloads'/name
        times=args.times or default
        label=args.source
    else:
        src=Path(args.source)
        if not args.times:p.error('Provide --times in seconds for your video')
        times=args.times
        label='study'
    if not src.is_file():p.error('Local clip unavailable. Use the written breakdown or supply a local video path with --times.')
    extract(src,args.output,times,label)

if __name__=='__main__':main()
