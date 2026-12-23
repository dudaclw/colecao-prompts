import { existsSync, readFileSync } from 'node:fs'
import Comparador from '@/components/Comparador'
import { emTexto } from '@/components/personalizar.mjs'
import Aviso from '@/components/Aviso'
import Cena from '@/components/Cena'
import Fluido from '@/components/Fluido'
import MiniSite from '@/components/MiniSite'
import { Brilho, Nav, Rodape, Seta } from '@/components/Comum'
import { PECAS } from '@/components/Pecas'
import { ABERTURAS, SITES, TEXTURAS, type Bloco, type Site } from '@/components/dados'


const pedido = (n: string) => emTexto(readFileSync(`../prompts/${n}/prompt.md`, 'utf8').trim().split('\n')[0], {})
const falta = (n: string) => `O prompt de ${n} ainda não está pronto.`
const Coroa = () => <svg viewBox="0 0 16 16" width="13" height="13" role="img" aria-label="Incluído na coleção"><path fill="#e6c792" d="M1.500 4.500 5 7l3-4.500L11 7l3.500-2.500L13.300 13H2.700Z" /></svg>
const Meta = ({ nome, tipo, gratis }: { nome: string; tipo: string; gratis?: boolean }) => <div className="meta"><div><h3>{nome}</h3><p>{tipo}</p></div><div className="acoes">{gratis ? <span className="gratis">Grátis</span> : <Coroa />}<button aria-label={`Copiar o prompt de ${nome}`} data-aviso={falta(nome)}><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.400" aria-hidden><rect x="5.500" y="5.500" width="8" height="8" rx="2" /><path d="M10.500 5.500v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" /></svg></button></div></div>
const Cartao = ({ x }: { x: Site }) => x.pronto
  ? <a className="cartao" href={`/${x.pronto}/`}><div className="tela"><img src={`/demos/${x.pronto}.jpg`} alt="" width="890" height="556" loading="lazy" /></div><div className="meta"><div><h3>{x.nome}</h3><p>Landing page · {x.tipo}</p></div><div className="acoes">{x.gratis ? <span className="gratis">Grátis</span> : <Coroa />}</div></div></a>
  : <article className="cartao"><div className="tela"><MiniSite x={x} /></div><Meta nome={x.nome} tipo={`Landing page · ${x.tipo}`} gratis={x.gratis} /></article>
const Topo = ({ t, link, href }: { t: string; link: string; href: string }) => <div className="topo"><div><span className="selo"><Brilho />Feito para o Claude Code</span><h2>{t}</h2></div><a href={href}>{link}<Seta /></a></div>
const Grande = ({ x }: { x: Bloco }) => <article className="bloco"><Cena cena={x.cena} pal={x.pal} s={x.s} />{x.gratis && <span className="gratis">Grátis</span>}<button className="abrir" aria-label={`Abrir ${x.nome}`} data-aviso={falta(x.nome)}><Seta d="M4.500 11.500l7-7M6 4.500h5.500V10" /></button><div><h3>{x.nome}</h3><p>{x.tags}</p></div></article>

export default function Pagina() {
  return <>
    <a className="faixa" href="#planos"><span><b>LANÇAMENTO</b> · Coleção completa por R$ 97<span className="so">, em pagamento único</span></span><Seta /></a>
    <Nav />
    <main id="topo">
      <header className="heroi"><Fluido pal={['#03110f', '#0c4a45', '#6fb3a0', '#f0ead2']} s={2.6} /><div>
        <span className="selo">Feito para o Claude Code</span><h1>Seu site com cara de estúdio.</h1>
        <p>Prompts de sites, componentes e texturas para a sua IA.<br /><b>Você cola, ela constrói.</b></p>
        <a className="metal" href="#sites">Ver a coleção<span><Seta /></span></a></div></header>

      <section id="sites"><Topo t="Sites e landing pages" link="Ver o preço" href="#planos" /><div className="grade">{SITES.slice(0, 8).map(x => <Cartao key={x.nome} x={x} />)}</div>
        <div className="espia"><div className="grade">{SITES.slice(8).map(x => <Cartao key={x.nome} x={x} />)}</div></div></section>
      {existsSync('public/demos/comum.jpg') && <Comparador comum={pedido('festival-comum')} nosso={pedido('totalidade')} />}
      <section id="componentes"><Topo t="Componentes" link="Ver o preço" href="#planos" /><div className="grade">{PECAS.map(p => <article className="cartao" key={p.nome}><div className="tela alta" aria-hidden>{p.el}</div><Meta nome={p.nome} tipo={`Componente · ${p.tipo}`} /></article>)}</div></section>
      <section id="aberturas"><Topo t="Aberturas" link="Ver o preço" href="#planos" /><div className="dupla">{ABERTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>
      <section id="texturas"><Topo t="Texturas" link="Ver o preço" href="#planos" /><div className="mosaico">{TEXTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>

      <section id="planos"><div className="painel"><div className="convite"><span className="selo anil"><Brilho />Pagamento único</span><h2>Seu próximo site começa com um prompt.</h2><p>A coleção inteira por R$ 97. Você paga uma vez e usa nos seus projetos e nos dos seus clientes.</p><div><button className="solido" data-aviso="A loja ainda não está aberta.">Quero a coleção<span><Seta /></span></button><a href="#sites">Explorar os sites</a></div></div>
        <div className="parede" aria-hidden><div>{[4, 9, 2, 5, 0, 6, 3, 10, 7, 1, 8, 11].map(i => <div className="tela" key={i}><MiniSite x={SITES[i]} /></div>)}</div></div></div></section>
    </main>
    <Rodape />
    <Aviso />
  </>
}
