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
