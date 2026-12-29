# Uso: python3 kit/voz.py projetos/NOME [parte ...]
# Lê roteiro.json {"1":[["frase","frase"],...cenas], "2":...} e grava parte-N/voz.wav e parte-N/t.json (D=duração, Q=início de cada frase na cena).
import soundfile as sf,numpy as np,json,os,sys
from kokoro_onnx import Kokoro
import sherpa_onnx as so
from scipy.signal import resample_poly
P=sys.argv[1];M=os.path.expanduser('~/modelos-voz/');R=json.load(open(P+'/roteiro.json'));k=Kokoro(M+'kokoro-v1.0.onnx',M+'voices-v1.0.bin')
w=M+'sherpa-onnx-whisper-small/small-'
r=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='pt',num_threads=2)
for p in sys.argv[2:] or R:
    S=R[p];o=f'{P}/parte-{p}';os.makedirs(o,exist_ok=True);voz=[];D=[];Q=[]
    for i,s in enumerate(S):
        cur=.04 if i==0 else .1;q=[];L=[np.zeros(int(cur*48000),'float32')]
        for t in s:
            a,sr=k.create(t,voice='pm_alex',speed=1.13,lang='pt-br')
            z=np.where(np.abs(a)>.01)[0];a=a[max(0,z[0]-700):z[-1]+1900]
            a=resample_poly(a,2,1).astype('float32');a*=.13/np.sqrt((a[np.abs(a)>.02]**2).mean())
            q.append(round(cur,3));gap=np.zeros(int((.1 if t[-1] in '.!?' else .05)*48000),'float32');L+=[a,gap];cur+=(len(a)+len(gap))/48000
        d=float(np.ceil(max(cur+(.8 if i==len(S)-1 else .06),2)*30)/30)
        x=np.concatenate(L);y=np.zeros(int(round(d*48000)),'float32');y[:min(len(x),len(y))]=x[:len(y)];voz.append(y);D.append(d);Q.append(q)
        st=r.create_stream();st.accept_waveform(48000,y);r.decode_stream(st);print(f'parte {p} cena {i} {d:.1f}s | {" ".join(s)} | OUVIDO: {st.result.text}',flush=True)
    sf.write(o+'/voz.wav',np.concatenate(voz),48000);json.dump({'D':D,'Q':Q},open(o+'/t.json','w'));print(f'parte {p} TOTAL {sum(D):.1f}s',flush=True)
    f1=Q[0][1] if len(Q[0])>1 else D[0]
    print(f'parte {p} ABERTURA primeira frase {f1:.1f}s | '+('ok' if f1<=2.2 else 'LONGA DEMAIS: encurte para no máximo 2,2 s (umas 6 palavras)'),flush=True)
