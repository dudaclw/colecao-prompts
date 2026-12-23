import type { Metadata } from 'next'
import { GeistMono } from 'geist/font/mono'
import { Anton, Bodoni_Moda, Unbounded } from 'next/font/google'
import './globals.css'
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--f-gigante' })
const bodoni = Bodoni_Moda({ subsets: ['latin'], variable: '--f-serifa' })
const unb = Unbounded({ subsets: ['latin'], variable: '--f-larga' })
export const metadata: Metadata = { title: 'Acervo Prompts', description: 'Prompts de sites, componentes e texturas para criar com o Claude Code.' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={`${GeistMono.variable} ${anton.variable} ${bodoni.variable} ${unb.variable}`}>
    <head><link rel="preconnect" href="https://api.fontshare.com" /><link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,900&display=swap" /></head>
    <body>{children}</body></html>
}
