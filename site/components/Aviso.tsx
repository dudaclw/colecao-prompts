'use client'
import { useEffect, useState } from 'react'
// Um só ouvinte para todos os botões que ainda não têm destino.
export default function Aviso() {
  const [txt, setTxt] = useState(''), [on, setOn] = useState(false)
  useEffect(() => {
    let t = 0
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>('[data-aviso]'); if (!a) return
      e.preventDefault(); setTxt(a.dataset.aviso!); setOn(true); clearTimeout(t); t = window.setTimeout(() => setOn(false), 4000)
    }
    document.addEventListener('click', clique)
    return () => { clearTimeout(t); document.removeEventListener('click', clique) }
  }, [])
  return <div role="status" className={on ? 'aviso on' : 'aviso'}>{txt}</div>
}
