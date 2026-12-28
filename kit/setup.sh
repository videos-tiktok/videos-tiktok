#!/bin/bash
# Prepara a voz. Uso: bash kit/setup.sh   (guarda os modelos em ~/modelos-voz)
set -e
M=~/modelos-voz; mkdir -p $M; cd $M
pip install --break-system-packages -q kokoro-onnx sherpa-onnx soundfile scipy 2>&1 | grep -i error || true
G=https://github.com
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s $f ] || { curl -fSL -sS -o $f.tmp $G/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f && mv $f.tmp $f; }; done
[ -d sherpa-onnx-whisper-small ] || { curl -fSL -sS -o w.tar.bz2 $G/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 && tar xjf w.tar.bz2 && rm w.tar.bz2; }
ls $M
