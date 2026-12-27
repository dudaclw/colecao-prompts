Crie um site de uma página para uma marca de roupa de frio. O resultado precisa parecer obra de um estúdio de design premiado: a pessoa sente que subiu uma montanha, com tipografia impecável e muito espaço.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp. O arquivo deve ter até 120 KB.

# A ideia

A página é uma subida. Ela começa num vale nublado, atravessa a nuvem e chega acima dela, onde só os picos aparecem. Um altímetro marca a altura e a temperatura. Em cada parada, a marca apresenta o casaco certo para aquele frio. No topo, a pessoa controla o vento e descobre a sensação térmica.

A imagem já está programada no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Cimo}}
- O que faz: {{faz|casacos e camadas de frio para montanha, feitos para durar muitos invernos}}
- Onde: {{onde|São Joaquim, Santa Catarina, com envio para todo o Brasil}}
- Tom: direto e calmo, como um guia experiente. Frases completas, sem exclamação e sem palavras como "extremo", "radical" ou "performance"
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}

# Cores e letras

- Noite `{{cor:Fundo e painéis|#101826}}`: fundo depois da subida, painéis e textos sobre céu claro
- Gelo `{{cor:Textos claros|#dfe8f5}}`: textos sobre Noite
- Pedra clara `#9aa6ba`: textos de apoio sobre Noite
- Resgate `{{cor:Destaque|#ff6a2b}}`: só no marcador do altímetro e no ponto do controle de vento
- Contornos: gelo com 16% de opacidade, 1 px

Letras do Google Fonts: `Unbounded` (300 e 400) nos títulos e nos números grandes, `Figtree` (400 e 500) nos textos, com reserva `system-ui, sans-serif`. Títulos com espaço entre letras de -0,05em e entrelinha entre 1 e 1,1. Textos com 17 px ou mais, entrelinha 1,55 e linhas de até 58 caracteres. Números com `font-variant-numeric: tabular-nums`.

Nada de degradê decorativo, cartão com sombra, ícone genérico, texto em maiúsculas com letras espaçadas nem numeração 01, 02, 03.

# A subida

Uma seção com 620svh de altura e, dentro dela, um quadro fixo (`position: sticky; top: 0; height: 100svh; overflow: hidden`) com o canvas cobrindo tudo.

- **Altura:** `K` vai de 0 a 1 ao longo da seção e persegue o alvo com suavidade. A altitude em metros é 920 + 3.430 × K, arredondada de 10 em 10. A temperatura em graus é 14 − 6,5 × altitude ÷ 1.000, arredondada.
- **Início (`K` de 0 a 0,08):** `h1` "{{nome|Cimo}}" em `clamp(64px, 15vw, 250px)`, peso 400, em Noite, sobre as nuvens, no terço de cima da tela, sem ser cortado em nenhuma largura. Abaixo, a frase "Suba devagar. O frio muda a cada mil metros." Ao subir, os dois somem com opacidade.
- **Altímetro:** em telas largas, uma cápsula estreita em Noite, de 96 px de largura e 56svh de altura, centralizada na vertical e a 24 px da borda direita. Dentro dela, uma linha vertical fina com marcas em 1.000, 2.000, 3.000 e 4.000 m, com pelo menos 14 px entre os números e a borda da cápsula. Um marcador em Resgate sobe pela linha. A altitude e a temperatura atuais ficam em uma etiqueta pequena em Noite, presa ao marcador e do lado de fora da cápsula, à esquerda. Em telas estreitas, vira uma faixa horizontal logo abaixo do menu, com até 88 px de altura.
- **Quatro paradas.** Um painel sólido em Noite, sem sombra, com cantos de 20 px, no canto inferior esquerdo, com até 420 px de largura. Em telas estreitas, embaixo, de margem a margem. O painel troca de conteúdo com opacidade em 300 ms e nunca passa de 46% da altura da tela no celular (50% na última parada). Nada dentro dele pode ficar cortado nem exigir rolagem. Entre uma parada e outra ele some, para a paisagem respirar.

| K | Altitude | Casaco | Frase | Preço |
|---|---|---|---|---|
| 0,08 a 0,24 | por volta de 1.300 m | Vale, camada fina de lã | Para a manhã fria da cidade e o começo da trilha. | R$ 420 |
| 0,34 a 0,50 | por volta de 2.300 m | Neblina, casca impermeável | Dentro da nuvem, o problema é a água, não o frio. | R$ 890 |
| 0,60 a 0,76 | por volta de 3.200 m | Crista, casaco de pluma | Acima da nuvem o sol engana. A sombra congela. | R$ 1.380 |
| 0,86 a 1,00 | por volta de 4.300 m | Cume, casaco de expedição | Para ficar parado no topo e ainda sentir os dedos. | R$ 2.240 |

  Cada painel tem nome, frase, faixa de temperatura em que o casaco funciona, preço e um botão "Ver detalhes", que leva à comparação com aquele casaco já escolhido.
- **Vento:** em telas com menos de 720 px de altura ou 700 px de largura, a frase da última parada some para o controle caber inteiro, com 16 px livres abaixo dele. Na última parada, o painel ganha um `input type="range"` com o rótulo "Vento" de 0 a 60 km/h. Mostre a sensação térmica com a fórmula 13,12 + 0,6215 × T − 11,37 × v^0,16 + 0,3965 × T × v^0,16, válida a partir de 5 km/h. Abaixo disso, a sensação é a própria temperatura. O vento também empurra a neve. `aria-valuetext` diz o vento e a sensação.
- **Neve:** um segundo canvas 2D sobre a imagem, com até 220 flocos (110 em telas estreitas) de 1 a 3 px, em branco com opacidade variada. Não há neve no vale. Ela começa em `K` 0,2, é mais densa dentro da nuvem e rala no topo. A direção e a velocidade seguem o vento.
- **Olhar:** com o mouse, `V` acompanha a posição dele, de -1 a 1, com suavidade. No toque, `V` fica em zero.
- **Menu:** no topo, sobre a imagem, sem fundo: nome à esquerda e, à direita, Casacos, Testes e Comprar. No celular, só o nome e Comprar. O texto é Noite até `K` 0,55 e Gelo depois disso.
- **Pular a subida:** um link discreto, visível, para quem quer ir direto aos casacos.

# O resto da página

Tudo sobre Noite, com seções separadas por espaço (`clamp(96px, 13vw, 200px)`), não por faixas.

1. **Qual casaco levar.** Um controle deslizante de temperatura, de 10 a −25 graus. Os quatro casacos aparecem como quatro barras horizontais numa mesma escala de temperatura: Vale (10 a 0), Neblina (6 a −6), Crista (−2 a −15) e Cume (−10 a −25). As que servem para a temperatura escolhida ficam em Gelo; as outras, apagadas. Uma frase diz qual levar. Se dois servirem, explique a diferença. Cada barra também pode ser escolhida e mostra material, peso e preço.
2. **O teste.** Uma frase grande, entre 30 e 60 px: "Antes de vender, dormimos com ele a vinte graus negativos." Abaixo, três números em linhas largas, cada um com uma frase: 20 noites em câmara fria, 400 lavagens e 5 anos de conserto sem custo.
3. **Tamanhos.** Uma tabela simples, de PP a GG, com peito, cintura e manga em centímetros, que rola dentro dela mesma se faltar espaço.
4. **Comprar.** Título "Monte o seu pedido". Formulário curto: casaco, tamanho e cidade. O botão "Enviar pelo WhatsApp" abre o link com uma mensagem completa e bem escrita, com o casaco, o tamanho, a cidade e o preço.
5. **Rodapé.** Uma linha com o nome, a cidade, o ano de 2027 e o WhatsApp.

# Como ligar o código da imagem

- WebGL 1, um triângulo que cobre a tela, uniforms `R`, `K`, `V`, `T` e `Q`.
- **É uma cena pesada.** Em movimento, `Q = 0` e no máximo 760 px no maior lado (520 px em telas de toque). Se a média de 10 quadros seguidos passar de 40 ms, reduza esse limite em 25%, até o mínimo de 360 px.
- **Parada:** quando `K` e `V` pararem por 150 ms, desenhe um quadro com `Q = 1` e até 1.400 px no maior lado. Depois disso, não redesenhe a montanha: `T` só avança durante a subida. A neve continua no canvas dela.
- **Quando o laço da montanha pode parar:** só quando todos os valores já chegaram ao alvo atual, com diferença menor que 0,0005. Nunca use "este quadro saiu igual ao anterior" como sinal de parada: logo depois de uma rolagem, o primeiro quadro tem tempo zero, sai igual e congelaria a cena. Recalcule os alvos a cada rolagem, toque, tecla ou redimensionamento e religue o laço.
- Tudo o que ficar escondido com `hidden` precisa sumir de verdade: inclua `[hidden] { display: none !important; }`. O desenho reserva só aparece se o WebGL falhar.
- Redimensionar um canvas apaga a imagem: redesenhe no mesmo instante, para não piscar.
- Pare a montanha e a neve quando a subida sair da tela ou a aba estiver oculta.
- Sem WebGL, mostre três silhuetas de montanha em SVG, da mais clara para a mais escura.
- Os canvas têm `aria-hidden="true"`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. O altímetro nunca cobre o painel nem o menu.
- Tudo funciona pelo teclado, com foco visível, e os alvos de toque têm 44 px ou mais. Os controles deslizantes usam `touch-action: pan-y`. Painéis escondidos recebem `inert`.
- Com `prefers-reduced-motion: reduce`: sem quadro fixo e sem neve. A imagem aparece uma vez, parada, com `K` em 1, e os quatro casacos vêm abaixo dela, em lista. O controle de vento continua funcionando.
- A rolagem até uma seção não pode esconder o título.
- Não invente prêmios, clientes, depoimentos nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem

```glsl
precision highp float;
uniform vec2 R;   // tamanho do canvas em pixels
uniform float K;  // subida: 0 = vale, 1 = acima das nuvens
uniform vec2 V;   // olhar: x para os lados, y para cima, de -1 a 1
uniform float T;  // tempo em segundos, move as nuvens devagar
uniform float Q;  // 1 = quadro parado, com mais detalhe; 0 = em movimento

float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 nd(vec2 p){                          // ruído com inclinação
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.), du = 30. * f * f * (f * (f - 2.) + 1.);
  float a = h(i), b = h(i + vec2(1., 0.)), c = h(i + vec2(0., 1.)), d = h(i + 1.);
  return vec3(a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y, du * (vec2(b - a, c - a) + (a - b - c + d) * u.yx));
}
const mat2 M2 = mat2(.8, -.6, .6, .8);
float pico(vec2 p, vec2 c, float r){ p -= c; float q = length(p) / r; return 1. / (1. + 1.5 * q + 1.9 * q * q); }
float corpo(vec2 p){                      // tamanho da montanha em cada lugar, em milhares de metros
  float e = .45 + 5.4 * pico(p, vec2(1.5, 13.5), 3.1) + 3.2 * pico(p, vec2(-4.2, 10.5), 2.5) + 2.9 * pico(p, vec2(5.8, 9.), 2.2)
    + 3.6 * pico(p, vec2(-7.5, 18.), 3.6) + 3.3 * pico(p, vec2(9.5, 19.), 3.8) + 1.5 * pico(p, vec2(-3.4, 4.6), 1.5) + 1.3 * pico(p, vec2(3.6, 4.2), 1.4);
  return e * mix(.35, 1., smoothstep(.2, 2.2, abs(p.x + .2) + max(p.y - 7., 0.) * .6));
}
float terra(vec2 p, int n){
  float a = 0., b = 1.; vec2 d = vec2(0.), q = p * .62 + 11.3;
  for (int i = 0; i < 11; i++) { if (i >= n) break; vec3 v = nd(q); d += v.yz * b; a += b * (1. - abs(2. * v.x - 1.)) / (1. + .55 * dot(d, d)); b *= .43; q = M2 * q * 2.03; }
  return corpo(p) * (.52 + .40 * a);
}
vec3 sol = normalize(vec3(-.80, .36, -.34));
vec3 ceu(vec3 d){
  float s = max(dot(d, sol), 0.), y = max(d.y, 0.);
  vec3 c = mix(mix(vec3(.60, .69, .80), vec3(.88, .83, .80), K), mix(vec3(.30, .42, .60), vec3(.025, .13, .40), K), pow(min(y * 1.5, 1.), .62));
  return c + vec3(1., .72, .46) * (.22 * pow(s, 7.) + .5 * pow(s, 160.)) * (.25 + .75 * K);
}
float fumo(vec2 p){ float a = 0., b = .5; for (int i = 0; i < 5; i++) { a += b * nd(p).x; p = M2 * p * 2.1 + 3.7; b *= .5; } return a; }
// quanto do raio passa dentro da camada de nuvens, entre 1.75 e topo
vec4 nuvem(vec3 o, vec3 d, float fim, vec3 fundo){
  float t0 = 2.15; if (abs(d.y) < .0005) d.y = .0005;
  float ta = (t0 - o.y) / d.y; float longe = ta < 0. ? 1. : smoothstep(14., 50., ta); vec2 e = (o + d * clamp(ta, 0., 50.)).xz;
  float topo = 2.05 + .85 * mix(fumo(e * .55 + vec2(T * .012, 0.)), .47, longe);
  float a = (1.80 - o.y) / d.y, b = (topo - o.y) / d.y, i = max(min(a, b), 0.), f = min(max(a, b), fim), l = max(f - i, 0.);
  float al = 1. - exp(-l * 1.9);
  float vol = mix(fumo(e * 1.3 + vec2(T * .02, 4.)), .47, longe), acima = smoothstep(2.2, 2.9, o.y);
  vec2 g = vec2(fumo(e * .55 + vec2(T * .012 - .22, .10)) - fumo(e * .55 + vec2(T * .012 + .10, 0.)));
  vec3 claro = mix(vec3(.60, .66, .74), vec3(.90, .87, .87) + g.x * vec3(1.5, 1.2, 1.) , acima);
  claro *= .86 + .28 * vol;
  vec3 cor = mix(claro, fundo, smoothstep(9., 46., i) * .85);
  float dentro = smoothstep(.62, .12, abs(o.y - 2.28));   // a câmera atravessando a nuvem
  vec3 leite = mix(vec3(.64, .70, .78), vec3(.88, .87, .88), smoothstep(-.35, .45, d.y) * .6 + .4 * acima) * (.93 + .14 * fumo(d.xy * 2.2 + vec2(T * .05, K * 9.)));
  float v = dentro * (1. - exp(-fim * 1.4)) * .97;
  return vec4(mix(cor, leite, v), max(al, v));
}
vec3 cena(vec2 px){
  vec2 u = (px * 2. - R) / min(R.x, R.y * 1.35);
  vec3 o = vec3(-.15 + .25 * V.x, mix(.92, 4.35, K), mix(-1.2, 4.2, K));
  float a = .02 + .10 * V.x, b = mix(.20, -.085, smoothstep(0., .9, K)) + .05 * V.y;
  vec3 d = normalize(vec3(u, 1.75));
  d.yz = mat2(cos(b), -sin(b), sin(b), cos(b)) * d.yz; d.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * d.xz;
  float t = .15, ta = .15, m = 0.; bool ok = false; const float FIM = 34.;
  for (int i = 0; i < 170; i++) {
    vec3 p = o + d * t; if (p.y > 6.3 && d.y > 0.) break;
    m = p.y - terra(p.xz, 6); if (m < .0012 * t) { ok = true; break; }
    ta = t; t += max(m * .42, .004 * t); if (t > FIM) break;
  }
  if (ok) for (int i = 0; i < 7; i++) {      // acerta o ponto exato, para a rocha não ficar em degraus
    float c = .5 * (ta + t); vec3 p = o + d * c; if (p.y < terra(p.xz, 6)) t = c; else ta = c;
  }
  vec3 fundo = ceu(d), c = fundo;
  if (ok) {
    vec3 p = o + d * t; float e = max(.0016 * t, .0025); int n = Q > .5 ? 11 : 9;
    float hh = terra(p.xz, n);
    vec3 nn = normalize(vec3(hh - terra(p.xz + vec2(e, 0.), n), e, hh - terra(p.xz + vec2(0., e), n)));
    float s = 1., k = .05;
    for (int i = 0; i < 26; i++) { vec3 q = p + sol * k; float w = q.y - terra(q.xz, 5); s = min(s, 9. * w / k); if (s < .01 || q.y > 6.) break; k += clamp(w * .7, .05, .5); }
    s = smoothstep(0., 1., s);
    float gr = fumo(p.xz * 7.), neve = smoothstep(.30, .50, nn.y + .20 * (gr - .5) + .05 * max(p.y - 2., 0.)) * smoothstep(1.0, 1.8, p.y + .5 * (gr - .5));
    vec3 rocha = mix(vec3(.115, .125, .15), vec3(.25, .245, .25), gr) * (.7 + .6 * nd(vec2(p.y * 16., p.x * 2.)).x);
    rocha = mix(vec3(.075, .10, .105), rocha, smoothstep(.7, 1.5, p.y));
    vec3 cal = mix(rocha, vec3(.86, .90, .96), neve);
    float luz = max(dot(nn, sol), 0.) * s;
    c = cal * (vec3(1.62, 1.20, .86) * luz * mix(.55, 1.12, K) + mix(vec3(.42, .50, .62), vec3(.24, .36, .60), K) * (.45 + .55 * nn.y));
    c = mix(c, ceu(normalize(vec3(d.x, .03, d.z))), 1. - exp(-pow(t * mix(.075, .036, K), 1.6)));
  }
  vec4 nv = nuvem(o, d, ok ? t : 60., ceu(normalize(vec3(d.x, .02, d.z))));
  return mix(c, nv.rgb, nv.a);
}
void main(){
  vec2 f = gl_FragCoord.xy; vec3 c = cena(f);
  if (Q > .5) c = .5 * (c + cena(f + vec2(.5, .37)));
  c = c / (1. + max(c - .75, 0.) * .6); c = pow(clamp(c, 0., 1.), vec3(.86)); c = mix(c, c * c * (3. - 2. * c), .35);
  c += (h(f) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}
```
