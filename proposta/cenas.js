// Cada cena: d(c, w, h, t, m, s). c = contexto 2D, m = ponteiro {x,y em px, nx,ny de -1 a 1, p = pressionado 0..1, on}, s = estado guardado.
const TAU = Math.PI * 2, lim = (v, a, b) => Math.max(a, Math.min(b, v)), acaso = i => { const s = Math.sin(i * 91.7 + 3.1) * 43758.5; return s - Math.floor(s); };

/* ---------- WebGL compartilhado ---------- */
const GL = (() => {
  const cv = document.createElement('canvas'), g = cv.getContext('webgl', { preserveDrawingBuffer: true }), feitos = new Map();
  const base = `precision highp float;uniform vec2 R,M;uniform float T,P,O;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 pal(float t){return .5+.5*cos(6.2832*(t+vec3(.02,.34,.62)));}
`;
  function programa(frag) {
    if (feitos.has(frag)) return feitos.get(frag);
    const p = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, base + frag]]) {
      const k = g.createShader(t); g.shaderSource(k, s); g.compileShader(k);
      if (!g.getShaderParameter(k, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(k));
      g.attachShader(p, k);
    }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p);
    const r = { p, u: Object.fromEntries(['R', 'M', 'T', 'P', 'O'].map(k => [k, g.getUniformLocation(p, k)])) };
    feitos.set(frag, r); return r;
  }
  if (g) { g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); }
  return {
    ok: !!g,
    // max = pixels no maior lado; mantém as cenas pesadas leves
    pinta(c, frag, w, h, t, mx, my, p, o = 1, max = 900) {
      if (!g) return;
      const e = Math.min(1, max / Math.max(w, h)), W = Math.max(2, Math.round(w * e)), H = Math.max(2, Math.round(h * e));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const q = programa(frag); g.useProgram(q.p); g.viewport(0, 0, W, H); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      g.uniform2f(q.u.R, W, H); g.uniform2f(q.u.M, mx, my); g.uniform1f(q.u.T, t); g.uniform1f(q.u.P, p); g.uniform1f(q.u.O, o);
      g.drawArrays(g.TRIANGLES, 0, 3); c.drawImage(cv, 0, 0, w, h);
    }
  };
})();

const F_METAL = `
float mapa(vec3 p){float k=.38+.0*P,d=9.;
 for(int i=0;i<6;i++){float f=float(i);vec3 c=vec3(sin(T*.55+f*2.1),cos(T*.43+f*1.7),sin(T*.37+f*2.9)*.55)*(.55+.62*P);
  if(i==0)c=vec3(M*vec2(R.x/R.y,1.)*1.15,.25);
  float r=.30+.10*sin(f*3.1);float e=length(p-c)-r;float q=max(k-abs(d-e),0.)/k;d=min(d,e)-q*q*k*.25;}
 return d+.012*sin(p.x*9.+T*2.)*sin(p.y*9.-T)*sin(p.z*9.);}
vec3 amb(vec3 r){float y=r.y*.5+.5;vec3 c=mix(vec3(.05,.0,.16),vec3(.93,.12,.50),smoothstep(.12,.46,y));
 c=mix(c,vec3(1.,.98,.92),smoothstep(.47,.55,y+.05*sin(r.x*5.+T*.4)));c=mix(c,vec3(.30,.55,1.),smoothstep(.62,.95,y));
 c*=.72+.42*sin(r.x*8.+r.y*5.+T*.5);return c+.22*pal(r.x*.5+r.y*.4+T*.05);}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;float e=max(1.,1.25*R.y/R.x);vec3 o=vec3(0,0,3.1*e),d=normalize(vec3(u,-1.75));
 vec3 bg=mix(vec3(1.,.30,.10),vec3(1.,.62,.16),smoothstep(-1.,1.2,u.y+.35*sin(u.x*1.4+T*.2)));
 float t=1.3*e,a=0.,mn=1.;for(int i=0;i<80;i++){float q=mapa(o+d*t);mn=min(mn,q/t);if(q<.002){a=1.;break;}t+=q*.9;if(t>7.*e)break;}
 float sb=exp(-dot(u*vec2(.7,2.6)+vec2(0,2.3),u*vec2(.7,2.6)+vec2(0,2.3))*1.6);bg*=1.-.35*sb;
 vec3 c=bg;if(a>.5){vec3 p=o+d*t;vec2 z=vec2(.004,-.004);
  vec3 N=normalize(z.xyy*mapa(p+z.xyy)+z.yyx*mapa(p+z.yyx)+z.yxy*mapa(p+z.yxy)+z.xxx*mapa(p+z.xxx));
  float f=pow(1.-max(dot(N,-d),0.),3.);c=amb(reflect(d,N))*(.80+.5*f)+vec3(1.,.55,.3)*f*.55;c+=pow(max(dot(reflect(d,N),normalize(vec3(-.4,.8,.5))),0.),60.)*(1.-f);}
 else c=mix(vec3(.72,.25,.32),bg,smoothstep(0.,2.4/R.y,mn));
 gl_FragColor=vec4(c,1.);}`;

const F_ORBITA = `
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/min(R.x,R.y*1.15);vec3 c=mix(vec3(.07,.02,.24),vec3(.24,.04,.42),smoothstep(-1.2,1.3,u.y-u.x*.4));
 for(int k=0;k<3;k++){float f=float(k)+1.;vec2 q=u*(9.+f*8.)+M*f*.8;vec2 i=floor(q);float r=h(i+f*17.);vec2 o=fract(q)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.7;
  c+=step(.72,r)*smoothstep(.075,.0,length(o))*(.55+.45*sin(T*2.+r*60.));}
 float ro=.42+M.x*.12;mat2 g=mat2(cos(ro),-sin(ro),sin(ro),cos(ro));vec2 p=g*u;float S=.52;float r2=dot(p,p);
 float inc=clamp(.30-M.y*.28,.06,.9);float Y=p.y/inc,rr=length(vec2(p.x,Y));float frente=step(p.y,0.);
 float an=smoothstep(.68,.70,rr)*smoothstep(1.16,1.14,rr);float fx=.45+.55*n(vec2(rr*46.,1.))+.35*sin(rr*90.);an*=clamp(fx,.12,1.);an*=1.-.85*smoothstep(.022,.0,abs(rr-.94));
 vec3 ca=mix(vec3(1.,.77,.45),vec3(.45,.95,1.),smoothstep(.7,1.15,rr))+.18*pal(rr*2.+T*.05);
 float som=1.-.8*smoothstep(S+.02,S-.06,length(vec2(p.x-.18*sign(p.y+.001),p.y*1.0)))*(1.-frente);
 if(r2>=S*S||frente<.5)c=mix(c,ca*som,an*.92);
 float al=smoothstep(.34,.0,sqrt(r2)-S);c+=vec3(1.,.35,.45)*al*al*.42*step(S*S,r2);
 if(r2<S*S){float z=sqrt(S*S-r2);vec3 N=vec3(p,z)/S;float lon=atan(N.x,N.z)+T*.16+M.x*2.4,lat=asin(clamp(N.y,-1.,1.));
  float w=n(vec2(lon*2.4,lat*5.))*.8+n(vec2(lon*6.,lat*13.))*.35;float b=.5+.5*sin(lat*15.+w*4.2+P*sin(lon*6.+T*3.)*2.);
  vec3 s=mix(vec3(1.,.25,.36),vec3(1.,.72,.38),b);s=mix(s,vec3(1.,.93,.80),smoothstep(.75,1.,b)*.75);s=mix(s,vec3(.55,.05,.42),smoothstep(.62,1.,w)*.6);
  vec2 ol=vec2(mod(lon+1.,6.2832)-3.1,(lat+.38)*2.2);s=mix(s,vec3(1.,.95,.86),smoothstep(.36,.18,length(ol)+.05*sin(atan(ol.y,ol.x)*3.+T)));
  vec3 L=normalize(vec3(-.55+M.x*.5,.55+M.y*.4,.62));float dl=max(dot(N,L),0.);s*=.13+1.12*dl;s+=vec3(1.,.45,.55)*pow(1.-N.z,3.)*.8*(.25+dl);
  c=mix(s,ca,an*frente*.94);}
 c+=(h(gl_FragCoord.xy)-.5)*.03;gl_FragColor=vec4(c,1.);}`;

const F_FLOR = `
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y)*1.36;vec3 c=mix(vec3(.01,.15,.14),vec3(.03,.36,.28),smoothstep(1.5,.1,length(p)));
 c+=vec3(.0,.07,.045)*sin(atan(p.y+1.2,p.x)*34.+n(p*2.)*3.)*smoothstep(.2,1.2,length(p));
 for(int i=0;i<11;i++){float k=float(i)/10.;float ab=smoothstep(k*.35,.55+k*.45,O);float Rr=mix(.68,.12,pow(k,.82))*mix(.2,1.,ab);
  vec2 q=p-M*k*.13;float r=length(q),a=atan(q.y,q.x)+float(i)*2.4+.10*sin(T*.35+float(i))+(1.-ab)*2.2+r*.55,N=floor(mix(8.,5.,k)),sc=a*N/6.2832,v=fract(sc)-.5,id=mod(floor(sc),N);
  float fo=pow(max(cos(v*3.1416),0.),.42),on=.022*sin(v*26.+id*4.+T*.8)*smoothstep(.3,1.,r/Rr),li=Rr*(.40+.60*fo)*(1.+.10*sin(id*7.+float(i)))+on*Rr*2.,d=r-li;
  c*=1.-.62*smoothstep(.10,-.02,d-.015)*step(0.,d);float al=clamp(r/li,0.,1.),lu=.52+.48*sin(v*5.2+1.1+M.x*1.4)+.22*al+.18*M.y;
  vec3 pt=mix(vec3(.60,.0,.28),vec3(1.,.30,.36),al);pt=mix(pt,vec3(1.,.72,.42),smoothstep(.62,1.,al)*(.35+.65*k));
  pt=mix(pt,pt*.45+(.5+.5*cos(6.2832*(al*.75+v*.55+k*.6+M.x*.35+T*.03+vec3(.02,.34,.22))))*.75,.42);
  pt*=(.34+.88*lu*smoothstep(0.,.72,al))*(.955+.045*sin(v*92.+al*3.));pt+=vec3(1.,.86,.80)*pow(clamp(lu-.35,0.,1.),5.)*.55+vec3(1.,.70,.72)*smoothstep(.022,0.,abs(d))*.42;
  c=mix(c,pt,smoothstep(.0035,-.0035,d));}
 vec2 q=p-M*.15;for(int i=0;i<26;i++){float f=float(i),rr=.012+.062*sqrt(f/26.)*O;vec2 s=rr*vec2(cos(f*2.4+T*.12),sin(f*2.4+T*.12));float d=length(q-s);
  c=mix(c,mix(vec3(1.,.55,.05),vec3(1.,.96,.6),smoothstep(.009,0.,length(q-s-vec2(-.003,.004)))),smoothstep(.0105,.0085,d));}
 gl_FragColor=vec4(c,1.);}`;

/* ---------- utilitários 2D ---------- */
const bola = (c, x, y, r, cor) => { c.fillStyle = cor; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const elip = (c, x, y, a, b, cor, g = 0) => { c.fillStyle = cor; c.beginPath(); c.ellipse(x, y, a, b, g, 0, TAU); c.fill(); };
const cam = (c, d, cor, traco, l) => { const p = new Path2D(d); if (cor) { c.fillStyle = cor; c.fill(p); } if (traco) { c.strokeStyle = traco; c.lineWidth = l; c.stroke(p); } };
const caixa = (c, x, y, w, h, r, cor) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const chapa = (c, w, h, cor) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); };

/* ---------- cenas 2D ---------- */
function voz(c, w, h, t, m) {
  chapa(c, w, h, '#2a1cff'); const U = Math.min(w, h), R = U * .33, X = w / 2, Y = h / 2, N = 1500, ry = t * .25 + m.nx * 1.3, rx = m.ny * .7, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  const forca = .07 + .17 * m.p + .05 * Math.abs(Math.sin(t * 1.7));
  for (let k = 0; k < 4; k++) { c.strokeStyle = `rgba(255,255,255,${.20 - k * .045})`; c.lineWidth = U * .003; c.beginPath(); c.arc(X, Y, R * (1.28 + k * .2 + ((t * .12) % .2)), 0, TAU); c.stroke(); }
  for (let i = 0; i < N; i++) {
    const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const o = Math.sin(x * 4.2 + t * 2.1) * Math.sin(y * 5.1 - t * 1.6) + .6 * Math.sin(z * 8 + t * 3.4 + y * 6), e = 1 + o * forca;
    const x1 = x * cy + z * sy, z1 = z * cy - x * sy, y1 = y * cx - z1 * sx, z2 = z1 * cx + y * sx, pf = 1 / (1.9 - z2 * .55) * 1.55, s = (z2 + 1.25) / 2.25;
    const px = X + x1 * R * e * pf, py = Y + y1 * R * e * pf; c.globalAlpha = lim(s, .12, 1);
    c.fillStyle = o > .75 ? '#ffe14d' : o < -.55 ? '#ff6fb5' : '#fff'; c.beginPath(); c.arc(px, py, U * (.0016 + .0052 * s) * (1 + .4 * o), 0, TAU); c.fill();
  } c.globalAlpha = 1;
}
function cidade(c, w, h, t, m) {
  chapa(c, w, h, '#7fd0ff'); const U = Math.max(w, h * 1.1), N = 15, a = U * .036, b = a * .56, X = w / 2, Y = h * .60 - N * b;
  bola(c, w * .8, h * .2, Math.min(w, h) * .1, '#fff3b0');
  const cores = [['#fff', '#cfdcff', '#8fa3ef'], ['#ff6a5c', '#e0433b', '#a9263a'], ['#ffd34d', '#f2a81e', '#c47410'], ['#3a35d8', '#2822a8', '#181273'], ['#ff9ec7', '#ee6fa6', '#bf4482']];
  c.lineWidth = .6;
  for (let s = 0; s < N * 2 - 1; s++) for (let i = Math.max(0, s - N + 1); i <= Math.min(s, N - 1); i++) {
    const j = s - i, id = i * 31 + j * 7, x = X + (i - j) * a, y = Y + s * b, rua = i % 5 === 2 || j % 5 === 2, dist = Math.hypot(x - m.x, (y - m.y) * 1.5) / U;
    const k = Math.exp(-dist * dist * 55), al = rua ? 0 : a * (.5 + acaso(id) * 1.5 + k * (2.6 + acaso(id + 9) * 3.6) + .16 * Math.sin(t * 1.4 + id)) * (1 + m.p * .5), q = cores[rua ? 0 : Math.floor(acaso(id + 4) * 5)], g = rua ? 1 : .86, A = a * g, B = b * g;
    if (rua) { c.fillStyle = '#eaf6ff'; c.beginPath(); c.moveTo(x, y - b); c.lineTo(x + a, y); c.lineTo(x, y + b); c.lineTo(x - a, y); c.fill(); if ((i + j + Math.floor(t * 2)) % 9 === 0) elip(c, x, y - 2, a * .17, b * .22, '#ff3d6e'); continue; }
    c.fillStyle = q[1]; c.beginPath(); c.moveTo(x - A, y); c.lineTo(x, y + B); c.lineTo(x, y + B - al); c.lineTo(x - A, y - al); c.fill();
    c.fillStyle = q[2]; c.beginPath(); c.moveTo(x + A, y); c.lineTo(x, y + B); c.lineTo(x, y + B - al); c.lineTo(x + A, y - al); c.fill();
    c.fillStyle = q[0]; c.beginPath(); c.moveTo(x, y - B - al); c.lineTo(x + A, y - al); c.lineTo(x, y + B - al); c.lineTo(x - A, y - al); c.fill();
    for (let z = a * .45, n = 0; z < al - a * .25; z += a * .42, n++) for (const l of [-1, 1]) for (const f of [.28, .66]) if (acaso(id * 3 + n * 5 + l + f * 9) > .34) {
      const wx = x + l * A * f, wy = y + B * (1 - f) - z; c.fillStyle = k > .25 ? '#fff6b8' : 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + l * A * .17, wy - B * .17); c.lineTo(wx + l * A * .17, wy - B * .17 - a * .2); c.lineTo(wx, wy - a * .2); c.fill();
    }
  }
}
function raiox(c, w, h, t, m) {
  chapa(c, w, h, '#ffd21f'); const U = Math.min(w * .62, h * .92), lx = m.on ? m.x : w / 2 + Math.cos(t * .7) * U * .42, ly = m.on ? m.y : h / 2 + Math.sin(t * 1.1) * U * .16, L = U * (.23 + .09 * m.p);
  const pos = f => { c.save(); c.translate(w / 2, h / 2); c.rotate(-.10 + m.nx * .04); c.scale(U / 420, U / 420); f(); c.restore(); };
  pos(() => {
    caixa(c, -222, -98, 444, 214, 80, '#b77f00'); caixa(c, -222, -112, 444, 214, 80, '#ff4d4d'); caixa(c, -214, -106, 428, 92, 70, '#ff7468'); caixa(c, -222, -72, 444, 174, 72, '#ff4d4d');
    caixa(c, -124, -86, 248, 158, 18, '#3a0c1e'); caixa(c, -112, -75, 224, 136, 8, '#9df5c8');
    c.fillStyle = '#0a5b50'; const b = [[3, 0], [2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [4, 4]]; const sx = Math.round(Math.sin(t * 1.5) * 3) * 11; for (const [x, y] of b) c.fillRect(-42 + x * 12 + sx, -40 + y * 12, 12, 12); for (let i = 0; i < 14; i++) c.fillRect(-104 + i * 15, 40, 10, 7);
    caixa(c, -190, -26, 50, 18, 5, '#3a0c1e'); caixa(c, -174, -42, 18, 50, 5, '#3a0c1e'); for (const [x, y, q] of [[176, -18, '#ffd21f'], [150, 10, '#fff']]) { bola(c, x, y + 4, 17, '#a51f36'); bola(c, x, y, 17, q); }
    for (let i = 0; i < 4; i++) caixa(c, 140 + i * 13, 50, 6, 26, 3, '#a51f36');
  });
  c.save(); c.beginPath(); c.arc(lx, ly, L, 0, TAU); c.clip(); chapa(c, w, h, '#0b1450');
  pos(() => {
    caixa(c, -222, -112, 444, 214, 80, '#101f7c'); c.strokeStyle = '#4ff5ff'; c.lineWidth = 3; c.beginPath(); c.roundRect(-222, -112, 444, 214, 80); c.stroke(); caixa(c, -190, -84, 380, 160, 14, '#0c6b5d');
    c.lineWidth = 2.4; c.strokeStyle = '#7bffd4'; for (let i = 0; i < 15; i++) { const y = -76 + i * 10; c.beginPath(); c.moveTo(-182, y); c.lineTo(-70 - i * 3, y); c.lineTo(-54 - i * 3, y * .45); c.lineTo(-30, y * .45); c.stroke(); c.beginPath(); c.moveTo(182, y); c.lineTo(76 + i * 3, y); c.lineTo(58 + i * 2, y * .45); c.lineTo(30, y * .45); c.stroke(); }
    caixa(c, -38, -38, 76, 70, 6, '#12122e'); caixa(c, -24, -24, 48, 42, 3, '#ff4fa0'); caixa(c, -168, 10, 62, 54, 8, '#ffe14d'); caixa(c, -159, 18, 44, 9, 3, '#c98d00'); caixa(c, 112, 14, 60, 34, 5, '#ff8a4d'); for (let i = 0; i < 5; i++) bola(c, -150 + i * 14, -52, 5, '#ffe14d');
    for (let i = 0; i < 9; i++) { const f = (t * .5 + i / 9) % 1; bola(c, -182 + f * 364, -76 + (i * 37 % 140), 4, '#fff'); }
    c.save(); c.translate(150, -36); c.rotate(t * 2); c.strokeStyle = '#4ff5ff'; c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(5, 0); c.quadraticCurveTo(14, 6, 24, 0); c.stroke(); } c.restore();
  });
  c.restore(); c.strokeStyle = '#fff'; c.lineWidth = U * .017; c.beginPath(); c.arc(lx, ly, L, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = U * .012; c.beginPath(); c.arc(lx, ly, L * .87, 3.5, 4.4); c.stroke();
}
function gravidade(c, w, h, t, m, s) {
  chapa(c, w, h, '#0fc2a5'); const U = Math.min(w, h); bola(c, w / 2, h / 2, U * .47, '#28d9bb');
  s.b ??= Array.from({ length: 17 }, (_, i) => ({ a: i * 2.4, d: Math.sqrt((i + .4) / 17), r: .062 + .058 * acaso(i + 2), k: i % 5, x: 0, y: 0, vx: 0, vy: 0, g: acaso(i) * 6, vg: 0 }));
  const cor = [['#ff5a7e', '#b81f57'], ['#ffd84a', '#dd8a10'], ['#5b4dff', '#2a1a9c'], ['#fff', '#b9c6e8'], ['#ff8a3c', '#c63d12']];
  s.b.forEach((o, i) => {
    const X = w / 2 + Math.cos(o.a + t * .08) * o.d * Math.max(w * .40, U * .44), Y = h / 2 + Math.sin(o.a + t * .08) * o.d * h * .42 + Math.sin(t + i) * U * .012, r = o.r * U; if (!o.i || s.w !== w) { o.x = X; o.y = Y; o.i = 1; }
    if (m.on) { const dx = o.x - m.x, dy = o.y - m.y, q = Math.hypot(dx, dy) + 1, f = Math.max(0, 1 - q / (U * .34)) * U * (m.p > .4 ? -.006 : .0055); o.vx += dx / q * f; o.vy += dy / q * f; o.vg += f * .0012 * (i % 2 ? 1 : -1); }
    o.vx = (o.vx + (X - o.x) * .006) * .945; o.vy = (o.vy + (Y - o.y) * .006) * .945; o.x += o.vx; o.y += o.vy; o.vg *= .97; o.g += .004 + o.vg;
    const [a, b] = cor[i % 5]; elip(c, o.x + r * .2, o.y + r * 1.35, r * .8, r * .16, 'rgba(0,70,70,.17)'); c.save(); c.translate(o.x, o.y); c.rotate(o.g);
    const g = c.createRadialGradient(-r * .4, -r * .45, r * .05, 0, 0, r * 1.25); g.addColorStop(0, '#fff'); g.addColorStop(.22, a); g.addColorStop(1, b);
    if (o.k === 0) { c.strokeStyle = g; c.lineWidth = r * .62; c.beginPath(); c.arc(0, 0, r * .68, 0, TAU); c.stroke(); for (let k = 0; k < 9; k++) { c.save(); c.rotate(k * .7); c.translate(r * .68 + (k % 2 - .5) * r * .22, 0); c.rotate(k); caixa(c, -r * .09, -r * .03, r * .18, r * .06, r * .03, k % 2 ? '#fff' : '#ffe14d'); c.restore(); } }
    else if (o.k === 1) { c.fillStyle = g; c.beginPath(); for (let k = 0; k <= 60; k++) { const an = k / 60 * TAU, R = r * (.86 + .2 * Math.cos(an * 5)); c.lineTo(Math.cos(an) * R, Math.sin(an) * R); } c.fill(); }
    else if (o.k === 2) caixa(c, -r * .52, -r * 1.05, r * 1.04, r * 2.1, r * .52, g);
    else if (o.k === 3) { bola(c, 0, 0, r, g); c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); c.lineWidth = r * .26; c.strokeStyle = '#ff5a7e'; c.beginPath(); c.arc(-r * 1.3, 0, r * 1.25, 0, TAU); c.stroke(); c.strokeStyle = '#5b4dff'; c.beginPath(); c.arc(r * 1.35, 0, r * 1.1, 0, TAU); c.stroke(); c.restore(); }
    else { caixa(c, -r * .85, -r * .85, r * 1.7, r * 1.7, r * .42, g); bola(c, -r * .28, -r * .1, r * .12, '#451020'); bola(c, r * .28, -r * .1, r * .12, '#451020'); c.strokeStyle = '#451020'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.arc(0, r * .12, r * .28, .3, 2.84); c.stroke(); }
    c.restore();
  }); s.w = w;
}
function ponto(c, w, h, t, m, s) {
  chapa(c, w, h, '#24349e'); const W = 32, H = 26, a = Math.min(w * .84 / W, h * .80 / (H * .86)), b = a * .86, X = w / 2 - W * a / 2, Y = h / 2 - H * b / 2, alvo = m.on ? lim(m.nx * .5 + .5, 0, 1) * .72 : .13 + .05 * Math.sin(t); s.q = (s.q ?? .13) + (alvo - (s.q ?? .13)) * .07;
  const total = W * H, fim = Math.floor(total * (1 - s.q)); let ux = 0, uy = 0; c.lineCap = c.lineJoin = 'round';
  for (let n = 0; n < fim; n++) {
    const j = Math.floor(n / W), k = n % W, i = j % 2 ? W - 1 - k : k, x = X + (i + .5) * a, y = Y + j * b, u = (i - W / 2 + .5) / 8.6, v = -(j - H / 2 + 1.5) / 8.6, cor = i < 2 || j < 2 || i > W - 3 || j > H - 3 ? 2 : (u * u + v * v - 1) ** 3 - u * u * v ** 3 < 0 ? 1 : 0, f = .92 + .16 * acaso(n);
    const [cl, es] = [['#ff9ec7', '#c4487f'], ['#f0452b', '#9e1c14'], ['#ffe48a', '#c58f22']][cor];
    for (const l of [-1, 1]) { c.strokeStyle = es; c.lineWidth = a * .43 * f; c.beginPath(); c.moveTo(x + l * a * .30, y + b * .10); c.quadraticCurveTo(x + l * a * .29, y + b * .7, x + l * a * .05, y + b * 1.12); c.stroke(); c.strokeStyle = cl; c.lineWidth = a * .31 * f; c.beginPath(); c.moveTo(x + l * a * .29, y + b * .04); c.quadraticCurveTo(x + l * a * .27, y + b * .62, x + l * a * .05, y + b * 1.0); c.stroke(); }
    ux = x; uy = y + b;
  }
  const nx = m.on ? m.x : w * .80, ny = m.on ? lim(m.y, h * .3, h * .93) : h * .86, R = Math.min(w, h) * .085;
  for (const [cor, l] of [['#c58f22', a * .5], ['#ffe48a', a * .34]]) { c.strokeStyle = cor; c.lineWidth = l; c.beginPath(); c.moveTo(ux, uy); for (let k = 1; k <= 40; k++) { const f = k / 40; c.lineTo(ux + (nx - ux) * f + Math.sin(f * 26 + t * 2) * a * .8 * (1 - f), uy + (ny - uy) * f + Math.sin(f * Math.PI) * h * .13); } c.stroke(); }
  bola(c, nx, ny, R, '#c58f22'); bola(c, nx - R * .05, ny - R * .06, R * .93, '#ffe48a'); c.save(); c.beginPath(); c.arc(nx, ny, R, 0, TAU); c.clip(); c.strokeStyle = '#d9a63a'; c.lineWidth = R * .05; for (let k = -5; k < 6; k++) { c.beginPath(); c.arc(nx - R * 1.6, ny + k * R * .2, R * 1.9, -.7, .7); c.stroke(); c.beginPath(); c.arc(nx + k * R * .2, ny - R * 1.8, R * 1.7, .9, 1.9); c.stroke(); } c.restore();
}
function pudim(c, w, h, t, m, s) {
  chapa(c, w, h, '#ff9fc4'); const U = Math.min(w * .92, h * 1.15), k = U / 470; for (let i = 0; i < 24; i++) if (i % 2) { c.fillStyle = '#ffb3d1'; c.beginPath(); c.moveTo(w / 2, h * .62); c.arc(w / 2, h * .62, Math.hypot(w, h), i / 24 * TAU + t * .03, (i + 1) / 24 * TAU + t * .03); c.fill(); }
  s.x ??= 0; s.v ??= 0; s.a ??= m.nx; s.v += (m.nx - s.a) * .16 - s.x * .09; s.a = m.nx; s.v *= .93; s.x = lim(s.x + s.v, -.55, .55); const q = s.x + .025 * Math.sin(t * 2.2), am = 1 - m.p * .22;
  c.save(); c.translate(w / 2, h * .5 + 95 * k); c.scale(k, k); elip(c, 0, 14, 212, 32, '#e27ba6'); elip(c, 0, 0, 212, 30, '#fff'); elip(c, 0, -4, 176, 21, '#ffe3ee'); c.transform(1 + (1 - am) * .5, 0, -q, am, 0, 0); c.translate(-200, -226);
  cam(c, 'M92 62 48 214q0 24 152 24t152-24L308 62Z', '#ffc64d'); cam(c, 'M308 62 352 214q0 18-70 22L262 70Z', 'rgba(228,131,20,.5)'); cam(c, 'M108 84 78 206', null, 'rgba(255,255,255,.55)', 9); cam(c, 'M92 62q0-34 108-34t108 34l13 45q-8 20-22 2t-28 8q-8 54-26 16-10-24-30-8-16 46-34 2-12-18-28 2-12 28-28-4-14-18-38-22Z', '#8a2b06'); elip(c, 200, 58, 98, 21, '#b8430c'); cam(c, 'M128 55q30-15 74-13', null, '#ffc58a', 7);
  bola(c, 200, 34, 24, '#d3123f'); elip(c, 192, 26, 7, 5, '#ff91a8', -.6); cam(c, 'M203 13q4-34 34-48', null, '#3b7a2a', 5); c.restore();
}
function alteza(c, w, h, t, m, s) {
  chapa(c, w, h, '#0e7a52'); const U = Math.min(w * 1.02, h * .9), k = U / 420; c.strokeStyle = '#13915f'; c.lineWidth = 2 * k; for (let y = 0; y < h + 60 * k; y += 60 * k) for (let x = 0; x < w + 60 * k; x += 60 * k) { c.beginPath(); c.moveTo(x, y - 26 * k); c.lineTo(x + 18 * k, y); c.lineTo(x, y + 26 * k); c.lineTo(x - 18 * k, y); c.closePath(); c.stroke(); }
  c.save(); c.translate(w / 2, h - 408 * k); c.scale(k, k); const px = m.nx * 7, py = m.ny * 6;
  cam(c, 'M-190 430Q-180 300-70 262L70 262Q180 300 190 430Z', '#c81f3f'); cam(c, 'M-190 430Q-180 300-70 262L-30 262Q-120 330-120 430Z', '#97102e'); cam(c, 'M-128 304Q-70 236 0 252Q70 236 128 304Q116 350 60 338Q20 372 0 372Q-20 372-60 338Q-116 350-128 304Z', '#fff6e6');
  for (const [x, y] of [[-94, 306], [-58, 318], [-24, 344], [24, 344], [58, 318], [94, 306], [0, 322]]) cam(c, `M${x} ${y - 8}l6 18-6-5-6 5Z`, '#2c1a1a'); bola(c, 0, 372, 21, '#f6b51e'); bola(c, 0, 372, 13, '#2743c9'); bola(c, -4, 367, 4, '#a9baff');
  c.save(); c.translate(px * .5, py * .5); c.rotate(m.nx * .05); cam(c, 'M-78 108Q-150 108-152 208Q-146 256-104 236Q-78 200-66 150Z', '#7a4320'); cam(c, 'M78 108Q150 108 152 208Q146 256 104 236Q78 200 66 150Z', '#7a4320'); cam(c, 'M0 82Q98 82 98 176Q98 266 0 272Q-98 266-98 176Q-98 82 0 82Z', '#c47a3a'); cam(c, 'M0 84Q24 92 20 160Q66 190 60 230Q40 270 0 270Q-40 270-60 230Q-66 190-20 160Q-24 92 0 84Z', '#fff1da');
  const pisca = Math.sin(t * .9) > .985 ? .1 : 1; for (const l of [-1, 1]) { elip(c, l * 46, 160, 19, 21 * pisca, '#fff'); if (pisca === 1) { bola(c, l * 46 + px, 160 + py, 13, '#2a1410'); bola(c, l * 46 + px - 4, 155 + py, 4, '#fff'); } cam(c, `M${l * 28} 130Q${l * 48} ${120 - m.p * 14} ${l * 66} 134`, null, '#7a4320', 7); }
  elip(c, px * .6, 200 + py * .4, 21, 15, '#2a1410'); elip(c, px * .6 - 6, 195 + py * .4, 6, 3.5, '#8a6a62'); c.lineCap = 'round'; cam(c, 'M0 214V226M0 226Q-16 244-32 230M0 226Q16 244 32 230', null, '#2a1410', 5); if (m.p > .3) cam(c, 'M-11 236Q0 232 11 236V256Q0 272-11 256Z', '#ff6f8e');
  c.translate(0, -m.p * 34); cam(c, 'M-74 96-92 20-44 56 0 2 44 56 92 20 74 96Q0 78-74 96Z', '#ffc629'); cam(c, 'M-74 96Q0 78 74 96L71 112Q0 94-71 112Z', '#e08c0c'); for (const [x, y, q] of [[-92, 18, '#ff4f7b'], [0, 0, '#ff4f7b'], [92, 18, '#ff4f7b']]) bola(c, x, y, 11, q); for (const x of [-46, 0, 46]) bola(c, x, 74 - (x ? 0 : 4), 8, x ? '#2743c9' : '#d3123f'); c.restore(); c.restore();
}
function banquete(c, w, h, t, m) {
  chapa(c, w, h, '#7d2434'); const U = Math.min(w * .98, h * 1.1), k = U / 480; c.save(); c.translate(w / 2, h * .5 + 128 * k);
  c.fillStyle = '#c4a574'; c.fillRect(-w, 0, w * 2, h); c.fillStyle = '#f7e6c4'; c.beginPath(); c.moveTo(-w, 0); c.lineTo(w, 0); c.lineTo(w, 34 * k); for (let x = w; x > -w; x -= 48 * k) c.quadraticCurveTo(x - 24 * k, 78 * k, x - 48 * k, 34 * k); c.fill(); c.scale(k, k);
  const uva = (X, Y) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - j; i++) { const x = X + i * 19 + j * 9.5, y = Y - j * 16; bola(c, x, y, 12, '#5a2a86'); bola(c, x - 4, y - 4, 3.5, '#c79cf0'); } };
  elip(c, 0, 8, 128, 17, '#a78553'); elip(c, 0, 0, 126, 16, '#fff'); const and = (y, r, a, cor, som) => { cam(c, `M${-r} ${y - a}V${y}Q0 ${y + 24} ${r} ${y}V${y - a}Z`, cor); cam(c, `M${r * .45} ${y - a}V${y + 9}Q${r * .8} ${y + 7} ${r} ${y}V${y - a}Z`, som); elip(c, 0, y - a, r, r * .14, '#fff3e4'); c.fillStyle = '#fff3e4'; c.beginPath(); c.moveTo(-r, y - a); for (let i = 0; i < 8; i++) { const x = -r + i * r / 4; c.quadraticCurveTo(x + r / 8, y - a + (i % 2 ? 44 : 28), x + r / 4, y - a); } c.fill(); };
  and(-8, 104, 74, '#ff8fab', '#dd5c83'); and(-88, 76, 62, '#ffc2d1', '#ec88a6'); and(-156, 48, 52, '#ff8fab', '#dd5c83'); for (let i = 0; i < 9; i++) { const x = -92 + i * 23; bola(c, x, -86 + Math.abs(i - 4) * -1.5, 9, '#c3123c'); bola(c, x - 3, -90, 2.6, '#ffb3c4'); } bola(c, 0, -222, 17, '#c3123c'); bola(c, -5, -228, 4.5, '#ffb3c4'); cam(c, 'M2-238q6-26 26-32', null, '#3a6b2c', 4);
  uva(-212, 6); cam(c, 'M-160-70q22-18 44-6-10 20-44 6Z', '#4e8a3a'); bola(c, 164, -22, 33, '#e2701d'); bola(c, 152, -34, 9, '#ffc07a'); bola(c, 212, -16, 27, '#d9b321'); bola(c, 203, -25, 7, '#fff0a0'); cam(c, 'M140 14q40 22 92 4l-10-12q-40 14-72 0Z', '#8a5a2a');
  for (const x of [-250, 262]) { caixa(c, x - 5, -120, 10, 118, 4, '#cdb27d'); elip(c, x, 0, 26, 6, '#a8843f'); cam(c, `M${x - 26}-168Q${x - 24}-116 ${x}-116Q${x + 24}-116 ${x + 26}-168Z`, '#f3dfae'); cam(c, `M${x - 24}-150Q${x - 20}-119 ${x}-119Q${x + 20}-119 ${x + 24}-150Z`, '#8d1230'); } c.restore();
  const x = m.on ? m.x : w / 2 + Math.sin(t * .6) * U * .33, y = m.on ? m.y : h * .5 - U * .1 + Math.cos(t * .9) * U * .1, tr = 1 + .03 * Math.sin(t * 11) + .02 * Math.sin(t * 23), R = U * (.52 + .5 * m.p) * tr, g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(255,190,90,.38)'); g.addColorStop(.18, 'rgba(255,150,50,.10)'); g.addColorStop(.55, 'rgba(26,3,14,.62)'); g.addColorStop(1, 'rgba(18,2,12,.955)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.save(); c.translate(x, y); c.scale(k * .9, k * .9); caixa(c, -11, 26, 22, 86, 5, '#fff1cf'); caixa(c, 3, 26, 8, 86, 4, '#dfbf8a'); cam(c, 'M0 26V14', null, '#3a1a10', 3); c.scale(tr, 1 + .12 * Math.sin(t * 13)); cam(c, 'M0-34Q22-2 13 12Q0 24-13 12Q-22-2 0-34Z', '#ff9d1f'); cam(c, 'M0-14Q11 4 6 12Q0 17-6 12Q-11 4 0-14Z', '#fff7c9'); c.restore();
}
function sol(c, w, h, t, m) {
  const T = '#1a0d08'; chapa(c, w, h, '#ffbf1f'); const U = Math.min(w, h), R = U * .27, X = w / 2, Y = h / 2;
  const cu = (x, y, a, l, g) => { const q = Math.cos(a), s = Math.sin(a); c.moveTo(x, y); c.quadraticCurveTo(x + q * l * .6 - s * g, y + s * l * .6 + q * g, x + q * l, y + s * l); c.quadraticCurveTo(x + q * l * .6 + s * g, y + s * l * .6 - q * g, x, y); };
  c.fillStyle = T; c.beginPath(); for (let k = 0; R * (1.25 + k * .15) < Math.hypot(w, h) * .55; k++) { const r = R * (1.25 + k * .15), N = 58 + k * 7; for (let i = 0; i < N; i++) { const a = (i + (k % 2) / 2) / N * TAU, x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r, p = m.on ? Math.exp(-((x - m.x) ** 2 + (y - m.y) ** 2) / (R * R * .5)) : 0, o = .5 + .5 * Math.sin(t * 1.3 - k * .8 + Math.sin(a * 8)); cu(x, y, a + p * .6, R * (.09 + .05 * o), R * (.009 + .010 * o + .025 * p)); } } c.fill();
  c.beginPath(); for (let i = 0; i < 64; i++) { const a = i / 64 * TAU + t * .05; cu(X + Math.cos(a) * R * .95, Y + Math.sin(a) * R * .95, a, R * (i % 2 ? .2 : .33) * (1 + m.p * .6), R * .04); } c.fill(); bola(c, X, Y, R * 1.03, T); bola(c, X, Y, R * .965, '#d9281e');
  c.fillStyle = T; c.beginPath(); for (let k = 0; k < 3; k++) for (let i = 0; i < 80; i++) { const a = i / 80 * TAU, r = R * (.92 - k * .07); cu(X + Math.cos(a) * r, Y + Math.sin(a) * r, a + Math.PI, R * .06, R * .01); } c.fill();
  for (const e of [-1, 1]) { const x = X + e * R * .31, y = Y - R * .12, W = R * .22, al = (cor, z) => { c.fillStyle = cor; c.beginPath(); c.moveTo(x - W * z, y); c.quadraticCurveTo(x, y - W * z, x + W * z, y); c.quadraticCurveTo(x, y + W * z * .8, x - W * z, y); c.fill(); }; al(T, 1.25); al('#fff3cf', 1); c.save(); c.clip(); const ix = x + m.nx * W * .4, iy = y + m.ny * W * .22; bola(c, ix, iy, W * .4, T); bola(c, ix - W * .12, iy - W * .12, W * .1, '#ffbf1f'); c.restore(); c.fillStyle = T; c.beginPath(); for (let i = 0; i < 9; i++) cu(x + (i - 4) * R * .052, y - R * (.19 + .05 * Math.sin(i / 8 * 3.14)), -1.57 + (i - 4) * .16, R * .09, R * .014); c.fill(); }
  c.beginPath(); c.moveTo(X - R * .04, Y - R * .16); c.quadraticCurveTo(X - R * .05, Y + R * .1, X - R * .13, Y + R * .19); c.quadraticCurveTo(X, Y + R * .28, X + R * .13, Y + R * .19); c.quadraticCurveTo(X + R * .05, Y + R * .1, X + R * .04, Y - R * .16); c.fill(); c.beginPath(); c.moveTo(X - R * .3, Y + R * .42); c.quadraticCurveTo(X, Y + R * (.52 + .3 * m.p), X + R * .3, Y + R * .42); c.quadraticCurveTo(X, Y + R * (.74 + .3 * m.p), X - R * .3, Y + R * .42); c.fill();
}

const gl = (frag, cor, max) => (c, w, h, t, m, s) => { chapa(c, w, h, cor); GL.pinta(c, frag, w, h, t, m.nx, -m.ny, m.p, s.o ?? 1, max); };
const CENAS = [
  { id: 'metal-liquido', nome: 'Metal Líquido', para: 'Marca de moda, música ou tecnologia', tipo: 'futurista', cor: '#ff6a1f', gesto: 'Mova o cursor para puxar o metal. Segure para ele se espalhar.', texto: 'Uma gota de cromo viva ocupa a tela inteira, reflete luzes que não existem e se funde com o que chega perto.', d: gl(F_METAL, '#ff6a1f', 760), g: '2 / 2' },
  { id: 'voz', nome: 'Voz', para: 'Assistente de IA, podcast ou estúdio de som', tipo: 'futurista', cor: '#2a1cff', gesto: 'Mova o cursor para girar. Segure para ela falar mais alto.', texto: 'Uma esfera com mil e quinhentos pontos respira como se escutasse. A forma dela muda com a intensidade da fala.', d: voz },
  { id: 'cidade-viva', nome: 'Cidade Viva', para: 'Imobiliária, construtora ou arquitetura', tipo: 'futurista', cor: '#7fd0ff', gesto: 'Passe o cursor e os prédios crescem embaixo dele.', texto: 'Um bairro inteiro reage à presença de quem visita. Os prédios sobem, as janelas acendem e os carros seguem o caminho deles.', d: cidade, g: '1 / 2' },
  { id: 'raio-x', nome: 'Raio-X', para: 'Loja de eletrônicos ou lançamento de produto', tipo: 'futurista', cor: '#ffd21f', gesto: 'Passe a lente pelo produto. Segure para aumentar.', texto: 'O produto parece simples até a lente passar por cima e mostrar cada peça funcionando por dentro.', d: raiox, g: '1 / 2' },
  { id: 'orbita', nome: 'Órbita', para: 'Evento, viagem ou plataforma digital', tipo: 'futurista', cor: '#2a0a5e', gesto: 'Mova o cursor para girar o planeta e mudar a luz. Segure para agitar as nuvens.', texto: 'Um planeta com anéis gira devagar no escuro. Quem visita controla o ângulo, o sol e o clima.', d: gl(F_ORBITA, '#2a0a5e', 1000) },
  { id: 'gravidade-zero', nome: 'Gravidade Zero', para: 'Loja de brinquedos, doces ou presentes', tipo: 'futurista', cor: '#0fc2a5', gesto: 'Empurre as peças com o cursor. Segure para atrair todas.', texto: 'Os produtos flutuam sem peso, trombam com o cursor e sempre acham o caminho de volta.', d: gravidade, g: '1 / 2' },
  { id: 'ponto-alto', nome: 'Ponto Alto', para: 'Ateliê de crochê ou artesanato', tipo: 'manual', cor: '#24349e', gratis: 1, prompt: 'ponto-alto.txt', gesto: 'Leve o cursor para a direita e desmanche a peça.', texto: 'Uma peça de crochê se desfaz ponto por ponto quando alguém puxa o fio, e se tece de novo logo depois.', d: ponto },
  { id: 'sua-alteza', nome: 'Sua Alteza', para: 'Pet shop, clínica ou banho e tosa', tipo: 'manual', cor: '#0e7a52', gesto: 'Ele acompanha o cursor. Clique e segure para a coroa saltar.', texto: 'Um vira-lata posa como rei, de manto e coroa, e não tira os olhos de quem chegou.', d: alteza },
  { id: 'banquete', nome: 'Banquete', para: 'Restaurante, bufê ou confeitaria fina', tipo: 'manual', cor: '#4a1020', gesto: 'O cursor é a vela. Segure para a chama crescer.', texto: 'A mesa está posta no escuro, como numa pintura antiga. Só aparece aquilo que a vela ilumina.', d: banquete, g: '1 / 2' },
  { id: 'casa-calda', nome: 'Casa Calda', para: 'Confeitaria ou doceria', tipo: 'manual', cor: '#ff9fc4', gratis: 1, gesto: 'Mexa o cursor de um lado para o outro e balance o pudim.', texto: 'Um pudim gigante treme a cada movimento. É difícil sair da página sem dar mais uma sacudida.', d: pudim },
  { id: 'jardim-aberto', nome: 'Jardim Aberto', para: 'Floricultura, spa ou perfumaria', tipo: 'manual', cor: '#0a4a3f', gesto: 'Mova o cursor para inclinar as pétalas. Segure para a flor se fechar.', texto: 'Uma flor enorme desabrocha quando a página abre e se inclina na direção de quem olha.', d: (c, w, h, t, m, s) => { s.o = (s.o ?? .85) + ((1 - m.p * .75) - (s.o ?? .85)) * .06; gl(F_FLOR, '#0a4a3f', 820)(c, w, h, t, m, s); } },
  { id: 'sol-de-cordel', nome: 'Sol de Cordel', para: 'Restaurante regional, festival ou pousada', tipo: 'manual', cor: '#ffbf1f', gesto: 'O sol segue o cursor com os olhos. Segure para ele sorrir.', texto: 'Um sol de xilogravura observa a página, e os traços da madeira engrossam por onde o cursor passa.', d: sol, g: '1 / 2' },
];
const PROXIMAS = [
  ['Museu do Corte', 'Barbearia', 'Um busto de mármore troca de cabelo e barba quando alguém arrasta o cursor.'],
  ['Retrato Vivo', 'Salão ou estética', 'Uma pintura antiga recupera a cor e ganha um penteado atual.'],
  ['Janela do Trem', 'Pousada ou turismo', 'A paisagem anda com a rolagem, do amanhecer até a noite.'],
  ['Gabinete de Curiosidades', 'Portfólio ou estúdio', 'Cada gaveta aberta revela um projeto diferente.'],
];
