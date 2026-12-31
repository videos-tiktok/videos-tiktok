// A guerra dos emus: aves, soldados e fazendeiros originais de formas simples
const TERRA='#c8703f',TERRAD='#9c4f2c',TRIGO='#e8b84a',TRIGOD='#c08f2e',VINHO='#8a2417',CAQ='#b59a63',CAQD='#8a7343',AMA='#ffe08a',PENA='#6b5444',PENAD='#4c3a30',PENAL='#8a6f5a',AZP='#7fa8b8',CEU1='#8fd0dc',CEU2='#fbe3ae';
const T_=(s,a,b,z,c,al='center')=>{x.font=z+'px Anton';x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b);x.textAlign='left'};
function tufo(n,r,c,t,s=1){for(let i=0;i<n;i++){let a=-Math.PI/2+(i-(n-1)/2)*.34+Math.sin(t*5+i)*.05;limb([Math.cos(a)*r*.6,Math.sin(a)*r*.6,Math.cos(a)*r*1.2,Math.sin(a)*r*1.2,Math.cos(a+.15)*r*1.65,Math.sin(a+.15)*r*1.65],8*s,c)}}
// cabeça de lado (olha para a direita), centro em 0,0
function ecab(o,t){tufo(6,38,PENAD,t);el(0,0,54,44,AZP);el(-14,-14,46,34,PENAD);
 let ab=o.bico?14+Math.sin(t*12)*8:0;poly([[38,-16],[118,4],[44,14]],'#4a4250');poly([[38,8],[104,12+ab],[34,24+ab*.4]],'#352f3c');el(72,-3,5,3,INK);
 let bl=((t+(o.p||0))%2.6)<.12;if(bl&&!o.susto){x.lineWidth=6;x.strokeStyle=INK;x.beginPath();x.arc(14,-6,13,.2,Math.PI-.2);x.stroke()}else{el(14,-8,o.susto?21:18,o.susto?22:18,'#ffb53c');el(17,-7,9,10,INK);el(20,-11,3.5,3.5,'#fff')}
 if(o.bravo)limb([-6,-34,14,-30,34,-18],9,INK)}
// emu de lado, andando para a direita; pés em y=0, uns 680 de altura
function emu(o,t){let v=o.run?o.v||13:o.walk?5:0,a=t*v+(o.p||0),am=o.run?1:.45,b=v?Math.abs(Math.sin(a))*(o.run?22:7):Math.sin(t*2+(o.p||0))*3;
 if(!o.sem)el(0,5,170,17,'rgba(60,20,10,.25)');
 const perna=(ph,c)=>{let s=v?Math.sin(a+ph):0,u=v?Math.max(0,Math.cos(a+ph)):0,fx=(ph?-34:34)+s*135*am,fy=-u*105*am,hx=ph?-24:20;
  let kx=(hx+fx)/2-58-u*20,ky=-150+fy*.6;limb([hx,-290-b,hx+36,-220-b,kx,ky],40,PENAD);limb([kx,ky,(kx+fx)/2,(ky+fy)/2-8,fx,fy-14],20,c);for(let q of[-6,18,42])limb([fx,fy-14,fx+q*.6,fy-12,fx+q,fy-3],13,c)};
 perna(Math.PI,'#6b6470');
 x.save();x.translate(0,-b);
 let nx=o.baixo?300:o.run?232:178,ny=o.baixo?-120+Math.abs(Math.sin(t*6+(o.p||0)))*30:o.run?-585:-640,cy=o.baixo?-330:-470;
 limb([120,-370,o.baixo?290:o.run?220:190,cy,nx-10,ny+20],52,PENAD);limb([(120+nx)/2+28,o.baixo?-300:-470,o.baixo?300:o.run?222:190,o.baixo?-230:-530,nx-6,ny+20],38,AZP);
 el(-10,-335,186,122,PENA,-.08);el(90,-352,92,84,PENA);
 for(let r=0;r<3;r++)for(let i=0;i<9;i++){let px=-170+i*36+r*14,py=-300+r*-42+Math.sin(i*.4)*32;limb([px,py,px-22,py+34,px-46,py+58+Math.sin(t*9+i+r)*(v?9:3)],13,[PENAD,PENAL,PENA][(i+r)%3])}
 for(let i=0;i<5;i++)limb([-168,-350+i*16,-215,-320+i*20,-236+i*8,-262+i*22+Math.sin(t*8+i)*10],15,i%2?PENAL:PENAD);
 at(nx,ny,1,()=>ecab(o,t),(o.baixo?.9:0)+(o.tilt||0)+Math.sin(t*(v||2))*.05);
 x.restore();perna(0,'#8b8490')}
// emu de frente, busto: y=0 é a base do pescoço
function emuF(o,t){let s=Math.sin(t*(o.v||3)+(o.p||0));
 el(0,40,330,190,PENA);for(let i=0;i<15;i++)limb([-280+i*40,-40+Math.abs(i-7)*13,-290+i*42,40,-300+i*43,110],20,[PENAD,PENAL,PENA][i%3]);
 limb([0,20,s*24,-180,s*14,-330],120,PENAD);limb([0,-90,s*24,-180,s*14,-330],92,AZP);
 at(s*14,-420,1,()=>{tufo(9,104,PENAD,t,2);el(0,0,132,112,AZP);x.beginPath();x.ellipse(0,-22,128,92,0,Math.PI,T);x.fillStyle=PENAD;x.fill();
  let bl=((t+1)%2.6)<.12?.12:1;for(let q of[-1,1]){el(74*q,-16,44,44*bl,'#ffb53c');if(bl==1){el(70*q+s*5,-14,21,23,INK);el(70*q+8,-24,8,8,'#fff')}if(o.bravo)limb([26*q,-52,70*q,-72,122*q,-78],16,INK)}
  let ab=o.bico?24+Math.sin(t*11)*20:0;if(o.bico){poly([[-44,44],[44,44],[0,132+ab]],'#352f3c');el(0,74+ab*.4,18,12+ab*.4,'#d2605a')}poly([[-56,18],[0,-8],[56,18],[0,112]],'#4a4250');el(-14,36,6,8,INK);el(14,36,6,8,INK);
  o.item&&o.item()},s*.07+(o.tilt||0))}
// pessoas. h: chapéu 'aba' (soldado) ou 'palha' ou 'cartola'
const MAJ={c:CAQ,d:CAQD,k:'#e0a47c',cab:'#7a5236',h:'aba',big:1,cinto:1,p:0},SOL={c:'#a48c58',d:'#7d6a3e',k:'#d99e76',cab:'#2c211d',h:'aba',cinto:1,p:1.3},SO2={c:'#ab9460',d:'#83703f',k:'#ecbb96',cab:'#b06a2c',h:'aba',cinto:1,p:2.6},
 FZ=[{c:'#c9543f',d:'#3f5f86',k:'#e0a47c',cab:'#5a3a24',h:'palha',sus:1,p:.4},{c:'#5f8f8a',d:'#5b4a3a',k:'#d99e76',cab:'#8b8178',h:'palha',sus:1,barba:1,p:1.9},{c:'#e8dcc0',d:'#4a5a78',k:'#ecbb96',cab:'#b06a2c',h:'palha',sus:1,p:3.3}],
 MIN={c:'#2e3a4f',d:'#232d3f',k:'#eab994',cab:'#d8d3c8',gola:1,big:1,p:.9},CIN={c:'#7a5a9a',d:'#3a3f4d',k:'#e0a884',cab:'#241a18',boina:1,p:2};
function gente(p,o,t){let br=Math.sin(t*2.2+p.p)*4,e=o.e||'n',an=o.run?Math.sin(t*13+p.p):0;
 if(!o.sem)el(0,5,118,15,'rgba(60,20,10,.25)');
 for(let s of[-1,1]){let u=Math.max(0,an*s)*60;limb([30*s,-210,34*s,-120,34*s+an*s*26,-34-u],54,p.d);rr(34*s-32+an*s*26,-34-u,64,36,12,'#3a2a22')}
 rr(-84,-430+br,168,250,44,p.c);
 if(p.cinto){rr(-84,-262+br,168,24,0,'#5a3f26');rr(-15,-265+br,30,30,4,AMB);limb([-60,-424+br,0,-340,66,-262+br],14,'#5a3f26');for(let s of[-1,1])rr(s*44-20,-372+br,40,34,5,p.d)}
 if(p.sus){for(let s of[-1,1])rr(s*44-9,-428+br,18,190,4,p.d);rr(-84,-250+br,168,70,10,p.d)}
 if(p.gola){poly([[-34,-430+br],[34,-430+br],[0,-300+br]],'#fff');poly([[-11,-424+br],[11,-424+br],[15,-330+br],[0,-306+br],[-15,-330+br]],VINHO)}
 let w=Math.sin(t*7+p.p)*20,H=typeof o.br=='function'?o.br(w):{baixo:[[-126,-320,-98,-214],[126,-320,98,-214]],alto:[[-168,-440,-146+w,-590],[168,-440,146+w,-590]],um:[[-126,-320,-98,-214],[170,-440,150+w,-590]],cintura:[[-176,-340,-78,-262],[176,-340,78,-262]],cabeca:[[-196,-430,-84,-560],[196,-430,84,-560]],frente:[[-140,-320,-46,-290],[140,-320,46,-290]],aponta:[[-126,-320,-98,-214],[160,-400,260,-430+w*.4]]}[o.br||'baixo'];
 const D=()=>H.forEach((q,i)=>{let g=i?1:-1;limb([72*g,-396+br,q[0],q[1],q[2],q[3]],46,p.c);el(q[2],q[3],26,26,p.k);if(i&&o.item)at(q[2],q[3],1,o.item)});
 rr(-21,-468+br,42,56,8,p.k);
 at(an*4,-524+br,1,()=>{el(0,-8,72,78,p.cab);el(0,4,66,74,p.k);for(let s of[-1,1])el(66*s,6,13,19,p.k);
  if(p.barba){x.beginPath();x.moveTo(-64,14);x.quadraticCurveTo(-56,96,0,98);x.quadraticCurveTo(56,96,64,14);x.quadraticCurveTo(30,34,0,34);x.quadraticCurveTo(-30,34,-64,14);x.fillStyle=p.cab;x.fill()}
  for(let s of[-1,1])el(42*s,34,13,8,'rgba(210,80,60,.3)');
  x.lineCap='round';x.lineWidth=6;x.strokeStyle=INK;let bl=((t+p.p)%2.7)<.12&&e!='susto';
  for(let s of[-1,1]){if(bl){x.beginPath();x.arc(25*s,2,10,.2,Math.PI-.2);x.stroke()}else if(e=='susto'){el(25*s,2,17,19,'#fff');el(25*s+(o.olha||0)*7,3,7,8,INK)}else el(25*s+(o.olha||0)*5,4,8,10,INK);
   if(e=='bravo')limb([10*s,-12,25*s,-18,42*s,-28],7,p.cab);if(e=='triste'||e=='susto')limb([12*s,-30,26*s,-30,42*s,-20],6,p.cab)}
  el(0,22,10,9,'rgba(160,80,50,.35)');let my=p.big?56:46;
  x.beginPath();if(e=='susto')el(0,my+2,12,14,'#5b1f26');else if(e=='triste'||e=='bravo'){x.arc(0,my+14,16,Math.PI+.4,T-.4);x.stroke()}else{x.arc(0,my-8,16,.4,Math.PI-.4);x.stroke()}
  if(p.big)for(let s of[-1,1])limb([3*s,37,22*s,32,38*s,46],13,p.cab);
  if(p.h=='aba'){el(0,-34,112,22,CAQD,.03);x.beginPath();x.moveTo(-64,-36);x.quadraticCurveTo(-66,-112,-22,-108);x.quadraticCurveTo(0,-94,22,-108);x.quadraticCurveTo(66,-112,64,-36);x.fillStyle=CAQ;x.fill();rr(-64,-54,128,20,4,'#5a3f26')}
  if(p.h=='palha'){el(0,-34,122,22,TRIGOD,-.03);x.beginPath();x.moveTo(-60,-36);x.quadraticCurveTo(-60,-116,0,-116);x.quadraticCurveTo(60,-116,60,-36);x.fillStyle=TRIGO;x.fill();rr(-60,-54,120,18,4,VINHO)}
  if(p.boina){el(-6,-56,82,32,'#3a3f4d',-.1);limb([30,-50,62,-44,86,-34],14,'#2b2f3a')}
  if(o.suor)for(let i=0;i<3;i++){let u=(t*1.3+i*.37)%1,s=i%2?1:-1;x.globalAlpha=1-u;el(s*(88+u*46),-46-u*20+u*u*70,7,11,'#8fd0ea',s*.5);x.globalAlpha=1}
 },(o.tilt||0));
 D()}
// metralhadora de tripé, cano para a direita; base em y=0
function arma(o,t){let r=o.fogo?Math.sin(t*50)*4:0;if(!o.nu){limb([20,-90,-10,-40,-46,0],13,'#3b3f4a');limb([20,-90,50,-40,84,0],13,'#3b3f4a')}x.save();x.translate(-Math.abs(r),-104);x.rotate(o.g||0);
 poly([[-190,-18],[-96,-22],[-96,20],[-200,38]],'#8a5a34');rr(-100,-24,130,44,8,'#4a4f5c');rr(20,-22,200,40,20,'#5d6372');rr(210,-10,40,18,4,'#3b3f4a');limb([-60,20,-64,40,-74,56],16,'#8a5a34');el(-20,-40,66,20,'#3b3f4a');el(-20,-46,66,18,'#6d7485');el(-20,-46,16,6,'#3b3f4a');
 if(o.fogo){let k=.7+.4*Math.abs(Math.sin(t*37));at(262,0,k,()=>{poly([[0,-16],[60,-44],[48,-12],[110,0],[48,12],[60,44],[0,16]],'#ffd35c');poly([[0,-9],[52,0],[0,9]],'#fff6d6')})}
 if(o.fumo)for(let i=0;i<5;i++){let u=(t*.6+i/5)%1;el(-20+Math.sin(i*3+t)*20,-60-u*200,20+u*46,18+u*40,`rgba(90,84,96,${.55*(1-u)})`)}x.restore()}
// poeira
function po(a,y,t,n=6,c='235,190,140'){for(let i=0;i<n;i++){let u=(t*1.4+i/n)%1;el(a-u*150+rnd(i)*40,y-u*70-rnd(i+3)*20,14+u*46,11+u*34,`rgba(${c},${.6*(1-u)})`)}}
function trigal(y0,y1,t,ralo){for(let r=0;r<6;r++){let y=y0+(y1-y0)*r/5,s=.6+r*.12;for(let i=0;i<19;i++){if(ralo&&rnd(i*3+r*17)<ralo)continue;let a=i*62-20+(r%2)*30,w=Math.sin(t*2+i*.6+r)*12*s;limb([a,y,a,y-50*s,a+w,y-100*s],7*s,TRIGOD);el(a+w,y-122*s,12*s,30*s,TRIGO,w*.02)}}}
function catavento(a,y,s,t){at(a,y,s,()=>{for(let q of[-1,1])limb([50*q,0,30*q,-180,8*q,-360],9,'#6d5a4e');for(let i=1;i<4;i++)limb([-46+i*10,-i*90,0,-i*90,46-i*10,-i*90],6,'#6d5a4e');poly([[10,-366],[110,-392],[110,-340]],VINHO);for(let i=0;i<10;i++)at(0,-366,1,()=>poly([[0,0],[-14,-84],[14,-84]],i%2?'#dfe6e6':'#b9c6c8'),t*1.8+i*T/10);el(0,-366,13,13,INK)})}
function gum(a,y,s){at(a,y,s,()=>{limb([0,0,-16,-140,10,-260],26,'#d9c4ac');limb([0,-150,50,-190,80,-260],14,'#d9c4ac');el(10,-320,110,62,'#7d8f5a');el(-60,-280,66,42,'#6b7d4c');el(94,-290,76,46,'#90a267')})}
function nuvens(t,c='rgba(255,255,255,.65)'){for(let i=0;i<3;i++){let a=(i*430+t*16)%1400-160,y=830+i*62;el(a,y,90,26,c);el(a+40,y-20,54,30,c);el(a-36,y-12,44,24,c)}}
// cenário aberto: h dia|tarde|noite
function campo(t,h='dia',d=0){let C={dia:[CEU1,CEU2],tarde:['#d9603a','#ffcf7a'],noite:['#1c2350','#6a4a78']}[h];sky(...C);if(h=='noite')stars(t);el(850,h=='tarde'?1080:860,h=='tarde'?130:74,h=='tarde'?130:74,h=='noite'?'#ffeec2':'#fff0b8');if(h=='dia')nuvens(t);
 let n=h=='noite';hill(1240,26,.006,n?'#3d2c52':'#d99a5c',1+d*.002);gum(170-d*.1,1300,.72);gum(930-d*.1,1290,.6);catavento(620-d*.1,1300,.62,t);hill(1320,16,.007,n?'#2c2040':TERRA,2+d*.004);
 x.fillStyle=n?'rgba(0,0,0,.18)':'rgba(120,50,20,.22)';for(let i=0;i<18;i++){let a=((rnd(i)*1300-d*(.6+rnd(i+5)*.5))%1300+1300)%1300-100;x.beginPath();x.ellipse(a,1390+rnd(i+9)*420,40+rnd(i)*60,7,0,0,T);x.fill()}}
function sala(t,c='#5f7f86',c2='#2f4a55'){sky(c2,c);for(let i=0;i<9;i++)rr(i*130-20,760,6,700,0,'rgba(0,0,0,.08)');x.fillStyle='#7a4a30';x.fillRect(-60,1440,1200,560);x.fillStyle='#5b3522';x.fillRect(-60,1440,1200,22)}
function cercaR(y,t,bur){for(let i=0;i<9;i++)rr(i*150-60,y-190,24,210,5,'#8a6244');for(let r=0;r<4;r++)for(let i=0;i<8;i++){if(bur&&i>=3&&i<5&&r>0)continue;limb([i*150-48,y-170+r*46,i*150+27,y-164+r*46,i*150+102,y-170+r*46],5,'#5d6068')}}
function coelho(a,y,t,p){let u=Math.abs(Math.sin(t*8+p));at(a,y-u*46,1,()=>{el(0,-44,58,42,'#c9b8a4');el(-56,-50,18,18,'#fff');for(let q of[0,1])el(44+q*20,-128,11,38,q?'#c9b8a4':'#a8947e',.1+q*.12);el(54,-76,34,30,'#c9b8a4');el(64,-82,6,7,INK);el(86,-70,6,5,'#d98a80');el(-24,-8,26,11,'#a8947e');el(30,-8,20,9,'#a8947e')},-.15+u*.2)}
// caminhão dos anos 30, para a direita
function cam30(t,fn,q=1){let b=Math.abs(Math.sin(t*11))*14*q,r=Math.sin(t*9)*.035*q;el(0,6,400,24,'rgba(60,20,10,.28)');x.save();x.translate(0,-b);x.rotate(r);fn&&fn();
 rr(-390,-220,470,110,10,'#7d6a3e');for(let i=0;i<5;i++)rr(-370+i*92,-214,10,98,2,'#5f5030');rr(60,-390,180,280,[36,20,8,8],CAQD);rr(92,-352,112,110,10,'#cfe3e0');rr(230,-260,170,150,[14,40,10,10],CAQ);for(let i=0;i<4;i++)rr(262+i*28,-226,10,70,3,CAQD);rr(-390,-120,800,30,6,'#4a3f28');el(398,-216,26,30,'#ffe9a8');rr(396,-130,30,34,5,'#4a3f28');x.restore();
 for(let w of[-250,300]){at(w,-70-b*.3,1,()=>{el(0,0,74,74,INK);el(0,0,44,44,'#c9b27a');for(let k=0;k<6;k++)at(0,0,1,()=>rr(-4,-44,8,44,0,'#7d6a3e'),t*8+k*1.047);el(0,0,13,13,INK)})}}
function sacos(y,n=6,a0=160){for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){el(a0+i*122+r*61,y-34-r*58,68,36,r?'#d8bd86':'#c9ab70');limb([a0+i*122+r*61-40,y-34-r*58,a0+i*122+r*61,y-28-r*58,a0+i*122+r*61+40,y-34-r*58],4,'#a58850')}}
// bando em fuga ou parado
function bando(n,y0,y1,e0,e1,t,o={}){for(let i=0;i<n;i++){let per=o.per||4,l=Math.floor(i/per),L=Math.ceil(n/per),v=L>1?l/(L-1):1,e=e0+(e1-e0)*v,k=i%per,a=540+(k-(per-1)/2)*(o.dx||270)*(.75+v*.25)+(l%2?1:-1)*50+rnd(i)*40+(o.mx||0)*(1+rnd(i+4)*.4);at(a,y0+(y1-y0)*v+rnd(i+2)*14,e,()=>{if(o.dir==-1||(o.mix&&i%2))x.scale(-1,1);if(o.run)po(-60,-10,t+rnd(i),4);emu({p:rnd(i)*6,v:12+rnd(i)*3,...o},t+rnd(i))})}}
function etq(s,a,y,z,f,c,r=0,k=1){at(a,y,k,()=>{x.font=z+'px Anton';let w=x.measureText(s).width;rr(-w/2-26,-z*.72,w+52,z*1.36,14,f);T_(s,0,z*.36,z,c)},r)}
function xis(a,y,r,k,c='#d2402f'){at(a,y,k,()=>{for(let[w,q]of[[r*.34,PAPER],[r*.2,c]]){limb([-r,-r,0,0,r,r],w,q);limb([r,-r,0,0,-r,r],w,q)}})}
function jornal(t){rr(-310,-300,620,600,8,'#fbf3df');T_('JORNAL',0,-206,90,INK);rr(-270,-184,540,6,0,INK);T_('SÓ ALGUNS EMUS?',0,-104,72,VINHO);rr(-270,-74,300,230,6,CEU1);x.save();x.beginPath();x.rect(-270,-74,300,230);x.clip();x.fillStyle=TERRA;x.fillRect(-270,100,300,60);at(-140,140,.3,()=>emu({sem:1,bravo:1},t));x.restore();for(let i=0;i<8;i++)rr(56,-70+i*30,i==7?130:214,12,3,'#cbbd9d');for(let i=0;i<3;i++)rr(-270,186+i*30,i==2?320:540,12,3,'#cbbd9d')}
// texto que encolhe sozinho para caber na largura
function tt(l,t,o={}){l=l.map(([s,z,c,b])=>{x.font=z+'px Anton';let w=x.measureText(s).width;return[s,w>840?Math.floor(z*840/w):z,c,b]});txt(l,t,{y:300+Math.max(0,l[0][1]-118),...o})}
