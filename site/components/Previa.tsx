'use client'
import { useState } from 'react'
export default function Previa({ item, nome }: { item: string; nome: string }) {
  const [cel, setCel] = useState(false)
  return <section className="previa" aria-label="Prévia">
    <div className="barra"><div className="pilulas"><button aria-pressed={!cel} onClick={() => setCel(false)}>Computador</button><button aria-pressed={cel} onClick={() => setCel(true)}>Celular</button></div><a href={`/demos/${item}.html`} target="_blank" rel="noopener">Abrir em tela cheia</a></div>
    <div className={cel ? 'moldura cel' : 'moldura'}><iframe src={`/demos/${item}.html`} title={`Site ${nome} funcionando`} /></div>
  </section>
}
