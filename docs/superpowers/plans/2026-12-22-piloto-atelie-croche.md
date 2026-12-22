# Piloto: ateliê de crochê

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Provar que um único prompt, colado numa IA sem ajuda extra, gera um site espetacular para um ateliê de crochê.

**Architecture:** O prompt pede um único `index.html`, sem instalação nem imagens externas. Um script roda o prompt numa pasta vazia, com o Claude Code limpo, e um teste confere o resultado. O que a IA gerar vira a demonstração, sem retoque.

**Tech Stack:** HTML, CSS e JavaScript puros; Node 22 (`node:test`); Claude Code e Codex pela linha de comando.

**Spec:** `docs/projeto-primeira-versao.md`

## A cena de abertura

A marca fictícia é **Ponto Alto**, nome de um ponto de crochê. A abertura inteira é uma peça de crochê vista de perto, com milhares de pontos desenhados em canvas, e o nome da marca aparece tecido nela em outra cor.

Uma ponta de fio fica solta no canto. Quem puxa **desmancha a peça ponto por ponto**, e o fio se solta em curva pela tela. Ao largar, a peça se tece de novo.

```text
┌──────────────────────────────────────────────┐
│ Ponto Alto              Peças  Encomendas    │
│ ∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨ │
│ ∨∨∨∨  P O N T O   A L T O  (tecido)  ∨∨∨∨∨∨ │
│ ∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨∨ │
│ Uma peça feita à mão             ∨∨∨∨∨╮      │
│ começa com um fio.                    ╰──◉   │
│ [Encomendar uma peça]          Puxe o fio    │
└──────────────────────────────────────────────┘
```

- **Cores:** azul-anil `#1f2f8f`, tomate `#f0452b`, rosa-chiclete `#ff9ec7`, manteiga `#ffe48a`, noite `#141a4a`.
- **Letras:** `Shrikhand` nos títulos e `Figtree` nos textos.
- **Seções:** abertura; peças (seis amostras desenhadas com os mesmos pontos); "monte a sua" (a pessoa escolhe cores e desenho e vê a amostra mudar); como funciona a encomenda; rodapé.

## Global Constraints

- Marca, textos e imagens fictícios. Nada de `crochet-shop`: nem nome, nem fotos, nem frases.
- Textos em português do Brasil, com frases completas.
- Título principal, exatamente: `Uma peça feita à mão começa com um fio.`
- WhatsApp de exemplo, exatamente: `https://wa.me/5500000000000`
- Resultado em um único `index.html` de até 200 KB. Endereços externos permitidos: Google Fonts e `wa.me`.
- Funciona em 375 px e 1440 px, com teclado e com `prefers-reduced-motion`.
- A demonstração é o resultado da IA, sem edição. Toda correção volta para `prompt.md`, e o teste recomeça.
- O item só cita IAs em que passou no teste completo.

## Review Focus

- **Toque no celular:** puxar o fio não pode travar a rolagem da página.
- **Teclado:** quem não usa mouse precisa conseguir desmanchar e refazer a peça.
- **Janela redimensionada:** a peça se redesenha, sem esticar nem sumir.
- **Menos movimento:** a peça aparece pronta, e puxar continua funcionando sem animação automática.
- **Fonte bloqueada ou lenta:** o nome da marca continua legível no tecido.

## Files

| Arquivo | Responsabilidade |
|---|---|
| `prompts/atelie-croche/prompt.md` | O produto: texto que a pessoa cola na IA |
| `prompts/atelie-croche/adaptar.md` | Roteiro para trocar a marca a partir do Instagram |
| `prompts/atelie-croche/checklist.md` | Ajustes finais e publicação |
| `testes/gerar.sh` | Roda um prompt numa pasta vazia |
| `testes/conferir.test.mjs` | Confere o HTML gerado |
| `demos/atelie-croche/index.html` | Resultado aprovado, sem edição |

---

### Task 1: Gerador e conferência

**Interfaces:**
- Produces: `testes/gerar.sh <item> <claude|codex>` escreve em `resultados/<item>/<ia>-<AAAAMMDD-HHMMSS>/` e imprime esse caminho na última linha.
- Produces: `ALVO=<caminho do html> node --test testes/conferir.test.mjs`.

- [ ] **Step 1:** `git init -b main` e `.gitignore` com `resultados/` e `.DS_Store`.
- [ ] **Step 2:** Escrever `testes/conferir.test.mjs`. `html` é o conteúdo de `process.env.ALVO`:

```js
test('português e um único h1 exato', () => {
  assert.match(html, /<html[^>]+lang="pt-BR"/i);
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(h1.length, 1);
  assert.equal(h1[0][1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    'Uma peça feita à mão começa com um fio.');
});
test('até 200 KB', () => assert.ok(Buffer.byteLength(html) <= 200 * 1024));
test('só endereços permitidos', () => {
  const ok = ['fonts.googleapis.com', 'fonts.gstatic.com', 'wa.me', 'www.w3.org'];
  const hosts = [...html.matchAll(/https?:\/\/([^\/"'\s)]+)/g)].map(m => m[1]);
  assert.deepEqual(hosts.filter(h => !ok.includes(h)), []);
});
test('WhatsApp de exemplo', () => assert.ok(html.includes('https://wa.me/5500000000000')));
test('menos movimento, toque e celular', () => {
  assert.match(html, /prefers-reduced-motion/);
  assert.match(html, /touch-action/);
  assert.match(html, /name="viewport"/);
});
test('sem marca real', () => assert.doesNotMatch(html, /mia's|fio de prosa/i));
```

- [ ] **Step 3:** Rodar com `ALVO=rascunhos/aberturas.html`. Esperado: FALHA no h1 e no WhatsApp, o que prova que a conferência reprova páginas erradas.
- [ ] **Step 4:** Escrever `testes/gerar.sh`. A geração acontece em uma pasta de `mktemp -d`, fora do projeto, e depois é copiada para `resultados/`. Comando do Claude, com o prompt pela entrada padrão:

```bash
claude -p --safe-mode --no-session-persistence --permission-mode acceptEdits --tools "Read,Write,Edit"
```

  Para o Codex, consultar `codex exec --help` e usar a opção que limita a escrita à pasta atual. O script termina com erro se `index.html` não existir.
- [ ] **Step 5:** Testar com um item temporário cujo prompt pede um `index.html` com "olá". Esperado: última linha com um caminho que contém o arquivo. Apagar o item.
- [ ] **Step 6:** Commit: `gerador e conferência dos prompts`.

### Task 2: O prompt

**Interfaces:**
- Consumes: `testes/gerar.sh`, `testes/conferir.test.mjs`.
- Produces: `prompts/atelie-croche/prompt.md`.

- [ ] **Step 1:** Escrever `prompt.md` com estas partes, nesta ordem: resultado esperado; marca e público; cores e letras; cena de abertura; seções com todos os textos finais; regras de interação; celular e acessibilidade; o que evitar; conferência final que a IA faz antes de entregar.
- [ ] **Step 2:** Especificar o comportamento do fio com precisão suficiente para qualquer IA:
  - Cada ponto é um par de laços em V, com sombra embaixo e brilho no topo, e pequena variação de tamanho e ângulo.
  - O nome da marca é escrito num canvas auxiliar e lido como máscara, para decidir a cor de cada ponto. Fonte reserva: `Georgia, serif`.
  - A peça se desfaz a partir do último ponto, em linhas alternadas. A distância puxada define quantos pontos somem, até 70% da peça.
  - O fio solto liga o último ponto à mão da pessoa por uma curva com folga e balanço.
  - Ao soltar, a peça se refaz em 1,6 s.
  - A alça é um botão com o nome acessível `Puxar o fio`. As setas mudam 5% por toque, e Esc refaz a peça.
  - `touch-action: none` só na alça; o resto da abertura rola normalmente.
  - O canvas se redesenha ao mudar o tamanho, com densidade máxima de 2, e pausa fora da tela.
- [ ] **Step 3:** Rodar `testes/gerar.sh atelie-croche claude` e a conferência no resultado. Esperado: 6 testes aprovados.
- [ ] **Step 4:** Commit: `prompt do ateliê de crochê`.

### Task 3: Aprovação visual

**Interfaces:**
- Consumes: resultado da Task 2.
- Produces: `demos/atelie-croche/index.html`.

- [ ] **Step 1:** Abrir o resultado em 1440×860 e 375×812. Conferir cada linha:
  - O nome da marca é legível no tecido em até 2 s.
  - Puxar com mouse, com toque e com as setas desmancha a peça, e soltar a refaz.
  - No celular, a página rola com o dedo sobre a abertura.
  - Redimensionar de 1440 para 375 redesenha a peça.
  - Com menos movimento ativado, a peça já aparece pronta.
  - Com o Google Fonts bloqueado, o nome continua legível.
  - "Monte a sua" muda a amostra na hora.
  - Nenhum erro no console, nenhum texto cortado, nenhuma rolagem lateral.
- [ ] **Step 2:** Para cada falha, corrigir `prompt.md` e gerar de novo do zero. Limite de 5 rodadas; se não passar, parar e mostrar à Eduarda o que falta.
- [ ] **Step 3:** Repetir a geração com o prompt final. As duas últimas rodadas seguidas precisam passar, para mostrar que não foi sorte.
- [ ] **Step 4:** Mostrar as duas à Eduarda. **Parar até ela aprovar.** A pergunta é: "Você pagaria por este?"
- [ ] **Step 5:** Copiar a aprovada para `demos/atelie-croche/index.html` e confirmar com `cmp` que é idêntica ao resultado. Commit: `demonstração do ateliê aprovada`.

### Task 4: Codex e material de apoio

**Interfaces:**
- Consumes: `prompt.md` aprovado.
- Produces: pacote completo do item.

- [ ] **Step 1:** Rodar `testes/gerar.sh atelie-croche codex`, a conferência e a lista da Task 3. Se falhar, registrar que o item foi aprovado só no Claude Code.
- [ ] **Step 2:** Escrever `adaptar.md`: o que observar no Instagram do cliente (nome, cores, tom, produtos, prova social), um formulário curto para preencher e o pedido pronto que aplica essas respostas ao site. Incluir o aviso de pedir autorização para usar fotos e depoimentos.
- [ ] **Step 3:** Escrever `checklist.md`: trocar o WhatsApp, os preços e os textos; testar no celular; publicar; conferir a prévia do link.
- [ ] **Step 4:** Testar `adaptar.md` com uma segunda marca fictícia, `Nó Cego`, em outras cores. Esperado: site funcionando, sem nenhuma ocorrência de "Ponto Alto".
- [ ] **Step 5:** Commit: `pacote do ateliê completo`.

## Fora deste plano

O site da Cortina, a loja e os outros nove itens. O site começa depois da aprovação da Task 3, com o ateliê como a primeira cena revelada pela cortina.
