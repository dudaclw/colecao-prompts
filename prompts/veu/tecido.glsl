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
