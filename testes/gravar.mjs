// Grava um site da coleção sendo usado e gera os vídeos da galeria e da grade.
// Uso: node testes/gravar.mjs elo redonda        (precisa do Google Chrome e do ffmpeg)
// Saída: site/public/demos/<item>.mp4 (960×600) e <item>-p.mp4 (480×300)
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const L = 1280, A = 800, FPS = 30, DUR = 9, EMENDA = 0.6;
// rola: [segundo, telas]; mao: [segundo, x, y ou seletor, ação]. Posições de 0 a 1.
const ROTEIRO = {
  remonta: { rola: [[1, 0], [8.6, 7]], mao: [[0, .3, .75], [2, .7, .4], [5, .55, .6], [9, .72, .45]] },
  redonda: { rola: [[0, 0]], mao: [[0, .5, .7], [.8, '#proximo', 'clica'], [2.6, '#proximo', 'clica'], [3.4, .5, .5], [4.6, '#proximo', 'clica'], [6.3, '#anterior', 'clica'], [7.2, .45, .45], [9, .55, .6]] },
  elo: { rola: [[3.2, 0], [8.8, 3.9]], mao: [[0, .5, .6], [.6, .62, .45, 'aperta'], [1.7, .85, .4], [2.8, .66, .5, 'solta'], [6, .75, .5], [9, .6, .6]] },
  aceso: { rola: [[2.6, 0], [8.8, 6.2]], mao: [[0, .4, .7], [.7, '#proxima', 'clica'], [1.7, '#proxima', 'clica'], [3, .6, .4], [9, .5, .55]] },
  totalidade: { rola: [[1, 0], [8.4, 1.6]], mao: [[0, .3, .7], [3, .6, .4], [6, .7, .5], [9, .4, .6]] },
  miolo: { rola: [[.8, 0], [8.7, 7.1]], mao: [[0, .35, .7], [4, .6, .5], [9, .7, .6]] },
  vao: { rola: [[0, 0]], mao: [[0, .3, .6], [.8, '#hora:0.03', 'aperta'], [7.2, '#hora:0.97'], [7.4, '#hora:0.97', 'solta'], [9, .5, .5]] },
  cimo: { rola: [[.8, 0], [8.7, 5.1]], mao: [[0, .4, .65], [4, .65, .45], [9, .5, .6]] },
  veu: { rola: [[0, 0]], mao: [[0, .5, .2], [1, .75, .35], [2.2, '[name=tecido-pano][value=veludo]', 'clica'], [3.2, .7, .3], [4.2, .45, .4], [5.2, '[name=tecido-pano][value=linho]', 'clica'], [6.2, .75, .3], [7, .5, .35], [8, '[name=tecido-pano][value=seda]', 'clica'], [9, .5, .2]] },
};
const RELOGIO = `(()=>{let agora=0,n=1;const base=Date.now(),q=new Map(),tm=new Map();
performance.now=()=>agora;Date.now=()=>base+agora;
window.requestAnimationFrame=f=>(q.set(++n,f),n);window.cancelAnimationFrame=i=>q.delete(i);
window.setTimeout=(f,d=0,...a)=>(tm.set(++n,{f,em:agora+d,a}),n);window.setInterval=(f,d=0,...a)=>(tm.set(++n,{f,em:agora+d,a,cada:Math.max(d,4)}),n);window.clearTimeout=window.clearInterval=i=>tm.delete(i);
window.__passo=dt=>{agora+=dt;for(const[i,t]of[...tm])if(tm.has(i)&&t.em<=agora){t.cada?t.em=agora+t.cada:tm.delete(i);try{typeof t.f==='function'&&t.f(...t.a)}catch(e){console.error(e)}}
const r=[...q];q.clear();for(const[,f]of r)try{f(agora)}catch(e){console.error(e)}
for(const a of document.getAnimations())if(a.timeline===document.timeline&&a.playState!=='finished'){if(a.playState==='running')a.pause();const t=(+a.currentTime||0)+dt,fim=a.effect?.getComputedTiming().endTime;t>=fim&&isFinite(fim)?a.finish():a.currentTime=t}}})()`;
const SETA = `(()=>{const s=document.createElement('style');s.textContent='html{scroll-behavior:auto!important;scrollbar-width:none}::-webkit-scrollbar{display:none}';document.head.append(s);const d=document.createElement('div');d.id='__seta';d.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:30px;height:30px;filter:drop-shadow(0 2px 4px #0007)';d.innerHTML='<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 2.500v17l4.600-4.300 2.900 6.600 3-1.300-2.900-6.500h6.300Z" fill="#111" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg>';document.documentElement.append(d)})()`;
const espera = ms => new Promise(r => setTimeout(r, ms)), curva = x => x * x * (3 - 2 * x);

async function grava(id, porta) {
  const r = ROTEIRO[id]; if (!r) throw Error(`sem roteiro para ${id}`);
  const pasta = mkdtempSync(join(tmpdir(), 'grava-')), quadros = join(pasta, 'q'); mkdirSync(quadros);
  const nav = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${porta}`, `--user-data-dir=${join(pasta, 'perfil')}`, `--window-size=${L},${A}`, '--hide-scrollbars', '--use-angle=metal', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  try {
    let alvo; for (let i = 0; i < 60 && !alvo; i++) { await espera(250); alvo = await fetch(`http://127.0.0.1:${porta}/json`).then(x => x.json()).then(x => x.find(t => t.type === 'page')).catch(() => {}); }
    const ws = new WebSocket(alvo.webSocketDebuggerUrl), pend = new Map(); let n = 0; await new Promise(f => ws.onopen = f);
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const [ok, no] = pend.get(m.id); pend.delete(m.id); m.error ? no(Error(m.error.message)) : ok(m.result); } };
    const cdp = (method, params = {}) => new Promise((ok, no) => { pend.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method, params })); });
    const js = async t => (await cdp('Runtime.evaluate', { expression: t, returnByValue: true, awaitPromise: true })).result.value;
    await cdp('Page.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: L, height: A, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.addScriptToEvaluateOnNewDocument', { source: RELOGIO });
    await cdp('Page.navigate', { url: pathToFileURL(resolve(`site/public/demos/${id}.html`)).href }); await espera(2500);
    await js(SETA); for (let i = 0; i < 90; i++) { await js('__passo(33.3)'); await espera(12); }
    const ponto = async p => { if (typeof p[1] === 'number') return { t: p[0], x: p[1] * L, y: p[2] * A, faz: p[3] };
      const [s, f = '.5'] = p[1].split(':'), b = await js(`(()=>{const b=document.querySelector(${JSON.stringify(s)}).getBoundingClientRect();return[b.x,b.y,b.width,b.height]})()`); return { t: p[0], x: b[0] + b[2] * +f, y: b[1] + b[3] / 2, faz: p[2] }; };
    const mao = []; for (const p of r.mao) mao.push(await ponto(p));
    const em = (lista, t, k) => { let i = lista.findIndex(p => p.t > t); if (i < 0) return lista.at(-1)[k]; if (!i) return lista[0][k]; const a = lista[i - 1], b = lista[i]; return a[k] + (b[k] - a[k]) * curva((t - a.t) / (b.t - a.t)); };
    const rola = r.rola.map(([t, y]) => ({ t, y })); let preso = false, feitos = 0;
    for (let q = 0; q < DUR * FPS; q++) {
      const t = q / FPS, x = em(mao, t, 'x'), y = em(mao, t, 'y'), rato = (type, extra = {}) => cdp('Input.dispatchMouseEvent', { type, x, y, button: 'none', buttons: preso ? 1 : 0, ...extra });
      await js(`scrollTo(0,${em(rola, t, 'y') * A});document.getElementById('__seta').style.transform='translate(${x - 4}px,${y - 2}px)'`);
      await rato('mouseMoved', { button: preso ? 'left' : 'none' });
      while (mao[feitos] && mao[feitos].t <= t) { const f = mao[feitos++].faz; if (f === 'clica' || f === 'aperta') { preso = f === 'aperta'; await rato('mousePressed', { button: 'left', buttons: 1, clickCount: 1 }); } if (f === 'clica' || f === 'solta') { preso = false; await rato('mouseReleased', { button: 'left', buttons: 0, clickCount: 1 }); } }
      await js(`__passo(${1000 / FPS})`);
      const { data } = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 92, optimizeForSpeed: true });
      writeFileSync(join(quadros, String(q).padStart(4, '0') + '.jpg'), Buffer.from(data, 'base64'));
    }
    ws.close();
    // o fim se mistura ao começo, para o vídeo repetir sem salto
    const f = DUR - EMENDA, laco = `split[a][b];[a]trim=${EMENDA}:${DUR},setpts=PTS-STARTPTS[p];[b]trim=0:${EMENDA},setpts=PTS-STARTPTS[s];[p][s]xfade=duration=${EMENDA}:offset=${f - EMENDA}`;
    for (const [w, h, crf, fim] of [[960, 600, 26, ''], [480, 300, 28, '-p']]) {
      const x = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', FPS, '-i', join(quadros, '%04d.jpg'), '-filter_complex', `[0]scale=${w}:${h}:flags=lanczos,format=yuv420p,${laco},format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-g', 60, '-movflags', '+faststart', '-an', `site/public/demos/${id}${fim}.mp4`], { encoding: 'utf8' });
      if (x.status) throw Error(x.stderr);
    }
    console.log(id, 'gravado');
  } finally { nav.kill(); await espera(400); rmSync(pasta, { recursive: true, force: true, maxRetries: 5 }); }
}
const itens = process.argv.slice(2); if (!itens.length) itens.push(...Object.keys(ROTEIRO));
let porta = 9340; await Promise.all([0, 1, 2].map(async () => { let i; while ((i = itens.shift())) await grava(i, porta++); }));
