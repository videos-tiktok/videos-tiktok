import soundfile as sf,numpy as np,re,subprocess,sys
from scipy.signal import resample_poly,butter,sosfilt
P=sys.argv[1];V=sys.argv[2];card=float(sys.argv[3])
SR=48000;LEAD=.3;TAIL=[.35,.35,.9,.4,.4,.7,.4,1.7];MIN=[3.3,5,4,6,5,4,6,3.6]
vs=[];D=[]
for i in range(8):
    a,sr=sf.read(f'out/{V}{i}.wav',dtype='float32');a=resample_poly(a,SR,sr);a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13;vs.append(a)
    D.append(np.ceil(max(MIN[i],LEAD+len(a)/SR+TAIL[i])*30)/30)
ST=np.concatenate([[0],np.cumsum(D)]);N=int(ST[-1]*SR);print('cenas',np.round(ST,2))
h=open(P+'/page.html').read();n=[0]
def r(m):
    i=n[0];n[0]+=1;return f'\n[{D[i]:.4f},t=>{{'
h=re.sub(r'\n\[[\d.]+,t=>\{',r,h);assert n[0]==8,n
c=LEAD+card
for a,b in [('back((t-1.1)/.6);if(t>1.1)',f'back((t-{c:.2f})/.6);if(t>{c:.2f})'),
 ("['TROPA PARA A ITÁLIA,',86],['FOI ALISTADO',124,'#ffe08a'],['DE VERDADE',124,'#ffe08a']],t,{y:270})",f"['TROPA PARA A ITÁLIA,',86]],t,{{y:270}});txt([['FOI ALISTADO',124,'#ffe08a'],['DE VERDADE',124,'#ffe08a']],t-{c-.1:.2f},{{y:516}})")]:
    assert h.count(a)==1,a;h=h.replace(a,b)
open('wojtek/page.html','w').write(h)
voz=np.zeros(N,'float32')
for i,a in enumerate(vs):
    s=int((ST[i]+LEAD)*SR);voz[s:s+len(a)]+=a
# musica original: valsa em la menor
rng=np.random.default_rng(3);m=np.zeros(N+SR*4,'float32');beat=.46
def add(t,w,g):
    s=int(t*SR);
    if 0<=s<len(m):e=min(len(m),s+len(w));m[s:e]+=w[:e-s]*g
def pl(f,d=1.1,dec=4.5):
    t=np.arange(int(d*SR))/SR;return (np.sin(6.2832*f*t)+.45*np.sin(12.566*f*t)*np.exp(-3*t)+.2*np.sin(18.85*f*t)*np.exp(-6*t))*np.exp(-dec*t)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
mid=lambda k:440*2**((k-69)/12)
def nz(d,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(int(d*SR)))
snare=nz(.09,900,6000)*np.exp(-np.arange(int(.09*SR))/SR*45)
CH=[(45,[57,60,64]),(50,[57,62,65]),(45,[57,60,64]),(52,[56,59,64]),(53,[57,60,65]),(48,[55,60,64]),(52,[56,59,64]),(45,[57,60,64])]
MEL=[[76,72,76],[77,76,74],[72,None,69],[71,None,None],[72,69,72],[76,74,72],[71,74,71],[69,None,None]]
end=ST[-1]-1.9;b=0
while b*3*beat<end:
    t0=b*3*beat;ba,ch=CH[b%8];war=ST[4]<=t0<ST[5]-.5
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
    w=nz(.5,500,5000);add(s-.12,w*np.hanning(len(w)),.10)
for q in (.9,2.4,3.9):
    t=np.arange(int(1.1*SR))/SR;add(ST[4]+q,np.sin(6.2832*(42*t+4*(1-np.exp(-9*t))))*np.exp(-4*t),.35)
m=m[:N];f=int(.5*SR);m[-f:]*=np.linspace(1,0,f)
sf.write('wojtek/voz.wav',voz,SR);sf.write('wojtek/musica.wav',m*.5/np.abs(m).max(),SR)
