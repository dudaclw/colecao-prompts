import { readFileSync } from 'node:fs'
import { emTexto } from './personalizar.mjs'
// Só a primeira linha do prompt, para mostrar no comparador.
export const pedido = (n: string) => emTexto(readFileSync(`../prompts/${n}/prompt.md`, 'utf8').trim().split('\n')[0], {})
