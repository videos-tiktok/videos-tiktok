# Histórias reais no TikTok júpiter 35: guia de produção

## Regras
- História real, conferida em pelo menos duas fontes. O que for duvidoso é dito como duvidoso no vídeo ("segundo os soldados", "há quem duvide").
- Desenho simples e original. Nada de personagens, logos ou músicas de outros. Nenhuma pessoa viva como tema. Sem sangue nem morte mostrada.
- Narração sempre: Kokoro `pm_alex`, já configurada em `kit/voz.py`.
- Cada vídeo tem de 60 a 75 segundos. História longa vira parte 1, 2 e, se precisar, 3 ou mais, com etiqueta na tela e "PARTE N |" no começo da legenda. Cada parte termina com gancho para a próxima.
- **Só postar depois que o usuário assistir e der o ok, naquela conversa.** Postar com o selo de IA.

## Prender a atenção (pedido do usuário em 28/12/2026)
- **Primeira frase:** o fato mais surpreendente da história, em até 2,2 segundos, sem data, nome difícil nem apresentação. Só o que é verdade: nada de exagero para chamar clique.
- **Primeiro quadro:** é a capa. Personagem de olho aberto e em ação, texto grande já na tela (use `t+.6` no `txt`) e algo se mexendo que mostre o assunto (ex.: `chuva` de cédulas em `projetos/cacareco/extra.js`).
- **Toda parte começa com gancho próprio**, inclusive a 2 e a 3. Nunca abrir com "Parte dois": a etiqueta na tela já diz.
- **Contexto depois:** data, lugar e nomes só a partir da segunda cena, um por vez.
- **Uma pergunta em aberto** até perto do fim, e uma virada ("só que", "mas") a cada 2 ou 3 cenas. Corte toda frase que não faz a história andar.
- **Cena curta:** de 3 a 6 segundos, com desenho ou ação diferente em cada frase.
- **Final:** parte que continua termina na dúvida e diz que a resposta está na próxima. A última termina com pergunta fácil de responder nos comentários ("Você votaria nela?"), sem despedida.
- Mire em 62 a 68 segundos por parte.
- O kit já faz sozinho: câmera que aproxima e salta a cada frase, três transições rápidas, texto com salto, efeitos sonoros e voz um pouco mais rápida, com menos pausa. Por causa da câmera, deixe uns 60 px de folga nas laterais dos desenhos.
- Confira na transcrição se a voz não engoliu a primeira frase.

## Os 3 primeiros segundos (ajuste de 29/12/2026, pelos números)
Nos vídeos do Togo, só 33% a 50% ainda assistiam aos 3 segundos e quase ninguém passava de 10. A amostra era pequena (menos de 30 visualizações por parte). A abertura era o mesmo cachorro sentado, com o mesmo texto, por 2,3 a 3,5 segundos. Por isso, em **todas** as partes:
- **Primeira frase com até 2,2 segundos** (umas 6 palavras). O `voz.py` avisa se passar: encurte antes de desenhar.
- **Abra no meio da ação**, na cena mais forte daquela parte: o gelo quebrando, o vulcão saindo do chão. Nada de personagem parado, sentado ou acenando para a câmera.
- **A imagem muda de verdade antes de 1,5 segundo** (outro desenho, outro plano ou algo que acontece) e muda de novo antes de 3. Use `t` dentro da cena, sem esperar a segunda frase. O salto de câmera do kit ajuda, mas não substitui isso.
- **Texto da abertura:** no máximo 2 linhas e 6 palavras.
- **Cada parte abre com desenho e texto diferentes** das outras.
- **Partes 2 e 3 precisam fazer sentido sozinhas.** O TikTok mostra cada parte a quem não viu a anterior: diga em uma frase curta quem é e o que está em jogo, até a segunda cena.
- Só o que é verdade: a cena mais forte não pode exagerar o fato.
- Confira com `abertura` (passo 6). Se quadros seguidos parecem iguais, refaça a cena 1.

## Passo a passo
1. `bash kit/setup.sh` (baixa a voz do GitHub, uns 700 MB). Rodar os outros comandos na raiz do repositório.
2. Criar `projetos/NOME/roteiro.json`: `{"1": [["frase 1","frase 2"], ...], "2": [...]}`. Cada item é uma cena com 1 a 3 frases curtas; 10 a 13 cenas por parte, uns 950 a 1000 caracteres. Escrever nomes estrangeiros como se fala em português (Vóitek). A última cena de uma parte que continua diz "A resposta está na parte dois."
3. `python3 kit/voz.py projetos/NOME` mostra a duração e o que o reconhecimento de fala entendeu. Se uma frase sair trocada, reescrever a frase, não insistir.
4. Criar `projetos/NOME/cenas-1.js`, `cenas-2.js`...: uma lista `[(t,q)=>{...}, ...]`, uma função por cena. `t` é o tempo na cena e `q[i]` é quando a frase i começa. Modelo completo: `projetos/wojtek/cenas-1.js`. Desenhos novos (personagens, cenários) vão em `projetos/NOME/extra.js`.
5. `python3 kit/monta.py projetos/NOME 1 TOTAL_DE_PARTES`
6. `NODE_PATH=$(npm root -g) node kit/render.js projetos/NOME/parte-1 folha` e olhar `folha.jpg`: texto cortado, sobreposto ou desenho errado se corrige antes do vídeo. Depois rode o mesmo comando com `abertura` no lugar de `folha` e olhe `abertura.jpg`: são os 4 primeiros segundos, um quadro a cada 0,25 s.
7. `python3 kit/musica.py projetos/NOME/parte-1` (opções: `--tom`, `--batida`, `--tensao INICIO FIM`)
8. `bash kit/final.sh projetos/NOME 1 videos/NOME-parte-1.mp4`

## Desenho
- Tela 1080x1920. Chão perto de y=1500 a 1600, personagens com os pés ali. Texto no alto, até y=750. Nada importante abaixo de 1650 nem à direita de x=950 entre y=800 e 1500 (botões do TikTok).
- `txt([[texto, tamanho, cor, tipo], ...], t - q[1] + .1, {y})`: linhas com até 860 px de largura (acima disso dá erro "largo"). Tipo `'b'` é etiqueta amarela, `'s'` é letra pequena.
- `at(x,y,escala,()=>desenho,giro)`, `el` elipse, `rr` retângulo redondo, `poly`, `limb` braço ou traço, `sky`, `hill`, `raios`, `stars`, `noite`, `navio`, `montes`, `truck`, `fogueira`, `proibido`.
- `bear(o,t)`, `man(o,t)` soldado, `pes({pants,shirt,hair,skirt,long},t)` pessoa comum. `SAD=1` no começo da cena deixa as pessoas sérias.
- Cada história precisa de personagem próprio em `extra.js`, no mesmo estilo de formas simples. Não transformar o urso em outro bicho só trocando a cor.

## Hashtags da legenda
O usuário pediu (27/12/2026) hashtags virais em todos os vídeos, para alcançar mais gente. Use exatamente 5, no fim da legenda:
- 2 de alcance: #fyp #viral (troque uma delas por uma tendência atual do Brasil só se tiver relação real com a história)
- 2 do canal: #historiareal #curiosidades
- 1 do assunto do vídeo

Assunto na primeira semana: Cacareco #cacareco, Togo #cachorro, Estrasburgo #misterio, emus #australia, Endurance #sobrevivencia, Paricutín #vulcao, Hachikō #hachiko.
Acompanhe os números: se as de alcance não ajudarem, sugira a troca ao usuário.
