import Aviso from '@/components/Aviso'
import Cena from '@/components/Cena'
import MiniSite from '@/components/MiniSite'
import { PECAS } from '@/components/Pecas'
import { ABERTURAS, MARCA, SITES, TEXTURAS, type Bloco, type Site } from '@/components/dados'

const Seta = ({ d = 'M3 8h10M9 4l4 4-4 4' }) => <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
const Brilho = () => <svg className="brilho" viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden><path d="M8 0c.7 5 3 7.300 8 8-5 .7-7.300 3-8 8-.7-5-3-7.300-8-8 5-.7 7.300-3 8-8Z" /></svg>
const Marca = () => <a className="marca" href="#topo"><span className="simbolo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><defs><linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".42" stopColor="#8b8fa3" /><stop offset=".55" stopColor="#2c2f3a" /><stop offset=".7" stopColor="#cbc3f8" /><stop offset="1" stopColor="#fff" /></linearGradient></defs><path fill="url(#mt)" d="M3 21 10.200 3h3.600L21 21h-4.300L12 8.400 9.900 14h3.500l1.300 3.400H8.600L7.300 21Z" /></svg></span><span className="palavra"><b>{MARCA.forte}</b>{MARCA.leve}</span></a>

const falta = (n: string) => `O prompt de ${n} ainda não está pronto.`
const Meta = ({ nome, tipo, gratis }: { nome: string; tipo: string; gratis?: boolean }) => <div className="meta"><div><h3>{nome}</h3><p>{tipo}</p></div><div className="acoes">{gratis ? <span className="gratis">Grátis</span> : <svg viewBox="0 0 16 16" width="13" height="13" role="img" aria-label="Incluído na coleção"><path fill="#e7a0be" d="M1.500 4.500 5 7l3-4.500L11 7l3.500-2.500L13.300 13H2.700Z" /></svg>}<button aria-label={`Copiar o prompt de ${nome}`} data-aviso={falta(nome)}><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.400" aria-hidden><rect x="5.500" y="5.500" width="8" height="8" rx="2" /><path d="M10.500 5.500v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" /></svg></button></div></div>
const Cartao = ({ x }: { x: Site }) => <article className="cartao"><div className="tela"><MiniSite x={x} /></div><Meta nome={x.nome} tipo={`Landing page · ${x.tipo}`} gratis={x.gratis} /></article>
const Topo = ({ t, link, href }: { t: string; link: string; href: string }) => <div className="topo"><div><span className="selo"><Brilho />Feito para o Claude Code</span><h2>{t}</h2></div><a href={href}>{link}<Seta /></a></div>
const Grande = ({ x }: { x: Bloco }) => <article className="bloco"><Cena cena={x.cena} pal={x.pal} s={x.s} />{x.gratis && <span className="gratis">Grátis</span>}<button className="abrir" aria-label={`Abrir ${x.nome}`} data-aviso={falta(x.nome)}><Seta d="M4.500 11.500l7-7M6 4.500h5.500V10" /></button><div><h3>{x.nome}</h3><p>{x.tags}</p></div></article>

export default function Pagina() {
  return <>
    <a className="faixa" href="#planos"><span><b>LANÇAMENTO</b> · Coleção completa por R$ 97<span className="so">, em pagamento único</span></span><Seta /></a>
    <nav aria-label="Principal"><Marca /><div className="pilulas"><a href="#sites">Sites</a><a href="#componentes">Componentes</a><a href="#aberturas">Aberturas</a><a href="#texturas">Texturas</a><a href="#planos">Preço</a></div><a className="entrar" href="#planos"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.500" aria-hidden><circle cx="8" cy="5" r="2.800" /><path d="M2.800 14c.4-3 2.400-4.500 5.200-4.500s4.800 1.500 5.200 4.500" /></svg>Entrar</a></nav>
    <main id="topo">
      <header className="heroi"><Cena cena="liquido" pal={['#0f0c26', '#3a1f4c', '#c0707c', '#eec5b8']} s={2.6} /><div>
        <span className="selo">Feito para o Claude Code</span><h1>Seu site com cara de estúdio.</h1>
        <p>Prompts de sites, componentes e texturas para a sua IA.<br /><b>Você cola, ela constrói.</b></p>
        <a className="metal" href="#sites">Ver a coleção<span><Seta /></span></a></div></header>

      <section id="sites"><Topo t="Sites e landing pages" link="Ver o preço" href="#planos" /><div className="grade">{SITES.slice(0, 8).map(x => <Cartao key={x.nome} x={x} />)}</div>
        <div className="espia"><div className="grade">{SITES.slice(8).map(x => <Cartao key={x.nome} x={x} />)}</div></div></section>
      <section id="componentes"><Topo t="Componentes" link="Ver o preço" href="#planos" /><div className="grade">{PECAS.map(p => <article className="cartao" key={p.nome}><div className="tela alta" aria-hidden>{p.el}</div><Meta nome={p.nome} tipo={`Componente · ${p.tipo}`} /></article>)}</div></section>
      <section id="aberturas"><Topo t="Aberturas" link="Ver o preço" href="#planos" /><div className="dupla">{ABERTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>
      <section id="texturas"><Topo t="Texturas" link="Ver o preço" href="#planos" /><div className="mosaico">{TEXTURAS.map(x => <Grande key={x.nome} x={x} />)}</div></section>

      <section id="planos"><div className="painel"><div className="convite"><span className="selo anil"><Brilho />Pagamento único</span><h2>Seu próximo site começa com um prompt.</h2><p>A coleção inteira por R$ 97. Você paga uma vez e usa nos seus projetos e nos dos seus clientes.</p><div><button className="solido" data-aviso="A loja ainda não está aberta.">Quero a coleção<span><Seta /></span></button><a href="#sites">Explorar os sites</a></div></div>
        <div className="parede" aria-hidden><div>{[4, 9, 2, 5, 0, 6, 3, 10, 7, 1, 8, 11].map(i => <div className="tela" key={i}><MiniSite x={SITES[i]} /></div>)}</div></div></div></section>
    </main>
    <footer><div className="contato"><p>Fale com a gente</p><strong>Seu WhatsApp aqui</strong><p className="fraco">Prompts de sites, componentes e texturas prontos para colar no Claude Code.</p></div>
      <div className="colunas"><div><h3>Coleção</h3><a href="#sites">Sites</a><a href="#componentes">Componentes</a><a href="#aberturas">Aberturas</a><a href="#texturas">Texturas</a></div><div><h3>Comprar</h3><a href="#planos">Preço</a><a href="#planos">Entrar</a></div></div>
      <a className="mimo" href="#planos"><span><Cena cena="feixe" pal={['#0b0820', '#4a35c0', '#b9a8ff', '#ffffff']} s={.8} /></span><span><small>Coleção completa</small><b>Tudo num lugar só</b><em><Seta />Ver o preço</em></span></a>
      <div className="gigante" aria-hidden>{MARCA.forte}</div>
      <div className="fim"><span>© 2026 {MARCA.forte}{MARCA.leve}</span><a href="#topo">Voltar ao topo<Seta d="M8 13V3M4 7l4-4 4 4" /></a></div></footer>
    <Aviso />
  </>
}
