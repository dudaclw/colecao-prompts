// Cria o arquivo que o comprador recebe: abre sem internet e já coloca os dados da marca dele.
// Uso: node prompts/pacote.mjs <item>   ->   pacotes/<item>.html
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const ler = c => readFileSync(new URL(c, import.meta.url), 'utf8'), item = process.argv[2]
const texto = ler(`${item}/prompt.md`), css = ler('../site/components/personalizar.css'), js = ler('../site/components/personalizar.mjs').replace(/^export /gm, '')
const nome = texto.match(/\{\{nome\|([^}]+)\}\}/)[1]
const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}, prompt</title>
<style>:root{color-scheme:dark;--s1:#0b0c10;--t1:#eef0f6;--t2:#a4a9b8;--t3:#7f8495;--l3:#cfe6de38;--rosa:#e6c792}*{box-sizing:border-box;margin:0}body{background:#06070a;color:var(--t1);font:400 17px/1.55 system-ui,sans-serif;padding:clamp(24px,5vw,72px);max-width:1240px;margin:auto}h1{font-weight:300;font-size:clamp(44px,6vw,84px);letter-spacing:-.045em;line-height:1}h2{font-weight:400;letter-spacing:-.03em;line-height:1.15}:focus-visible{outline:2px solid #f0ead2;outline-offset:3px}.copiar{min-height:56px;padding:0 30px;border:0;border-radius:99px;background:#eef0f6;color:#0b0c10;font:inherit;font-weight:500;cursor:pointer}pre{margin-top:48px;padding:28px;border-radius:20px;background:var(--s1);color:var(--t2);font:13.5px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}${css}</style>
<h1>${nome}</h1><main><div class="meus"><div><h2>Coloque a sua marca</h2><p>Preencha o que quiser. O que ficar em branco continua como no exemplo, e o que mudar aparece marcado no texto.</p><p>Depois, abra o Claude Code numa pasta vazia, cole o prompt e espere o arquivo ficar pronto. Complete os trechos que vierem entre colchetes, como preços e horários, antes de publicar.</p></div><form id="meus-dados" novalidate></form><div class="levar"><button class="copiar">Copiar o prompt</button><button type="reset" form="meus-dados">Voltar ao exemplo</button><p role="status"></p></div></div><pre id="prompt" tabindex="0"></pre></main>
<script type="module">${js}
const f = document.querySelector('form'), s = document.querySelector('#prompt'), r = document.querySelector('[role=status]')
montar(f, s, ${JSON.stringify(texto).replace(/</g, '\\u003c')})
document.querySelector('.copiar').onclick = async () => {
  if (!f.checkValidity()) { f.querySelector('input:invalid').focus(); r.textContent = 'Confira o WhatsApp antes de copiar.'; return }
  try { await navigator.clipboard.writeText(s.textContent); r.textContent = 'Prompt copiado. Agora é só colar no Claude Code.' }
  catch { getSelection().selectAllChildren(s); r.textContent = 'Não consegui copiar sozinho, mas o texto já está selecionado: use Cmd+C ou Ctrl+C.' }
}
</script></html>`
mkdirSync(new URL('../pacotes/', import.meta.url), { recursive: true }); writeFileSync(new URL(`../pacotes/${item}.html`, import.meta.url), html)
console.log(`pacotes/${item}.html`)
