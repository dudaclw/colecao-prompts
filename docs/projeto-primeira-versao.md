# Coleção de prompts de sites: projeto da primeira versão

Data: 22/12/2026. Situação: foco, forma de venda e direção visual escolhidos; plano do piloto em revisão. Nome da marca: a definir.

## Objetivo

Vender uma coleção de prompts que geram sites muito bem desenhados, com pagamento único. A primeira versão existe para responder a uma pergunta: as pessoas pagam pelos prompts da Eduarda?

## Posicionamento (proposta)

**Sites espetaculares, com direção de arte de verdade.** A Eduarda pediu algo bem estilizado, no nível do site da Profitize (22/12/2026). O impacto visual é o produto, no site e em cada prompt. Os negócios locais brasileiros são os temas dos exemplos, não um limite de ambição.

- É onde a Eduarda já tem trabalho pronto e um método próprio: estudar o Instagram do negócio, escrever um brief de marca e só então desenhar.
- Esse método vira parte do produto. Cada prompt vem com um roteiro para adaptar o site a partir do Instagram do cliente.
- Quem compra: freelancers e iniciantes que usam IA e querem vender sites para negócios da própria cidade.

## O que está decidido

- Visual muito estilizado: imagem de impacto, movimento e interação já na abertura.
- **Direção visual do site: Cortina** (escolhida em 22/12/2026, rascunho em `rascunhos/aberturas.html`). Teatro de veludo vermelho e dourado; a cortina abre e revela um site da coleção, que muda a cada abertura.
- Vender prompts é a prioridade, e serviços sob medida ficam em segundo plano.
- Coleção com pagamento único, cobrada e entregue por uma plataforma externa.
- Projeto separado do NIVELO, com identidade, textos, imagens e prompts próprios.

## O que fica de fora

Login, banco de dados, assinatura, limite de cópias, cursos, área de afiliados, blog e painel administrativo. Nada disso ajuda a responder à pergunta do objetivo.

## O que seria um fracasso, mesmo funcionando

- Um site de prompts com cara de template.
- Demonstrações melhores do que o resultado que o prompt entrega.
- Dez sites com a mesma composição e cores trocadas.
- Parecer uma cópia da Profitize.

## Caminhos considerados

| Caminho | Ganho | Custo | Decisão |
|---|---|---|---|
| Coleção com pagamento único | Lançar com pouco e testar a procura | Prompt pago é entregue fora do site | **Escolhido** |
| Biblioteca com conta | Copiar o prompt no próprio site | Login, banco, integração e suporte | Depois, se houver vendas |
| Assinatura | Receita recorrente | Novidade constante | Descartado por agora |

## Páginas

**Início**
1. Abertura: uma frase forte e uma demonstração da coleção rodando ao vivo.
2. Comparador: o mesmo pedido com um prompt comum e com o prompt da coleção. Os dois lados são resultados reais, gerados na mesma IA, e o pedido comum aparece na página.
3. Biblioteca: os 10 sites, com filtro por grátis e por nicho.
4. O que vem no pacote, preço e perguntas frequentes.
5. "Prefere que eu faça para você?", com link para contato.

**Página do prompt (uma por item)**
- Demonstração ao vivo, com alternância entre computador e celular.
- Para quem serve, o que vem junto e em quais IAs foi testado.
- Grátis: prompt visível e botão de copiar. Pago: um trecho curto e botão de comprar a coleção.

**Termos, licença e privacidade**
- A licença permite usar em projetos próprios e de clientes, e proíbe revender ou redistribuir os prompts.

## A coleção de estreia

| # | Nicho | Ponto de partida | Acesso |
|---|---|---|---|
| 1 | Ateliê de crochê | `crochet-shop` | Grátis |
| 2 | Confeitaria | novo | Grátis |
| 3 | Salão de beleza | `LP-Kauff` | Pago |
| 4 | Restaurante brasileiro | `proposta-site-restaurante` | Pago |
| 5 | Restaurante árabe | `montlibanes-site` | Pago |
| 6 | Trattoria | `proposta-site-trattoria` | Pago |
| 7 | Barbearia | novo | Pago |
| 8 | Clínica de estética | novo | Pago |
| 9 | Pet shop | novo | Pago |
| 10 | Pousada | novo | Pago |

**Marcas fictícias, sempre.** Os cinco projetos existentes usam nomes, logos, fotos e textos de negócios e pessoas reais. Nada disso entra na coleção: aproveitamos o conhecimento do nicho e as soluções de código, com marca, textos e imagens novos.

**Composições diferentes.** Quatro dos sites existentes abrem do mesmo jeito: texto à esquerda, foto à direita e dois botões. Na coleção, cada site precisa de uma cena de abertura própria, com uma imagem marcante e uma interação que os outros não tenham.

## O que vem em cada prompt

- `prompt.md`: pronto para colar no Claude Code. Gera um site em HTML, CSS e JavaScript, num arquivo só. Outras IAs e uma versão em React ficam para depois, se os compradores pedirem.
- `imagens/`: arquivos próprios ou com licença que permita redistribuir.
- `adaptar.md`: roteiro para trocar a marca a partir do Instagram do cliente.
- `checklist.md`: ajustes finais, celular, acessibilidade e publicação.

## Regra de qualidade

Um item só entra depois de três etapas:
1. Colar o prompt num projeto vazio, sem ajuda extra.
2. Conferir o resultado no computador e no celular.
3. Publicar esse resultado como demonstração. Se precisou de correção à mão, a correção volta para o prompt e o teste recomeça.

O site só cita as IAs em que o item foi testado de verdade.

## Venda e entrega

- **Plataforma:** Kiwify. Fontes de terceiros indicam 8,99% + R$ 2,49 por venda, sem mensalidade. Na Hotmart, a página oficial indica 9,9% + R$ 2,49.
- **Preço de estreia (proposta):** R$ 97. Com a taxa acima, sobram cerca de R$ 85,79 por venda, antes de impostos e taxa de saque.
- **Entrega:** um arquivo único com as pastas dos 10 prompts.
- **Garantia:** 7 dias, o prazo de arrependimento para compras pela internet.
- **A confirmar na plataforma antes de lançar:** taxas atuais, formato de entrega e reembolso, com uma compra de teste.
- A Eduarda cria a conta e informa os dados bancários e fiscais.

## Como será feito

- **Site:** Astro, com páginas estáticas. Cada prompt é um arquivo de conteúdo que gera a própria página.
- **Demonstrações:** publicadas como páginas estáticas e abertas dentro do site.
- **Segurança do produto:** os prompts pagos ficam fora da pasta do site e nunca vão para a publicação. Uma verificação automática interrompe a publicação se encontrar texto pago nos arquivos finais.
- **Hospedagem:** Cloudflare, no plano gratuito. O plano gratuito da Vercel é voltado a uso não comercial. Conferir os termos vigentes antes de publicar.
- **Acessibilidade:** teclado, contraste, textos alternativos e respeito a quem prefere menos movimento.

## Ordem de trabalho

1. **Piloto:** ateliê de crochê, do prompt à demonstração aprovada pela regra de qualidade.
2. **Identidade e site**, usando o piloto como primeiro item.
3. **Os outros nove itens**, um por vez.
4. **Loja, compra de teste e lançamento.**

O piloto vem primeiro porque testa a parte mais incerta: se um prompt sozinho entrega o nível prometido.

## Como saber se deu certo (proposta)

Nos 30 dias após o lançamento, 10 vendas para pessoas que a Eduarda não conhece. Com isso, vale planejar a biblioteca com conta. Com muitas cópias dos gratuitos e poucas vendas, rever preço e oferta. Com poucas visitas, o problema é divulgação.

## Em aberto

- Nome da marca e domínio.

## Atualização de 22/12/2026: proposta navegável do site

A pasta `proposta/` tem um protótipo do site que guarda a coleção. Esta lista substitui a lista de lançamento anterior.

- **Futuristas:** Metal Líquido, Voz, Cidade Viva, Raio-X, Órbita, Gravidade Zero.
- **Ilustradas:** Ponto Alto (grátis), Sua Alteza, Banquete, Casa Calda (grátis), Jardim Aberto, Sol de Cordel.
- **Próximas:** Museu do Corte, Retrato Vivo, Janela do Trem, Gabinete de Curiosidades.

As cenas são interativas de verdade. Só o Ponto Alto tem prompt escrito, e ele ainda não foi testado gerando um site.

Em aberto: nome (Coxia é uma sugestão, sem checagem de marca ou domínio), preço de R$ 97, garantia, licença, WhatsApp e loja.
