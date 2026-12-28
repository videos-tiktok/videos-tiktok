const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+__dirname+'/page.html');
await p.evaluate(()=>Promise.all([document.fonts.load('50px Anton'),document.fonts.load('700 50px "Fira Sans"')]));
const g=async t=>Buffer.from((await p.evaluate(t=>shot(t),t)).split(',')[1],'base64'),D=await p.evaluate(()=>DUR);console.log(D,await p.evaluate(()=>ST));
if(process.argv[2]=='s'){const S=await p.evaluate(()=>ST);for(let i=0;i<8;i++)fs.writeFileSync(`s${i}.jpg`,await g(S[i+1]-.8))}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-c:v','libx264','-crf','19','-preset','veryfast','v.tmp.mp4'],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<Math.round(D*30);i++)if(!f.stdin.write(await g(i/30)))await new Promise(r=>f.stdin.once('drain',r));f.stdin.end();await new Promise(r=>f.on('close',c=>{if(!c)fs.renameSync('v.tmp.mp4','v.mp4');r()}))}
await b.close()})()
