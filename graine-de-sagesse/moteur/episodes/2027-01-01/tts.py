# Répliques : ('qui',"texte",vitesse). Choisit pour chaque réplique la prise la mieux comprise par faster-whisper.
import sys,re,json,numpy as np,soundfile as sf,scipy.signal as ss
L=[
('kof',"Avant les cadeaux, Papi m'a donné quelque chose qu'on ne peut pas casser.",1.0),
('nar',"Premier janvier. Toute la famille est réunie dans la cour. Mais Kofi ne regarde que son paquet.",1.0),
('pap',"Viens, mon petit. D'abord, ta bénédiction.",1.0),
('kof',"Une bénédiction ? Mais Papi, ça ne se mange pas !",1.0),
('pap',"Que cette année te trouve courageux. Que tes mains aident les autres. Et que ton cœur reste bon.",1.0),
('nar',"Puis Kofi ouvre son cadeau : une belle voiture rouge !",1.0),
('nar',"Mais le soir même, elle est déjà cassée.",.96),
('mam',"Ta voiture, oui. Mais les paroles de Papi, qui peut les casser ?",1.0),
('nar',"À la rentrée, Kofi doit réciter devant toute la classe. Ses genoux tremblent.",1.0),
('kof',"Que cette année te trouve courageux... Allez, j'essaie !",1.0),
('nar',"Sa voix tremble un peu. Mais il va jusqu'au bout.",.97),
('nar',"Retenez ceci : un cadeau peut se casser. Une parole de bénédiction, l'enfant la garde.",.96),
('nar',"Et vous, quelle bénédiction vos aînés vous ont-ils laissée ? Écrivez-la en commentaire.",1.0),
]
if __name__=='__main__':
    from kokoro_onnx import Kokoro
    from faster_whisper import WhisperModel
    from difflib import SequenceMatcher
    k=Kokoro('voix/kokoro.onnx','voix/voices.bin');W=WhisperModel('voix/wh',device='cpu',compute_type='int8')
    V=k.get_voice_style;S=V('ff_siwis')
    # (voix, facteur de hauteur, vitesse compensée)
    VO={'nar':[(S,1.0,.97)],
     'mam':[(S*.55+V('af_heart')*.45,1.0,1.0),(S*.75+V('af_heart')*.25,1.0,.97)],
     'pap':[(V('bm_george')*.35+V('am_michael')*.2+S*.45,.86,1.06),(V('im_nicola')*.6+S*.4,.92,1.0)],
     'kof':[(S*.8+V('af_bella')*.2,1.2,.84),(S,1.2,.82),(S*.7+V('jf_alpha')*.3,1.18,.85)]}
    n=lambda x:re.sub(r'\W+',' ',x.lower()).strip()
    def f0(a,s,N=2048):
        f=[]
        for j in range(0,len(a)-N,N):
            x=a[j:j+N]
            if abs(x).max()<.15: continue
            c=np.correlate(x,x,'full')[N-1:];lo,hi=s//450,s//65;f.append(s/(lo+c[lo:hi].argmax()))
        return np.median(f)
    for i in ([int(x) for x in sys.argv[1:]] or range(len(L))):
        w,t,sp=L[i];best=(-1,)
        for vi,(v,pf,s0) in enumerate(VO[w]):
            for m in (1.0,.93):
                a,sr=k.create(t,voice=v,speed=s0*sp*m,lang='fr-fr')
                x=np.where(np.abs(a)>.012)[0];a=a[max(0,x[0]-600):x[-1]+2400]
                if pf!=1:a=ss.resample(a,int(len(a)/pf))
                a=a/np.abs(a).max()*.8
                h=' '.join(z.text for z in W.transcribe(ss.resample_poly(a,2,3).astype('float32'),language='fr')[0])
                r=SequenceMatcher(None,n(t),n(h)).ratio()
                print(i,w,vi,m,round(r,3),round(len(a)/sr,2),'F0',round(f0(a,sr)),h,flush=True)
                if r>best[0]+.012:best=(r,a,vi,m)
            if best[0]>.985 and w!='kof':break
        sf.write(f'voix/l{i:02d}.wav',best[1],sr);print('  ->',i,round(best[0],3),best[2:],flush=True)
