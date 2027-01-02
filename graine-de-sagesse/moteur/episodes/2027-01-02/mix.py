import numpy as np, soundfile as sf, json, re
from scipy.signal import resample, butter, sosfilt
sr=44100
L=re.findall(r"^\('(\w+)',\"(.*?)\",",open('tts.py').read(),re.M)
# --- réglages de l'épisode ---
gap={0:.55,1:.6,2:.3,3:.75,4:.6,5:.8,6:.45,7:.8,8:.5,9:.3,10:1.5,11:.7,12:.7}
TRISTE=(3,7)          # de la réplique i au début de la réplique j : mode mineur
TEMPO=112
CARILLON=[7,11]       # répliques accompagnées d'un carillon
DJEMBE=[1,4,8,9,10,11,12,13]
# -----------------------------
t=.35;out=[];clips=[]
for i,(w,x) in enumerate(L):
    a,s=sf.read(f'voix/l{i:02d}.wav')
    f=1.0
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
beat=60/TEMPO; sad=(out[TRISTE[0]]['t0']-.3,out[TRISTE[1]]['t0']-.2)
prog=[[52,59,64,67],[57,60,64,69]],[[62,66,69,74],[67,71,74,79],[69,73,76,81],[62,66,69,74]]
def kora(n,d=1.3):
    x=np.arange(int(d*sr))/sr;f=f0(n);return sum(np.sin(2*np.pi*f*h*x)*np.exp(-(2.6+1.8*h)*x)/h**1.25 for h in range(1,7))*np.minimum(1,x*900)*.8
def djem(grave):
    x=np.arange(int(.35*sr))/sr
    return np.sin(2*np.pi*(78*x+14*np.exp(-18*x)))*np.exp(-13*x) if grave else (np.sin(2*np.pi*330*x)*.5+rng.standard_normal(len(x))*.35)*np.exp(-38*x)
b=0;bar=0
while b<T-1:
    S=sad[0]<=b<sad[1]; P=prog[0] if S else prog[1]; ch=P[bar%len(P)]
    add(pad([n-12 for n in ch[:3]],beat*4+.6),b,0,.10 if S else .085)
    pat=[0,3,5] if S else [0,1.5,2,3,3.5,5,6,7]
    for q in pat:
        n=ch[int(rng.integers(0,4))]+(0 if S else 12*int(rng.random()<.35)); add(bala(n),b+q*beat/2,rng.uniform(-.5,.5),.13)
    add(bala(ch[0]-24,1.4),b,0,.22)
    for q in ((0,2,4,6) if S else (0,1,2,3,4,5,6,7)): add(kora(ch[(q*3)%4]+(12 if q%4==3 else 0)),b+q*beat/2+.01,-.35,.055)
    if any(out[i]['t0']-.3<=b<out[i]['t1']+.3 for i in DJEMBE):
        for q,g in ((0,1),(1.5,0),(2,0),(3,1),(4,1),(5,0),(5.5,0),(6.5,0)): add(djem(g),b+q*beat/2,.15,.20 if g else .07)
    if not S:
        for q in range(8):
            z=rng.standard_normal(int(.05*sr))*np.exp(-np.arange(int(.05*sr))/sr*90); add(np.diff(z,prepend=0),b+q*beat/2,.3,.022 if q%2 else .012)
    b+=beat*4;bar+=1
def boom(g):
    x=np.arange(int(.7*sr))/sr; return np.sin(2*np.pi*(90*x-45*x*x))*np.exp(-6*x)*g
duck=np.convolve(np.abs(v)>.02,np.ones(9000)/9000,'same'); duck=1-.45*np.clip(duck*1.6,0,1); m*=duck[:,None]*.95
fr=lambda i,q:out[i]['t0']+(out[i]['t1']-out[i]['t0'])*q
def pop(f=500):
    x=np.arange(int(.14*sr))/sr; return np.sin(2*np.pi*(f*x+1600*x*x))*np.exp(-26*x)*np.minimum(1,x*900)
def frappe():
    x=np.arange(int(.22*sr))/sr; return (np.sin(2*np.pi*(150*x-170*x*x))*np.exp(-17*x)+rng.standard_normal(len(x))*.22*np.exp(-75*x))
def vent(d):
    n=int(d*sr); z=sosfilt(butter(2,[300,900],'band',fs=sr,output='sos'),rng.standard_normal(n)); return z*np.sin(np.linspace(0,np.pi,n))**2
add(vent(1.9),fr(0,.45),.2,.35)                                  # accroche : le vide
for i,q in ((1,.27),(1,.43),(1,.56)): add(pop(420+300*q),fr(i,q),0,.30)   # jouets
add(frappe(),fr(5,.52),.3,.6)                                       # Yao tape tout seul
for q in (.02,.16,.30): add(frappe(),fr(5,q),-.4,.28)
add(frappe(),fr(7,.12),.2,.3); add(frappe(),fr(7,.40),-.2,.3)        # le ballon roule
add(frappe(),out[10]['t1']+.15,-.3,.65); add(frappe(),out[10]['t1']+.85,.3,.5)   # la passe
for j in range(3): add(pop(480+90*j),fr(12,(.24,.45,.76)[j]),0,.28)
for i in CARILLON:
    for j,n in enumerate((74,78,81,86,90)): add(bala(n,1.5),out[i]['t0']+.3+j*.22,(-1)**j*.3,.07)
fade=np.ones(N);n=int(1.2*sr);fade[-n:]=np.linspace(1,0,n)**1.5
y=(m+v[:,None]*1.25)*fade[:,None]; pk=np.abs(y).max(); y=np.tanh(y*1.15)*.86/np.tanh(max(1,pk*1.15)) if pk>.8 else y
sf.write('out/mix.wav',y,sr,subtype='PCM_16'); sf.write('out/voix.wav',v,sr)
print('T',T,'pic',np.abs(y).max(),[ (o['t0'],o['t1']) for o in out])
