#!/usr/bin/env bash
# Instala o whisper.cpp (comando whisper-cli) e o modelo "small" na pasta do usuário.
# Não usa sudo. Mostre este arquivo ao usuário e espere o ok antes de rodar.
set -euo pipefail
DIR="$HOME/tools/whisper.cpp"
if [ ! -d "$DIR" ]; then
  mkdir -p "$HOME/tools"
  git clone --depth 1 https://github.com/ggml-org/whisper.cpp "$DIR"   # código oficial
fi
cd "$DIR"
if [ ! -x build/bin/whisper-cli ]; then
  cmake -B build -DCMAKE_BUILD_TYPE=Release
  cmake --build build -j --config Release
fi
mkdir -p "$HOME/.local/bin"
ln -sf "$DIR/build/bin/whisper-cli" "$HOME/.local/bin/whisper-cli"
# Modelo: script oficial do projeto (baixa de huggingface.co)
[ -f models/ggml-small.bin ] || sh ./models/download-ggml-model.sh small
# Skills do HyperFrames (pacote oficial do npm)
npx --yes hyperframes skills update
echo "Pronto: $("$DIR/build/bin/whisper-cli" --version 2>&1 | head -1 || true)"
