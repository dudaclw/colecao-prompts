'use client'
import { useEffect, useRef } from 'react'
import { base, cor, type Paleta } from './cenas'

const N = 14 // pontos do rastro do mouse
const F = base + `uniform float T;uniform vec3 M;uniform vec4 P[${N}];
float l(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.28+n(p*4.1+3.)*.10;}
vec3 cor(vec2 f){vec2 u=uv(f);float luz=0.;
 // o rastro empurra a tinta na direção do movimento e se desfaz aos poucos
 for(int i=0;i<${N};i++){vec2 d=u-P[i].xy;float g=exp(-dot(d,d)*7.);u-=P[i].zw*g;luz+=length(P[i].zw)*g;}
 // em volta do mouse a tinta gira e clareia, mesmo com ele parado
 vec2 m=u-M.xy;float g=exp(-dot(m,m)*5.)*M.z,a=g*1.5;u=M.xy+mat2(cos(a),-sin(a),sin(a),cos(a))*m*(1.-.3*g);
 vec2 p=u*.95+S*3.+vec2(T*.035,-T*.02);
 for(int i=0;i<4;i++){float k=float(i);p+=.62*vec2(sin(p.y*1.55+k*1.9+S+T*.16),cos(p.x*1.35+k*1.3-T*.13))*vec2(l(p+k*3.1+T*.03),l(p.yx+k*5.7+2.-T*.025));}
 float v=l(p*1.05),w=.5+.5*sin(v*17.+l(p*.6+9.)*7.);v=smoothstep(.12,.98,w*.74+v*.42-.10)+min(luz,.6)*.3+g*.16;
 v+=grao(f)*.34*smoothstep(.05,.4,v)*(1.-.6*smoothstep(.7,1.,v));return rampa(clamp(v,0.,1.))+grao(f)*.035;}
void main(){gl_FragColor=vec4(cor(gl_FragCoord.xy),1.);}`

export default function Fluido({ pal, s = 0 }: { pal: Paleta; s?: number }) {
  const ref = useRef<HTMLCanvasElement>(null), chave = pal.join()
  useEffect(() => {
    const c = ref.current!, area = c.parentElement!, g = c.getContext('webgl', { antialias: false, alpha: false })
    if (!g) return
    const p = g.createProgram()!
    for (const [t, k] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, F]] as [number, string][]) {
      const h = g.createShader(t)!; g.shaderSource(h, k); g.compileShader(h); g.attachShader(p, h)
      if (!g.getShaderParameter(h, g.COMPILE_STATUS)) console.error('fluido', g.getShaderInfoLog(h))
    }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p)
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
    g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
    const u = (k: string) => g.getUniformLocation(p, k), uT = u('T'), uP = u('P'), uM = u('M')
    g.uniform1f(u('S'), s); chave.split(',').forEach((k, i) => g.uniform3f(u('ABCD'[i]), ...cor(k)))

    const calmo = matchMedia('(prefers-reduced-motion: reduce)'), P = new Float32Array(N * 4)
    let raf = 0, visivel = false, antes = 0, T = 0, i = 0, ult: [number, number] | null = null, mx = 0, my = 0, mz = 0, ax = 0, ay = 0, az = 0
    const desenha = () => { g.uniform1f(uT, T); g.uniform4fv(uP, P); g.uniform3f(uM, mx, my, mz); g.drawArrays(g.TRIANGLES, 0, 3) }
    const quadro = (t: number) => {
      const dt = Math.min((t - antes) / 1000, .05); antes = t; T += dt
      const some = Math.exp(-dt * 1.1), q = 1 - Math.exp(-dt * 7);
      mx += (ax - mx) * q; my += (ay - my) * q; mz += (az - mz) * (1 - Math.exp(-dt * 3));
      for (let k = 0; k < N; k++) { P[k * 4 + 2] *= some; P[k * 4 + 3] *= some }
      desenha(); raf = requestAnimationFrame(quadro)
    }
    const liga = () => { cancelAnimationFrame(raf); if (calmo.matches) { P.fill(0); mz = az = 0; desenha() } else if (visivel && !document.hidden) { antes = performance.now(); raf = requestAnimationFrame(quadro) } }
    const move = (e: PointerEvent) => {
      if (calmo.matches) return
      const r = c.getBoundingClientRect(), x = (2 * (e.clientX - r.left) - r.width) / r.height, y = 1 - 2 * (e.clientY - r.top) / r.height
      ax = x; ay = y; az = 1; if (mz < .02) { mx = x; my = y }
      if (!ult) { ult = [x, y]; return }
      const dx = x - ult[0], dy = y - ult[1], m = Math.hypot(dx, dy); if (m < .06) return
      const f = Math.min(m, .22) / m * 1.7; P.set([x, y, dx * f, dy * f], i * 4); i = (i + 1) % N; ult = [x, y]
    }
    const sai = () => { ult = null; az = 0 }
    const io = new IntersectionObserver(e => { visivel = e[0].isIntersecting; liga() })
    const ro = new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 1.5); c.width = Math.round(c.clientWidth * d); c.height = Math.round(c.clientHeight * d); g.viewport(0, 0, c.width, c.height); g.uniform2f(u('R'), c.width, c.height); desenha() })
    io.observe(c); ro.observe(c); calmo.addEventListener('change', liga); document.addEventListener('visibilitychange', liga)
    area.addEventListener('pointermove', move); area.addEventListener('pointerleave', sai)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); calmo.removeEventListener('change', liga); document.removeEventListener('visibilitychange', liga); area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', sai) }
  }, [chave, s])
  return <canvas ref={ref} aria-hidden className="cena" style={{ background: pal[0] }} />
}
