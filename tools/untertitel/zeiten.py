# Korrigiert Zeiten der Mitschrift und erkennt übersehene Sprachstellen nach.
import json, wave, numpy as np, sys
from faster_whisper.vad import get_speech_timestamps, VadOptions
from faster_whisper import WhisperModel
SR=16000
# Aufruf: python3 zeiten.py TON.wav ROH.json AUSGABE.json MODELLORDNER [Startsekunde] [Sprache, Standard ja]
wav,roh,aus,modell=sys.argv[1:5]; ab=float(sys.argv[5]) if len(sys.argv)>5 else 0; sprache=sys.argv[6] if len(sys.argv)>6 else 'ja'
w=wave.open(wav); audio=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
sp=[(c['start']/SR,c['end']/SR) for c in get_speech_timestamps(audio,VadOptions(threshold=0.4,min_silence_duration_ms=300,speech_pad_ms=150))]
segs=[s for s in json.load(open(roh)) if s['start']>ab]  # Vorspann oder Trailer überspringen
def need(t): return 0.6+0.22*len(t)
for s in segs:
    if s['end']-s['start'] > need(s['text'])+2.5:
        ch=[(max(a,s['start']),min(b,s['end'])) for a,b in sp if b>s['start'] and a<s['end']]
        if ch:
            cl=[list(ch[-1])]
            for a,b in reversed(ch[:-1]):
                if cl[0][0]-b<1.2: cl[0][0]=a
                else: break
            ns=cl[0][0]; ne=cl[0][1]
            if ne-ns>=0.5: s['start'],s['end']=round(ns,2),round(min(s['end'],max(ne,ns+need(s['text']))),2)
            else: s['start']=round(s['end']-need(s['text']),2)
        else: s['start']=round(s['end']-need(s['text']),2)
# ungedeckte Sprache finden
gaps=[]
for a,b in sp:
    if a<ab or b-a<1.0: continue
    cov=sum(max(0,min(b,s['end'])-max(a,s['start'])) for s in segs)
    if cov<0.3*(b-a): gaps.append((a,b))
print('Lücken mit Sprache:',len(gaps),round(sum(b-a for a,b in gaps)),'s')
m=WhisperModel(modell,device='cpu',compute_type='int8',cpu_threads=4)
new=[]
for a,b in gaps:
    clip=audio[int(max(0,a-0.3)*SR):int((b+0.3)*SR)]
    r,_=m.transcribe(clip,language=sprache,beam_size=5,vad_filter=False,condition_on_previous_text=False,no_repeat_ngram_size=4)
    txt=''.join(x.text for x in r if x.no_speech_prob<0.6 and x.avg_logprob>-1.0).strip()
    if txt and len(set(txt))>1: new.append({'start':round(a,2),'end':round(b,2),'text':txt,'neu':1})
print('neu erkannt:',len(new))
allseg=sorted(segs+new,key=lambda s:s['start'])
for i in range(len(allseg)-1):
    if allseg[i]['end']>allseg[i+1]['start']: allseg[i]['end']=max(allseg[i]['start']+0.4,allseg[i+1]['start']-0.05)
json.dump(allseg,open(aus,'w'),ensure_ascii=False,indent=0)
with open(aus.replace('.json','.txt'),'w') as f:
    for i,s in enumerate(allseg): f.write(f"{i}\t{s['start']:.2f}\t{s['end']:.2f}\t{'*' if s.get('neu') else ''}{s['text']}\n")
