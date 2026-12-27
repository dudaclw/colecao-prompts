Crie um site de uma página para um ateliê de moda autoral. O resultado precisa parecer obra de um estúdio de design premiado: o pano é o protagonista, a tipografia é impecável e há muito espaço.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

A tela inteira é um tecido. O mouse passa por baixo dele, como uma mão, e o pano sobe e se acomoda de novo. A pessoa troca entre seda, veludo e linho e reconhece cada um sem ler o nome, só pelo caimento e pelo brilho. Mais abaixo, cada peça da coleção tinge o pano com a sua cor.

Os textos sobre o tecido vêm em etiquetas de roupa: retângulos de marfim, presos ao pano por pequenos pontos de costura. Assim ficam legíveis sobre qualquer cor.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Véu}}
- O que faz: {{faz|alfaiataria autoral, cortada e costurada sob medida}}
- Onde: {{onde|Petrópolis, Rio de Janeiro}}
- Tom: íntimo, preciso e sem pressa, como quem prova uma roupa em você. Frases completas, sem exclamação e sem palavras como "exclusivo", "luxo" ou "tendência"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

- Marfim `{{cor:Fundo e etiquetas|#f7efe6}}`: fundo das seções e das etiquetas
- Tinta `{{cor:Textos e botões|#2a0a10}}`: textos e botões
- Apoio `{{cor:Textos de apoio|#6f4f4c}}`: textos secundários
- Primeiro tecido `{{cor:Cor do primeiro tecido|#b3162d}}`: a cor do pano ao abrir a página
- Contornos: tinta com 16% de opacidade, 1 px

Letras do Google Fonts: `Bodoni Moda` (400, com tamanho óptico automático) nos títulos e nos nomes das peças, `Karla` (400 e 500) nos textos, com reserva `system-ui, sans-serif`. Títulos com espaço entre letras de -0,02em e entrelinha entre 1 e 1,1. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 58 caracteres. O traço fino da Bodoni some em tamanho pequeno: não a use abaixo de 26 px.

Nada de degradê decorativo, cartão com sombra, ícone genérico, palavra em itálico no meio do título, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# O pano

Um único canvas `position: fixed` cobre a janela, atrás de tudo. As seções de marfim são opacas e passam por cima dele. Onde a página deixa uma abertura transparente, o pano aparece.

# A página

1. **Abertura, 100svh, transparente.** Uma etiqueta grande no canto inferior esquerdo, com largura de até 560 px e margem interna de 32 a 44 px, traz o `h1` "Vestir é um gesto lento" em `clamp(40px, 5.2vw, 84px)`, a frase "Passe a mão pelo tecido antes de escolher a roupa." e o botão "Agendar uma prova". Os pontos de costura são dois traços curtos em cada lado da etiqueta, na cor do pano, que mudam junto com ele. O menu fica no topo, em uma etiqueta fina de marfim: nome à esquerda e, à direita, Coleção, Ateliê e Prova. No celular, só o nome e Prova.
   **Escolha do tecido:** outra etiqueta, no canto inferior direito, com três opções em `input type="radio"`: Seda, Veludo e Linho. Abaixo, uma frase sobre o tecido escolhido:
   - Seda: "Escorrega e guarda o brilho nas dobras."
   - Veludo: "Escurece de frente e acende na borda."
   - Linho: "Amassa com o corpo e deixa ver o fio."

   Há também um botão "Passar a mão", que move a mão pelo pano sozinha, para quem usa teclado. Em telas estreitas, a escolha do tecido fica logo acima da etiqueta do título, em uma linha só e sem a frase. O pano precisa ocupar pelo menos 45% da tela no celular.
2. **Coleção, no mínimo 100svh.** Metade esquerda em marfim, metade direita transparente. Título "Seis peças, uma de cada vez". Abaixo, os seis nomes em `Bodoni Moda`, entre 30 e 58 px, um por linha, como botões. Ao passar o mouse, focar ou tocar, o pano toma a cor e o tecido da peça, e uma etiqueta pequena sobre o pano mostra tecido, tempo de costura e preço. Em telas estreitas, a abertura para o pano vem em cima, com 38svh, e os nomes embaixo, todos visíveis na mesma tela.

| Peça | Tecido | Cor do pano | Costura | Preço |
|---|---|---|---|---|
| Vestido Camélia | Seda | #b3162d | 6 semanas | R$ 3.200 |
| Blazer Serra | Veludo | #12362f | 8 semanas | R$ 3.900 |
| Camisa Varal | Linho | #d8c7ae | 3 semanas | R$ 980 |
| Saia Noturna | Seda | #1d2547 | 4 semanas | R$ 1.750 |
| Casaco Ameixa | Veludo | #4b1238 | 9 semanas | R$ 4.600 |
| Calça Barro | Linho | #a4583a | 4 semanas | R$ 1.280 |

3. **Ateliê, marfim.** Uma frase grande, entre 30 e 56 px: "Uma roupa sob medida começa pelo jeito como você se move." Abaixo, um parágrafo curto sobre cortar uma peça por vez.
4. **A prova, marfim.** Título "Quatro encontros até a roupa pronta". É uma sequência de verdade, então mostre-a em ordem, em quatro linhas largas ligadas por uma linha de costura tracejada: Conversa (40 minutos), Medidas (30 minutos), Prova em algodão cru (uma hora) e Entrega (20 minutos), cada uma com uma frase concreta.
5. **Respiro, 70svh, transparente.** Só o pano, com a mão funcionando.
6. **Agendar, marfim.** Título "Marque a sua primeira prova". Formulário: peça (com a última escolhida já marcada), tecido (que acompanha a peça e pode ser trocado), cidade e período do dia. O botão "Enviar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita, com tudo o que foi preenchido.
7. **Rodapé, marfim.** Uma linha com o nome, a cidade, o ano de 2027 e o WhatsApp.

Entre as seções de marfim, `clamp(96px, 13vw, 190px)` de espaço.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `T`, `W`, `C`, `P` (vetor de 8, em `P[0]`) e `Q`.
- **Tecido:** `W` é (1,0,0) para seda, (0,1,0) para veludo e (0,0,1) para linho. A troca leva 1,1 s, com a soma sempre igual a 1.
- **Cor:** `C` recebe a cor em hexadecimal dividida por 255, sem outra conversão. A troca leva 900 ms.
- **Mão:** as posições de `P` usam x = (2 × pixel x − largura) ÷ menor lado e y = (altura − 2 × pixel y) ÷ menor lado, com y para cima. O primeiro ponto persegue o mouse com suavidade, e cada um dos outros persegue o anterior. A força sobe para 1 enquanto a mão se move e cai a zero em 900 ms quando ela para. Cada ponto seguinte tem 12% a menos de força. No toque, vale o arraste horizontal, com `touch-action: pan-y`, para não travar a rolagem.
- **Movimento próprio:** ao abrir, `T` avança por 4 s e desacelera até parar em mais 1 s. Depois disso, só avança enquanto a mão se mexe ou o tecido e a cor mudam, sempre desacelerando ao final, sem parar de repente.
- **Resolução:** em movimento, `Q = 0` e no máximo 900 px no maior lado (640 px em telas de toque). Com tudo parado há 150 ms, um quadro com `Q = 1` e até 1.800 px no maior lado, e então o laço encerra. Se a média de 10 quadros em movimento passar de 40 ms, reduza o limite em 25%, até 420 px.
- **Quando o laço pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada, porque o primeiro quadro depois de uma pausa tem tempo zero e congelaria o pano. Recalcule os alvos e religue o laço a cada movimento, toque, tecla, escolha ou redimensionamento.
- Não desenhe quando nenhuma abertura transparente estiver na tela ou a aba estiver oculta. Ao voltar, redesenhe.
- Redimensionar um canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`.
- Sem WebGL, o fundo do canvas é a cor lisa do tecido escolhido, que continua mudando.
- O canvas tem `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. As duas etiquetas da abertura nunca se encostam.
- Tudo funciona pelo teclado, com foco visível também sobre o pano, e os alvos de toque têm 44 px ou mais.
- A troca de peça avisa quem usa leitor de tela, com `aria-live="polite"` na etiqueta da peça.
- Com `prefers-reduced-motion: reduce`: o pano fica parado e sem mão, o botão "Passar a mão" some, e tecido e cor trocam sem transição.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, clientes, depoimentos nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;      // tamanho do canvas em pixels
uniform float T;     // tempo em segundos
uniform vec3 W;      // quanto há de seda, veludo e linho; a soma é 1
uniform vec3 C;      // cor do pano, de 0 a 1
uniform vec3 P[8];   // rastro da mão: x e y como em "p", z = força de 0 a 1
uniform float Q;     // 1 = quadro parado, com o fio do tecido; 0 = em movimento

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float vinco(float x, float a){ return pow(max(.5 + .5 * cos(6.2832 * x), 0.), a); }   // dobra macia; a maior = crista mais fina

float mao(vec2 p){                         // a mão passando por baixo do pano
  float s = 0.;
  for (int i = 0; i < 8; i++) { vec2 d = p - P[i].xy; s = max(s, P[i].z * exp(-dot(d, d) * 5.)); }
  return s;
}
float alt(vec2 p){                         // altura do pano
  float m = mao(p), t = T * .05;
  vec2 q = p; q.x += .30 * p.y + .10 * sin(p.y * 1.3 + t * 3.);
  float a = n(q * vec2(.9, .45) + vec2(0., t)), b = n(q * vec2(1.7, .7) + vec2(7.3, -t * 1.3));
  float seda = .50 * vinco(q.x * .95 + a * 1.7 + t * .5, 1.1) + .24 * vinco(q.x * 2.1 - q.y * .35 + b * 1.9 - t * .4, 1.2) + .05 * vinco(q.x * 3.7 + q.y * .8 + a * 3.1, 1.);
  float vel = .82 * vinco(q.x * .62 + a * 1.1 + t * .25, .85) + .14 * vinco(q.x * 1.3 + b * 1.5, 1.);
  vec2 k = p * vec2(1.5, 1.1) + .5 * vec2(a, b); float am = 0., f = .5;
  for (int i = 0; i < 4; i++) { float z = 2. * n(k + 3.1 * float(i)) - 1.; am += f * sqrt(z * z + .012); k = mat2(.8, -.6, .6, .8) * k * 1.8; f *= .38; }
  float lin = .46 * vinco(q.x * .70 + a * .9 + t * .15, 1.3) + .42 * (1. - am);
  float y = dot(W, vec3(seda, vel, lin));
  return y * (1. - .62 * m) + m * dot(W, vec3(.95, 1.10, .80));
}
vec3 cor(vec2 px){
  vec2 p = (px * 2. - R) / min(R.x, R.y);
  float e = .004, y = alt(p);
  vec2 g = vec2(alt(p + vec2(e, 0.)) - y, alt(p + vec2(0., e)) - y) / e;
  vec3 N = normalize(vec3(-g * dot(W, vec3(.62, .60, .55)), 1.)), L = normalize(vec3(-.62, .58, .62)), V = normalize(vec3(-p * .12, 1.));
  float s = 1.; for (int i = 1; i < 9; i++) { float d = float(i) * .055; s = min(s, 1. - clamp((alt(p + L.xy * d) - y - d * 1.05) * 5., 0., 1.)); }
  float dif = max(dot(N, L), 0.) * mix(.35, 1., s), oc = mix(.35, 1., smoothstep(0., .62, y)), nv = max(dot(N, V), 0.);
  vec3 H = normalize(L + V), H2 = normalize(normalize(vec3(.75, -.2, .55)) + V);
  // seda: brilho comprido ao longo da dobra
  float br = pow(max(dot(N, H), 0.), 26.) * s, br2 = pow(max(dot(N, H2), 0.), 14.);
  vec3 cl = mix(C, vec3(1., .95, .90), .52);
  vec3 seda = C * (.10 + .95 * dif) * oc + (cl * .62 * br + mix(C, cl, .3) * .22 * br2) * oc;
  // veludo: escuro de frente, aceso na borda da dobra
  float pelo = pow(max(1. - nv, 0.), 1.6), gr = Q > .5 ? n(px * .55) : .5;
  vec3 vel = C * (.05 + .30 * dif) * oc + mix(C, vec3(1., .80, .74), .10) * pelo * (.6 + 2.3 * dif) * (.88 + .24 * gr) * oc;
  // linho: fosco, com o fio aparente
  vec2 u = (p + g * .012) * 230.; float fio = Q > .5 ? n(vec2(u.x, u.y * .07)) + n(vec2(u.x * .07, u.y)) - 1. : 0.;
  vec3 lin = mix(C, vec3(.93, .87, .79), .20) * (.20 + .92 * dif) * mix(.7, 1., oc) * (1. + .20 * fio);
  return seda * W.x + vel * W.y + lin * W.z;
}
void main(){
  vec2 f = gl_FragCoord.xy; vec3 c = cor(f);
  c = c / (1. + max(c - .8, 0.) * .7); c = pow(clamp(c, 0., 1.), vec3(.80));
  c += (h(f) - .5) * .012;
  gl_FragColor = vec4(c, 1.);
}
```
