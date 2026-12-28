Crie um site de uma página para uma padaria de bairro. O resultado precisa parecer obra de um estúdio de design premiado: a pessoa rola a página e assiste a um único pão ficar pronto, da massa crua à fatia.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

A rolagem é o tempo. A página começa às dez da noite, no escuro, com um pedaço de massa sobre a mesa. Conforme a pessoa rola, a massa descansa e cresce, recebe os cortes, entra no forno, ganha cor e sai às seis da manhã, quando a página clareia e o pão se abre. Voltar a página desfaz tudo. Aqui ninguém escolhe nada: é só olhar o tempo passar. A encomenda vem depois.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Miolo}}
- O que faz: {{faz|pães de fermentação natural, assados de madrugada em três fornadas por dia}}
- Onde: {{onde|Rua da Praia, Paraty, Rio de Janeiro}}
- Quando: {{quando|de terça a domingo, das 6h às 19h}}
- Tom: quieto e concreto, como quem trabalha enquanto os outros dormem. Frases completas, sem exclamação e sem palavras como "artesanal", "carinho", "quentinho" ou "tradição"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

O fundo muda com a hora, e a cena usa a mesma cor no uniform `W`. Passe de uma para outra aos poucos.

| `K` | Hora | Fundo |
|---|---|---|
| 0 a 0,48 | noite | Madrugada `#13161f` |
| 0,58 a 0,86 | forno | Brasa apagada `#170905` |
| 0,97 a 1 | manhã | Manhã `#dee0de` |

- Farinha `{{cor:Textos claros|#f1efe9}}`: textos sobre os fundos escuros
- Crosta `{{cor:Textos escuros e botões|#2a140b}}`: textos e botões sobre Manhã
- Crosta clara `#6a5347`: textos de apoio sobre Manhã. Sobre os fundos escuros, use Farinha com 74% de opacidade
- Contornos: a cor do texto com 18% de opacidade, 1 px

Não há cor de destaque. A brasa do forno é a única cor viva da página.

Letras do Google Fonts: `Young Serif` nos títulos e na hora, `Albert Sans` (400 e 500) nos textos, com reserva `Georgia, serif` e `system-ui, sans-serif`. Títulos com espaço entre letras de -0,025em e entrelinha entre 0,98 e 1,1. Textos com 17 px ou mais, entrelinha 1,6 e linhas de até 56 caracteres. A hora usa `font-variant-numeric: tabular-nums` e largura fixa, para não tremer.

Nada de degradê decorativo, cartão com sombra, ícone genérico, espiga de trigo desenhada, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# A madrugada

Uma seção com 820svh de altura e, dentro dela, um quadro fixo (`position: sticky; top: 0; height: 100svh; overflow: hidden`) com o canvas cobrindo tudo. `p` é quanto da seção foi rolado, de 0 a 1, e persegue a rolagem com suavidade.

- **`K`, o tempo do pão:** vai de 0 a 1 enquanto `p` vai de 0,04 a 0,84.
- **`B`, o pão aberto:** vai de 0 a 1 enquanto `p` vai de 0,87 a 0,97.
- **`G`, o giro:** de -0,25 a 0,10 enquanto `K` vai de 0 a 1. O pão quase não se mexe. Durante a abertura, `G` vai a 0.
- **`M`** é 0 durante toda a madrugada.
- **Lugar e tamanho:** em telas largas, `C = (0,50; -0,05)` e `Z = 1,28`, com o texto à esquerda. Se o pão encostar no texto ou na linha do tempo, diminua `Z` até sobrar 24 px de cada lado. Em telas mais altas que largas, `C = (0; 0,28)` e `Z = 1,10`, com o texto embaixo. Durante a abertura, o pão ocupa mais espaço: `Z` cai 22% e, em telas largas, `C.x` vai a 0,42. O texto só vai para a esquerda quando a tela tem 900 px ou mais de largura e proporção de pelo menos 13:10; nas outras, vale o arranjo de tela alta.
- **O relógio:** grande, em `Young Serif`, entre 56 e 120 px, sempre no mesmo lugar, acima do texto da etapa. Ele anda junto com `K`, de minuto em minuto, em linha reta entre os pontos da tabela abaixo. Ao voltar a página, ele volta.

| `K` | Hora | Etapa, em `h2` | Texto |
|---|---|---|---|
| 0 | 22:00 | A massa | Farinha, água, sal e o fermento que alimentamos todo dia. Nada mais. |
| 0,12 | 23:00 | O descanso | Agora é esperar. Ela cresce devagar, e é na espera que o sabor aparece. |
| 0,42 | 04:30 | O corte | Um talho comprido, com a lâmina quase deitada. É por ali que o pão vai abrir. |
| 0,55 | 04:50 | O forno | Duzentos e cinquenta graus. O vapor segura a casca enquanto ele termina de crescer. |
| 0,76 | 05:20 | A casca | O açúcar da massa escurece. A gente tira pelo som: o fundo tem que soar oco. |
| 1 | 06:00 | A manhã | Quarenta minutos de descanso, faca de serra e a porta aberta. |

- **Início (`p` de 0 a 0,05):** `h1` "{{nome|Miolo}}" em `clamp(84px, 16vw, 260px)`, em Farinha, à esquerda em telas largas e embaixo nas altas, sem cobrir a massa. Abaixo, a frase "São dez da noite. Role devagar: o pão fica pronto às seis." O título some com opacidade e dá lugar ao relógio.
- **Troca de etapa:** o texto muda com opacidade, em 300 ms, sempre no mesmo lugar. Os blocos escondidos recebem `inert`.
- **Linha do tempo:** uma linha fina com seis marcas, vertical na borda direita em telas largas e horizontal sob o menu nas altas. As marcas têm a mesma distância entre si, e o traço anda em linha reta entre uma e outra. Cada marca é um botão com o nome da etapa, que rola até o meio dela, quando a mudança já aparece no pão. Um traço mostra onde a pessoa está.
- **Temperatura:** só no forno e na casca, uma linha pequena abaixo do texto mostra a temperatura do forno, 250 graus, e a do centro do pão, que sobe de 24 a 96 graus.
- **Menu:** no topo da madrugada, sobre a imagem, sem fundo. Ele não acompanha o resto da página: nome à esquerda e, à direita, Fornadas, Pães e Encomenda. No celular, só o nome e Encomenda. A cor do texto acompanha a hora e fica sempre legível.
- **Pular:** um link discreto e visível, "Ir para as fornadas de hoje".

# O resto da página

Tudo sobre Manhã, com seções separadas por espaço (`clamp(96px, 13vw, 200px)`), não por faixas. O fim da madrugada já está nessa cor, então não há emenda.

1. **Fornadas.** Título "O que sai, e a que horas". Uma linha do dia, das 6h às 19h, com três fornadas: 6h, pão da casa, baguete e redondo; 11h, baguete e broa de milho; 16h30, pão da casa, redondo e baguete. Uma marca mostra a hora de agora, no fuso de Brasília, e uma frase diz qual é a próxima, como "A próxima sai às 11h". Depois das 16h30, na segunda-feira e fora do horário, a frase diz quando é a seguinte.
2. **Pães.** Título "Quatro pães, e só". Quatro linhas largas, separadas por contorno fino, cada uma com a imagem do pão, nome, descrição, peso e preço. As imagens saem do mesmo código, com `K = 1`, `Q = 1` e `B = 0`, cada uma desenhada uma vez e copiada para um canvas 2D. Ao passar ou focar a linha, a imagem troca, com opacidade, pela do pão aberto, também já desenhada. No toque, abre o pão da linha que estiver no meio da tela. As imagens têm proporção de 8 por 5.

   | `M` | Pão | Descrição | Peso | Preço |
   |---|---|---|---|---|
   | 0 | Pão da casa | casca grossa, talho comprido | 900 g | R$ 28 |
   | 1 | Baguete | fina, para o mesmo dia | 300 g | R$ 11 |
   | 2 | Broa de milho | fubá, casca rachada | 600 g | R$ 19 |
   | 3 | Redondo | trigo integral, corte em cruz | 800 g | R$ 26 |

   Nas imagens, `Z` é 1,25 para todos, menos a baguete, que usa 1,0. Com o pão aberto, multiplique por 0,78.
3. **Para guardar.** O título é uma frase grande, entre 30 e 56 px: "Pão de verdade dura. É só não pôr na geladeira." Abaixo, três linhas curtas: no mesmo dia, em pano, com o corte para baixo; em até quatro dias, no pano e com um minuto de forno; depois disso, em fatias, no congelador.
4. **Encomenda.** Título "Deixe separado". Lista com os quatro pães e a quantidade de cada um, de 0 a 12, com botões de mais e menos. Depois, o dia, só de terça a domingo e a partir de amanhã, e a fornada, só com as que têm todos os pães escolhidos. Se nenhuma tiver, explique qual pão impede. O horário de retirada é a hora da fornada mais vinte minutos. Nome da pessoa e total. O botão "Encomendar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita: pães, quantidades, dia, horário de retirada, nome e total.
5. **Rodapé.** Uma linha com o nome, o endereço, o horário, o ano de 2027 e o WhatsApp.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `K`, `B`, `M`, `G`, `C`, `Z`, `W` e `Q`. `W` recebe a cor do fundo, com três números de 0 a 1, sem conversão. A cena já termina nessa cor nas bordas, então o canvas não tem moldura nem degradê.
- **É uma cena pesada.** Em movimento, `Q = 0` e no máximo 760 px no maior lado (520 px em telas de toque). Se a média de 10 quadros seguidos passar de 40 ms, reduza esse limite em 25%, até o mínimo de 340 px. O limite vale só para a cena em movimento: a imagem parada nunca perde resolução por causa dele. Intervalos acima de 250 ms não entram na média, porque são pausas do navegador e não lentidão do aparelho.
- **Parada:** quando todos os valores pararem por 150 ms, desenhe um quadro com `Q = 1` e até 1.500 px no maior lado, e pare o laço.
- **Quando o laço pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada: logo depois de uma rolagem, o primeiro quadro tem tempo zero, sai igual e congelaria a cena. Recalcule os alvos a cada rolagem, toque, tecla ou redimensionamento e religue o laço.
- Um só contexto WebGL para tudo. Desenhe as imagens dos quatro pães uma por vez, quando a seção estiver perto de aparecer, e só com a madrugada fora de movimento. Depois, redesenhe a cena no mesmo instante, para não piscar.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`. O desenho reserva só aparece se o WebGL falhar.
- Redimensionar o canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- Pare de desenhar quando a madrugada sair da tela ou a aba estiver oculta.
- Sem WebGL, mostre um pão em SVG, oval, com um talho comprido, que muda de cor com `K`.
- O canvas tem `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado, sobreposto ou em cima do pão.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais. No palco, use `touch-action: pan-y`.
- Com `prefers-reduced-motion: reduce`: sem quadro fixo. As seis etapas aparecem uma abaixo da outra, cada uma com a hora, o texto e uma imagem parada, com `K` em 0, 0,30, 0,54, 0,68, 0,84 e 1. A última mostra o pão aberto.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, depoimentos nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;   // tamanho do canvas em pixels
uniform float K;  // o tempo do pão: 0 massa, .20 a .40 descanso, .42 a .52 corte, .55 a .85 forno, 1 pronto
uniform float B;  // 0 = pão inteiro, 1 = aberto, com o miolo à mostra
uniform float M;  // tipo: 0 pão da casa, 1 baguete, 2 broa de milho, 3 redondo
uniform float G;  // giro, em radianos
uniform vec2 C;   // centro do pão na tela, de -1 a 1 no menor lado
uniform float Z;  // zoom
uniform vec3 W;   // cor do fundo da página
uniform float Q;  // 1 = quadro parado, com mais detalhe; 0 = em movimento

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float n3(vec3 p){ float i = floor(p.y), f = fract(p.y); f = f * f * (3. - 2. * f); return mix(n(p.xz + i * 17.3), n(p.xz + (i + 1.) * 17.3), f); }
float fb(vec2 p){ float a = 0., b = .5; for (int i = 0; i < 4; i++) { a += b * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; b *= .5; } return a; }
vec2 gira(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float passo(float a, float b){ return smoothstep(a, b, K); }
vec2 vor(vec2 p){ vec2 i = floor(p), f = fract(p); float a = 8., b = 8.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(float(x), float(y)), o = vec2(h(i + g), h(i + g + 31.)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return vec2(a, b); }
vec3 raio(){ // tamanho do pão em cada momento
  vec3 f = M < .5 ? vec3(1.22, .72, .92) : M < 1.5 ? vec3(1.75, .40, .40) : M < 2.5 ? vec3(.92, .66, .92) : vec3(1.02, .74, 1.02);
  float cresce = passo(.12, .40), forno = passo(.57, .74); return f * mix(vec3(.80, .52, .84), vec3(1.), .62 * cresce + .38 * forno) * mix(vec3(1.), vec3(1., .86, 1.), cresce * (1. - forno));
}
vec3 F; // raio atual
// corte: x = distância com sinal até a linha do corte, y = meia abertura, z = quanto deste corte existe aqui
vec3 corte(vec2 p){
  float c = passo(.42, .52), ab = mix(.16, 1., passo(.58, .76)) * c; vec3 r = vec3(9., .01, 0.); vec2 q = p / F.xz;
  if (M < .5) {
    float x = q.x, d = p.y - .13 + .26 * x * x + .05 * x; r = vec3(d, .19 * ab * sqrt(max(1. - x * x * 1.35, 0.)) + .004, step(abs(x), .86) * smoothstep(-.9 + 1.9 * (1. - c), -.8 + 1.9 * (1. - c), -x + .0) * step(.01, c));
    float s = p.x * 4.6 + .5, i = floor(s), f = fract(s) - .5; vec2 e = vec2(f / 4.6 - (p.y + .42) * .45, p.y + .42); float g = abs(e.x) + .0; // folhas
    if (p.y < -.20 && p.y > -.62 && abs(q.x) < .62 && g < abs(r.x)) r = vec3(e.x, .030 * ab * sqrt(max(1. - pow(abs(p.y + .41) / .21, 2.), 0.)) + .003, step(.5, c) * .55);
  } else if (M < 1.5) { float s = (p.x + p.y * 1.7) * 1.75, f = fract(s) - .5; r = vec3(f * .30 + p.y * .10, .085 * ab * sqrt(max(1. - pow(abs(p.y) / .30, 2.), 0.)) + .003, step(abs(q.x), .86) * step(abs(p.y), .30) * c); }
  else if (M < 2.5) { vec2 v = vor(p * 2.7 + 3. + .25 * n(p * 5.)); r = vec3((v.y - v.x) * .30, .055 * ab * smoothstep(1., .5, length(q)) + .002, c * .8); }
  else { float a = p.x, b = p.y; float d = abs(a) < abs(b) ? a : b, l = max(abs(a), abs(b)); r = vec3(d, .13 * ab * sqrt(max(1. - pow(l / .84, 2.), 0.)) + .003, step(l, .84) * c); }
  return r;
}
float casca(vec3 p){ // a superfície de fora
  float mole = 1. - passo(.10, .34), forno = passo(.58, .80); vec3 q = p; q.y -= .26 * F.y; vec3 r = F; r.y *= .76;
  r.xz *= 1. + .07 * mole * sin(atan(p.z, p.x) * 3. + 1.) + .02 * sin(atan(p.z, p.x) * 2. + .5);
  float a = length(q / r), b = length(q / (r * r)), d = a * (a - 1.) / b; float y = -p.y + .004, k = .16; float hh = max(k - abs(d - y), 0.) / k; d = max(d, y) + hh * hh * k * .25;
  d += mole * .060 * (n3(p * 3.1 + 5.) - .5) + forno * .030 * (n3(p * 4.3) - .5) * smoothstep(.02, .3, p.y);
  if (p.y > .1) { vec3 c = corte(p.xz); float t = c.x / c.y, dentro = smoothstep(1.05, .75, abs(t)) * c.z, u = clamp(p.y / F.y, 0., 1.);
    d += dentro * min(.02 + c.y * .42, .075) * (1. - .45 * t * t) * u; if (M < .5) d -= c.z * forno * .055 * exp(-pow(abs(c.x - c.y * 1.12) / .045, 2.)) * u * smoothstep(.02, .15, c.y);
    if (M > .5 && M < 1.5) d -= c.z * forno * .020 * exp(-pow(abs(c.x - c.y * 1.1) / .03, 2.)); }
  return d;
}
const float X0 = .12; // onde o pão é aberto
vec3 metade(vec3 p){ p.x -= X0 + B * .74; p.z -= B * .22; p.xz = gira(p.xz, B * 1.12); p.x += X0; return p; }
float lado, fora; // 1 = metade da direita; distância até a casca
float mapa(vec3 p){
  if (B < .001) { lado = 0.; return fora = casca(p); }
  float a = casca(p), da = max(a, p.x - X0); vec3 q = metade(p); float b = casca(q), db = max(b, X0 - q.x);
  if (da < db) { lado = 0.; fora = a; return da; } lado = 1.; fora = b; return db;
}
float buracos(vec2 p){ p += .10 * vec2(n(p * 5.), n(p * 5. + 9.)); vec2 a = vor(p * vec2(4.2, 5.4)), b = vor(p * vec2(10., 12.) + 5.), c = vor(p * 26.);
  float g = n(p * 2.3 + 2.); return max(max(smoothstep(.40, .16, a.x) * smoothstep(.46, .62, g + .2 * h(floor(p * 4.))), smoothstep(.40, .12, b.x) * .75 * smoothstep(.25, .5, n(p * 4. + 7.))), smoothstep(.42, .15, c.x) * .38); }
vec3 cena(vec2 px){
  vec2 u = ((px * 2. - R) / min(R.x, R.y) - C) / Z; F = raio();
  float noite = 1. - passo(.50, .60), manha = passo(.86, .98), fogo = passo(.50, .60) * (1. - manha);
  vec3 o = vec3(0., 3.75, 4.5), alvo = vec3(.30 * B, .26, 0.), w = normalize(alvo - o), ux = normalize(cross(w, vec3(0., 1., 0.))), uy = cross(ux, w), d = normalize(w * 3.1 + ux * u.x + uy * u.y);
  vec3 ro = o; ro.xz = gira(ro.xz, G); vec3 rd = d; rd.xz = gira(rd.xz, G);
  // a mesa, que se dissolve no fundo da página
  float t = 0.; bool ok = false; float tm = -ro.y / rd.y; vec3 m = ro + rd * tm; t = 3.4; float e = 0.;
  for (int i = 0; i < 110; i++) { e = mapa(ro + rd * t); if (e < .0008) { ok = true; break; } t += e * .62; if (t > tm + .05 || t > 9.) break; }
  vec3 L = normalize(mix(mix(vec3(-.55, .75, .42), vec3(.80, .34, -.10), fogo), vec3(-.80, .62, .10), manha)); L.xz = gira(L.xz, G);
  vec3 cl = mix(mix(vec3(1.25, 1.02, .78), vec3(1.75, .72, .20), fogo), vec3(1.42, 1.32, 1.18), manha), am = mix(mix(vec3(.26, .27, .34), vec3(.40, .13, .045), fogo), vec3(.50, .52, .56), manha);
  if (!ok) {
    vec3 c = W; float sh = 1., k = .03; vec3 p = vec3(m.x, .0, m.z); float r = length(p.xz / vec2(2.5, 2.1));
    for (int i = 0; i < 26; i++) { float s = mapa(p + L * k); sh = min(sh, 5. * s / k); if (sh < .01) break; k += clamp(s * .8, .03, .25); if (k > 3.) break; }
    float oc = clamp(mapa(p + vec3(0., .16, 0.)) / .16, 0., 1.) * clamp(.25 + mapa(p + vec3(0., .5, 0.)) / .5, 0., 1.); sh = mix(1., smoothstep(0., 1., clamp(sh, 0., 1.)), .60) * mix(.42, 1., oc);
    float fa = smoothstep(.50, .74, fb(p.xz * 2.4 + 8.) + .20 * n(p.xz * 34.) - .10 * r) * smoothstep(1.25, .35, r) * (.55 + .45 * n(p.xz * 90.)); // farinha na mesa
    c = mix(c, vec3(.93, .91, .88) * (cl * .55 + am), fa * mix(.62, .40, manha) * (1. - .75 * fogo));
    c += fogo * vec3(.62, .20, .04) * exp(-1.6 * length((p.xz - gira(vec2(1.5, -.3), G)) * vec2(.7, 1.)));
    return c * mix(1., sh, smoothstep(2.1, .6, r));
  }
  vec3 p = ro + rd * t; mapa(p); float ld = lado, ex = fora; vec3 q = ld > .5 ? metade(p) : p; bool corta = B > .001 && ex < -.004;
  vec2 E = vec2(.0022, 0.); vec3 N = normalize(vec3(mapa(p + E.xyy) - mapa(p - E.xyy), mapa(p + E.yxy) - mapa(p - E.yxy), mapa(p + E.yyx) - mapa(p - E.yyx)));
  float assa = passo(.60, .84), sh = 1., k = .03; for (int i = 0; i < 30; i++) { float s = mapa(p + N * .01 + L * k); sh = min(sh, 7. * s / k); if (sh < .01) break; k += clamp(s * .7, .02, .2); if (k > 2.5) break; } sh = smoothstep(0., 1., clamp(sh, 0., 1.));
  float oc = 0., ww = 1.; for (int i = 1; i < 6; i++) { float r = float(i) * .06; oc += (r - min(mapa(p + N * r), (p + N * r).y + .02)) * ww; ww *= .65; } oc = clamp(1. - 1.6 * oc, 0., 1.);
  vec3 c; float br = 0.;
  if (corta) {
    vec2 s = vec2(q.z, q.y); float b = buracos(s), bx = buracos(s + vec2(.008, 0.)) - b, by = buracos(s + vec2(0., .008)) - b; vec3 t1 = vec3(0., 0., 1.), t2 = vec3(0., 1., 0.); if (ld > .5) t1.xz = gira(t1.xz, -B * 1.12);
    N = normalize(N + (t1 * bx + t2 * by) * 1.5); c = mix(vec3(.95, .86, .69), vec3(.90, .77, .56), fb(s * 6.)); if (M > 1.5 && M < 2.5) c = mix(vec3(.95, .76, .34), vec3(.90, .66, .24), fb(s * 6.));
    c *= 1. - vec3(.38, .46, .56) * b; c = mix(c, vec3(.86, .60, .30), smoothstep(-.10, -.035, ex) * .55); c = mix(c, vec3(.40, .18, .06), smoothstep(-.040, -.012, ex)); sh = mix(sh, 1., .25);
  } else {
    vec3 k3 = corte(q.xz); float u2 = clamp(q.y / F.y, 0., 1.), t2 = abs(k3.x) / k3.y, dentro = smoothstep(1.08, .80, t2) * step(.01, k3.z) * smoothstep(.12, .2, q.y) * k3.z;
    float mm = fb(q.xz * 3.2 + q.y * 2.), fino = fb(q.xz * 13. + q.y * 9.); vec3 cru = mix(vec3(.88, .80, .65), vec3(.94, .88, .76), mm);
    float tom = assa * (.52 + .42 * mm + .35 * (fino - .5) + .26 * smoothstep(.3, 1., u2) - .10 * smoothstep(.35, .0, u2));
    vec3 co = mix(cru, vec3(.90, .66, .34), smoothstep(.0, .30, tom)); co = mix(co, vec3(.72, .38, .13), smoothstep(.28, .58, tom)); co = mix(co, vec3(.42, .175, .055), smoothstep(.56, .84, tom)); co = mix(co, vec3(.20, .075, .03), smoothstep(.84, 1.05, tom));
    if (M > 1.5 && M < 2.5) co = mix(co, vec3(.86, .56, .16), .5 * assa);
    float borda = smoothstep(.20, .0, abs(t2 - 1.10)) * k3.z * step(.03, k3.y); co = mix(co, vec3(.17, .065, .025), borda * assa * .75);
    vec3 pest = mix(vec3(.78, .69, .54), mix(vec3(.88, .69, .45), vec3(.76, .47, .23), smoothstep(.3, .7, fb(vec2(q.x * 5., k3.x * 34.)))), assa); co = mix(co, pest, dentro);
    // farinha: os anéis do cesto onde a massa descansou
    float rr = length(q.xz / F.xz), an = smoothstep(.10, .75, .5 + .5 * sin(rr * (M < 1.5 && M > .5 ? 9. : 47.) + 2.2 * n(q.xz * 2.6))), po = .55 + .45 * n(q.xz * 60. + q.y * 40.);
    float fl = passo(.34, .42) * smoothstep(.16, .42, u2) * (1. - dentro) * po * (M > 1.5 && M < 2.5 ? smoothstep(.35, .55, fino) : an * smoothstep(.30, .62, mm + .30 * fino)) * mix(.75, .66, assa) * (1. - borda * assa);
    co = mix(co, vec3(.95, .92, .86), fl); c = co; br = (1. - fl) * mix(.55 * (1. - passo(.2, .4)) + .06, .16, assa) * (1. - dentro);
    vec3 v = vec3(n3(q * 46.), n3(q * 46. + 9.), n3(q * 46. + 21.)) - .5; N = normalize(N + v * mix(.08, .34, assa) * (1. + dentro));
  }
  vec3 V = -rd, H = normalize(L + V); float dl = max(dot(N, L), 0.); vec3 r = cl * dl * sh * 1.05 + am * (.45 + .55 * N.y) * oc + cl * .10 * oc;
  r += fogo * vec3(.75, .24, .05) * oc * (.35 + .65 * max(dot(N, normalize(vec3(-.6, .1, .3))), 0.)) * .5; r += vec3(.9, .5, .25) * .10 * max(-N.y, 0.);
  vec3 o2 = c * r + cl * sh * br * (pow(max(dot(N, H), 0.), 50.) * .9 + .35 * pow(max(dot(N, H), 0.), 9.));
  return o2 / (1. + max(o2 - .72, 0.) * .75);
}
void main(){
  vec2 f = gl_FragCoord.xy; vec3 c = cena(f); if (Q > .5) c = (c + cena(f + vec2(.5, .25)) + cena(f + vec2(.25, -.5))) / 3.;
  gl_FragColor = vec4(clamp(c, 0., 1.) + (h(f) - .5) * .010, 1.);
}
```
