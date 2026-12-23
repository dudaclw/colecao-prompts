Crie um site de uma página para um escritório de arquitetura que projeta casas a partir da luz do sol. O resultado precisa parecer obra de um estúdio de design premiado: uma imagem que a pessoa queira ficar olhando, tipografia impecável e muito espaço.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

A pessoa escolhe a hora do dia e o sol obedece. Um controle vai das 6h às 18h: a luz entra por um lado da galeria, atravessa o teto ao meio-dia e volta dourada pelo outro. A página inteira acompanha, de clara a escura.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Vão}}
- O que faz: {{faz|escritório de arquitetura que projeta casas, reformas e interiores a partir da luz natural}}
- Onde: {{onde|Pirenópolis, Goiás, com obras em todo o Centro-Oeste}}
- Tom: sereno e concreto, como quem mostra uma casa. Frases completas, sem exclamação e sem palavras como "exclusivo", "sonho" ou "conceito"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

A página tem duas versões, e a hora decide qual aparece. Guarde as cores em variáveis CSS.

| | Dia, das 6h às 16h59 | Entardecer, das 17h às 18h |
|---|---|---|
| Fundo | Cal {{cor:Fundo de dia|#efe6da}} | Sombra {{cor:Fundo do entardecer|#2b2622}} |
| Texto | Sombra `#2b2622` | Cal `#efe6da` |
| Texto de apoio | `#5f554c` | `#c9bbaa` |
| Botão | fundo Sombra, texto Cal | fundo Cal, texto Sombra |

A troca entre as versões é uma transição de 700 ms em fundo, texto e contornos. Em qualquer momento parado, o texto tem contraste de pelo menos 4,5:1. Contornos: cor do texto com 18% de opacidade, 1 px.

Um único destaque, Barro {{cor:Destaque|#b9805f}}, só no controle da hora e em detalhes gráficos, nunca em texto pequeno.

Letras do Google Fonts: `Instrument Serif` (400) nos títulos e `Instrument Sans` (400 e 500) nos textos, com reserva `Georgia, serif` e `system-ui, sans-serif`. Títulos com espaço entre letras de -0,02em e entrelinha entre 0,98 e 1,08. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 60 caracteres.

Nada de degradê decorativo, cartão com sombra, ícone genérico, palavra em itálico ou em outra cor no meio do título, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# A abertura

Ocupa 100svh, com no mínimo 600 px. A imagem e o texto ficam lado a lado, nunca um sobre o outro.

- **Em telas largas** (900 px ou mais de largura, e mais largas que altas): o canvas ocupa os 62% da direita, do topo à base, encostado nas bordas da tela. O texto fica nos 38% da esquerda, com margem de `clamp(20px, 3vw, 48px)`.
- **Nas outras telas:** o canvas ocupa a parte de cima, com 52svh, e o texto fica embaixo.
- **Menu:** no topo da coluna de texto: o nome à esquerda e, à direita, Projetos, Planta e Contato. Se não couber, só o nome e Contato.
- **Título:** `h1` "Casas que guardam a luz da tarde", em `clamp(44px, 5.4vw, 92px)`, alinhado à base da coluna, sem cortar palavras.
- **Frase:** "Antes da primeira parede, estudamos por onde o sol entra." E um botão em pílula, "Ver as casas", com 56 px de altura.
- **Controle da hora:** um `input type="range"` de 6 a 18, com passo de 0,25, sobreposto à base da imagem, a 24 px das bordas dela. Fica dentro de uma faixa sólida na cor de fundo da página, com 72 px de altura. A faixa tem a hora em `Instrument Serif` 32 px ("16h15"), a linha com o cursor em Barro e um botão de tocar e pausar, de 44 px, que faz o dia passar sozinho em 24 segundos.
- **Leitura da hora:** `aria-label="Hora do dia"` e `aria-valuetext` por extenso, como "16 horas e 15 minutos, fim da tarde". As setas do teclado mudam 15 minutos.
- **Ao carregar:** a hora anda de 6h a 15h30 em 3,5 segundos, com desaceleração suave, e para. Se a pessoa mexer antes, ela manda.
- **Olhar:** com o mouse sobre a imagem, `V` acompanha a posição dele, de -1 a 1, com suavidade. No toque, `V` fica em zero e a rolagem funciona normalmente.
- **Avanço:** conforme a abertura sai da tela, `A` vai de 0 a 0,45. A pessoa sente que entrou na galeria.

# O resto da página

Seções separadas por espaço (`clamp(96px, 13vw, 200px)`), sem faixas de outra cor. Todas seguem a versão de dia ou de entardecer.

1. **Quatro casas.** Título "Cada casa tem a sua hora". Uma lista com quatro linhas largas, cada uma com nome, lugar, área e a hora em que a casa fica mais bonita:
   - Casa do Poço, Alto Paraíso, 210 m², 7h30
   - Casa Varanda, Pirenópolis, 340 m², 10h
   - Casa Pátio, Brasília, 280 m², 12h
   - Casa Poente, Cidade de Goiás, 190 m², 17h30

   Cada linha é um `button` com `aria-pressed`. Ao lado da lista, em telas largas, ou acima dela, nas outras, fica uma segunda imagem da galeria, na proporção 4:3. Escolher uma casa leva a hora dessa imagem até a hora da casa em 1,2 segundo e mostra uma frase sobre como a luz entra ali. Essa escolha não muda a hora da página.
2. **Planta.** Título "Acenda um cômodo". Uma planta baixa em SVG, desenhada com linhas finas e bem proporcionada: sala, cozinha, varanda, dois quartos, banho e um pátio no centro, com portas, janelas e o norte indicado. Cada cômodo é um botão acessível. Passar o mouse, tocar ou focar acende o cômodo com Barro a 30% e mostra ao lado o nome, a área e o horário de sol. A Sala começa acesa.
3. **Como trabalhamos.** Uma frase grande, entre 30 e 60 px: "Passamos um dia inteiro no terreno, do nascer ao pôr do sol, antes de desenhar." Abaixo, quatro etapas em linhas com nome, duração e uma frase: visita ao terreno (1 dia), estudo de luz (3 semanas), projeto (4 meses), obra acompanhada (até o fim).
4. **Contato.** Título "Conte onde fica o seu terreno". Formulário curto: cidade, o que a pessoa quer fazer (casa nova, reforma ou interiores) e área aproximada. O botão "Enviar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita.
5. **Rodapé.** Uma linha com o nome, a cidade, o ano de 2027 e o WhatsApp.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `H`, `V`, `A` e `Q`.
- **Dois lugares, um só contexto:** use um único contexto WebGL fora da página e copie o resultado para dois canvas 2D com `drawImage`, logo depois de desenhar, no mesmo quadro.
- **Economia:** desenhe só o que está visível e só quando algum valor mudar. Em movimento, `Q = 0` e no máximo 900 px no maior lado. Quando tudo parar por 150 ms, desenhe um último quadro com `Q = 1` e até 1.600 px no maior lado, e pare o laço.
- **Quando o laço pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada: logo depois de uma rolagem, o primeiro quadro tem tempo zero, sai igual e congelaria a cena. Recalcule os alvos a cada rolagem, toque, tecla ou redimensionamento e religue o laço.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`. O desenho reserva em SVG só aparece se o WebGL falhar.
- **Adaptação:** se a média de 10 quadros seguidos em movimento passar de 40 ms, reduza o limite em movimento para 560 px.
- Redimensionar um canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- Suavize `H`, `V` e `A` a cada quadro. A hora nunca pode saltar, nem com clique na linha do controle.
- Pare tudo quando a aba estiver oculta.
- Sem WebGL, mostre no lugar um desenho em SVG com três arcos e um sol, que acompanha a hora de forma simples.
- Os canvas têm `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. O título, a frase e o controle da hora aparecem na primeira tela.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais. O controle da hora usa `touch-action: pan-y`.
- Com `prefers-reduced-motion: reduce`: a página abre parada às 15h30, sem o botão de tocar, `V` e `A` ficam em zero e a hora muda sem transição.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, clientes, depoimentos nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;   // tamanho do canvas em pixels
uniform float H;  // hora do dia, de 6.0 a 18.0
uniform vec2 V;   // olhar: x para os lados, y para cima, de -1 a 1
uniform float A;  // avanço pelo corredor: 0 = entrada, 1 = fundo
uniform float Q;  // 1 = quadro parado, com bordas suavizadas; 0 = em movimento

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float fb(vec2 p){ return .5 * n(p) + .25 * n(p * 2.1 + 7.) + .125 * n(p * 4.3 + 3.) + .0625 * n(p * 8.7); }

float mapa(vec3 p){
  float z = mod(p.z, 2.4) - 1.2, x = abs(p.x);
  vec2 a = vec2(z, p.y - .66);
  float arco = min(max(abs(a.x) - .94, a.y), length(a) - .94);
  float parede = max(abs(x - 1.86) - .16, max(p.y - 2.3, -arco));
  float teto = max(max(abs(p.y - 2.36) - .22, x - 2.02), .58 - length(vec2(p.x, z)));   // um círculo aberto por vão
  float obra = max(min(parede, teto), max(p.z - 21.6, -p.z - 4.8));
  float chao = p.y + 1. + .05 * smoothstep(.40, .37, x) * step(-4.7, p.z) * step(p.z, 21.5); // canal de água
  return min(obra, chao);
}
vec3 normal(vec3 p){ vec2 e = vec2(.001, -.001);
  return normalize(e.xyy * mapa(p + e.xyy) + e.yyx * mapa(p + e.yyx) + e.yxy * mapa(p + e.yxy) + e.xxx * mapa(p + e.xxx)); }

vec3 sol, corSol, ceuAlto, ceuBaixo; float baixo;
void hora(){
  float t = clamp((H - 6.) / 12., 0., 1.), an = t * 3.14159;
  sol = normalize(vec3(cos(an), .20 + 1.15 * sin(an), .42));
  baixo = pow(1. - sin(an), 1.5);
  vec3 quente = mix(vec3(1.95, 1.08, .58), vec3(2.05, .82, .34), t);
  corSol = mix(vec3(2.05, 1.88, 1.62), quente, baixo);
  ceuAlto = mix(vec3(.22, .42, .68), mix(vec3(.42, .50, .68), vec3(.20, .20, .38), t), baixo);
  ceuBaixo = mix(vec3(.70, .80, .88), mix(vec3(.98, .74, .60), vec3(.96, .47, .27), t), baixo);
}
vec3 ceu(vec3 d){ float s = max(dot(d, sol), 0.);
  return mix(ceuBaixo, ceuAlto, pow(clamp(d.y * 1.25 + .05, 0., 1.), .62)) + corSol * (.10 * pow(s, 12.) + .22 * pow(s, 90.)); }

float marcha(vec3 o, vec3 d, float fim){ float t = .01;
  for (int i = 0; i < 130; i++) { float m = mapa(o + d * t); if (m < .0006 + .0004 * t) return t; t += m * .92; if (t > fim) break; } return -1.; }
float sombra(vec3 p){ float s = 1., t = .02;
  for (int i = 0; i < 60; i++) { float m = mapa(p + sol * t); s = min(s, 42. * m / t); if (s < .004) return 0.; t += clamp(m, .012, .5); if (t > 14.) break; } return smoothstep(0., 1., s); }
float canto(vec3 p, vec3 nn){ float a = 0., k = 1.;
  for (int i = 1; i < 6; i++) { float r = .13 * float(i); a += (r - mapa(p + nn * r)) * k; k *= .68; } return clamp(1. - .85 * a, 0., 1.); }

vec3 pele(vec3 p, vec3 d, out float agua){
  vec3 nn = normal(p); agua = 0.;
  float dentro = step(abs(p.x), 2.02) * step(-4.8, p.z) * step(p.z, 21.6);
  vec3 cal = vec3(.95, .885, .80);
  vec2 q = abs(nn.y) > .6 ? p.xz : (abs(nn.x) > .6 ? p.zy : p.xy);
  cal *= .95 + .10 * fb(q * vec2(.9, 1.8)) - .035 * fb(q * 13.);
  if (nn.y > .6 && p.y < -.8) {
    vec2 g = vec2(p.x, p.z) / .8; vec2 f = abs(fract(g) - .5);
    float junta = smoothstep(.488, .496, max(f.x, f.y)) * dentro;
    cal = mix(vec3(.74, .56, .42), vec3(.84, .72, .59) * (.96 + .07 * h(floor(g))), dentro) * (.95 + .09 * fb(p.xz * 3.)) * (1. - .28 * junta);
    if (p.y < -1.02) agua = 1.;
  }
  float luz = max(dot(nn, sol), 0.); if (luz > 0.) luz *= sombra(p + nn * .004);
  float ao = canto(p, nn), fora = mix(1., .74, dentro);
  vec3 amb = mix(ceuBaixo, ceuAlto, .5 + .3 * nn.y) * vec3(.74, .70, .65) * fora * (.34 + .66 * ao);
  vec3 volta = corSol * vec3(1., .80, .62) * (.125 + .13 * max(-nn.y, 0.) + .07 * max(-nn.x * sign(sol.x), 0.)) * ao;
  return cal * (corSol * luz * .86 + amb + volta);
}
vec3 ar(vec3 c, float t){ return mix(c, mix(ceuBaixo, corSol * .5, .22), 1. - exp(-t * t * .0007)); }
vec3 olha(vec3 o, vec3 d){ float t = marcha(o, d, 46.); if (t < 0.) return ceu(d); float w; return ar(pele(o + d * t, d, w), t); }

vec3 cor(vec2 px){
  vec2 u = (px * 2. - R) / min(R.x, R.y * 1.05);
  vec3 o = vec3(-.55 + .10 * V.x, .02 + .06 * V.y, -3.4 + 9.6 * A);
  float a = .10 + .16 * V.x, b = .045 + .07 * V.y;
  vec3 d = normalize(vec3(u, 1.62));
  d.yz = mat2(cos(b), -sin(b), sin(b), cos(b)) * d.yz; d.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * d.xz;
  float t = marcha(o, d, 46.); if (t < 0.) return ceu(d);
  vec3 p = o + d * t; float w; vec3 c = pele(p, d, w);
  if (w > .5) {
    vec2 g = vec2(n(p.xz * vec2(9., 4.)) - .5, n(p.xz * vec2(9., 4.) + 9.) - .5) * .012;
    vec3 r = reflect(d, normalize(vec3(g.x, 1., g.y)));
    c = mix(c * vec3(.34, .46, .47), olha(p + vec3(0., .055, 0.), r), .42 + .58 * pow(1. - max(r.y, 0.), 3.));
  }
  return ar(c, t);
}
void main(){
  hora(); vec2 f = gl_FragCoord.xy; vec3 c = cor(f + vec2(-.125, -.375));
  if (Q > .5) c = (c + cor(f + vec2(.375, -.125)) + cor(f + vec2(.125, .375)) + cor(f + vec2(-.375, .125))) * .25;
  c *= 1.12; c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14);
  c = pow(clamp(c, 0., 1.), vec3(.80)); c += (h(f) - .5) * .016;
  gl_FragColor = vec4(c, 1.);
}
```
