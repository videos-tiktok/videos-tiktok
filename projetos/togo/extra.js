// Togo: cães de trenó originais de formas simples
const TG={a:'#8a6a50',d:'#5e4636',m:'#f3e4c8',o:'#7cc8ee',h:'#e8622c'},BT={a:'#34374a',d:'#222433',m:'#f1ede2',o:'#a8682f',h:'#2fa08c'},C1={a:'#8d94a5',d:'#666d80',m:'#eef0f3',o:'#7a4a22',h:'#d9a23b'},C2={a:'#b98a5c',d:'#8d6440',m:'#f7ead0',o:'#7a4a22',h:'#5b7fb0'},C3={a:'#5a5f70',d:'#40444f',m:'#dfe2e8',o:'#7cc8ee',h:'#d9a23b'},BRZ={a:'#a8743a',d:'#7d5226',m:'#c8934f',o:'#7d5226',h:'#7d5226'},CZ=[C1,C2,C3];
const ROXO='#3a2f6b',AZ='#1d3a63',VERM='#b5341f',NEVE='#eef5fa',GELO='#bcdcec';
function tri(a,b,s,w,h,f,r=0){at(a,b,s,()=>{x.beginPath();x.moveTo(-w,20);x.quadraticCurveTo(-w*.7,-h*.7,0,-h);x.quadraticCurveTo(w*.7,-h*.7,w,20);x.closePath();x.fillStyle=f;x.fill()},r)}
// cabeça de frente, centro em 0,0
function chead(p,o,t){let dr=o.caida||0;
 for(let s of[-1,1]){tri(86*s,-84,1,46,112,p.d,s*(.2+dr*.9+Math.sin(t*2.3+s)*.04));tri(86*s,-80,1,24,72,'#e3b3a0',s*(.2+dr*.9+Math.sin(t*2.3+s)*.04))}
 el(0,0,142,124,p.a);for(let s of[-1,1]){el(92*s,40,58,62,p.m,.5*s);el(54*s,-58,28,17,p.m,-.35*s)}
 el(0,58,86,66,p.m);poly([[-20,-118],[20,-118],[12,8],[-12,8]],p.d);
 el(0,30,30,21,INK);el(-8,23,9,5,'#6b6680');
 x.lineWidth=7;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(0,48);x.lineTo(0,66);x.stroke();
 if(o.lingua){x.beginPath();x.ellipse(0,92,22,32+Math.sin(t*9)*4,0,0,T);x.fillStyle='#ee7f7a';x.fill()}
 x.beginPath();if(o.triste){x.moveTo(-32,86);x.quadraticCurveTo(0,60,32,86)}else{x.moveTo(-38,66);x.quadraticCurveTo(-18,90,0,66);x.quadraticCurveTo(18,90,38,66)}x.stroke();
 let bl=((t+1)%2.8)<.12?.12:1;
 for(let s of[-1,1]){if(o.shut){x.beginPath();x.arc(56*s,-18,15,.2,Math.PI-.2);x.stroke()}else{el(56*s,-18,20,20*bl,INK);if(bl==1){el(56*s,-18,14,14,p.o);el(56*s,-17,7.5,8,INK);el(56*s+5,-24,4.5,4.5,'#fff')}}
  if(o.triste&&!o.shut)limb([36*s,-54,56*s,-54,80*s,-42],7,p.d)}
 if(o.velho)el(0,60,64,40,'rgba(255,255,255,.55)');
}
// sentado de frente; patas em y=0, uns 600 de altura. pup: filhote
function cao(p,o,t){let br=Math.sin(t*2.4)*4;el(0,4,190,22,'rgba(20,20,50,.2)');
 let w=Math.sin(t*(o.feliz?11:4))*.35;at(130,-60,1,()=>{x.beginPath();x.moveTo(-30,20);x.quadraticCurveTo(130,30,120,-120);x.quadraticCurveTo(60,-170,30,-100);x.quadraticCurveTo(40,-50,-30,-40);x.fillStyle=p.d;x.fill();el(92,-120,28,34,p.m)},w*.5);
 for(let s of[-1,1]){el(108*s,-62,72,70,p.d);el(118*s,-16,52,24,p.m)}
 el(0,-190+br*.4,134,186,p.a);el(0,-190+br*.4,88,150,p.m);
 for(let s of[-1,1]){let up=o.pata&&s>0,q=Math.sin(t*6)*18;if(up){limb([70,-250,190,-250,210+q,-390],54,p.a);el(212+q,-404,34,32,p.m)}else{limb([54*s,-230,60*s,-110,52*s,-26],56,p.a);el(54*s,-18,38,22,p.m)}}
 if(!o.nu){x.beginPath();x.moveTo(-112,-306+br);x.quadraticCurveTo(0,-226+br,112,-306+br);x.lineWidth=32;x.lineCap='round';x.strokeStyle=p.h;x.stroke();el(0,-258+br,22,22,AMB)}
 at(0,-400+br,o.pup?1.22:1,()=>chead(p,o,t),o.tilt||0)}
// de lado, virado para a direita; patas em y=0; corre com o.run
function lado(p,o,t){let f=o.f||0,a=t*(o.v||13)+f,b=o.run?Math.abs(Math.sin(a*.5))*16:Math.sin(t*2)*2;el(0,4,220,18,'rgba(20,20,50,.18)');
 const leg=(px,ph,c)=>{let d=o.run?Math.sin(a+ph)*70:0,u=o.run?Math.max(0,Math.cos(a+ph))*40:0;limb([px,-150-b,px+d*.2,-90,px+d,-20-u],36,c);el(px+d+12,-14-u,28,15,p.m)};
 leg(-110,2.6,p.d);leg(110,.6,p.d);
 x.save();x.translate(0,-b);
 at(-160,-215,1,()=>{x.beginPath();x.moveTo(20,30);x.quadraticCurveTo(-120,30,-130,-60);x.quadraticCurveTo(-120,-150,-30,-130);x.quadraticCurveTo(-70,-70,30,-30);x.fillStyle=p.d;x.fill();el(-46,-122,34,20,p.m,-.1)},Math.sin(t*8+f)*.1);
 el(-10,-190,182,80,p.a);el(0,-160,150,46,p.m);el(-10,-222,150,44,p.d);el(130,-212,82,88,p.a,.4);el(142,-180,54,64,p.m,.4);
 if(!o.nu){limb([88,-280,64,-200,96,-122],24,p.h);limb([72,-206,-20,-226,-150,-214],14,p.h)}
 at(218,-292,1,()=>{tri(-34,-62,1,30,84,p.d,-.2);tri(8,-68,1,32,90,p.a,.02);tri(8,-64,1,16,54,'#e3b3a0',.02);el(0,0,84,76,p.a);el(20,30,62,46,p.m);
  x.beginPath();x.moveTo(30,-22);x.quadraticCurveTo(130,-6,134,22);x.quadraticCurveTo(124,58,40,58);x.closePath();x.fillStyle=p.m;x.fill();poly([[20,-60],[56,-40],[122,4],[70,2]],p.d);el(130,12,19,16,INK);
  if(o.lingua)at(84,54,1,()=>{x.beginPath();x.ellipse(-4,22,15,28,.2,0,T);x.fillStyle='#ee7f7a';x.fill()},Math.sin(t*12)*.12);
  x.lineWidth=6;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(120,38);x.quadraticCurveTo(86,60,52,46);x.stroke();
  if((t%2.9)<.12)rr(22,-18,28,5,2,INK);else{el(36,-16,16,17,INK);el(38,-16,11,12,p.o);el(40,-15,6,7,INK);el(43,-21,3.5,3.5,'#fff')}},o.cab||Math.sin(t*3+f)*.03);
 x.restore();leg(-150,.2,p.a);leg(146,3.4,p.a)}
// condutor de casaco com capuz de pele, uns 600 de altura
const SEP={c:'#3f6d8c',d:'#2c4f69',k:'#e2ab86',p:0},KAS={c:'#8a3f2f',d:'#66291d',k:'#dba07a',p:1},IVA={c:'#6d7a43',d:'#4d5830',k:'#c08a5f',p:2},MED={c:'#e9e4dc',d:'#c9c2b6',k:'#e0a47c',p:3};
function cond(p,o,t){let br=Math.sin(t*2+p.p)*4,sad=SAD||o.triste;if(!o.sem)el(0,4,120,16,'rgba(20,20,50,.2)');
 rr(-64,-190,56,180,16,'#4a3a30');rr(8,-190,56,180,16,'#4a3a30');rr(-80,-40,76,42,16,'#2f241e');rr(4,-40,76,42,16,'#2f241e');
 poly([[-84,-420+br],[84,-420+br],[118,-150],[-118,-150]],p.c);rr(-124,-172,248,36,18,'#f0e2c8');rr(-6,-410+br,12,240,4,p.d);
 let w=Math.sin(t*7+p.p)*14,m=(s,u)=>{if(u=='up'){limb([80*s,-385+br,170*s,-430,152*s+w,-580],50,p.c);el(152*s+w,-604,32,34,'#4a3a30');o.item&&s>0&&at(152+w,-620,1,o.item)}else if(u=='frente'){limb([70*s,-380+br,130,-350,180,-290],48,p.c);el(190,-284,30,28,'#4a3a30')}else{limb([80*s,-385+br,150*s,-300,108*s,-205],50,p.c);el(108*s,-190,32,32,'#4a3a30')}};
 m(-1,o.esq||(o.frente?'frente':0));m(1,o.dir||(o.frente?'frente':0));
 el(0,-505+br,108,112,'#f0e2c8');for(let i=0;i<14;i++){let a=i*T/14;el(Math.cos(a)*98,-505+br+Math.sin(a)*102,20,20,i%2?'#f0e2c8':'#dcc9a6')}el(0,-505+br,80,86,p.d);el(0,-498+br,66,72,p.k);
 let ox=o.frente?12:0;el(-22+ox,-506+br,7,8,INK);el(22+ox,-506+br,7,8,INK);x.lineWidth=6;x.lineCap='round';x.strokeStyle=INK;x.beginPath();sad?(x.moveTo(-14+ox,-464+br),x.quadraticCurveTo(ox,-476+br,14+ox,-464+br)):x.arc(ox,-484+br,16,.4,Math.PI-.4);x.stroke();
 if(sad)for(let s of[-1,1])limb([12*s+ox,-528+br,22*s+ox,-532+br,34*s+ox,-524+br],5,'#6b4a35');el(-40,-478+br,12,8,'rgba(220,90,70,.35)');el(44,-478+br,12,8,'rgba(220,90,70,.35)')}
function soro(s=1){at(0,0,s,()=>{rr(-100,-130,200,130,12,'#c98f4e');rr(-100,-130,200,20,8,'#8f6230');rr(-100,-22,200,22,8,'#8f6230');rr(-72,-96,144,62,8,PAPER);x.font='50px Anton';x.fillStyle=VERM;x.textAlign='center';x.fillText('SORO',0,-46);x.textAlign='left'})}
function frasco(s=1){at(0,0,s,()=>{rr(-60,-190,120,190,26,'#d6eef5');rr(-60,-110,120,110,26,'#f2b04a');rr(-36,-226,72,44,8,'#8b8f98');rr(-60,-130,120,70,0,PAPER);x.font='46px Anton';x.fillStyle=VERM;x.textAlign='center';x.fillText('SORO',0,-78);x.textAlign='left';rr(-44,-176,12,40,6,'#fff')})}
// trenó de lado com condutor; frente à direita
function treno(p,o,t){el(0,4,280,16,'rgba(20,20,50,.18)');at(-190,-26,.78,()=>cond(p,{frente:1,sem:1},t));
 rr(-250,-24,470,14,7,'#6b3f22');limb([210,-17,280,-20,270,-90],14,'#6b3f22');for(let q of[-120,0,120])rr(q,-90,12,70,4,'#8f6230');rr(-150,-104,350,20,8,'#a8703f');limb([-150,-100,-170,-190,-186,-250],14,'#8f6230');if(!o.vazio)at(60,-102,.9,()=>soro())}
// equipe: trenó, n cães e o líder na frente. x do líder
function equipe(lx,y,s,p,ld,n,t,o={}){if(s>.65)lx-=150;at(lx,y,s,()=>{x.beginPath();let L=n*330+430;x.moveTo(60,-200);x.lineTo(-L+200,-70);x.lineWidth=9;x.strokeStyle='#4a3a30';x.stroke();
 at(-L,0,1,()=>treno(p,o,t));for(let i=n;i>0;i--){at(-i*330+10,-26,.84,()=>lado(CZ[(i+1)%3],{run:!o.pare,f:i*1.9+1,lingua:i%2},t));at(-i*330-20,14,.88,()=>lado(CZ[i%3],{run:!o.pare,f:i*2.3},t))}
 lado(ld,{run:!o.pare,lingua:1},t)})}
function neva(t,n=50,v=.16,vx=0,c='#fff'){for(let i=0;i<n;i++){let u=(t*v*(.7+rnd(i)*.7)+rnd(i+50))%1,a=(rnd(i+9)*1300+Math.sin(t+i)*24+t*vx*(.7+rnd(i+3)*.6))%1300;a=(a+1300)%1300-100;el(a,u*1950,3+rnd(i+4)*6,3+rnd(i+4)*6,c)}}
function vento(t,n=16){for(let i=0;i<n;i++){let a=1500-((t*(900+rnd(i)*700)+rnd(i+8)*2200)%2200),b=780+rnd(i+20)*900;x.globalAlpha=.3+rnd(i)*.4;limb([a,b,a+120,b-14,a+260+rnd(i)*160,b],5+rnd(i+2)*5,'#fff');x.globalAlpha=1}}
function picos(c1,c2,y=1330,s=0){[[ -40,320],[230,430],[480,300],[720,470],[980,350],[1220,420]].forEach((p,i)=>{let a=p[0]+s;poly([[a-260,y],[a,y-p[1]],[a+260,y]],c1);poly([[a,y-p[1]],[a-72,y-p[1]+120],[a-26,y-p[1]+96],[a+10,y-p[1]+134],[a+74,y-p[1]+122]],c2)});x.fillStyle=c1;x.fillRect(0,y-2,W,200)}
function chao(y,c=NEVE,c2='#d3e5f0',s=0){hill(y,18,.006,c2,2+s);hill(y+80,14,.007,c,s)}
function dia(t,s=0){sky('#7fb4d8','#fbe3c4');el(840,880,90,90,'#fff6d8');picos('#8aa9c6','#fff',1360,s);chao(1400,NEVE,'#d3e5f0',-s*.01)}
function aurora(t){sky('#0f1b3d','#35528a');stars(t,60);for(let k=0;k<3;k++){x.beginPath();for(let i=0;i<=W;i+=30)x.lineTo(i,840+k*70+Math.sin(i*.006+t*.8+k)*60);for(let i=W;i>=0;i-=30)x.lineTo(i,1060+k*70+Math.sin(i*.006+t*.8+k*1.4)*60);x.fillStyle=['rgba(90,230,170,.16)','rgba(90,200,230,.14)','rgba(190,130,230,.13)'][k];x.fill()}}
function pinho(a,y,s=1,c='#3f6f66'){at(a,y,s,()=>{rr(-12,-40,24,44,2,'#6b4a35');for(let k=0;k<3;k++){poly([[-96+k*22,-30-k*66],[96-k*22,-30-k*66],[0,-150-k*66]],c);poly([[-34+k*4,-104-k*66],[34-k*4,-104-k*66],[0,-150-k*66]],'#fff')}})}
function casa(a,y,s,c,luz=1){at(a,y,s,()=>{rr(-130,-190,260,194,6,c);poly([[-164,-180],[0,-310],[164,-180]],'#fff');poly([[-130,-180],[0,-282],[130,-180]],c);rr(70,-320,34,90,4,'#6b4a3f');rr(-96,-140,70,70,6,luz?'#ffd56b':'#4a5a78');rr(-64,-140,6,70,0,c);rr(24,-130,66,134,6,'#5b3a2a')})}
function vila(y,luz=1,s=.8){[[60,'#b5553f'],[300,'#5b8a8a'],[540,'#c98f4e'],[790,'#6b6fa0'],[1020,'#b5553f']].forEach((p,i)=>casa(p[0],y+(i%2)*12,s*(.9+rnd(i)*.2),p[1],luz))}
function placa(s,w,c,z=60,col=INK){rr(-w/2,-z*1.25,w,z*1.6,14,c||PAPER);x.font=z+'px Anton';x.fillStyle=col;x.textAlign='center';x.fillText(s,0,0);x.textAlign='left'}
// mar gelado: placas com água entre elas; ab = abertura das rachaduras
function mar(t,ab=0,c='#cfe6f2',ag='#123a5c'){x.fillStyle=c;x.fillRect(0,1300,W,700);x.save();x.beginPath();x.rect(0,1300,W,700);x.clip();x.lineCap='round';x.lineJoin='round';
 for(let[p,w]of[[[[-20,1400],[180,1440],[330,1390],[560,1450],[760,1400],[1100,1440]],8],[[[330,1390],[260,1560],[420,1700],[380,1940]],12],[[[760,1400],[820,1570],[700,1720],[780,1940]],12],[[[-20,1650],[270,1600],[420,1700],[700,1720],[1100,1660]],12]]){x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.lineWidth=w*(.4+ab*5);x.strokeStyle=ag;x.stroke()}x.restore()}
function coracao(){x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-90,-20,-50,-80,0,-36);x.bezierCurveTo(50,-80,90,-20,0,40);x.fillStyle='#d2402f';x.fill()}
function jornal(l1,l2,fn){rr(-290,-360,580,720,8,'#fbf3df');x.textAlign='center';x.fillStyle=INK;x.font='84px Anton';x.fillText(l1,0,-256);rr(-254,-230,508,6,0,INK);x.font='56px Anton';x.fillStyle=VERM;x.fillText(l2,0,-160);x.textAlign='left';x.save();x.beginPath();x.roundRect(-254,-132,508,310,6);x.clip();x.fillStyle=GELO;x.fillRect(-254,-132,508,310);fn();x.restore();for(let i=0;i<4;i++){rr(-254,204+i*34,240,12,3,'#cbbd9d');rr(14,204+i*34,i==3?140:240,12,3,'#cbbd9d')}}
function pedestal(tx,w=420){rr(-w/2,-250,w,250,8,'#7f8795');rr(-w/2-26,-280,w+52,44,8,'#9aa2af');rr(-w/2-26,-30,w+52,34,8,'#666d7a');rr(-w/2+40,-196,w-80,110,8,PAPER);x.font='78px Anton';x.fillStyle=INK;x.textAlign='center';x.fillText(tx,0,-112);x.textAlign='left'}
function predios(c1,c2,y=1440){for(let i=0;i<8;i++){let h=300+rnd(i+30)*330,a=i*140-20;rr(a,y-h,126,h+30,4,i%2?c1:c2);for(let r=0;r<Math.floor(h/62);r++)for(let k=0;k<3;k++)if(rnd(i*31+r*7+k)>.3)rr(a+18+k*34,y-h+24+r*60,20,30,3,'rgba(255,230,160,.6)')}}
function pontos(t,ps,k,cor=VERM){let n=60;for(let i=0;i<n*cl(k);i++){let u=i/n*(ps.length-1),j=Math.min(ps.length-2,Math.floor(u)),f=u-j;el(ps[j][0]+(ps[j+1][0]-ps[j][0])*f,ps[j][1]+(ps[j+1][1]-ps[j][1])*f+Math.sin(u*2.4)*14,8,8,cor)}}
function pino(a,b,s,c=VERM){el(a,b,20,20,c);el(a,b,8,8,'#fff');x.font='54px Anton';x.fillStyle=INK;x.textAlign='center';x.fillText(s,a,b-40);x.textAlign='left'}
function ossos(t){const O='#f4ead2',l=(p,w=20)=>limb(p,w,O);l([-190,-250,-20,-300,150,-262],24);for(let i=0;i<7;i++)l([-70+i*32,-270,-104+i*32,-200,-60+i*32,-140],11);l([-190,-250,-280,-250,-310,-330],14);
 for(let[a,b]of[[-180,-14],[-140,22],[130,-10],[170,24]]){l([a,-240,a+b,-150,a-b*.6,-120],20);l([a-b*.6,-120,a,-60,a+4,-14],16);el(a+14,-10,24,12,O)}l([150,-262,190,-300,214,-330],22);
 at(250,-350,1,()=>{el(0,0,66,56,O);x.beginPath();x.moveTo(20,-34);x.quadraticCurveTo(130,-10,134,18);x.lineTo(130,34);x.lineTo(20,44);x.fillStyle=O;x.fill();limb([30,62,80,72,122,52],14,O);el(22,-10,17,18,'#3b3a55');el(124,8,9,8,'#3b3a55')})}
function janela(t){rr(300,850,480,400,12,'#fff');rr(326,876,428,348,6,'#8cc6e6');x.save();x.beginPath();x.rect(326,876,428,348);x.clip();el(540,1260,330,90,'#fff');pinho(420,1220,.7);for(let i=0;i<14;i++)el(326+rnd(i)*428,876+((t*.3+rnd(i+5))%1)*348,6,6,'#fff');x.restore();rr(535,876,10,348,0,'#fff');rr(326,1045,428,10,0,'#fff')}
function mapa(t){sky('#7fb8d0','#a9d6e2');for(let i=0;i<12;i++){x.lineWidth=5;x.strokeStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(80+rnd(i)*900,830+rnd(i+5)*820+Math.sin(t*2+i)*6,26,3.5,5.9);x.stroke()}
 x.beginPath();x.moveTo(1100,940);x.lineTo(560,900);x.quadraticCurveTo(380,930,330,1030);x.quadraticCurveTo(250,1060,150,1150);x.quadraticCurveTo(110,1240,240,1262);x.quadraticCurveTo(400,1230,440,1290);x.quadraticCurveTo(470,1350,360,1400);x.quadraticCurveTo(250,1500,330,1580);x.quadraticCurveTo(470,1560,560,1650);x.quadraticCurveTo(700,1560,1100,1600);x.closePath();x.lineWidth=26;x.lineJoin='round';x.strokeStyle='#e9f5f8';x.stroke();x.fillStyle='#f6ecd4';x.fill();for(let p of[[600,1080],[700,1040],[800,1090],[620,1480],[720,1520]])poly([[p[0]-50,p[1]+40],[p[0],p[1]-40],[p[0]+50,p[1]+40]],'#cfd8c8')}
function aviao(t){rr(-210,-50,360,100,[50,50,40,60],'#c9543f');poly([[-210,-20],[-270,-130],[-190,-130],[-130,-44]],'#8a3527');rr(-110,-150,230,24,10,'#e9b04a');rr(-110,50,230,24,10,'#e9b04a');for(let s of[-80,80])rr(s,-130,8,190,2,'#6b3f22');rr(-10,-72,60,34,[20,20,0,0],'#cfe3e0');el(152,0,16,34,'#3a3f4d');el(170,0,9,120*Math.abs(Math.cos(t*30))+10,'rgba(40,40,60,.6)');limb([20,70,20,100,20,116],10,'#3a3f4d');el(20,124,26,26,INK)}
// baía de Norton: terra em volta, gelo no meio
function mapa2(t){sky('#e9dfc4','#f6ecd4');x.beginPath();x.moveTo(-20,1260);x.quadraticCurveTo(200,1250,330,1180);x.quadraticCurveTo(560,1130,700,1180);x.quadraticCurveTo(800,1240,770,1420);x.quadraticCurveTo(780,1560,680,1660);x.quadraticCurveTo(620,1800,640,1960);x.lineTo(-20,1960);x.closePath();x.fillStyle='#cfe8f4';x.fill();x.lineWidth=14;x.strokeStyle='#8fc0d8';x.stroke();x.lineWidth=6;for(let i=0;i<9;i++){let a=60+rnd(i)*520,b=1330+rnd(i+4)*460;x.beginPath();x.moveTo(a,b);x.lineTo(a+34,b+18);x.lineTo(a+60,b-6);x.stroke()}for(let p of[[480,1010],[600,980],[920,1080],[950,1340],[900,1640]])poly([[p[0]-50,p[1]+40],[p[0],p[1]-40],[p[0]+50,p[1]+40]],'#c3cdb4')}
// texto sempre abaixo da etiqueta PARTE N
const _txt=txt;txt=(l,t,o={})=>_txt(l,t,{y:Math.max(o.y||300,172+l[0][1]*1.05)});
