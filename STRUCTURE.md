# Estrutura WPlay TV

## Dados de Filmes e Séries

### Filmes em Destaque (Featured)
1. **Industry** - Drama/Thriller - Série
2. **O Cavaleiro dos Sete Reinos** - Fantasia/Drama - Série
3. **Fallout** - Ação/Ficção Científica - Série
4. **The Beauty: Lindos de Morrer** - Thriller/Drama - Série

### Categorias e Conteúdo

#### Ação & Aventura
- Fallout
- Madison
- Rivalidade Ardente

#### Ficção Científica
- Blade Runner 2099
- Star Trek: Academia da Frota Estelar
- Devoradores de Estrelas

#### Drama
- Industry
- De Belfast ao Paraíso
- Mulheres Imperfeitas

#### Fantasia
- O Cavaleiro dos Sete Reinos
- Lord of the Flies
- Sonhos de Concreto

#### Suspense
- 56 Dias
- O Gerente da Noite
- Honour

#### Comédia
- Ted Lasso (4ª temporada)
- Dele & Dela

## Estrutura de Componentes React

```
src/
├── pages/
│   ├── Home.tsx (página principal)
│   └── NotFound.tsx
├── components/
│   ├── Header.tsx (navegação)
│   ├── Hero.tsx (seção hero com featured)
│   ├── FeaturedCarousel.tsx (carrossel de destaque)
│   ├── CategorySection.tsx (seção de categoria)
│   ├── MovieCard.tsx (card individual de filme)
│   ├── MovieModal.tsx (modal de sinopse)
│   ├── Footer.tsx (rodapé)
│   └── WhatsAppButton.tsx (botão flutuante)
├── contexts/
│   └── MovieContext.tsx (contexto de filmes)
├── hooks/
│   └── useMovies.ts (hook para gerenciar filmes)
└── lib/
    └── movieData.ts (dados dos filmes)
```

## Fluxo de Interação

1. **Usuário acessa o site** → Carrega Home com Hero + Featured Carousel + Categorias
2. **Usuário faz hover em um filme** → Card cresce e muda cor
3. **Usuário clica em um filme** → Abre modal com sinopse, rating, duração
4. **Usuário clica em "Contato"** → Redireciona para WhatsApp (1195338-2956)
5. **Usuário clica em "Teste Grátis"** → Redireciona para WhatsApp

## Animações Planejadas

- **Fade-in**: Elementos ao carregar (300ms)
- **Slide-up**: Cards de categoria (400ms, staggered)
- **Scale-on-hover**: Cards de filme (200ms)
- **Gradient-shift**: Background do hero (8s, infinito)
- **Pulse**: Botão WhatsApp (2s, infinito)
- **Modal-enter**: Fade + scale (300ms)

## Paleta de Cores (Elegância Cinemática)

- **Background Principal**: #0d0d0d (quase preto)
- **Background Secundário**: #1a1a1a
- **Primária**: #1a0033 (Deep Purple)
- **Secundária**: #FF1744 (Vibrant Red)
- **Terciária**: #00B4FF (Electric Blue)
- **Texto Principal**: #FFFFFF
- **Texto Secundário**: #B0B0B0
- **Accent**: #FF1744

## Tipografia

- **Display (H1)**: Poppins Bold, 48px
- **Heading (H2)**: Poppins SemiBold, 32px
- **Subheading (H3)**: Poppins Medium, 24px
- **Body**: Inter Regular, 16px
- **Small**: Inter Regular, 14px
- **Label**: Poppins Medium, 12px

## Responsividade

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## SEO e Performance

- Meta tags otimizadas
- Imagens otimizadas (webp)
- Lazy loading para imagens
- CSS crítico inline
- Fonts otimizadas (Google Fonts)
