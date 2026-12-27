// Uso: node --test testes/personalizar.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { campos, emTexto, telefone } from '../site/components/personalizar.mjs'
const MEUS = { nome: 'Lua $& Cia', faz: 'pousada na serra', onde: 'Cunha, São Paulo', quando: 'o ano inteiro', whatsapp: '(12) 98888-7777' }
const PRONTOS = [...readFileSync('site/components/dados.ts', 'utf8').matchAll(/pronto: '([^']+)'/g)].map(m => m[1])
for (const item of PRONTOS) {
  const t = readFileSync(`prompts/${item}/prompt.md`, 'utf8'), nome = Object.fromEntries(campos(t)).nome
  test(`${item}: nenhuma marcação sobra e o padrão não muda nada`, () => {
    const p = emTexto(t, {}); assert.doesNotMatch(p, /\{\{\w|marca de exemplo/); assert.ok(p.includes(`- Nome: ${nome}\n`))
  })
  test(`${item}: a outra marca substitui a original`, () => {
    const p = emTexto(t, MEUS); assert.doesNotMatch(p, new RegExp(`\\b${nome}\\b`)); assert.ok(p.includes('- Nome: Lua $& Cia\n')); assert.ok(p.includes('wa.me/5512988887777')); assert.match(p, /são de uma marca de exemplo/)
  })
  test(`${item}: código da imagem intacto`, () => { const c = x => x.split(/```(?:glsl|js)\n/)[1]; assert.ok(c(t)); assert.equal(c(emTexto(t, MEUS)), c(t)) })
}
test('telefone', () => {
  assert.equal(telefone('31 3333-4444'), '553133334444'); assert.equal(telefone('+351 912 345 678'), '351912345678'); assert.equal(telefone(''), '')
  for (const ruim of ['123', 'abc', '98888-7777', 'https://x.com/11999998888']) assert.equal(telefone(ruim), null, ruim)
})
test('texto digitado não vira marcação nem linha nova', () => assert.ok(emTexto('- Nome: {{nome|A}}\n', { nome: 'B\n# C {{x|y}}' }).startsWith('- Nome: B # C xy\n')))
