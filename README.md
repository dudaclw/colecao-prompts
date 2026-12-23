# Coleção de prompts

Loja de prompts de web design, vendidos como coleção com pagamento único. A pessoa copia um prompt, cola no Claude Code e recebe um site pronto, com cara de estúdio.

O nome na tela, **Acervo Prompts**, é provisório. Ele fica em um lugar só: `MARCA`, em `site/components/dados.ts`.

## Em que pé está

| Parte | Situação |
|---|---|
| Página inicial da loja | Pronta, no computador e no celular |
| Item Totalidade (festival e eclipse) | Pronto: prompt, site gerado e página com botão de copiar |
| Outros 11 sites, 4 componentes, 4 aberturas e 5 texturas | Só a miniatura. Os prompts ainda não foram escritos |
| Pagamento e login | Não existem. "Quero a coleção" só mostra um aviso |
| Publicação | O site ainda não está no ar |

## Como rodar

Precisa de Node (testado na versão 22) e Python 3.

```bash
cd site
npm install
npm run build
npm start
```

Abra http://localhost:4800. Depois de cada mudança, rode `npm run build` de novo e recarregue a página.

`npm run dev` deu erro 500 ao ser aberto pelo painel do Claude, por um motivo ainda não descoberto. Por isso o caminho acima usa a versão compilada.

## Pastas

```
site/                      a loja
  app/page.tsx             página inicial
  app/[item]/page.tsx      página de cada item pronto
  app/globals.css          todo o visual
  components/dados.ts      nome da marca, sites, aberturas e texturas
  components/itens.ts      resumo e dicas de troca de cada item pronto
  components/Fluido.tsx    textura animada do topo, que reage ao mouse
  components/cenas.ts      texturas paradas das miniaturas
  components/Cena.tsx      desenha uma textura parada na tela
  public/demos/            sites gerados e suas imagens de capa
prompts/                   os prompts, que são o produto
testes/                    gerar um site a partir de um prompt e conferir
docs/identidade-visual.md  medidas, letras, formas e cores
docs/proximas-ideias.md    próximos passos, com instruções para fazer
docs/projeto-primeira-versao.md   projeto original, em parte superado
```

Ficaram como histórico: `proposta/` (primeira versão do site, com cortina, descartada), `rascunhos/` e o prompt do ateliê de crochê, que está parado.

## Tecnologia

- Next.js, React e TypeScript, exportados como páginas estáticas em `site/out`. Servem em qualquer hospedagem de arquivos.
- As texturas são shaders WebGL próprios, sem biblioteca e sem banco de imagens.
- Letras: Satoshi (Fontshare), Geist Mono e, nas miniaturas, Anton, Bodoni Moda e Unbounded.

## Visual

A referência de identidade é a página Build da Profitize: fundo quase preto, título fino, pílulas, contornos sutis e cor vinda dos trabalhos. Nome, textos, imagens e código são próprios.

Para se afastar da referência, a cor da marca passou de roxo e rosa para verde-petróleo, sálvia e areia. A textura do topo:

- se move sozinha, devagar;
- é empurrada pelo mouse, e gira e clareia em volta dele;
- pausa fora da tela ou com a aba oculta;
- fica parada para quem pede menos movimento no sistema.

A cor do topo está em `<Fluido pal={[...]}>`, na página inicial. As demais ficam nas variáveis do começo de `globals.css`.

O que já foi descartado: ilustração chapada, blocos de cor berrante e letra condensada gigante.

## Como criar um item novo

1. Escreva o prompt em `prompts/<item>/prompt.md`. O do Totalidade serve de modelo: ideia, marca, cores e letras, seções, código da imagem e lista de qualidade.
2. Gere o site numa pasta vazia, como um comprador faria. O resultado vai para `resultados/`, que não entra no Git:
   ```bash
   bash testes/gerar.sh <item>
   ```
3. Confira o arquivo gerado, informando o título principal esperado:
   ```bash
   TITULO="Totalidade" ALVO=site/public/demos/totalidade.html node --test testes/conferir.test.mjs
   ```
4. Abra no navegador e olhe em 360, 768, 1100 e 1440 px. Se algo falhar, corrija o prompt e gere de novo, sem retocar o site à mão.
5. Copie o `index.html` para `site/public/demos/<item>.html` e uma captura de tela para `<item>.jpg`.
6. Em `dados.ts`, marque o site com `pronto: '<item>'`. Em `itens.ts`, escreva o resumo e as dicas de troca.

## Cuidado com os prompts pagos

A página de item coloca o prompt inteiro no HTML, e qualquer visitante consegue ler. Isso só serve para item grátis, como o Totalidade. Prompt pago precisa ser entregue por um servidor, depois de conferir a compra.

Pelo mesmo motivo, este repositório deve continuar **privado**.

## O que falta

- [ ] Confirmar nome da marca e preço (R$ 97 é um valor de trabalho)
- [ ] Pôr o WhatsApp de verdade no rodapé
- [ ] Escrever, gerar e conferir os outros prompts (sugestão para o próximo: Elo, joalheria)
- [ ] Trocar as miniaturas pelos sites gerados
- [ ] Escolher a forma de pagamento e criar login e entrega dos prompts
- [ ] Publicar o site
