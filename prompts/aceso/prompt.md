Crie um site de uma página para um prédio residencial com apartamentos à venda. O resultado precisa parecer obra de um estúdio de design premiado: a noite cai sobre o prédio, algumas janelas se acendem e a pessoa entra em uma delas, sem nenhum corte.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 140 KB.

# A ideia

Um prédio de doze andares ao entardecer, todo apagado. Conforme a pessoa rola a página, a noite cai e seis janelas se acendem, uma por vez: são os apartamentos à venda. Ela escolhe uma janela, a câmera sobe até a varanda, passa pela porta de vidro e chega à sala. No fim, vira-se e vê a cidade lá fora.

A imagem e o caminho da câmera já estão programados no fim deste pedido. Use os dois códigos exatamente como estão, sem simplificar nem reescrever. O seu trabalho é ligar esses códigos à página e construir em volta deles um site à altura.

# A marca

- Nome: {{nome|Aceso}}
- O que faz: {{faz|prédio residencial com seis apartamentos à venda, prontos para morar}}
- Onde: {{onde|bairro Alto da Glória, Curitiba, Paraná}}
- Tom: sereno e exato, como quem mostra a própria casa. Frases completas, sem exclamação e sem palavras como "exclusivo", "sonho", "luxo" ou "oportunidade"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

- Noite `{{cor:Fundo e painéis|#0b0e18}}`: fundo da página e painéis
- Neblina `{{cor:Textos claros|#e6e8f0}}`: textos
- Ardósia clara `#a3a9bd`: textos de apoio
- Lâmpada `{{cor:Destaque|#ffc582}}`: só no que está à venda, como a janela escolhida, o botão principal e o cômodo em foco
- Contornos: neblina com 16% de opacidade, 1 px

Letra única, do Google Fonts: `Schibsted Grotesk`, nos pesos 400, 500 e 600, com reserva `system-ui, sans-serif`. Títulos em 500, com espaço entre letras de -0,04em e entrelinha entre 0,95 e 1,08. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 58 caracteres. Use `font-variant-numeric: tabular-nums` só nas colunas da tabela, nunca em frases: nesta letra, ele abre buracos em volta das vírgulas.

Nada de degradê decorativo, cartão com sombra, ícone genérico, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# Os apartamentos

Esta é a única lista de dados. A cena, os botões, a planta, a tabela e o pedido leem daqui. "Célula" é a posição no prédio: coluna, de 0 a 4, e andar da imagem, de 0 a 11.

| Apartamento | Célula | Andar | Área | Quartos | Vaga | Preço |
|---|---|---|---|---|---|---|
| 1002 | 1, 9 | 10º | 74 m² | 2 | 1 | R$ 690 mil |
| 804 | 3, 7 | 8º | 74 m² | 2 | 1 | R$ 665 mil |
| 601 | 0, 5 | 6º | 92 m² | 3 | 2 | R$ 840 mil |
| 1105 | 4, 10 | 11º | 92 m² | 3 | 2 | R$ 910 mil |
| 403 | 2, 3 | 4º | 64 m² | 1 | 1 | R$ 520 mil |
| 204 | 3, 1 | 2º | 74 m² | 2 | 1 | R$ 610 mil |

As áreas incluem a varanda. O 804 já vem escolhido.

# O palco

Uma seção com 760svh de altura e, dentro dela, um quadro fixo (`position: sticky; top: 0; height: 100svh; overflow: hidden`) com o canvas cobrindo tudo. `p` é quanto da seção foi rolado, de 0 a 1, e persegue a rolagem com suavidade.

| Trecho de `p` | O que acontece | `k` | `e` |
|---|---|---|---|
| 0 a 0,40 | A noite cai e as janelas acendem | 0 a 1 | 0 |
| 0,40 a 0,54 | A pessoa escolhe a janela | 1 | 0 |
| 0,54 a 1,00 | A visita | 1 | 0 a 1 |

- **Noite:** `K = min(1, k × 1,15)`.
- **Janelas:** a janela `i`, de 0 a 5 na ordem da lista, tem brilho `(k − 0,15 − 0,12 × i) ÷ 0,1`, limitado entre 0 e 1. Só essas seis acendem. Nenhuma outra luz do prédio pode mudar.
- **Câmera:** `camera(k, e, celula, alta, olhar)` devolve `O`, `D` e `F`. `alta` é verdadeiro quando a largura é menor que 1,1 vez a altura.
- **Início (`p` de 0 a 0,07):** `h1` "{{nome|Aceso}}" em `clamp(72px, 13vw, 220px)`, peso 500, em Neblina. Em telas largas, à esquerda, na margem `clamp(20px, 4vw, 64px)`, ocupando só a metade livre à esquerda do prédio. Em telas altas, no quarto de baixo da tela, sobre a rua. Abaixo, a frase "Role até anoitecer. As luzes que acendem são os apartamentos à venda." Título e frase somem com opacidade ao rolar.
- **Contagem (`p` de 0,08 a 0,40):** no lugar do título, uma frase que muda sozinha, como "Três janelas acesas", e, abaixo, os dados da última que acendeu: número, andar, área e quartos.
- **Botões nas janelas:** cada janela acesa é um `button` transparente em cima dela. Use `naTela` para achar a posição na tela dos cantos da janela: x = (coluna − 2) × 5,6 ± 2,7, y = 4 + andar × 3,2 + 0,1 até + 2,8, z = 0. O alvo tem pelo menos 44 px, mesmo que a janela seja menor. No celular, se dois alvos se encostarem, cada um cede até o meio do caminho. O botão tem `aria-label` com número, andar, área, quartos e preço. Ao passar, focar ou escolher, a janela ganha um contorno de 2 px em Lâmpada e uma etiqueta pequena com o número e o preço, que nunca sai da tela. Os botões existem só enquanto a janela está acesa e `e` é menor que 0,08.
- **Painel de escolha (`p` de 0,40 a 0,54):** em telas largas, à esquerda, com até 400 px: `h2` "Escolha uma janela", os dados do apartamento escolhido, preço e o botão "Entrar no 804", que muda com a escolha e rola suavemente até o fim da visita em cerca de 9 segundos. Qualquer gesto da pessoa interrompe essa rolagem. Em telas altas, embaixo, em uma faixa de margem a margem com até 28% da altura, sem cobrir o prédio. O painel também tem as setas "Anterior" e "Próxima", para escolher sem mirar na janela.
- **A visita (`p` de 0,54 a 1):** quase sem texto. Quatro legendas curtas, no canto inferior esquerdo, uma por vez, em uma pílula Noite: na varanda, "Varanda com 1,6 m de profundidade"; na sala, "Sala de 5,6 por 6 metros"; ao virar, "Luz da manhã nesta parede"; no fim, "A cidade vista do 8º andar", com o andar certo. Na última, aparece o botão "Marcar uma visita ao 804".
- **Olhar em volta:** quando `e` passa de 0,6, arrastar com o mouse gira a vista até 0,5 radiano para os lados e 0,15 para cima e para baixo. Ao soltar, ela volta devagar. No toque, use `touch-action: pan-y`: o arraste horizontal gira, e o vertical rola a página. Dois botões de 44 px, "Olhar para a esquerda" e "Olhar para a direita", fazem o mesmo pelo teclado.
- **Trocar de apartamento durante a visita:** na última legenda, ao lado do botão, um segundo botão, "Ver o próximo", leva para a mesma sala no apartamento seguinte. A imagem some em 250 ms, a célula muda e a imagem volta. Fora da visita, a troca é imediata.
- **Menu:** no topo, sobre a imagem, sem fundo: nome à esquerda e, à direita, Apartamentos, Planta, Bairro e Visita. No celular, só o nome, "Ver a lista" e Visita. Os textos têm contraste em qualquer momento, também sobre a fachada clara do entardecer.
- **Pular:** em telas largas, um link discreto e visível, "Ver a lista", no canto inferior direito, para quem quer ir direto aos apartamentos.

# O resto da página

Tudo sobre Noite, com seções separadas por espaço (`clamp(96px, 13vw, 200px)`), não por faixas.

1. **Planta.** Título com o número do apartamento escolhido, como "O 804 por dentro". Uma planta baixa em SVG, desenhada com linhas finas em Neblina, com uma versão para 1, 2 e 3 quartos. Todas têm a sala de 5,6 por 6 m com varanda, igual à da visita: sofá e luminária de um lado, mesa redonda e quadro do outro, estante no fundo. Os outros cômodos ficam atrás da sala: cozinha, banheiro e quartos. A passagem para eles é uma porta de correr na parede do fundo, ao lado da estante, da cor da parede e fechada na visita. Paredes fechadas, portas com o arco de abertura e nenhum cômodo sem acesso. Ao passar ou focar um cômodo, ele se enche de Lâmpada com 18% de opacidade e a legenda mostra nome e medidas. As áreas dos cômodos precisam caber na área total da lista.
2. **Apartamentos à venda.** Uma tabela de verdade com os seis: número, andar, área, quartos, vaga e preço. Filtro por quartos: todos, 1, 2 e 3. Cada linha tem o botão "Ver por dentro", que escolhe o apartamento e rola até o começo da visita. No celular, cada linha vira um bloco com os mesmos dados, sem rolagem horizontal.
3. **O bairro.** Uma frase grande, entre 30 e 56 px: "O que dá para fazer a pé, saindo pela portaria." Abaixo, uma linha do tempo horizontal em minutos, de 0 a 15, com cinco lugares: padaria (3), ponto de ônibus (4), praça (6), escola (9) e mercado (12). No celular, fica na vertical. Diga, em texto de apoio, que os tempos são de exemplo e precisam ser trocados pelos reais.
4. **Visita.** Título "Venha ver ao vivo". Formulário curto: apartamento (já escolhido e sincronizado com a cena), dia, período (manhã, tarde ou começo da noite) e nome. O dia não aceita datas passadas. O botão "Marcar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita, com tudo o que foi escolhido.
5. **Rodapé.** Nome, bairro e cidade, o ano de 2027, WhatsApp e o texto provisório "[CRECI e registro da incorporação]", entre colchetes, para a pessoa completar. Também: "Imagens ilustrativas. Móveis e decoração não fazem parte da venda."

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `O`, `D`, `F`, `K`, `L` e `Q`. `L` é um `uniform3fv` com 18 números: coluna, andar e brilho de cada um dos seis.
- **É uma cena pesada.** Em movimento, `Q = 0` e no máximo 720 px no maior lado (480 px em telas de toque). Se a média de 10 quadros seguidos passar de 40 ms, reduza esse limite em 25%, até o mínimo de 320 px. O limite vale só para a cena em movimento: a imagem parada nunca perde resolução por causa dele. Intervalos acima de 250 ms não entram na média, porque são pausas do navegador e não lentidão do aparelho.
- **Parada:** quando todos os valores pararem por 150 ms, desenhe um quadro com `Q = 1` e até 1.400 px no maior lado, e pare o laço.
- **Quando o laço pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada: logo depois de uma rolagem, o primeiro quadro tem tempo zero, sai igual e congelaria a cena. Recalcule os alvos a cada rolagem, toque, tecla ou redimensionamento e religue o laço.
- A posição dos botões usa a mesma câmera do quadro desenhado, para nunca ficarem fora da janela.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`. O desenho reserva só aparece se o WebGL falhar.
- Redimensionar o canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- Pare de desenhar quando o palco sair da tela ou a aba estiver oculta.
- Sem WebGL, mostre a fachada em SVG, com cinco colunas e doze andares, e as seis janelas em Lâmpada, que continuam sendo botões. A visita não existe nesse caso, e o botão "Entrar" passa a levar à planta.
- O canvas tem `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. O texto nunca cobre as janelas acesas.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais. Painéis escondidos recebem `inert`.
- Com `prefers-reduced-motion: reduce`: sem quadro fixo. Aparecem duas imagens paradas, uma abaixo da outra: o prédio à noite com as seis janelas acesas, que continuam sendo botões, e a sala do apartamento escolhido, com `e` em 0,68. Use um só contexto WebGL e copie cada imagem para um canvas 2D.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, construtora, depoimentos, condições de financiamento nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da câmera

```js
// Câmera do prédio. k: rolagem do lado de fora, de 0 a 1. e: visita, de 0 a 1. cel: [coluna, andar]. alta: tela mais alta que larga.
function camera(k, e, cel, alta, olhar = [0, 0]) {
  const s = (a, b, x) => (x = Math.min(1, Math.max(0, (x - a) / (b - a))), x * x * (3 - 2 * x)), m = (a, b, t) => a + (b - a) * t
  const [c, j] = cel, x = (c - 2) * 5.6, y = 4 + j * 3.2, v = (c + j) % 2 ? -1 : 1
  // passos da visita: rua, diante da varanda, porta, meio da sala, fundo da sala olhando a cidade
  const P = [
    [0, alta ? 0 : m(-13, -11, k), m(17, 23, k), alta ? -50 : m(-54, -50, k), 0, alta ? m(-.03, -.07, k) : m(.05, 0, k), alta ? 2.55 : 1.92],
    [.34, x, y + 1.9, -8.5, 0, -.02, 1.75],
    [.52, x, y + 1.72, -1.2, 0, -.04, 1.35],
    [.68, x + .1 * v, y + 1.62, .9, .1 * v, -.09, 1.15],
    [.84, x + .15 * v, y + 1.6, 3.1, 1.75 * v, -.12, 1.05],
    [1, x - .1 * v, y + 1.58, 5.2, Math.PI * v, -.07, 1.1]]
  let i = 0; while (i < 4 && e > P[i + 1][0]) i++
  const A = P[i], B = P[i + 1], q = Math.min(1, Math.max(0, (e - A[0]) / (B[0] - A[0])))
  const antes = P[Math.max(i - 1, 0)], depois = P[Math.min(i + 2, 5)]
  const r = A.map((a, n) => { // curva suave que passa por todos os passos
    const h = B[0] - A[0], u = i ? (B[n] - antes[n]) / (B[0] - antes[0]) * h : 0, w = i < 4 ? (depois[n] - a) / (depois[0] - A[0]) * h : 0
    return (2 * q ** 3 - 3 * q * q + 1) * a + (q ** 3 - 2 * q * q + q) * u + (3 * q * q - 2 * q ** 3) * B[n] + (q ** 3 - q * q) * w
  })
  return { O: [r[1], r[2], r[3]], D: [r[4] + olhar[0], r[5] + olhar[1]], F: r[6] }
}
// Ponto do prédio -> posição na tela, em pixels CSS. Devolve null se estiver atrás da câmera.
function naTela([x, y, z], cam, larg, alt) {
  let a = x - cam.O[0], b = y - cam.O[1], c = z - cam.O[2], s = Math.sin(cam.D[0]), k = Math.cos(cam.D[0]);
  [a, c] = [a * k - c * s, c * k + a * s]; s = Math.sin(cam.D[1]); k = Math.cos(cam.D[1]);
  [b, c] = [b * k - c * s, c * k + b * s]
  if (c < .1) return null
  const m = Math.min(larg, alt) / 2
  return [larg / 2 + a / c * cam.F * m, alt / 2 - b / c * cam.F * m]
}
```

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;     // tamanho do canvas em pixels
uniform vec3 O;     // onde está a câmera, em metros
uniform vec2 D;     // para onde ela olha: x gira para os lados, y para cima
uniform float F;    // zoom
uniform float K;    // 0 = entardecer, 1 = noite
uniform vec3 L[6];  // apartamentos à venda: coluna, andar e quanto a luz já acendeu
uniform float Q;    // 1 = quadro parado, com mais detalhe; 0 = em movimento

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
float cx(vec3 p, vec3 c, vec3 b, float r){ p = abs(p - c) - b + r; return length(max(p, 0.)) + min(max(p.x, max(p.y, p.z)), 0.) - r; }
float ci(vec3 p, vec3 c, float r, float a){ p -= c; vec2 q = vec2(length(p.xz) - r, abs(p.y) - a); return length(max(q, 0.)) + min(max(q.x, q.y), 0.); }
// cada apartamento ocupa 5,6 x 3,2 m; os vizinhos são espelhados
vec2 qual(vec3 p){ return vec2(clamp(floor(p.x / 5.6 + 2.5), 0., 4.), clamp(floor((p.y - 4.) / 3.2), 0., 11.)); }
vec3 dentro(vec3 p, vec2 c){ p.x -= (c.x - 2.) * 5.6; p.y -= 4. + c.y * 3.2; if (mod(c.x + c.y, 2.) > .5) p.x = -p.x; return p; }
float m;            // material do ponto mais próximo
void u(inout float d, float a, float k){ if (a < d) { d = a; m = k; } }
float copa(vec3 p){ p.x += 2.7; float i = floor(p.x / 5.2); vec3 q = p; q.x = p.x - (i + .5) * 5.2 - .7 * sin(i * 9.); q.y -= 3.3 + .9 * sin(i * 3.); q.z += 9. + 1.5 * sin(i * 5.);
  float r = length(q * vec3(.85, 1.05, .9)) - 1.75 - .35 * sin(i * 7.) - .30 * sin(q.x * 2.7 + i) * sin(q.y * 3.1 + i * 2.) * sin(q.z * 2.9) - .13 * sin(q.x * 7. + q.y * 3.) * sin(q.y * 8. + i) * sin(q.z * 7.);
  return min(r * .6, max(length(q.xz) - .11, q.y)); }
float moveis(vec3 q){
  float d = 1e3;
  // sala
  u(d, cx(q, vec3(-2.05, .34, 2.6), vec3(.52, .13, 1.2), .07), 3.); u(d, cx(q, vec3(-2.52, .56, 2.6), vec3(.15, .36, 1.2), .08), 3.);
  u(d, cx(q, vec3(-2.08, .44, 2.6 + 1.24 * sign(q.z - 2.6)), vec3(.52, .24, .11), .07), 3.);
  vec3 a = q - vec3(-2.27, .66, 2.6 + .82 * sign(q.z - 2.6)); a.xy = mat2(.94, -.34, .34, .94) * a.xy; u(d, cx(a, vec3(0.), vec3(.08, .22, .24), .08), 4.);
  u(d, cx(q, vec3(-1.35, .125, 2.6), vec3(1.25, .012, 1.65), .01), 5.);
  u(d, ci(q, vec3(-.95, .42, 2.6), .46, .02), 6.); u(d, ci(q, vec3(-.95, .26, 2.6), .07, .15), 7.); u(d, cx(q, vec3(-1.03, .455, 2.52), vec3(.15, .02, .11), .01), 4.);
  u(d, ci(q, vec3(-2.3, .9, 4.35), .014, .8), 7.); u(d, ci(q, vec3(-2.3, .13, 4.35), .15, .015), 7.); u(d, ci(q, vec3(-2.3, 1.68, 4.35), .2 - .12 * (q.y - 1.68), .16), 8.);
  // mesa de jantar
  u(d, ci(q, vec3(1.35, .84, 4.4), .72, .02), 6.); u(d, ci(q, vec3(1.35, .45, 4.4), .06, .38), 7.); u(d, ci(q, vec3(1.35, .13, 4.4), .3, .015), 7.);
  vec3 s = q - vec3(1.35, 0., 4.4); s.xz = abs(s.x) > abs(s.z) ? vec2(abs(s.x), s.z) : vec2(abs(s.z), s.x);
  u(d, cx(s, vec3(.92, .55, 0.), vec3(.21, .02, .21), .02), 6.); u(d, cx(s, vec3(1.13, .82, 0.), vec3(.018, .16, .2), .015), 6.);
  u(d, max(length(abs(s.xz - vec2(.92, 0.)) - .18) - .014, s.y - .54), 7.);
  vec3 l = q - vec3(1.35, 1.93, 4.4); u(d, max(abs(length(l) - .27) - .012, -l.y), 9.); u(d, length(l - vec3(0., .07, 0.)) - .07, 8.); u(d, max(length(l.xz) - .007, -l.y + .25), 7.);
  u(d, length((q - vec3(1.35, .93, 4.4)) * vec3(1., 1.3, 1.)) - .11, 4.);
  // estante, quadro e planta
  float e = cx(q, vec3(-1.45, 1.2, 5.82), vec3(.95, 1.08, .18), .01), v = max(abs(mod(q.y - .14, .53) - .265) - .245, abs(mod(q.x + 2.4, .95) - .475) - .455);
  u(d, max(e, -max(v, 5.98 - q.z > .34 ? -1. : q.z - 5.93)), 6.);
  u(d, cx(q, vec3(-1.45, 1.2, 5.86), vec3(.9, 1.02, .1), .01), 10.);
  u(d, cx(q, vec3(2.68, 1.62, 2.3), vec3(.025, .52, .75), .01), 11.);
  vec3 g = q - vec3(2.2, 0., 1.05); u(d, ci(g, vec3(0., .32, 0.), .2 + .05 * (g.y - .3), .2), 12.);
  float w = atan(g.z, g.x), y = g.y - .5, rr = length(g.xz);
  u(d, max(max(abs(rr - .22 * sqrt(max(y, 0.)) - .1 * y * sin(floor(w * 1.9) * 7.)) - .02, abs(fract(w * 1.9) - .5) * rr - .09 * sin(clamp(y / 1.05, 0., 1.) * 3.14)), abs(y - .55) - .5) * .5, 13.);
  return d;
}
float mapa(vec3 p){
  m = 0.; float d = p.y; if (p.z < -4.) { u(d, copa(p), 14.); }
  float cxa = cx(p, vec3(0., 21.4, 2.25), vec3(14.25, 21.5, 4.1), 0.); if (cxa > .8) { if (cxa < d) d = cxa; return d; }
  if (p.y < 3.88) { vec3 q = p; q.x = mod(p.x, 5.6) - 2.8; u(d, max(length(q.xz - vec2(0., -.4)) - .24, p.y - 4.), 1.); u(d, cx(p, vec3(0., 2., 4.), vec3(8.2, 2., 2.), .02), 15.); u(d, 3.88 - p.y, 1.); return d; }
  vec2 c = qual(p); vec3 q = dentro(p, c); float fz = max(-1.72 - p.z, p.z - 6.2), fx = abs(p.x) - 14.12;
  u(d, max(max(min(abs(q.y), abs(q.y - 3.2)) - .12, fz), max(fx, p.y - 42.52)), 1.);
  u(d, max(max(2.72 - abs(q.x), max(-1.35 - p.z, p.z - 6.2)), max(fx, p.y - 42.5)), 2.);
  if (p.y < 42.4) {
    u(d, max(5.98 - p.z, p.z - 6.3), 2.);
    float v = max(abs(p.z) - .035, min(min(2.66 - abs(q.x), 2.74 - q.y), abs(abs(q.x) - .95) - .025)); u(d, v, 7.);
    u(d, cx(q, vec3(0., 1.15, -1.62), vec3(2.8, .02, .025), .01), 7.);
    if (p.z > -.1) { float g = m, w = moveis(q); if (w < d) d = w; else m = g; }
  }
  return d;
}
vec3 sol = normalize(vec3(-.75, .16, -.55));
vec3 ceu(vec3 d){
  float y = max(d.y, 0.), s = max(dot(d, normalize(vec3(-.55, .02, .8))), 0.);
  vec3 a = mix(vec3(.93, .56, .42), vec3(.22, .30, .52), smoothstep(-.05, .55, y)); a = mix(a, vec3(1., .66, .40), .55 * pow(s, 5.) * exp(-y * 4.));
  vec3 b = mix(vec3(.105, .115, .20), vec3(.016, .024, .060), smoothstep(0., .5, y));
  return mix(a, b, smoothstep(0., .85, K));
}
// a cidade vista da varanda (d.z < 0) e a silhueta atrás do prédio
vec3 cidade(vec3 d){
  vec3 c = ceu(d); float a = atan(d.x, abs(d.z)), e = d.y / length(d.xz), atras = step(0., d.z);
  for (int i = 0; i < 4; i++) {
    float f = float(i), w = 7. + 5. * (3. - f), x = a * w + f * 7.3, k = floor(x), al = (.02 + .16 * pow(h(vec2(k, f + 2.)), 2.2)) * (1.2 - .2 * f) - .035 * f;
    if (e < al) {
      vec3 b = mix(ceu(vec3(d.x, .02, d.z)), mix(vec3(.16, .15, .22), vec3(.018, .022, .042), K), .45 + .17 * f);
      float nj = floor(5. + 6. * h(vec2(k, f))); vec2 g = vec2(fract(x) * nj, (al - e) * w * nj * 1.1), id = floor(g); vec2 t = abs(fract(g) - .5);
      float ac = step(.70, h(id + k * 3.1 + f * 17.)) * smoothstep(.40, .28, t.x) * smoothstep(.38, .26, t.y) * step(.5, id.x) * step(id.x, nj - 1.5) * step(.6, id.y);
      b += mix(vec3(1., .62, .30), vec3(.75, .82, 1.), step(.8, h(id + 9.))) * ac * K * (1. - atras) * (.32 + .2 * f);
      c = b;
    }
  }
  if (e < -.05) { // ruas lá embaixo
    vec2 p = d.xz / -d.y * 5.; float l = min(abs(fract(p.x * .5) - .5), abs(fract(p.y * .36) - .5)); vec2 g = fract(p * 3.) - .5;
    c = mix(c, mix(vec3(.13, .12, .17), vec3(.014, .017, .032), K) + vec3(1., .55, .22) * K * smoothstep(.0, .35, -e) * (.22 * smoothstep(.05, .0, l) + .5 * step(.78, h(floor(p * 3.))) * smoothstep(.2, .05, length(g))), smoothstep(-.05, -.10, e));
  }
  return c;
}
float ao(vec3 p, vec3 N){ float a = 0., w = 1.; for (int i = 1; i < 6; i++) { float r = float(i) * float(i) * .022; a += (r - mapa(p + N * r)) * w; w *= .7; } return clamp(1. - 1.5 * a, 0., 1.); }
float sombra(vec3 p, vec3 l, float f){ float s = 1., k = .03 + .05 * h(gl_FragCoord.xy); for (int i = 0; i < 44; i++) { float w = mapa(p + l * k); s = min(s, 9. * w / k); if (s < .01) break; k += clamp(w * .55, .02, .16); if (k > f) break; } return smoothstep(0., 1., clamp(s, 0., 1.)); }
vec3 cena(vec2 px){
  vec2 v = (px * 2. - R) / min(R.x, R.y);
  vec3 d = normalize(vec3(v, F)); float a = cos(D.y), b = sin(D.y); d.yz = vec2(a * d.y + b * d.z, a * d.z - b * d.y); a = cos(D.x); b = sin(D.x); d.xz = vec2(a * d.x + b * d.z, a * d.z - b * d.x);
  float t = .02, e = 0.; bool ok = false;
  for (int i = 0; i < 190; i++) { e = mapa(O + d * t); if (e < .0007 * t + .0004) { ok = true; break; } t += e * .92; if (t > 130.) break; }
  vec3 fundo = cidade(d); if (!ok) return fundo;
  vec3 p = O + d * t; mapa(p); float mt = m; vec2 E = vec2(max(.0008 * t, .001), 0.);
  vec3 N = normalize(vec3(mapa(p + E.xyy) - mapa(p - E.xyy), mapa(p + E.yxy) - mapa(p - E.yxy), mapa(p + E.yyx) - mapa(p - E.yyx)));
  vec2 c = qual(p); vec3 q = dentro(p, c), Nq = N; float esp = 1.; if (mod(c.x + c.y, 2.) > .5) { Nq.x = -Nq.x; esp = -1.; }
  float luz = 0.; if (p.y > 3.9) for (int i = 0; i < 6; i++) if (abs(L[i].x - c.x) + abs(L[i].y - c.y) < .5) luz = L[i].z;
  float h1 = h(c + 3.), h2 = h(c + 11.), casa = step(-.04, p.z) * step(3.9, p.y);
  vec3 k = vec3(.42, .41, .42) * (.88 + .24 * n(p.xy * 1.3) * n(p.zy * 3. + 4.) + .06 * n(p.xy * 14.)); float br = 0.;
  if (mt == 0.) k = vec3(.10, .10, .11);
  if (mt == 2.) k = mix(k, mix(vec3(.80, .74, .66), h1 > .6 ? vec3(.42, .50, .47) : h1 > .3 ? vec3(.70, .46, .34) : vec3(.78, .72, .64), step(5.9, q.z)), casa);
  if (mt == 1. && casa > .5) {
    k = vec3(.80, .76, .70);
    if (N.y > .5) { vec2 g = vec2(q.x / .19, q.z / 1.7 + h(vec2(floor(q.x / .19), 1.)) * 5.); float r = h(floor(g)); k = mix(vec3(.36, .20, .105), vec3(.54, .33, .18), r) * (.82 + .3 * n(vec2(q.x * 60., q.z * 3. + r * 9.))); k *= 1. - .5 * smoothstep(.46, .5, abs(fract(g.x) - .5)); br = .22; }
  }
  if (mt == 3.) k = h2 > .5 ? vec3(.20, .30, .30) : vec3(.62, .54, .44); if (mt == 3.) k *= .9 + .2 * n(q.zy * 60.);
  if (mt == 4.) k = h1 > .5 ? vec3(.74, .30, .13) : vec3(.80, .56, .18);
  if (mt == 5.) k = mix(vec3(.66, .60, .52), vec3(.30, .16, .13), smoothstep(.02, .0, abs(max(abs(q.x + 1.35) - 1.05, abs(q.z - 2.6) - 1.45)) - .02)) * (.8 + .4 * n(q.xz * 40.));
  if (mt == 6.) { k = vec3(.40, .235, .13) * (.8 + .4 * n(vec2(q.x * 5., q.z * 50. + q.y * 50.))); br = .12; }
  if (mt == 7.) { k = vec3(.045); br = .2; }
  if (mt == 9.) k = vec3(.10, .16, .15);
  if (mt == 10.) { float i = floor(q.x / .055), r = h(vec2(i, floor((q.y - .14) / .53) + 5.)); k = r > .75 ? vec3(.66, .24, .13) : r > .5 ? vec3(.80, .74, .62) : r > .28 ? vec3(.16, .25, .28) : vec3(.72, .52, .22); k *= .5 + .5 * smoothstep(.5, .36, abs(fract(q.x / .055) - .5)); float y = mod(q.y - .14, .53); if (y > .27 + .16 * h(vec2(i, floor((q.y - .14) / .53))) || h(vec2(floor(i / 3.), floor((q.y - .14) / .53) + 40.)) < .16) k = vec3(.075, .05, .035); }
  if (mt == 11.) { vec2 g = vec2(q.z - 2.3, q.y - 1.62); k = vec3(.86, .82, .74); k = mix(k, vec3(.74, .28, .14), smoothstep(.01, 0., length(g - vec2(.12, .1)) - .22)); k = mix(k, vec3(.14, .22, .25), smoothstep(.01, 0., g.y + .14 - .1 * sin(g.x * 5.))); if (max(abs(g.x) - .7, abs(g.y) - .47) > 0.) k = vec3(.07, .05, .04); }
  if (mt == 12.) k = vec3(.72, .68, .62);
  if (mt == 13.) k = vec3(.09, .21, .10) * (.7 + .6 * n(q.xy * 20.));
  if (mt == 14.) k = vec3(.055, .085, .06) * (.6 + .8 * n(p.xy * 6.));
  float A = ao(p, N), claro = 1. - smoothstep(0., .85, K);
  vec3 r = ceu(vec3(0., .5, 0.)) * (.55 + .45 * N.y) * mix(.55, 1.15, claro) + ceu(normalize(vec3(-.5, .05, -.8))) * max(dot(N, normalize(vec3(-.45, .25, -.85))), 0.) * mix(.35, .95, claro);
  r *= A * mix(1., exp(-max(p.z, 0.) * .75) * .5, casa);
  vec3 quente = vec3(1., .60, .29);
  if (luz > 0.) {
    vec3 l1 = vec3(1.35, 1.86, 4.4) - q, l2 = vec3(-2.3, 1.68, 4.35) - q, l3 = vec3(0., 2.5, 1.9) - q; vec3 f = vec3(esp, 1., 1.);
    float i1 = max(dot(Nq, normalize(l1)), 0.) / (.5 + dot(l1, l1)), i2 = (.25 + .75 * max(dot(Nq, normalize(l2)), 0.)) / (.45 + dot(l2, l2)), i3 = (.35 + .65 * max(dot(Nq, normalize(l3)), 0.)) / (2.2 + dot(l3, l3));
    i1 *= mix(1., .22, smoothstep(1.75, 2.25, q.y));
    if (casa > .5 && t < 22.) { i1 *= .12 + .88 * sombra(p + N * .01, normalize(l1 * f), length(l1) - .35); if (Q > .5) i3 *= .4 + .6 * sombra(p + N * .01, normalize(l3 * f), length(l3) - .1); }
    r += quente * luz * (i1 * 3.6 + i2 * 1.5 + i3 * mix(2.4, 3.4, casa) + .16 * casa) * (.35 + .65 * A);
  }
  vec3 cor = k * r;
  if (mt == 8.) cor = mix(k * r * .6, vec3(1.9, 1.35, .78), luz);
  if (mt == 15.) { float g = smoothstep(.06, .03, abs(mod(p.x, 1.4) - .7)); cor = mix(vec3(.10, .11, .14), vec3(.36, .28, .21), K) * (.5 + .5 * smoothstep(0., 3.8, p.y)) * (1. - .6 * g); }
  if (br > 0.) { float fr = br * (.12 + .88 * pow(1. - max(dot(N, -d), 0.), 4.)); vec3 w = reflect(d, N); cor += fr * mix(ceu(w) * .5, quente * .55 * luz, casa) * A; }
  if (mt == 0.) cor += vec3(.30, .20, .12) * K * exp(-length(vec2(max(abs(p.x) - 8., 0.), p.z - 1.) * .16)) * .5;
  // vidro das portas e do guarda-corpo
  if (O.z < 0. && p.z > .04 && p.y > 4.) { vec3 g = O + d * (-O.z / d.z); vec3 s = dentro(g, qual(g)); if (abs(s.x) > .95) { float fr = .07 + .6 * pow(1. - abs(d.z), 3.); cor = mix(cor, ceu(reflect(d, vec3(0., 0., -1.))), fr * mix(.5, 1.3, claro)); } }
  float tz = (-1.62 - O.z) / d.z; if (tz > 0. && tz < t) { vec3 g = O + d * tz; vec3 s = dentro(g, qual(g)); if (g.y > 4. && g.y < 42. && abs(g.x) < 14. && s.y < 1.14) cor = mix(cor, ceu(reflect(d, vec3(0., 0., -1.))) * .9 + .01, .10 + .10 * claro); }
  if (O.z > 0. && d.z < 0. && p.z < -2.) cor = mix(cor, fundo, .4);
  return mix(cor, ceu(vec3(d.x, .03, d.z)), 1. - exp(-t * t * .000022));
}
void main(){
  vec2 f = gl_FragCoord.xy; vec3 c = cena(f);
  if (Q > .5) c = (c + cena(f + vec2(.5, .25)) + cena(f + vec2(.25, -.5))) / 3.;
  c = c * (1. + c * .18) / (1. + c * .62) * 1.22; c = pow(clamp(c, 0., 1.), vec3(.80)); c += (h(f) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}
```
