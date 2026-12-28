import Aviso from '@/components/Aviso'
import Comparador from '@/components/Comparador'
import Galeria from '@/components/Galeria'
import MiniSite from '@/components/MiniSite'
import { Cartao, CartaoPeca, Grande } from '@/components/Cartoes'
import { Brilho, Comprar, Rodape, Seta } from '@/components/Comum'
import { PECAS } from '@/components/Pecas'
import { ABERTURAS, GALERIA, MARCA, PRECO, SITES, TEXTURAS } from '@/components/dados'
import { pedido } from '@/components/pedido'

const ORDEM = [...SITES].sort((a, b) => +!!b.pronto - +!!a.pronto)
const OBRAS = GALERIA.map(([id, para]) => { const x = SITES.find(s => s.pronto === id)!; return { id, para, nome: x.nome, tipo: x.tipo } })
const Topo = ({ t, link, href }: { t: string; link: string; href: string }) => <div className="topo"><div><span className="selo"><Brilho />Feito para o Claude Code</span><h2>{t}</h2></div><a href={href}>{link}<Seta /></a></div>

export default function Pagina() {
  return <>
    <nav className="nav-galeria" aria-label="Principal"><div><a href="/loja/">Loja</a><a className="so-largo" href="#comparar">Comparar</a></div><a className="marca" href="/"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden><path fill="currentColor" d="M3 21 10.200 3h3.600L21 21h-4.300L12 8.400 9.900 14h3.500l1.300 3.400H8.600L7.300 21Z" /></svg>{MARCA.forte}</a><div><a href="/planos/">Planos</a><a className="so-largo" href="/totalidade/">Teste grátis</a></div></nav>
    <main id="topo">
      <Galeria obras={OBRAS} />

      <section id="sites"><Topo t="Sites e landing pages" link="Ver na loja" href="/loja/?tipo=sites" /><div className="grade">{ORDEM.slice(0, 8).map(x => <Cartao key={x.nome} x={x} />)}</div>
        <div className="espia"><div className="grade">{ORDEM.slice(8).map(x => <Cartao key={x.nome} x={x} />)}</div></div></section>
      <Comparador comum={pedido('festival-comum')} nosso={pedido('totalidade')} />
      <section id="componentes"><Topo t="Componentes" link="Ver na loja" href="/loja/?tipo=componentes" /><div className="grade">{PECAS.map(p => <CartaoPeca key={p.nome} p={p} />)}</div></section>
      <section id="aberturas"><Topo t="Aberturas" link="Ver na loja" href="/loja/?tipo=aberturas" /><div className="dupla">{ABERTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>
      <section id="texturas"><Topo t="Texturas" link="Ver na loja" href="/loja/?tipo=texturas" /><div className="mosaico">{TEXTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>

      <section id="planos"><div className="painel"><div className="convite"><span className="selo anil"><Brilho />Pagamento único</span><h2>Seu próximo site começa com um prompt.</h2><p>A coleção inteira por {PRECO.colecao}. Você paga uma vez e usa nos seus projetos e nos dos seus clientes.</p><div><Comprar /><a href="/planos/">Comparar os planos</a></div></div>
        <div className="parede" aria-hidden><div>{[4, 9, 2, 5, 0, 6, 3, 10, 7, 1, 8, 11].map(i => <div className="tela" key={i}><MiniSite x={SITES[i]} /></div>)}</div></div></div></section>
    </main>
    <Rodape />
    <Aviso />
  </>
}
