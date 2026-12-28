import sys,json,re
p=sys.argv[1];war=json.loads(sys.argv[2])
s=open('src/build.py').read();a=s.index('# musica original')
import soundfile as sf,numpy as np
from scipy.signal import butter,sosfilt
SR=48000;j=json.load(open(p+'/t.json'));ST=np.concatenate([[0],np.cumsum(j['D'])]);N=int(ST[-1]*SR)
b=s[a:].replace("war=ST[4]<=t0<ST[5]-.5","war=WAR and ST[WAR[0]]<=t0<ST[WAR[1]]-.5").replace("for q in (.9,2.4,3.9):","for q in ((.9,2.4,3.9,8.4,10.2,12.4) if WAR else ()):").replace("add(ST[4]+q","add(ST[WAR[0]]+q").replace("sf.write('wojtek/voz.wav',voz,SR);","").replace("wojtek/",p+"/")
WAR=war;exec(b)
