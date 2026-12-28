import soundfile as sf,numpy as np,json,glob,sherpa_onnx as so
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
R=json.load(open('src/roteiro.json'));k=Kokoro('kokoro/kokoro-v1.0.onnx','kokoro/voices-v1.0.bin')
g=lambda p:glob.glob('asr/sherpa*/*'+p)[0]
r=so.OfflineRecognizer.from_whisper(encoder=g('encoder.int8.onnx'),decoder=g('decoder.int8.onnx'),tokens=g('tokens.txt'),language='pt',num_threads=2)
for p,S in R.items():
    st=0;voz=[];D=[];Q=[]
    for i,s in enumerate(S):
        cur=.2;q=[];parts=[np.zeros(int(.2*48000),'float32')]
        for j,t in enumerate(s):
            a,sr=k.create(t,voice='pm_alex',speed=1.06,lang='pt-br')
            w=np.where(np.abs(a)>.01)[0];a=a[max(0,w[0]-700):w[-1]+1900]
            a=resample_poly(a,2,1).astype('float32');a*=.13/np.sqrt((a[np.abs(a)>.02]**2).mean())
            q.append(round(cur,3));gap=np.zeros(int((0.05 if not t[-1] in '.!?' else .16)*48000),'float32');parts+=[a,gap];cur+=(len(a)+len(gap))/48000
        d=max(cur+(1.9 if i==len(S)-1 else .2),3);d=np.ceil(d*30)/30
        x=np.concatenate(parts);y=np.zeros(int(round(d*48000)),'float32');y[:min(len(x),len(y))]=x[:len(y)];voz.append(y);D.append(float(d));Q.append(q)
        z=r.create_stream();z.accept_waveform(48000,y);r.decode_stream(z);print(p,i,round(d,2),q,z.result.text,flush=True)
    sf.write(p+'/voz.wav',np.concatenate(voz),48000);json.dump({'D':D,'Q':Q},open(p+'/t.json','w'));print(p,'TOTAL',sum(D))
