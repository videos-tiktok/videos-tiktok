// Cacareco: rinoceronte original de formas simples
const RI='#8f90ab',RID='#6d6e8b',RIB='#aeafc6',RIM='#bdb6c9',CHI='#f7ead0',VERD='#2f6b57',VINHO='#8a2417',CEU='#bfe0dc';
function rhead(o,t){ // centro da cabeça
 for(let s of[-1,1])at(104*s,-104,1,()=>{el(0,0,36,56,RID);el(0,6,19,36,'#d9a7ae')},s*(.42+Math.sin(t*2.2+s)*.05));
 rr(-128,-122,256,220,100,RI);el(0,66,122,84,RIM);
 for(let s of[-1,1])el(56*s,58,13,17,RID,.3*s);
 poly([[-26,-58],[26,-58],[6,-128],[-4,-128]],CHI);
 x.beginPath();x.moveTo(-44,34);x.quadraticCurveTo(-30,-70,16,-112);x.quadraticCurveTo(26,-30,46,34);x.quadraticCurveTo(0,52,-44,34);x.fillStyle=CHI;x.fill();
 x.beginPath();x.moveTo(-40,16);x.quadraticCurveTo(0,34,42,16);x.lineWidth=6;x.strokeStyle='#d8c49c';x.stroke();
 x.lineWidth=7;x.lineCap='round';x.strokeStyle=INK;x.beginPath();SAD?(x.moveTo(-38,116),x.quadraticCurveTo(0,96,38,116)):(x.moveTo(-44,100),x.quadraticCurveTo(0,130,44,100));x.stroke();
 let bl=((t+1)%2.9)<.12?.12:1;
 for(let s of[-1,1]){if(o.shut){x.beginPath();x.arc(84*s,-34,14,.2,Math.PI-.2);x.stroke()}else{el(84*s,-34,14,16*bl,INK);if(bl==1)el(84*s+5,-40,5,5,'#fff')}}
 if(o.flor)at(74,-128,1,()=>{for(let i=0;i<5;i++)el(Math.cos(i*1.257)*24,Math.sin(i*1.257)*24,18,18,'#ee6f57');el(0,0,14,14,AMB)});
}
// de frente, sentada; pés em y=0, uns 620 de altura
function rino(o,t){let br=Math.sin(t*2.3)*5;el(0,4,230,24,'rgba(0,0,0,.22)');
 el(0,-190+br*.4,186,196,RI);el(0,-168+br*.4,120,142,RIB);
 for(let s of[-1,1]){el(128*s,-46,84,54,RID);for(let k=-1;k<2;k++)el(150*s+k*30,-22,14,17,CHI)}
 for(let s of[-1,1]){let up=o.wave&&s>0,w=Math.sin(t*6)*24;
  if(up){limb([150,-300+br,262,-330,262+w,-500],72,RID);for(let k=-1;k<2;k++)el(262+w+k*22,-532,11,14,CHI)}
  else if(!o.hold)limb([148*s,-300+br,220*s,-220,150*s,-140],72,RID)}
 at(0,-430+br,1,()=>rhead(o,t),o.tilt||0);
 if(o.hold){o.item();for(let s of[-1,1])limb([148*s,-300+br,226*s,-220,126*s,-176],72,RID)}
}
// de lado, andando para a direita; pés em y=0
function rlado(o,t){let a=o.walk?t*7:0,b=o.walk?Math.abs(Math.sin(a))*8:Math.sin(t*2)*3;el(0,4,330,24,'rgba(0,0,0,.22)');
 const leg=(px,ph,f)=>{let d=o.walk?Math.sin(a+ph)*34:0;limb([px,-160,px,-90,px+d,-38-Math.max(0,o.walk?Math.cos(a+ph):0)*20],78,f)};
 leg(-130,Math.PI,RID);leg(150,0,RID);
 x.save();x.translate(0,-b);limb([-250,-250,-310,-220,-296+Math.sin(t*5)*14,-140],16,RID);
 el(-20,-230,262,146,RI);el(150,-262,130,122,RI);x.lineWidth=7;x.strokeStyle=RID;for(let q of[-120,80]){x.beginPath();x.moveTo(q,-350);x.quadraticCurveTo(q-34,-230,q+6,-120);x.stroke()}
 at(290,-268,1,()=>{for(let q of[-52,-6])el(q,-104,22,44,q<-20?RID:RI,-.25);x.beginPath();x.moveTo(-100,-70);x.quadraticCurveTo(0,-110,80,-36);x.quadraticCurveTo(170,-10,172,50);x.quadraticCurveTo(160,96,70,90);x.quadraticCurveTo(-60,90,-110,60);x.fillStyle=RI;x.fill();el(116,42,62,52,RIM);
  x.beginPath();x.moveTo(94,-20);x.quadraticCurveTo(150,-60,166,-138);x.quadraticCurveTo(196,-50,158,8);x.fillStyle=CHI;x.fill();x.beginPath();x.moveTo(36,-66);x.quadraticCurveTo(66,-86,72,-126);x.quadraticCurveTo(92,-76,80,-34);x.fill();
  el(148,34,8,11,RID);x.lineWidth=7;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(96,70);x.quadraticCurveTo(126,SAD?60:84,154,SAD?78:66);x.stroke();(t%2.9)<.12?rr(16,-24,24,5,2,INK):(el(28,-22,12,14,INK),el(32,-27,4,4,'#fff'))},Math.sin(t*2)*.03);
 x.restore();leg(-190,0,RI);leg(90,Math.PI,RI)}
// paulistano: camisa, calça ou saia, pele, chapéu, braço erguido
function cid(o,t){let br=Math.sin(t*2+(o.p||0))*4,sk=o.sk||SKIN;el(0,4,110,15,'rgba(0,0,0,.2)');
 rr(-52,-200,44,196,14,o.skirt?sk:o.pants);rr(8,-200,44,196,14,o.skirt?sk:o.pants);rr(-62,-30,58,34,12,INK);rr(4,-30,58,34,12,INK);
 if(o.long){el(0,-528+br,82,90,o.hair);rr(-82,-530+br,164,120,40,o.hair)}
 if(o.skirt)poly([[-78,-270],[78,-270],[118,-96],[-118,-96]],o.skirt);
 rr(-80,-430+br,160,o.skirt?180:240,42,o.shirt);if(o.tie)poly([[-12,-425+br],[12,-425+br],[18,-300+br],[0,-276+br],[-18,-300+br]],o.tie);
 let w=Math.sin(t*6+(o.p||0))*14,m=(s,up)=>{if(up){limb([76*s,-390+br,160*s,-420,146*s+w,-560],42,o.shirt);el(146*s+w,-578,23,23,sk);o.item&&at(146*s+w,-600,1,o.item)}else{limb([76*s,-390+br,126*s,-300,94*s,-214],42,o.shirt);el(94*s,-200,23,23,sk)}};m(-1,o.up==2);m(1,o.up);
 rr(-20,-470+br,40,56,10,sk);el(0,-518+br,62,70,sk);
 x.beginPath();x.moveTo(-64,-512+br);x.quadraticCurveTo(-72,-600+br,0,-602+br);x.quadraticCurveTo(72,-600+br,64,-512+br);x.quadraticCurveTo(30,-566+br,-64,-512+br);x.fillStyle=o.hair;x.fill();
 if(o.hat){rr(-100,-576+br,200,20,10,o.hat);rr(-60,-640+br,120,74,[34,34,0,0],o.hat);rr(-60,-590+br,120,16,0,INK)}
 if(o.oc){x.lineWidth=5;x.strokeStyle=INK;for(let s of[-1,1]){x.beginPath();x.arc(24*s,-508+br,18,0,T);x.stroke()}}
 el(-22,-508+br,7,8,INK);el(22,-508+br,7,8,INK);x.lineWidth=6;x.lineCap='round';x.strokeStyle=INK;x.beginPath();SAD?(x.moveTo(-13,-478+br),x.lineTo(13,-478+br)):x.arc(0,-492+br,16,.4,Math.PI-.4);x.stroke()}
const G=[{pants:'#3a3f4d',shirt:'#e8dcc0',hair:'#241a18',hat:'#6b5a48',sk:'#c98a63',p:0},{skirt:'#8a2417',shirt:'#f2c14e',hair:'#3a2018',long:1,sk:'#8a5638',p:1},{pants:'#5b4a3a',shirt:'#5f8f8a',hair:'#2a2430',sk:'#e0a47c',p:2},{skirt:'#2f4a6b',shirt:'#e58a7a',hair:'#6b3a1f',long:1,sk:'#eab48f',p:3},{pants:'#2f3a4a',shirt:'#c96f4a',hair:'#16110f',sk:'#6f432b',p:4}];
const gt=(i,o={})=>Object.assign({},G[i%5],o);
function cidade(c1,c2,y=1440){for(let i=0;i<9;i++){let h=190+rnd(i+20)*330,a=i*125-20;rr(a,y-h,112,h+30,6,i%2?c1:c2);for(let r=0;r<Math.floor(h/62)-0;r++)for(let k=0;k<3;k++)if(rnd(i*31+r*7+k)>.25)rr(a+17+k*30,y-h+22+r*60,18,28,3,'rgba(255,236,180,.55)')}}
function placa(s,w,c,z=44){rr(-w/2,-70,w,92,14,c||PAPER);x.font=z+'px Anton';x.fillStyle=INK;x.textAlign='center';x.fillText(s,0,-8);x.textAlign='left'}
function arvore(a,y,s=1){at(a,y,s,()=>{rr(-18,-220,36,224,8,'#7a5232');el(0,-300,130,120,'#5d8f5a');el(-80,-240,80,70,'#4d7d4e');el(80,-240,84,72,'#6ea067')})}
function portao(txtz){rr(130,1010,54,500,8,'#a8703f');rr(896,1010,54,500,8,'#a8703f');rr(100,930,880,130,20,VERD);x.font='84px Anton';x.fillStyle=PAPER;x.textAlign='center';x.fillText(txtz,540,1026);x.textAlign='left'}
function cerca(y){for(let i=0;i<13;i++)rr(i*92-20,y-120,22,150,8,'#a8703f');rr(-20,y-95,1120,20,0,'#8b5a31');rr(-20,y-30,1120,20,0,'#8b5a31')}
function cedula(s,nome,mk){rr(-190,-130,380,260,10,'#fffaf0');x.lineWidth=5;x.strokeStyle='#cbbd9d';x.strokeRect(-172,-112,344,224);x.textAlign='center';x.font='34px Anton';x.fillStyle='#8b7f6a';x.fillText('PARA VEREADOR',0,-54);x.font='66px Anton';x.fillStyle=VINHO;x.save();x.beginPath();x.rect(-180,-40,360*mk,130);x.clip();x.fillText(nome,0,42);x.restore();x.textAlign='left';rr(-150,58,300,5,0,'#8b7f6a')}
function urna(){rr(-210,-330,420,330,14,'#a8703f');rr(-230,-360,460,50,12,'#8b5a31');rr(-110,-346,220,16,8,INK);rr(-140,-230,280,110,10,PAPER);x.font='66px Anton';x.fillStyle=INK;x.textAlign='center';x.fillText('VOTOS',0,-150);x.textAlign='left'}
function confete(t){for(let i=0;i<44;i++){let u=(t*.28+rnd(i))%1;at(rnd(i+40)*W+Math.sin(t*2+i)*20,760+u*860,1,()=>rr(-9,-6,18,12,3,[AMB,'#ee6f57','#fff3dc','#5fb0a0'][i%4]),t*3+i)}}
function trem(t){for(let i=0;i<3;i++){let a=-430+i*300;}}
function carreta(t,fn){let b=Math.abs(Math.sin(t*9))*5;el(0,6,470,24,'rgba(0,0,0,.25)');x.save();x.translate(0,-b);fn();rr(-440,-190,640,70,10,'#a8703f');for(let i=0;i<7;i++)rr(-436+i*102,-290,16,110,4,'#8b5a31');rr(-440,-296,630,18,6,'#8b5a31');rr(200,-330,200,230,[60,40,10,10],'#c9543f');rr(262,-298,112,90,12,'#cfe3e0');rr(-440,-130,840,34,0,'#7d2f24');el(388,-160,16,16,'#ffe9a8');x.restore();
 for(let q of[-310,-160,290]){el(q,-62,64,64,INK);el(q,-62,27,27,'#8b8f98');for(let k=0;k<4;k++){let a=t*6+k*1.57;el(q+Math.cos(a)*15,-62+Math.sin(a)*15,5,5,INK)}}}
function jornal(tit,l2,cor){rr(-300,-380,600,760,10,'#fbf3df');x.textAlign='center';x.fillStyle=INK;x.font='78px Anton';x.fillText(tit,0,-272);rr(-264,-240,528,6,0,INK);x.font='50px Anton';x.fillStyle=cor||VINHO;x.fillText(l2,0,-170);x.textAlign='left';rr(-264,-140,528,290,6,CEU);at(0,62,.62,()=>rhead({},1));for(let i=0;i<5;i++){rr(-264,184+i*34,250,12,3,'#cbbd9d');rr(14,184+i*34,i==4?150:250,12,3,'#cbbd9d')}}
function pao(){el(0,0,90,46,'#d99a4e');for(let i=-1;i<2;i++)limb([i*40-10,-26,i*40,-10,i*40+10,14],8,'#b9762f')}
// cédulas caindo, para as aberturas
function chuva(t){for(let i=0;i<12;i++){let u=(t*.42+rnd(i+5))%1;at(70+(i*173)%960+Math.sin(t*2+i)*24,790+u*900,.3+rnd(i)*.16,()=>cedula(0,'CACARECO',1),Math.sin(t*2.4+i)*.4)}}
