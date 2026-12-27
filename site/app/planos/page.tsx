import type { Metadata } from 'next'
import Aviso from '@/components/Aviso'
import Comparador from '@/components/Comparador'
import { Comprar, Nav, Rodape, Seta } from '@/components/Comum'
import { PRECO, SITES } from '@/components/dados'
import { pedido } from '@/components/pedido'

export const metadata: Metadata = { title: 'Planos e preços', description: 'Comece grátis, leve um prompt ou a coleção completa. Tudo com pagamento único, sem mensalidade.' }
const prontos = SITES.filter(s => s.pronto), pagos = prontos.filter(s => !s.gratis), gratis = prontos.filter(s => s.gratis)
const lista = (l: typeof SITES) => l.map(s => s.nome).join(', ').replace(/, ([^,]+)$/, ' e $1')
const Certo = () => <Seta d="M3 8.500l3.200 3.200L13 5" />

const PLANOS = [
  { id: 'gratis', nome: 'Grátis', para: 'Para testar o método antes de pagar.', preco: 'R$ 0', nota: 'Sem cadastro.', capas: gratis.slice(0, 1),
    itens: [`O prompt completo do ${lista(gratis)}`, 'Formulário com os dados da sua marca', 'Uso em projetos seus e de clientes'],
    acao: <a className="contorno" href={`/${gratis[0].pronto}/`}>Copiar o prompt grátis</a> },
  { id: 'avulso', nome: 'Um prompt', para: 'Para quem precisa de um site agora.', preco: PRECO.avulso, nota: 'Pagamento único, por item.', capas: pagos.slice(0, 1),
    itens: ['Um site da coleção, à sua escolha', 'Arquivo com formulário, que abre sem internet', 'Uso em projetos seus e de clientes'],
    acao: <a className="contorno" href="/loja/?acesso=colecao">Escolher na loja</a> },
  { id: 'colecao', nome: 'Coleção completa', para: 'Para quem faz sites com frequência.', preco: PRECO.colecao, nota: 'Pagamento único, sem mensalidade.', selo: 'Mais completo', capas: prontos.slice(0, 3),
    itens: [`Os sites prontos: ${lista(prontos)}`, 'Os itens marcados como “em breve”, conforme ficarem prontos', 'Arquivos com formulário, que abrem sem internet', 'Uso em projetos seus e de clientes'],
    acao: <Comprar /> },
]
const PERGUNTAS = [
  ['O que eu recebo?', 'Um arquivo para cada prompt. Você abre no navegador, preenche nome, cidade, WhatsApp e cores, e copia o texto já com os seus dados. O site é criado pela sua ferramenta de IA, a partir desse texto.'],
  ['Preciso assinar alguma ferramenta de IA?', 'Sim. O prompt é um pedido escrito, e quem constrói o site é a IA. Nós testamos no Claude Code, que é contratado à parte, direto com a Anthropic.'],
  ['Funciona em outra ferramenta?', 'O prompt é um texto comum e pode ser colado em outras ferramentas que criam arquivos. Como só testamos no Claude Code, não garantimos o mesmo resultado nas demais.'],
  ['Preciso saber programar?', 'Não para criar o site: você cola o texto e abre o arquivo que a IA entrega. Para colocar no ar, você vai precisar de uma hospedagem, e a própria IA pode orientar esse passo.'],
  ['O site vai sair igual ao da loja?', 'Muito parecido, mas não idêntico. A IA cria um site novo a cada vez, então detalhes mudam. Os exemplos da loja foram feitos com os próprios prompts, sem retoque à mão. A exceção é o Remonta, feito antes do prompt.'],
  ['Posso usar em site de cliente?', 'Pode, em quantos projetos quiser. Só não é permitido revender ou distribuir o prompt.'],
  ['O que significa “em breve”?', 'São itens que você já vê na loja, mas cujo prompt ainda não está pronto. Quem tem a coleção recebe cada um quando ficar pronto, sem pagar de novo.'],
  ['E se eu me arrepender?', 'Você tem sete dias depois da compra para desistir e receber o dinheiro de volta.'],
]

export default function Pagina() {
  return <><Nav aqui="planos" /><main id="topo" className="planos">
    <header><h1>Um bom site começa <span>num bom pedido.</span></h1><p>Você cola o prompt, a IA constrói. Comece grátis e pague uma vez só se quiser mais.</p>
      <div><a className="metal" href="#precos">Ver os planos<span><Seta d="M8 3v10M4 9l4 4 4-4" /></span></a><a className="contorno" href="/loja/">Explorar a loja</a></div></header>
    <Comparador comum={pedido('festival-comum')} nosso={pedido('totalidade')} />
    <section aria-labelledby="t-passos"><h2 id="t-passos">Do prompt ao seu site, <span>em três passos.</span></h2>
      <ol className="passos">
        <li><div className="cenario"><img src="/demos/vao.jpg" alt="" width="890" height="556" loading="lazy" /></div><h3>Escolha pelo site pronto</h3><p>Abra o exemplo na loja, role a página e teste no tamanho de celular.</p></li>
        <li><div className="cenario ficha-mini" aria-hidden><p><small>Nome da marca</small><b>Ateliê Lume</b></p><p><small>Cidade</small><b>Paraty, Rio de Janeiro</b></p><p><small>Destaque</small><b><i />#b9805f</b></p></div><h3>Coloque os seus dados</h3><p>Preencha o formulário. O prompt muda na hora, com a sua marca no lugar da nossa.</p></li>
        <li><div className="cenario terminal" aria-hidden><p><b>›</b> Crie um site de uma página para…</p><p className="fraco">Criando index.html</p><p className="fraco">Conferindo no celular e no computador</p><p>Pronto. Abra o index.html no navegador.</p></div><h3>Cole no Claude Code</h3><p>Use uma pasta vazia e espere o arquivo ficar pronto. O site é seu.</p></li>
      </ol></section>
    <section id="precos" aria-labelledby="t-precos"><h2 id="t-precos">Pague uma vez, <span>use sempre.</span></h2>
      <div className="cartazes">{PLANOS.map(p => <article key={p.id} className={`cartaz k-${p.id}`} aria-labelledby={`p-${p.id}`}>
        <div className={`capas n${p.capas.length}`} aria-hidden>{p.capas.map(s => <img key={s.nome} src={`/demos/${s.pronto}.jpg`} alt="" width="890" height="556" loading="lazy" />)}</div>
        <div className="quem"><h3 id={`p-${p.id}`}>{p.nome}</h3>{p.selo && <span>{p.selo}</span>}<p>{p.para}</p></div>
        <div className="valor"><strong>{p.preco}</strong><p>{p.nota}</p></div>
        <ul>{p.itens.map(i => <li key={i}><Certo />{i}</li>)}</ul>
        <div className="acao">{p.acao}</div></article>)}</div></section>
    <section className="perguntas" id="perguntas" aria-labelledby="t-perguntas"><h2 id="t-perguntas">Perguntas</h2>{PERGUNTAS.map(([q, r]) => <details key={q}><summary><Seta d="M6 4l4 4-4 4" />{q}</summary><p>{r}</p></details>)}</section>
  </main><Rodape /><Aviso /></>
}
