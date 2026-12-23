'use client'
import { useEffect, useRef } from 'react'
import { emTexto, montar } from './personalizar.mjs'
import { Seta } from './Comum'
// Só para itens grátis: o texto inteiro vai para a página pública.
export default function Personalizar({ texto }: { texto: string }) {
  const form = useRef<HTMLFormElement>(null), saida = useRef<HTMLPreElement>(null)
  useEffect(() => montar(form.current!, saida.current!, texto), [texto])
  return <>
    <div className="meus">
      <div><h2>Coloque a sua marca</h2><p>Preencha o que quiser e o prompt já sai com os seus dados. O que ficar em branco continua como no exemplo.</p><p>Se a sua marca for de outro ramo, o site pode vir com trechos entre colchetes, como preços e horários. Complete esses trechos antes de publicar.</p><p>Nada do que você escreve aqui sai do seu navegador. As cores do eclipse ficam no código da imagem e não mudam por aqui.</p></div>
      <form id="meus-dados" ref={form} noValidate />
      <div className="levar"><button className="solido" data-copia="#prompt">Copiar com os meus dados<span><Seta /></span></button><button type="reset" form="meus-dados">Voltar ao exemplo</button></div>
    </div>
    <details className="texto"><summary>Ler o prompt completo<Seta d="M4 6l4 4 4-4" /></summary><pre id="prompt" ref={saida} tabIndex={0}>{emTexto(texto, {})}</pre></details>
  </>
}
