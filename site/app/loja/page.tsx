import type { Metadata } from 'next'
import Loja, { type Peca } from '@/components/Loja'
import { Cartao, CartaoBloco, CartaoPeca } from '@/components/Cartoes'
import { Nav, Rodape } from '@/components/Comum'
import { PECAS } from '@/components/Pecas'
import { ABERTURAS, SITES, TEXTURAS } from '@/components/dados'

export const metadata: Metadata = { title: 'Loja de prompts', description: 'Todos os prompts de sites, componentes, aberturas e texturas, com filtro por tipo e por acesso.' }
const itens: Peca[] = [
  ...SITES.map(x => ({ id: `s-${x.nome}`, tipo: 'sites', acesso: !x.pronto ? 'breve' : x.gratis ? 'gratis' : 'colecao', busca: `${x.nome} ${x.tipo} landing page site`, el: <Cartao x={x} /> })),
  ...PECAS.map(p => ({ id: `c-${p.nome}`, tipo: 'componentes', acesso: 'breve', busca: `${p.nome} ${p.tipo} componente`, el: <CartaoPeca p={p} /> })),
  ...ABERTURAS.map(x => ({ id: `a-${x.nome}`, tipo: 'aberturas', acesso: 'breve', busca: `${x.nome} ${x.tags} abertura`, el: <CartaoBloco x={x} tipo="Abertura" /> })),
  ...TEXTURAS.map(x => ({ id: `t-${x.nome}`, tipo: 'texturas', acesso: 'breve', busca: `${x.nome} ${x.tags} textura`, el: <CartaoBloco x={x} tipo="Textura" /> })),
].sort((a, b) => +(a.acesso === 'breve') - +(b.acesso === 'breve'))

export default function Pagina() {
  return <><Nav aqui="loja" /><main className="loja" id="topo"><h1>Loja de prompts</h1><p>Abra um item para ver o site funcionando antes de escolher.</p><Loja itens={itens} /></main><Rodape /></>
}
