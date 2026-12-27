'use client'
import { useEffect, useState } from 'react'
import { filtrar } from './filtro.mjs'

export type Peca = { id: string; tipo: string; acesso: string; busca: string; el: React.ReactNode }
const TIPOS = [['', 'Tudo'], ['sites', 'Sites'], ['componentes', 'Componentes'], ['aberturas', 'Aberturas'], ['texturas', 'Texturas']]
const ACESSOS = [['', 'Todos'], ['gratis', 'Grátis'], ['colecao', 'Na coleção'], ['breve', 'Em breve']]
const VAZIO = { tipo: '', acesso: '', q: '' }

export default function Loja({ itens }: { itens: Peca[] }) {
  const [f, setF] = useState(VAZIO)
  // O filtro fica no endereço, para a pessoa poder compartilhar.
  useEffect(() => { const p = new URLSearchParams(location.search); const v = (k: string, l: string[][]) => l.some(x => x[0] === p.get(k)) ? p.get(k)! : ''; setF({ tipo: v('tipo', TIPOS), acesso: v('acesso', ACESSOS), q: p.get('q') ?? '' }) }, [])
  // No celular a fileira rola de lado: traz o filtro ativo para a vista.
  useEffect(() => { document.querySelectorAll<HTMLElement>('.filtros [aria-pressed=true]').forEach(b => { b.parentElement!.scrollLeft += b.getBoundingClientRect().left - b.parentElement!.getBoundingClientRect().left - 40 }) }, [f.tipo, f.acesso])
  const muda = (novo: Partial<typeof VAZIO>) => { const n = { ...f, ...novo }; setF(n); const p = new URLSearchParams(Object.entries(n).filter(e => e[1])); history.replaceState(null, '', p.size ? `?${p}` : location.pathname) }
  const mostra = filtrar(itens, f), n = mostra.filter(Boolean).length
  const grupo = (nome: string, k: 'tipo' | 'acesso', l: string[][]) => <div className="pilulas" role="group" aria-label={nome}>{l.map(([v, t]) => <button key={v} aria-pressed={f[k] === v} onClick={() => muda({ [k]: v })}>{t}</button>)}</div>
  return <>
    <div className="filtros">{grupo('Tipo de item', 'tipo', TIPOS)}{grupo('Acesso', 'acesso', ACESSOS)}
      <label className="busca"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="7" cy="7" r="4.5" /><path d="m10.500 10.500 3.500 3.500" /></svg><input id="busca" type="search" placeholder="Nome ou tipo de negócio" aria-label="Buscar por nome ou tipo de negócio" value={f.q} onChange={e => muda({ q: e.target.value })} /></label></div>
    <p className="conta" role="status">{n === 1 ? '1 item' : `${n} itens`}</p>
    <div className="grade">{itens.map((i, k) => <div key={i.id} hidden={!mostra[k]}>{i.el}</div>)}</div>
    {!n && <div className="nada"><p>Nenhum item combina com essa busca.</p><button className="contorno" onClick={() => muda(VAZIO)}>Ver todos os itens</button></div>}
  </>
}
