import numpy as np, soundfile as sf, json, re
from scipy.signal import resample, butter, sosfilt
sr=44100
L=re.findall(r"^\('(\w+)',\"(.*?)\",",open('tts.py').read(),re.M)
gap={0:.55,1:.35,2:.55,3:.6,4:.5,5:.35,6:.6,7:.35,8:.6,9:.6,10:.7}
t=.35;out=[];clips=[]
for i,(w,x) in enumerate(L):
    a,s=sf.read(f'voix/l{i:02d}.wav')
    f=.86 if w=='pap' else 1.0
    a=resample(a,int(len(a)*sr/s/f))
    a=sosfilt(butter(2,80,'high',fs=sr,output='sos'),a)
    e=np.sqrt(np.convolve(a**2,np.ones(1500)/1500,'same')); a=a*(.16/np.maximum(e,.05))**.35
    a=a/np.sqrt(np.mean(a[np.abs(a)>.01]**2))*.13; a=np.tanh(a*1.3)/1.3
    d=len(a)/sr; env=[float(np.sqrt(np.mean(a[int(k*sr/30):int((k+1)*sr/30)]**2))) for k in range(int(d*30))]
    m=max(env); out.append(dict(who=w,text=x,t0=round(t,3),t1=round(t+d,3),env=[round(v/m,2) for v in env])); clips.append((t,a)); t+=d+gap.get(i,0)
T=t+3.2; N=int(T*sr); v=np.zeros(N)
for s,a in clips: i=int(s*sr); v[i:i+len(a)]+=a
json.dump(dict(T=T,lines=out),open('timing.json','w'),ensure_ascii=False)
m=np.zeros((N,2)); rng=np.random.default_rng(3)
f0=lambda n:440*2**((n-69)/12)
def add(sig,at,pan=0,g=1):
    i=int(at*sr)
    if i>=N or i<0:return
    s=sig[:N-i]*g; m[i:i+len(s),0]+=s*(1-pan)*.7; m[i:i+len(s),1]+=s*(1+pan)*.7
def bala(n,d=.9):
    x=np.arange(int(d*sr))/sr;f=f0(n)
    return (np.sin(2*np.pi*f*x)*np.exp(-5*x)+.35*np.sin(2*np.pi*f*3.93*x)*np.exp(-16*x)+.12*np.sin(2*np.pi*f*9.2*x)*np.exp(-40*x))*np.minimum(1,x*400)
def pad(ns,d):
    x=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f0(n)*x+k)+.4*np.sin(2*np.pi*f0(n)*1.004*x) for k,n in enumerate(ns)); e=np.minimum(1,x/.6)*np.minimum(1,(d-x)/.6); return s*e/len(ns)
beat=60/92; sad=(out[2]['t0'],out[5]['t0']-.2)
prog=[[57,64,69,72],[53,60,65,69]],[[60,64,67,72],[65,69,72,77],[57,64,69,72],[67,71,74,79]]
b=0;bar=0
while b<T-1:
    S=sad[0]<=b<sad[1]; P=prog[0] if S else prog[1]; ch=P[bar%len(P)]
    add(pad([n-12 for n in ch[:3]],beat*4+.6),b,0,.10 if S else .085)
    pat=[0,3,5] if S else [0,1.5,2,3,3.5,5,6,7]
    for q in pat:
        n=ch[int(rng.integers(0,4))]+(0 if S else 12*int(rng.random()<.35)); add(bala(n),b+q*beat/2,rng.uniform(-.5,.5),.13)
    add(bala(ch[0]-24,1.4),b,0,.22)
    if not S:
        for q in range(8):
            z=rng.standard_normal(int(.05*sr))*np.exp(-np.arange(int(.05*sr))/sr*90); add(np.diff(z,prepend=0),b+q*beat/2,.3,.022 if q%2 else .012)
    b+=beat*4;bar+=1
def boom(g):
    x=np.arange(int(.7*sr))/sr; return np.sin(2*np.pi*(90*x-45*x*x))*np.exp(-6*x)*g
duck=np.convolve(np.abs(v)>.02,np.ones(9000)/9000,'same'); duck=1-.45*np.clip(duck*1.6,0,1); m*=duck[:,None]*.95
h=out[0]; add(boom(.5),h['t0']+ (h['t1']-h['t0'])*.42)
add(boom(.3),out[2]['t0']-.05)
x=np.arange(int(1.6*sr))/sr
for k,s in enumerate(out[9:10]): 
    for j,n in enumerate((72,76,79,84)): add(bala(n,1.2),s['t0']+.5+j*.75,0,.12)
w=sosfilt(butter(2,[1200,5000],'band',fs=sr,output='sos'),rng.standard_normal(int(3*sr)))*np.hanning(int(3*sr))*.03
add(w,out[6]['t0']+1.2)
fade=np.ones(N);n=int(1.2*sr);fade[-n:]=np.linspace(1,0,n)**1.5
y=(m+v[:,None]*1.25)*fade[:,None]; pk=np.abs(y).max(); y=np.tanh(y*1.15)*.86/np.tanh(max(1,pk*1.15)) if pk>.8 else y
sf.write('out/mix.wav',y,sr,subtype='PCM_16'); sf.write('out/voix.wav',v,sr)
print('T',T,'pic',np.abs(y).max(),[ (o['t0'],o['t1']) for o in out])
