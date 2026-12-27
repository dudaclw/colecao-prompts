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
