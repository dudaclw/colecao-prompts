#!/bin/bash
# Falha se o código da imagem de um item pago aparecer no prompt publicado.
# Uso: testes/vazamento.sh   (depois de compilar o site)
cd "$(dirname "$0")/.."; ruim=0
for p in prompts/*/prompt.md; do
  item=$(basename "$(dirname "$p")")
  [ -d "site/out/$item" ] || continue
  grep -q "pronto: '$item'.*gratis: true\|gratis: true.*pronto: '$item'" site/components/dados.ts && continue
  if grep -rqF "Qualidade obrigatória" "site/out/$item" || grep -rqF "Como ligar o código" "site/out/$item" || grep -rqF "# Versão parada" "site/out/$item"; then echo "VAZOU: $item"; ruim=1; fi
done
[ $ruim = 0 ] && echo "nenhum prompt pago exposto"; exit $ruim
