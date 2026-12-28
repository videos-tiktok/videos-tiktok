// Funções de desenho (canvas 1080x1920). Ver GUIA.md

let SAD=0,CX=0;const x=document.getElementById('c').getContext('2d',{willReadFrequently:true}),W=1080,H=1920,T=Math.PI*2;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=v=>1-Math.pow(1-cl(v),3),back=v=>{v=cl(v);return 1+2.2*Math.pow(v-1,3)+1.2*Math.pow(v-1,2)};
const rnd=i=>{let s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const INK='#1d1a2b',FUR='#7a4526',FURD='#5b301b',MUZ='#d9a066',AMB='#f6b13d',PAPER='#fff3dc',OLV='#66703f',OLVD='#4a5230',SKIN='#e0a47c';
function el(a,b,r,s,f,rot=0){x.beginPath();x.ellipse(a,b,r,s,rot,0,T);x.fillStyle=f;x.fill()}
function rr(a,b,w,h,r,f){x.beginPath();x.roundRect(a,b,w,h,r);x.fillStyle=f;x.fill()}
function poly(p,f){x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=f;x.fill()}
function sky(a,b){let g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)}
function hill(y,amp,k,f,ph=0){x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=20)x.lineTo(i,y+Math.sin(i*k+ph)*amp+Math.sin(i*k*2.3+ph*2)*amp*.35);x.lineTo(W,H);x.fillStyle=f;x.fill()}
function at(a,b,s,fn,rot=0){x.save();x.translate(a,b);x.rotate(rot);x.scale(s,s);fn();x.restore()}
function limb(p,w,f){x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.lineWidth=w;x.lineCap='round';x.strokeStyle=f;x.stroke()}
// origin = feet centre, about 620 tall
function head(o,t){ // origin head centre
 el(-98,-88,44,44,FUR);el(98,-88,44,44,FUR);el(-98,-86,24,24,MUZ);el(98,-86,24,24,MUZ);
 el(0,0,142,128,FUR);
 el(0,46,76,60,MUZ);el(0,18,32,22,INK);el(-9,11,9,5,'#6b6680');
 x.lineWidth=7;x.strokeStyle=INK;x.lineCap='round';x.beginPath();x.moveTo(0,38);x.lineTo(0,56);x.moveTo(-28,60);x.quadraticCurveTo(-12,78,0,57);x.quadraticCurveTo(12,78,28,60);x.stroke();
 let bl=((t+1)%2.7)<.12?.12:1;
 if(o.shut){for(let s of[-1,1]){x.beginPath();x.arc(58*s,-16,14,.2,Math.PI-.2);x.stroke()}}
 else for(let s of[-1,1]){el(58*s,-18,13,15*bl,INK);if(bl==1)el(58*s+4,-23,4.5,4.5,'#fff')}
 if(o.cap){x.beginPath();x.moveTo(-112,-78);x.quadraticCurveTo(-120,-176,0,-182);x.quadraticCurveTo(120,-176,112,-78);x.quadraticCurveTo(0,-116,-112,-78);x.fillStyle=OLV;x.fill();
  x.beginPath();x.moveTo(-128,-70);x.quadraticCurveTo(0,-122,128,-70);x.lineWidth=20;x.strokeStyle=OLVD;x.stroke()}
}
function bear(o,t){
 let br=Math.sin(t*2.4)*5,sw=o.walk?Math.sin(t*7):0;
 if(!o.nosh)el(0,4,210,24,'rgba(0,0,0,.22)');
 if(o.sit){el(-120,-40,78,50,FURD,-.3);el(120,-40,78,50,FURD,.3);el(-138,-46,38,32,MUZ);el(138,-46,38,32,MUZ)}
 else{limb([-72,-150,-86,-80,-80,-34-Math.max(0,sw)*34],104,FURD);limb([72,-150,86,-80,80,-34-Math.max(0,-sw)*34],104,FURD)}
 el(0,-220+br*.4,168,206,FUR);el(0,-196+br*.4,104,142,'#96592f');
 let sy=-330+br;
 if(o.arms=='salute'){limb([-140,sy,-215,-230,-178,-150],74,FURD);limb([136,sy,280,-420+br,150,-540+br],70,FURD)}
 else if(o.arms=='wave'){limb([-140,sy,-215,-230,-178,-150],74,FURD);let w=Math.sin(t*6)*34;limb([136,sy,270,-380,262+w,-560],70,FURD);el(262+w,-566,24,24,MUZ)}
 else if(o.arms!='hold'){limb([-140,sy,-215,-230,-150,-130],74,FURD);limb([140,sy,215,-230,150,-130],74,FURD)}
 at(0,-478+br,1,()=>head(o,t),o.tilt||0);
 if(o.arms=='salute')el(148,-548+br,40,30,FURD,-.6);
 if(o.arms=='hold'){o.item&&o.item();limb([-140,sy,-235,-240,-128,-196],74,FURD);limb([140,sy,235,-240,128,-196],74,FURD)}
}
function man(o,t){ // ~640 tall
 let br=Math.sin(t*2+o.p)*4;el(0,4,120,16,'rgba(0,0,0,.2)');
 rr(-66,-230,56,226,14,OLVD);rr(10,-230,56,226,14,OLVD);rr(-78,-34,72,38,14,INK);rr(6,-34,72,38,14,INK);
 rr(-96,-460+br,192,260,46,OLV);rr(-96,-282+br,192,28,0,INK);rr(-16,-284+br,32,32,4,AMB);
 if(o.up){limb([-92,-420+br,-150,-330,-100,-250],50,OLV);limb([92,-420+br,190,-450,170+Math.sin(t*6)*16,-590],50,OLV);el(170+Math.sin(t*6)*16,-606,28,28,SKIN)}
 else{limb([-92,-420+br,-140,-320,-104,-226],50,OLV);limb([92,-420+br,140,-320,104,-226],50,OLV);el(-104,-210,26,26,SKIN);el(104,-210,26,26,SKIN)}
 rr(-24,-500+br,48,60,10,'#c98a63');el(0,-552+br,66,74,o.old?'#d9a07b':SKIN);
 el(-24,-546+br,7,8,INK);el(24,-546+br,7,8,INK);x.lineWidth=6;x.strokeStyle=INK;x.beginPath();SAD?(x.moveTo(-14,-514+br),x.lineTo(14,-514+br)):x.arc(0,-528+br,18,.4,Math.PI-.4);x.stroke();
 if(o.old){x.beginPath();x.arc(0,-566+br,70,Math.PI,T);x.lineWidth=16;x.strokeStyle='#e9e4dc';x.stroke();rr(-26,-524+br,52,12,6,'#e9e4dc')}
 else{poly([[-74,-582+br],[-52,-644+br],[66,-650+br],[76,-588+br]],OLVD)}
}
function txt(lines,t,o={}){ // staggered lines, top zone
 let y=(o.y||300)+65;lines.forEach((l,i)=>{let[s,z,col,box]=l;if(box=='s')y+=26;let u=(t-.03-i*.13)/.24,k=ez(u);y+=z*(i?1.17:0);x.save();x.setTransform(1,0,0,1,CX,0);x.globalAlpha=k;x.translate(90,y+(1-k)*40);{let e=.8+.2*back(u);x.scale(e,e)}
  x.font=(box=='s'?'700 ':'')+z+'px '+(box=='s'?'"Fira Sans"':'Anton');x.textBaseline='alphabetic';
  let w=x.measureText(s).width;if(w>860)throw 'largo: '+s+' '+w;
  if(box=='b'){rr(-22,-z*.98,w+44,z*1.2,10,AMB)}
  x.fillStyle=col||PAPER;x.fillText(s,0,0);x.restore();if(box=='b')y+=14})}
function stars(t,n=60){for(let i=0;i<n;i++)el(rnd(i)*W,rnd(i+99)*1150,1.5+rnd(i+7)*3,1.5+rnd(i+7)*3,`rgba(255,240,205,${.35+.35*Math.sin(t*2+i)})`)}
function crate(){rr(-150,-330,300,200,8,'#b98645');for(let i=0;i<4;i++){x.fillStyle='#8f6230';x.fillRect(-150,-332+i*50,300,6)}rr(-150,-330,26,200,4,'#8f6230');rr(124,-330,26,200,4,'#8f6230')}

const BZ={a:'#b98645'};
// pessoa genérica: camisa, calça, cabelo, pele, saia
function pes(o,t){let br=Math.sin(t*2+(o.p||0))*4;el(0,4,110,15,'rgba(0,0,0,.2)');
 rr(-52,-200,44,196,14,o.pants);rr(8,-200,44,196,14,o.pants);rr(-62,-30,58,34,12,INK);rr(4,-30,58,34,12,INK);
 if(o.long){el(0,-528+br,84,92,o.hair);rr(-84,-530+br,168,150,40,o.hair)}
 if(o.skirt)poly([[-78,-270],[78,-270],[112,-96],[-112,-96]],o.skirt);
 rr(-80,-430+br,160,o.skirt?180:240,42,o.shirt);
 if(o.hold){o.item&&o.item();limb([-76,-390+br,-150,-290,-52,-246],42,o.shirt);limb([76,-390+br,150,-290,52,-246],42,o.shirt);el(-46,-244,23,23,SKIN);el(46,-244,23,23,SKIN)}
 else{limb([-76,-390+br,-126,-300,-94,-214],42,o.shirt);limb([76,-390+br,126,-300,94,-214],42,o.shirt);el(-94,-200,23,23,SKIN);el(94,-200,23,23,SKIN)}
 rr(-20,-470+br,40,56,10,'#c98a63');el(0,-518+br,62,70,SKIN);
 x.beginPath();x.moveTo(-64,-512+br);x.quadraticCurveTo(-72,-600+br,0,-602+br);x.quadraticCurveTo(72,-600+br,64,-512+br);x.quadraticCurveTo(30,-566+br,-64,-512+br);x.fillStyle=o.hair;x.fill();
 el(-22,-508+br,7,8,INK);el(22,-508+br,7,8,INK);x.lineWidth=6;x.lineCap='round';x.strokeStyle=INK;x.beginPath();SAD?(x.moveTo(-13,-478+br),x.lineTo(13,-478+br)):x.arc(0,-492+br,16,.4,Math.PI-.4);x.stroke()}
const IRENA={pants:'#c98a63',shirt:'#b5473c',skirt:'#2f4a6b',hair:'#5a2f1c',long:1},MENINO={pants:'#6b5a48',shirt:'#e8dcc0',hair:'#241a18'};
function truck(t,n){let b=Math.abs(Math.sin(t*9))*6;el(0,6,400,24,'rgba(0,0,0,.25)');x.save();x.translate(0,-b);
 rr(-370,-190,740,90,12,OLVD);rr(170,-330,190,220,[60,30,10,10],OLV);rr(236,-296,104,84,12,'#cfe3e0');
 x.beginPath();x.moveTo(-370,-180);x.lineTo(-370,-400);x.quadraticCurveTo(-110,-470,150,-400);x.lineTo(150,-180);x.closePath();x.fillStyle='#8a8f5a';x.fill();
 x.save();x.beginPath();x.roundRect(-320,-370,420,190,14);x.clip();x.fillStyle='#2c2f1c';x.fillRect(-330,-380,440,210);n&&n();x.restore();
 rr(-370,-190,530,30,0,OLV);el(345,-160,16,16,'#ffe9a8');x.restore();
 for(let q of[-250,-90,265]){el(q,-62,66,66,INK);el(q,-62,28,28,'#8b8f98');for(let k=0;k<4;k++){let a=t*6+k*1.57;el(q+Math.cos(a)*16,-62+Math.sin(a)*16,5,5,INK)}}}
function montes(c1,c2,s=0){poly([[-50,1330],[200,960],[380,1180],[610,900],[830,1200],[980,1040],[1160,1330]].map(p=>[p[0]+s,p[1]]),c1);x.fillStyle=c1;x.fillRect(0,1320,W,60);hill(1290,26,.005,c2,1+t0(s))}
const t0=s=>s*.004;
function navio(t){for(let i=0;i<3;i++)el((i*430+t*22)%1300-100,860+i*70,130,26,'rgba(255,255,255,.35)');
 at(540+Math.sin(t)*8,1500+Math.sin(t*1.7)*10,1,()=>{poly([[-460,-130],[470,-130],[390,90],[-390,90]],'#3b4654');poly([[-460,-130],[470,-130],[462,-104],[-452,-104]],'#fff3dc');rr(-250,-260,330,132,8,'#e7ddc8');rr(-60,-390,90,134,6,'#a8321f');for(let i=0;i<4;i++)el(-205+i*78,-195,20,20,'#3b4654')},Math.sin(t*1.7)*.02);
 hill(1530,14,.012,'#0d4553',t*2);hill(1590,14,.01,'#0a3541',-t*2)}
function proibido(t,cy=1130){let k=back(t/.5);if(t<=0)return;at(540,cy,k,()=>{el(0,0,270,270,PAPER);at(0,30,1.15,()=>head({},t));x.beginPath();x.arc(0,0,262,0,T);x.lineWidth=44;x.strokeStyle='#c22f24';x.stroke();x.beginPath();x.moveTo(-185,-185);x.lineTo(185,185);x.stroke()})}
function raios(c1,c2,t,cor){sky(c1,c2);x.save();x.translate(540,1150);x.rotate(t*.06);for(let i=0;i<14;i++){x.rotate(T/14);poly([[0,0],[-150,-1500],[150,-1500]],cor)}x.restore()}
function projetil(){at(0,-250,1,()=>{rr(-170,-40,270,80,10,'#d9a23b');x.beginPath();x.moveTo(100,-40);x.quadraticCurveTo(190,-34,214,0);x.quadraticCurveTo(190,34,100,40);x.fillStyle='#8b8f98';x.fill()},-.25)}
function balao(a,b,w,h,tx,ty,fn){rr(a,b,w,h,40,PAPER);poly([[tx-30,b+h-4],[tx+30,b+h-4],[tx+ty,b+h+60]],PAPER);fn()}
function guerra(t){SAD=1;let fl=Math.max(0,Math.sin(t*5.3))**12*.5+Math.max(0,Math.sin(t*3.1+1))**14*.5;sky('#2a1c2b','#a14430');x.fillStyle=`rgba(255,190,110,${fl*.45})`;x.fillRect(0,0,W,H);
 poly([[120,1420],[430,960],[560,900],[760,900],[900,1010],[1200,1420]],'#3b2430');poly([[545,905],[545,830],[590,830],[600,790],[640,800],[650,846],[690,840],[700,810],[745,822],[750,905]],'#54323a');
 for(let i=0;i<6;i++){let q=(t*.12+rnd(i))%1;el(100+rnd(i+3)*900+q*90,1330-q*430,70+q*110,50+q*80,`rgba(40,28,40,${.4*(1-q)})`)}hill(1400,22,.007,'#2c1a24',t*.5);hill(1540,12,.01,'#1c1119',2)}
function castelo(){poly([[620,1240],[640,1110],[700,1100],[705,1060],[760,1060],[765,1090],[860,1080],[870,1050],[920,1050],[930,1240]],'#58606e')}
function caixa(){rr(-90,-300,180,120,8,'#b98645');for(let i=0;i<3;i++){x.fillStyle='#8f6230';x.fillRect(-90,-302+i*42,180,6)}}
function fogueira(t){x.save();limb([-90,0,0,-10,90,16],30,'#6b3f22');limb([-90,16,0,-6,90,0],30,'#54301a');for(let i=0;i<3;i++){let h=[90,130,100][i]*(1+.18*Math.sin(t*13+i*2)),a=(i-1)*42;x.beginPath();x.moveTo(a-34,0);x.quadraticCurveTo(a-30,-h*.6,a+Math.sin(t*9+i)*12,-h);x.quadraticCurveTo(a+34,-h*.5,a+34,0);x.fillStyle=['#f0782a','#ffb53c','#f0782a'][i];x.fill()}x.restore()}
function noite(t){sky('#141a3a','#3c3a6b');stars(t);el(850,860,70,70,'#ffeec2');hill(1330,30,.005,'#262447',2);poly([[40,1420],[200,1130],[360,1420]],'#59603c');poly([[170,1420],[200,1130],[235,1420]],INK);hill(1420,14,.006,'#1b1932');let f=1+.06*Math.sin(t*17),g=x.createRadialGradient(540,1540,30,540,1540,620*f);g.addColorStop(0,'rgba(255,165,60,.6)');g.addColorStop(1,'rgba(255,165,60,0)');x.fillStyle=g;x.fillRect(0,800,W,1120)}
