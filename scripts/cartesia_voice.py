#!/usr/bin/env python3
"""Cartesia SSE paragraph synthesis with word times. Edits are applied after caching.

Credentials are read only from the environment. No provider fallback and no
API-key CLI argument: keys should not enter shell history or process listings.
"""
import argparse
import base64
import hashlib
import json
import os
import urllib.request
import wave
import sys
from pathlib import Path
from performance import edit, validate


def synthesize(text,key,voice,model,api_version,sample_rate,speed,emotion):
    body={'model_id':model,'transcript':text,'voice':{'mode':'id','id':voice},'language':'en',
        'output_format':{'container':'raw','encoding':'pcm_s16le','sample_rate':sample_rate},'add_timestamps':True,'generation_config':{'speed':speed,'volume':1,'emotion':emotion}}
    request=urllib.request.Request('https://api.cartesia.ai/tts/sse',data=json.dumps(body).encode(),
        headers={'X-API-Key':key,'Cartesia-Version':api_version,'Content-Type':'application/json'})
    audio=[];words=[];done=False
    with urllib.request.urlopen(request,timeout=90) as response:
        for raw in response:
            line=raw.decode().strip()
            if not line.startswith('data:'):continue
            message=json.loads(line[5:].strip());kind=message.get('type')
            if kind=='error':raise RuntimeError('Cartesia returned an error; inspect the provider dashboard without exposing credentials')
            if kind=='chunk' and message.get('data'):audio.append(base64.b64decode(message['data']))
            if kind=='timestamps':
                timing=message.get('word_timestamps',{})
                for word,start,end in zip(timing.get('words',[]),timing.get('start',[]),timing.get('end',[])):
                    words.append({'word':word,'start':start,'end':end})
            if kind=='done':done=True
    if not done or not audio or not words:raise RuntimeError('Incomplete audio or missing native word times')
    return b''.join(audio),words


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--script',type=Path,required=True,help='JSON list of natural paragraphs with stable id/text')
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--voice',default=os.environ.get('CARTESIA_VOICE_ID'))
    parser.add_argument('--model',default='sonic-3.6');parser.add_argument('--api-version',default='2025-04-16')
    parser.add_argument('--sample-rate',type=int,default=48000);parser.add_argument('--gap',type=float,default=.045)
    parser.add_argument('--speed',type=float,default=1.2)
    parser.add_argument('--resume',action='store_true',help='Reuse content-addressed paragraph takes in an existing output folder')
    args=parser.parse_args();key=os.environ.get('CARTESIA_API_KEY') or os.environ.get('VOICE_API')
    if not args.voice:parser.error('Set CARTESIA_VOICE_ID or supply --voice with an authorized voice UUID')
    if args.gap<0:parser.error('Gap cannot be negative')
    if args.output.exists() and not args.resume:parser.error('Output already exists; use --resume to reuse cached takes')
    paragraphs=json.loads(args.script.read_text());args.output.mkdir(parents=True,exist_ok=True)
    if not paragraphs:parser.error('Provide at least one paragraph')
    # Use the host's normal installation first, then the isolated local speech cache.
    cached=Path.home()/'.cache'/'speedy-rahul'/sys.implementation.cache_tag
    if cached.is_dir():sys.path.append(str(cached))
    for paragraph in paragraphs:
        perf=validate(paragraph['text'],paragraph.get('performance',{}))
        if perf.get('pause')!='keep' or perf.get('shape','off')!='off':
            import numpy
        if perf.get('shape','off')!='off':
            try:
                import parselmouth
            except ImportError:
                parser.error('Install praat-parselmouth for shape presets. See references/voice.md.')
    takes=args.output/'takes';takes.mkdir(exist_ok=True)
    all_audio=[];all_words=[];samples=0;segments=[]
    for i,paragraph in enumerate(paragraphs):
        perf=paragraph.get('performance',{})
        text=perf.get('read',paragraph['text'])
        emotion=perf.get('emotion','confident')
        fingerprint=json.dumps({'text':text,'voice':args.voice,'model':args.model,'emotion':emotion,
            'apiVersion':args.api_version,'sampleRate':args.sample_rate,'speed':args.speed},sort_keys=True)
        digest=hashlib.sha256(fingerprint.encode()).hexdigest()[:24]
        cached_audio=takes/(digest+'.wav');cached_words=takes/(digest+'.json')
        if cached_audio.exists() and cached_words.exists():
            with wave.open(str(cached_audio),'rb') as cached:
                if cached.getnchannels()!=1 or cached.getsampwidth()!=2 or cached.getframerate()!=args.sample_rate:
                    raise RuntimeError('Cached PCM format differs')
                pcm=cached.readframes(cached.getnframes())
            words=json.loads(cached_words.read_text())
        else:
            if not key:parser.error('Uncached paragraph needs CARTESIA_API_KEY or VOICE_API')
            pcm,words=synthesize(text,key,args.voice,args.model,args.api_version,args.sample_rate,args.speed,emotion)
            with wave.open(str(cached_audio),'wb') as cached:
                cached.setnchannels(1);cached.setsampwidth(2);cached.setframerate(args.sample_rate);cached.writeframes(pcm)
            cached_words.write_text(json.dumps(words,indent=2)+'\n')
        if len(pcm)%2:raise RuntimeError('Invalid PCM byte count')
        raw=len(pcm)/2/args.sample_rate
        pcm,words,cuts,shape=edit(pcm,words,perf,args.sample_rate)
        offset=samples/args.sample_rate
        all_words.extend({**word,'start':word['start']+offset,'end':word['end']+offset,'paragraph':paragraph['id']} for word in words)
        duration=len(pcm)/2/args.sample_rate
        gap=round(perf.get('gap',args.gap if i+1<len(paragraphs) else 0)*args.sample_rate)
        segments.append(dict(id=paragraph['id'],start=offset,sourceSeconds=raw,duration=duration,
            emotion=emotion,requestedSpeed=args.speed,shape=shape,pause=perf.get('pause','flow'),
            shortenedPauses=cuts,gap=gap/args.sample_rate))
        all_audio.extend([pcm,bytes(2*gap)])
        samples+=len(pcm)//2+gap
        print(f'Paragraph {i+1}/{len(paragraphs)}: {duration:.2f}s',flush=True)
    with wave.open(str(args.output/'narration.wav'),'wb') as output:
        output.setnchannels(1);output.setsampwidth(2);output.setframerate(args.sample_rate);output.writeframes(b''.join(all_audio))
    (args.output/'words.json').write_text(json.dumps(all_words,indent=2)+'\n')
    (args.output/'segments.json').write_text(json.dumps(segments,indent=2)+'\n')
    (args.output/'voice-manifest.json').write_text(json.dumps({'provider':'Cartesia','model':args.model,
        'sampleRate':args.sample_rate,'generationSpeed':args.speed,'duration':samples/args.sample_rate,'timestamps':'native, remapped after pause cuts and paragraph gaps'},indent=2)+'\n')


if __name__=='__main__': main()
