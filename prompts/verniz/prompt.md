Crie um site de uma página para um estúdio de estética automotiva. O resultado precisa parecer obra de um estúdio de design premiado: uma imagem inesquecível, uma única ideia levada até o fim e muito espaço.

Entregue um único arquivo, `index.html`, com o CSS e o JavaScript dentro dele. Não use bibliotecas, frameworks, imagens externas nem emojis. Os únicos endereços externos permitidos são o Google Fonts e o link do WhatsApp.

# A ideia

Quem trabalha com pintura de carro confere o próprio serviço tentando ler um letreiro refletido na lataria. Se a pintura está riscada, as letras viram um borrão. Se está polida, dá para ler.

O site inteiro é esse teste. O nome do estúdio está escrito com luz no teto e só aparece no reflexo do carro. A pessoa rola a página: a silhueta surge no escuro, as luzes acendem, o nome aparece borrado, uma linha de polimento atravessa a lataria e, atrás dela, o nome fica nítido. No fim, a água forma gotas sobre as letras. Quem visita também pode escrever o próprio nome no letreiro e vê-lo refletido no capô.

O carro e as luzes já estão programados no fim deste pedido. Use o código exatamente como está, sem simplificar. O seu trabalho é ligar esse código à página e construir em volta dele um site à altura.

# A marca

- Nome: {{nome|Verniz}}
- O que faz: {{faz|polimento, proteção cerâmica e limpeza detalhada de carros}}
- Cidade: {{onde|Curitiba, Paraná}}
- WhatsApp de exemplo: https://wa.me/{{whatsapp|5500000000000}}
- Tom: calmo e técnico, como quem mostra o trabalho com uma lanterna na mão. Frases completas, sem exclamação e sem "premium", "top" ou "o melhor"

# Cores e letras

- Estúdio `{{cor:Fundo escuro|#08090b}}`: a cena, o painel de defeitos e o orçamento
- Bancada `#e4e7ea`: fundo das seções de leitura, como a sala com todas as luzes acesas
- Grafite `#14171b`: textos sobre a Bancada
- Lâmpada `#f4f3ef`: textos sobre o Estúdio e botão principal
- Alumínio `#a4aab3` sobre o Estúdio e `#4b525b` sobre a Bancada: textos de apoio
- A única cor viva da página é a do carro, `--pintura`. Ela começa em `{{cor:Cor do carro|#a3121b}}`, muda com a escolha da pessoa e aparece também nas barras de Serviços. Nunca em texto

Uma família só, do Google Fonts: `Archivo` com os eixos de largura e peso (`family=Archivo:wdth,wght@100..125,400..800`). Títulos com largura 125, peso 600, espaço entre letras de -0,035em e entrelinha 1. Textos com largura 100, peso 400, 17 px ou mais, entrelinha 1,55 e linhas de até 60 caracteres. `h1` em `clamp(40px, 5.6vw, 88px)`; `h2` em `clamp(34px, 4.6vw, 72px)`; títulos da cena em `clamp(28px, 3vw, 46px)`.

Nada de degradê decorativo, cartão com sombra, ícone genérico, brilho em volta de botão, texto pequeno em maiúsculas acima do título nem numeração 01, 02, 03. Botões com cantos de 6 px, 52 px de altura e texto que diz o que acontece.

# O estúdio

Uma seção de 560svh com um quadro fixo dentro (`position: sticky; top: 0; height: 100svh; overflow: hidden`) e o canvas cobrindo tudo. `K` vai de 0 a 1 ao longo da seção e persegue a rolagem com suavidade.

O carro fica à direita e embaixo. Os textos ficam direto sobre o escuro, sem caixa, no alto à esquerda: começam a 15svh do topo e têm até `min(38vw, 520px)` de largura. No celular, o carro ocupa o meio da tela, então o texto fica logo abaixo do menu e termina antes de 34svh. Só um texto aparece por vez, com transição de opacidade de 300 ms, e os outros recebem `inert`.

| K | Título | Texto |
|---|---|---|
| 0 a 0,13 | O brilho se lê no capô (`h1`) | Polimento, proteção cerâmica e limpeza detalhada em Curitiba. Botão "Pedir orçamento" |
| 0,26 a 0,42 | Aqui ainda não dá para ler | Milhares de riscos finos espalham a luz, e o letreiro do teto vira um borrão. |
| 0,50 a 0,74 | Agora leia de novo | O polimento nivela a pintura. Quando as letras aparecem inteiras, o trabalho terminou. |
| 0,84 a 1 | A água não se espalha | Com a proteção, ela forma gotas e escorre antes de secar na pintura. Botão "Pedir orçamento" |

Troque a cidade do texto de abertura pela da marca. No `h1`, ajuste a quebra para nenhuma linha terminar em palavra curta.

- **Menu:** nome à esquerda e, à direita, Serviços, Proteção e Orçamento. No celular, só o nome e Orçamento. Sobre a Bancada, o menu muda para Grafite.
- **Mover a luz:** o mouse, ou o arraste horizontal no toque, desloca o letreiro e os tubos do teto, e os reflexos andam pela lataria. O código já faz isso com `M` e `A`. No toque, a rolagem vertical continua normal. Um botão "Mover a luz" faz o mesmo pelas setas do teclado.
- **Letreiro:** a partir de K 0,50, um campo no canto inferior esquerdo, com o rótulo "Escreva seu nome no letreiro" e até 10 caracteres. Cada letra digitada aparece na hora no reflexo. Vazio, volta o nome da marca. No celular, fica logo acima das cores. Digitar não pode mover a página.
- **Cor do carro:** a partir de K 0,26, quatro botões redondos de 44 px no canto inferior direito, em um grupo com nome acessível. A primeira é a cor da marca; as outras são azul `#17327e`, verde `#0f5238` e grafite `#43464c`. Marque a escolhida com um anel em Lâmpada. A troca leva 700 ms. Converta a cor para o uniform `C` com `pow(canal / 255, 2.2) * 1.35`.
- **Pular a cena:** um link discreto e visível, no canto inferior direito da abertura, que leva aos serviços.

# O resto da página

Quando a cena termina, as luzes da sala se acendem: a página passa de Estúdio para Bancada em um corte reto, sem degradê. Use `clamp(96px, 13vw, 200px)` entre as seções. Só o painel de defeitos, a tela final e a cena se movem; o resto aparece pronto, sem efeito de entrada.

1. **Serviços, sobre Bancada.** Título "Quanto tempo o carro fica aqui". Quatro linhas largas, separadas só por espaço: lavagem detalhada (4 horas, a partir de R$ 280), limpeza interna (1 dia, R$ 650), polimento (2 dias, R$ 1.400) e proteção cerâmica (3 dias, R$ 2.600). Cada linha tem nome em tamanho de título pequeno, uma frase com o que inclui, a duração como barra em `--pintura`, na mesma escala de tempo, e o preço alinhado à direita. A primeira barra é curta de propósito: não a aumente. Avise, uma vez, que preços e prazos são exemplos e dependem do estado do carro.
2. **Ache o defeito, sobre Estúdio, de borda a borda.** Título "Passe a luz". Um painel de pintura na cor escolhida, com 70svh de altura, desenhado em canvas 2D. A pessoa move uma lâmpada redonda pelo painel, e os defeitos só aparecem perto dela: riscos em círculo ao redor do reflexo, marca de água, mancha de pássaro e holograma, que são as faixas deixadas por um polimento malfeito. O painel já abre com a luz sobre o primeiro. Ao encontrar cada um, a pessoa lê, ao lado, o nome e como se corrige, e um contador mostra quantos faltam. Um botão "Polir o painel" limpa tudo da esquerda para a direita em 1,2 s, e depois vira "Ver os defeitos de novo". Também funciona pelas setas, e os quatro defeitos existem em lista para leitor de tela. Textos:
   - Riscos em círculo: vêm de pano seco e escova de lava-rápido. O polimento remove.
   - Marca de água: é mineral que ficou depois que a gota secou. Um produto ácido dissolve, e o polimento termina.
   - Mancha de pássaro: a acidez corrói a pintura em poucas horas. Se for rasa, sai no polimento. Se for funda, só com repintura.
   - Holograma: aparece no sol, em faixas. Some com um polimento mais fino.
3. **Proteção, sobre Bancada.** Título "Quanto tempo ela segura". Três faixas de pintura, uma embaixo da outra, na mesma escala de 0 a 24 meses: cera, 2 meses; selante, 6 meses; cerâmica, 24 meses. Cada faixa é um retângulo na cor do carro, coberto de gotas redondas em CSS ou SVG até onde a proteção dura. Depois desse ponto a faixa fica fosca e sem gotas. O nome e o tempo ficam acima dela. Diga que os valores são exemplos e que a duração depende do uso e da lavagem.
4. **O dia do carro, sobre Bancada.** Título "Da chegada à entrega". Cinco etapas em sequência, com título e uma frase concreta em cada: chegada, inspeção com luz, trabalho, conferência e entrega. No computador, em uma linha horizontal; no celular, na vertical. A conferência é a etapa de destaque, com o dobro da largura, e retoma a ideia: "Apagamos a sala, acendemos o letreiro e lemos o nome no capô. Se uma letra quebrar, o carro volta para o polimento."
5. **Orçamento, sobre Estúdio.** Título "Conte como está a pintura". Formulário com serviço, modelo do carro, cor (já preenchida com a escolhida) e estado da pintura, este com três opções: "Está boa, quero proteger", "Tem riscos finos" e "Tem manchas". Cada campo tem rótulo visível, e o erro diz o que falta, ao lado do campo. Mostre a mensagem pronta ao lado, atualizada a cada resposta. O botão "Enviar pelo WhatsApp" abre o link com essa mensagem e lembra a pessoa de anexar fotos na conversa.
6. **Rodapé, sobre Estúdio.** Uma linha com nome, cidade, ano e WhatsApp.

# Como ligar o código da imagem

- WebGL 1, com `alpha: false`, `antialias: false` e um triângulo que cobre a tela. Chame `gl.getExtension('EXT_shader_texture_lod')` antes de compilar. Sem WebGL ou sem essa extensão, mostre a silhueta do carro em SVG, só com a linha de luz sobre o teto e o capô.
- Uniforms: `R` (tamanho do canvas em pixels), `K` (rolagem, de 0 a 1), `M` (luz, de -1 a 1 nos dois eixos), `A` (1 enquanto a pessoa move a luz, 0 sem isso, com suavidade), `C` (cor do carro), `Q` (1 em movimento, 4 no quadro parado) e `N` (a textura do letreiro).
- **O letreiro** é um canvas 2D de 1024 x 512, fundo preto e texto branco, enviado como textura. Desenhe de novo quando a fonte terminar de carregar e a cada letra digitada:

```js
function letreiro(texto) {
  x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512)
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'
  // nome longo com espaço vira duas linhas, para as letras continuarem grandes
  const p = texto.trim().split(/\s+/), m = Math.ceil(p.length / 2)
  const linhas = texto.length > 8 && p.length > 1 ? [p.slice(0, m).join(' '), p.slice(m).join(' ')] : [texto]
  x.font = '800 100px Archivo, Arial, sans-serif'
  const corpo = Math.min(420 / linhas.length, 96000 / Math.max(...linhas.map(l => x.measureText(l).width)))
  x.font = `800 ${corpo}px Archivo, Arial, sans-serif`
  linhas.forEach((l, i) => x.fillText(l, 512, 270 + (i - (linhas.length - 1) / 2) * corpo * 1.02))
  gl.bindTexture(gl.TEXTURE_2D, textura)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, x.canvas)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
}
```

- Em movimento, no máximo 1.100 px no maior lado (900 px em telas de toque) e `Q` em 1. Com tudo parado, desenhe um último quadro com até 1.800 px (1.500 px em telas de toque) e `Q` em 4, e pare o laço.
- Se a mediana de 10 quadros passar de 40 ms, reduza em 25% o limite em movimento, até 560 px. Use a mediana, e não a média, para um tranco isolado não derrubar a qualidade. Depois de uma redução, o quadro parado usa 1.200 px e `Q` em 1, e nunca menos que isso: é nele que a pessoa lê o nome no capô.
- Só pare o laço quando todos os valores chegarem ao alvo, com diferença menor que 0,0005. Religue a cada rolagem, toque, tecla, letra digitada, troca de cor ou redimensionamento.
- Pare quando a cena sair da tela ou a aba estiver oculta. Ao redimensionar, redesenhe no mesmo instante. Se o contexto WebGL se perder, recrie tudo quando ele voltar.
- O canvas tem `aria-hidden="true"` e `touch-action: pan-y`.

# Qualidade obrigatória

- `lang="pt-BR"`, um único `h1`, `title`, `meta description` e `name="viewport"`.
- Funciona de 360 a 1.920 px, e também em 360 x 640, sem rolagem horizontal e sem texto cortado ou sobreposto. Nenhum texto fica sobre o letreiro refletido. Confira que o texto, o campo do letreiro e as cores não se encontram no celular.
- Contraste mínimo de 4,5:1 em todos os textos, inclusive sobre a cena.
- Tudo funciona pelo teclado, com foco visível nos dois fundos e alvos de toque de 44 px ou mais.
- Com `prefers-reduced-motion: reduce`: sem quadro fixo, a imagem aparece parada com `K` em 0,74 e os textos vêm abaixo, em lista. O letreiro e a cor do carro continuam mudando, sem transição.
- Inclua `[hidden] { display: none !important; }`. A rolagem até uma seção não pode esconder o título atrás do menu.
- Não invente prêmios, clientes, depoimentos nem garantias. Não use marca nem modelo de carro real. Nenhum erro no console.

Antes de terminar, releia o arquivo inteiro e confira cada item desta lista.

# O código da imagem (GLSL)

```glsl
#extension GL_EXT_shader_texture_lod : enable
precision highp float;
uniform vec2 R,M; uniform float K,A,Q; uniform vec3 C; uniform sampler2D N;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float a=0.,b=.5;for(int i=0;i<4;i++){a+=b*n(p);p=mat2(.8,-.6,.6,.8)*p*2.03+3.1;b*=.5;}return a;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float g(float x,float s){x/=s;return exp(-x*x);}
float smin(float a,float b,float k){float x=max(k-abs(a-b),0.)/k;return min(a,b)-x*x*x*k/6.;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float px;
// perfil do carro: capô, teto e traseira em curvas contínuas, para o reflexo correr sem quebrar
float capo(float x){float a=x+.55;return .845-.055*a*a*step(a,0.)+.03*ss(.2,1.5,x)-.08*ss(1.6,2.5,x);}
float teto(float x){float s=x-.30;return 1.23-.36*pow(max(-s,0.)/1.05,2.)-.35*pow(max(s,0.)/1.42,2.);}
float corpo(vec3 p){
  float z=abs(p.z),ar=min(abs(p.x+1.36),abs(p.x-1.34));
  float t=capo(p.x)+.020*g(ar,.55)*ss(.3,.9,z)-.055*z*z;
  float w=.90+.05*g(ar,.44)-.07*pow(abs(p.x)/2.2,4.)-.34*(p.y-.52)*(p.y-.52)-.022*g(p.y-.36,.07)*ss(1.,.6,abs(p.x));
  float a=smax(p.y-t,z-w,.30);
  a=smax(a,-p.x-2.16+.34*z*z+.5*(p.y-.50)*(p.y-.50),.34);
  a=smax(a,p.x-2.12+.22*z*z+.55*(p.y-.62)*(p.y-.62),.24);
  a=smax(a,.17-p.y,.08);
  float c=smax((p.y-teto(p.x)+.10*z*z)*.78,(z-.80+.42*max(p.y-.62,0.)+.05*p.x*p.x)*.92,.22);
  float d=smin(a,max(max(c,.45-p.y),p.x-1.95),.13);
  float r=length(vec2(ar,p.y-.345));
  return smax(d,-max(r-.372,.50-z),.025);}
float roda(vec3 p){vec2 q=vec2(min(abs(p.x+1.36),abs(p.x-1.34)),p.y-.345);float z=abs(abs(p.z)-.725);
  float l=length(q);return max(smax(l-.345,z-.115,.04),-max(l-.245,.075-z));}
float mt;
float map(vec3 p){float b=max(max(abs(p.x)-2.3,abs(p.z)-1.),p.y-1.3);if(b>.3)return b;float c=corpo(p),r=roda(p);mt=c<r?0.:1.;return min(c,r);}
// luzes do estúdio: dois tubos, o letreiro com o nome e uma faixa em cada parede. b é o quanto o reflexo está borrado
float faixa(float x,float w,float b){return ss(w+b,w-b,abs(x))*w/(w+b*.6);}
vec3 luz(vec3 o,vec3 d,float b){
  float on=ss(.02,.30,K),lt=ss(.16,.40,K);vec3 c=vec3(.004,.005,.007)+vec3(.018,.021,.026)*ss(-.1,.9,d.y)*on;
  if(d.y>.02){vec3 p=o+d*(3.1-o.y)/d.y;p.x-=M.x*1.3*A;p.z-=M.y*.7*A;
    float f=exp(-length(p.xz)*.10);
    for(int i=0;i<2;i++){float z=p.z-(i==0?-1.75:3.7);c+=vec3(1.,.97,.93)*4.2*f*faixa(z,.09,.02+b*.5)*ss(7.5,6.,abs(p.x))*on;c+=vec3(.5,.55,.62)*.10*exp(-abs(z)*1.6)*f*on;}
    vec2 u=p.xz-vec2(1.,1.);u=vec2(-u.y*.95+u.x*.31,u.x*.95+u.y*.31)/vec2(3.7,2.7)+.5;
    if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)c+=vec3(1.,.96,.90)*3.6*lt*texture2DLodEXT(N,u,b*7.5).r*ss(0.,.02,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));}
  float az=abs(d.z);if(az>.05){vec3 p=o+d*(4.6-sign(d.z)*o.z)/az;
    c+=vec3(.92,.96,1.)*2.6*faixa(p.y-1.75,.10,.02+b*.4)*ss(-5.,-4.6,p.x+M.x*A-10.5*(1.-ss(.02,.14,K)))*ss(5.,4.6,p.x);
    c+=vec3(.05,.06,.075)*g(p.y-1.75,.9)*ss(6.,2.,abs(p.x));}
  return c;}
float mar(vec3 o,vec3 d,float mx){float t=0.;for(int i=0;i<110;i++){float m=map(o+d*t);if(m<.0007*(1.+t))return t;t+=m*.82;if(t>mx)break;}return -1.;}
vec3 nor(vec3 p){vec2 e=vec2(.003,0);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
float lin(float x,float w){return ss(w+px,w,abs(x));}
// gotas: altura de cada uma em xy, tamanho em z
vec3 gota(vec2 p,float e,float s){p*=e;vec2 i=floor(p);vec2 q=fract(p)-.5-(vec2(h(i+s),h(i+s+7.))-.5)*.56;float r=(.05+.27*pow(h(i+s+3.),2.2))*step(.25,h(i+s+11.));q.y*=.92;float l=length(q);return l<r?vec3(q/r,1.-l/r):vec3(0);}
vec3 som(vec3 p,vec3 d,float t){
  map(p);float ma=mt;vec3 n0=nor(p),c;float z=abs(p.z),on=ss(.02,.35,K);
  if(ma>.5){vec2 q=vec2(p.x+(p.x<0.?1.36:-1.34),p.y-.345);float l=length(q),a=atan(q.y,q.x);
    if(l>.25)return vec3(.003)+luz(p,reflect(d,n0),.9)*.012;
    float s=abs(mod(a+.15,1.2566)-.6283),r=ss(.03,.0,abs(s-.16)*l-.012*ss(0.,.25,l));r=max(r,max(ss(.224,.232,l),ss(.060,.052,l)));
    vec3 m=normalize(vec3(q*(.5-1.6*l)+.25*vec2(cos(a),sin(a))*sign(s-.16),sign(p.z)));
    return mix(vec3(.003),vec3(.03,.032,.036)*on+luz(p,reflect(d,m),.45)*.42,r);}
  // vidro
  float y=p.y,s=p.x-.30,tp=teto(p.x)+.0-.10*z*z;float vid=0.,lat=ss(.45,.6,abs(n0.z));
  float jl=min(tp-.075-y,y-.845-.02*p.x);vid=lat*ss(-px,px,jl)*ss(-px,px,1.18-abs(p.x-.24))*(1.-lin(p.x-.40,.022));
  float pb=ss(.66,.60,z+.25*(y-.8));vid=max(vid,(1.-lat)*pb*ss(-px,px,y-.86)*ss(.03,-.03,abs(s)<.42?1.:-1.)*ss(.05,.09,abs(n0.x)));
  // estado da pintura: 1 = maltratada, 0 = polida. A linha do polimento atravessa o carro
  float xf=mix(-2.9,2.9,ss(.42,.68,K)),su=ss(-.05,.05,p.x-xf+.04*sin(p.z*3.));
  vec2 u=abs(n0.y)>.6?p.xz:abs(n0.z)>.5?p.xy:p.zy;
  vec3 m=n0;float ar=0.,bl=.0;
  if(su>.01&&vid<.5){float po=fb(u*3.+7.);bl=su*(.60+.25*po);
    for(int i=0;i<3;i++){float f=float(i);vec2 v=mat2(.8,-.6,.6,.8)*u*(4.2+f*2.1)+f*9.;vec2 id=floor(v),q=fract(v)-.5;vec2 ce=(vec2(h(id+f),h(id+f+5.))-.5)*.5;float l=length(q-ce),k=l*(26.+f*7.);
      ar+=ss(.16,.0,abs(fract(k)-.5))*ss(.42,.72,n(vec2(atan(q.y-ce.y,q.x-ce.x)*2.,floor(k)*3.7+f*40.)))*ss(.5,.36,l);}
    ar*=su;}
  float go=ss(.80,.93,K),gl=0.;vec3 dr=vec3(0);
  if(go>0.&&vid<.5){dr=gota(u,6.5,0.);if(dr.z==0.)dr=gota(u+3.7,12.,2.);if(dr.z==0.)dr=gota(u+1.3,23.,5.)*step(px,.006);
    if(dr.z>1.-go){gl=ss(0.,.12,dr.z);vec3 e1=abs(n0.y)>.6?vec3(1,0,0):abs(n0.z)>.5?vec3(1,0,0):vec3(0,0,1),e2=abs(n0.y)>.6?vec3(0,0,1):vec3(0,1,0);m=normalize(n0+1.25*(e1*dr.x+e2*dr.y));}}
  float nv=max(dot(n0,-d),0.),fr=.05+.95*pow(1.-nv,5.);
  vec3 r=reflect(d,m);if(r.y<0.&&p.y<.5)r.y*=.4;
  float amb=on*(.30+.80*max(n0.y,0.)+.12*ss(.2,1.,z));
  vec3 tin=C*(.05+.95*pow(nv,2.4))*amb*.50;
  tin+=C*1.6*luz(p,reflect(d,n0),.95)*.08*nv;
  tin=mix(tin,mix(tin,vec3(.060,.057,.052)*amb,.42),su);
  tin=mix(tin,vec3(.0015),vid);
  vec3 e=luz(p,r,max(bl,vid*su*.55));
  c=tin*(1.-.25*gl)+e*(fr*1.25+.15*(1.-su*.55)+.08*vid);
  c+=ar*(luz(p,reflect(d,n0),.75)*.42+vec3(.004)*on);
  if(gl>0.){c+=vec3(1.)*pow(max(dot(normalize(vec3(dr.xy,.6)),normalize(vec3(-.5,.6,.62))),0.),50.)*.9;c+=C*.5*ss(.2,.9,length(dr.xy))*max(dot(dr.xy,vec2(.6,-.6)),0.);c*=mix(.55,1.,ss(0.,.18,dr.z));}
  // vãos das portas, capô e saia
  c*=mix(.12,1.,ss(.400,.408,length(vec2(min(abs(p.x+1.36),abs(p.x-1.34)),y-.345))));
  float v=lat*max(lin(p.x+.62+.10*(y-.5),.004)*ss(.24,.27,y)*ss(.86,.84,y),lin(p.x-.62-.18*(y-.5),.004)*ss(.24,.27,y)*ss(.86,.84,y));
  v=max(v,ss(.5,.7,n0.y)*lin(z-.77-.05*(p.x+1.4)*(p.x+1.4),.003)*ss(-.80,-.82,p.x)*ss(-1.95,-1.93,p.x));
  c*=1.-.8*v;c+=pow(1.-nv,3.)*ss(.05,.8,n0.y)*vec3(.95,.97,1.)*1.1*(1.-ss(.05,.20,K));c*=mix(.25,1.,ss(.17,.34,y));
  // faróis e lanterna em linha
  float fa=ss(.05,.16,K);
  if(p.x<-1.5){float q=lin(y-.60-.02*z,.008)*ss(.34,.38,z)*ss(.86,.80,z);c=mix(c,vec3(1.,.97,.92)*3.,q*fa);c=mix(c,vec3(.002),ss(.0,.02,.045-abs(y-.31))*ss(.60,.56,z)*.9);}
  if(p.x>1.6)c=mix(c,vec3(1.,.03,.02)*2.2,lin(y-.70,.012)*ss(.82,.78,z)*fa);
  return c;}
vec3 cor(vec2 f){
  vec2 u=(2.*f-R)/min(R.x,R.y*1.5);float W=ss(.75,1.25,R.x/R.y);
  float a=ss(.05,.34,K),b=ss(.76,.95,K);
  u.x-=W*(.30*a+.16*b);u.y-=(1.-W)*.10*a;
  // três câmeras: perfil na penumbra, capô de frente, gotas de perto
  vec3 o=mix(vec3(-1.1,.62,-8.2),mix(vec3(-6.0,2.35,-1.9),vec3(-5.2,2.15,-2.0),W),a);o=mix(o,vec3(-3.05,1.75,-1.25),b);
  vec3 al=mix(vec3(0.,mix(.62,.80,W),0.),mix(vec3(-.6,.40,0.),vec3(-.55,.62,-.10),W),a);al=mix(al,vec3(-1.05,.74,-.10),b);
  float fo=mix(mix(3.1,3.0,W),mix(3.35,2.75,W),a);fo=mix(fo,mix(2.3,2.0,W),b);
  vec3 w=normalize(al-o),r=normalize(cross(vec3(0,1,0),w)),v=cross(w,r),d=normalize(u.x*r+u.y*v+fo*w),c;
  px=1.6/(min(R.x,R.y*1.5)*fo)*length(al-o);
  float t=mar(o,d,14.);
  if(t>0.)c=som(o+d*t,d,t);
  else if(d.y<0.){float tt=-o.y/d.y;vec3 p=o+d*tt,rd=normalize(reflect(d,vec3(0,1,0))+.012*vec3(h(f)-.5,0,h(f+9.)-.5));
    float t2=mar(p+vec3(0,.01,0),rd,6.);vec3 k=t2>0.?som(p+rd*t2,rd,t2):luz(p,rd,.8)*.45;
    float sb=ss(-.05,.75,length(max(abs(p.xz)-vec2(1.9,.65),0.)));
    c=k*(.10+.55*pow(1.+d.y,5.))*(t2>0.?exp(-(p.y+rd.y*t2)*1.4):1.)+vec3(.016,.018,.022)*sb*ss(.02,.35,K)*exp(-length(p.xz)*.18);c*=exp(-max(tt-6.,0.)*.22);}
  else c=vec3(.020,.024,.031)*ss(0.,.5,d.y)*ss(-.1,.4,K)+vec3(.012,.014,.018)*exp(-abs(d.y-.16)*7.-abs(u.x)*.6)*ss(0.,.10,d.y)*(1.-a);
  return c;}
void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){if(float(i)>=Q)break;float f=float(i);c+=min(cor(gl_FragCoord.xy+(Q>1.?vec2(mod(f,2.)-.5,floor(f*.5)-.5)*.5:vec2(0))),4.);}
  c/=Q;c=c/(1.+max(c-.65,0.)*.8);c=pow(clamp(c,0.,1.),vec3(.4545));gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.014,1);}
```
