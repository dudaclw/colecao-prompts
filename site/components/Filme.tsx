'use client'
import { useEffect, useRef, useState } from 'react'

// Gravação do site em uso, por cima da capa. Só carrega e toca enquanto aparece na tela.
export default function Filme({ id }: { id: string }) {
  const v = useRef<HTMLVideoElement>(null), [on, setOn] = useState(false)
  useEffect(() => {
    const el = v.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!el.src) el.src = `/demos/${id}-p.mp4`; el.play().catch(() => {}) } else el.pause() }, { threshold: .15 })
    io.observe(el); return () => io.disconnect()
  }, [id])
  return <video ref={v} className={`filme${on ? ' on' : ''}`} muted loop playsInline preload="none" aria-hidden tabIndex={-1} onPlaying={() => setOn(true)} />
}
