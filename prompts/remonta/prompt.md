Crie um site de uma página para uma caixa de som portátil que foi feita para ser aberta e consertada. O resultado precisa parecer obra de um estúdio de design premiado: um único objeto 3D conta a história inteira enquanto a pessoa rola a página, sem cortes.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use imagens externas, emojis nem outras bibliotecas além das que estão neste pedido. Os únicos endereços externos permitidos são o Google Fonts, o jsDelivr, o link do WhatsApp e a fonte dos dados. O arquivo deve ter até 120 KB.

# A ideia

A página começa com a caixa de som inteira, em um estúdio claro. Conforme a pessoa rola, a luz apaga e o problema aparece, palavra por palavra. A luz volta, os parafusos soltam e a caixa se separa em nove peças, cada uma com o seu nome. Depois a bateria velha sai, a nova entra e tudo se fecha. No fim, a mesma caixa volta inteira, tocando, sobre um fundo amarelo.

O objeto e todo o movimento já estão programados no fim deste pedido. Use o código exatamente como está, sem simplificar nem reescrever. O seu trabalho é criar o HTML e o CSS que esse código espera, à altura dele.

# A marca

- Nome: {{nome|Remonta}}
- O que faz: {{faz|caixa de som portátil em nove peças, que se abre com quatro parafusos}}
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}
- Tom: direto, concreto e bem-humorado na medida, como um técnico que explica sem complicar. Frases completas, sem exclamação e sem palavras como "revolucionário", "inovador" ou "sustentável"

# Cores e letras

Declare no `:root`, com estes nomes, porque o código lê `--amarelo`:

- `--chao` `{{cor:Fundo claro|#d3d9d6}}`: o estúdio, fundo da página
- `--claro` `#e6eae8`: cartões claros
- `--tinta` `{{cor:Textos e botões|#10201b}}`: textos, botões e cartão escuro
- `--noite` `{{cor:Fundo escuro|#0d1a16}}`: capítulos escuros e rodapé
- `--neve` `#e9efec` e `--neve-2` `#a9bab3`: texto principal e de apoio sobre o escuro
- `--amarelo` `{{cor:Destaque|#f5b800}}`: a única cor de destaque

Letras do Google Fonts: `Special Gothic Expanded One` (400) nos títulos e `Special Gothic` (400) nos textos, com reserva `sans-serif`. Para o texto não pular quando a letra chega, crie duas reservas com `@font-face`: Arial Black com `size-adjust: 102%` e Arial com `size-adjust: 94%`.

`h1` em `clamp(2.7rem, 6.6vw, 6rem)`, `h2` em `clamp(2.05rem, 4.7vw, 4.5rem)`, espaço entre letras de -0,035em e entrelinha 0,98. Textos com 17 px ou mais e entrelinha 1,5. Margem lateral de `clamp(20px, 4.4vw, 72px)`.

Um grão sutil cobre a página: ruído em SVG embutido, com 13% de opacidade e `mix-blend-mode: multiply`.

Nada de degradê decorativo, sombra em cartão, ícone genérico, texto pequeno em maiúsculas acima do título nem numeração 01, 02, 03.

# A página

As alturas abaixo dão o tempo da história. Dentro de cada capítulo com altura maior que a tela, uma `div.fixo` com `position: sticky; top: 0; height: 100svh; overflow: hidden` segura o conteúdo.

1. **`#abertura`, 190svh (165svh no celular).** No topo, `.topo` com o nome da marca à esquerda e o link "Peças e preços" (para `#detalhes`) à direita. No canto inferior esquerdo, `.abre-texto`: `h1` "Feita para abrir.", em duas linhas; a frase "Uma caixa de som portátil em nove peças. Quando uma falha, você troca só ela."; o botão "Reservar a minha" (para `#reservar`) e o link "Ver por dentro" (para `#dentro`). O texto ocupa até 52% da largura, porque o objeto fica à direita. No celular, o objeto fica em cima e o texto embaixo.
2. **`#problema`, 330svh, texto `--neve`, sem fundo próprio.** `.frases`, centralizado na altura e à esquerda, na letra de título em `clamp(1.75rem, 3.9vw, 3.7rem)`, com largura de até 14,5em. No celular, encostado embaixo, para o objeto caber em cima. Quatro parágrafos: "A bateria sempre morre primeiro." / "O som ainda está bom. Os botões funcionam." / "Mas a caixa é colada, e ninguém consegue abrir." / "Então vai tudo para o lixo."
3. **`#virada`, 380svh, sem fundo.** `h2.virada-t` "E se ela abrisse?" no alto, à esquerda, em duas linhas. `p.virada-p` "Nove peças, quatro parafusos e nenhuma gota de cola." embaixo, à direita. Entre os dois, uma `div#etiquetas` vazia com `aria-hidden="true"`. Fora da `div.fixo`, um `span#dentro` com `position: absolute; top: 200svh`, para o link da abertura cair com a caixa já aberta.
4. **`#como`, 100svh.** `.como-topo` com o `h2` "Trocar a bateria leva três passos", menor que os outros. `.janela` ocupa a metade esquerda e esconde o que passa dela, com a borda direita suavizada por máscara. Dentro, `ol.trilho` com 300% de largura e três `li.passo` lado a lado, cada um com `h3` e `p`. Embaixo, `ul.marcha` com `aria-hidden="true"` e três itens, cada um com uma barra `<i>` e um nome: Soltar, Trocar e Fechar. No celular, `#como` tem altura automática, os passos ficam empilhados com 100svh cada, o texto fica no fim de cada um e `.marcha` some.
   - Solte os quatro parafusos: "A chave vem junto, presa na alça. A tampa sai inteira na sua mão."
   - Troque a peça que falhou: "A bateria antiga sai puxando. A nova encaixa de um lado só, então não tem como errar."
   - Feche e aperte o play: "Os mesmos quatro parafusos voltam para o lugar. A caixa continua sendo a sua."
5. **`#prova`, fundo `--noite` opaco.** `h2` "Uma caixa que volta a tocar é uma a menos nesta conta". `dl.numeros` com três números reais. O primeiro é enorme, em `--amarelo`, com `clamp(7.5rem, 24vw, 24rem)`; os outros dois ficam empilhados ao lado:
   - 62: milhões de toneladas de lixo eletrônico no mundo, só em 2022
   - 22,3%: foi coletado e reciclado do jeito certo
   - 82: milhões de toneladas por ano é a previsão para 2030

   Abaixo, "Fonte: Global E-waste Monitor 2024, da ONU.", com link para https://ewastemonitor.info/the-global-e-waste-monitor-2024/. Depois, `.falas` com dois depoimentos em `figure`, o primeiro bem maior que o segundo. Os dois são inventados, então a legenda termina com "Depoimento de exemplo.":
   - "Troquei a bateria na mesa da cozinha, com o café ainda quente." Jussara Prado, professora em Recife
   - "Atendo caixa colada toda semana. Esta eu abri sem quebrar nada." Edmilson Rocha, técnico de som em Contagem
6. **`#detalhes`, fundo `--chao` opaco.** `h2` "Pensada para durar mais que a bateria". `.bento` com 12 colunas, espaço de 16 px e `perspective: 1400px`, e cinco `article.carta` de canto arredondado (22 px), todos diferentes entre si:
   - Sete colunas e duas linhas, em `--tinta`: "Cada peça tem código e preço", a frase "Você compra uma, e ela chega pelo correio." e uma tabela: Bateria, RM-07, R$ 89; Cone, RM-03, R$ 64; Placa, RM-06, R$ 119; Grade, RM-01, R$ 39; Alça, RM-09, R$ 28.
   - Cinco colunas, em `--amarelo`, com uma trama diagonal que some em direção ao texto: "Cone de aramida" e "É a fibra usada em coletes à prova de bala. Aqui, ela segura o grave sem deformar."
   - Cinco colunas, clara: `div#horas` vazia, que o código enche com 18 barras (`display: flex`, 74 px de altura, cada `i` com `flex: 1`). "18 horas de música" e "É quase a viagem inteira de ônibus de São Paulo a Porto Alegre."
   - Quatro colunas, clara: o desenho em linha de uma chave hexagonal, feito em SVG. "Uma chave só" e "Hexagonal, de 3 mm. Se perder, qualquer loja de ferragens tem."
   - Oito colunas, em `#bcc7c2`: texto à esquerda e, à direita, `svg#desenho` vazio com `viewBox="0 0 420 190"`, que o código preenche; traço em `--tinta`, 2 px. "O manual fica na tampa" e "O desenho das nove peças vem gravado por dentro. Você abre a caixa e já vê a ordem."

   Cada carta tem um `i.luz`: círculo de 440 px com degradê radial claro, posicionado em -220 px, que só aparece no hover. No celular, todas ocupam a largura inteira.
7. **`#reservar`, no mínimo 128svh, sem fundo.** `div.fixo` com `.fim` no canto inferior esquerdo, com até 54% da largura: `h2` "Uma caixa só, por muitos anos."; "R$ 890, com a chave e um jogo de parafusos reserva."; e o botão grande "Reservar a minha", que é um link para o WhatsApp com a mensagem "Olá! Quero reservar uma caixa de som." já escrita.
8. **Rodapé, `--noite`.** O nome da marca, o aviso de que os depoimentos são exemplos e um link para voltar ao começo.

# Como ligar o código

- No `head`, este mapa: `<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"}}</script>`.
- No fim do `body`, nesta ordem: `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js`, `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js`, `https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js` e, por último, o código deste pedido em `<script type="module">`.
- **Camadas fixas, nesta ordem, antes do `main`:** `#noite` (fundo `--noite`), `#sol` (fundo `--amarelo`) e `canvas#palco` com `aria-hidden="true"`. As três têm `position: fixed; inset: 0; pointer-events: none`, e começam com opacidade 0. `#palco` tem largura e altura de 100% e passa a opacidade 1, em 0,9 s, com a classe `.pronto`. O `main` tem `position: relative; z-index: 2`. Não dê fundo ao `main` nem a `#abertura`, `#problema`, `#virada`, `#como` e `#reservar`: o objeto aparece através deles. A cor `--chao` fica no `html`.
- **Leitura:** `div.leitura > i`, barra fixa de 4 px no topo, com `--tinta` atrás e `--amarelo` no `i`, que começa em `scaleX(0)` com origem à esquerda.
- **Cursor:** `div.mira > i`, anel de 26 px, fixo, com `left` e `top` de -13 px, opacidade 0, `pointer-events: none` e `mix-blend-mode: difference`. Ele acompanha o cursor normal, sem escondê-lo. Com a classe `.sobre`, o anel cresce para 1,9.
- **Botões com ímã:** os botões principais levam `data-ima` e o texto dentro de um `span`. O código move o botão; qualquer efeito de clique vai no `span`.
- **Números:** cada número fica em `<span data-conta="62">62</span>`; o de 22,3 usa `data-conta="22.3" data-casas="1"`. O valor final já vem escrito no HTML.
- **Barras do passo:** o `i` de `.marcha` tem um `::after` com `transform: scaleX(var(--v, 0))` e origem à esquerda.
- **Etiquetas:** o código cria `div.etiqueta > span` em `#etiquetas` e move cada uma por `transform`. O estilo é: `position: absolute; left: 0; top: 0; opacity: 0`; um `::before` de 1 x 38 px, que sobe a partir do ponto; e o `span` centralizado, 46 px acima. Com a classe `.baixo`, linha e texto descem em vez de subir. Até 820 px de largura, a linha é horizontal, com 28 px, e o texto fica 36 px à direita do ponto.
- **Fotos paradas:** três `img.foto` com `width="1600" height="900"`, sem `src` e com `alt` descritivo: `data-pose="inicio"` em `#abertura`, `data-pose="aberta"` em `#virada` e `data-pose="fim"` em `#reservar`. Ficam em `display: none` e só aparecem na versão parada, quando o código já colocou a imagem.
- O ponto de quebra do código é 820 px. Use o mesmo no CSS.

# Versão parada

Quando a pessoa pede menos movimento, ou quando as bibliotecas não carregam, o código põe a classe `.parado` no `html`. Nela:

- `#palco`, `.mira`, `#noite`, `#sol`, `.etiqueta` e `.marcha` somem, e nada tem transição (`transition: none`).
- As seções têm altura automática, `.fixo` deixa de grudar e os textos entram no fluxo normal, todos visíveis e com a margem lateral. `#problema` ganha fundo `--noite` e `#reservar`, `--amarelo`.
- Os três passos aparecem lado a lado no computador e empilhados no celular.
- No computador, `#abertura` e `#reservar` ficam em duas colunas, texto à esquerda e foto à direita, para o título aparecer na primeira tela.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 px a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou coberto pelo objeto.
- Anima só `transform` e `opacity`. O layout não pula durante o carregamento.
- Um link "Pular para o conteúdo", foco visível em todas as cores de fundo, alvos de toque com 44 px ou mais e `touch-action: manipulation` nos botões.
- Contraste mínimo de 4,5:1 nos textos.
- Não invente prêmios, clientes nem números que não estejam neste pedido.
- Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código do objeto e do movimento

```js
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = q => matchMedia(q).matches;
const temGsap = !!(window.gsap && window.ScrollTrigger && window.Lenis);
const parado = mq('(prefers-reduced-motion: reduce)') || !temGsap;
const dedo = !mq('(hover: hover) and (pointer: fine)');
const estreito = () => innerWidth <= 820;
const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => t * t * (3 - 2 * t);
const faixa = (v, a, b) => suave(limita((v - a) / (b - a)));
if (parado) document.documentElement.classList.add('parado');

/* ---------- desenhos simples ---------- */
$('#horas').innerHTML = '<i></i>'.repeat(18);
$('#desenho').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => {
  const x = 12 + i * 42, d = `M${x} 52l44-26q8-4 8 5v88q0 8-7 12l-44 26q-8 4-8-5V64q0-8 7-12z`;
  const e = `<ellipse cx="${x + 23}" cy="92" rx="${i < 4 ? 15 : 8}" ry="${i < 4 ? 32 : 16}" transform="rotate(9 ${x + 23} 92)"/>`;
  return `<path d="${d}" fill="#bcc7c2"/>${i === 8 ? '' : e}`;
}).join('') + '<path d="M14 172h392" stroke-dasharray="2 8"/>';

/* ---------- estado do objeto: um quadro-chave por momento da história ---------- */
// x,y: posição na tela (-1 a 1) · s: escala · e: peças separadas · t: tampa e parafusos · bv/bn: bateria velha/nova fora · l: luz · p: cone tocando
const base = { x: 0, y: 0, s: 1.6, rx: .16, ry: -.55, rz: 0, e: 0, t: 0, bv: 0, bn: 1, l: 1, p: 0 };
const poses = {
  largo: {
    inicio: { x: .4, y: .06, s: 1.78, rx: .2, ry: -.62, rz: .05, p: 1 },
    meio: { x: .36, y: .02, s: 1.7, rx: .12, ry: -1.25, rz: 0, l: .5 },
    escuro: { x: .56, y: 0, s: 1.62, rx: .1, ry: -2.2, l: .26 },
    escuro2: { x: .66, y: -.04, s: 1.62, rx: .16, ry: -2.75, l: .2 },
    volta: { x: .1, y: -.02, s: 1.5, rx: .2, ry: -1.5, l: 1 },
    aberta: { x: .02, y: -.02, s: 1.2, rx: .24, ry: -.98, e: 1 },
    aberta2: { x: .02, y: -.02, s: 1.2, rx: .3, ry: -.84, e: 1 },
    costas: { x: .46, y: 0, s: 1.5, rx: .2, ry: -2.55 },
    fim: { x: .47, y: -.03, s: 1.72, rx: .1, ry: -6.68, bv: 1, bn: 0, p: 1 }
  },
  estreito: {
    inicio: { y: .34, s: 1.2, rx: .2, ry: -.6, rz: .05, p: 1 },
    meio: { y: .3, s: 1.1, rx: .12, ry: -1.25, l: .4 },
    escuro: { y: .62, s: .8, rx: .1, ry: -2.2, l: .26 },
    escuro2: { y: .62, s: .8, rx: .16, ry: -2.75, l: .2 },
    volta: { y: 0, s: 1, rx: 0, ry: -1.2, l: 1 },
    aberta: { x: -.24, y: -.06, s: .67, rx: -1.02, ry: -.3, e: 1 },
    aberta2: { x: -.24, y: -.06, s: .67, rx: -.94, ry: -.42, e: 1 },
    costas: { y: .26, s: 1.08, rx: .2, ry: -2.6 },
    fim: { y: .36, s: 1.2, rx: .1, ry: -6.68, bv: 1, bn: 0, p: 1 }
  }
};
const pose = (nome, extra) => ({ ...base, ...poses[estreito() ? 'estreito' : 'largo'][nome], ...extra });
const P = pose('inicio');
let quadros = [];
function interpola(y) {
  if (!quadros.length) return;
  let i = quadros.findIndex(q => q[0] > y);
  if (i === 0) return Object.assign(P, quadros[0][1]);
  if (i < 0) return Object.assign(P, quadros.at(-1)[1]);
  const [ya, a] = quadros[i - 1], [yb, b] = quadros[i], k = suave(limita((y - ya) / Math.max(1, yb - ya)));
  for (const c in base) P[c] = a[c] + (b[c] - a[c]) * k;
}

/* ---------- história ligada ao scroll ---------- */
let lenis, cobre = null, sol = null;
if (!parado) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  lenis = new Lenis({ lerp: .11, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // cada palavra vira um trecho com opacidade própria; o texto continua sendo texto
  $$('.frases p').forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<span>${w}</span>`).join(' '); });

  const mm = gsap.matchMedia();
  mm.add({ largo: '(min-width: 821px)', estreito: '(max-width: 820px)' }, ({ conditions: { largo } }) => {
    const seda = (alvo, extra) => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: alvo, start: 'top top', end: 'bottom bottom', scrub: true, ...extra } });

    gsap.set('.frases span', { opacity: .13 }); gsap.set('.virada-t', { autoAlpha: 0, yPercent: 24 }); gsap.set('.virada-p', { autoAlpha: 0, yPercent: 40 });

    // 1. o texto sai antes de a luz apagar
    const a = seda('#abertura')
      .to('.abre-texto', { yPercent: -22, autoAlpha: 0, duration: .42, ease: 'power1.in' }, .06)
      .to('.topo', { autoAlpha: 0, duration: .2 }, .2)
      .to('#noite', { opacity: 1, duration: .4 }, .5).to({}, { duration: .1 });

    // 2. palavra por palavra
    const b = seda('#problema')
      .to('.frases span', { opacity: 1, stagger: .5, duration: 1 }, 1)
      .to('.frases', { autoAlpha: 0, yPercent: -8, duration: 2.4 }, '+=2');

    // 3. a luz volta e a caixa se abre
    const c = seda('#virada')
      .to('#noite', { opacity: 0, duration: .16 }, 0)
      .to('.virada-t', { autoAlpha: 1, yPercent: 0, duration: .1, ease: 'power2.out' }, .13)
      .to('.virada-p', { autoAlpha: 1, yPercent: 0, duration: .1, ease: 'power2.out' }, .62)
      .to(['.virada-t', '.virada-p'], { autoAlpha: 0, duration: .08 }, .92);

    // 4. três passos: em fila no computador, empilhados no celular
    let d;
    if (largo) {
      d = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#como', start: 'top top', end: () => '+=' + innerHeight * 3.4, pin: true, scrub: true, invalidateOnRefresh: true } });
      const m = $$('.marcha i');
      d.to(m[0], { '--v': 1, duration: .33 }, 0).to(m[1], { '--v': 1, duration: .33 }, .33).to(m[2], { '--v': 1, duration: .34 }, .66)
        .to('.trilho', { xPercent: -100 / 3, duration: .1, ease: 'power2.inOut' }, .29)
        .to('.trilho', { xPercent: -200 / 3, duration: .1, ease: 'power2.inOut' }, .62);
    } else {
      d = seda('#como');
      d.to({}, { duration: 1 });
      $$('.passo').forEach(p => gsap.fromTo(p.children, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: p.lastElementChild, start: 'bottom 86%', end: 'bottom 72%', scrub: true } }));
      gsap.to('.como-topo', { opacity: 0, scrollTrigger: { trigger: '.como-topo', start: 'top 24%', end: 'top 0%', scrub: true } });
    }

    // 5. números
    $$('[data-conta]').forEach(el => {
      const fim = +el.dataset.conta, casas = +(el.dataset.casas || 0), o = { v: 0 };
      const mostra = () => { el.textContent = o.v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }); };
      gsap.to(o, { v: fim, duration: 1.5, ease: 'expo.out', onUpdate: mostra, onStart: mostra, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
    });
    gsap.fromTo('.falas figure', { yPercent: i => 26 + i * 34 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.falas', start: 'top bottom', end: 'top 45%', scrub: true } });

    // 6. as cartas chegam de alturas diferentes
    if (largo) gsap.fromTo('.carta', { y: i => [40, 130, 190, 60, 140][i] }, { y: 0, ease: 'none', clearProps: 'transform', scrollTrigger: { trigger: '.bento', start: 'top bottom', end: 'top 30%', scrub: true } });

    cobre = ScrollTrigger.create({ trigger: '#prova', start: 'top top', endTrigger: '#detalhes', end: 'bottom bottom' });
    const f = ScrollTrigger.create({ trigger: '#reservar', start: 'top bottom', end: 'bottom bottom' });
    sol = $('#sol');
    gsap.to('.leitura i', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

    const monta = () => {
      const em = (t, k) => { const s = t.scrollTrigger || t; return s.start + (s.end - s.start) * k; };
      // no celular o texto sobe junto com a página, então a troca espera o segundo passo aparecer
      const h = largo ? [.04, .27, .36, .48, .62, .68, .84] : [.02, .19, .46, .56, .68, .74, .88];
      quadros = [
        [em(a, 0), pose('inicio')], [em(a, .55), pose('meio')], [em(a, 1), pose('escuro')],
        [em(b, 1), pose('escuro2')],
        [em(c, .2), pose('volta')], [em(c, .62), pose('aberta')], [em(c, .95), pose('aberta2')],
        [em(d, h[0]), pose('costas')],
        [em(d, h[1]), pose('costas', { t: 1 })], [em(d, h[2]), pose('costas', { t: 1, ry: pose('costas').ry - .12 })],
        [em(d, h[3]), pose('costas', { t: 1, bv: 1, ry: pose('costas').ry - .2 })],
        [em(d, h[4]), pose('costas', { t: 1, bv: 1, bn: 0, ry: pose('costas').ry - .2 })], [em(d, h[5]), pose('costas', { t: 1, bv: 1, bn: 0, ry: pose('costas').ry - .2 })],
        [em(d, h[6]), pose('costas', { bv: 1, bn: 0, ry: pose('costas').ry - .3 })],
        [em(d, 1), pose('costas', { bv: 1, bn: 0, p: 1, ry: -5.7 })],
        [em(f, 0), pose('fim', { ry: -5.4, s: pose('fim').s * .8 })], [em(f, .72), pose('fim')]
      ];
    };
    ScrollTrigger.addEventListener('refresh', monta); monta();
    return () => ScrollTrigger.removeEventListener('refresh', monta);
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/* ---------- pequenas interações ---------- */
const rato = { x: 0, y: 0, v: 0 };
if (!dedo && !parado) {
  const mira = $('.mira'), mx = gsap.quickTo(mira, 'x', { duration: .28, ease: 'power3' }), my = gsap.quickTo(mira, 'y', { duration: .28, ease: 'power3' });
  addEventListener('pointermove', e => {
    const nx = e.clientX / innerWidth * 2 - 1, ny = e.clientY / innerHeight * 2 - 1;
    rato.v = Math.min(1, rato.v + Math.hypot(nx - rato.x, ny - rato.y) * .8); rato.x = nx; rato.y = ny;
    if (!mira.style.opacity) { gsap.set(mira, { x: e.clientX, y: e.clientY }); mira.style.opacity = 1; }
    mx(e.clientX); my(e.clientY);
    mira.classList.toggle('sobre', !!e.target.closest?.('a,button'));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mira.style.opacity = ''; });

  $$('[data-ima]').forEach(el => {
    const x = gsap.quickTo(el, 'x', { duration: .3, ease: 'power3' }), y = gsap.quickTo(el, 'y', { duration: .3, ease: 'power3' });
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .22); y((e.clientY - r.top - r.height / 2) * .3); });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });

  // o brilho e a inclinação só são ligados quando as cartas chegam perto da tela
  new IntersectionObserver((es, ob) => {
    if (!es[0].isIntersecting) return; ob.disconnect();
    $$('.carta').forEach(c => {
      const luz = $('.luz', c);
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        luz.style.transform = `translate(${x}px,${y}px)`;
        c.style.transform = `rotateX(${(.5 - y / r.height) * 4}deg) rotateY(${(x / r.width - .5) * 5}deg)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }, { rootMargin: '300px' }).observe($('.bento'));
}

/* ---------- a caixa de som ---------- */
async function caixa() {
  const [T, { toCreasedNormals }] = await Promise.all([import('three'), import('three/addons/utils/BufferGeometryUtils.js')]);
  const tela = $('#palco'), celular = estreito();
  const r = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true, preserveDrawingBuffer: parado, powerPreference: 'high-performance' });
  r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = !celular; r.shadowMap.type = T.PCFSoftShadowMap;
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 60); cam.position.z = 15;

  // estúdio: painéis de luz que aparecem refletidos no metal
  const est = new T.Scene(); 
  const ceu = new T.SphereGeometry(20, 32, 24), cc = [], pos = ceu.attributes.position;
  for (let i = 0; i < pos.count; i++) { const k = .1 + 1.15 * Math.pow(limita((pos.getY(i) + pos.getX(i) * -.45) / 40 + .5), 2.2); cc.push(k, k * 1.02, k); }
  ceu.setAttribute('color', new T.Float32BufferAttribute(cc, 3)); est.add(new T.Mesh(ceu, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  const painel = (cor, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(cor, cor, cor * .98), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); est.add(m); };
  painel(9, 0, 9, 2, 11, 5); painel(7, -9, 2, 3, 3, 10); painel(4, 9, 1, 5, 2.4, 9); painel(2.6, 1, 0, 12, 9, 6); painel(5, 5, 3, -9, 7, 3); painel(.8, 0, -9, 0, 12, 12);
  const pm = new T.PMREMGenerator(r), amb = pm.fromScene(est, .035); cena.environment = amb.texture; pm.dispose();
  est.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); });
  const chave = new T.DirectionalLight(0xfffaf0, 2.1); chave.position.set(-4, 7, 7); chave.castShadow = !celular;
  chave.shadow.mapSize.set(1024, 1024); chave.shadow.radius = 6; chave.shadow.bias = -.0006; chave.shadow.normalBias = .03;
  Object.assign(chave.shadow.camera, { left: -7, right: 7, top: 6, bottom: -6, near: 1, far: 24 });
  const contra = new T.DirectionalLight(0xdfeee8, 1.3); contra.position.set(5, 3, -6);
  cena.add(chave, contra);

  // trama da aramida desenhada na hora, na cor de destaque da página
  const destaque = getComputedStyle(document.documentElement).getPropertyValue('--amarelo').trim(), tom = k => '#' + new T.Color(destaque).multiplyScalar(k).getHexString();
  const tc = document.createElement('canvas'); tc.width = tc.height = 64; const g = tc.getContext('2d');
  g.fillStyle = destaque; g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = (i + j) % 2, gr = v ? g.createLinearGradient(i * 16, 0, i * 16 + 16, 0) : g.createLinearGradient(0, j * 16, 0, j * 16 + 16); gr.addColorStop(0, tom(.4)); gr.addColorStop(.5, tom(v ? 1.3 : .88)); gr.addColorStop(1, tom(.4)); g.fillStyle = gr; g.fillRect(i * 16, j * 16, 16, 16); }
  const trama = new T.CanvasTexture(tc); trama.colorSpace = T.SRGBColorSpace; trama.wrapS = trama.wrapT = T.RepeatWrapping; trama.repeat.set(26, 5); trama.anisotropy = 8;

  const M = (color, metalness, roughness, x) => new T.MeshPhysicalMaterial({ color, metalness, roughness, ...x });
  const mat = {
    verde: M('#1d4a3b', .55, .42), verde2: M('#12342a', .4, .6), alu: M('#cfd4d3', 1, .3), aco: M('#6d7573', 1, .36), escuro: M('#1a1e1d', .2, .55, { side: T.DoubleSide }),
    cone: M('#ffffff', 0, .58, { map: trama, side: T.DoubleSide, clearcoat: .25, clearcoatRoughness: .4 }), borracha: M('#151918', 0, .7, { side: T.DoubleSide }),
    cobre: M('#c9793a', 1, .32), pcb: M('#0f4d3a', .1, .5), chip: M('#141716', .1, .4), amarelo: M(destaque, .05, .45), cinza: M('#8b9391', .1, .6)
  };
  const quadrado = (l, c) => { const s = new T.Shape(), h = l / 2; s.moveTo(-h + c, -h); s.lineTo(h - c, -h); s.quadraticCurveTo(h, -h, h, -h + c); s.lineTo(h, h - c); s.quadraticCurveTo(h, h, h - c, h); s.lineTo(-h + c, h); s.quadraticCurveTo(-h, h, -h, h - c); s.lineTo(-h, -h + c); s.quadraticCurveTo(-h, -h, -h + c, -h); return s; };
  const extruda = (s, d, b = .03) => { const e = new T.ExtrudeGeometry(s, { depth: d - b * 2, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: celular ? 22 : 28 }); e.translate(0, 0, -(d - b * 2) / 2); const liso = toCreasedNormals(e, .15); e.dispose(); return liso; };
  const malha = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = !celular; return o; };
  const cil = (r1, r2, h, n = 48) => new T.CylinderGeometry(r1, r2, h, n).rotateX(Math.PI / 2);
  const seg = celular ? 48 : 96;
  const giro = (pts, n = seg) => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n).rotateX(Math.PI / 2);

  const obj = new T.Group(); cena.add(obj);
  // [nome, posição montada em z, deslocamento aberto em z]
  const pecas = [['Grade', .87, 3.5], ['Moldura', .79, 2.75], ['Cone', .5, 2.05], ['Ímã', -.05, 1.46], ['Corpo', 0, -.1], ['Alça', 0, -.1], ['Placa', -.26, -1.34], ['Bateria', -.5, -2.0], ['Tampa', -.79, -2.75]]
    .map(([nome, z, d]) => { const o = new T.Group(); o.position.z = z; obj.add(o); return { nome, z, d, o }; });
  const pc = Object.fromEntries(pecas.map(p => [p.nome, p.o]));

  [.2, .4, .6, .8].forEach(q => pc['Grade'].add(malha(new T.TorusGeometry(q, .017, 10, seg), mat.alu, 0, 0, .07 * (1 - q * q))));
  pc['Grade'].add(malha(new T.TorusGeometry(.96, .035, 14, seg), mat.alu));
  for (let i = 0; i < 3; i++) { const b = malha(new T.CapsuleGeometry(.015, 1.88, 4, 10), mat.alu, 0, 0, .035); b.rotation.z = i * Math.PI / 3 + Math.PI / 6; pc['Grade'].add(b); }

  const mol = quadrado(2.34, .5), furo = new T.Path(); furo.absarc(0, 0, .97, 0, Math.PI * 2, true); mol.holes.push(furo);
  pc['Moldura'].add(malha(extruda(mol, .13, .035), mat.alu));

  const movel = new T.Group(); pc['Cone'].add(movel);
  movel.add(malha(giro([[.26, -.17], [.4, -.1], [.56, -.01], [.68, .075], [.76, .14]]), mat.cone));
  movel.add(malha(giro([[0, -.06], [.09, -.068], [.17, -.095], [.24, -.14], [.27, -.18]]), mat.escuro));
  movel.add(malha(giro([[.75, .135], [.78, .175], [.82, .195], [.87, .18], [.9, .13]]), mat.borracha));
  pc['Cone'].add(malha(new T.TorusGeometry(.92, .035, 10, seg), mat.aco, 0, 0, .12));
  const cesto = giro([[.93, .1], [.86, .02], [.52, -.27], [.4, -.3]]); pc['Cone'].add(malha(cesto, mat.escuro));

  pc['Ímã'].add(malha(cil(.5, .5, .2, seg), mat.aco), malha(cil(.56, .56, .05, seg), mat.alu, 0, 0, .12), malha(cil(.21, .21, .17, seg), mat.cobre, 0, 0, .22));
  for (let i = 0; i < 6; i++) pc['Ímã'].add(malha(new T.TorusGeometry(.215, .012, 6, 48), mat.cobre, 0, 0, .165 + i * .024));

  const cor = quadrado(2.4, .52), dentro = quadrado(2.12, .4); cor.holes.push(new T.Path(dentro.getPoints(16).reverse()));
  pc['Corpo'].add(malha(extruda(cor, 1.44, .04), mat.verde));
  [-1, 1].forEach(l => pc['Corpo'].add(malha(new T.CylinderGeometry(.11, .11, .1, 32), mat.alu, l * .62, 1.23, 0)));

  const arco = new T.CatmullRomCurve3([[-.62, 1.26], [-.6, 1.5], [-.38, 1.66], [0, 1.7], [.38, 1.66], [.6, 1.5], [.62, 1.26]].map(([x, y]) => new T.Vector3(x, y, 0)));
  const alca = new T.TubeGeometry(arco, 60, .075, 14).scale(1, 1, 1.9); pc['Alça'].add(malha(alca, mat.escuro));

  pc['Placa'].add(malha(extruda(quadrado(1.72, .12), .05, .01), mat.pcb));
  [[-.4, .35, .42, .42], [.35, .42, .3, .2], [.42, -.1, .36, .5], [-.35, -.4, .5, .26], [.2, -.58, .22, .14]].forEach(([x, y, w, h]) => pc['Placa'].add(malha(new T.BoxGeometry(w, h, .08), mat.chip, x, y, -.06)));
  [[-.72, -.05], [-.72, .15], [.05, .1], [.05, -.15], [.7, .7]].forEach(([x, y]) => pc['Placa'].add(malha(cil(.06, .06, .14, 20), mat.alu, x, y, -.09)));

  const bateria = m => { const b = new T.Group(); b.add(malha(extruda(quadrado(1.5, .14), .06, .015), mat.escuro, 0, 0, .13)); [-.4, 0, .4].forEach(y => { const c = malha(new T.CylinderGeometry(.18, .18, 1.2, 32).rotateZ(Math.PI / 2), m, 0, y); const p = malha(new T.CylinderGeometry(.1, .1, .07, 24).rotateZ(Math.PI / 2), mat.alu, .63, y); b.add(c, p); }); return b; };
  const velha = bateria(mat.cinza), nova = bateria(mat.amarelo); pc['Bateria'].add(velha, nova);

  pc['Tampa'].add(malha(extruda(quadrado(2.34, .5), .13, .035), mat.alu), malha(extruda(quadrado(1.5, .3), .03, .008), mat.verde2, 0, 0, -.07));
  const parafusos = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => { const p = new T.Group(); p.add(malha(cil(.1, .1, .07, 32), mat.aco, 0, 0, -.03), malha(cil(.05, .05, .02, 6), mat.escuro, 0, 0, -.066), malha(cil(.045, .03, .34, 14), mat.aco, 0, 0, .17)); p.position.set(x * .88, y * .88, -.09); pc['Tampa'].add(p); return p; });

  // etiquetas em HTML que acompanham as peças; os parafusos entram como décima etiqueta
  const caixaEt = $('#etiquetas');
  const lugar = { 'Grade': [1, 1], 'Moldura': [-1, 1.2], 'Cone': [1, .97], 'Ímã': [-1, .6], 'Corpo': [-1, 1.28], 'Alça': [1, .1], 'Placa': [1, 1.05], 'Bateria': [-1, .85], 'Tampa': [1, 1.2], '4 parafusos': [-1, .14] };
  const ets = [...pecas, { nome: '4 parafusos', o: parafusos[1] }].map(p => { const [lado, raio] = lugar[p.nome], d = document.createElement('div'); d.className = 'etiqueta' + (lado < 0 ? ' baixo' : ''); d.innerHTML = `<span>${p.nome}</span>`; caixaEt.append(d); return { d, p, lado, raio }; });

  const v = new T.Vector3(); let L = 1, A = 1, meiaL = 1, meiaA = 1;
  function mede(w = tela.clientWidth, h = tela.clientHeight, dpr = Math.min(devicePixelRatio, estreito() ? 1.5 : 1.75)) {
    L = w; A = h; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    meiaA = Math.tan(cam.fov * Math.PI / 360) * cam.position.z; meiaL = meiaA * cam.aspect;
  }
  const olho = { x: 0, y: 0 };
  function aplica(S, t = 0) {
    const cabe = estreito() ? Math.min(1, cam.aspect / .5) : Math.min(1, cam.aspect / 1.5);
    obj.scale.setScalar(S.s * cabe);
    obj.position.set(S.x * meiaL, S.y * meiaA + Math.sin(t * .9) * .045 * (1 - S.e), 0);
    obj.rotation.set(S.rx + olho.y * .2, S.ry + olho.x * .32, S.rz);
    // as peças da frente saem primeiro; as de trás vêm logo depois
    pecas.forEach((p, i) => { const k = faixa(S.e, i * .035, .68 + i * .035); p.o.position.z = p.z + p.d * k; });
    pc['Alça'].position.y = faixa(S.e, .3, 1) * .34;
    const ab = Math.max(S.t, 0), par = Math.max(faixa(ab, 0, .5), faixa(S.e, .1, .75)), sai = faixa(ab, .38, 1);
    parafusos.forEach((p, i) => { const k = faixa(par, i * .1, .7 + i * .1); p.position.z = -.09 - k * .62; p.rotation.z = -k * 9; });
    pc['Tampa'].position.z -= sai * 1.25; pc['Tampa'].position.x = sai * (estreito() ? 5 : 1.5); pc['Tampa'].position.y = estreito() ? 0 : -sai * sai * 4.4; pc['Tampa'].rotation.y = sai * .5; pc['Tampa'].rotation.x = -sai * .5;
    [[velha, S.bv, -1], [nova, S.bn, 1]].forEach(([b, k, lado]) => { const z = faixa(k, 0, .45), y = faixa(k, .35, 1); b.visible = k < .995; b.position.set(estreito() ? -y * 5 : 0, estreito() ? 0 : lado * y * 5.4, -z * 1.35); b.rotation.set(lado * y * .7, 0, y * .5); });
    movel.position.z = S.p * (Math.sin(t * 7.4) * .012 + Math.sin(t * 3.1) * .01) + rato.v * S.p * Math.sin(t * 34) * .022;
    cena.environmentIntensity = .95 * S.l; chave.intensity = 2.1 * S.l * S.l; contra.intensity = .35 + .95 * S.l;
  }
  function etiqueta(S) {
    const op = faixa(S.e, .8, .98); if (!op && !etiqueta.on) return; etiqueta.on = op > 0;
    const m = estreito(); obj.updateMatrixWorld(true);
    ets.forEach(({ d, p, lado, raio }) => {
      p.o.localToWorld(v.set(0, p.nome === 'Alça' ? (m ? .95 : 1.7) : 0, 0));
      if (m) v.x = obj.position.x + 1.5 * obj.scale.x; else v.y += lado * raio * obj.scale.y;
      v.project(cam);
      d.style.transform = `translate(${(v.x * .5 + .5) * L}px,${(-v.y * .5 + .5) * A}px)`; d.style.opacity = m && p.nome === '4 parafusos' ? 0 : op;
    });
  }

  if (parado) { // três fotos paradas no lugar da animação
    mede(1600, 900, 1);
    for (const img of $$('.foto')) { aplica({ ...base, ...poses.largo[img.dataset.pose], x: 0, y: 0, ry: poses.largo[img.dataset.pose].ry }); r.render(cena, cam); img.src = tela.toDataURL('image/webp', .9); }
    limpa(); return;
  }

  mede(); let ant = 0, tempo = 0, vivo = true;
  addEventListener('resize', () => { if (tela.clientWidth !== L || Math.abs(tela.clientHeight - A) > 90 || !estreito()) mede(); }, { passive: true });
  function quadro(ms) {
    const dt = Math.min(.05, (ms - ant) / 1000 || 0); ant = ms; tempo += dt;
    const y = lenis.scroll, coberto = cobre && y > cobre.start && y < cobre.end;
    if (cobre) sol.style.opacity = y > cobre.start ? 1 : 0;
    if (coberto) return;                        // nada do 3D aparece aqui, então não gasta bateria
    const k = 1 - Math.exp(-5 * dt); olho.x += (rato.x - olho.x) * k; olho.y += (rato.y - olho.y) * k; rato.v *= Math.exp(-3 * dt);
    interpola(y); aplica(P, tempo); etiqueta(P); r.render(cena, cam);
  }
  await r.compileAsync(cena, cam);
  r.setAnimationLoop(quadro); tela.classList.add('pronto');
  tela.addEventListener('webglcontextlost', e => { e.preventDefault(); r.setAnimationLoop(null); tela.classList.remove('pronto'); });
  tela.addEventListener('webglcontextrestored', () => { r.setAnimationLoop(quadro); tela.classList.add('pronto'); });
  addEventListener('pagehide', e => { if (!e.persisted) limpa(); });

  function limpa() {
    if (!limpa.feito) limpa.feito = true; else return;
    r.setAnimationLoop(null);
    cena.traverse(o => o.geometry?.dispose()); Object.values(mat).forEach(m => m.dispose()); trama.dispose(); amb.dispose(); chave.shadow.map?.dispose(); r.dispose(); r.forceContextLoss();
  }
}
caixa().catch(e => console.warn('A cena 3D não abriu; a página segue só com o texto.', e));
```
