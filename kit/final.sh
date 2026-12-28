#!/bin/bash
# Uso: bash kit/final.sh projetos/NOME PARTE videos/NOME-parte-N.mp4
set -e
O=$1/parte-$2; export NODE_PATH=$(npm root -g); K=$(dirname "$0")
node $K/render.js $O
ffmpeg -y -loglevel error -i $O/voz.wav -i $O/musica.wav -filter_complex "[0]highpass=f=70,asplit[v][k];[1]volume=0.75[m];[m][k]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=450[d];[v][d]amix=2:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=9,aresample=48000[o]" -map "[o]" -ac 2 $O/mix.wav
ffmpeg -y -loglevel error -i $O/v.mp4 -i $O/mix.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart $3
ffprobe -v error -show_entries stream=codec_type,width,height,duration:format=size -of csv $3
