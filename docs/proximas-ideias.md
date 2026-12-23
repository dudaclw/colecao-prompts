# Próximas ideias

Escrito em 22/12/2026. Já feitos: Elo, Vão, Personalizar antes de copiar e Comparador. Em andamento: Cimo e Véu, com cena e prompt escritos. O restante são propostas. Cada ideia traz o que a pessoa vê, como fazer e como saber que ficou pronto.

## Ordem sugerida

| # | Ideia | Tamanho | Por que nesta posição |
|---|---|---|---|
| 1 | Elo, a joalheria | Médio | Prova que o método funciona além do eclipse |
| 2 | Personalizar antes de copiar | Pequeno | É o maior diferencial da loja, e já serve ao Totalidade |
| 3 | Vão, Cimo e Véu | Grande | Com cinco itens, já dá para mostrar a coleção |
| 4 | Comparador | Pequeno | Mostra o valor do prompt sem precisar explicar |
| 5 | Venda e entrega | Médio | Só faz sentido com itens suficientes para vender |
| 6 | Publicar | Pequeno | Coloca a loja no ar, junto com a venda |
| 7 | Restante da coleção | Grande | Um item por vez, depois das primeiras vendas |

A loja hoje mostra 25 itens e só três existem. Antes de abrir, retire da página o que não estiver pronto ou marque como "em breve". Ninguém deve pagar achando que recebe tudo.

---

# Parte 1: novos itens

Valem para todos: um arquivo só, sem biblioteca, imagem feita por código, código da cena testado antes e incluído no prompt, marca fictícia. Cada item precisa de uma interação que nenhum outro tenha.

## Elo, joalheria

**O que a pessoa vê.** Fundo cinza-claro, quase vazio, e dois anéis cromados separados. Ela arrasta para girar. Ao rolar, os anéis se aproximam e se encaixam. No fim, escreve duas iniciais e as vê gravadas no metal.

**Cena.** Shader com *ray marching*: dois toros e reflexo de um estúdio desenhado por fórmula. A base já existe em `cromo`, no arquivo `site/components/cenas.ts`.
- `K`, de 0 a 1: distância entre os anéis, ligada à rolagem.
- `G`, ângulo em x e y: giro pelo arraste, com inércia.
- `L`, textura: as iniciais desenhadas em um canvas 2D, aplicadas como relevo na face do anel.

**Seções.** Abertura; três modelos (Fio, Meia-lua, Bruto), que mudam a espessura e o acabamento do mesmo anel; gravação das iniciais; como é feito; guia de tamanhos com tabela; pedido pelo WhatsApp com modelo, tamanho e iniciais preenchidos.

**Cores e letras.** Gelo `#e4e5e8`, prata `#a9adb5`, grafite `#15161a` e branco. Satoshi não está no Google Fonts; usar `Hanken Grotesk` 300 e 400.

**Riscos.** O reflexo pesa no celular: limitar a resolução a 1,25x e desenhar só quando algo muda. O giro não pode travar a rolagem: usar `touch-action: pan-y` e aceitar só o arraste horizontal no toque.

**Pronto quando:** os anéis se encaixam sem se atravessar, a gravação aceita acento e "&", e dá para girar pelas setas do teclado.

## Vão, escritório de arquitetura

**O que a pessoa vê.** Um corredor de arcos ao sol. Um controle vai das 6h às 18h: a luz entra por outro lado, as sombras caminham pelo chão e a parede muda de cor. A página inteira acompanha, de clara a escura.

**Cena.** Base pronta em `arcos`. Acrescentar o uniform `H` (hora), que define a direção e a temperatura da luz, e atualizar as cores da página com variáveis CSS.

**Seções.** Abertura com o controle de hora; quatro projetos, cada um aberto em uma hora diferente; planta baixa em SVG, em que passar por um cômodo acende a luz dele; processo; contato.

**Cores e letras.** Cal `#efe6da`, barro `#b9805f`, sombra `#2b2622`, céu `#7fa3c7`. `Instrument Serif` nos títulos e `Instrument Sans` nos textos.

**Riscos.** O texto precisa continuar legível em qualquer hora. Conferir o contraste às 6h, 12h e 18h.

**Pronto quando:** a sombra acompanha a hora sem saltos e o controle funciona por teclado, lendo a hora em voz alta.

## Cimo, roupa de frio

**O que a pessoa vê.** Ela começa no vale e, ao rolar, sobe a montanha. Um marcador mostra altitude e temperatura. A cada 1.000 metros, a página apresenta o casaco certo para aquele frio, e a neve aumenta.

**Cena.** Base pronta em `montanhas`. Acrescentar `K` (altura da câmera), neblina que cresce com a altura e neve em uma segunda camada de canvas, com até 250 partículas.

**Seções.** Subida com quatro paradas; comparação dos casacos por temperatura; teste de laboratório em números; tamanhos; onde comprar.

**Cores e letras.** Noite `#101826`, gelo `#dfe8f5`, pedra `#6d7685` e laranja de resgate `#ff6a2b`, usado só no marcador. `Unbounded` nos títulos e `Figtree` nos textos.

**Riscos.** É a cena mais pesada. Reduzir os passos do cálculo no celular e medir: abaixo de 30 quadros por segundo, usar uma imagem parada por trecho.

**Pronto quando:** subir e descer mostra sempre os mesmos valores, e quem pede menos movimento vê quatro imagens paradas.

## Véu, moda autoral

**O que a pessoa vê.** A tela inteira é um tecido que ondula. O mouse passa por baixo, como uma mão. Ela escolhe entre seda, veludo e linho, e o caimento e o brilho mudam.

**Cena.** Base pronta em `seda`, mais o rastro do mouse que já funciona em `site/components/Fluido.tsx`. Três conjuntos de valores: altura da dobra, brilho e textura do fio.

**Seções.** Abertura; escolha do tecido; seis peças em texto grande, em que passar pelo nome tinge o pano; prova sob medida em etapas; agendamento pelo WhatsApp.

**Cores e letras.** Vinho `#4a0713`, rubi `#b3162d`, pele `#f2c9b8`, marfim `#f7efe6`. `Bodoni Moda` nos títulos e `Figtree` nos textos.

**Riscos.** É a cena mais parecida com o topo da loja. Diferenciar pela dobra larga e pela falta de grão.

**Pronto quando:** dá para reconhecer cada tecido sem ler o nome.

## Outros, em resumo

| Item | Interação própria | Base que já existe |
|---|---|---|
| Brasa, restaurante | O mouse assopra a brasa e ilumina o prato do cardápio | `liquido` |
| Maré Alta, expedições | Escolher o mês muda o mar, o vento e a rota no mapa | `mar` |
| Pulso, análise de dados | A pessoa digita seus números e a malha de pontos vira o gráfico dela | `pontos` |
| Névoa, perfumaria | Esfregar o vidro embaçado revela o frasco e as notas | `vidro` |
| Aurora, observatório | O céu da data escolhida, com as constelações do mês | `feixe` |
| Duna, hotel | O vento segue o mouse e desenha marcas na areia | `dunas` |

Areal usa a mesma cena de Duna. Sugiro retirar um dos dois: dois sites iguais com cores trocadas enfraquecem a coleção.

---

# Parte 2: melhorias na loja

## Personalizar antes de copiar

**O que a pessoa vê.** Na página do item, um formulário curto: nome da marca, o que faz, cidade, WhatsApp e cores. O botão copia o prompt já com os dados dela, e a prévia do texto mostra em destaque o que mudou.

**Como fazer.**
1. Em `prompt.md`, marcar os trechos trocáveis com valor padrão: `{{nome|Totalidade}}`.
2. Criar uma função que recebe o texto e os valores e devolve o prompt. Campo vazio usa o padrão.
3. `testes/gerar.sh` usa a mesma função, para o teste gerar com os valores padrão.
4. Um componente `Personalizar.tsx` monta os campos a partir das marcações.
5. Conferir o WhatsApp: só números, com código do país e DDD.

**Cuidados.** Os dados ficam no navegador e não são enviados a lugar nenhum. Nos itens pagos, o formulário vai dentro do pacote, em um arquivo HTML que abre sem internet, para o prompt não ficar exposto na loja.

**Pronto quando:** nenhum `{{` sobra no texto copiado, e um site gerado com outra marca não menciona a original.

## Comparador

**O que a pessoa vê.** Dois sites lado a lado, com um divisor que ela arrasta. De um lado, o resultado de um pedido comum: "faça um site para um festival de música". Do outro, o do nosso prompt. Os dois pedidos aparecem escritos.

**Como fazer.** Gerar o lado comum com `testes/gerar.sh`, na mesma versão da IA, e guardar a primeira resposta. Usar duas capturas de tela e um `input type="range"` que controla o `clip-path` da imagem de cima.

**Cuidado.** Não escolher de propósito um resultado ruim. Se a primeira resposta comum for boa, é ela que entra.

**Pronto quando:** a página informa a data e a versão da IA usada nos dois lados.

## Busca e filtros

Filtrar por grátis, tipo de negócio e tipo de imagem. Só vale a pena com 12 itens prontos ou mais. Campos novos em `dados.ts`, e o filtro fica no endereço da página (`?tipo=moda`), para poder ser compartilhado.

## Capas em movimento

Ao passar o mouse em um cartão, a capa mostra o site em movimento. Gravar 4 segundos de cada item em vídeo sem som, com até 600 KB, e carregar só quando o mouse entra. No celular, manter a imagem parada.

---

# Parte 3: vender e publicar

## Venda e entrega

O plano original escolheu uma plataforma externa, e continua sendo o melhor começo: ela cobra, entrega o arquivo e cuida do reembolso. Login e banco de dados ficam para depois das primeiras vendas.

**Conta por venda, na Kiwify.** Blogs de 2026 indicam 8,99% + R$ 2,49. Com o preço de R$ 97, sobram cerca de R$ 85,79, antes de impostos e da taxa de saque. Confirmar na página oficial antes de abrir.

**Como fazer.**
1. **Você:** criar a conta, preencher os dados bancários e fiscais e cadastrar o produto.
2. Um script `empacotar.sh` monta o arquivo da coleção: uma pasta por item, com `prompt.md`, `adaptar.md` e `checklist.md`, mais a licença.
3. O botão "Quero a coleção" passa a abrir o link de pagamento.
4. "Entrar" sai do menu, já que não haverá login.
5. Um teste procura trechos dos prompts pagos em `site/out` e impede a publicação se encontrar algum.
6. **Você:** fazer uma compra de teste e pedir o reembolso.

**Textos necessários.** Licença (pode usar em projetos próprios e de clientes; não pode revender o prompt), reembolso em 7 dias e privacidade. Vale a revisão de um advogado.

**Mais tarde: conta própria.** Se houver vendas, a pessoa entra e copia direto na loja. Exige login, uma tabela de compras, um aviso automático da plataforma a cada venda e entrega do prompt pelo servidor. Isso muda o site, que hoje é só de arquivos estáticos. Não encontrei documentação do aviso automático da Kiwify na pesquisa; confirmar antes de planejar.

## Publicar

**Sugestão: Cloudflare.** O plano gratuito aceita até 20.000 arquivos por versão, com 25 MB cada, e não cobra pelos acessos a arquivos estáticos. A pasta `site/out` cabe com folga. O plano gratuito da Vercel é limitado a uso pessoal ou não comercial, então não serve para uma loja.

**Como fazer.**
1. **Você:** escolher o nome, checar se a marca está livre no INPI e registrar o domínio.
2. **Você:** criar a conta na Cloudflare e conectar o repositório.
3. Configurar: pasta `site`, comando `npm run build`, saída `out`.
4. Acrescentar imagem de compartilhamento, ícone, `sitemap.xml` e página de erro em português.
5. Conferir em um celular de verdade, com internet móvel.

## Medir

Contar quatro ações, sem dados pessoais: abriu um item, copiou um prompt, clicou em comprar e voltou à loja. O plano original propõe uma meta de 10 vendas a desconhecidos em 30 dias.
- Muitas cópias e poucas vendas: rever preço e oferta.
- Poucas visitas: o problema é divulgação.

---

# O que só você pode decidir

1. **Nome.** "Acervo Prompts" é provisório.
2. **Preço.** R$ 97 é um valor de trabalho.
3. **Quantos itens para abrir.** Sugiro 6: 2 grátis e 4 pagos.
4. **WhatsApp** que vai aparecer na loja.

# Fontes da pesquisa

- Taxas: [Herospark](https://herospark.com/blog/quanto-a-kiwify-cobra-por-venda/), [Vini Ensina](https://viniensina.com.br/taxas-plataformas-infoproduto/) e [Ecarts](https://ecarts.com.br/financas/hotmart-kiwify-e-eduzz-em-2026-taxas-prazos-e-qual-escolher/)
- Cloudflare: [limites](https://developers.cloudflare.com/workers/platform/limits/) e [arquivos estáticos](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
- Vercel: [termos de uso](https://vercel.com/legal/terms)
