import type { Paleta } from './cenas'
// Nome provisório: troque aqui e muda no site inteiro.
export const MARCA = { forte: 'Acervo', leve: 'Prompts' }

// O avulso está confirmado. O da coleção é valor de trabalho: confirme antes de abrir a loja.
export const PRECO = { colecao: 'R$ 97', avulso: 'R$ 39' }
// Endereço de pagamento da coleção e de cada item, como { colecao: 'https://…', elo: 'https://…' }.
// Sem endereço, o botão só avisa que a loja ainda não abriu.
export const COMPRA: Record<string, string> = {}

export type Site = { nome: string; tipo: string; cena: string; pal: Paleta; s: number; modelo: string; titulo: string; texto: string; botao: string; menu: string[]; gratis?: boolean; pronto?: string; antes?: boolean }
// `antes`: o exemplo foi feito à mão antes do prompt, e a página do item diz isso.
export const SITES: Site[] = [
  { nome: 'Duna', tipo: 'hotel no deserto', cena: 'dunas', pal: ['#2a0f12', '#e08a4c', '#f3b88a', '#5b6f9a'], s: 2.3, modelo: 'serifa', titulo: 'O silêncio tem endereço', texto: 'Doze suítes entre as dunas, a quarenta minutos da cidade.', botao: 'Reservar', menu: ['Suítes', 'Mesa', 'Chegada'] },
  { nome: 'Vão', tipo: 'arquitetura', cena: 'arcos', pal: ['#c9b9a8', '#f1e7da', '#3f6fb0', '#a9c4e2'], s: 0, modelo: 'canto', titulo: 'Casas que guardam a luz da tarde', texto: 'Projeto, obra e interiores.', botao: 'Ver projetos', menu: ['Projetos', 'Estúdio', 'Contato'], pronto: 'vao' },
  { nome: 'Maré Alta', tipo: 'expedições no mar', cena: 'mar', pal: ['#02090f', '#0a3a48', '#e9b48c', '#23405f'], s: 4.1, modelo: 'gigante', titulo: 'MARÉ ALTA', texto: 'Travessias de sete dias pela costa.', botao: 'Embarcar', menu: ['Rotas', 'Barco', 'Datas'] },
  { nome: 'Elo', tipo: 'joalheria', cena: 'cromo', pal: ['#15161a', '#8d929c', '#ffffff', '#d9dade'], s: 0, modelo: 'produto', titulo: 'Elo', texto: 'Anéis em prata, feitos em par.', botao: 'Comprar', menu: ['Anéis', 'Ateliê', 'Sacola'], pronto: 'elo' },
  { nome: 'Cimo', tipo: 'roupa de frio', cena: 'montanhas', pal: ['#1b2536', '#dfe8f5', '#f0cdb8', '#6f8fbe'], s: 1.2, modelo: 'gigante', titulo: 'CIMO', texto: 'Casacos testados a vinte graus negativos.', botao: 'Ver coleção', menu: ['Casacos', 'Testes', 'Lojas'], pronto: 'cimo' },
  { nome: 'Véu', tipo: 'moda autoral', cena: 'seda', pal: ['#1c0207', '#8c0f22', '#d8313c', '#ffb9a8'], s: 3.4, modelo: 'serifa', titulo: 'Vestir é um gesto lento', texto: 'Alfaiataria em seda, sob medida.', botao: 'Agendar prova', menu: ['Coleção', 'Ateliê', 'Prova'], pronto: 'veu' },
  { nome: 'Remonta', tipo: 'produto em 3D', cena: 'cromo', pal: ['#0d1a16', '#1d4a3b', '#f5b800', '#d3d9d6'], s: 0, modelo: 'produto', titulo: 'Feita para abrir', texto: 'Caixa de som portátil em nove peças.', botao: 'Reservar', menu: ['Peças', 'Preços', 'Reservar'], pronto: 'remonta', antes: true },
  { nome: 'Redonda', tipo: 'pizzaria', cena: 'liquido', pal: ['#1d4a2e', '#7a1712', '#e8b25c', '#fff6e3'], s: 2.6, modelo: 'gigante', titulo: 'Redonda', texto: 'Pizza que troca de sabor fatia por fatia.', botao: 'Quero esta', menu: ['Sabores', 'Massa', 'Pedido'], pronto: 'redonda' },
  { nome: 'Miolo', tipo: 'padaria', cena: 'feixe', pal: ['#13161f', '#5a1c08', '#e0903f', '#dee0de'], s: 0.8, modelo: 'serifa', titulo: 'Miolo', texto: 'Da massa crua à fatia, em uma madrugada.', botao: 'Encomendar', menu: ['Fornadas', 'Pães', 'Encomenda'], pronto: 'miolo' },
  { nome: 'Aceso', tipo: 'imobiliária', cena: 'pontos', pal: ['#0b0e18', '#2a3350', '#ffc582', '#e6e8f0'], s: 2.2, modelo: 'canto', titulo: 'Aceso', texto: 'As luzes que acendem estão à venda.', botao: 'Visitar', menu: ['Apartamentos', 'Planta', 'Visita'], pronto: 'aceso' },
  { nome: 'Totalidade', tipo: 'festival de música', cena: 'eclipse', pal: ['#040308', '#7a1d10', '#ff6a2a', '#fff0d2'], s: 0, modelo: 'centro', titulo: 'Totalidade', texto: 'Três noites no escuro. Doze artistas.', botao: 'Ingressos', menu: ['Noites', 'Artistas', 'Local'], gratis: true, pronto: 'totalidade' },
  { nome: 'Pulso', tipo: 'análise de dados', cena: 'pontos', pal: ['#04060e', '#1c3f9e', '#5aa0ff', '#f4f8ff'], s: 1.4, modelo: 'canto', titulo: 'Seus números, antes da reunião', texto: 'Relatórios prontos toda manhã.', botao: 'Testar', menu: ['Produto', 'Preços', 'Entrar'] },
  { nome: 'Névoa', tipo: 'perfumaria', cena: 'vidro', pal: ['#d8d2ea', '#8f6fe0', '#f6b7a2', '#fdf3e6'], s: 0.3, modelo: 'escuro', titulo: 'Um cheiro que ninguém esquece', texto: 'Perfumes em lotes de cem frascos.', botao: 'Descobrir', menu: ['Perfumes', 'Notas', 'Loja'], gratis: true },
  { nome: 'Brasa', tipo: 'restaurante', cena: 'liquido', pal: ['#0c0302', '#6d1408', '#f0672a', '#ffd9a0'], s: 5.2, modelo: 'gigante', titulo: 'BRASA', texto: 'Tudo passa pelo fogo.', botao: 'Reservar mesa', menu: ['Menu', 'Casa', 'Reservas'], gratis: true },
  { nome: 'Aurora', tipo: 'observatório', cena: 'feixe', pal: ['#03040c', '#0f4f5a', '#37d6b0', '#f2fff8'], s: 0.4, modelo: 'canto', titulo: 'A noite mais clara do ano', texto: 'Visitas guiadas de maio a agosto.', botao: 'Visitar', menu: ['Visitas', 'Céu', 'Mapa'] },
  { nome: 'Areal', tipo: 'pousada', cena: 'dunas', pal: ['#3a3240', '#e9d6c4', '#f6dfd0', '#8fb3cf'], s: 6.7, modelo: 'serifa', titulo: 'Acordar sem relógio', texto: 'Seis chalés de frente para o mar.', botao: 'Reservar', menu: ['Chalés', 'Café', 'Mapa'] },
]
export type Bloco = { nome: string; tags: string; cena: string; pal: Paleta; s: number; gratis?: boolean }
export const ABERTURAS: Bloco[] = [
  { nome: 'Vidro canelado', tags: 'Vidro · Degradê', cena: 'vidro', pal: ['#0a0a18', '#3b2be0', '#ff7a4a', '#ffd9c2'], s: 0, gratis: true },
  { nome: 'Pátio', tags: 'Luz natural · 3D', cena: 'arcos', pal: ['#8e3f2c', '#e58a63', '#17457a', '#8fb7d8'], s: 1.1 },
  { nome: 'Seda', tags: 'Tecido · Moda', cena: 'seda', pal: ['#0b0a12', '#3a3560', '#9a8cf2', '#f4e9ff'], s: 1.2 },
  { nome: 'Mar aberto', tags: 'Água · Paisagem', cena: 'mar', pal: ['#07040c', '#2c1a3a', '#f0a090', '#4a3a78'], s: 9.3 },
]
export const TEXTURAS: Bloco[] = [
  { nome: 'Coroa', tags: 'Luz · WebGL · Grão', cena: 'eclipse', pal: ['#05040b', '#3a2a9a', '#9a8cf2', '#fff4fb'], s: 0 },
  { nome: 'Corrente', tags: 'Líquido · WebGL', cena: 'liquido', pal: ['#050514', '#1b1aa8', '#e0503a', '#f3c9b6'], s: 1.7 },
  { nome: 'Fresta', tags: 'Luz · WebGL · Grão', cena: 'feixe', pal: ['#040308', '#5a1c08', '#ff8a3a', '#fff3d8'], s: 1.1, gratis: true },
  { nome: 'Prisma', tags: 'Vidro · WebGL', cena: 'vidro', pal: ['#050508', '#1d6f86', '#6a4af0', '#f2f6ff'], s: 0.5, gratis: true },
  { nome: 'Malha', tags: 'Pontos · WebGL', cena: 'pontos', pal: ['#08050a', '#5c2140', '#e7a0be', '#fff3f8'], s: 3.1 },
]
// Paradas da galeria da página inicial, na ordem da caminhada.
export const GALERIA: [string, string][] = [['remonta', 'o seu produto'], ['redonda', 'a sua pizzaria'], ['elo', 'a sua joalheria'], ['aceso', 'a sua imobiliária'], ['totalidade', 'o seu festival'], ['miolo', 'a sua padaria'], ['vao', 'o seu escritório de arquitetura'], ['cimo', 'a sua marca de roupa'], ['veu', 'o seu ateliê']]
