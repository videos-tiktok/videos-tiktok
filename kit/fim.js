function etiqueta(){if(!ROTULO)return;rr(68,146,262,62,12,'rgba(20,16,30,.72)');x.font='40px Anton';x.fillStyle=PAPER;x.textBaseline='alphabetic';x.fillText(ROTULO,92,192)}
const ST=[0];S.forEach(s=>ST.push(ST.at(-1)+s[0]));window.DUR=ST.at(-1);window.ST=ST;
window.draw=t=>{let i=0;while(i<S.length-1&&t>=ST[i+1])i++;let u=t-ST[i];x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;
 if(i&&u<.35){S[i-1][1](S[i-1][0]+u);let r=ez(u/.35)*1250;x.save();x.beginPath();x.arc(540,1150,r,0,T);x.clip();S[i][1](u);x.restore()}else S[i][1](u);x.globalAlpha=1;etiqueta()};
window.shot=t=>{draw(t);return c.toDataURL('image/jpeg',.93)};

