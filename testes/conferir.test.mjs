// HOSTS: endereços extras que o prompt permite, separados por vírgula
// Uso: TITULO="texto do h1" ALVO=caminho/index.html node --test testes/conferir.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(process.env.ALVO, 'utf8');

test('português e um único h1 exato', () => {
  assert.match(html, /<html[^>]+lang="pt-BR"/i);
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1.length, 1);
  assert.equal(h1[0][1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    process.env.TITULO ?? 'Uma peça feita à mão começa com um fio.');
});
test('até 200 KB', () => assert.ok(Buffer.byteLength(html) <= 200 * 1024));
test('só endereços permitidos', () => {
  const ok = ['fonts.googleapis.com', 'fonts.gstatic.com', 'wa.me', 'www.w3.org', ...(process.env.HOSTS ?? '').split(',')];
  const hosts = [...html.matchAll(/https?:\/\/([^\/"'\s)]+)/g)].map(m => m[1]);
  assert.deepEqual(hosts.filter(h => !ok.includes(h)), []);
});
test('WhatsApp certo', () => assert.ok(html.includes('https://wa.me/' + (process.env.ZAP ?? '5500000000000'))));
test('menos movimento, toque e celular', () => {
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /touch-action/);
  assert.match(html, /name="viewport"/);
});
test('sem marca real', () => assert.doesNotMatch(html, /mia's|fio de prosa/i));
