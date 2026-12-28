cd /home/claude/voz/wojtek
ffmpeg -y -loglevel error -i voz.wav -i musica.wav -filter_complex "[0]highpass=f=70,asplit[v][k];[1]volume=0.75[m];[m][k]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=450[d];[v][d]amix=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000[o]" -map "[o]" -ac 2 mix.wav
