// Uso: node --test testes/filtro.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { filtrar } from '../site/components/filtro.mjs'
const I = [{ tipo: 'sites', acesso: 'gratis', busca: 'Totalidade festival de música' }, { tipo: 'sites', acesso: 'colecao', busca: 'Véu moda autoral' }, { tipo: 'texturas', acesso: 'breve', busca: 'Coroa Luz' }]
const n = f => filtrar(I, f).map(Number).join('')
test('filtros da loja', () => {
  assert.equal(n({}), '111'); assert.equal(n({ tipo: 'sites' }), '110'); assert.equal(n({ tipo: 'sites', acesso: 'colecao' }), '010')
  assert.equal(n({ q: ' VEU ' }), '010'); assert.equal(n({ q: 'musica festival' }), '100'); assert.equal(n({ q: 'xyz' }), '000')
})
