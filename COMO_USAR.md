# 🚀 COMO USAR - NCOLETTTE Portfolio

## ✅ Tudo Pronto!

Execute o projeto:
```bash
npm run dev
```

Acesse: `http://localhost:5173`

## 📺 O Que Você Vê

### Home Page
1. **Hero**: Logo girando lentamente (60s rotação completa)
2. **Editoriais**: Bloco fullscreen → clique → grid de projetos
3. **Creative**: Bloco fullscreen → clique → grid de projetos
4. **Branding**: Bloco fullscreen → clique → grid de projetos
5. **Sobre Mim**: ÚLTIMO bloco (texto bio)

### Grid 4x4 (Editoriais)
- 3 projetos visíveis: ARSED, Humanité, Spiritual Gangstar
- Grayscale → color no hover
- Clique → página de detalhe

### Página de Detalhe
- Todas as imagens do projeto
- Parallax no scroll
- Botão "Back to Collection"

## 📁 Adicionar Novos Projetos

### Exemplo: Adicionar Projeto em Editoriais

#### 1. Criar Pasta
```bash
mkdir -p public/projects/editoriais/meu-novo-projeto
```

#### 2. Adicionar Imagens
```bash
# Capa obrigatória
cp capa.jpg public/projects/editoriais/meu-novo-projeto/main.jpg

# Mais imagens (opcional)
cp foto1.jpg public/projects/editoriais/meu-novo-projeto/01.jpg
cp foto2.jpg public/projects/editoriais/meu-novo-projeto/02.jpg
```

#### 3. Atualizar Código
Edite `src/utils/dynamicProjects.ts`:

```typescript
const categoryMap: Record<string, { folderName: string; projects: string[] }> = {
  editoriais: {
    folderName: 'editoriais',
    projects: [
      'arsed',
      'humanite',
      'spiritual_gangstar',
      'meu-novo-projeto'  // ← ADICIONE AQUI
    ]
  },
  // ...
}
```

#### 4. Adicionar Imagens ao Mapa
No mesmo arquivo, adicione:

```typescript
const projectImagesMap: Record<string, ProjectImage[]> = {
  // ... projetos existentes
  'meu-novo-projeto': [
    { filename: 'main', extension: 'jpg', url: `/projects/editoriais/meu-novo-projeto/main.jpg` },
    { filename: '01', extension: 'jpg', url: `/projects/editoriais/meu-novo-projeto/01.jpg` },
    { filename: '02', extension: 'jpg', url: `/projects/editoriais/meu-novo-projeto/02.jpg` }
  ]
}
```

#### 5. Pronto!
Recarregue a página e veja o novo projeto!

## 🎯 Nova Categoria

### Criar Categoria "Photography"

#### 1. Criar Pasta
```bash
mkdir -p public/projects/photography/meu-shoot
```

#### 2. Adicionar Imagens
```bash
cp main.jpg public/projects/photography/meu-shoot/
```

#### 3. Adicionar ao Home
Edite `src/views/HomeView.vue` - adicione novo bloco:

```vue
<!-- Photography -->
<div
  class="editorial-block photography-block"
  ref="photographyBlock"
  @click="navigateTo('/photography')"
>
  <div class="block-background">
    <img src="/photography.jpg" alt="Photography" class="block-image" />
    <div class="gradient-overlay"></div>
  </div>
  <div class="block-content">
    <h2 class="block-title">Photography</h2>
  </div>
</div>
```

#### 4. Atualizar Router
Edite `src/router/index.ts`:

```typescript
{
  path: 'photography',
  name: 'Photography',
  component: () => import('@/views/PhotographyView.vue'),
  meta: {
    title: 'Photography',
    description: 'Photography projects'
  }
}
```

## 📸 Estrutura de Arquivos

### Nomes de Arquivos
- ✅ `main.jpg` - Capa (ou `cover.jpg`)
- ✅ `01.jpg`, `02.jpg`, etc. - Galeria
- ✅ Pode ser `.jpg` ou `.png`
- ✅ Extensões respeitadas automaticamente

### Nomes de Pastas
- ✅ Usar `kebab-case` (minúsculas com hífens)
- ✅ Exemplo: `meu-projeto`, `spiritual_gangstar`
- ✅ Underscore convertido para espaço no título

## 🎨 Personalização

### Alterar Cor da Home
Edite `src/assets/styles/variables.scss`:

```scss
$red: #8b0000;          // Cor principal
$red-bright: #c0392b;   // Cor hover
```

### Alterar Velocidade da Logo
Edite `src/views/HomeView.vue`:

```typescript
gsap.to(logoGif.value, {
  rotation: 360,
  duration: 60,  // ← Mude este valor (segundos)
  repeat: -1,
  ease: 'none'
})
```

### Alterar Opacidade da Textura
Edite `src/components/ui/GrainOverlay.vue`:

```scss
.grain-overlay {
  opacity: 0.06;  // ← Mude este valor
}
```

## 🔧 Troubleshooting

### Imagens não aparecem?
- Verifique se está em `/public/projects/`
- Verifique se o nome está em `dynamicProjects.ts`
- Confirme a extensão (`.jpg` ou `.png`)

### Logo não gira?
- Verifique o console para erros GSAP
- Confirme que `logoGif.value` existe

### Textura não aparece?
- Verifique se `texture.png` está em `/public/`
- Confirme que `GrainOverlay` está ativo no `MainLayout`

---

**SISTEMA PRONTO PARA USO!** 🎬✨

Basta adicionar imagens em `/public/projects/` e atualizar `dynamicProjects.ts`!
