import Cena from './Cena'
import Filme from './Filme'
import MiniSite from './MiniSite'
import type { Bloco, Site } from './dados'

const Coroa = () => <svg viewBox="0 0 16 16" width="13" height="13" role="img" aria-label="Incluído na coleção"><path fill="#e6c792" d="M1.500 4.500 5 7l3-4.500L11 7l3.500-2.500L13.300 13H2.700Z" /></svg>
const Breve = () => <span className="gratis">Em breve</span>
const Meta = ({ nome, tipo, x }: { nome: string; tipo: string; x?: Site }) => <div className="meta"><div><h3>{nome}</h3><p>{tipo}</p></div><div className="acoes">{!x?.pronto ? <Breve /> : x.gratis ? <span className="gratis livre">Grátis</span> : <Coroa />}</div></div>

export const Cartao = ({ x }: { x: Site }) => x.pronto
  ? <a className="cartao" href={`/${x.pronto}/`}><div className="tela"><img src={`/demos/${x.pronto}.jpg`} alt="" width="890" height="556" loading="lazy" /><Filme id={x.pronto} /></div><Meta nome={x.nome} tipo={`Landing page · ${x.tipo}`} x={x} /></a>
  : <article className="cartao"><div className="tela"><MiniSite x={x} /></div><Meta nome={x.nome} tipo={`Landing page · ${x.tipo}`} /></article>
export const CartaoPeca = ({ p }: { p: { nome: string; tipo: string; el: React.ReactNode } }) => <article className="cartao"><div className="tela alta" aria-hidden>{p.el}</div><Meta nome={p.nome} tipo={`Componente · ${p.tipo}`} /></article>
export const CartaoBloco = ({ x, tipo }: { x: Bloco; tipo: string }) => <article className="cartao"><div className="tela"><Cena cena={x.cena} pal={x.pal} s={x.s} /></div><Meta nome={x.nome} tipo={`${tipo} · ${x.tags.split(' · ')[0]}`} /></article>
export const Grande = ({ x }: { x: Bloco }) => <article className="bloco"><Cena cena={x.cena} pal={x.pal} s={x.s} /><Breve /><div><h3>{x.nome}</h3><p>{x.tags}</p></div></article>
