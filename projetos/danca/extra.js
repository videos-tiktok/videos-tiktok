// A praga da dança: gente de Estrasburgo em 1518, formas simples e originais
const VINHO='#8c2f45',MOST='#e0a030',PETR='#1f5f6b',CREME='#f7e8c8',MAD='#6a4128',SANG='#d2402f',MUSG='#5f7a45',AZUL='#3f5f96',AMA='#ffe08a';
// f=1 vestido. c roupa, d detalhe, m meia, s sapato, h cabelo, k pele
const TRO={f:1,c:VINHO,d:'#6b2135',av:CREME,m:'#e7d5b8',s:'#4a2c22',h:'#7a3b1e',k:'#e6b08a',touca:1,p:0},
 MAR={c:'#4f6b3c',d:'#384e2a',m:'#8a6a48',s:'#3a2a22',h:'#4b3222',k:'#dba27a',barba:1,boina:'#8a5a2c',p:1},
 G=[{c:AZUL,d:'#2b4470',m:'#d9b25a',s:'#3a2a22',h:'#2c211d',k:'#d99e76',boina:'#b5473c',p:.5},
 {f:1,c:'#2f7f7a',d:'#1f5a57',av:'#f2e3bf',m:'#e7d5b8',s:'#4a2c22',h:'#c98a3a',k:'#ecbb96',lenco:'#e9c15a',p:2},
 {c:'#c9762f',d:'#94521c',m:'#5a5470',s:'#2e2530',h:'#8b8178',k:'#e0a884',barba:1,p:3.1},
 {f:1,c:'#7a5a9a',d:'#573d73',av:'#efe0f0',m:'#e7d5b8',s:'#3a2a30',h:'#2c211d',k:'#c98f68',touca:1,p:4.2},
 {c:'#a83a3a',d:'#7a2626',m:'#4c6b58',s:'#2e2530',h:'#b06a2c',k:'#ecbb96',capuz:'#d8a53a',p:5},
 {f:1,c:'#c08a2c',d:'#8f641a',av:'#fff3dc',m:'#e7d5b8',s:'#4a2c22',h:'#5a2f1c',k:'#e0a884',lenco:'#a83a3a',p:1.4}],
 DOC={c:'#2e3a4f',d:'#1f2838',m:'#1f2838',s:'#15151f',h:'#d8d3c8',k:'#e6b795',toga:1,barba:1,doc:'#7a2436',p:.7},
 CON={c:'#7a2436',d:'#561527',m:'#561527',s:'#15151f',h:'#5a4636',k:'#dba27a',toga:1,corr:1,doc:'#2e2433',p:2.2},
 PAD={c:'#efe6d2',d:'#cdbf9f',m:'#cdbf9f',s:'#4a3a30',h:'#9a8a78',k:'#e0a884',toga:1,estola:1,careca:1,p:1.1},
 MUS=[{c:'#c9762f',d:'#8a4a14',m:AZUL,s:'#2e2530',h:'#4b3222',k:'#e6b08a',capuz:'#2f7f7a',p:0},{c:'#2f7f7a',d:'#1f5a57',m:'#a83a3a',s:'#2e2530',h:'#b06a2c',k:'#ecbb96',boina:'#e0a030',p:1.7},{c:'#7a5a9a',d:'#573d73',m:'#d9b25a',s:'#2e2530',h:'#2c211d',k:'#c98f68',capuz:'#a83a3a',p:3}];
const VERMS=p=>({...p,s:'#e0261c'});
// rosto; centro da cabeça em 0,0. e: cansado, susto, shut, feliz, normal
function rosto(p,o,t){let e=o.e||'normal';
 if(p.f){el(0,-14,80,78,p.h);for(let s of[-1,1])for(let i=0;i<4;i++)el(s*(70-i*3),22+i*27,17-i*2,18,p.h)}el(0,0,68,76,p.k);
 if(!p.f&&!p.careca){el(-64,-2,14,28,p.h);el(64,-2,14,28,p.h)}
 if(p.careca){for(let s of[-1,1])el(62*s,-6,16,32,p.h)}
 el(0,18,12,10,'rgba(160,80,50,.35)');
 if(p.barba){x.beginPath();x.moveTo(-66,6);x.quadraticCurveTo(-60,104,0,112);x.quadraticCurveTo(60,104,66,6);x.quadraticCurveTo(34,34,0,32);x.quadraticCurveTo(-34,34,-66,6);x.fillStyle=p.h;x.fill()}
 for(let s of[-1,1])el(44*s,26,14,9,o.suor?'rgba(220,60,50,.5)':'rgba(220,90,70,.28)');
 x.lineCap='round';x.strokeStyle=INK;x.lineWidth=6;let bl=((t+p.p)%2.7)<.12;
 for(let s of[-1,1]){
  if(e=='shut'||(bl&&e!='susto')){x.beginPath();x.arc(26*s,-6,11,.2,Math.PI-.2);x.stroke()}
  else if(e=='cansado'){el(26*s,-2,13,13,'#fff');el(26*s,2,7,8,INK);x.beginPath();x.ellipse(26*s,-3,15,14,0,Math.PI,T);x.fillStyle=p.k;x.fill();limb([12*s,-3,26*s,-6,40*s,-1],5,INK);limb([16*s,16,26*s,21,37*s,15],4,'rgba(120,60,70,.5)')}
  else if(e=='susto'){el(26*s,-6,17,19,'#fff');el(26*s,-5,7,8,INK)}
  else el(26*s,-6,8,10,INK);
  if(e=='susto'||e=='cansado')limb([14*s,-36,26*s,-40,42*s,-28],5,p.h)
  if(e=='bravo')limb([12*s,-22,26*s,-28,44*s,-38],7,p.h)}
 let my=p.barba?52:42;x.beginPath();
 if(e=='feliz'){x.arc(0,my-10,18,.4,Math.PI-.4);x.stroke()}
 else if(e=='susto'||e=='cansado'){el(0,my,e=='susto'?13:17,e=='susto'?16:11+Math.sin(t*9)*4,'#5b1f26')}
 else{x.moveTo(-15,my+3);x.quadraticCurveTo(0,my-5,15,my+3);x.stroke()}
 // cabelo e chapéu
 const topo=(c,h=0)=>{x.beginPath();x.moveTo(-70,-8);x.quadraticCurveTo(-78,-92-h,0,-92-h);x.quadraticCurveTo(78,-92-h,70,-8);x.quadraticCurveTo(34,-56,-70,-8);x.fillStyle=c;x.fill()};
 if(!p.careca)topo(p.h);
 if(p.touca){x.beginPath();x.moveTo(-82,30);x.quadraticCurveTo(-104,-106,0,-108);x.quadraticCurveTo(104,-106,82,30);x.quadraticCurveTo(74,-46,0,-50);x.quadraticCurveTo(-74,-46,-82,30);x.fillStyle='#fbf4e4';x.fill();limb([-70,-30,0,-78,70,-30],7,'#e0d2b4')}
 if(p.lenco){x.beginPath();x.moveTo(-82,6);x.quadraticCurveTo(-92,-104,0,-104);x.quadraticCurveTo(92,-104,82,6);x.quadraticCurveTo(50,-56,0,-56);x.quadraticCurveTo(-50,-56,-82,6);x.fillStyle=p.lenco;x.fill();el(80,14,16,12,p.lenco);poly([[80,10],[120,40+Math.sin(t*8)*10],[86,48]],p.lenco)}
 if(p.boina){el(0,-70,92,30,p.boina,-.08);el(-6,-88,74,32,p.boina,-.08);limb([50,-84,96,-150,120,-128+Math.sin(t*6)*6],9,'#f3e4c8')}
 if(p.capuz){x.beginPath();x.moveTo(-86,40);x.quadraticCurveTo(-104,-104,6,-112);x.quadraticCurveTo(96,-140,130,-60+Math.sin(t*7)*14);x.quadraticCurveTo(92,-70,86,40);x.quadraticCurveTo(70,-54,0,-54);x.quadraticCurveTo(-70,-54,-86,40);x.fillStyle=p.capuz;x.fill()}
 if(p.doc){rr(-84,-84,168,40,16,p.doc);rr(-66,-122,132,56,20,p.doc)}
 if(p.oculos||p===DOC){x.lineWidth=5;x.strokeStyle='#b98a2e';for(let s of[-1,1]){x.beginPath();x.arc(27*s,-5,20,0,T);x.stroke()}limb([-7,-6,0,-11,7,-6],5,'#b98a2e')}
 if(o.suor)for(let i=0;i<3;i++){let u=(t*1.3+i*.37)%1,s=i%2?1:-1;x.globalAlpha=1-u;el(s*(84+u*50),-50-u*24+u*u*70,7,11,'#8fd0ea',s*.5);x.globalAlpha=1}}
// corpo. o.d: 1 dança, 0 parado. o.br: 'alto','abre','cintura','baixo','frente' ou função que devolve mãos. o.item: na mão direita
function gente(p,o,t){let d=o.d||0,a=t*(o.v||8.5)+p.p*1.7,s=Math.sin(a)*d,co=Math.cos(a)*d,b=Math.abs(co)*26*d+Math.sin(t*2.2+p.p)*3*(d?0:1);
 if(!o.sem)el(0,6,118,15,'rgba(30,15,30,.24)');
 const perna=(q,k)=>{let u=Math.max(0,k),fx=34*q+q*u*118,fy=-14-u*86;limb([26*q,-220-b*.6,34*q+q*u*96,-140-u*36,fx,fy-20],36,p.toga?p.d:p.m);at(fx+q*8,fy,1,()=>{el(0,0,42,18,p.s);el(-q*10,-12,24,18,p.s)},-q*u*.7)};
 perna(-1,s);perna(1,-s);
 x.save();x.translate(0,-b*.6);x.translate(0,-230);x.rotate(s*.11);x.translate(0,230);
 let sw=s*34;x.fillStyle=p.c;x.beginPath();
 if(p.f||p.toga){let h=p.toga?-46:-84,w=p.toga?112:142;x.moveTo(-66,-424);x.quadraticCurveTo(-50,-310,-56,-290);x.quadraticCurveTo(-90,-200,-w-sw,h);x.quadraticCurveTo(-60-sw*.6,h+26,0-sw*.4,h+4);x.quadraticCurveTo(60-sw*.4,h+28,w-sw,h);x.quadraticCurveTo(90,-200,56,-290);x.quadraticCurveTo(50,-310,66,-424);x.quadraticCurveTo(0,-448,-66,-424)}
 else{x.moveTo(-72,-424);x.lineTo(-66,-280);x.lineTo(-88-sw*.5,-172);x.quadraticCurveTo(0,-150,88-sw*.5,-172);x.lineTo(66,-280);x.lineTo(72,-424);x.quadraticCurveTo(0,-448,-72,-424)}x.closePath();x.fill();
 if(p.av){x.fillStyle=p.av;x.beginPath();x.moveTo(-42,-286);x.lineTo(42,-286);x.quadraticCurveTo(64,-200,72-sw*.8,-112);x.quadraticCurveTo(0-sw*.6,-92,-72-sw*.8,-112);x.quadraticCurveTo(-64,-200,-42,-286);x.fill();rr(-58,-300,116,20,8,p.d)}
 else if(!p.toga){rr(-70,-292,140,22,8,p.d);rr(-12,-296,24,30,5,AMB)}
 else{limb([0,-420,-6,-250,-4,-70],8,p.d);if(p.estola)for(let q of[-1,1])rr(q*30-13,-424,26,300,6,q<0?'#b58a2e':'#b58a2e');if(p.corr){x.lineWidth=11;x.strokeStyle=AMB;x.beginPath();x.moveTo(-50,-424);x.quadraticCurveTo(0,-270,50,-424);x.stroke();el(0,-338,20,20,AMB)}}
 let br=o.br||'baixo',w=Math.sin(a*1+.6)*22*(d||.25),H;
 if(typeof br=='function')H=br(w);else H={alto:[[-150,-470,-128+w,-590],[150,-470,128+w,-590]],abre:[[-130,-400,-216,-440+w],[130,-400,216,-440-w]],cintura:[[-168,-370,-70,-282],[150,-470,120+w,-596]],baixo:[[-112,-320,-92,-222],[112,-320,92,-222]],frente:[[-120,-330,-44,-300],[120,-330,44,-300]],roda:[[-150,-330,-206,-300+w*1.6],[150,-500,196,-540-w*1.6]]}[br];
 let D=()=>H.forEach((q,i)=>{let g=i?1:-1;limb([62*g,-396,q[0],q[1],q[2],q[3]],42,o.manga||p.c);el(q[2],q[3],25,25,p.k);if(i&&o.item)at(q[2],q[3],1,o.item)});
 rr(-20,-456,40,50,10,p.k);
 if(o.costas)D();
 at(0,-512,1,()=>rosto(p,o,t),(o.tilt||0)+(d?Math.sin(a+.8)*.16:0));
 if(!o.costas)D();
 o.peito&&o.peito();x.restore()}
const DB=['alto','abre','cintura','roda'];
// grupo de dançarinos em fileiras: n pessoas, de trás para a frente
function turba(n,y0,y1,e0,e1,t,o={}){for(let i=0;i<n;i++){let u=n>1?i/(n-1):1,per=o.per||4,lin=Math.floor(i/per),L=Math.ceil(n/per),v=L>1?lin/(L-1):1,e=e0+(e1-e0)*v,k=i%per;at(540+(k-(per-1)/2)*(o.dx||250)+(lin%2?1:-1)*(o.zig??50),y0+(y1-y0)*v,e,()=>gente(G[(i*5+lin)%6],{d:1,br:DB[(i*3+lin)%4],e:o.e||(i%3?'cansado':'susto'),suor:i%2,v:8+rnd(i)*2,tilt:0},t+rnd(i)*3))}}
// cenário
function casaE(a,y,w,h,c,tel,luz){at(a,y,1,()=>{rr(-w/2,-h,w,h+4,0,c);let v=(p)=>{x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);x.lineWidth=13;x.lineCap='butt';x.strokeStyle=MAD;x.stroke()};
 poly([[-w/2-26,-h+6],[0,-h-w*.72],[w/2+26,-h+6]],tel);poly([[-w/2+20,-h+4],[0,-h-w*.52],[w/2-20,-h+4]],c);v([0,-h-w*.5,0,-h]);v([-w*.24,-h-w*.26,w*.24,-h-w*.26]);
 let n=Math.max(1,Math.round(h/190));for(let i=0;i<n;i++){let t0=-h+i*h/n,m=h/n;v([-w/2,t0,w/2,t0]);v([-w/2+6,t0,-w/2+6,t0+m]);v([w/2-6,t0,w/2-6,t0+m]);if(i<n-1||n==1){v([-w/2+6,t0+m,-w*.2,t0]);v([w/2-6,t0+m,w*.2,t0]);rr(-34,t0+m*.24,68,m*.5,5,luz?'#ffd56b':'#38506a');v([0,t0+m*.24,0,t0+m*.74])}else{rr(-w*.3,t0+m*.22,66,m*.78,[30,30,0,0],'#4a2a1a');rr(w*.08,t0+m*.3,70,m*.36,5,luz?'#ffd56b':'#38506a')}}
 x.lineCap='round'})}
function torre(a,y,s,c){at(a,y,s,()=>{rr(-60,-360,120,360,0,c);poly([[-60,-360],[-34,-430],[34,-430],[60,-360]],c);poly([[-34,-430],[0,-600],[34,-430]],c);for(let q of[-46,46])poly([[q-12,-360],[q,-430],[q+12,-360]],c);x.globalAlpha=.3;rr(-18,-330,36,90,[18,18,0,0],'#fff');rr(-18,-200,36,90,[18,18,0,0],'#fff');x.globalAlpha=1})}
function pedras(y,c,c2){x.fillStyle=c;x.fillRect(-60,y,W+120,H-y+60);for(let r=0;r<9;r++)for(let i=-1;i<9;i++)rr(i*150+(r%2)*75+rnd(r*9+i)*10,y+16+r*54,128,38,17,c2)}
function rua(t,m='dia',s=0){let n=m=='noite',q=m=='tarde';sky(n?'#141a3a':q?'#c9583f':'#8fc3d6',n?'#4a4478':q?'#ffd08a':'#fdeccb');if(n)stars(t,50);el(860,850,n?56:80,n?56:80,n?'#ffeec2':'#fff6d8');torre(560+s*.2,1430,.92,n?'#2a2b55':q?'#a85a4a':'#9db7bd');
 let C=n?['#5f5a78','#6b5f74','#57607c','#665a6c']:['#f3dfb8','#eec9a0','#dfe3c8','#f0d6b0'];[[-10,300,360],[1090,300,400],[250,240,300],[850,240,280]].forEach((k,i)=>casaE(k[0]+s*(i<2?1:.6),1440,k[1],k[2],C[i],n?['#3a2b4a','#332a4c'][i%2]:['#a8482f','#8a3b2c'][i%2],n));
 pedras(1436,n?'#3a3858':'#b79a7c',n?'#474566':'#c9ae8e')}
function sala(t,c='#7a4a34'){sky(c,'#c98a55');x.fillStyle='rgba(255,220,160,.12)';poly([[300,700],[780,700],[1000,1500],[80,1500]],'rgba(255,225,170,.16)');for(let i=0;i<4;i++)rr(40+i*320,700,34,780,0,'#4e2c1e');rr(-20,820,1120,40,0,'#4e2c1e');for(let i=0;i<3;i++){let a=217+i*320;rr(a-70,930,140,240,[70,70,0,0],'#ffe3a0');rr(a-5,930,10,240,0,'#4e2c1e');rr(a-70,1050,140,9,0,'#4e2c1e')}x.fillStyle='#96603a';x.fillRect(-60,1450,1200,560);for(let i=0;i<8;i++)rr(-60,1470+i*62,1200,5,0,'rgba(60,30,15,.35)')}
function bandeirolas(y,t){limb([-20,y,540,y+110,1100,y],6,MAD);for(let i=0;i<13;i++){let u=(i+.5)/13,a=-20+u*1120,b=y+220*u*(1-u);at(a,b,1,()=>poly([[-30,0],[30,0],[0,62]],[SANG,AMB,'#2f7f7a',CREME][i%4]),Math.sin(t*3+i)*.14)}}
function palco(y,w=960,h=170){rr(540-w/2,y,w,34,6,'#c98f4e');rr(540-w/2+16,y+34,w-32,h,0,'#6a4128');for(let i=0;i<9;i++)rr(540-w/2+30+i*(w-60)/8.6,y+34,12,h,0,'#54301d')}
function tambor(t,v=9){return()=>{at(0,-250,1,()=>{rr(-104,-54,208,128,20,SANG);for(let i=0;i<5;i++)limb([-90+i*44,-44,-70+i*44,10,-60+i*44,66],6,CREME);el(0,-54,104,28,'#fbf0d8');x.lineWidth=9;x.strokeStyle=AMB;x.beginPath();x.ellipse(0,-54,104,28,0,0,T);x.stroke();for(let q of[-1,1]){let k=Math.abs(Math.sin(t*v+(q>0?1.57:0)))*66;limb([q*120,-84-k*.6,q*80,-90-k*.8,q*36,-64-k],12,MAD);el(q*36,-64-k,15,15,CREME)}})}}
const maoT=t=>()=>[[-140,-330,-124,-330-Math.abs(Math.sin(t*9))*40],[140,-330,124,-330-Math.abs(Math.cos(t*9))*40]];
function tamborista(p,t,o={}){gente(p,{e:'feliz',br:maoT(t),d:.35,peito:tambor(t),costas:1,...o},t);}
function flautista(p,t){gente(p,{e:'shut',d:.35,br:w=>[[-120,-330,40,-420],[130,-330,120,-396]],peito:()=>at(20,-462,1,()=>{rr(0,-9,190,18,6,'#e6c07a');for(let i=0;i<5;i++)el(60+i*24,0,4,4,INK);el(190,0,12,17,'#c98f4e')},.32)},t)}
function notas(t,a,b,n=6,c=INK){for(let i=0;i<n;i++){let u=(t*.45+i/n)%1;x.globalAlpha=Math.sin(u*Math.PI);at(a+Math.sin(u*5+i*2)*70+(rnd(i)-.5)*300,b-u*250,.9+rnd(i)*.5,()=>{el(0,0,20,15,c,-.3);rr(13,-74,7,74,2,c);limb([18,-72,44,-60,42,-34],8,c)},Math.sin(t*4+i)*.2);x.globalAlpha=1}}
function quadro(y,h,c,fn){rr(48,y-12,984,h+24,34,CREME);x.save();x.beginPath();x.roundRect(60,y,960,h,26);x.clip();x.fillStyle=c;x.fillRect(0,y,W,h);fn();x.restore()}
// pernas dançando de perto
function pernas(t,y=1540,o={}){const P=o.ps||[[250,TRO,0],[560,G[0],1.3],[850,G[1],2.4]];P.forEach(([a,p,f])=>at(a,y,2.05,()=>gente(p,{d:1,br:'baixo',v:o.v||10},t+f)))}
function balaoF(a,b,w,h,tx,ls,z=64,c=VINHO){rr(a,b,w,h,40,'#fffaf0');poly([[tx-30,b+h-6],[tx+34,b+h-6],[tx+6,b+h+64]],'#fffaf0');x.font=z+'px Anton';x.fillStyle=c;x.textAlign='center';ls.forEach((l,i)=>x.fillText(l,a+w/2,b+h/2+z*.38+(i-(ls.length-1)/2)*z*1.15));x.textAlign='left'}
function pergaminho(w,h,fn){rr(-w/2,-h/2,w,h,10,'#f6e6bf');rr(-w/2-20,-h/2-24,w+40,46,22,'#e2c88f');rr(-w/2-20,h/2-22,w+40,46,22,'#e2c88f');fn()}
function linhas(a,b,w,n,g=40){for(let i=0;i<n;i++)rr(a,b+i*g,i==n-1?w*.6:w,11,5,'#bba06c')}
function sapato(s=1,cruz=1){at(0,0,s,()=>{x.beginPath();x.moveTo(-120,-120);x.quadraticCurveTo(-60,-140,-20,-96);x.quadraticCurveTo(70,-70,150,-34);x.quadraticCurveTo(196,-10,176,0);x.lineTo(-120,0);x.quadraticCurveTo(-140,-60,-120,-120);x.fillStyle='#e0261c';x.fill();el(-72,-118,52,17,'#8c1512');rr(-128,-8,312,20,9,'#5b1a14');if(cruz){rr(48,-72,11,50,3,'#fff3dc');rr(32,-58,43,11,3,'#fff3dc')}el(-90,-60,9,26,'rgba(255,255,255,.35)')})}
function pao(t,f){el(0,6,250,20,'rgba(30,15,30,.24)');x.beginPath();x.moveTo(-240,0);x.quadraticCurveTo(-270,-190,0,-196);x.quadraticCurveTo(270,-190,240,0);x.closePath();x.fillStyle='#a8672f';x.fill();el(0,-116,176,58,'#bf7d3e');for(let i=-1;i<2;i++)limb([i*96-26,-158,i*96+4,-116,i*96+22,-72],15,'#7d4519');if(f)for(let i=0;i<9;i++){let a=(rnd(i)-.5)*360,b=-40-rnd(i+4)*110;el(a,b,20*f,17*f,'#4b3b63');el(a+6,b-4,9*f,7*f,'#8d78b0')}}
function espiga(t,f=1){limb([0,0,14,-160,0,-330],13,'#b58a2e');for(let i=0;i<7;i++)for(let q of[-1,1]){at(q*24,-190-i*40,1,()=>{let e=f&&((i==2&&q>0)||(i==4&&q<0)||(i==5&&q>0));el(0,0,e?20:17,e?58:30,e?'#3f2f57':'#e0b04a',0);if(!e)limb([0,-20,q*10,-54,q*24,-80],4,'#c99a35')},q*.5)}el(0,-476,17,32,'#e0b04a')}
function carroca(t){let b=Math.abs(Math.sin(t*8))*7;el(0,6,330,20,'rgba(30,15,30,.24)');at(0,-b,1,()=>{for(let i=0;i<3;i++)at(-150+i*140,-120,.62,()=>gente(G[[1,4,3][i]],{d:.8,br:DB[i],e:'cansado',suor:1,sem:1},t+i));poly([[-280,-250],[250,-250],[220,-96],[-250,-96]],'#8f5f35');for(let i=0;i<3;i++)rr(-276+i*8,-240+i*48,530-i*18,8,0,'#6a4128');limb([240,-120,360,-130,430,-190],16,'#6a4128')});for(let q of[-170,140])at(q,-80,1,()=>{x.lineWidth=17;x.strokeStyle='#4a2c1c';x.beginPath();x.arc(0,0,72,0,T);x.stroke();for(let i=0;i<4;i++)limb([Math.cos(i*.785)*70,Math.sin(i*.785)*70,0,0,-Math.cos(i*.785)*70,-Math.sin(i*.785)*70],9,'#6a4128');el(0,0,17,17,AMB)},t*3)}
function burro(t){el(0,6,150,14,'rgba(30,15,30,.24)');const l=(a,f)=>limb([a,-150,a+Math.sin(t*7+f)*14,-80,a+Math.sin(t*7+f)*46,-14-Math.max(0,Math.cos(t*7+f))*24],28,'#8b7d76');l(-90,0);l(80,2);limb([-140,-220,-176,-170,-170,-110],13,'#6a5d58');el(-10,-200,150,74,'#a19189');l(-60,3.1);l(110,5);limb([110,-230,160,-280,180,-330],70,'#a19189');at(200,-350,1,()=>{for(let q of[-26,14])el(q-6,-86,17,56,'#8b7d76',q*.008-.1);el(0,0,62,50,'#a19189');el(62,26,48,34,'#d9cdc4');el(16,-10,9,11,INK);el(86,14,6,6,INK);limb([54,40,72,46,92,38],5,INK)},Math.sin(t*3.5)*.07);rr(-60,-280,120,40,14,VINHO)}
function capela(a,y,s,luz){at(a,y,s,()=>{rr(-130,-190,260,194,0,'#efe2c4');poly([[-156,-184],[0,-320],[156,-184]],'#a8482f');rr(-34,-400,68,130,0,'#efe2c4');poly([[-50,-396],[0,-480],[50,-396]],'#a8482f');rr(-5,-540,10,66,0,MAD);rr(-22,-522,44,10,0,MAD);rr(-32,-110,64,114,[32,32,0,0],luz?'#ffd56b':'#5a3a28');for(let q of[-88,88])rr(q-16,-130,32,64,[16,16,0,0],luz?'#ffd56b':'#38506a')})}
function serra(t,m){sky(m?'#f0a868':'#8fc3d6',m?'#fde2b4':'#fdeccb');el(260,860,80,80,'#fff6d8');montes(m?'#b58a86':'#9db8c0',m?'#8a9a6a':'#7fa06a');poly([[380,1500],[700,1010],[900,1000],[1200,1420],[1200,1600],[380,1600]],m?'#6f8a58':'#6a9558');capela(800,1016,.72,1);x.lineWidth=36;x.lineCap='round';x.strokeStyle='#e6cf9c';x.beginPath();x.moveTo(800,1016);x.quadraticCurveTo(980,1120,800,1210);x.quadraticCurveTo(560,1320,760,1420);x.stroke();hill(1440,14,.006,m?'#5e7a4a':'#5b8a4c',1);x.fillStyle='#d8bd88';x.fillRect(-60,1540,1200,130)}
function chama(t,s=1){at(0,0,s,()=>{for(let[c,k]of[['#f0782a',1],['#ffd56b',.55]]){x.beginPath();x.moveTo(-44*k,0);x.quadraticCurveTo(-58*k,-76*k,Math.sin(t*9)*12,-150*k);x.quadraticCurveTo(62*k,-70*k,44*k,0);x.quadraticCurveTo(0,34*k,-44*k,0);x.fillStyle=c;x.fill()}})}
function interrog(a,b,z,c,r=0){at(a,b,1,()=>{x.font=z+'px Anton';x.fillStyle=c;x.textAlign='center';x.fillText('?',0,z*.36);x.textAlign='left'},r)}
function xis(a,b,s,t){let k=back(t/.35);if(t<=0)return;at(a,b,s*k,()=>{limb([-90,-90,0,0,90,90],58,'#fffaf0');limb([90,-90,0,0,-90,90],58,'#fffaf0');limb([-90,-90,0,0,90,90],38,SANG);limb([90,-90,0,0,-90,90],38,SANG)})}
// texto sempre abaixo da etiqueta PARTE N
const _txt=txt;txt=(l,t,o={})=>{l=l.map(k=>{let[a,z,c,b]=k;for(;;z-=2){x.font=(b=='s'?'700 ':'')+z+'px '+(b=='s'?'"Fira Sans"':'Anton');if(x.measureText(a).width<=850)break}return[a,z,c,b]});_txt(l,t,{y:Math.max(o.y||262,172+l[0][1]*1.05)})};
