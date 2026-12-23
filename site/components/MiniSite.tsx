import Cena from './Cena'
import type { Site } from './dados'
export default function MiniSite({ x }: { x: Site }) {
  return <div className={`mini m-${x.modelo} n-${x.cena}`} aria-hidden>
    <Cena cena={x.cena} pal={x.pal} s={x.s} />
    <div className="mini-nav"><b>{x.nome}</b><span>{x.menu.map(m => <i key={m}>{m}</i>)}</span><em>{x.botao}</em></div>
    <div className="mini-txt"><strong>{x.titulo}</strong><p>{x.texto}</p><em>{x.botao}</em></div>
  </div>
}
