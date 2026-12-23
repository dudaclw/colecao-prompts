// Usado pela loja, pelo arquivo do comprador (prompts/pacote.mjs) e pelos testes. Sem dependências.
// No prompt, um trecho trocável é {{chave|valor padrão}}. Cores: {{cor:Nome do campo|#rrggbb}}.
const MARCA = /\{\{([^|{}\n]+)\|([^{}\n]*)\}\}/g
export const limpar = v => String(v ?? '').replace(/[{}|`]/g, '').replace(/\s+/g, ' ').trim()
// Devolve o número só com dígitos e código do país, '' se vazio, ou null se não for um telefone.
export function telefone(v) {
  const t = String(v ?? '').trim(); if (!t) return ''
  if (/[^\d\s()+.-]/.test(t)) return null
  const n = t.replace(/\D/g, '').replace(/^0+/, '')
  if (!t.startsWith('+') && (n.length === 10 || n.length === 11)) return '55' + n
  return n.length >= 11 && n.length <= 15 ? n : null
}
export const campos = texto => [...new Map([...texto.matchAll(MARCA)].map(m => [m[1], m[2]]))]
// Devolve pedaços [texto, mudou]. Campo vazio ou inválido usa o valor padrão.
export function preencher(texto, valores = {}) {
  const out = [], valor = (k, padrao) => (k === 'whatsapp' ? telefone(valores[k]) : k.startsWith('cor:') ? (/^#[0-9a-f]{6}$/i.test(valores[k]) ? valores[k] : '') : limpar(valores[k])) || padrao
  const outra = campos(texto).some(([k, p]) => ['nome', 'faz', 'onde', 'quando'].includes(k) && valor(k, p) !== p)
  // O resto do pedido foi escrito para a marca de exemplo: sem isto, o site mistura as duas.
  const aviso = '- Importante: os textos, produtos, preços, lugares e datas do resto deste pedido são de uma marca de exemplo. Adapte todos à marca descrita aqui, mantendo a estrutura, o tom e o tamanho, e não cite a marca de exemplo. Onde faltar uma informação real, escreva um texto provisório entre colchetes, sem inventar dados\n'
  const partes = texto.split(/(?<=\n)(?=\n# Cores e letras)/)
  partes.forEach((p, i) => {
    let fim = 0
    if (i === 1 && outra) out.push([aviso, true])
    for (const m of p.matchAll(MARCA)) { const v = valor(m[1], m[2]); out.push([p.slice(fim, m.index), false], [v, v !== m[2]]); fim = m.index + m[0].length }
    out.push([p.slice(fim), false])
  })
  return out.filter(x => x[0])
}
export const emTexto = (texto, valores) => preencher(texto, valores).map(x => x[0]).join('')

const NOMES = { nome: 'Nome da marca', faz: 'O que faz', quando: 'Quando', onde: 'Onde fica', whatsapp: 'WhatsApp, com DDD' }
const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e }
export function montar(form, saida, texto) {
  const lista = campos(texto), cores = lista.filter(([k]) => k.startsWith('cor:')), entradas = {}
  const pintar = () => {
    const v = Object.fromEntries(Object.entries(entradas).map(([k, e]) => [k, e.value]))
    saida.replaceChildren(...preencher(texto, v).map(([t, mudou]) => mudou ? el('mark', { textContent: t }) : t))
  }
  const campo = ([k, padrao]) => {
    const cor = k.startsWith('cor:'), id = 'meu-' + k.replace(/\W/g, '-'), zap = k === 'whatsapp'
    const e = entradas[k] = el('input', { id, name: k, type: cor ? 'color' : zap ? 'tel' : 'text', autocomplete: k === 'nome' ? 'organization' : zap ? 'tel' : 'off' })
    if (cor) e.defaultValue = padrao; else { e.placeholder = zap ? '(31) 90000-0000' : padrao; e.maxLength = 160 }
    const caixa = el('div', { className: cor ? 'cor' : 'campo' }, el('label', { htmlFor: id, textContent: cor ? k.slice(4) : NOMES[k] ?? k }), e)
    if (zap) {
      const erro = el('p', { id: id + '-erro', className: 'erro', textContent: 'Erro: escreva um telefone com DDD, como (31) 90000-0000.' }), voz = el('p', { className: 'so-leitor' })
      voz.setAttribute('aria-live', 'polite'); e.setAttribute('aria-invalid', 'false'); caixa.append(erro, voz)
      const ver = falar => {
        e.setCustomValidity(telefone(e.value) === null ? 'Escreva um telefone com DDD.' : '')
        const ruim = e.matches(':user-invalid'); e.setAttribute('aria-invalid', ruim)
        if (ruim) e.setAttribute('aria-describedby', erro.id); else { e.removeAttribute('aria-describedby'); voz.textContent = '' }
        if (ruim && falar) setTimeout(() => { voz.textContent = e.matches(':user-invalid') ? erro.textContent : '' }, 500)
      }
      e.oninput = () => ver(false); e.onblur = () => ver(true); e.oninvalid = () => ver(false); form.onreset = () => setTimeout(() => { ver(false); pintar() })
    }
    return caixa
  }
  form.replaceChildren(el('div', { className: 'linhas' }, ...lista.filter(x => !cores.includes(x)).map(campo)),
    el('fieldset', {}, el('legend', { textContent: 'Cores da página' }), ...cores.map(campo)))
  form.oninput = pintar; form.onsubmit = e => e.preventDefault(); pintar()
}
