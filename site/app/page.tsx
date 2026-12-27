import Aviso from '@/components/Aviso'
import Comparador from '@/components/Comparador'
import Fluido from '@/components/Fluido'
import MiniSite from '@/components/MiniSite'
import { Cartao, CartaoPeca, Grande } from '@/components/Cartoes'
import { Brilho, Comprar, Nav, Rodape, Seta } from '@/components/Comum'
import { PECAS } from '@/components/Pecas'
import { ABERTURAS, PRECO, SITES, TEXTURAS } from '@/components/dados'
import { pedido } from '@/components/pedido'

const ORDEM = [...SITES].sort((a, b) => +!!b.pronto - +!!a.pronto)
const Topo = ({ t, link, href }: { t: string; link: string; href: string }) => <div className="topo"><div><span className="selo"><Brilho />Feito para o Claude Code</span><h2>{t}</h2></div><a href={href}>{link}<Seta /></a></div>

export default function Pagina() {
  return <>
    <a className="faixa" href="/planos/"><span><b>LANÇAMENTO</b> · Coleção completa por {PRECO.colecao}<span className="so">, em pagamento único</span></span><Seta /></a>
    <Nav />
    <main id="topo">
      <header className="heroi"><Fluido pal={['#03110f', '#0c4a45', '#6fb3a0', '#f0ead2']} s={2.6} /><div>
        <span className="selo">Feito para o Claude Code</span><h1>Seu site com cara de estúdio.</h1>
        <p>Prompts de sites, componentes e texturas para a sua IA.<br /><b>Você cola, ela constrói.</b></p>
        <a className="metal" href="/loja/">Ver a loja<span><Seta /></span></a></div></header>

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
