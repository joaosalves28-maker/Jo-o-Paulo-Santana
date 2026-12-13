#!/usr/bin/env bash
# Uso: transcrever.sh VIDEO PASTA_DE_SAIDA
# Gera audio16k.wav, transcricao.srt, palavras.json e pausas.txt
set -euo pipefail
VIDEO="$1"; OUT="$2"; mkdir -p "$OUT"
MODELO="${MODELO:-$HOME/tools/whisper.cpp/models/ggml-small.bin}"
ffmpeg -v error -y -i "$VIDEO" -vn -ac 1 -ar 16000 "$OUT/audio16k.wav"
whisper-cli -m "$MODELO" -f "$OUT/audio16k.wav" -l pt -t 8 -osrt -of "$OUT/transcricao" >/dev/null 2>&1
whisper-cli -m "$MODELO" -f "$OUT/audio16k.wav" -l pt -t 8 -ml 1 -sow -ojf -of "$OUT/palavras" >/dev/null 2>&1
ffmpeg -i "$OUT/audio16k.wav" -af silencedetect=n=-35dB:d=0.3 -f null - 2>&1 \
  | grep -oE 'silence_(start|end): [0-9.]+' > "$OUT/pausas.txt" || true
echo "Feito: $OUT"
