import numpy as np, soundfile as sf, json, subprocess
from kokoro_onnx import Kokoro
k=Kokoro('voix/kokoro.onnx','voix/voices.bin')
V=lambda n:k.get_voice_style(n)
S=V('ff_siwis')
voices={'nar':(S,1.0),'mam':(S*.55+V('af_heart')*.45,1.0),'pap':(V('bm_george')*.55+V('am_michael')*.25+S*.2,.88)}
L=[
('nar',"Parents, une seule phrase peut abîmer la confiance d'un enfant.",.97),
('nar',"Ce soir-là, Kofi rentre de l'école avec une mauvaise note.",.97),
('mam',"Quatre sur vingt ? Mais tu es vraiment nul, Kofi !",1.08),
('nar',"Kofi baisse la tête. Et dans son cœur, quelque chose se fane.",.92),
('nar',"Le lendemain, en classe, il connaît la réponse. Mais il n'ose plus lever la main.",.97),
('nar',"Son grand-père a tout compris.",.95),
('pap',"Ma fille, quand une plante pousse mal, on ne l'insulte pas. On l'arrose.",1.0),
('nar',"Alors, maman s'assoit près de Kofi.",.95),
('mam',"Pardon, mon fils. Ta note est mauvaise, mais toi, tu n'es pas nul. Montre-moi ce que tu n'as pas compris.",.93),
('nar',"Dix minutes ensemble, chaque soir. Et peu à peu, Kofi relève la tête.",.97),
('nar',"Retenez ceci : on corrige l'erreur, jamais la valeur de l'enfant.",.93),
('nar',"Et vous, quelle parole vous a fait grandir ? Dites-le en commentaire.",.97),
]
out=[]
for i,(w,t,s) in enumerate(L):
    v,m=voices[w]
    a,sr=k.create(t,voice=v,speed=s*m,lang='fr-fr')
    idx=np.where(np.abs(a)>.012)[0]; a=a[max(0,idx[0]-600):idx[-1]+2400]
    a=a/np.max(np.abs(a))*.8
    sf.write(f'voix/l{i:02d}.wav',a,sr); out.append({'who':w,'text':t,'dur':len(a)/sr})
from faster_whisper import WhisperModel
from difflib import SequenceMatcher
W=WhisperModel('small',device='cpu',compute_type='int8')
import scipy.signal as ss,re
for i,o in enumerate(out):
    a,sr=sf.read(f'voix/l{i:02d}.wav',dtype='float32'); b=ss.resample_poly(a,2,3).astype('float32')
    seg,_=W.transcribe(b,language='fr',word_timestamps=True); ws=[(w.word.strip(),w.start,w.end) for s in seg for w in s.words]
    n=lambda x:re.sub(r'\W+',' ',x.lower()).strip()
    o['heard']=' '.join(w[0] for w in ws); o['words']=ws
    print(i,o['who'],round(o['dur'],2),round(SequenceMatcher(None,n(o['text']),n(o['heard'])).ratio(),2),o['heard'])
json.dump(out,open('voix/lines.json','w'),ensure_ascii=False)
print(sum(o['dur'] for o in out))
