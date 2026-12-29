function etiqueta(){if(!ROTULO)return;rr(68,146,262,62,12,'rgba(20,16,30,.72)');x.font='40px Anton';x.fillStyle=PAPER;x.textBaseline='alphabetic';x.fillText(ROTULO,92,192)}
const ST=[0];S.forEach(s=>ST.push(ST.at(-1)+s[0]));window.DUR=ST.at(-1);window.ST=ST;
// câmera: aproxima devagar, dá um salto a cada frase e abre o vídeo com impacto; nos 3 primeiros segundos também salta a cada 0,8 s
function cam(i,u){let z=1+.045*cl(u/S[i][0]);TQ[i].forEach((q,j)=>{if(j)z+=(j%2?.045:-.03)*ez((u-q+.05)/.22)});if(!i){z+=.16*(1-ez(u/.5));[.8,1.6,2.4].forEach((c,j)=>{z+=(j%2?-.07:.07)*ez((u-c)/.16)});z-=.07*ez((u-3.2)/.3)}x.translate(540,1330);x.scale(z,z);x.translate(-540,-1330)}
const cena=(i,u,dx=0)=>{x.save();CX=dx;x.translate(dx,0);cam(i,u);S[i][1](u);x.restore();CX=0};
window.draw=t=>{let i=0;while(i<S.length-1&&t>=ST[i+1])i++;let u=t-ST[i];x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
 if(i&&u<.28){let k=ez(u/.28),a=S[i-1][0]+u;
  if(i%3==1){cena(i-1,a);x.save();x.beginPath();x.arc(540,1150,k*1300,0,T);x.clip();cena(i,u);x.restore()}
  else{let d=i%3==2?1:-1;for(let[n,v,o]of[[i-1,a,-d*W*k],[i,u,d*W*(1-k)]]){x.save();x.beginPath();x.rect(o,0,W,H);x.clip();cena(n,v,o);x.restore()}}}
 else cena(i,u);x.globalAlpha=1;etiqueta()};
window.shot=t=>{draw(t);return c.toDataURL('image/jpeg',.93)};

