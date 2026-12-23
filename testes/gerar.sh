#!/bin/bash
# Uso: testes/gerar.sh <item> [dados.json]   (dados.json: {"nome": "...", "faz": "..."})
# Roda o prompt numa pasta vazia, fora do projeto, e copia o resultado para resultados/.
set -euo pipefail
raiz="$(cd "$(dirname "$0")/.." && pwd)"
item="${1:?informe o item}"
prompt="$raiz/prompts/$item/prompt.md"
[ -f "$prompt" ] || { echo "Não achei $prompt" >&2; exit 1; }
dados="${2:+$(cd "$(dirname "$2")" && pwd)/$(basename "$2")}"
vazia="$(mktemp -d)"; pronto="$(mktemp)"; trap 'rm -rf "$vazia" "$pronto"' EXIT
node "$raiz/prompts/preparar.mjs" "$item" ${dados:+"$dados"} > "$pronto"
cd "$vazia"
claude -p --safe-mode --no-session-persistence --permission-mode acceptEdits --tools "Read,Write,Edit" < "$pronto" >&2
[ -f index.html ] || { echo "A IA não criou index.html" >&2; exit 1; }
destino="$raiz/resultados/$item/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$destino"; cp -R . "$destino/"; cp "$pronto" "$destino/prompt-usado.md"
echo "$destino"
