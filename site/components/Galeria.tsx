'use client'
import { useEffect, useRef, useState } from 'react'
import { Seta } from './Comum'
import { FRAG, SALA, VERT } from './salao'
import './galeria.css'

export type Obra = { id: string; nome: string; tipo: string; para: string }
const PORTA = 1.5, FIM = PORTA + 10.6 // a rolagem é medida em paradas: porta, nove sites, as fileiras e a passagem para a grade
const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), suave = (x: number) => { x = lim(x); return x * x * (3 - 2 * x) }, mix = (a: number, b: number, t: number) => a + (b - a) * t

export default function Galeria({ obras }: { obras: Obra[] }) {
  const area = useRef<HTMLElement>(null), tela = useRef<HTMLCanvasElement>(null), janela = useRef<HTMLDialogElement>(null)
  const [aberta, setAberta] = useState<Obra | null>(null)
  useEffect(() => { if (aberta) { janela.current!.showModal(); document.documentElement.style.overflow = 'hidden' } else document.documentElement.style.overflow = '' }, [aberta])

  useEffect(() => {
    const el = area.current!, c = tela.current!, g = c.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    if (!g) { el.classList.add('sem-3d'); return }
    const p = g.createProgram()!
    for (const [t, s] of [[g.VERTEX_SHADER, VERT], [g.FRAGMENT_SHADER, FRAG]] as [number, string][]) {
      const h = g.createShader(t)!; g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h)
      if (!g.getShaderParameter(h, g.COMPILE_STATUS)) { console.error('galeria', g.getShaderInfoLog(h)); el.classList.add('sem-3d'); return }
    }
    g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p)
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0)
    const m: Record<string, WebGLUniformLocation | null> = {}, u = (k: string) => m[k] ??= g.getUniformLocation(p, k)
    g.uniform1i(u('S'), 0); g.uniform1i(u('P'), 1); g.uniform1i(u('V0'), 2); g.uniform1i(u('V1'), 3)

    // capas dos sites em camadas, com versões menores para não chiar de longe
    const LW = 480, LH = 300, N = 9, medias = new Float32Array(27), chegou = new Float32Array(9)
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D_ARRAY, g.createTexture()); g.texStorage3D(g.TEXTURE_2D_ARRAY, N, g.RGBA8, LW, LH, 9)
    g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D_ARRAY, k, g.CLAMP_TO_EDGE)
    let vivo = true, sujo = true
    const pincel = document.createElement('canvas'), x = pincel.getContext('2d', { willReadFrequently: true })!; pincel.width = LW; pincel.height = LH
    obras.slice(0, 9).forEach((o, i) => { const f = new Image(); f.onload = () => {
      if (!vivo) return
      x.drawImage(f, 0, 0, LW, LH); g.activeTexture(g.TEXTURE0); g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, i, LW, LH, 1, g.RGBA, g.UNSIGNED_BYTE, pincel); g.generateMipmap(g.TEXTURE_2D_ARRAY)
      x.drawImage(f, 0, 0, 8, 5); const d = x.getImageData(0, 0, 8, 5).data; for (let k = 0; k < d.length; k += 4) for (let j = 0; j < 3; j++) medias[i * 3 + j] += (d[k + j] / 255) ** 2.2 / 40
      chegou[i] = 1; sujo = true; g.uniform3fv(u('K'), medias)
    }; f.src = `/demos/${o.id}.jpg` })
    // gravações dos sites em uso: as pequenas alimentam a porta e as fileiras; as grandes, os dois painéis mais próximos
    const filme = (src: string) => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.src = src; return v }
    const curtas: HTMLVideoElement[] = [], grandes: Record<number, HTMLVideoElement> = {}, lido = new Map<HTMLVideoElement, number>(), noAr = [-1, -1]; let vez = 0
    const telas = [2, 3].map(k => { g.activeTexture(g.TEXTURE0 + k); const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texStorage2D(g.TEXTURE_2D, 10, g.RGBA8, 960, 600); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const w of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE); return t })
    const toca = (v: HTMLVideoElement, sim: boolean) => { if (sim === v.paused) { if (sim) v.play().catch(() => {}); else v.pause() } }
    const novo = (v: HTMLVideoElement) => v.readyState >= 2 && lido.get(v) !== v.currentTime && !!lido.set(v, v.currentTime)
    const projeta = () => {
      if (calmo.matches) return
      const i = Math.max(0, Math.min(8, Math.floor(a - PORTA))), perto = a > PORTA + 9 ? [] : [i, i + 1].filter(n => n < obras.length)
      for (const n of [...perto, ...(perto.length && i + 2 < obras.length && a > PORTA ? [i + 2] : [])]) grandes[n] ??= filme(`/demos/${obras[n].id}.mp4`)
      for (const [n, v] of Object.entries(grandes)) toca(v, perto.includes(+n))
      for (const n of perto) { const k = n % 2; if (noAr[k] !== n) { if (noAr[k] >= 0) lido.delete(grandes[noAr[k]]); noAr[k] = -1 }
        if (novo(grandes[n])) { g.activeTexture(g.TEXTURE2 + k); g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, 960, 600, g.RGBA, g.UNSIGNED_BYTE, grandes[n]); g.generateMipmap(g.TEXTURE_2D); noAr[k] = n } }
      const fila = a < 1.1 || a > PORTA + 7.2; if (fila && !curtas.length && document.readyState === 'complete') obras.forEach(o => curtas.push(filme(`/demos/${o.id}-p.mp4`)))
      let mudou = 0; curtas.forEach(v => toca(v, fila))
      if (fila) for (let k = 0; k < curtas.length && mudou < 3; k++) { const n = vez++ % curtas.length; if (chegou[n] && novo(curtas[n])) { g.activeTexture(g.TEXTURE0); g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, n, LW, LH, 1, g.RGBA, g.UNSIGNED_BYTE, curtas[n]); mudou++ } }
      if (mudou) { g.activeTexture(g.TEXTURE0); g.generateMipmap(g.TEXTURE_2D_ARRAY) }
      g.uniform2i(u('I'), noAr[0], noAr[1])
    }
    // o letreiro fica gravado nas duas folhas e se parte junto com elas
    const letras = g.createTexture(), grava = () => {
      if (!vivo) return
      const l = document.createElement('canvas'), y = l.getContext('2d')!; l.width = 1536; l.height = 2089
      y.fillStyle = '#000'; y.fillRect(0, 0, 1536, 2089); y.fillStyle = '#fff'; y.textAlign = 'center'; (y as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '-10px'
      const fonte = getComputedStyle(document.body).fontFamily; y.font = `300 206px ${fonte}`
      const cabe = 206 * 1240 / Math.max(y.measureText('Bem-vindo').width, y.measureText('ao Acervo').width); y.font = `300 ${cabe}px ${fonte}`
      y.fillText('Bem-vindo', 768, 720); y.fillText('ao Acervo', 768, 720 + cabe * 1.02)
      g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, letras); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, l); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); sujo = true
    }
    grava(); document.fonts.load('300 40px Satoshi', 'Bem-vindo ao Acervo').then(grava)

    const calmo = matchMedia('(prefers-reduced-motion: reduce)'), falas = [...el.querySelectorAll<HTMLElement>('[data-fala]')], L = new Float32Array(9)
    let mouse = false, raf = 0, antes = 0, feito = -1, anda = 0, T = 0, a = -1, larg = 1, alt = 1, em = false, esc = 1, lento = 0, mx = 0, my = 0, sx = 0, sy = 0, cam = { x: 0, y: 1.7, z: -4, F: .5, giro: 0, sobe: 0, X: 1.75, Y: .36 }, visto = -1
    const alvo = () => { const k = lim(-el.getBoundingClientRect().top / (el.offsetHeight - innerHeight)) * FIM; return calmo.matches ? (k < .7 ? 0 : k < PORTA + 8.5 ? PORTA + Math.round(Math.max(0, k - PORTA)) : k < PORTA + 9.6 ? PORTA + 9.4 : FIM) : k }
    const caminha = () => {
      const r = larg / alt, pe = r < 1.25, X = pe ? 1.2 : 1.75, Y = pe ? .16 : .36, F = pe ? .396 / r : Math.min(.5, .80 / r), V = pe ? 4.6 : 4.3, perto = (i: number) => SALA.primeiro + i * SALA.passo - V
      const lado = (i: number) => i % 2 ? -1 : 1, vx = (i: number) => lado(i) * (pe ? X - .05 : X - 1.27); let z: number, x = 0, y = 1.7, giro = 0, sobe = pe ? .34 : 0
      if (a < PORTA) { const f = a / PORTA, q = mix(f, f * f * (3 - 2 * f), .5); z = mix(-Math.max(3.9, 2.36 / F), perto(0), q); x = vx(0) * suave((a - 1) / .5); if (pe) sobe *= suave((a - .8) / .6) }
      else if (a < PORTA + 8) { const k = a - PORTA, i = Math.floor(k), f = k - i, q = mix(f, suave(f), .72), passa = V / SALA.passo, fora = -lado(i) * (pe ? .85 : .62)
        z = mix(perto(i), perto(i + 1), q); x = q < passa ? mix(vx(i), fora, suave(q / (passa - .1))) : mix(fora, vx(i + 1), suave((q - passa) / (1 - passa))); giro = -lado(i) * Math.sin(q * Math.PI) * .07 }
      else { const q = suave((a - PORTA - 8) / 1.05); z = mix(perto(8), SALA.fundo - Math.min(1.96 / F, 4.1 / (F * r)), q); x = q < .5 ? mix(vx(8), -.62, suave(q * 2.6)) : mix(-.62, 0, suave((q - .5) * 2)); sobe = pe ? mix(.34, 0, q) : 0; y = mix(1.7, 2.2, q) }
      cam = { x: x + sx * .16, y: y + Math.sin(T * .6) * .012 - sy * .05, z, F, giro: giro + sx * .045, sobe: sobe + sy * .05, X, Y }
    }
    const pinta = () => {
      caminha(); g.uniform3f(u('C'), cam.x, cam.y, cam.z); g.uniform2f(u('O'), cam.giro, cam.sobe); g.uniform1f(u('F'), cam.F); g.uniform1f(u('X'), cam.X); g.uniform1f(u('Y'), cam.Y); g.uniform1f(u('T'), T % 600); g.uniform1f(u('J'), sx * .09); g.uniform1f(u('N'), anda); g.uniform1f(u('Q'), suave((a - PORTA - 9.45) / .85))
      g.uniform1f(u('A'), suave((a - .04) / 1.0) * 1.72); g.uniform1f(u('V'), 1 - suave((a - .75) / .5)); g.uniform1f(u('G'), suave((a - .1) / .9)); const fim = suave((a - PORTA - 7.6) / 1.1); g.uniform1f(u('E'), fim * mix(.95, .13, suave((a - PORTA - 8.7) / .45)))
      for (let i = 0; i < 9; i++) L[i] = chegou[i] * lim((a - (i ? PORTA + i - .66 : .22)) / (i ? .42 : .6)); g.uniform1fv(u('L'), L)
      const d = -.3 - cam.z, r = larg / alt; g.uniform2f(u('M'), cam.x + sx * r * cam.F * d, cam.y - (sy + cam.sobe) * cam.F * d); g.drawArrays(g.TRIANGLES, 0, 3)
      const agora = a < .5 ? 0 : a > PORTA + 9.62 ? -1 : a > PORTA + 8.9 ? 10 : a > PORTA + 8.5 ? -1 : Math.abs(a - PORTA - Math.round(a - PORTA)) < .33 && a > PORTA - .33 ? Math.round(a - PORTA) + 1 : -1
      if (agora !== visto) { visto = agora; falas.forEach((f, i) => f.classList.toggle('on', i === agora)); el.dataset.obra = agora > 0 && agora < 10 ? String(agora - 1) : '' }
      el.classList.toggle('chegou', a > PORTA + 8.5)
    }
    const quadro = (t: number) => {
      const dt = Math.min((t - antes) / 1000, .1); antes = t; T += calmo.matches ? 0 : dt; const b = alvo(); const de = a; a = a < 0 || calmo.matches ? b : a + (b - a) * (1 - Math.exp(-dt * 6));
      // as fileiras correm sozinhas e aceleram com a rolagem
      if (!calmo.matches) anda = (anda + dt * .34 + Math.min(Math.abs(a - Math.max(de, 0)), .1) * 1.6) % (9 * 2.11); if (!mouse) { mx = Math.sin(T * .5) * .4; my = .15 + Math.sin(T * .8) * .3 } const q = 1 - Math.exp(-dt * 5); sx += (mx - sx) * q; sy += (my - sy) * q
      // aparelho lento: diminui a resolução até ficar fluido
      if (dt > .03 && dt < .099) { if (++lento > 30 && esc > .5) { esc -= .17; lento = 0; mede() } } else if (lento) lento -= .5
      if (!calmo.matches || sujo || a !== feito) { projeta(); pinta(); sujo = false; feito = a } raf = requestAnimationFrame(quadro)
    }
    const mede = () => { larg = c.clientWidth; alt = c.clientHeight; const d = lim(devicePixelRatio || 1, 1.4, 2) * esc * Math.min(1, 2200 / (larg * lim(devicePixelRatio || 1, 1.4, 2))); c.width = Math.round(larg * d); c.height = Math.round(alt * d); g.viewport(0, 0, c.width, c.height); g.uniform2f(u('R'), c.width, c.height); if (a < 0) a = alvo(); pinta() }
    const liga = () => { cancelAnimationFrame(raf); if (!em || document.hidden) [...curtas, ...Object.values(grandes)].forEach(v => v.pause()); if (em && !document.hidden) { antes = performance.now(); raf = requestAnimationFrame(quadro) } }
    const io = new IntersectionObserver(e => { em = e[0].isIntersecting; liga() }), ro = new ResizeObserver(mede); io.observe(c); ro.observe(c); document.addEventListener('visibilitychange', liga)
    const move = (e: PointerEvent) => { if (calmo.matches || e.pointerType === 'touch') return; mouse = true; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; c.style.cursor = acerta(e) < 0 ? '' : 'pointer' }
    // mesmo raio do desenho: diz se o clique caiu no painel da vez
    const acerta = (e: MouseEvent) => {
      const i = el.dataset.obra ? +el.dataset.obra : -1; if (i < 0) return -1
      const r = c.getBoundingClientRect(), vx = (2 * (e.clientX - r.left) - larg) / alt * cam.F, vy = ((alt - 2 * (e.clientY - r.top)) / alt - cam.sobe) * cam.F, k = Math.cos(cam.giro), s = Math.sin(cam.giro), d = [vx * k + s, vy, k - vx * s]
      const l = i % 2 ? -1 : 1, n = [Math.sin(l * cam.Y + sx * .09), Math.cos(l * cam.Y + sx * .09)], o = [cam.x - l * cam.X, cam.y - 1.72, cam.z - SALA.primeiro - i * SALA.passo], t = -(o[0] * n[0] + o[2] * n[1]) / (d[0] * n[0] + d[2] * n[1])
      return t > 0 && Math.abs((o[0] + d[0] * t) * n[1] - (o[2] + d[2] * t) * n[0]) < SALA.meia && Math.abs(o[1] + d[1] * t) < 1 ? i : -1
    }
    const clica = (e: MouseEvent) => { const i = acerta(e); if (i >= 0) setAberta(obras[i]) }
    addEventListener('pointermove', move); c.addEventListener('click', clica)
    return () => { vivo = false; [...curtas, ...Object.values(grandes)].forEach(v => { v.pause(); v.removeAttribute('src'); v.load() }); telas.forEach(t => g.deleteTexture(t)); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', liga); removeEventListener('pointermove', move); c.removeEventListener('click', clica) }
  }, [obras])

  return <>
    <section className="galeria" ref={area} aria-label="Galeria de sites"><div className="sala">
      <canvas ref={tela} aria-hidden />
      <div className="fala entrada on" data-fala><h1>Bem-vindo ao Acervo</h1><p>Role para entrar</p></div>
      {obras.map((o, i) => <div className={`fala obra ${i % 2 ? 'dir' : 'esq'}`} data-fala key={o.id}><h2>Um site pronto para {o.para}</h2><button className="abre" onClick={() => setAberta(o)}>Abrir {o.nome}</button></div>)}
      <div className="fala saida" data-fala><h2>Escolha o seu próximo site</h2><a className="abre" href="#sites">Ver o acervo todo</a></div>
      <a className="pula" href="#sites">Pular para o acervo<Seta d="M8 3v10M4 9l4 4 4-4" /></a>
    </div></section>
    <dialog className="visita" ref={janela} aria-label={aberta ? `Site ${aberta.nome}` : undefined} onClose={() => setAberta(null)}>{aberta && <><div><b>{aberta.nome}, {aberta.tipo}</b><a href={`/${aberta.id}/`}>Ver o prompt</a><button onClick={() => janela.current!.close()}>Fechar</button></div><iframe src={`/demos/${aberta.id}.html`} title={`Site de exemplo ${aberta.nome}`} /></>}</dialog>
  </>
}
