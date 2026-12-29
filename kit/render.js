// Uso: NODE_PATH=$(npm root -g) node kit/render.js projetos/NOME/parte-N [folha|abertura]
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn,execSync}=require('child_process');
(async()=>{const o=path.resolve(process.argv[2]),b=await chromium.launch(),p=await b.newPage();let err=0;p.on('pageerror',e=>{err=1;console.log('ERRO',String(e))});await p.goto('file://'+o+'/page.html');
await p.evaluate(()=>Promise.all([document.fonts.load('50px Anton'),document.fonts.load('700 50px "Fira Sans"')]));
const g=async t=>Buffer.from((await p.evaluate(t=>shot(t),t)).split(',')[1],'base64');
if(['folha','abertura'].includes(process.argv[3])){const m=process.argv[3],L=m=='abertura'?[...Array(16)].map((_,i)=>i*.25):await p.evaluate(()=>TQ.flatMap((q,i)=>q.map((c,j)=>ST[i]+(j+1<q.length?q[j+1]-.15:TD[i]-.1))));fs.rmSync(o+'/f',{recursive:true,force:true});fs.mkdirSync(o+'/f');let i=0;for(const t of L)fs.writeFileSync(`${o}/f/${String(i++).padStart(2,'0')}.jpg`,await g(t));execSync(`montage ${o}/f/*.jpg -resize 270x -tile 8x -geometry +4+4 ${o}/${m}.jpg`);console.log(`${o}/${m}.jpg`)}
else{const D=await p.evaluate(()=>DUR);const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-c:v','libx264','-crf','19','-preset','veryfast',o+'/v.mp4'],{stdio:['pipe','inherit','inherit']});const fim=new Promise(r=>f.on('close',r));
for(let i=0;i<Math.round(D*30);i++)if(!f.stdin.write(await g(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();if(await fim)err=1}
await b.close();process.exit(err)})()
