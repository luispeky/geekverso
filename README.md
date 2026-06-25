# GeekVerso 🎮🚀🐉

Portal completo do mundo geek — todos os grandes universos da cultura pop reunidos num só lugar: **super-heróis, ficção científica, fantasia, anime & mangá, games e RPG**.

Site estático em Next.js 15, sem banco de dados: todo o conteúdo vive em [`lib/data.ts`](lib/data.ts), o que torna o projeto rápido, confiável e fácil de publicar.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS 3** (paleta neon "espaço profundo")
- **lucide-react** (ícones)

## Rodando o projeto

```bash
npm install
npm run dev
```

O site sobe em **http://localhost:3018**.

```bash
npm run build   # build de produção
npm run start   # serve o build (porta 3018)
```

## Estrutura

```
app/
  page.tsx               # home
  universos/             # catálogo + busca/filtro
    [slug]/              # página de cada universo
  categorias/            # as 6 categorias
    [slug]/              # universos por categoria
  personagens/           # galeria de personagens
  sobre/  contato/       # institucionais
components/
  layout/                # Header, Footer, PageHeader
  sections/              # Hero, UniversosExplorer, ContatoForm
  ui/                    # Button, Badge, Cards, Visual...
lib/
  data.ts                # TODA a base de conteúdo (universos, categorias, personagens)
  icons.ts               # mapeamento de ícones por categoria
  utils.ts               # helpers (cn, gradientStyle)
```

## Como adicionar um universo

Basta acrescentar um objeto ao array `universos` em [`lib/data.ts`](lib/data.ts). A página de detalhe, os filtros, as contagens e os relacionados são gerados automaticamente a partir dos dados.

## Categorias incluídas

🦸 Super-Heróis · 🚀 Ficção Científica · 🐉 Fantasia · 🌸 Anime & Mangá · 🎮 Games · 🎲 RPG & Tabuleiro

> Universos, personagens e marcas pertencem aos seus respectivos criadores. Projeto sem fins lucrativos, feito por fãs para fãs.
