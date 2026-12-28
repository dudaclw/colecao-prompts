# Coleção de prompts

Loja de prompts de web design, vendidos como coleção com pagamento único. A pessoa copia um prompt, cola no Claude Code e recebe um site pronto, com cara de estúdio.

O nome na tela, **Acervo Prompts**, é provisório. Ele fica em um lugar só: `MARCA`, em `site/components/dados.ts`.

## Em que pé está

| Parte | Situação |
|---|---|
| Página inicial, `/loja/` e `/planos/` | Prontas, no computador e no celular |
| Totalidade (festival e eclipse), grátis | Pronto: prompt, site gerado e página com formulário e botão de copiar |
| Elo (joalheria), Vão (arquitetura), Cimo (roupa de frio), Véu (moda autoral), Redonda (pizzaria), Miolo (padaria) e Aceso (imobiliária), pagos | Prontos: prompt, site gerado e página que mostra só o começo do prompt |
| Remonta (produto em 3D), pago | Em revisão. O site veio antes do prompt, e a página do item diz isso (`antes: true` em `dados.ts`). Usa Three.js, GSAP e Lenis pelo jsDelivr |
| Comparador, na página inicial | Pronto: pedido comum de um lado, Totalidade do outro |
| Personalizar antes de copiar | Pronto: na página do item grátis e no arquivo entregue ao comprador |
| Outros 7 sites, 4 componentes, 4 aberturas e 5 texturas | Só a miniatura. Os prompts ainda não foram escritos |
| Pagamento e login | Não existem. Os botões de compra só mostram um aviso |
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
  app/loja/page.tsx        todos os itens, com filtro e busca
  app/planos/page.tsx      planos, passos e perguntas
  app/[item]/page.tsx      página de cada item pronto
  app/globals.css          todo o visual
  components/dados.ts      nome da marca, preços, links de pagamento, sites, aberturas e texturas
  components/itens.ts      resumo e dicas de troca de cada item pronto
  components/personalizar.mjs  troca os dados da marca no prompt (loja, pacote e testes)
  components/Personalizar.tsx  formulário da página do item grátis
  components/Comparador.tsx    compara o pedido comum com o Totalidade
  components/Galeria.tsx   abertura: a porta e a caminhada pela galeria, ligadas à rolagem
  components/Filme.tsx     gravação do site em uso, nos cartões da grade
  components/salao.ts      o desenho 3D da sala (shader)
  components/cenas.ts      texturas paradas das miniaturas
  components/Cena.tsx      desenha uma textura parada na tela
  public/demos/            sites gerados e suas imagens de capa
prompts/                   os prompts, que são o produto, e o código de cada cena (.glsl ou .js)
  preparar.mjs             mostra um prompt já preenchido
  pacote.mjs               monta o arquivo que o comprador recebe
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

Cada site da galeria tem duas gravações, `<item>.mp4` e `<item>-p.mp4`, em `site/public/demos/`. Para criar ou refazer, acrescente o roteiro do item em `testes/gravar.mjs` e rode `node testes/gravar.mjs <item>` (precisa do Google Chrome e do ffmpeg).

A ordem dos sites e as frases da galeria estão em `GALERIA`, em `dados.ts`. As cores ficam nas variáveis do começo de `globals.css`.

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
6. Em `dados.ts`, marque o site com `pronto: '<item>'` e, se for grátis, `gratis: true`. Em `itens.ts`, escreva o resumo e as dicas de troca.
7. Compile a loja e rode as conferências:
   ```bash
   node --test testes/personalizar.test.mjs
   ```
   ```bash
   bash testes/vazamento.sh
   ```

## Personalização

No `prompt.md`, os trechos trocáveis são marcados com o valor padrão, como `{{nome|Elo}}` ou `{{cor:Destaque|#ff6a2b}}`. O formulário nasce dessas marcações, e campo vazio usa o padrão. Os dados digitados ficam no navegador.

Para montar o arquivo do comprador, que abre sem internet e sai em `pacotes/` (fora do Git):

```bash
node prompts/pacote.mjs elo
```

Quando a marca é de outro ramo, o site pode vir com trechos entre colchetes, como preços e horários. A pessoa completa antes de publicar.

## Comparador

O lado comum veio de `prompts/festival-comum/prompt.md`, uma frase só, gerado com `testes/gerar.sh` nas mesmas condições dos outros. Vale a primeira resposta, sem escolher. As imagens são `comum.jpg` e `totalidade-larga.jpg`, em `site/public/demos/`, e mostram a primeira tela a 1440 x 900. Se gerar de novo, atualize a data em `Comparador.tsx`.

## Loja e planos

- Itens com `pronto` aparecem primeiro. Os outros levam a etiqueta "Em breve" e não abrem.
- O filtro fica no endereço, como `/loja/?tipo=sites&acesso=gratis`, e pode ser compartilhado.
- Preços ficam em `PRECO` e links de pagamento em `COMPRA`, em `dados.ts`: `{ colecao: 'https://…', elo: 'https://…' }`. Sem link, o botão avisa que a loja não abriu.
- O teste do filtro é `node --test testes/filtro.test.mjs`.

## Cuidado com os prompts pagos

Só o item grátis tem o prompt inteiro no HTML da loja. A página de item pago mostra apenas o começo, e `testes/vazamento.sh` falha se o restante aparecer no site compilado. Rode esse teste depois de cada compilação e antes de publicar.

Pelo mesmo motivo, este repositório deve continuar **privado**.

## O que falta

- [ ] Confirmar nome da marca e preço da coleção (R$ 97 é um valor de trabalho; R$ 39 por um prompt está confirmado)
- [ ] Pôr o WhatsApp de verdade no rodapé
- [ ] Escrever, gerar e conferir os outros prompts
- [ ] Trocar as miniaturas pelos sites gerados
- [ ] Criar a conta de pagamento, pôr os links em `COMPRA` e configurar a entrega dos arquivos
- [ ] Confirmar a garantia de 7 dias e as regras de uso escritas em `/planos/`
- [ ] Publicar o site
