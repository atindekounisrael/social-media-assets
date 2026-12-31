import json,re,soundfile as sf,sys,glob
import scipy.signal as ss
from difflib import SequenceMatcher
from faster_whisper import WhisperModel
W=WhisperModel('voix/wh',device='cpu',compute_type='int8')
L=re.findall(r"^\('(\w+)',\"(.*?)\",",open('tts.py').read(),re.M)
n=lambda x:re.sub(r'\W+',' ',x.lower()).strip()
for i,(w,t) in enumerate(L):
    a,sr=sf.read(f'voix/l{i:02d}.wav',dtype='float32'); b=ss.resample_poly(a,2,3).astype('float32')
    h=' '.join(s.text for s in W.transcribe(b,language='fr')[0])
    print(i,w,round(len(a)/sr,2),round(SequenceMatcher(None,n(t),n(h)).ratio(),2),h,flush=True)
