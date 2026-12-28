# Wojtek, o urso que virou soldado

Status: versão final em duas partes, `videos/wojtek-parte-1.mp4` e `videos/wojtek-parte-2.mp4`, aprovada em 27/12/2026. O vídeo sem narração e o roteiro abaixo são a primeira versão.

## Versão em duas partes
- Voz: Kokoro (kokoro-onnx, voz `pm_alex`, velocidade 1.06, `pt-br`). Modelo em github.com/thewh1teagle/kokoro-onnx, release `model-files-v1.0`.
- `roteiro.json`: falas por cena. `voz.py` gera a voz e os tempos (`t.json`). `musica.py` usa a música de `build.py`. `mix.sh` junta voz e música.
- `parte-1` e `parte-2`: cenas (`page.html`), `render.js` e áudio final.
- Os scripts usam os caminhos da pasta de trabalho original e precisam de ajuste.
- Histórias longas são divididas em parte 1 e parte 2.

## Montagem
- `page.html`: cenas em canvas, 1080x1920. A duração de cada cena é o primeiro número de cada item de `S`.
- `render.js`: `node render.js s` gera uma imagem por cena; `node render.js` gera `v.mp4` sem som (30 fps). Usa playwright e ffmpeg.
- `musica.m4a`: música original, 36,8 s. Abaixar o volume sob a voz.
- Fontes: Anton e Fira Sans.
- Início das cenas (s): 0 / 3,6 / 8,4 / 13 / 18,2 / 23,2 / 27,8 / 33,2. Fim: 36,8. Ajustar à fala.

## Roteiro da narração (um trecho por cena)
1. Este soldado era um urso. E a história é real.
2. Irã, 1942. Soldados poloneses adotam um filhote de urso órfão.
3. Ele cresce no acampamento e ganha um nome: Vóitek.
4. Mas, para ir com a tropa para a Itália, mascote não podia embarcar. A solução? Alistaram o urso. De verdade!
5. Em Monte Cassino, segundo os soldados, ele carregou caixas de munição no meio da batalha.
6. Foi promovido a cabo e virou o símbolo da companhia.
7. Depois da guerra, viveu no zoológico de Edimburgo até 1963. E os velhos companheiros iam visitá-lo.
8. Você já conhecia o Vóitek?

O relato da munição é discutido, por isso "segundo os soldados".
Fonte: https://en.wikipedia.org/wiki/Wojtek_(bear)

## Legenda sugerida
Um urso alistado no exército de verdade 🐻🪖 Wojtek foi adotado por soldados poloneses em 1942, ganhou nome, patente e virou símbolo da companhia. Você já conhecia essa história? #historiareal #curiosidades #historia #wojtek #segundaguerra

Marcar como conteúdo gerado por IA ao postar.
