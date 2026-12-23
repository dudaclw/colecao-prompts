Crie um site de uma página para um ateliê de crochê. O resultado precisa parecer obra de um estúdio de design premiado: uma ideia visual forte, executada com capricho, que a pessoa queira mostrar para alguém.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Todo desenho é feito por código, em canvas ou SVG. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 200 KB.

# A ideia

A abertura inteira é uma peça de crochê vista de perto, com milhares de pontos. O nome do ateliê está tecido nela, em outra cor. Uma ponta de fio sai do último ponto e termina num novelo. Quando a pessoa puxa o novelo, a peça se desmancha ponto por ponto. Quando solta, a peça se tece de novo.

Essa é a cena de que a pessoa vai se lembrar. Dedique a ela a maior parte do seu cuidado e mantenha o resto da página calmo.

# A marca

- Nome: Ponto Alto
- O que faz: mantas, bolsas, flores e bichinhos de crochê, prontos ou por encomenda
- Tom: caloroso, direto e bem-humorado, sem diminutivos em excesso
- WhatsApp de exemplo: https://wa.me/5500000000000

# Cores e letras

Use só estas cores, e tons mais claros ou escuros delas para sombra e brilho:

- Anil `#1f2f8f`: cor da peça na abertura
- Tomate `#f0452b`: fundo que aparece quando a peça se desmancha
- Rosa-chiclete `#ff9ec7`
- Manteiga `#ffe48a`: nome tecido na peça e fio solto
- Noite `#141a4a`: textos sobre cores claras
- Branco `#ffffff`

Trabalhe com áreas grandes de cor chapada. Nada de bege, papel antigo, degradê decorativo ou sombra cinza sob cartões.

Letras do Google Fonts: `Shrikhand` nos títulos, com reserva `Georgia, serif`, e `Figtree` nos textos, com reserva `system-ui, sans-serif`. Títulos grandes, com entrelinha próxima de 1. Textos com 17 px ou mais.

# A abertura, em detalhe

Ocupa a altura da tela (`100svh`, mínimo de 620 px). De trás para a frente:

1. Fundo tomate liso, com a frase "Desmanchar também faz parte." em `Shrikhand`, rosa-chiclete, grande, na metade de baixo. Ela só aparece quando a peça se desmancha. Marque com `aria-hidden="true"`.
2. O canvas com a peça de crochê, cobrindo tudo.
3. Uma etiqueta de tecido costurada na peça, no canto inferior esquerdo: retângulo manteiga, com linha de costura tracejada por dentro e uma rotação leve de -1,5 grau. Nela ficam o título, o texto e o botão. Ela garante a leitura e continua no lugar quando a peça se desmancha. Largura máxima de 480 px.
4. O menu no topo, sobre uma faixa lisa cor de noite, com altura de 64 px.
5. O novelo, no canto inferior direito.

## Como desenhar cada ponto

O ponto tem a forma de um V feito de duas gotas inclinadas que se encontram embaixo, como nos pontos vistos de frente. Cada gota tem:

- corpo na cor do ponto, gordinho, encostando nos vizinhos, sem deixar buracos;
- sombra escura na borda de baixo e entre um ponto e outro;
- brilho suave no lado de cima à esquerda;
- três ou quatro riscos finos e diagonais que mostram a torção do fio.

As linhas se encaixam umas nas outras, com a de cima cobrindo a ponta da de baixo. Varie um pouco o ângulo, o tamanho e o tom de cada ponto, com valores fixos por ponto, para a peça parecer feita à mão sem ficar tremendo.

Cada ponto mede cerca de 20 px de largura no computador e 13 px no celular. Para ficar leve, desenhe antes uma pequena coleção de pontos prontos por cor, com 6 variações, em canvas auxiliares, e carimbe esses desenhos. Não recalcule degradês a cada quadro.

Por cima da peça inteira, aplique uma luz ampla e discreta vinda do alto à esquerda, para dar volume ao tecido.

## Como tecer o nome

Escreva "Ponto Alto" em `Shrikhand` num canvas auxiliar em que cada pixel vale um ponto da peça. Leia esse canvas: onde houver letra, o ponto é manteiga; onde não houver, é anil. Espere `document.fonts.ready` por até 2 segundos e siga com a reserva se a fonte não chegar.

O nome precisa ser lido de primeira:

- No computador, uma linha só, ocupando cerca de 88% da largura, na parte de cima da peça, logo abaixo do menu.
- No celular, duas linhas ("Ponto" e "Alto"), ocupando cerca de 90% da largura.
- As letras precisam ter pelo menos 16 pontos de altura. Se ficarem menores, diminua o tamanho dos pontos, não o do nome.
- A etiqueta e o novelo nunca cobrem o nome.

Acrescente uma barra decorativa na parte de baixo da peça: três faixas horizontais, em rosa-chiclete, tomate e manteiga, com um desenho simples de losangos.

## Como desmanchar

- A ordem é a de quem desmancha crochê: começa no canto inferior direito e segue até o fim da linha; a linha de cima vai no sentido contrário, e assim por diante.
- A distância entre a posição inicial do novelo e a posição atual define quantos pontos somem. Uma distância igual a 60% da menor medida da tela desmancha o máximo, que é 70% da peça.
- Os últimos 10 pontos antes da ponta solta aparecem se abrindo: mais finos e esticados na direção do fio.
- O fio solto liga a posição do último ponto ao novelo. Desenhe como uma curva grossa cor de manteiga, com torção visível, sombra e folga. O fio que acabou de sair da peça tem ondinhas, que somem quando ele estica.
- O fio tem peso: ao mover o novelo, a curva balança e se acomoda.
- Ao soltar, o novelo volta para o lugar e a peça se tece de novo em 1,6 segundo, começando rápido e terminando com calma.
- Só redesenhe o que mudou. Guarde a peça pronta num canvas e apague ou recoloque pontos conforme o progresso.

## O novelo

- É um `<button>` de verdade, com 96 px no computador e 76 px no celular, desenhado em SVG como uma bola de fio manteiga, com voltas em direções diferentes. O nome acessível é "Puxar o fio".
- Ao lado, o texto visível "Puxe o fio", sobre um fundo liso que garanta a leitura. O texto some depois da primeira puxada.
- Uma vez, 1,2 segundo depois de a página abrir, o novelo dá um puxãozinho sozinho, que desmancha cerca de 6% da peça e volta. É um convite, e não se repete.
- Use eventos de ponteiro com captura. `touch-action: none` vale só para o novelo, para a página continuar rolando com o dedo em qualquer outra parte da abertura.
- Pelo teclado: seta para cima ou para a esquerda desmancha 5% a mais; para baixo ou para a direita refaz 5%; Esc refaz tudo. O foco precisa ser bem visível.

## Textos da etiqueta

- Título, o único `h1` da página: Uma peça feita à mão começa com um fio.
- Texto: Mantas, bolsas, flores e bichinhos de crochê, prontos para levar ou feitos do jeito que você imaginou.
- Botão, que abre o WhatsApp: Encomendar uma peça

# O resto da página

Reaproveite o mesmo desenho de ponto em todas as amostras. Assim, a página inteira parece feita do mesmo fio.

## Menu

"Ponto Alto" à esquerda, em `Shrikhand`. À direita, links para Peças, Monte a sua e Encomendas. No celular, mostre o nome e um botão "Encomendar", que abre o WhatsApp.

## Peças

Fundo rosa-chiclete, texto noite. Título: Escolha por onde começar. Texto: Cada peça leva o tempo de quem faz com calma. Os prazos abaixo contam a partir da confirmação do pedido.

Seis peças, cada uma representada por uma amostra de crochê em canvas, com desenho e cores próprios. As amostras têm bordas irregulares de tecido, não cantos retos perfeitos. Monte uma composição com tamanhos diferentes, como peças espalhadas numa mesa, sem caixas nem sombras em volta. No celular, uma coluna.

1. Manta Xadrez, quadrados em anil e manteiga. Pronta em 20 dias, R$ 480.
2. Bolsa Listrada, listras em tomate e rosa-chiclete. Pronta em 8 dias, R$ 210.
3. Almofada Coração, coração tomate sobre branco. Pronta em 6 dias, R$ 160.
4. Caminho de Mesa Losango, losangos em rosa-chiclete e anil. Pronto em 10 dias, R$ 190.
5. Porta-copos Girassol, flor manteiga sobre anil. Pronto em 3 dias, R$ 70 o conjunto com quatro.
6. Bichinho Gato, rosto de gato simples em branco sobre tomate. Pronto em 7 dias, R$ 140.

Se uma amostra tiver o fundo da mesma cor da seção, acrescente uma borda de pontos em outra cor.

## Monte a sua

Fundo anil, texto branco. Título: Monte a sua. Texto: Escolha o desenho e as cores. A gente recebe a sua ideia pelo WhatsApp e responde com o valor e o prazo.

- Uma amostra grande de crochê, com os mesmos pontos da abertura.
- Desenho, em botões de opção: Xadrez, Listras, Coração, Losango.
- Cor do desenho e cor do fundo, em amostras de cor: anil, tomate, rosa-chiclete, manteiga e branco. Cada uma tem o nome da cor acessível e uma marca clara na opção escolhida.
- Ao mudar qualquer escolha, a amostra se tece de novo, ponto por ponto, em cerca de 0,8 segundo.
- Se as duas cores forem iguais, mude a outra automaticamente para uma cor diferente.
- Botão "Pedir esta combinação", que abre o WhatsApp com a mensagem já escrita. Exemplo: Oi! Quero uma peça com desenho de losango, em manteiga sobre anil.

Comece com Coração, manteiga sobre tomate. Dê à amostra uma borda branca de dois pontos, para ela se destacar de qualquer fundo.

## Encomendas

Fundo manteiga, texto noite. Título: Da conversa à sua porta. São três etapas em sequência, ligadas por um único fio tomate que atravessa a seção e se desenha conforme a página rola. No celular, o fio desce ao lado das etapas.

1. Você conta a ideia. Mande uma foto, um desenho ou só uma descrição. Qualquer começo serve.
2. A gente combina. Você recebe o valor, o prazo e as opções de cor antes de decidir.
3. A peça chega. Ela vai embrulhada, com as instruções de lavagem e um pedaço do fio para eventuais reparos.

## Fechamento e rodapé

Fundo tomate, texto noite nos parágrafos e branco no título. Título: Qual vai ser a sua? Botão para o WhatsApp: Encomendar uma peça. Embaixo, uma faixa de crochê de ponta a ponta, em anil, com a barra inferior ondulada. Rodapé cor de noite: Ponto Alto, ateliê de crochê. Peças feitas à mão, por encomenda.

# Qualidade

- Funciona de 360 px a 1920 px, sem rolagem lateral e sem texto cortado.
- Ao mudar o tamanho da janela, todos os canvas se redesenham na nova medida. Nunca estique um canvas pelo CSS. Limite a densidade de pixels a 2.
- Pause as animações quando a cena estiver fora da tela ou a aba estiver escondida.
- Com `prefers-reduced-motion`, a peça já aparece pronta, o convite inicial não acontece e as mudanças são imediatas. Puxar o fio continua funcionando.
- Contraste mínimo de 4,5 para 1 em textos e 3 para 1 em botões e controles.
- Tudo funciona pelo teclado. Inclua um link "Pular para o conteúdo".
- Cada canvas com significado tem `role="img"` e uma descrição.
- Inclua `lang="pt-BR"`, `viewport`, título da página, descrição e um ícone em SVG embutido.
- Sem JavaScript, os textos e links continuam visíveis.

# O que evitar

- Pontos que pareçam tijolos, escamas, corações soltos ou letras V. É preciso reconhecer crochê à primeira vista.
- Etiquetinhas em maiúsculas acima dos títulos, setas depois dos textos dos botões e uma palavra em destaque no meio do título.
- Fileiras de cartões iguais com cantos arredondados.
- Elementos que surgem subindo e aparecendo aos poucos em todas as seções.
- Textos que você inventou. Use os textos deste pedido, sem acrescentar depoimentos, números ou selos.

# Antes de entregar

Releia o arquivo inteiro e confirme cada item:

1. O nome é legível no tecido em 375 px e em 1440 px. Faça a conta: largura da tela, tamanho do ponto, pontos por letra.
2. A posição do último ponto, o começo do fio e o novelo usam o mesmo sistema de coordenadas.
3. Puxar, soltar, puxar de novo durante a volta e usar as setas funcionam sem deixar pontos perdidos.
4. A etiqueta, o novelo e o nome não se sobrepõem em 375 × 812 nem em 1440 × 860.
5. Nenhum canvas fica em branco se a fonte falhar.
6. Todos os textos estão exatamente como neste pedido.

Corrija o que encontrar e entregue o `index.html` pronto.
