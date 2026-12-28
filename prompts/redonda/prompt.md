Crie um site de uma página para uma pizzaria que entrega em casa. O resultado precisa parecer obra de um estúdio de design premiado: uma pizza enorme no meio da tela, que muda de sabor fatia por fatia, e cor forte de ponta a ponta.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 140 KB.

# A ideia

A pizza é o site. Ela ocupa a tela, vista de cima. A pessoa troca o sabor, a pizza gira, as fatias se levantam uma a uma e voltam com outra cobertura, e a página inteira muda de cor. Quem não se decide faz meio a meio. O que está na tela já é o pedido: falta só o tamanho, a borda e o endereço.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Redonda}}
- O que faz: {{faz|pizzas de massa de longa fermentação, assadas em forno a lenha e entregues em casa}}
- Onde: {{onde|bairro Santa Tereza, Belo Horizonte, Minas Gerais}}
- Quando: {{quando|de terça a domingo, das 18h às 23h}}
- Tom: bem-humorado e direto, como o dono atendendo no balcão. Frases curtas, no máximo uma exclamação na página inteira e nenhuma palavra como "artesanal", "irresistível" ou "experiência"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

O fundo é uma cor chapada, que depende do sabor. Os textos ficam sempre em Farinha.

- Farinha `{{cor:Textos e botões|#fff6e3}}`: textos, botões e contornos
- Forno `{{cor:Texto dos botões|#1c0f0a}}`: texto sobre Farinha
- Contornos: farinha com 28% de opacidade, 1 px

| Número | Sabor | Fundo | Ingredientes | Frase | Média | Grande |
|---|---|---|---|---|---|---|
| 0 | Margherita | `#1d4a2e` | molho de tomate, muçarela fresca, tomate-cereja e manjericão | A primeira que a gente acertou. | R$ 52 | R$ 68 |
| 1 | Calabresa | `#7a1712` | calabresa fatiada, muçarela, cebola e azeitona | Com cebola. Sem cebola, é só pedir. | R$ 49 | R$ 64 |
| 2 | Quatro queijos | `#23427a` | muçarela, gorgonzola, catupiry e parmesão | Quatro mesmo. Pode contar. | R$ 58 | R$ 76 |
| 3 | Portuguesa | `#a03a4e` | presunto, ovo, cebola, azeitona e ervilha | A que divide a mesa e sempre acaba. | R$ 56 | R$ 72 |
| 4 | Cogumelos | `#4b3a2b` | cogumelo fresco, muçarela e salsinha | Para quem jura que não gosta. | R$ 59 | R$ 78 |

Letras do Google Fonts: `Bagel Fat One` nos títulos, nos nomes dos sabores e nos preços grandes, `Onest` (400 e 600) no resto, com reserva `system-ui, sans-serif`. Títulos com entrelinha entre 0,86 e 1 e espaço entre letras de -0,02em. Textos com 17 px ou mais, entrelinha 1,5 e linhas de até 52 caracteres.

Nada de degradê, cartão com sombra, ícone genérico, xadrez de cantina, bandeira da Itália, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# A pizza

Uma seção com 100svh de altura e, no mínimo, 620 px. O canvas é fixo atrás da página inteira (`position: fixed; inset: 0`) e pinta também o fundo. O conteúdo passa por cima dele.

- **Tamanho e lugar:** em telas largas, o centro fica em 50% da largura e 62% da altura, com raio de 44% da altura, entre 260 e 560 px, e nunca mais que 26% da largura. A pizza pode passar do pé da tela: ali, a linha dos sabores fica em uma faixa sólida, da cor do fundo, por cima dela. Em telas mais altas que largas, o centro fica em 50% da largura e o raio é o maior que couber entre o título e o texto, até 47% da largura. Durante a troca, as fatias sobem até 17% do raio para fora: a pizza encolhe até 12% nesse tempo, para não invadir o texto.
- **Título:** `h1` "{{nome|Redonda}}" em `clamp(72px, 19vw, 330px)`, em Farinha, centralizado no topo, e menor se for preciso para caber em altura. Em telas largas ele fica atrás da pizza: a borda cobre a base das letras, mas pelo menos dois terços da altura delas continuam visíveis e dá para ler a palavra inteira. Para isso, desenhe o título em um segundo canvas ou use um recorte circular no texto com o mesmo centro e raio da pizza. No celular, ele fica inteiro acima da pizza, sem se encostar.
- **Nome do sabor:** em telas largas, à esquerda da pizza, na margem `clamp(20px, 4vw, 64px)`: nome do sabor entre 40 e 72 px, ingredientes e a frase. À direita, o preço da grande e o botão "Quero esta", em pílula Farinha, com 56 px de altura, que leva ao pedido. Em telas com menos de 1.100 px, a largura ao lado da pizza não basta: nome, preço e botão ficam em uma linha só, logo acima dos sabores. No celular, tudo fica abaixo da pizza, com nome e preço na mesma linha. Se a tela tiver menos de 700 px de altura, a frase some.
- **Trocar de sabor:** cinco botões com o nome de cada sabor, em uma linha no pé da tela, em um `radiogroup` com setas do teclado. No celular, a linha rola na horizontal, com o próximo sabor aparecendo pela metade. Arrastar a pizza para o lado, ou usar as setas ao lado dela, também troca.
- **A troca:** dura 1.500 ms. `troca` vai de 0 a 1 com aceleração suave, `giro` soma uma volta inteira (2π) no sentido do gesto, e `fundo` vai de uma cor à outra no mesmo tempo. Ao terminar, `de` recebe `para` e `troca` volta a 0, sem salto. Se a pessoa escolher outro sabor no meio, termine a troca atual em 300 ms e comece a próxima.
- **Meio a meio:** uma chave com o rótulo "Meio a meio". Ligada, a metade direita passa para o sabor seguinte da lista, a pizza mostra a divisão na vertical, e dois seletores, "Metade esquerda" e "Metade direita", entram no lugar dos cinco botões. No celular, a chave fica em uma linha e os seletores na linha de baixo, em duas colunas iguais que cabem na tela, cada um com o rótulo acima. Nada ali rola na horizontal nem se sobrepõe. O nome mostrado é o dos dois sabores, como "Calabresa e Margherita". A cor do fundo é a da metade trocada por último. O preço é o da metade mais cara, e isso está escrito ao lado do preço. Em `de` e `para`, a ordem é [direita, esquerda].
- **Fatias:** passar o mouse na pizza afasta as fatias um pouco (`abre` até 0,35). Ao rolar para a seção seguinte, elas se abrem até 1 e a pizza gira 30 graus.

# O resto da página

O canvas continua atrás. Para o texto ser sempre legível, cada seção tem fundo sólido na cor do sabor escolhido e cobre a pizza ao subir. Os contornos separam as partes.

1. **A massa.** Uma frase enorme, entre 40 e 110 px, em `Bagel Fat One`: "A massa descansa 48 horas. Nós, nem tanto." Abaixo, três fatos em linha, cada um com uma frase: 48 horas de fermentação, 90 segundos de forno e 6 km de entrega.
2. **O pedido.** É a parte mais importante depois da pizza. Título "Monte a sua". Em telas largas, duas colunas: o formulário à esquerda e o resumo à direita, que acompanha a rolagem. O formulário:
   - Sabor, já preenchido com o que está na pizza e sincronizado com ela nos dois sentidos, inclusive o meio a meio
   - Tamanho: média, 30 cm e 6 fatias, ou grande, 35 cm e 8 fatias. A grande vem escolhida
   - Borda: comum, sem custo, ou recheada com catupiry, mais R$ 12
   - Quantidade, de 1 a 9, com botões de mais e menos
   - Entrega, mais R$ 8, ou retirada no balcão. Na entrega, aparecem rua e número, bairro e complemento. Os dois primeiros são obrigatórios
   - Observação, opcional, até 140 caracteres
   - Pagamento: Pix, cartão ou dinheiro. Em dinheiro, aparece "Troco para quanto?"

   O resumo mostra uma cópia pequena da pizza com os sabores escolhidos, cada valor em uma linha e o total. Ela é copiada para um canvas 2D, sem outro contexto WebGL. O botão "Mandar no WhatsApp" abre o link com o pedido inteiro, em linhas separadas e fáceis de ler na cozinha: quantidade, tamanho, sabores, borda, observação, entrega ou retirada, endereço, pagamento, troco e total. Se faltar algo, o erro aparece ao lado do campo e o foco vai para ele.
3. **Antes de pedir.** Quatro perguntas com `<details>`: até onde entregam, quanto demora, dá para tirar um ingrediente e alergia. Sobre a demora, diga que o prazo é confirmado na resposta do WhatsApp. Sobre alergia, diga que a cozinha usa trigo, leite e ovo e que é preciso avisar antes.
4. **Rodapé.** Horário, bairro e cidade, WhatsApp, o ano de 2027 e o nome em letras enormes, com a largura da tela, cortado pela borda de baixo.

No celular, quando a pizza sai da tela, aparece uma barra no pé com o sabor, o total e "Ver pedido". Ela some quando o formulário está visível.

# Como ligar o código da imagem

- `criarPizza(canvas, { lado, aoAssar, aoAndar })` cria tudo. Use `lado` 2048 em telas largas e 1024 em telas de toque.
- **Primeiro sabor:** ao abrir, asse a Margherita. Enquanto ela não fica pronta, o fundo já está na cor certa e, no lugar da pizza, há um círculo de contorno fino que se completa conforme `aoAndar` informa, com o texto "Assando". Quando ficar pronta, ela entra girando 60 graus e crescendo de 90% para 100%, em 700 ms.
- **Os outros:** asse um por vez, em seguida. Se a pessoa escolher um que ainda não está pronto, espere por ele antes de começar a troca, com o botão marcado como ocupado. `desenhar` devolve `false` se faltar algum sabor.
- `desenhar` recebe `centro` e `raio` em pixels do canvas, `fundo` com três números de 0 a 1 e o resto como descrito no código. Depois de assada, a pizza é leve: use `devicePixelRatio` de até 2.
- Desenhe só quando algo mudar. Pare quando a pizza estiver coberta ou a aba oculta.
- O fundo do `body` acompanha a mesma cor, para não aparecer outra cor nas bordas da rolagem.
- Se o contexto WebGL se perder, crie a pizza de novo quando ele voltar.
- Sem WebGL, `criarPizza` devolve `null`: mostre uma pizza simples em SVG, com oito fatias e os ingredientes em formas chapadas.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`.
- O canvas tem `aria-hidden="true"`. Uma região com `aria-live="polite"` diz o sabor escolhido e o preço.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. O texto não fica em cima da pizza.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais. Sobre a pizza, use `touch-action: pan-y`.
- Os campos têm rótulo visível, `autocomplete` certo e letra de 16 px ou mais.
- Não use `float` no formulário, nem na `legend`: quando o meio a meio esconde os botões de sabor, o que vem depois subiria para o lado do título. Use `fieldset { min-width: 0 }`. Com o meio a meio ligado, os dois seletores ocupam a largura do grupo, metade cada um.
- Com `prefers-reduced-motion: reduce`: o sabor e a cor trocam em 200 ms, sem giro, sem fatias subindo e sem afastar as fatias.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, avaliações, promoções nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```js
// Pizza vista de cima. Cada sabor é assado uma vez em uma imagem e depois a pizza gira e se divide sem peso.
// const pizza = criarPizza(canvas, { lado: 2048, aoAssar, aoAndar })   -> null se não houver WebGL
// aoAssar(sabor) avisa que ficou pronto; aoAndar(sabor, parte) avisa o andamento, de 0 a 1
// pizza.assar(sabor)     prepara um sabor aos poucos; devolve uma promessa
// pizza.desenhar({ centro: [x, y], raio, giro, de: [direita, esquerda], para: [direita, esquerda], troca, abre, fundo: [r, g, b] })
const ASSAR = `precision highp float;
uniform vec2 R;    // tamanho da imagem em pixels
uniform float E;   // sabor: 0 margherita, 1 calabresa, 2 quatro queijos, 3 portuguesa, 4 cogumelos
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float fb(vec2 p){ float a = 0., b = .5; for (int i = 0; i < 4; i++) { a += b * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; b *= .5; } return a; }
vec2 gira(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
vec3 cor; float alt, bri;   // cor, altura e brilho do ponto
void poe(float d, float topo, vec3 c, float b, float m){ // d < 0 dentro do ingrediente
  float a = smoothstep(m, -m, d); if (a <= 0.) return; float t = alt * .55 + topo; alt = mix(alt, max(t, alt * .7), a); cor = mix(cor, c, a); bri = mix(bri, b, a);
}
void rodela(vec2 q, float r, float k){        // calabresa
  float l = length(q) * (1. + .05 * (n(q * 30. + k * 9.) - .5)), u = l / r; vec3 c = mix(vec3(.70, .17, .07), vec3(.52, .085, .035), smoothstep(.3, .95, u));
  c = mix(c, vec3(.93, .62, .42), smoothstep(.66, .78, n(q * 85. + k * 31.)) * .75); c = mix(c, vec3(.33, .05, .025), smoothstep(.55, .85, fb(q * 26. + k * 7.)) * .6); c = mix(c, vec3(.26, .045, .02), smoothstep(.86, .99, u));
  poe(l - r, .040 + .030 * u * u * u - .012 * n(q * 40. + k), c, 1., .004);
}
void anel(vec2 q, float r, float k){          // cebola
  float a = atan(q.y, q.x), l = length(q * vec2(1., 1.22)) + .007 * sin(a * 2. + k * 20.) + .003 * sin(a * 3. + k * 9.);
  poe(abs(l - r) - .0085, .030, mix(vec3(.95, .90, .82), vec3(.62, .25, .42), smoothstep(-.002, .009, l - r)), .8, .003);
}
void azeitona(vec2 q, float r){ float l = length(q); poe(abs(l - r * .70) - r * .32, .036 * sqrt(max(1. - pow(abs(l / r - .70) / .34, 2.), 0.)) + .012, vec3(.055, .035, .05), 1.5, .003); }
void folha(vec2 q, float t, float k){         // manjericão
  q.y += .22 * q.x * q.x / t; float x = q.x / t, w = t * .50 * pow(max(1. - x * x, 0.), .62) * (1. - .28 * x); float y = q.y / max(w, .001);
  float v = smoothstep(.10, .0, abs(y)) , s = .5 + .5 * sin((x * 1.0 - abs(y) * .55) * 24.); vec3 c = mix(vec3(.075, .235, .035), vec3(.19, .40, .07), .35 * s + .5 * n(q * 22. + k)); c = mix(c, vec3(.36, .52, .17), v * .7); c = mix(c, vec3(.10, .07, .02), smoothstep(.72, 1., abs(y)) * smoothstep(.5, .8, n(q * 20. + k * 5.)) * .8);
  poe(abs(x) < 1. ? abs(q.y) - w : 1., .038 + .022 * (1. - pow(abs(abs(y) - .5) * 1.8, 2.)) + .012 * x, c, .9, .003);
}
void tomate(vec2 q, float r, float k){        // tomate-cereja cortado ao meio
  float l = length(q) / r, a = atan(q.y, q.x) + k * 6., g = smoothstep(.25, .6, abs(sin(a * 1.5))) * smoothstep(.80, .66, l) * smoothstep(.12, .3, l); vec3 c = mix(vec3(.80, .13, .045), vec3(.90, .36, .10), g); c = mix(c, vec3(.96, .78, .42), g * smoothstep(.70, .8, n(q * 120. + k))); c = mix(c, vec3(.55, .05, .02), smoothstep(.84, 1., l));
  poe(l * r - r, .040 + .018 * sqrt(max(1. - l * l, 0.)) - .010 * g, c, 1.4, .003);
}
void ovo(vec2 q, float r, float k){
  float l = length(q * vec2(1., 1.18)), y = length(q * vec2(1., 1.1) - r * .10 * vec2(sin(k * 9.), cos(k * 9.))) - r * .54; vec3 c = mix(vec3(.97, .94, .87), vec3(.90, .84, .72), smoothstep(.6, 1., l / r)); c = mix(c, mix(vec3(.97, .68, .12), vec3(.93, .54, .07), n(q * 60. + k)), smoothstep(.004, -.004, y));
  poe(l - r, .034 + .010 * smoothstep(1., .8, l / r) + .010 * smoothstep(.01, -.03, y), c, .7, .004);
}
void presunto(vec2 q, float t, float k){
  q += .010 * vec2(sin(q.y * 40. + k * 9.), cos(q.x * 38.)); vec2 b = abs(q) - vec2(t, t * .62); float d = max(b.x, b.y) + .012 * n(q * 30. + k); vec3 c = mix(vec3(.90, .52, .47), vec3(.80, .36, .33), fb(q * 24. + k)); c = mix(c, vec3(.60, .20, .13), smoothstep(-.014, .0, d) * .7);
  poe(d, .028 + .014 * sin(q.x * 32. + k * 7.) * sin(q.y * 20. + k), c, .8, .004);
}
void cogumelo(vec2 q, float t, float k){      // fatia: chapéu e pé
  float x = q.x / t, y = q.y / t, c1 = max(length(vec2(x, (y - .02) * 1.15)) - 1., -y - .10 + .28 * x * x), pe = max(abs(x) - .25 - .10 * y * y, max(y - .15, -y - .95)), d = min(c1, pe) * t;
  vec3 c = mix(vec3(.88, .77, .60), vec3(.74, .55, .35), smoothstep(.3, .7, fb(q * 18. + k))); c = mix(c, vec3(.36, .21, .11), smoothstep(.20, .02, abs(y + .02 - .26 * x * x)) * step(.20, abs(x)) * step(c1, 0.) * .8); c = mix(c, vec3(.46, .27, .14), smoothstep(-.028, .0, d) * .95); c *= .82 + .3 * n(q * 14. + k * 3.);
  poe(d, .036 + .010 * n(q * 20. + k), c, .55, .004);
}
// espalha um ingrediente em uma grade irregular; t escolhe qual
void espalha(vec2 p, float g, float t, float s, float falta, float lim){
  vec2 b = floor(p / g);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = b + vec2(float(i), float(j)); float k = h(c + s * 7.31), k2 = h(c * 1.7 + s * 3.1); if (k2 < falta) continue;
    vec2 o = (c + .5 + (vec2(h(c + s), h(c + s + 19.)) - .5) * .62) * g; if (length(o) > lim) continue; vec2 q = gira(p - o, k * 6.283);
    if (t < .5) rodela(q, .088 + .012 * k2, k); else if (t < 1.5) anel(q, .062 + .045 * k2, k); else if (t < 2.5) azeitona(q, .034); else if (t < 3.5) folha(q, .105 + .035 * k2, k);
    else if (t < 4.5) tomate(q, .058 + .012 * k2, k); else if (t < 5.5) ovo(q, .112, k); else if (t < 6.5) presunto(q, .085 + .02 * k2, k); else if (t < 7.5) cogumelo(q, .105 + .03 * k2, k);
    else if (t < 8.5) { float d = length(q * vec2(1., 1.15)) - .115 * (.8 + .4 * n(q * 9. + k * 9.)); poe(d + .02, .030 * smoothstep(.02, -.07, d), mix(vec3(.985, .955, .87), vec3(.93, .70, .36), smoothstep(.62, .85, fb(q * 15. + k * 5.)) * .7), .8, .030); }   // muçarela fresca
    else if (t < 9.5) { float d = length(q) - .021 * (.7 + .6 * k2); poe(d, .030 * sqrt(max(1. - pow(length(q) / .024, 2.), 0.)) + .01, vec3(.36, .55, .12), .8, .003); }   // ervilha
    else if (t < 10.5) { float d = length(q * vec2(.55, 1.)) - .0085 * (.6 + .9 * n(q * 130. + k * 40.)); poe(d, .010, mix(vec3(.12, .30, .05), vec3(.25, .42, .10), k), .3, .003); }   // salsinha
    else { float d = length(q * vec2(1., 1.5)) - .05 * (.6 + .8 * n(q * 24. + k * 9.)); poe(d, .026, mix(vec3(.93, .91, .82), vec3(.22, .34, .42), smoothstep(.50, .66, fb(q * 38. + k * 4.))), .5, .006); }   // gorgonzola
  }
}
float aro(vec2 p){ p = normalize(p + 1e-5); return .99 + .035 * n(p * 2.4 + 9.) + .012 * n(p * 6. + 3.); }   // a borda não é um círculo perfeito
float fs(vec2 p){ return .5 + .25 * (sin(p.x * 1.7 + 2.1 * sin(p.y * 1.1 + 1.)) + sin(p.y * 1.9 + 1.8 * sin(p.x * 1.3 + 4.))); }   // ondulação lisa, do queijo derretido
void sabor(vec2 p, float s){
  float r = length(p), e = aro(p); r /= e;
  // massa e borda
  float x = (r - .912) / .100, b = pow(max(1. - x * x, 0.), .72), bolha = fb(p * 7.), bol2 = n(p * 17. + 4.);
  vec3 c = mix(vec3(.90, .71, .46), vec3(.78, .49, .23), smoothstep(.30, .66, bolha) * .8); c = mix(c, vec3(.94, .84, .68), smoothstep(.48, .72, fb(p * 9. + 7.)) * .65); c = mix(c, vec3(.70, .40, .17), smoothstep(.5, .1, abs(x + .35)) * .35); c = mix(c, vec3(.36, .15, .05), smoothstep(.62, .78, bol2 * .6 + bolha * .55) * .9); c = mix(c, vec3(.10, .045, .025), smoothstep(.78, .90, bol2 * .62 + bolha * .55) * .85); c = mix(c, vec3(.62, .30, .09), smoothstep(.45, 1., x) * .6);
  alt = .02 + b * (.072 + .040 * bolha + .014 * bol2); cor = c; bri = .25;
  float dentro = smoothstep(.875, .835, r + .05 * (n(p * 9.) - .5)); if (dentro <= 0.) return;
  // molho e queijo
  float qj = s == 2. ? 1. : smoothstep(.835, .775, r + .10 * (fb(p * 6. + s * 5.) - .5)) * mix(1., smoothstep(.36, .46, fb(p * 5.5 + s * 11.) + .02), s == 0. ? .95 : .55);
  vec3 mo = mix(vec3(.72, .13, .035), vec3(.50, .06, .015), fb(p * 16.)); float f1 = fb(p * 8. + 20. + s), f2 = n(p * 21. + s * 3.);
  vec3 qc = mix(vec3(.975, .86, .63), vec3(.945, .76, .45), smoothstep(.3, .7, f1)); if (s == 2.) qc = mix(vec3(.95, .82, .60), vec3(.93, .68, .34), smoothstep(.35, .62, fb(p * 3.2 + 2.)));
  if (s < 2.) qc = mix(qc, vec3(.92, .54, .25), smoothstep(.45, .75, fb(p * 6. + 31.)) * .6);
  float tosta = smoothstep(.56, .70, f1 * .72 + f2 * .36); qc = mix(qc, vec3(.80, .42, .12), tosta * .75); qc = mix(qc, vec3(.48, .19, .05), smoothstep(.70, .80, f1 * .72 + f2 * .36) * .8);
  float hq = .034 + .016 * fs(p * 5. + s) + .009 * smoothstep(.45, .85, fs(p * 11. + s * 3.)) + .0012 * n(p * 70.);
  cor = mix(cor, mix(mo, qc, qj), dentro); alt = mix(alt, mix(.018 + .006 * n(p * 40.), hq, qj), dentro); bri = mix(bri, mix(1., .75, qj), dentro);
  if (s == 0.) { espalha(p, .29, 8., 2., .08, .70); espalha(p, .33, 4., 5., .32, .72); espalha(p, .31, 3., 9., .20, .70); }
  else if (s == 1.) { espalha(p, .215, 0., 3., .05, .755); espalha(p, .27, 1., 6., .18, .68); espalha(p, .36, 2., 8., .35, .70); }
  else if (s == 2.) { espalha(p, .30, 8., 4., .25, .68); espalha(p, .19, 11., 7., .42, .74); espalha(p, .13, 10., 3., .72, .74); }
  else if (s == 3.) { espalha(p, .23, 6., 2., .12, .74); espalha(p, .33, 5., 12., .10, .70); espalha(p, .27, 1., 4., .30, .68); espalha(p, .21, 2., 8., .40, .72); espalha(p, .15, 9., 6., .45, .74); }
  else { espalha(p, .235, 7., 5., .05, .74); espalha(p, .25, 7., 14., .55, .72); espalha(p, .075, 10., 3., .45, .78); }
}
vec4 pizza(vec2 p){
  if (length(p) > 1.05) return vec4(0.);
  float e = 2.4 / R.x; vec2 lz = normalize(vec2(-.62, .78));
  sabor(p + vec2(e, 0.), E); float hx = alt; sabor(p + vec2(0., e), E); float hy = alt, so = 0., z;
  for (int i = 0; i < 10; i++) { float d = (float(i) + .3 + .9 * h(gl_FragCoord.xy)) * .0068; sabor(p + lz * d, E); so = max(so, alt - d * .62); } z = so;
  sabor(p, E); float borda = aro(p);
  vec2 g = vec2(alt - hx, alt - hy) / e; g *= 1. / (1. + .55 * length(g));                       // amacia as quinas
  vec3 nn = normalize(vec3(g, 1.05)), L = normalize(vec3(-.62, .78, 1.35)), H = normalize(L + vec3(0., 0., 1.));
  float dl = max(dot(nn, L), 0.), sm = 1. - .62 * smoothstep(.0, .026, z - alt);
  vec3 o = cor * (vec3(1.12, 1.03, .92) * dl * sm + vec3(.36, .33, .34) * (.75 + .25 * nn.y)); float s = max(dot(nn, H), 0.);
  o += vec3(1., .95, .86) * bri * sm * (.34 * pow(s, 90.) + .09 * pow(s, 14.));
  o = mix(vec3(dot(o, vec3(.3, .59, .11))), o, 1.06);
  return vec4(clamp(o, 0., 1.), 1.) * smoothstep(borda, borda - 2.5 / R.x, length(p));
}
void main(){
  vec4 c = vec4(0.); for (int i = 0; i < 4; i++) { float k = float(i); c += pizza(((gl_FragCoord.xy + vec2(mod(k, 2.), floor(k * .5)) * .5 - .25) * 2. / R - 1.) * 1.06); }
  gl_FragColor = c * .25;
}
`
const MONTAR = `
precision highp float;
uniform vec2 R, C;             // tamanho do canvas e centro da pizza, em pixels
uniform float Z, G, K, S;      // raio em pixels, giro, troca de sabor e fatias separadas
uniform sampler2D P0, P1, N0, N1;  // sabores de agora e os próximos: metade direita e metade esquerda
uniform vec3 W;                // cor do fundo da página
const float FAT = .7853982;
vec2 gira(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
void main(){
  vec2 u = (gl_FragCoord.xy - C) / Z; float l = length(u - vec2(.03, -.05)), ab = S * .075;
  vec3 c = W * (1. - .42 * smoothstep(1.10 + ab, .90, l) - .16 * smoothstep(1.55, .9, l));
  vec2 p = gira(u, -G); float a = mod(atan(p.y, p.x) + 1.5707963, 6.2831853), i = floor(a / FAT), k = clamp(K * 8. - i, 0., 1.);
  float sobe = sin(k * 3.14159), m = (i + .5) * FAT - 1.5707963; vec2 d = vec2(cos(m), sin(m));
  p -= d * (ab + .11 * sobe); p /= 1. + .05 * sobe;
  float reto = dot(p, d), corte = (reto * .41421356 - abs(dot(p, vec2(-d.y, d.x)))) * .92388, px = 1.5 / Z;
  vec2 t = p / 1.06 * .5 + .5; vec4 q0 = texture2D(P0, t), q1 = texture2D(P1, t), q2 = texture2D(N0, t), q3 = texture2D(N1, t);
  vec4 q = i < 4. ? (k < .5 ? q0 : q2) : (k < .5 ? q1 : q3);
  q *= smoothstep(0., px, corte + px * .5) * step(0., reto) * step(length(p), 1.05); q.rgb *= .70 + .30 * smoothstep(0., .007, corte);
  gl_FragColor = vec4(q.rgb + c * (1. - q.a), 1.);
}`
function criarPizza(canvas, { lado = 2048, aoAssar = () => {}, aoAndar = () => {} } = {}) {
  const g = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: true }); if (!g) return null
  lado = 2 ** Math.floor(Math.log2(Math.min(lado, g.getParameter(g.MAX_TEXTURE_SIZE)))) // potência de 2, senão a imagem fica preta
  const programa = fs => {
    const p = g.createProgram()
    for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [g.FRAGMENT_SHADER, fs]]) {
      const x = g.createShader(t); g.shaderSource(x, s.trim()); g.compileShader(x); g.attachShader(p, x)
    }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p) || 'a imagem não compilou')
    const u = {}; return { p, u: n => u[n] ??= g.getUniformLocation(p, n) }
  }
  let assar, montar; try { assar = programa(ASSAR); montar = programa(MONTAR) } catch (e) { return null }
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
  const pronta = [], fila = {}, buffer = g.createFramebuffer(); let vez = Promise.resolve()
  const forno = async s => {
    const t = g.createTexture(), n = 8, b = lado / n; g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, t)
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, lado, lado, 0, g.RGBA, g.UNSIGNED_BYTE, null)
    for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_MIN_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v)
    for (let i = 0; i < n * n; i++) { // um pedaço por vez, para não travar a página
      g.bindFramebuffer(g.FRAMEBUFFER, buffer); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0)
      g.viewport(0, 0, lado, lado); g.enable(g.SCISSOR_TEST); g.scissor(i % n * b, Math.floor(i / n) * b, b, b)
      g.useProgram(assar.p); g.uniform2f(assar.u('R'), lado, lado); g.uniform1f(assar.u('E'), s); g.drawArrays(g.TRIANGLES, 0, 3)
      g.disable(g.SCISSOR_TEST); g.bindFramebuffer(g.FRAMEBUFFER, null)
      aoAndar(s, (i + 1) / (n * n)); if (i % 2) await new Promise(r => setTimeout(r, 4))
    }
    g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, t); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.bindTexture(g.TEXTURE_2D, null)
    pronta[s] = t; aoAssar(s)
  }
  return {
    pronto: s => !!pronta[s],
    assar: s => fila[s] ??= vez = vez.then(() => forno(s)),
    desenhar({ centro, raio, giro = 0, de, para = de, troca = 0, abre = 0, fundo }) {
      if (![...de, ...para].every(s => pronta[s])) return false
      g.viewport(0, 0, canvas.width, canvas.height); g.useProgram(montar.p)
      g.uniform2f(montar.u('R'), canvas.width, canvas.height); g.uniform2f(montar.u('C'), centro[0], canvas.height - centro[1])
      for (const [k, v] of [['Z', raio], ['G', giro], ['K', troca], ['S', abre]]) g.uniform1f(montar.u(k), v)
      g.uniform3fv(montar.u('W'), fundo);
      [['P0', de[0]], ['P1', de[1]], ['N0', para[0]], ['N1', para[1]]].forEach(([k, s], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, pronta[s]); g.uniform1i(montar.u(k), i) })
      g.drawArrays(g.TRIANGLES, 0, 3); return true
    },
  }
}
```
