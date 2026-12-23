// Mostra o prompt pronto para colar. Uso: node prompts/preparar.mjs <item> [dados.json]
import { readFileSync } from 'node:fs'
import { emTexto } from '../site/components/personalizar.mjs'
const [item, dados] = process.argv.slice(2)
process.stdout.write(emTexto(readFileSync(new URL(`${item}/prompt.md`, import.meta.url), 'utf8'), dados ? JSON.parse(readFileSync(dados, 'utf8')) : {}))
