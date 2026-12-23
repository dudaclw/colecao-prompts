Crie um site de uma página para um festival de música que acontece durante um eclipse. O resultado precisa parecer obra de um estúdio de design premiado: uma imagem inesquecível, tipografia impecável e muito espaço.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

A pessoa provoca o eclipse ao rolar a página. No começo, o sol está quase inteiro. Conforme ela rola, a lua avança, o céu escurece, o último ponto de sol brilha como um diamante e a coroa se abre no escuro. Só então o programa aparece.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Totalidade}}
- O que é: {{faz|três noites de música ao ar livre, sem luz de palco até o eclipse acabar}}
- Quando: {{quando|12, 13 e 14 de novembro de 2027, sexta a domingo}}
- Onde: {{onde|Fazenda Lume, Serra do Espinhaço, Minas Gerais}}
- Tom: calmo e preciso, como quem fala baixo. Frases completas, sem exclamação
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

- Noite `#07050a`: fundo de tudo depois da abertura
- Carvão `#110d14`: superfícies, usado pouco
- Osso `{{cor:Textos|#f6ece2}}`: textos principais
- Cinza quente `{{cor:Textos de apoio|#b3a49b}}`: textos de apoio
- Brasa `{{cor:Destaque|#ff7a3c}}`: um único destaque por tela, no máximo
- Contornos: osso com 14% de opacidade, 1 px

Letras do Google Fonts: `Unbounded` (300 e 400) nos títulos e `Instrument Sans` (400 e 500) nos textos, com reserva `system-ui, sans-serif`. Títulos com espaço entre letras de -0,05em e entrelinha entre 1 e 1,1. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 60 caracteres.

Nada de degradê decorativo, cartão com sombra, ícone genérico, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# A abertura

Uma seção com 260svh de altura e, dentro dela, um quadro fixo (`position: sticky; top: 0; height: 100svh`) com o canvas cobrindo tudo.

- **Progresso:** `K` vai de 0,42 a 1 conforme a rolagem percorre os primeiros 75% da seção. O restante segura a totalidade na tela. Ao carregar, `K` sobe de 0 a 0,42 em 2,4 segundos, com desaceleração suave. Se a pessoa já rolar antes disso, a rolagem manda. Suavize o valor a cada quadro para não dar trancos.
- **Posição do sol (`C`):** em telas largas, `vec2(0.62, 0.04)`, à direita. Em telas mais altas que largas, `vec2(0.0, 0.62)`, no alto.
- **Texto:** no canto inferior esquerdo, com margem de `clamp(20px, 4vw, 64px)`. O título `h1` "{{nome|Totalidade}}" em `Unbounded` 300, `clamp(44px, 8.6vw, 150px)`. Embaixo dele, a frase "Três noites de música no escuro. O sol volta só no fim." e a data com o lugar. O título não pode ser cortado em nenhuma largura.
- **Legibilidade:** entre o canvas e o texto, use um escurecimento muito suave vindo do canto inferior esquerdo, invisível como efeito.
- **Botão:** "Garantir ingresso", em pílula cor de osso com texto cor de noite, 56 px de altura, leva à seção de ingressos.
- **Troca de frase:** quando `K` passa de 0,97, a frase dá lugar a "Agora está escuro o bastante." com uma transição de opacidade de 600 ms. As duas ficam no mesmo lugar, sem mover o resto. Só a primeira é lida por leitores de tela.
- **Menu:** no topo, sobre a imagem, sem fundo: nome à esquerda e, à direita, Programa, Lugar e Ingressos. No celular, só o nome e Ingressos.

# O resto da página

Tudo sobre Noite, com seções separadas por espaço (`clamp(96px, 13vw, 200px)`), não por faixas.

1. **Programa.** Título "Três noites, doze artistas". Cada noite é uma linha larga separada por contorno fino: à esquerda, o dia em `Unbounded` 300 grande ("Sexta, 12"); à direita, os quatro nomes em 28 a 40 px, cada um com o horário em cinza quente alinhado à direita. Ao passar o cursor ou focar uma linha de artista, ela fica cor de osso e as outras da mesma noite caem para 45% de opacidade.
   - Sexta: Lia Sampaio 18:40, Coro de Pedra 20:10, Nuno Brandt 21:50, Vésper 23:30
   - Sábado: Irmãs Quintela 18:20, Teto Baixo 20:00, Alma Ferraz 21:40, Rádio Subsolo 23:40
   - Domingo: Orquestra do Vão 16:30, Caio Lumen 18:00, Marina Orsi 19:30, Todos juntos 21:00
2. **A hora do escuro.** Uma frase grande, com `Unbounded` 300 entre 30 e 60 px, ocupando no máximo 18 palavras por linha: "No domingo, às 17h42, a lua cobre o sol por quatro minutos e onze segundos. Ninguém toca. Ninguém fala." Ao lado ou abaixo, uma linha do tempo fina e interativa: um controle deslizante (`input type="range"`) das 16h20 às 19h05 que desenha, num SVG pequeno e circular, a lua cobrindo o sol no horário escolhido. Mostre o horário escolhido em texto e em `aria-valuetext`.
3. **Lugar.** Título "Uma clareira sem luz elétrica". Texto curto sobre a Fazenda Lume e três fatos em lista simples: 90 km de Belo Horizonte, ônibus saindo da rodoviária às 14h, noites de 11 graus.
4. **Ingressos.** Três linhas largas, sem cartões: "Uma noite" R$ 180, "As três noites" R$ 420, "Três noites com barraca" R$ 610. Cada linha tem nome, uma frase do que inclui, preço e o botão "Escolher", que abre o WhatsApp com a mensagem já preenchida com o nome do ingresso.
5. **Perguntas.** Quatro perguntas com `<details>`: óculos para o eclipse, chuva, crianças e comida. Sobre os óculos, diga que o festival entrega um por pessoa, com filtro ISO 12312-2, e que só se olha sem proteção durante os minutos de cobertura total.
6. **Rodapé.** A palavra "{{nome|Totalidade}}" atravessando a largura da tela, em Carvão, e embaixo dela uma linha com o ano e o WhatsApp.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `M`, `T`, `K` e `C`.
- Resolução: `devicePixelRatio` limitado a 1,5, e no máximo 1.800 px no maior lado.
- `M` segue o ponteiro com atraso. No toque, use a posição do dedo sem impedir a rolagem (`touch-action: pan-y`).
- Pare de desenhar quando a abertura sair da tela ou a aba estiver oculta.
- Sem WebGL, mostre no lugar um eclipse em CSS com `radial-gradient`, no mesmo ponto da tela.
- O canvas tem `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px sem rolagem horizontal e sem texto cortado ou sobreposto.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais.
- Com `prefers-reduced-motion: reduce`: abertura com 100svh, `K` fixo em 1, um único quadro desenhado e sem transições.
- O menu fixo ou a rolagem até uma seção não podem esconder os títulos.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;   // tamanho do canvas em pixels
uniform vec2 M;   // ponteiro suavizado, de -1 a 1
uniform float T;  // tempo em segundos
uniform float K;  // eclipse: 0 = sol descoberto, 1 = totalidade
uniform vec2 C;   // centro do sol, em unidades da cena

float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6. - 15.) + 10.);
  return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * n(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; } return s; }

void main(){
  vec2 u = (gl_FragCoord.xy * 2. - R) / min(R.x, R.y) - C;
  const float S = .56;                                   // raio do sol
  float r = length(u), o = max(r - S, 0.);
  vec2 d = u / max(r, .001);
  float tot = smoothstep(.90, 1., K);

  // céu: brasa quando há sol, quase preto na totalidade
  vec3 c = mix(vec3(.105, .022, .012), vec3(.010, .007, .016), smoothstep(.2, 1., K));
  c += vec3(1., .30, .08) * exp(-o * 2.0) * mix(.62, .10, smoothstep(.3, 1., K));
  c += vec3(1., .62, .28) * exp(-o * 7.5) * mix(.80, .22, tot);

  // coroa: filamentos longos, só na totalidade
  vec2 q = d * 2.3 + M * .10;
  float raios = fb(q * 1.7 + vec2(T * .018, -T * .012) + 4.);
  float fios = fb(d * 11. + r * .55 + T * .02);
  float comp = mix(1.7, 6.0, smoothstep(.30, .68, 1. - raios));
  float coroa = exp(-o * comp) * (.42 + .95 * fios) * (.55 + .8 * raios);
  c += (mix(vec3(1., .42, .16), vec3(1., .86, .74), exp(-o * 2.6)) * coroa * .95 + vec3(1., .34, .12) * exp(-o * 3.0) * .30) * tot;
  c += vec3(1., .93, .84) * exp(-o * 20.) * tot * (1.35 + .35 * dot(d, normalize(vec2(-.6, .8) + M * .5)));
  c += vec3(1., .16, .14) * exp(-o * 70.) * tot * smoothstep(.55, .80, n(d * 7. + 2.));

  // disco do sol
  float z = sqrt(max(1. - r*r/(S*S), 0.));
  vec3 sol = mix(vec3(1.7, .42, .06), vec3(3.6, 2.25, 1.02), pow(z, .7)) * (.80 + .40 * fb(u * 13. + T * .03));
  c = mix(c, sol, smoothstep(S + .004, S - .004, r));

  // lua
  vec2 l = u - vec2(1.02, .62) * (1. - K);
  float rl = length(l), lua = smoothstep(S + .020, S + .013, rl);
  vec3 pedra = vec3(.012, .009, .016) + vec3(.030, .020, .026) * fb(l * 5.) * tot;
  c = mix(c, pedra, lua);

  // anel de diamante: o último ponto de sol
  float dia = smoothstep(.90, .965, K) * (1. - smoothstep(.975, 1., K));
  vec2 pd = u - normalize(vec2(-1.02, -.62)) * (S + .004);
  c += vec3(1., .95, .86) * dia * (exp(-dot(pd, pd) * 900.) * 3. + .12 / (1. + dot(pd, pd) * 260.) + .5 * exp(-abs(pd.y) * 70.) * exp(-abs(pd.x) * 4.));

  c = 1. - exp(-c * 1.35);
  c += (h(gl_FragCoord.xy + fract(T) * 61.) - .5) * .045; // grão
  gl_FragColor = vec4(c, 1.);
}
```
