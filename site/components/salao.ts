// O salão da abertura: porta, corredor, nove painéis e a parede do fundo, traçados raio a raio.
// As medidas estão em metros e valem também para a câmera em Galeria.tsx.
export const SALA = { passo: 6.5, primeiro: 5.5, meia: 1.6, fundo: 5.5 + 8 * 6.5 + 12 }
export const VERT = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}'
export const FRAG = `#version 300 es
precision highp float;precision highp sampler2DArray;out vec4 cor;
uniform vec2 R,O,M;uniform vec3 C;uniform float F,A,T,X,Y,V,E,G,L[9];uniform vec3 K[9];uniform sampler2DArray S;uniform sampler2D P,V0,V1;uniform ivec2 I;uniform float J,N,Q;
const float W=4.2,H=4.4,Z1=${SALA.primeiro.toFixed(1)},D=${SALA.passo.toFixed(1)},ZF=${SALA.fundo.toFixed(1)},PX=1.25,PH=3.4;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.5+n2(p*2.1+3.)*.25+n2(p*4.3+7.)*.125+n2(p*9.1)*.0625;}
float caixa(vec3 o,vec3 d,vec3 b,out vec3 n){vec3 m=1./d,k=abs(m)*b,q=-m*o,a=q-k,c=q+k;float t=max(max(a.x,a.y),a.z),f=min(min(c.x,c.y),c.z);if(t>f||f<0.||t<0.)return 1e4;n=-sign(d)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz);return t;}
vec3 quadro(int i){return vec3(i%2==0?X:-X,1.72,Z1+float(i)*D);}
vec3 frente(int i){float a=(i%2==0?Y:-Y)+J;return vec3(-sin(a),0,-cos(a));}
// w: quanto da imagem cabe em um pixel. Os dois sites mais próximos usam a gravação grande.
vec3 foto(vec2 u,int i,float w){vec3 c;if(i==I.x)c=textureLod(V0,u,log2(max(960.*w,1.))).rgb;else if(i==I.y)c=textureLod(V1,u,log2(max(960.*w,1.))).rgb;else c=textureLod(S,vec3(u,float(i)),log2(max(480.*w,1.))).rgb;return pow(c,vec3(2.2));}
// as fileiras de sites: uma corre para a direita, a outra para a esquerda
vec3 corrente(vec2 p,float w){float l=floor((p.y-2.2)/1.36+.5),v=(p.y-2.2)/1.36+.5-l-.5,s=mod(l,2.)<.5?1.:-1.;float x=(p.x-s*N+l*.9)/2.11,c=floor(x);vec2 u=vec2((x-c-.5)*2.11,v*1.36),q=abs(u)-vec2(1.,.625)+.07;
 float f=length(max(q,0.))+min(max(q.x,q.y),0.)-.07;return foto(vec2(u.x/2.,-u.y/1.25)+.5,int(mod(c*(mod(l,3.)<.5?1.:mod(l,3.)<1.5?2.:4.)+l*4.,9.)),w/2.)*smoothstep(w,-w,f);}
// luz que chega a um ponto: cada painel aceso ilumina a sala com a própria cor
vec3 luz(vec3 p,vec3 n){vec3 s=vec3(0);
 for(int i=0;i<9;i++){if(L[i]<.002)continue;vec3 c=quadro(i),e=c-p;float q=dot(e,e);e/=sqrt(q);
  s+=K[i]*L[i]*(.12+max(dot(n,e),0.))*max(dot(-e,frente(i))+.12,0.)*8.5/(1.+q);
  vec3 f=c+frente(i)*1.5;vec2 g=p.xz-f.xz;s+=vec3(1.,.93,.84)*L[i]*exp(-dot(g,g)*.75)*max(n.y,.0)*.95;}
 float z=ZF-p.z;s+=vec3(.5,.45,.42)*E*max(n.z,.25)*1.6/(1.+z*z*.12);
 // friso de luz no alto das paredes
 float a=min(W-abs(p.x),W);s+=vec3(.9,1.,.96)*G*step(0.,p.z)*(.10/(.25+a*a+(H-p.y)*(H-p.y)))*(.4+.6*abs(n.x)+.3*n.y);
 return s;}
struct Ponto{float t;vec3 n;vec3 c;vec3 e;float chao;};
Ponto cena(vec3 o,vec3 d,float nit){
 d=mix(d,vec3(1e-4),lessThan(abs(d),vec3(1e-4))); // nenhum eixo zerado: evita linhas de erro
 Ponto r;r.t=1e4;r.n=vec3(0);r.c=vec3(0);r.e=vec3(0);r.chao=0.;float t;vec3 n;
 if(d.y<0.){t=-o.y/d.y;r.t=t;vec3 p=o+d*t;float f=fb(p.xz*1.3);r.n=vec3(0,1,0);r.c=vec3(.060,.064,.063)*(.65+.8*f);r.chao=.8+.25*f;}
 if(d.y>0.){t=(H-o.y)/d.y;vec3 p=o+d*t;if(p.z>0.){r.t=t;r.n=vec3(0,-1,0);r.c=vec3(.03);}}
 {float s=sign(d.x);t=(s*W-o.x)/d.x;vec3 p=o+d*t;if(t>0.&&t<r.t&&p.z>0.){r.t=t;r.n=vec3(-s,0,0);r.c=vec3(.085,.088,.088)*(1.-.6*smoothstep(.012,.0,abs(fract(p.z/3.25)-.5)*3.25));r.chao=0.;r.e=vec3(.92,1.,.97)*G*.9*smoothstep(.022,.012,abs(p.y-H+.09));}}
 t=(ZF-o.z)/d.z;if(t>0.&&t<r.t){vec3 p=o+d*t;r.t=t;r.n=vec3(0,0,-1);r.c=vec3(.07);r.e=vec3(0);r.chao=0.;
  if(abs(p.y-2.2)<2.04)r.e=corrente(p.xy,t*nit)*E;}
 for(int i=0;i<9;i++){vec3 c=quadro(i);if(c.z+1.5<o.z)continue;vec3 f=-frente(i),u=vec3(f.z,0,-f.x),q=o-c;
  t=caixa(vec3(dot(q,u),q.y,dot(q,f)),vec3(dot(d,u),d.y,dot(d,f)),vec3(1.6,1.,.05),n);
  if(t<r.t){r.t=t;r.chao=0.;r.n=u*n.x+vec3(0,n.y,0)+f*n.z;r.c=vec3(.10);r.e=vec3(0);
   if(n.z<-.5){vec3 p=q+d*t;vec2 v=vec2(dot(p,u)/3.2,-p.y/2.)+.5;float b=min(min(v.x,1.-v.x)*3.2,min(v.y,1.-v.y)*2.);
    // a imagem acende de baixo para cima, com uma linha de luz na frente
    float a=L[i],k=1.-v.y,on=smoothstep(k-.10,k+.10,a*1.25-.1);
    vec3 im=foto(v,i,t*nit/3.2);
    r.c=vec3(.012);r.e=im*on*smoothstep(.012,.016,b)+vec3(.8,1.,.93)*exp(-pow((k-a*1.25+.1)*22.,2.))*step(.01,a)*step(a,.93)*1.6;}}}
 // batente e porta
 if(o.z<0.){
  t=(-.3-o.z)/d.z;vec3 p=o+d*t;if(t>0.&&t<r.t&&(abs(p.x)>PX||p.y>PH)){r.t=t;r.n=vec3(0,0,-1);r.c=vec3(.03,.032,.032);vec2 b=abs(p.xy-vec2(0,PH*.5))-vec2(PX,PH*.5);float k=max(b.x,b.y);r.e=vec3(.86,1.,.95)*(.75*smoothstep(.022,.014,k)+.018*exp(-k*3.5));r.chao=0.;}
  float s=sign(d.x);t=(s*PX-o.x)/d.x;p=o+d*t;if(t>0.&&t<r.t&&p.z>-.3&&p.z<0.&&p.y<PH){r.t=t;r.n=vec3(-s,0,0);r.c=vec3(.12);r.e=vec3(0);r.chao=0.;}
  t=(PH-o.y)/d.y;p=o+d*t;if(t>0.&&t<r.t&&p.z>-.3&&p.z<0.&&abs(p.x)<PX){r.t=t;r.n=vec3(0,-1,0);r.c=vec3(.12);r.e=vec3(0);r.chao=0.;}
 }
 if(o.z<1.6&&A<3.)for(int k=0;k<2;k++){float s=k==0?-1.:1.,c=cos(A),i=sin(A);vec3 e=vec3(-s*c,0,i),f=vec3(s*i,0,c),q=o-vec3(s*PX,PH*.5,0)-e*.6225-f*.045;
  t=caixa(vec3(dot(q,e),q.y,dot(q,f)),vec3(dot(d,e),d.y,dot(d,f)),vec3(.6215,PH*.5-.012,.045),n);
  if(t<r.t){vec3 p=q+d*t;float a=dot(p,e)+.6225,x=s*(PX-a),y=p.y+PH*.5;r.t=t;r.chao=0.;r.n=e*n.x+vec3(0,n.y,0)+f*n.z;r.c=vec3(.10,.104,.104);r.e=vec3(0);
   if(n.z<-.5){r.c=vec3(.012);
    // vidro fumê: atrás dele passam os sites, embaçados. Perto do mouse o vidro fica limpo.
    vec2 w=(C+d*(t+.9)).xy;vec2 m=(o+d*t).xy-M;float ver=exp(-dot(m,m)*3.2)*.94,bl=mix(.36,.012,ver),g0=h2(gl_FragCoord.xy)*6.283;vec3 g=vec3(0);
    for(int j=0;j<10;j++){float f=float(j),q1=sqrt((f+.5)/10.)*bl,q2=f*2.4+g0;g+=corrente(vec2(0,2.2)+(w-vec2(0,1.7))*1.45+vec2(cos(q2),sin(q2))*q1,bl*.45+t*nit*1.45);}
    g*=.1;g=max(mix(vec3(dot(g,vec3(.3,.6,.1))),g,1.7),0.);r.e=g*mix(.32,.46,ver)*mix(.25,1.,V);
    vec3 rf=reflect(d,r.n);r.e+=vec3(.85,1.,.95)*(.028*smoothstep(.10,.0,abs(rf.x*.8+rf.y*.45+.12+J))+.012*smoothstep(.03,.0,abs(rf.x*.8+rf.y*.45-.06+J)));
    float bo=min(min(a,1.245-a),min(y,PH-y));if(bo<.016){r.c=vec3(.4);r.e=vec3(.30,.34,.33)*(.35+.65*V);}
    float l=textureLod(P,vec2(x/2.5+.5,1.-y/3.4),log2(max(614.*t*nit,1.))).r;r.e=mix(r.e,vec3(.93,.97,.96),l*V);
    // puxador
    float pu=abs(a-1.13);if(pu<.013&&abs(y-1.0)<.5){float w=(a-1.13)/.013;r.n=normalize(e*w+vec3(0,0,-1)*sqrt(max(1.-w*w,0.)));r.c=vec3(.5);r.e=vec3(.62,.68,.66)*(1.-w*w)*V;}}}}
 return r;}
vec3 sombra(Ponto h,vec3 o,vec3 d){vec3 p=o+d*h.t,s=h.c*luz(p,h.n);
 if(p.z<.2&&C.z<1.){ // lá fora só existe a lanterna de quem chega e a luz que escapa da porta
  vec3 l=vec3(M,C.z+.7)-p;float q=dot(l,l);l/=sqrt(q);vec2 m=p.xy-M;float foco=exp(-dot(m,m)*.62);vec3 hv=normalize(l-d);
  s+=(h.c*max(dot(h.n,l),0.)*1.5+vec3(.75,.85,.82)*pow(max(dot(h.n,hv),0.),46.)*.17*(1.-h.chao))*foco*V;
  float ab=sin(min(A,1.57)),lx=1.25*(1.-cos(min(A,1.57)))+.012;
  if(h.chao>0.&&p.z<-.0)s+=vec3(1.,.95,.88)*h.c*(.25+2.2*ab)*smoothstep(lx+.05-p.z*.5,lx*.6,abs(p.x))*1.4/(1.+p.z*p.z*.35)*(.2+ab);
 }
 return s+h.e;}
void main(){vec2 f=gl_FragCoord.xy,u=(2.*f-R)/R.y;vec3 d=normalize(vec3(u.x*F,(u.y-O.y)*F,1.));
 float a=O.x,c=cos(a),s=sin(a);d.xz=vec2(d.x*c+d.z*s,d.z*c-d.x*s);
 float nit=2.*F/R.y;Ponto h=cena(C,d,nit);vec3 col=sombra(h,C,d);
 if(h.chao>0.){vec3 p=C+d*h.t;float b=(n2(p.xz*1.9)-.5)*.007+(n2(p.xz*5.)-.5)*.002;vec3 n=normalize(vec3(b,1.,b*.7)),r=reflect(d,n);r.y=abs(r.y)+1e-4;
  Ponto g=cena(p+vec3(0,.002,0),r,nit*(2.5+h.chao*2.));float fr=.10+.75*pow(1.-max(-d.y,0.),5.);col+=min(sombra(g,p,r),vec3(1.5))*fr*h.chao*exp(-g.t*.07);}
 // ar da sala: a luz dos painéis se espalha um pouco no escuro
 if(C.z>-9.){float z=clamp(h.t,0.,24.);vec3 m=vec3(0);for(int i=0;i<9;i++){if(L[i]<.002)continue;vec3 e=quadro(i)+frente(i)*.7-C;float k=clamp(dot(e,d),0.,z);vec3 q=e-d*k;m+=K[i]*L[i]/(1.+dot(q,q)*2.2)*.035;}
  float dentro=C.z<0.?step(1e-3,A)*smoothstep(0.,.5,h.t*d.z+C.z):1.;col+=m*dentro;}
 col=mix(pow(max(col,0.),vec3(.4545)),vec3(6,7,10)/255.,Q);cor=vec4(col+(h2(f+fract(T)*61.)-.5)*.016,1.);}`
