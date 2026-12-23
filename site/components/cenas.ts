// Texturas desenhadas uma única vez (imagem parada). A, B, C, D = paleta; S = variação.
export const base = `precision highp float;uniform vec2 R;uniform vec3 A,B,C,D;uniform float S;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec2 uv(vec2 f){return (f*2.-R)/R.y;}
vec3 rampa(float t){return t<.33?mix(A,B,smoothstep(0.,.33,t)):t<.66?mix(B,C,smoothstep(.33,.66,t)):mix(C,D,smoothstep(.66,1.,t));}
float grao(vec2 f){return h(floor(f/max(1.,R.y/620.))+.37)-.5;}
vec3 cor(vec2 f);
`
const um = `void main(){gl_FragColor=vec4(cor(gl_FragCoord.xy),1.);}`
const quatro = `void main(){vec3 c=vec3(0);for(int i=0;i<2;i++)for(int j=0;j<2;j++)c+=cor(gl_FragCoord.xy+vec2(i,j)*.5-.25);c/=4.;gl_FragColor=vec4(c+grao(gl_FragCoord.xy)*.035,1.);}`

const relevo = (altura: string, tinta: string) => `
float H(vec2 p){${altura}}
vec3 ceu(vec3 d,vec3 L){float s=max(dot(d,L),0.);vec3 c=mix(C,D,smoothstep(-.02,.42,d.y));return c+vec3(1.,.82,.62)*(pow(s,900.)*1.6+pow(s,14.)*.22);}
vec3 cor(vec2 f){vec2 u=uv(f);vec3 o=vec3(S*7.,0.,0.);o.y=H(o.xz)+1.25;vec3 d=normalize(vec3(u.x,u.y-.12,1.9)),L=normalize(vec3(1.05,.30,.62));
 float t=.2,q=0.;bool ok=false;for(int i=0;i<220;i++){vec3 p=o+d*t;q=p.y-H(p.xz);if(q<.0012*t){ok=true;break;}t+=q*.42;if(t>60.)break;}
 if(!ok)return ceu(d,L);vec3 p=o+d*t;float e=.004*t;vec3 N=normalize(vec3(H(p.xz-vec2(e,0))-H(p.xz+vec2(e,0)),2.*e,H(p.xz-vec2(0,e))-H(p.xz+vec2(0,e))));
 float sh=1.,k=.05;for(int i=0;i<40;i++){vec3 s=p+L*k;float v=s.y-H(s.xz);sh=min(sh,10.*v/k);if(sh<0.)break;k+=.05+k*.09;}sh=clamp(sh,0.,1.);
 float dl=max(dot(N,L),0.)*sh;vec3 c;${tinta}
 return mix(c,ceu(normalize(vec3(d.x,.01,d.z)),L),1.-exp(-t*t*.0011));}
`
export const cenas: Record<string, string> = {
  liquido: `float l(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.28+n(p*4.1+3.)*.10;}
vec3 cor(vec2 f){vec2 p=uv(f)*.95+S*3.;for(int i=0;i<4;i++){float k=float(i);p+=.62*vec2(sin(p.y*1.55+k*1.9+S),cos(p.x*1.35+k*1.3))*vec2(l(p+k*3.1),l(p.yx+k*5.7+2.));}
 float v=l(p*1.05),w=.5+.5*sin(v*17.+l(p*.6+9.)*7.);v=smoothstep(.12,.98,w*.74+v*.42-.10);v+=grao(f)*.34*smoothstep(.05,.4,v)*(1.-.6*smoothstep(.7,1.,v));return rampa(clamp(v,0.,1.))+grao(f)*.035;}` + um,
  seda: `float l(vec2 p){return n(p)*.7+n(p*2.1+4.)*.3;}
 float H(vec2 p){float a=p.x*.95+p.y*.42+.55*l(p*.9+S);float b=p.x*.5-p.y*.35+.6*l(p*.75+S+8.);return .30*sin(a*6.3+2.2*l(p*.6+S))+.17*sin(b*10.5+2.6*l(p*.8+3.+S))+.035*sin(a*21.+5.*l(p+S));}
 vec3 cor(vec2 f){vec2 p=uv(f)*.72;float e=.004;vec3 N=normalize(vec3(H(p-vec2(e,0))-H(p+vec2(e,0)),H(p-vec2(0,e))-H(p+vec2(0,e)),e*3.));vec3 L=normalize(vec3(-.55,.50,.62));
 float d=max(dot(N,L),0.),s=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),7.),r=pow(1.-N.z,2.);vec3 c=mix(A,B,smoothstep(0.,.6,d));c=mix(c,C,smoothstep(.55,1.,d)*.85);return c*(.75+.25*N.z)+D*s*.42+B*r*.22+grao(f)*.045;}` + um,
  dunas: relevo(`float w=.55*n(p*.35+4.);float a=n(vec2(p.x*.20+w,p.y*.26)+S);float r=1.-abs(a*2.-1.);return 1.75*pow(r,1.55)+.35*n(p*.6+S)+.006*sin((p.x*.7+p.y+w*4.)*26.);`, `c=mix(A,B,dl*1.15)+B*.10*N.y+vec3(1.,.8,.6)*pow(dl,3.)*.18;`) + quatro,
  montanhas: relevo(`float a=0.,m=1.;vec2 q=p*.32+S;for(int i=0;i<7;i++){float r=1.-abs(n(q)*2.-1.);a+=r*r*m*.62;q=mat2(1.6,1.2,-1.2,1.6)*q;m*=.46;}return a*1.9;`, `float nv=smoothstep(.45,.8,N.y);c=mix(A,B,nv)*(.30+1.05*dl)+D*.16*N.y;`) + quatro,
  mar: relevo(`float a=0.,m=.16;vec2 q=p*.75+S;for(int i=0;i<6;i++){q+=.35*vec2(n(q.yx*.7),n(q+4.));float w=1.-abs(sin(q.x+n(q)*2.6));a+=m*pow(w,1.7);q=mat2(1.5,1.1,-1.1,1.5)*q;m*=.5;}return a*1.5;`, `vec3 r=reflect(d,N);float fr=.03+.97*pow(1.-max(dot(N,-d),0.),5.);c=mix(A,B,clamp(p.y*1.3,0.,1.))+ceu(r,L)*fr*.85+vec3(1.,.85,.7)*pow(max(dot(r,L),0.),60.)*.8;`) + quatro,
  arcos: `
 float M(vec3 p){float z=mod(p.z,3.2)-1.6;vec2 q=vec2(p.x,p.y-.55);float ab=min(max(abs(q.x)-.95,q.y),length(q)-.95);float w=max(max(abs(z)-.34,-ab),p.y-2.5);float pd=max(1.75-p.x,-2.);pd=max(2.6-p.x,0.)>0.?2.35-p.x:0.;return min(min(p.y+1.,w),max(pd,.0));}
 vec3 cor(vec2 f){vec2 u=uv(f);vec3 o=vec3(-.42,.02,-3.2+S),d=normalize(vec3(u.x+.13,u.y+.06,1.55)),L=normalize(vec3(-.62,.62,-.30));float t=0.;bool ok=false;for(int i=0;i<160;i++){float q=M(o+d*t);if(q<.0008*t+.0004){ok=true;break;}t+=q*.9;if(t>40.)break;}
 vec3 sk=mix(D,C,smoothstep(-.1,.8,d.y));if(!ok)return sk;vec3 p=o+d*t;vec2 e=vec2(.001,0);vec3 N=normalize(vec3(M(p+e.xyy)-M(p-e.xyy),M(p+e.yxy)-M(p-e.yxy),M(p+e.yyx)-M(p-e.yyx)));
 float sh=1.,k=.02;for(int i=0;i<70;i++){float v=M(p+N*.004+L*k);sh=min(sh,26.*v/k);if(v<.0005)break;k+=clamp(v,.01,.25);if(k>9.)break;}sh=clamp(sh,0.,1.);
 float ao=0.,m=1.;for(int i=1;i<6;i++){float r=float(i)*.11;ao+=(r-M(p+N*r))*m;m*=.62;}ao=clamp(1.-1.3*ao,0.,1.);
 vec3 c=mix(A,B,.86+.14*fb(p.xy*3.+p.z*2.));c*=(max(dot(N,L),0.)*sh*vec3(1.35,1.18,.98)+ao*(.26+.14*N.y)*mix(vec3(1),D,.55)+.10*ao*max(-N.x,0.));return mix(c,D,1.-exp(-t*t*.0035));}` + quatro,
  cromo: `
 float tr(vec3 p,float a,float b){vec2 q=vec2(length(p.xy)-a,p.z);return length(q)-b;}
 mat2 ro(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float M(vec3 p){vec3 q=p+vec3(.46,0,0);q.yz=ro(.75)*q.yz;q.xy=ro(.3)*q.xy;float a=tr(q,.72,.235);q=p-vec3(.46,0,0);q.yz=ro(-.72)*q.yz;q.xz=ro(.42)*q.xz;return min(a,tr(q,.72,.235));}
 vec3 E(vec3 r){float a=smoothstep(.12,.42,r.y)*smoothstep(.96,.74,r.y),b=smoothstep(.62,.80,abs(r.x+.12))*.9,c=smoothstep(-.25,-.95,r.y)*.42;vec3 k=mix(A,B,smoothstep(-.7,.9,r.y));return k+C*(a+b*smoothstep(-.6,.2,r.y))+D*c;}
 vec3 cor(vec2 f){vec2 u=uv(f);vec3 o=vec3(0,0,4.3),d=normalize(vec3(u,-2.35));float t=2.;bool ok=false;for(int i=0;i<120;i++){float q=M(o+d*t);if(q<.0006){ok=true;break;}t+=q;if(t>8.)break;}
 vec3 bg=mix(D,D*.80,smoothstep(.1,1.7,length(u*vec2(.7,1.))));bg*=1.-.42*exp(-dot(vec2(u.x*.8,(u.y+.98)*3.6),vec2(u.x*.8,(u.y+.98)*3.6)));if(!ok)return bg;
 vec3 p=o+d*t;vec3 c=vec3(0),m=vec3(1);for(int b=0;b<3;b++){vec2 e=vec2(.0008,0);vec3 N=normalize(vec3(M(p+e.xyy)-M(p-e.xyy),M(p+e.yxy)-M(p-e.yxy),M(p+e.yyx)-M(p-e.yyx)));d=reflect(d,N);float k=.02;bool hit=false;for(int i=0;i<50;i++){float q=M(p+N*.004+d*k);if(q<.001){hit=true;break;}k+=q;if(k>4.)break;}if(!hit){c=m*E(d);break;}p+=N*.004+d*k;m*=.86;c=m*A;}return c;}` + quatro,
  vidro: `vec3 G(vec2 p){float a=exp(-dot(p-vec2(-.55,-.30),p-vec2(-.55,-.30))*1.5),b=exp(-dot(p-vec2(.75,.35),p-vec2(.75,.35))*1.15),c=exp(-dot(p-vec2(.15,-.9),p-vec2(.15,-.9))*2.2);vec3 k=mix(A,B,clamp(a*1.25,0.,1.));k=mix(k,C,clamp(b*1.15,0.,1.));return mix(k,D,clamp(c*1.2+.35*a*b,0.,1.));}
 vec3 cor(vec2 f){vec2 u=uv(f);float N=9.,x=(u.x+u.y*.10)*N+S,k=fract(x)-.5;float r=k*2.;vec2 p=u;p.x+=r*abs(r)*.42+floor(x)*.012;p.y+=.10*r*r+.12*sin(u.x*1.6+S);vec3 c=G(p);c*=.74+.42*sqrt(max(1.-r*r,0.));c+=.16*smoothstep(.10,.0,abs(k+.33))*(.4+c);c*=.86+.14*smoothstep(.5,.44,abs(k));return c+grao(f)*.07;}` + um,
  feixe: `vec3 cor(vec2 f){vec2 u=uv(f);vec3 c=A;float x=u.x*.8-.34*sin(u.y*1.55+S)-.10;float w=.05+.20*smoothstep(-1.1,1.1,u.y);
 float g=exp(-abs(x)/w*1.5),s=smoothstep(-.02,.02,x);float g2=exp(-max(x,0.)*2.1)*s,co=exp(-x*x/(w*w*.035));c+=B*g2*1.05;c+=C*g*.75;c+=D*co*1.05;float y=u.x*.8+.42*sin(u.y*1.2+S+1.9)+.62;c+=B*exp(-abs(y)*5.)*.55+C*exp(-y*y*420.)*.55;return c+grao(f)*(.05+.22*g);}` + um,
  eclipse: `vec3 cor(vec2 f){vec2 u=uv(f)-vec2(0.,-.06);float r=length(u),a=atan(u.y,u.x),K=.62;float l=.5+.5*cos(a-2.25);float o=max(r-K,0.);float d=smoothstep(K+.004,K-.004,r);
 vec3 c=A+B*exp(-o*3.2)*(.20+l)*.85+C*exp(-o*11.)*(.12+l*l)*1.05+D*exp(-o*46.)*pow(l,1.5)*1.5;c+=grao(f)*.16*exp(-o*2.2)*(.3+l);vec3 i=A*.55+B*pow(clamp(r/K,0.,1.),9.)*l*.55+D*pow(clamp(r/K,0.,1.),46.)*l*.5;return mix(c,i,d)+grao(f)*.035;}` + um,
  pontos: `vec3 cor(vec2 f){vec2 u=uv(f);vec3 c=mix(A,A*1.9,smoothstep(1.2,-1.,u.y));for(int i=0;i<64;i++){float z=1.25+float(i)*.115,x=u.x*z,X=floor(x*7.+.5)/7.;float H=.42*sin(X*1.15+z*.9+S)+.34*sin(X*.55-z*1.25)+.2*n(vec2(X,z)*1.3+S);float y=(H-1.12)/z*1.35+.34;vec2 d=vec2(X/z-u.x,y-u.y);float s=.0125/z*1.9,k=smoothstep(s,s*.45,length(d));vec3 q=mix(B,mix(C,D,smoothstep(.2,.75,H)),smoothstep(-.35,.45,H));c=mix(c,q,k*exp(-max(z-2.2,0.)*.26));}return c+grao(f)*.03;}` + quatro,
}
export type Paleta = [string, string, string, string]
export const cor = (x: string) => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255) as [number, number, number]
let gl: WebGLRenderingContext | null = null
const prontos = new Map<string, WebGLProgram>()
export function pintar(alvo: HTMLCanvasElement, cena: string, pal: Paleta, semente: number) {
  if (!gl) {
    gl = document.createElement('canvas').getContext('webgl', { preserveDrawingBuffer: true })
    if (!gl) return
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
  }
  const g = gl, d = Math.min(devicePixelRatio || 1, 2), w = Math.round(alvo.clientWidth * d), h = Math.round(alvo.clientHeight * d)
  if (!w || !h) return
  let p = prontos.get(cena)
  if (!p) {
    p = g.createProgram()!
    for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, base + cenas[cena]]] as [number, string][]) {
      const k = g.createShader(t)!; g.shaderSource(k, s); g.compileShader(k)
      if (!g.getShaderParameter(k, g.COMPILE_STATUS)) console.error(cena, g.getShaderInfoLog(k))
      g.attachShader(p, k)
    }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); prontos.set(cena, p)
  }
  const cv = g.canvas as HTMLCanvasElement
  cv.width = alvo.width = w; cv.height = alvo.height = h
  g.useProgram(p); g.viewport(0, 0, w, h)
  g.uniform2f(g.getUniformLocation(p, 'R'), w, h); g.uniform1f(g.getUniformLocation(p, 'S'), semente)
  'ABCD'.split('').forEach((k, i) => g.uniform3f(g.getUniformLocation(p!, k), ...cor(pal[i])))
  g.drawArrays(g.TRIANGLES, 0, 3); alvo.getContext('2d')!.drawImage(cv, 0, 0)
}
