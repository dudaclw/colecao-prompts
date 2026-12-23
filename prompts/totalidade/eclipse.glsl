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
