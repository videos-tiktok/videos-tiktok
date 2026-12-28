# Uso: python3 kit/monta.py projetos/NOME PARTE TOTAL   -> parte-N/page.html (usa cenas-N.js e parte-N/t.json)
import sys,json,os
K=os.path.dirname(os.path.abspath(__file__));P,n,T=sys.argv[1],sys.argv[2],int(sys.argv[3]);r=lambda f:open(f).read()
o=f'{P}/parte-{n}';t=json.loads(r(o+'/t.json'));rot=f'PARTE {n} DE {T}' if T>1 else ''
extra=r(P+'/extra.js') if os.path.exists(P+'/extra.js') else ''
h='<!doctype html><meta charset=utf-8><style>body{margin:0;font-family:Anton}i{font-family:"Fira Sans";font-weight:700}</style><canvas id=c width=1080 height=1920></canvas><span>x</span><i>x</i>\n<script>\n'
h+=r(K+'/base.js')+'\n'+extra+f"\nconst ROTULO={json.dumps(rot)},TD={json.dumps(t['D'])},TQ={json.dumps(t['Q'])};const S=("+r(f'{P}/cenas-{n}.js')+").map((f,i)=>[TD[i],t=>{SAD=0;f(t,TQ[i])}]);\nif(S.length!=TD.length)throw 'numero de cenas diferente do roteiro';\n"+r(K+'/fim.js')+'</script>'
open(o+'/page.html','w').write(h)
