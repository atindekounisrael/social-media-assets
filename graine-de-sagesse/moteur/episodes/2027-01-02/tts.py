# Répliques : ('qui',"texte",vitesse). Choisit pour chaque réplique la prise la mieux comprise par faster-whisper.
import sys,re,json,numpy as np,soundfile as sf,scipy.signal as ss
L=[
('nar',"Il avait tous les jouets... et personne pour jouer.",.97),
('nar',"Voici Yao. Un ballon, un camion, un cerf-volant... Tout est à lui !",1.0),
('kof',"Yao ! On joue ensemble ?",1.0),
('yao',"Non ! C'est mon ballon. Ne touche pas !",1.0),
('nar',"Alors Kofi et Aminata s'en vont. Avec de vieux tissus, ils fabriquent leur propre ballon.",1.0),
('nar',"Là-bas, tout le monde s'amuse ! Mais Yao tape tout seul dans son ballon. Personne ne le renvoie.",1.0),
('yao',"Mamie, j'ai tous les jouets. Pourquoi je m'ennuie ?",1.0),
('mami',"Un ballon, mon petit, c'est fait pour revenir. Mais il faut quelqu'un en face.",.97),
('nar',"Le petit garçon sourit. Il prend son ballon, et il court !",1.0),
('yao',"Kofi ! Aminata ! Vous voulez jouer avec moi ?",1.0),
('kof',"D'accord ! Je tire, et après, c'est ton tour !",1.0),
('nar',"Ce jour-là, Yao a prêté un ballon. Et il a gagné deux amis.",.97),
('nar',"Chers parents, ne forcez pas. Montrez l'exemple, proposez chacun son tour, et félicitez le geste.",.98),
('nar',"Et chez vous, quel jouet est le plus difficile à prêter ? Dites-le en commentaire.",1.0),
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
     'mami':[(S*.6+V('bf_emma')*.4,.9,1.04),(S*.75+V('af_heart')*.25,.9,1.04)],
     'yao':[(S*.6+V('jf_alpha')*.4,1.13,.88)],
     'kof':[(S*.7+V('jf_alpha')*.3,1.18,.85)]}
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
            if best[0]>.985 and w not in('kof','yao'):break
        sf.write(f'voix/l{i:02d}.wav',best[1],sr);print('  ->',i,round(best[0],3),best[2:],flush=True)
