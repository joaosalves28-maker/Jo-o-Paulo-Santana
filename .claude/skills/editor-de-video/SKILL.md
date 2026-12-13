---
name: editor-de-video
description: Edita vídeos verticais (Reels, TikTok, Shorts) com o usuário, em português simples, passo a passo e pedindo aprovação a cada etapa. Usa FFmpeg, whisper.cpp e HyperFrames para cortar pausas, transcrever a fala, criar legenda dinâmica, colocar textos atrás da pessoa, visual de cinema, adesivos, zooms e cartão final. Use quando o usuário mandar um vídeo para editar, pedir legenda, cortes, animações ou "deixar o vídeo profissional".
---

# Editor de vídeo

## Regras de conversa (sempre)
- Fale em **português simples**, sem termos técnicos sem explicação.
- **Antes de instalar qualquer coisa**, mostre o que vai instalar e espere o "ok".
- **Nunca rode script de terceiros sem mostrar antes** o que ele faz.
- **Não use `sudo`** nem peça senha de administrador sem explicar antes por quê.
- Avance **uma etapa por vez** e peça aprovação antes da seguinte.
- Antes de cortar, mostre a lista do que vai sair. O arquivo original **nunca** é alterado.
- Antes do vídeo completo, mande uma **prévia curta** (10 a 15 s) para aprovar.
- Você **não consegue ouvir**: diga isso ao entregar e peça para o usuário conferir se a legenda bate com a fala.
- Palavra que o Whisper não entendeu com certeza: marque com ❓ e pergunte. Se ninguém confirmar, **deixe fora da legenda** (legenda errada é pior que faltando) e avise o que ficou de fora.
- Se o usuário recusar um estilo, não use esse estilo, mesmo que exista uma preferência salva.

## 1. Conferir as ferramentas
Rode e mostre as versões:
```bash
ffmpeg -version | head -1; node -v; which whisper-cli; ls ~/.claude/skills | grep -i hyperframes
```
Precisa de: FFmpeg, Node.js 22+, `whisper-cli` com o modelo `ggml-small.bin`, e as skills do HyperFrames.
Se faltar algo, mostre `scripts/instalar.sh` ao usuário, explique cada linha e só rode com o ok dele.
- Os modelos do Whisper vêm de `huggingface.co` e `us.aws.cdn.hf.co`. Se a rede bloquear, peça a liberação desses dois endereços.
- Em sessão na nuvem, avise que tudo some quando a sessão acaba.

## 2. Olhar o vídeo
```bash
ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate:stream_side_data=rotation -of default=nw=1 VIDEO
```
- Conte ao usuário: duração, vertical ou horizontal, resolução, se tem som.
- Tire alguns quadros (`ffmpeg -ss T -i VIDEO -frames:v 1 q.jpg`) e olhe para entender o cenário.
- Pergunte: **ele fala no vídeo? Qual o objetivo** (rotina, aula, venda)?
- Trabalhe numa pasta `trabalho/NOME/` (ela está no `.gitignore`: vídeos pessoais **nunca** vão para o GitHub).

## 3. Transcrever
Use `scripts/transcrever.sh VIDEO PASTA`. Ele gera:
- `audio16k.wav`, `transcricao.srt` (frases) e `palavras.json` (tempo de cada palavra), com o modelo **small**, em português (`-l pt`).
- `pausas.txt`: silêncios maiores que 0,3 s.

Dicas que funcionaram:
- Sempre force `-l pt` (sem isso o modelo pode achar que é outro idioma).
- Com música de fundo, limpe a voz antes: `-af "highpass=f=150,lowpass=f=3800,afftdn=nf=-25,dynaudnorm=f=150:g=15"`.
- Trechos difíceis: transcreva em janelas de 3 s e compare as versões.
- **Evite `--prompt`**: faz o Whisper repetir frases inventadas.
- Mostre o texto em tabela (tempo | frase | certeza) e peça correção.

## 4. Cortar
- Proponha: tirar início/fim sem fala, pausas longas, erros e repetições. Mostre a lista com os tempos.
- Para trechos sem fala longos (preparando algo, por exemplo), ofereça **acelerar 2x/3x com um selo "⏩ 3x"** em vez de cortar.
- Exporte em H.264 comum (abre em qualquer celular):
```bash
ffmpeg -ss INICIO -to FIM -i VIDEO -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart cortado.mp4
```
- Para vários cortes, monte a lista de segmentos e, na legenda, recalcule os tempos das palavras para a nova linha do tempo.

## 5. Montar a edição (HyperFrames)
Leia a skill `hyperframes` antes. CLI: `node ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs <comando>` (`init`, `check`, `snapshot`, `render`, `remove-background`, `media-treatment`).

Gere o HTML com um script Python a partir de `palavras.json` (assim dá para refazer rápido depois de uma correção).

Cardápio de efeitos (ofereça, o usuário escolhe):
| Efeito | Como fizemos |
|---|---|
| **Legenda simples** | branca, contorno preto, 2–3 palavras por vez, fade rápido, na parte de baixo longe do rosto e dos botões do app |
| **Legenda dinâmica** | Montserrat 800 ~60 px, palavras entrando uma a uma com desfoque, palavras-chave em dourado (#e8b04b) e 14% maiores |
| **Texto atrás da pessoa** | `remove-background VIDEO -o recorte.webm --quality best --device cpu` (modelo u2net_human_seg, ~168 MB, peça ok; demora ~15 min para 1 min de vídeo). Camadas: vídeo base → texto gigante (Inter 900) → recorte por cima |
| **Visual de cinema** | `media-treatment --grading` aplicado no vídeo base **e** no recorte: contraste +, pretos profundos, tom levemente frio, vinheta 0,35, granulação 0,12 |
| **Câmera** | alternar enquadramento aberto/fechado (escala 1.0 / 1.13) a cada corte, com avanço lento, para esconder o "pulo" |
| **Título de abertura** | 2 s no início, para prender quem rola o feed |
| **Adesivos/emoji** | aparecem na palavra falada (ex.: 🍊 em "laranja"), com "pop" baixinho. Emoji precisa de `@font-face` com NotoColorEmoji.ttf nos assets |
| **Zoom** | rápido nos momentos fortes |
| **Rótulo de produto** | seta + nome apontando para o produto |
| **Cartão final** | "Siga para mais…" com o @ do usuário |
| **Sons** | whoosh/pop da skill `media-use` em volume baixo; pergunte se quer trilha |

Armadilhas que já deram erro no `check`:
- Elementos com tempo precisam de `class="clip"`, `data-start`, `data-duration`; para cortar/acelerar use `data-media-start` e `data-playback-rate`.
- **Não anime `letterSpacing`** (use `scale`/`x`).
- Não misture `transform` no CSS com animação GSAP no mesmo elemento.
- Tweens no mesmo elemento não podem se sobrepor.
- Texto grande perto da borda: calcule o tamanho pela quantidade de letras (`min(190, 1040/(letras*0.72))`) ou use `data-layout-allow-safe-zone` quando for intencional.
- Palavras coladas na legenda: dê margem lateral em cada palavra.
- Cor de grading: nunca filtro CSS, sempre `media-treatment`.
- Contraste: texto claro sobre fundo claro reprova; troque a cor.

## 6. Conferir e entregar
1. `check` até dar ok.
2. `snapshot --at T1,T2,...` em vários momentos e **olhe as imagens** (legenda legível, sem cobrir rosto, texto atrás da pessoa).
3. Prévia curta → aprovação → `render -o final.mp4` (rode em segundo plano; 1 min de vídeo leva ~8 min).
4. Confira volume: `ffmpeg -i final.mp4 -af volumedetect -f null -`.
5. Entregue com: duração, tamanho, lista do que tem, o que ficou de fora e o que o usuário deve conferir ouvindo. Ofereça versão mais leve se passar de ~100 MB:
```bash
ffmpeg -i final.mp4 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart final-leve.mp4
```

## Arquivos que não dá para usar direto
Projeto do After Effects (`.aep`) não abre aqui: dá só para ler nomes e textos de dentro. Peça um MP4 de exemplo e recrie o estilo no HyperFrames.
