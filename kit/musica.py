# Uso: python3 kit/musica.py projetos/NOME/parte-N [--tom SEMITONS] [--batida SEGUNDOS] [--tensao CENA_INICIO CENA_FIM]
import argparse,json
import soundfile as sf,numpy as np
from scipy.signal import butter,sosfilt
a=argparse.ArgumentParser();a.add_argument('o');a.add_argument('--tom',type=int,default=0);a.add_argument('--batida',type=float,default=.46);a.add_argument('--tensao',type=int,nargs=2)
a=a.parse_args();O,TOM,BEAT,WAR=a.o,a.tom,a.batida,a.tensao
SR=48000;ST=np.concatenate([[0],np.cumsum(json.load(open(O+'/t.json'))['D'])]);N=int(ST[-1]*SR)
# musica original: valsa em la menor
rng=np.random.default_rng(3);m=np.zeros(N+SR*4,'float32');beat=BEAT
def add(t,w,g):
    s=int(t*SR);
    if 0<=s<len(m):e=min(len(m),s+len(w));m[s:e]+=w[:e-s]*g
def pl(f,d=1.1,dec=4.5):
    t=np.arange(int(d*SR))/SR;return (np.sin(6.2832*f*t)+.45*np.sin(12.566*f*t)*np.exp(-3*t)+.2*np.sin(18.85*f*t)*np.exp(-6*t))*np.exp(-dec*t)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
mid=lambda k:440*2**((k-69+TOM)/12)
def nz(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(int(d*SR)))
snare=nz(.09,900,6000)*np.exp(-np.arange(int(.09*SR))/SR*45)
CH=[(45,[57,60,64]),(50,[57,62,65]),(45,[57,60,64]),(52,[56,59,64]),(53,[57,60,65]),(48,[55,60,64]),(52,[56,59,64]),(45,[57,60,64])]
MEL=[[76,72,76],[77,76,74],[72,None,69],[71,None,None],[72,69,72],[76,74,72],[71,74,71],[69,None,None]]
end=ST[-1]-1.3;b=0
while b*3*beat<end:
    t0=b*3*beat;ba,ch=CH[b%8];war=WAR and ST[WAR[0]]<=t0<ST[WAR[1]]-.5
    add(t0,pl(mid(ba),1.5,2.6),.30)
    for q in (1,2):
        for k in ch:add(t0+q*beat,pl(mid(k),.6,7),.07)
    if t0>=ST[1]-1.4 and not war:
        for q,k in enumerate(MEL[b%8]):
            if k:add(t0+q*beat,pl(mid(k),1.2,3.6),.13)
    if war or t0<ST[1]-.7:
        for q in range(6):add(t0+q*beat/2,snare,.10 if q%2==0 else .05)
    b+=1
for k in (45,57,60,64,69):add(b*3*beat,pl(mid(k),3,1.4),.12)
for s in ST[1:-1]:
    w=nz(.4,500,6000);add(s-.1,w*np.hanning(len(w)),.16)
for q in ((.9,2.4,3.9) if WAR else ()):
    t=np.arange(int(1.1*SR))/SR;add(ST[WAR[0]]+q,np.sin(6.2832*(42*t+4*(1-np.exp(-9*t))))*np.exp(-4*t),.35)
# efeitos: impacto na abertura, estalo a cada frase nova, subida antes da cena final
t=np.arange(int(.7*SR))/SR;add(0,np.sin(6.2832*(48*t+5*(1-np.exp(-12*t))))*np.exp(-6*t),.4)
t=np.arange(int(.09*SR))/SR;pop=np.sin(6.2832*(420*t+3200*t*t))*np.exp(-38*t)*np.minimum(1,t/.003)
for s,q in zip(ST,json.load(open(O+'/t.json'))['Q']):
    for v in q[1:]:add(s+v-.05,pop,.3)
w=nz(1.2,700,7000);add(ST[-2]-1.2,w*np.linspace(0,1,len(w))**2.5,.16)
m=m[:N];f=int(.5*SR);m[-f:]*=np.linspace(1,0,f)
sf.write(O+'/musica.wav',m*.5/np.abs(m).max(),SR)
