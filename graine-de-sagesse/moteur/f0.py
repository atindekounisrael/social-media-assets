import soundfile as sf,numpy as np
for i in ('02','06','08','00'):
    a,s=sf.read(f'voix/l{i}.wav');n=2048;f=[]
    for j in range(0,len(a)-n,n):
        x=a[j:j+n]
        if abs(x).max()<.15: continue
        c=np.correlate(x,x,'full')[n-1:];lo,hi=s//350,s//65;f.append(s/(lo+c[lo:hi].argmax()))
    print(i,'F0',np.median(f))
