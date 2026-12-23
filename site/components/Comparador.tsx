'use client'
import { useState } from 'react'

// Os dois lados são a primeira resposta da IA. Imagens: public/demos/comum.jpg e totalidade-larga.jpg.
export default function Comparador({ comum, nosso }: { comum: string; nosso: string }) {
  const [v, setV] = useState(50)
  return <section id="comparar" aria-labelledby="t-comparar">
    <div className="topo"><div><h2 id="t-comparar">O mesmo assunto, dois pedidos</h2><p>Arraste a linha para comparar os sites que a mesma ferramenta criou para um festival de música.</p></div></div>
    <div className="comparar" style={{ '--v': v / 100 } as React.CSSProperties}>
      <img src="/demos/totalidade-larga.jpg" alt="Site feito com o prompt Totalidade: um eclipse alaranjado ocupa a tela, com o nome do festival em letras grandes." width="1280" height="800" loading="lazy" />
      <img className="cima" src="/demos/comum.jpg" alt="Site feito com o pedido comum: título em rosa e laranja, sol listrado em degradê e contagem regressiva." width="1280" height="800" loading="lazy" />
      <input type="range" min="0" max="100" value={v} aria-label="Quanto mostrar do site feito com o pedido comum" aria-valuetext={`${v}% do pedido comum, ${100 - v}% do prompt Totalidade`} onChange={e => setV(+e.target.value)} />
      <i aria-hidden><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5" /></svg></i>
    </div>
    <div className="pedidos">
      <div><h3>Pedido comum</h3><blockquote>{comum}</blockquote><p>É o pedido inteiro, com uma frase.</p></div>
      <div><h3>Prompt Totalidade</h3><blockquote>{nosso}</blockquote><p>É só o começo. <a href="/totalidade/">Leia o prompt inteiro, que é grátis</a>.</p></div>
    </div>
    <p className="nota">Os dois sites foram feitos no Claude Code em 22 de dezembro de 2026, em uma pasta vazia e sem retoque. Do pedido comum, usamos a primeira resposta.</p>
  </section>
}
