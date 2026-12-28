export const ITENS = [
  ['redonda', 'Redonda', 'pizzaria', 'a sua pizzaria'],
  ['aceso', 'Aceso', 'imobiliária', 'a sua imobiliária'],
  ['elo', 'Elo', 'joalheria', 'a sua joalheria'],
  ['totalidade', 'Totalidade', 'festival de música', 'o seu festival'],
  ['vao', 'Vão', 'arquitetura', 'o seu escritório'],
  ['miolo', 'Miolo', 'padaria', 'a sua padaria'],
  ['cimo', 'Cimo', 'roupa de frio', 'a sua marca'],
  ['remonta', 'Remonta', 'produto em 3D', 'o seu produto'],
  ['veu', 'Véu', 'moda autoral', 'o seu ateliê'],
].map(([id, nome, tipo, para]) => ({ id, nome, tipo, para, capa: `/demos/${id}.jpg` }))
export const calmo = matchMedia('(prefers-reduced-motion: reduce)')

document.body.insertAdjacentHTML('beforeend', `<nav class="troca" aria-label="Trocar de modelo">${[['lente', '1. Lente'], ['galeria', '2. Galeria'], ['metal', '3. Metal']].map(([h, t]) => `<a href="${h}.html"${location.pathname.includes(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<dialog aria-label="Site aberto"><div class="topo-janela"><b></b><a>Ver o prompt</a><button>Fechar</button></div><iframe title="Site de exemplo"></iframe></dialog>`)
const janela = document.querySelector('dialog'), quadro = janela.querySelector('iframe')
export function abrir(id) {
  const x = ITENS.find(i => i.id === id)
  janela.querySelector('b').textContent = `${x.nome}, ${x.tipo}`; janela.querySelector('a').href = `/${id}/`
  quadro.src = `/demos/${id}.html`; janela.showModal(); document.documentElement.style.overflow = 'hidden'
}
janela.querySelector('button').onclick = () => janela.close()
janela.addEventListener('close', () => { quadro.src = 'about:blank'; document.documentElement.style.overflow = '' })
document.addEventListener('click', e => { const b = e.target.closest('[data-abrir]'); if (b) { e.preventDefault(); abrir(b.dataset.abrir) } })

// WebGL de uma tela só: devolve o contexto e um atalho para as variáveis do shader
export function gl(canvas, frag) {
  const g = canvas.getContext('webgl', { antialias: false, alpha: false }); if (!g) return null
  const p = g.createProgram()
  for (const [t, s] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [g.FRAGMENT_SHADER, 'precision highp float;' + frag]]) {
    const h = g.createShader(t); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h)
    if (!g.getShaderParameter(h, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(h))
  }
  g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW)
  const a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0)
  const m = {}, u = k => m[k] ??= g.getUniformLocation(p, k)
  const textura = (unidade, fonte) => {
    const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + unidade); g.bindTexture(g.TEXTURE_2D, t)
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, fonte)
    for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE)
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); return t
  }
  return { g, u, textura, pinta: () => g.drawArrays(g.TRIANGLES, 0, 3) }
}
export const foto = src => new Promise((ok, nao) => { const i = new Image; i.onload = () => ok(i); i.onerror = nao; i.src = src })
// roda só quando a área está na tela
export function laco(el, fn) {
  let raf = 0, antes = 0, v = false
  const q = t => { const dt = Math.min((t - antes) / 1000, .1); antes = t; fn(dt); if (!calmo.matches) raf = requestAnimationFrame(q) }
  const liga = () => { cancelAnimationFrame(raf); if (v && !document.hidden) { antes = performance.now(); raf = requestAnimationFrame(q) } }
  new IntersectionObserver(e => { v = e[0].isIntersecting; liga() }).observe(el)
  document.addEventListener('visibilitychange', liga); calmo.addEventListener('change', liga); return liga
}
