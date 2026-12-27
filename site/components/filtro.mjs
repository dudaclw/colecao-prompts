const limpo = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
/** @param {{tipo: string, acesso: string, busca: string}[]} itens @param {{tipo?: string, acesso?: string, q?: string}} f @returns {boolean[]} */
export const filtrar = (itens, { tipo = '', acesso = '', q = '' }) => itens.map(i =>
  (!tipo || i.tipo === tipo) && (!acesso || i.acesso === acesso) && limpo(q).split(/\s+/).every(p => limpo(i.busca).includes(p)))
