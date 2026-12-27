import Cena from './Cena'
import { COMPRA, MARCA } from './dados'

export const Seta = ({ d = 'M3 8h10M9 4l4 4-4 4' }) => <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
export const Brilho = () => <svg className="brilho" viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden><path d="M8 0c.7 5 3 7.300 8 8-5 .7-7.300 3-8 8-.7-5-3-7.300-8-8 5-.7 7.300-3 8-8Z" /></svg>
export const Marca = () => <a className="marca" href="/"><span className="simbolo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><defs><linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset=".42" stopColor="#8b8fa3" /><stop offset=".55" stopColor="#2c2f3a" /><stop offset=".7" stopColor="#a9dccd" /><stop offset="1" stopColor="#fff" /></linearGradient></defs><path fill="url(#mt)" d="M3 21 10.200 3h3.600L21 21h-4.300L12 8.400 9.900 14h3.500l1.300 3.400H8.600L7.300 21Z" /></svg></span><span className="palavra"><b>{MARCA.forte}</b>{MARCA.leve}</span></a>
export const Comprar = ({ item = 'colecao', simples, children = <>Quero a coleção<span><Seta /></span></> }: { item?: string; simples?: boolean; children?: React.ReactNode }) => {
  const c = simples ? 'contorno' : 'solido'
  return COMPRA[item] ? <a className={c} href={COMPRA[item]}>{children}</a> : <button className={c} data-aviso="A loja ainda não está aberta para compras.">{children}</button>
}
export const Nav = ({ aqui }: { aqui?: 'loja' | 'planos' }) => <nav aria-label="Principal"><Marca /><div className="pilulas"><a href="/loja/" aria-current={aqui === 'loja' ? 'page' : undefined}>Loja</a><a className="so-largo" href="/#comparar">Comparar</a><a href="/planos/" aria-current={aqui === 'planos' ? 'page' : undefined}>Planos</a><a className="so-largo" href="/planos/#perguntas">Perguntas</a></div><a className="entrar" href="/totalidade/">Testar grátis<Seta /></a></nav>
export const Rodape = () => <footer><div className="contato"><p>Fale com a gente</p><strong>Seu WhatsApp aqui</strong><p className="fraco">Prompts de sites, componentes e texturas prontos para colar no Claude Code.</p></div>
      <div className="colunas"><div><h3>Coleção</h3><a href="/loja/?tipo=sites">Sites</a><a href="/loja/?tipo=componentes">Componentes</a><a href="/loja/?tipo=aberturas">Aberturas</a><a href="/loja/?tipo=texturas">Texturas</a></div><div><h3>Comprar</h3><a href="/planos/">Planos</a><a href="/planos/#perguntas">Perguntas</a></div></div>
      <a className="mimo" href="/planos/"><span><Cena cena="feixe" pal={['#03110f', '#0f6a60', '#8fd6c2', '#fffaf0']} s={.8} /></span><span><small>Coleção completa</small><b>Tudo num lugar só</b><em><Seta />Ver o preço</em></span></a>
      <div className="gigante" aria-hidden>{MARCA.forte}</div>
      <div className="fim"><span>© 2026 {MARCA.forte}{MARCA.leve}</span><a href="#topo">Voltar ao topo<Seta d="M8 13V3M4 7l4-4 4 4" /></a></div></footer>
