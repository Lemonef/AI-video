import wave,json,numpy as np
for v in ('v1_puck','v2_fenrir','v3_achird'):
    d=json.load(open(v+'.json')); w=wave.open(v+'.wav'); a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
    for who in 'NA':
        st=[]
        for l in d['lines']:
            if l['who']!=who: continue
            x=a[int(l['start']*24000):int(l['end']*24000)]
            for i in range(0,len(x)-1200,600):
                f=x[i:i+1200]
                if np.sqrt((f**2).mean())<.03: continue
                c=np.correlate(f,f,'full')[1199:]; k=60+np.argmax(c[60:340])
                if c[k]>.6*c[0]: st.append(24000/k)
        s=12*np.log2(np.array(st)); print(v,who,'median Hz',round(np.median(st)),'range semitones',round(np.percentile(s,90)-np.percentile(s,10),1))
    print(v,[(l['id'],round(l['end']-l['start'],1)) for l in d['lines']])
