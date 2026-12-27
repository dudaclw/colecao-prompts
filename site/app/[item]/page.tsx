import { readFileSync } from 'node:fs'
import type { Metadata } from 'next'
import Aviso from '@/components/Aviso'
import Personalizar from '@/components/Personalizar'
import { emTexto } from '@/components/personalizar.mjs'
import Previa from '@/components/Previa'
import { Comprar, Nav, Rodape, Seta } from '@/components/Comum'
import { PRECO, SITES } from '@/components/dados'
import { ITENS } from '@/components/itens'

type P = { params: Promise<{ item: string }> }
export const dynamicParams = false
export const generateStaticParams = () => SITES.flatMap(s => s.pronto ? [{ item: s.pronto }] : [])
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { item } = await params, s = SITES.find(x => x.pronto === item)!
  return { title: `${s.nome}, prompt de ${s.tipo}`, description: ITENS[item].resumo }
}

export default async function Item({ params }: P) {
  const { item } = await params, s = SITES.find(x => x.pronto === item)!, d = ITENS[item]
  // O que entra aqui fica à vista de todos. Item pago leva só o começo, até a parte "A marca".
  const inteiro = readFileSync(`../prompts/${item}/prompt.md`, 'utf8'), comeco = emTexto(inteiro.split('\n# A marca')[0].trim(), {})
  return <>
    <Nav />
    <main className="item" id="topo">
      <a className="volta" href="/loja/"><Seta d="M13 8H3M7 4 3 8l4 4" />Voltar para a loja</a>
      <header><div><h1>{s.nome}</h1><p>{d.resumo}</p></div>
        <div className="pegar">{s.gratis ? <><button className="solido" data-copia="#prompt">Copiar prompt<span><svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden><rect x="5.5" y="5.5" width="8" height="8" rx="2" /><path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" /></svg></span></button><small>Grátis, sem cadastro</small></> : <><a className="solido" href="/planos/">Quero a coleção<span><Seta /></span></a><Comprar item={item} simples>Só este prompt, {PRECO.avulso}</Comprar></>}</div></header>
      <Previa item={item} nome={s.nome} />
      <div className="ficha">
        <div><h2>Como usar</h2><p>Abra o Claude Code numa pasta vazia, cole o prompt e espere o arquivo ficar pronto. Depois, abra o <code>index.html</code> no navegador.</p><p>Cada geração sai um pouco diferente. {s.antes ? 'O site acima foi feito antes, e o prompt foi escrito a partir dele.' : 'O site acima foi feito com este prompt, sem retoque à mão.'}</p></div>
        <div><h2>Troque pelo seu</h2><dl>{d.trocas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
      </div>
      {s.gratis ? <Personalizar texto={inteiro} /> : <details className="texto"><summary>Ler o começo do prompt<Seta d="M4 6l4 4 4-4" /></summary><pre tabIndex={0}>{comeco}</pre><p className="resto">O prompt completo vem na coleção, com um formulário que já coloca os dados da sua marca.</p></details>}
    </main>
    <Rodape /><Aviso />
  </>
}
