'use client'
import { useEffect, useRef } from 'react'
import { pintar, type Paleta } from './cenas'

export default function Cena({ cena, pal, s = 0 }: { cena: string; pal: Paleta; s?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const chave = pal.join()
  useEffect(() => {
    const c = ref.current!
    let t = 0, visivel = false
    const faz = () => { clearTimeout(t); if (visivel) t = window.setTimeout(() => pintar(c, cena, chave.split(',') as Paleta, s), 30) }
    const io = new IntersectionObserver(e => { if (e[0].isIntersecting && !visivel) { visivel = true; faz() } }, { rootMargin: '400px' })
    const ro = new ResizeObserver(faz)
    io.observe(c); ro.observe(c)
    return () => { clearTimeout(t); io.disconnect(); ro.disconnect() }
  }, [cena, chave, s])
  return <canvas ref={ref} aria-hidden className="cena" style={{ background: pal[0] }} />
}
