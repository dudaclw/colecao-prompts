'use client'
import { useEffect, useState } from 'react'
// Um só ouvinte: [data-copia] copia o texto do elemento indicado; [data-aviso] só avisa.
export default function Aviso() {
  const [txt, setTxt] = useState(''), [on, setOn] = useState(false)
  useEffect(() => {
    let t = 0
    const avisar = (m: string) => { setTxt(v => v === m ? m + '\u00A0' : m); setOn(true); clearTimeout(t); t = window.setTimeout(() => setOn(false), 4000) }
    const clique = (e: MouseEvent) => {
      const c = (e.target as Element).closest<HTMLElement>('[data-copia]')
      if (c) {
        const f = document.querySelector<HTMLFormElement>('#meus-dados')
        if (f && !f.checkValidity()) { f.querySelector<HTMLElement>(':invalid:not(fieldset)')!.focus(); return avisar('Confira o WhatsApp antes de copiar.') }
        const texto = document.querySelector(c.dataset.copia!)!.textContent!
        return void Promise.resolve().then(() => navigator.clipboard.writeText(texto)).then(() => avisar('Prompt copiado. Agora é só colar no Claude Code.'), () => avisar('Não consegui copiar. Abra o prompt completo e copie o texto.'))
      }
      const a = (e.target as Element).closest<HTMLElement>('[data-aviso]'); if (!a) return
      e.preventDefault(); avisar(a.dataset.aviso!)
    }
    document.addEventListener('click', clique)
    return () => { clearTimeout(t); document.removeEventListener('click', clique) }
  }, [])
  return <div role="status" className={on ? 'aviso on' : 'aviso'} onTransitionEnd={() => { if (!on) setTxt('') }}>{txt}</div>
}
