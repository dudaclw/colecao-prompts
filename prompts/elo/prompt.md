Crie um site de uma página para uma joalheria que faz anéis em par. O resultado precisa parecer obra de um estúdio de design premiado: um objeto lindo no centro, quase nada em volta, tipografia impecável.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

Dois anéis de prata flutuam separados. Conforme a pessoa rola a página, um deles se abre, recebe o outro e se fecha: viram um elo. Ela pode girar os anéis com o dedo ou o mouse, trocar o modelo e gravar duas iniciais no metal. O pedido já sai pronto para o WhatsApp.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Elo}}
- O que faz: {{faz|anéis de prata 950 feitos em par, à mão, um par por vez}}
- Onde: {{onde|ateliê em Tiradentes, Minas Gerais, com envio para todo o Brasil}}
- Tom: íntimo e exato. Frases completas, sem exclamação e sem palavras como "exclusivo", "luxo" ou "único"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

- Gelo `#e4e5e8`: fundo da página
- Névoa `#f1f1f3`: superfícies, usado pouco
- Grafite `{{cor:Textos e botões|#15161a}}`: textos e botões
- Chumbo `{{cor:Textos de apoio|#565962}}`: textos de apoio
- Contornos: grafite com 16% de opacidade, 1 px

Não há cor de destaque. O brilho do metal é o destaque.

Letra única, do Google Fonts: `Hanken Grotesk`, nos pesos 300, 400 e 500, com reserva `system-ui, sans-serif`. Títulos em 300, com espaço entre letras de -0,045em e entrelinha entre 0,95 e 1,05. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 58 caracteres.

Nada de degradê decorativo, cartão com sombra, ícone genérico, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# O palco

Uma seção com 520svh de altura e, dentro dela, um quadro fixo (`position: sticky; top: 0; height: 100svh; overflow: hidden`) com o canvas cobrindo tudo. Há um só canvas para as três cenas. A cena depende de quanto da seção foi rolado.

| Trecho da rolagem | Cena | K | U | G (giro de base) | Z em tela larga | Z em tela alta |
|---|---|---|---|---|---|---|
| 0 a 45% | Encontro | 0 a 1 | 0 | de (-0.75, 0.42) a (-0.5, 0.45) | de 0.62 a 0.95 | de 0.52 a 0.72 |
| 45 a 72% | Modelos | 1 | 0 | (-0.35, 0.5) | 0.95 | 0.72 |
| 72 a 100% | Gravação | 1 | 1 | (0.0, 1.22) | 1.25 | 0.95 |

- **Suavização:** todos os valores perseguem o alvo a cada quadro, sem trancos. A troca de `U` acontece com o canvas em opacidade 0, numa transição de 220 ms para sumir e 320 ms para voltar.
- **Posição (`C`):** em telas largas, `vec2(0.42, 0.10)`, à direita do texto. Em telas mais altas que largas, `vec2(0.0, 0.50)`, na metade de cima. O texto só vai para a esquerda quando a tela tem 900 px ou mais de largura e proporção de pelo menos 13:10; nas outras, vale o arranjo de tela alta.
- **Texto das cenas:** os três blocos ficam no mesmo lugar, e só o da cena atual aparece, com transição de opacidade de 300 ms. Em telas largas, à esquerda, alinhado à margem `clamp(20px, 4vw, 64px)`, com largura máxima de 460 px. Em telas altas, na metade de baixo, sem encostar nos anéis. O bloco escondido recebe `inert`.
- **Menu:** no topo, sobre a imagem, sem fundo: nome à esquerda e, à direita, Modelos, Gravação e Pedido. No celular, só o nome e Pedido. Os links Modelos e Gravação rolam até o meio do trecho de cada cena.

## Cena 1, Encontro

- `h1` "{{nome|Elo}}" em `clamp(88px, 17vw, 280px)`, peso 300. É a única palavra enorme da página. Em telas largas pode passar por trás dos anéis, mas não por baixo do texto.
- Frase: "Dois anéis de prata, feitos um para o outro."
- Texto de apoio: "Role devagar e veja como eles se encontram."
- Botão "Escolher o par", em pílula grafite com texto claro, 56 px de altura, leva à cena Modelos.

## Cena 2, Modelos

- Título `h2`: "Três jeitos de ser par".
- Três opções em lista, feitas com `input type="radio"` e `label`, cada linha com nome, descrição e preço, separadas por contorno fino. Ao escolher, `F` muda aos poucos, em 700 ms, e os anéis dão um giro curto.
  - Fio, "fino, quase não pesa", R$ 780 o par, `F = (0.055, 0.055, 0.0)`
  - Meia-lua, "redondo por fora, liso por dentro", R$ 1.140 o par, `F = (0.10, 0.17, 0.0)`, escolhido ao abrir
  - Bruto, "largo, com as marcas do martelo", R$ 1.460 o par, `F = (0.12, 0.28, 1.0)`

## Cena 3, Gravação

- Título `h2`: "Escreva as iniciais".
- Um campo de texto com rótulo visível "Suas iniciais", limite de 7 caracteres, valor inicial "A & M". Aceita letras com acento, espaço, "&", "+" e ponto. O que a pessoa digita aparece gravado no metal na hora.
- Para caber as letras, nesta cena a meia largura do anel (`F.y`) é no mínimo 0.22.
- Texto: "A gravação é feita à mão, do lado de fora, com meio milímetro de profundidade."
- Resumo do pedido em uma linha, atualizado sozinho: modelo, iniciais e preço. Botão "Continuar o pedido", que leva à seção Pedido.

## Como a pessoa gira os anéis

- Arrastar na horizontal ou na vertical com o mouse soma ao giro de base. Ao soltar, os anéis continuam por inércia e voltam devagar ao giro de base em cerca de 2 segundos.
- No toque, use `touch-action: pan-y`: o arraste horizontal gira, e o vertical rola a página normalmente.
- Limite o giro vertical a 0,6 radiano para cada lado.
- Um botão discreto "Girar os anéis" gira 45 graus a cada toque. Com o foco nele, as setas do teclado também giram: esquerda e direita para os lados, para cima e para baixo na vertical, 15 graus por vez, sem rolar a página.
- Em telas largas, esse botão fica no canto inferior direito do quadro. Em telas altas, vira um botão redondo de 44 px, só com uma seta circular desenhada em SVG e `aria-label="Girar os anéis"`, no canto direito, logo abaixo do menu. Ele nunca pode cobrir os anéis, as iniciais gravadas ou o texto.
- O cursor sobre os anéis é `grab` e, durante o arraste, `grabbing`.

# O resto da página

Tudo sobre Gelo, com seções separadas por espaço (`clamp(96px, 13vw, 200px)`), não por faixas.

1. **Como são feitos.** Uma frase grande, entre 30 e 60 px: "Cada par sai da mesma barra de prata. Por isso os dois envelhecem com a mesma cor." Abaixo, quatro etapas reais em linhas largas: fundir (1 dia), forjar (3 dias), ajustar (1 dia) e gravar (1 dia), cada uma com uma frase.
2. **Medidas.** Título "Qual é o seu número". Um controle deslizante (`input type="range"`) de 10 a 30 mostra um círculo desenhado em SVG no diâmetro interno do anel, com o número e o diâmetro em milímetros. Use a conta da medida brasileira: circunferência interna em mm = número + 40; diâmetro = circunferência dividida por 3,1416. Escreva que o desenho é uma referência, porque o tamanho na tela varia, e que o ateliê envia um medidor de papel sem custo.
3. **Pedido.** Título "Seu par". Formulário curto: modelo (já escolhido), iniciais (já preenchidas), número do primeiro anel, número do segundo anel. O modelo e as iniciais ficam sincronizados com as cenas acima, nos dois sentidos. O botão "Enviar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita, contendo tudo o que foi escolhido e o preço. Prazo: seis dias úteis de ateliê, mais o envio.
4. **Perguntas.** Quatro perguntas com `<details>`: ajuste de tamanho, prata que escurece, comprar um anel só e troca. Não prometa garantias, brindes ou prazos que não estejam neste pedido. Sobre a troca, diga que compras pela internet podem ser devolvidas em até 7 dias depois de recebidas.
5. **Rodapé.** Uma linha com o nome, a cidade, o ano de 2027 e o WhatsApp.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `G`, `C`, `Z`, `K`, `U`, `F`, `Q` e `L`.
- **Economia:** desenhe só quando algum valor mudar. Em movimento, `Q = 0` e resolução com `devicePixelRatio` limitado a 1,25. Quando tudo parar por 120 ms, desenhe um último quadro com `Q = 1` e `devicePixelRatio` limitado a 2, e pare o laço. No máximo 1.800 px no maior lado.
- **Quando o laço pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada: logo depois de uma rolagem, o primeiro quadro tem tempo zero, sai igual e congelaria a cena. Recalcule os alvos a cada rolagem, toque, tecla ou redimensionamento e religue o laço.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`. O desenho reserva em SVG só aparece se o WebGL falhar.
- Redimensionar o canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- **Textura `L`:** canvas 2D de 512 x 128, fundo preto, iniciais em branco no centro, `Hanken Grotesk` 500, com 92 px ou menos, até caber em 440 px de largura. Envie com `UNPACK_FLIP_Y_WEBGL` ligado, filtro `LINEAR` e `CLAMP_TO_EDGE`. Espere a letra carregar e desenhe de novo. Atualize a cada tecla.
- O fundo da cena já combina com a página, mas a borda de baixo do quadro precisa terminar em Gelo: use um degradê curto sobre o fim do canvas, invisível como efeito.
- Pare de desenhar quando o palco sair da tela ou a aba estiver oculta.
- Sem WebGL, mostre dois anéis entrelaçados em SVG no mesmo lugar.
- O canvas tem `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado, sobreposto ou em cima dos anéis de forma ilegível.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais.
- Com `prefers-reduced-motion: reduce`: o palco vira três blocos comuns, um abaixo do outro, sem quadro fixo. O canvas fica no primeiro, com os anéis encaixados e parados. Modelos e iniciais continuam mudando a imagem, sem transição.
- A rolagem até uma seção não pode esconder o título.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;       // tamanho do canvas em pixels
uniform vec2 G;       // giro em radianos: x = para os lados, y = para cima
uniform vec2 C;       // deslocamento da cena na tela
uniform float Z;      // zoom: 1 = normal
uniform float K;      // 0 = anéis separados, 1 = encaixados
uniform float U;      // 1 = mostra só o anel que recebe a gravação
uniform vec3 F;       // forma: meia espessura, meia largura, martelado (0 a 1)
uniform float Q;      // 1 = quadro parado, com bordas suavizadas; 0 = em movimento
uniform sampler2D L;  // iniciais em branco sobre preto, 512 x 128

mat3 giro;
float solo;

float h(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float bat(vec3 p){                       // marcas de martelo
  vec3 i = floor(p), f = fract(p); float m = 0.;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(x, y, z); vec3 v = g + .2 + .6 * vec3(h(i + g), h(i + g + 7.), h(i + g + 13.)) - f; m += exp(-9. * dot(v, v)); }
  return -log(m + .0001) / 9.;
}
float faixa(vec2 q){                     // corte do anel, com cantos macios
  float c = min(F.x, F.y) * .92; vec2 a = abs(q) - F.xy + c;
  return length(max(a, 0.)) + min(max(a.x, a.y), 0.) - c;
}
float anelA(vec3 p){ return faixa(vec2(length(p.xy) - 1., p.z)); }
float anelB(vec3 p, float abre){         // anel com uma abertura voltada para o outro
  vec2 q = vec2(-p.x, abs(p.z));
  float an = atan(q.y, q.x);
  float r = length(p.xz);
  if (abre < .002 || an > abre) return faixa(vec2(r - 1., p.y));
  vec2 e = vec2(cos(abre), sin(abre));   // ponta arredondada
  vec3 w = vec3(dot(q, e) - 1., p.y, dot(q, vec2(-e.y, e.x)));
  return length(vec3(max(abs(w.xy) - F.xy * .5, 0.), w.z)) - min(F.x, F.y) * .55;
}
float mapa(vec3 p){
  p = giro * p;
  float vai = smoothstep(.16, .80, K), sep = mix(3.0, 1., vai);
  float abre = .62 * smoothstep(0., .18, K) * (1. - smoothstep(.82, 1., K));
  float a = anelA(p + vec3(sep * .5 * (1. - solo), 0., 0.));
  if (solo > .5) return a;
  return min(a, anelB(p - vec3(sep * .5, 0., 0.), abre));
}
vec3 normal(vec3 p){ vec2 e = vec2(.0012, -.0012);
  return normalize(e.xyy * mapa(p + e.xyy) + e.yyx * mapa(p + e.yyx) + e.yxy * mapa(p + e.yxy) + e.xxx * mapa(p + e.xxx)); }

float luzbox(vec3 d, vec3 c, vec3 x, vec3 y, vec2 t, float s){ // painel de luz do estúdio
  float k = dot(d, c); if (k <= 0.) return 0.; vec2 q = abs(vec2(dot(d, x), dot(d, y)) / k) - t;
  return smoothstep(s, -s, max(q.x, q.y));
}
vec3 estudio(vec3 d){
  vec3 c = mix(vec3(.40, .405, .425), vec3(.84, .85, .87), smoothstep(-.75, .6, d.y));
  c = mix(c, vec3(.05, .052, .062), smoothstep(.17, .03, abs(d.y - .10 + .12 * d.x)) * .90);
  c += vec3(1.5, 1.5, 1.48) * luzbox(d, normalize(vec3(-.5, .9, .5)), normalize(vec3(.87, .48, 0.)), normalize(vec3(-.24, .43, -.87)), vec2(.62, .34), .07);
  c += vec3(1.15, 1.17, 1.22) * luzbox(d, normalize(vec3(.95, .15, .45)), normalize(vec3(-.43, 0., .9)), vec3(0., 1., 0.), vec2(.13, .85), .04);
  c += vec3(.95, .90, .84) * luzbox(d, normalize(vec3(-.9, -.05, .55)), normalize(vec3(.52, 0., .85)), vec3(0., 1., 0.), vec2(.07, .9), .03);
  return c;
}
float marcha(vec3 o, vec3 d, float fim, out float perto){
  float t = 0.; perto = 9.;
  for (int i = 0; i < 90; i++) { float m = mapa(o + d * t); perto = min(perto, m / max(t, .1)); if (m < .0007) return t; t += m * .88; if (t > fim) break; }
  return -1.;
}
float grava(vec2 q){ return texture2D(L, q).r * step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.); }

vec3 metal(vec3 p, vec3 d){
  vec3 n = normal(p); float corte = 0.;
  vec3 m = giro * p;
  if (F.z > .01) { vec3 e = vec3(.02, 0., 0.); float b = bat(m * 3.4);
    vec3 gb = vec3(bat((m + e.xyy) * 3.4) - b, bat((m + e.yxy) * 3.4) - b, bat((m + e.yyx) * 3.4) - b) / .02; n = normalize(n + (gb * giro) * .05 * F.z); }
  if (solo > .5) {                       // gravação na face de fora
    float r = length(m.xy), ang = atan(m.x, -m.y);
    if (r > 1.) { vec2 q = vec2(ang * 1. / (F.y * 6.4) + .5, m.z / (F.y * 1.6) + .5), e = vec2(1. / 256., 1. / 64.);
      corte = grava(q); vec2 g = vec2(grava(q + vec2(e.x, 0.)) - grava(q - vec2(e.x, 0.)), grava(q + vec2(0., e.y)) - grava(q - vec2(0., e.y)));
      vec3 tg = vec3(cos(ang), sin(ang), 0.) * giro, ax = vec3(0., 0., 1.) * giro; n = normalize(n + (tg * g.x + ax * g.y) * .55); }
  }
  vec3 r = reflect(d, n); float lx; float t = marcha(p + n * .012, r, 5., lx); vec3 c;
  if (t > 0.) { vec3 p2 = p + n * .012 + r * t, n2 = normal(p2); c = estudio(reflect(r, n2)) * .74; } else c = estudio(r) * mix(.62, 1., smoothstep(0., .10, lx));
  float f = pow(1. - max(dot(n, -d), 0.), 5.);
  c *= mix(vec3(.90, .905, .92), vec3(1.), f);
  return mix(c, c * .30, corte * .8);
}
vec3 fundo(vec2 u){ return mix(vec3(.800, .806, .822), vec3(.915, .918, .925), smoothstep(-1.1, .9, u.y + .25 * u.x)); }

vec3 cor(vec2 px){
  vec2 s = (px * 2. - R) / min(R.x, R.y), u = (s - C) / Z;
  vec3 o = vec3(0., 0., 7.), d = normalize(vec3(u, -3.6)), c = fundo(s);
  if (d.y < 0.) {                        // sombra suave no chão
    float t = (-1.75 - o.y) / d.y; vec3 p = o + d * t; float sh = 2., k = .15;
    if (abs(p.x) < 5. && abs(p.z) < 4.) for (int i = 0; i < 18; i++) { float m = mapa(p + vec3(-.12, 1., .10) * k); sh = min(sh, .5 + 1.6 * m / k); k += .19; }
    c *= mix(.72, 1., smoothstep(.35, 1.15, sh));
  }
  float perto, q = dot(o, d), e = q * q - dot(o, o) + 8.5;
  if (e > 0.) { float ini = max(-q - sqrt(e), 0.); float t = marcha(o + d * ini, d, 7., perto);
    if (t > 0.) { vec3 m = metal(o + d * (ini + t), d); m = m / (1. + max(m - .82, 0.) * .55); c = pow(m, vec3(.88)); } }
  return c;
}

void main(){
  solo = U;
  float a = G.x, b = G.y, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b);
  giro = mat3(ca, 0., -sa, 0., 1., 0., sa, 0., ca) * mat3(1., 0., 0., 0., cb, sb, 0., -sb, cb);
  vec2 f = gl_FragCoord.xy; vec3 c = cor(f + vec2(-.125, -.375));
  if (Q > .5) c = (c + cor(f + vec2(.375, -.125)) + cor(f + vec2(.125, .375)) + cor(f + vec2(-.375, .125))) * .25;
  c += (h(vec3(f, 1.)) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}
```
