# 📸 Guia de Imagens - /public

## Imagens Necessárias

Para que o portfólio funcione corretamente, você precisa adicionar as seguintes imagens na pasta `/public`:

### ✅ Imagens da Home

1. **`hero.png`** - Imagem principal do hero section
   - Tamanho recomendado: 1920x1080px ou maior
   - Formato: PNG (ou JPEG)
   - Uso: Background do hero section e placeholder temporário para Editoriais

2. **`ncolette_logo.gif`** - Logo animada
   - Tamanho recomendado: até 600x600px
   - Formato: GIF com animação contínua
   - Uso: Logo central no hero section com animação hipnótica

3. **`creative.png`** - Imagem para seção Creative Direction
   - Tamanho recomendado: 1920x1080px ou maior
   - Formato: PNG (ou JPEG)
   - Uso: Background do bloco editorial "Creative"

4. **`branding.png`** - Imagem para seção Branding
   - Tamanho recomendado: 1920x1080px ou maior
   - Formato: PNG (ou JPEG)
   - Uso: Background do bloco editorial "Branding"

### 📁 Estrutura Esperada

```
/public/
├── hero.png              ✅ Necessária
├── ncolette_logo.gif     ✅ Necessária
├── creative.png          ✅ Necessária
├── branding.png          ✅ Necessária
└── favicon.svg           ✅ Já criada
```

## 🎨 Animações da Logo

A logo `ncolette_logo.gif` receberá automaticamente múltiplas camadas de animação:

1. **Efeito Hipnótico** - Pulsação suave contínua (scale + opacity)
2. **Rotação Sutil** - Rotação completa de 360° em 120 segundos
3. **Movimento de Flutuação** - Movimento vertical suave (breathing)
4. **Glow/Pulse** - Brilho pulsante com sombra vermelha

## 🎬 Blocos Editoriais

Cada seção da home é um bloco fullscreen editorial:

### 1. **Sobre Mim**
- Background: Gradiente escuro (sem imagem)
- Texto centralizado especificado
- Click → `/sobre`

### 2. **Editoriais**
- Background: `hero.png` (grayscale → color no hover)
- Label: "2024 Collection"
- Meta: "Fashion Photography — Est. 2018"
- Click → `/editoriais`

### 3. **Creative Direction**
- Background: `creative.png` (grayscale → color no hover)
- Label: "Vision & Concept"
- Meta: "Art Direction — Visual Identity"
- Click → `/criativos`

### 4. **Branding**
- Background: `branding.png` (grayscale → color no hover)
- Label: "Brand Strategy"
- Meta: "Visual Identity — Brand Strategy"
- Click → `/branding`

## ✨ Efeitos Visuais Implementados

### Hero Section
- ✅ Fullscreen com `hero.png`
- ✅ Logo animada com 4 camadas de animação
- ✅ Scroll indicator animado
- ✅ Parallax no scroll

### Blocos Editoriais
- ✅ Imagens fullscreen (100vh)
- ✅ Escala de cinza → color no hover
- ✅ Zoom suave no hover (scale 1.05)
- ✅ Parallax no scroll
- ✅ Labels animados
- ✅ Transições suaves entre blocos
- ✅ CTAs com hover states

### Animações GSAP
- ✅ Logo: pulsação, rotação, flutuação, glow
- ✅ Scroll indicator: movimento vertical
- ✅ Hero background: parallax
- ✅ Blocos: reveal animations
- ✅ Backgrounds: parallax independente
- ✅ Labels: slide-in com delay escalonado

## 📱 Responsividade

- Desktop: Blocos 100vh com layout cinematográfico
- Tablet: Blocos 90vh, textos adaptados
- Mobile: Blocos 80vh, layout otimizado, textos mais legíveis

## 🚀 Como Adicionar as Imagens

1. Coloque as imagens na pasta `/public`
2. Certifique-se que os nomes estão exatamente como especificados
3. Formatos aceitos: PNG, JPEG, JPG, WEBP
4. Para melhor performance, use imagens otimizadas
5. Tamanho recomendado: 1920x1080px ou maior (para telas retina)

## 💡 Dicas

- Use imagens de alta resolução para qualidade em telas grandes
- Mantenha a consistência visual (paleta, estilo)
- Imagens em grayscale com contraste funcionam melhor
- Adicione dados de metadados nas imagens para SEO
- Considere usar WEBP para melhor compressão

---

**Após adicionar as imagens, execute `npm run dev` para ver o resultado!**
