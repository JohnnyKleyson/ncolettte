# Nicole - Portfolio Vue 3

Portfolio profissional construído com Vue 3, TypeScript, Vuetify e GSAP. Este projeto apresenta uma arquitetura moderna e escalável para um portfólio de fotografia e direção criativa.

## 🚀 Tecnologias

- **Vue 3** - Framework JavaScript com Composition API
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool extremamente rápido
- **Vuetify 3** - Framework de componentes UI para Vue 3
- **Vue Router** - Roteamento oficial para Vue.js
- **GSAP** - Biblioteca de animações profissionais
- **SCSS** - Pré-processador CSS

## 📁 Estrutura do Projeto

```
src/
├── assets/           # Arquivos estáticos (estilos, imagens)
│   └── styles/       # Estilos globais e variáveis
├── components/       # Componentes reutilizáveis
│   ├── navigation/   # Componentes de navegação
│   ├── project/      # Componentes de projetos
│   └── ui/           # Componentes UI genéricos
├── composables/      # Lógica reutilizável (Vue composables)
├── data/             # Dados do portfólio
├── layouts/          # Layouts da aplicação
├── router/           # Configuração de rotas
├── types/            # Definições TypeScript
└── views/            # Páginas da aplicação
```

## 🛠️ Instalação

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em modo desenvolvimento:**
```bash
npm run dev
```

3. **Build para produção:**
```bash
npm run build
```

4. **Preview do build de produção:**
```bash
npm run preview
```

## 📦 Funcionalidades

### Arquitetura

- ✅ Componentização reutilizável
- ✅ TypeScript com tipagem completa
- ✅ Composition API do Vue 3
- ✅ Roteamento com Vue Router
- ✅ Sistema de themas com Vuetify
- ✅ Animações com GSAP
- ✅ Código splitting automático
- ✅ Otimizações de performance

### Componentes

#### UI Components
- **CustomCursor** - Cursor personalizado com animações suaves
- **GrainOverlay** - Efeito de granulação sobreposto
- **BackgroundGrid** - Grid decorativo de fundo
- **AnimatedLogo** - Logo com animações glitch

#### Navigation
- **AppNavigation** - Navegação principal responsiva
- **AppFooter** - Rodapé com informações de contato

#### Project Components
- **GatewayCard** - Cards de entrada para seções
- **EditorialCard** - Cards para editoriais
- **CreativeCard** - Cards para projetos criativos
- **BrandingCard** - Cards para projetos de branding

### Views

- **Home** - Página inicial com hero e gateways
- **Sobre** - Página sobre/bio
- **Editoriais** - Galeria de editoriais
- **Criativos** - Projetos de direção criativa
- **Branding** - Projetos de branding e identidade visual

### Composables

- **useScrollAnimation** - Animações scroll-triggered com Intersection Observer
- **useParallax** - Efeitos de parallax no scroll
- **useImageLoader** - Carregamento otimizado de imagens com suporte a Cloudflare
- **useGsapAnimation** - Wrapper para animações GSAP

## 🎨 Design System

### Cores

- Black: `#080808`
- Off-White: `#f0ede6`
- Red: `#8b0000`
- Red Bright: `#c0392b`

### Tipografia

- **Display**: Cormorant Garamond (serif)
- **Body**: DM Sans
- **Heading**: Neue Haas Grotsk Display Pro

### Animações

- Scroll reveal animations
- Parallax effects
- Hover states
- Page transitions
- Custom cursor

## 🖼️ Imagens

O projeto está preparado para trabalhar com URLs do Cloudflare CDN. Para adicionar imagens:

1. No objeto de imagem, adicione a URL do Cloudflare:
```typescript
{
  url: 'https://example.com/image.jpg',
  cloudflareUrl: 'https://cdn.cloudflare.com/...', // Opcional
  alt: 'Descrição da imagem',
  lazy: true
}
```

## 📝 Dados do Portfólio

Os dados do portfólio estão centralizados em `src/data/portfolio.ts`. Você pode editar:

- Informações pessoais
- Projetos (editoriais, criativos, branding)
- Gateways de navegação
- Skills e redes sociais

## 🔧 Configuração

### TypeScript

Configurado com strict mode para máxima segurança de tipos.

### Vite

Configurado com:
- Path aliases (@/)
- Code splitting automático
- Suporte a SCSS
- Otimizações de build

### Vuetify

Tema dark configurado com cores customizadas.

## 🚀 Deploy

O projeto pode ser deployado em qualquer serviço de hosting estático:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

Após o build, os arquivos estarão na pasta `dist/`.

## 📄 Licença

Este projeto é privado e confidencial.

---

**Desenvolvido com ❤️ usando Vue 3 + TypeScript**
