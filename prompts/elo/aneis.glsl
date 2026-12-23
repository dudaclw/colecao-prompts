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
