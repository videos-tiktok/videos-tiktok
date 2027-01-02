// Paricutín: agricultor, família, bichos, vulcão, lava e igreja, desenhos originais de formas simples
const MILHO='#6f9a3c',MILHOD='#4d7430',SOLO='#8a5a3a',SOLOD='#643d28',VINHO='#8a2417',AMA='#ffe08a',LAV='#ff5a1f',LAVC='#ffc247',PEDRA='#2b2631',PEDRAD='#1c1822',PEDRAL='#453d4d',ADOBE='#e6c79a',TELHA='#b5502f',CINZ='#8d8790',CINZD='#5f5963';
const T_=(s,a,b,z,c,al='center')=>{x.font=z+'px Anton';x.fillStyle=c;x.textAlign=al;x.fillText(s,a,b);x.textAlign='left'};
function etq(s,a,y,z,f,c,r=0,k=1){if(k<=0)return;at(a,y,k,()=>{x.font=z+'px Anton';let w=x.measureText(s).width;rr(-w/2-26,-z*.72,w+52,z*1.36,14,f);T_(s,0,z*.36,z,c)},r)}
function tt(l,t,o={}){l=l.map(([s,z,c,b])=>{x.font=z+'px Anton';let w=x.measureText(s).width;return[s,w>840?Math.floor(z*840/w):z,c,b]});txt(l,t,{y:300+Math.max(0,l[0][1]-118),...o})}
const pop=(u,d=.3)=>u<=0?0:back(u/d);
// pessoas
const DIO={c:'#f4ead2',d:'#e3d5b4',k:'#c68a5e',cab:'#2a1d1a',sash:'#b5382a',h:1,bigo:1,p:0},PAU={c:'#3f7f86',saia:'#8a2f4a',k:'#cf9468',cab:'#2a1d1a',tr:1,p:1.4},FIL={c:'#e0a030',d:'#4a5a78',k:'#cf9468',cab:'#2a1d1a',p:2.2},
 C1={c:'#c9543f',d:'#4a4a58',k:'#c68a5e',cab:'#2a1d1a',h:1,p:.7},C2={c:'#6d8a4a',saia:'#5a3f78',k:'#d9a078',cab:'#4a3026',tr:1,p:2.9},C3={c:'#7a9ab0',d:'#5b4636',k:'#b87a50',cab:'#8b8178',barba:1,h:1,p:3.7};
function gente(p,o,t){let br=Math.sin(t*2.2+p.p)*4,e=o.e||'n',an=o.run?Math.sin(t*13+p.p):o.walk?Math.sin(t*6+p.p)*.5:0;
 if(!o.sem)el(0,5,118,15,'rgba(30,15,20,.28)');
 for(let s of[-1,1]){let u=Math.max(0,an*s)*60;limb([28*s,-210,34*s,-120,32*s+an*s*26,-30-u],p.saia?34:52,p.saia?p.k:p.d);rr(32*s-32+an*s*26,-28-u,64,30,12,'#6b4128')}
 if(p.saia){poly([[-66,-290],[66,-290],[124+an*10,-70],[-124+an*10,-70]],p.saia);poly([[-119+an*10,-92],[119+an*10,-92],[124+an*10,-70],[-124+an*10,-70]],AMA)}
 rr(-82,-430+br,164,p.saia?170:250,44,p.c);
 if(p.sash){rr(-82,-268+br,164,30,4,p.sash);poly([[30,-250],[62,-250],[70,-160],[40,-168]],p.sash)}
 let w=Math.sin(t*7+p.p)*20,H=typeof o.br=='function'?o.br(w):{baixo:[[-126,-320,-98,-214],[126,-320,98,-214]],alto:[[-168,-440,-146+w,-600],[168,-440,146+w,-600]],um:[[-126,-320,-98,-214],[170,-440,150+w,-600]],cintura:[[-176,-340,-78,-262],[176,-340,78,-262]],cabeca:[[-200,-420,-84,-550],[200,-420,84,-550]],frente:[[-140,-320,-46,-290],[140,-320,46,-290]],aponta:[[-126,-320,-98,-214],[160,-400,260,-430+w*.4]],reza:[[-130,-290,-14,-350],[130,-290,14,-350]]}[o.br||'baixo'];
 rr(-21,-468+br,42,56,8,p.k);
 at(an*4,-524+br,1,()=>{el(0,-8,72,78,p.cab);if(p.tr)for(let s of[-1,1]){for(let i=0;i<4;i++)el(s*(70+i*3),36+i*32,19,21,p.cab);el(s*82,164,13,10,'#d2402f')}
  el(0,4,66,74,p.k);for(let s of[-1,1])el(66*s,6,13,19,p.k);
  if(p.tr){x.beginPath();x.moveTo(-66,-6);x.quadraticCurveTo(-60,-78,0,-82);x.quadraticCurveTo(60,-78,66,-6);x.quadraticCurveTo(40,-46,0,-60);x.quadraticCurveTo(-40,-46,-66,-6);x.fillStyle=p.cab;x.fill()}else if(!p.h){x.beginPath();x.moveTo(-68,-4);x.quadraticCurveTo(-74,-90,0,-88);x.quadraticCurveTo(74,-90,68,-4);x.quadraticCurveTo(30,-52,-68,-4);x.fillStyle=p.cab;x.fill()}
  if(p.barba){x.beginPath();x.moveTo(-64,14);x.quadraticCurveTo(-56,96,0,98);x.quadraticCurveTo(56,96,64,14);x.quadraticCurveTo(30,34,0,34);x.quadraticCurveTo(-30,34,-64,14);x.fillStyle=p.cab;x.fill()}
  for(let s of[-1,1])el(42*s,34,13,8,'rgba(210,80,60,.3)');
  x.lineCap='round';x.lineWidth=6;x.strokeStyle=INK;let bl=((t+p.p)%2.7)<.12&&e!='susto';
  for(let s of[-1,1]){if(bl||e=='reza'){x.beginPath();x.arc(25*s,2,10,.2,Math.PI-.2);x.stroke()}else if(e=='susto'){el(25*s,2,18,20,'#fff');el(25*s+(o.olha||0)*7,3,7,8,INK)}else el(25*s+(o.olha||0)*5,4,8,10,INK);
   if(e=='triste'||e=='susto')limb([12*s,-30,26*s,-30,42*s,-20],6,p.cab)}
  el(0,22,10,9,'rgba(130,60,40,.35)');let my=p.bigo?58:48;
  x.beginPath();if(e=='susto')el(0,my+2,13,15,'#5b1f26');else if(e=='triste'){x.arc(0,my+14,16,Math.PI+.4,T-.4);x.stroke()}else{x.arc(0,my-8,16,.4,Math.PI-.4);x.stroke()}
  if(p.bigo)for(let s of[-1,1])limb([3*s,38,24*s,34,36*s,54],12,p.cab);
  if(p.h){el(0,-36,138,26,'#c99a45',-.03);el(0,-41,130,19,'#e8c67a',-.03);x.beginPath();x.moveTo(-56,-42);x.quadraticCurveTo(-46,-150,0,-152);x.quadraticCurveTo(46,-150,56,-42);x.fillStyle='#e8c67a';x.fill();rr(-56,-62,112,18,4,VINHO)}
  if(o.suor)for(let i=0;i<3;i++){let u=(t*1.3+i*.37)%1,s=i%2?1:-1;x.globalAlpha=1-u;el(s*(92+u*46),-10-u*20+u*u*70,7,11,'#8fd0ea',s*.5);x.globalAlpha=1}
 },o.tilt||0);
 H.forEach((q,i)=>{let g=i?1:-1;limb([72*g,-396+br,q[0],q[1],q[2],q[3]],44,p.c);el(q[2],q[3],25,25,p.k);if(i&&o.item)at(q[2],q[3],1,o.item)})}
// bichos, olhando para a direita, pés em y=0
function boi(o,t,c='#c98a55',d='#8a5a34'){let a=o.run?t*12:0;el(0,4,200,16,'rgba(30,15,20,.28)');for(let i=0;i<4;i++){let s=o.run?Math.sin(a+i*1.7)*36:0;limb([-120+i*78,-150,-120+i*78+s*.5,-80,-120+i*78+s,-18],38,i%2?c:d);rr(-140+i*78+s,-24,42,24,6,INK)}
 rr(-180,-320,340,190,80,c);el(-60,-250,66,46,'#f4ead2',.2);limb([-176,-270,-220,-220,-206+Math.sin(t*4)*14,-130],14,d);el(-206+Math.sin(t*4)*14,-120,15,24,INK);
 at(200,-300,1,()=>{for(let s of[-1,1])limb([s*30,-46,s*62-6,-70,s*52,-118],17,'#f4ead2');el(-62,-26,34,17,d,.4);rr(-52,-66,110,128,46,c);rr(-34,16,104,60,28,'#f0cba6');el(0,46,7,9,INK);el(42,46,7,9,INK);el(-16,-18,o.susto?17:9,o.susto?19:11,o.susto?'#fff':INK);el(32,-18,o.susto?17:9,o.susto?19:11,o.susto?'#fff':INK);if(o.susto){el(-13,-16,7,8,INK);el(35,-16,7,8,INK)}},Math.sin(t*3)*.04)}
function cavalo(t,fn){let a=t*13,b=Math.abs(Math.sin(a*.5))*34;el(0,6,230,18,'rgba(30,15,20,.3)');x.save();x.translate(0,-b);x.rotate(Math.sin(a*.5)*.05);
 for(let i=0;i<4;i++){let s=Math.sin(a*.5+[0,.7,2.6,3.3][i])*80,q=[-130,-95,95,130][i];limb([q,-190,q+s*.3,-120,q+s*.55,-90],40,i%2?'#6b3b25':'#532c1b');limb([q+s*.55,-90,q+s*.9-14,-50,q+s-20*(s<0),-8],25,i%2?'#6b3b25':'#532c1b')}
 limb([-180,-290,-270,-300+Math.sin(a)*14,-300,-190],44,'#2a1a18');el(0,-265,196,92,'#7d4a2e');limb([130,-300,210,-370,222,-450],96,'#7d4a2e');
 for(let i=0;i<6;i++)limb([150+i*12,-340-i*26,110+i*12,-350-i*26,96+i*12+Math.sin(a+i)*8,-320-i*26],20,'#2a1a18');
 at(250,-470,1,()=>{poly([[-34,-40],[-20,-96],[2,-44]],'#7d4a2e');rr(-48,-52,170,82,38,'#7d4a2e');el(96,-4,34,34,'#a8704c');el(108,-12,6,8,INK);el(20,-18,15,17,'#fff');el(25,-17,7,8,INK)},.45);
 rr(-62,-368,130,50,18,'#b5382a');rr(-62,-340,130,14,2,AMA);fn&&fn();x.restore()}
// plantas
function pe(a,y,s,t,o={}){at(a,y,s,()=>{let w=Math.sin(t*2+a)*8;limb([0,0,w*.3,-130,w,-270],13,MILHOD);for(let i=0;i<4;i++){let g=i%2?1:-1;limb([w*i*.2,-60-i*50,g*56,-120-i*50,g*(88-i*8),-62-i*48],15,i%2?MILHO:MILHOD)}el(18+w*.5,-150,16,38,'#f0c040',.25);limb([10+w*.5,-118,26,-130,34+w*.5,-164],9,MILHO);for(let k=-1;k<2;k++)limb([w,-270,w+k*8,-300,w+k*20,-318],6,'#d9b45a')},o.g||0)}
function roca(y0,y1,t,vao){for(let r=0;r<4;r++){let y=y0+(y1-y0)*r/3,s=.5+r*.14;for(let i=0;i<11;i++){let a=i*112-20+(r%2)*54;if(vao&&Math.abs(a-540)<vao)continue;pe(a,y,s,t)}}}
function pinho(a,y,s,f,t=0){at(a,y,s,()=>{rr(-12,-70,24,74,4,'#4a2f22');for(let i=0;i<3;i++)poly([[-88+i*18,-50-i*80],[88-i*18,-50-i*80],[0,-180-i*80]],f?'#3a2a22':i%2?'#33604a':'#2b5340');if(f)for(let i=0;i<7;i++){let h=(70+rnd(i)*80)*(1+.25*Math.sin(t*14+i*2)),b=(rnd(i+3)-.5)*130,y=-60-rnd(i+8)*190;x.beginPath();x.moveTo(b-28,y);x.quadraticCurveTo(b-30,y-h*.5,b+Math.sin(t*9+i)*10,y-h);x.quadraticCurveTo(b+32,y-h*.5,b+28,y);x.fillStyle=i%2?LAV:LAVC;x.fill()}})}
function nuvens(t,c='rgba(255,255,255,.65)'){for(let i=0;i<3;i++){let a=(i*430+t*16)%1400-160,y=850+i*52;el(a,y,90,26,c);el(a+40,y-20,54,30,c);el(a-36,y-12,44,24,c)}}
// cenário: h dia|tarde|noite|cinza
function campo(t,h='dia',lis){let C={dia:['#7cc4d8','#fbe9bd'],tarde:['#c9543f','#ffcf7a'],noite:['#151431','#5a2c4a'],cinza:['#5a5560','#b0a39c']}[h];sky(...C);if(h=='noite')stars(t,40);if(h!='cinza'&&h!='noite')el(880,880,66,66,'#fff0b8');if(h=='dia')nuvens(t);
 let n=h=='noite',g=h=='cinza';poly([[-40,1330],[180,1090],[330,1180],[560,1040],[800,1190],[960,1080],[1140,1330]],n?'#2c2044':g?'#77707a':h=='dia'?'#8fb59a':'#a8604a');hill(1290,24,.006,n?'#241a38':g?'#6a646d':'#4f8058',1);
 if(!lis)for(let i=0;i<7;i++)pinho(40+i*168,1320+rnd(i)*20,.55+rnd(i+2)*.2);hill(1340,12,.008,n?'#33202c':g?'#8a848c':SOLO,2);x.fillStyle=n?'rgba(0,0,0,.2)':'rgba(70,30,15,.22)';for(let i=0;i<7;i++){x.beginPath();x.ellipse(540,1400+i*i*9+i*18,900,5+i*1.5,0,0,T);x.fill()}}
// fumaça que sobe
function fumo(a,y,t,n=14,w=1,alt=700,c='70,62,74',al=.75){for(let i=0;i<n;i++){let u=(t*.35+i/n)%1;el(a+Math.sin(i*2.4+t)*50*u*w+(rnd(i)-.5)*180*u*w,y-u*alt,(44+u*130)*w,(40+u*100)*w,`rgba(${c},${al*(1-u*u)})`)}}
// pedras em brasa
function brasas(a,y,t,n=12,f=1){for(let i=0;i<n;i++){let u=(t*.8+i/n)%1,v=(rnd(i)-.5)*760*f,h=(420+rnd(i+5)*330)*f;let X=a+v*u,Y=y-h*4*u*(1-u)*.9+u*u*240*f;el(X,Y,(9+rnd(i+2)*13)*Math.sqrt(f),(9+rnd(i+3)*11)*Math.sqrt(f),i%3?LAV:LAVC);el(X-v*.03,Y+8,7*f,7*f,'rgba(255,150,50,.5)')}}
function raio(a,y,t,s=1,k=0){if(Math.sin(t*9+k*2.1)<.35)return;at(a,y,s,()=>{let p=[[0,0],[-46,120],[6,110],[-50,250],[74,80],[18,92],[52,0]];poly(p,'#fff6c8')})}
// cone: base em y=0
function cone(h,w,t,o={}){let b=Math.max(26,w*.13);if(o.fumo)fumo(0,-h+10,t,o.fumo,o.fw||1,o.alt||600,o.fc||'60,52,66',o.fa||.8);if(o.raios){raio(-120,-h-420,t,1,0);raio(110,-h-360,t,.85,2)}if(o.bras)brasas(0,-h,t,o.bras,o.bf||.6);
 x.beginPath();x.moveTo(-w,8);x.quadraticCurveTo(-w*.45,-h*.35,-b,-h);x.lineTo(b,-h);x.quadraticCurveTo(w*.45,-h*.35,w,8);x.closePath();x.fillStyle=o.c||PEDRA;x.fill();
 x.beginPath();x.moveTo(b*.2,-h);x.lineTo(b,-h);x.quadraticCurveTo(w*.45,-h*.35,w,8);x.lineTo(w*.25,8);x.closePath();x.fillStyle=o.d||PEDRAL;x.fill();
 el(0,-h,b,b*.28,o.frio?'#151219':LAVC);if(!o.frio)el(0,-h+3,b*.7,b*.16,'#fff0b0');
 if(o.lava){x.lineCap='round';for(let[q,c]of[[b*.75,LAV],[b*.32,LAVC]]){x.beginPath();x.moveTo(-b*.2,-h+4);x.quadraticCurveTo(-w*.1,-h*.55,-w*.3,-h*.3);x.quadraticCurveTo(-w*.42,-h*.16,-w*.4,6);x.lineWidth=q;x.strokeStyle=c;x.stroke()}}}
// frente de lava: cobre da esquerda até X; topo ondulado em y
function lava(X,y,t,alt=300){x.save();const fr=(d,c)=>{x.beginPath();x.moveTo(-200,H);x.lineTo(-200,y+d);for(let i=-200;i<=X-90;i+=26)x.lineTo(i,y+d+Math.sin(i*.021+t*.8)*16+Math.sin(i*.05)*9);x.quadraticCurveTo(X-d+10,y+d+6,X-d+Math.sin(t*3)*4,y+alt*.5);x.quadraticCurveTo(X-d+24,y+alt,X-d-20,H);x.closePath();x.fillStyle=c;x.fill()};fr(0,LAV);fr(20,PEDRA);x.clip();
 for(let i=0;i<46;i++){let a=-150+rnd(i)*(X+150),b=y+44+rnd(i+50)*(H-y-60),r=24+rnd(i+9)*44;at(a+Math.sin(t+i)*3,b,1,()=>{poly([[-r,0],[-r*.4,-r*.6],[r*.5,-r*.5],[r,r*.1],[r*.3,r*.55],[-r*.6,r*.5]],i%3?PEDRAL:PEDRAD)},rnd(i)*3)}
 for(let i=0;i<16;i++){let a=-120+rnd(i+70)*(X+100),b=y+60+rnd(i+31)*(H-y-120),q=.6+.4*Math.sin(t*4+i);x.globalAlpha=q;limb([a,b,a+40,b+22*(i%2?1:-1),a+96,b+10],11,LAV);limb([a+8,b+2,a+42,b+16*(i%2?1:-1),a+84,b+8],4,LAVC);x.globalAlpha=1}x.restore()}
// campo de pedra já frio
function pedras(y,t){hill(y,20,.016,PEDRA,1);for(let i=0;i<60;i++){let b=y+10+rnd(i+50)*(H-y-20),s=.5+(b-y)/480,r=(26+rnd(i+9)*40)*s;at(rnd(i)*1140-30,b,1,()=>poly([[-r,0],[-r*.4,-r*.7],[r*.5,-r*.6],[r,r*.1],[r*.3,r*.5],[-r*.6,r*.45]],['#453d4d','#1c1822','#57505f'][i%3]),rnd(i)*.8-.4)}}
function casa(a,y,s,c=ADOBE,o={}){at(a,y,s,()=>{rr(-150,-200,300,206,4,c);rr(-150,-30,300,36,0,'rgba(120,60,30,.25)');rr(-36,-136,72,142,4,'#6b4128');rr(70,-150,54,54,4,o.luz?LAVC:'#5b3a2a');rr(-124,-150,54,54,4,o.luz?LAVC:'#5b3a2a');poly([[-186,-190],[186,-190],[130,-300],[-130,-300]],o.cinza?CINZ:TELHA);for(let i=0;i<8;i++)limb([-160+i*46,-194,-145+i*42,-240,-122+i*35,-294],5,o.cinza?CINZD:'#8f3a20')},o.g||0)}
// igreja de uma torre pronta e outra inacabada (base em y=0)
function igreja(o={}){let c=o.c||'#d8b48a',d=o.d||'#a8845f';
 rr(-170,-470,340,476,6,c);poly([[-190,-470],[190,-470],[150,-520],[0,-580],[-150,-520]],c);rr(-190,-478,380,20,3,d);rr(-170,-270,340,14,2,d);
 x.beginPath();x.moveTo(-66,6);x.lineTo(-66,-150);x.arc(0,-150,66,Math.PI,T);x.lineTo(66,6);x.closePath();x.fillStyle='#4a2f26';x.fill();el(0,-372,46,46,'#4a2f26');el(0,-372,33,33,'#8fb0b8');rr(-4,-405,8,66,0,'#4a2f26');rr(-33,-376,66,8,0,'#4a2f26');for(let s of[-1,1])rr(s*122-14,-256,28,262,4,d);
 rr(-330,-330,160,336,4,c);rr(-338,-340,176,18,3,d);rr(-330,-400,50,64,2,c);rr(-250,-372,36,36,2,c);
 rr(170,-800,170,806,4,c);for(let y of[-340,-590,-800])rr(160,y,190,20,3,d);
 for(let y of[-560,-770]){x.beginPath();x.moveTo(218,y+170);x.lineTo(218,y+80);x.arc(255,y+80,37,Math.PI,T);x.lineTo(292,y+170);x.closePath();x.fillStyle='#4a2f26';x.fill();if(!o.sem){x.beginPath();x.moveTo(228,y+136);x.quadraticCurveTo(232,y+80,255,y+76);x.quadraticCurveTo(278,y+80,282,y+136);x.fillStyle='#d9a23b';x.fill();el(255,y+140,8,8,'#8a5a14')}}
 x.beginPath();x.moveTo(176,-800);x.quadraticCurveTo(180,-900,255,-910);x.quadraticCurveTo(330,-900,334,-800);x.fillStyle=d;x.fill();rr(250,-980,10,76,2,INK);rr(232,-956,46,10,2,INK)}
function cinzas(t,n=60,c='rgba(240,232,226,.75)'){for(let i=0;i<n;i++)el((rnd(i)*1180+t*40*(rnd(i+4)+.3))%1180-50,(rnd(i+8)*1900+t*(90+rnd(i)*130))%1900,3+rnd(i+1)*6,3+rnd(i+1)*5,c)}
function treme(t,f=8){x.translate(Math.sin(t*61)*f,Math.cos(t*53)*f*.6)}
function rachar(u,y=1560,L=840){let p=[];for(let i=0;i<=12;i++)p.push([540-L/2+i*L/12,y+(i%2?-22:20)+Math.sin(i*2)*12]);let k=Math.max(1,Math.ceil(12*cl(u)));let w=i=>6+22*Math.sin(Math.PI*i/12);let A=p.slice(0,k+1);poly([...A.map((q,i)=>[q[0],q[1]-w(i)]),...A.map((q,i)=>[q[0],q[1]+w(i)]).reverse()],'#20131a')}
function buraco(a,y,s=1,g){at(a,y,s,()=>{el(0,0,250,66,SOLOD);el(0,8,222,52,'#20131a');if(g)el(0,22,150,26,g)})}
function torrao(a,y,t,n=10,f=1){for(let i=0;i<n;i++){let u=(t*1.3+i/n)%1,v=(rnd(i)-.5)*700*f;at(a+v*u,y-(300+rnd(i+4)*260)*f*4*u*(1-u),1,()=>poly([[-18,0],[-6,-16],[16,-10],[20,8],[0,16]],i%2?SOLOD:'#4a2c1e'),u*9)}}
function predio(a,y,w,h,c){rr(a-w/2,y-h,w,h,4,c);for(let r=0;r<Math.floor(h/26)-1;r++)for(let i=0;i<4;i++)rr(a-w/2+12+i*(w-20)/4,y-h+14+r*26,(w-20)/4-8,14,1,r*3+i&1?'#ffe9a8':'#7fa8b8')}
