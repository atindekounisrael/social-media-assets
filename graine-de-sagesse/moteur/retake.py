import numpy as np,soundfile as sf,re,scipy.signal as ss
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
from difflib import SequenceMatcher
k=Kokoro('voix/kokoro.onnx','voix/voices.bin');W=WhisperModel('voix/wh',device='cpu',compute_type='int8')
V=k.get_voice_style;S=V('ff_siwis')
P=[V('bm_george')*.35+V('am_michael')*.2+S*.45, V('im_nicola')*.6+S*.4, V('em_alex')*.6+S*.4]
M=[S*.55+V('af_heart')*.45,S*.75+V('af_heart')*.25,S*.6+V('if_sara')*.4]
n=lambda x:re.sub(r'\W+',' ',x.lower()).strip()
J={6:("Ma fille, quand une plante pousse mal, on ne l'insulte pas. On l'arrose.",["Ma fille, quand une plante pousse mal, on ne l'insulte pas. On l'arrose.","Ma fille, quand une plante pousse mal, on ne l'insulte pas... on l'arrose !"],P,[.9,1.0]),
0:("Parents, une seule phrase peut abîmer la confiance d'un enfant.",["Parents ! Une seule phrase peut abîmer la confiance d'un enfant.","Parents, une seule phrase peut abîmer la confiance d'un enfant."],[S],[.9,.94]),
2:("4 sur 20 mais tu es vraiment nul kofi",["Quatre sur vingt ? Mais tu es vraiment nul, Kofi !","Quatre sur vingt ? Mais tu es vraiment nul, Kophi !"],M,[1.0]),
9:("Dix minutes ensemble, chaque soir. Et peu à peu, Kofi relève la tête.",["Dix minutes ensemble, chaque soir. Et peu à peu, Kofi relève la tête.","Dix minutes ensemble, chaque soir. Et, peu à peu, Kofi... relève la tête."],[S],[.9,.95])}
for i,(ref,ts,vs,sp) in J.items():
    best=(-1,)
    for t in ts:
        for vi,v in enumerate(vs):
            for s in sp:
                a,sr=k.create(t,voice=v,speed=s,lang='fr-fr');x=np.where(np.abs(a)>.012)[0];a=a[max(0,x[0]-600):x[-1]+2400];a=a/np.abs(a).max()*.8
                q=a if i!=6 else ss.resample(a,int(len(a)/(.86 if vi==0 else .94)))
                b=ss.resample_poly(q,2,3).astype('float32');h=' '.join(z.text for z in W.transcribe(b,language='fr')[0]);r=SequenceMatcher(None,n(ref),n(h)).ratio()
                print(i,vi,s,round(r,3),h,flush=True)
                if r>best[0]:best=(r,a,vi,s)
    sf.write(f'voix/n{i:02d}.wav',best[1],sr);print('->',i,best[0],best[2:])
