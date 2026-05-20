# 📁 Estrutura de Projetos - Editoriais

## 🎯 Estrutura de Pastas Necessária

Crie a seguinte estrutura em `/public`:

```
public/
└── projects/
    ├── arsed/
    │   └── main.jpg
    │
    ├── humanite/
    │   └── main.jpg
    │
    └── spiritual_gangstar/
        └── main.jpg
```

## 📝 Projetos Configurados

### 1. **ARSED**
- **Pasta**: `public/projects/arsed/`
- **Capa**: `main.jpg`
- **Título**: ARSED
- **URL**: `/editoriais/arsed`
- **Ano**: 2024

### 2. **Humanité**
- **Pasta**: `public/projects/humanite/`
- **Capa**: `main.jpg`
- **Título**: Humanité
- **URL**: `/editoriais/humanite`
- **Ano**: 2024

### 3. **Spiritual Gangstar**
- **Pasta**: `public/projects/spiritual_gangstar/`
- **Capa**: `main.jpg`
- **Título**: Spiritual Gangstar
- **URL**: `/editoriais/spiritual-gangstar`
- **Ano**: 2024

## ⚠️ IMPORTANTE

### Extensão de Arquivos
✅ Todas as imagens são **`.jpg`**
✅ O sistema **RESPEITA** a extensão configurada
✅ Se precisar usar `.png`, altere a propriedade `extension` no código

### Nome de Arquivos
✅ Todas as capas usam **`main.jpg`**
✅ Deve ser exatamente `main.jpg` (minúsculas)

### Pasta com Underscore
⚠️ **Atenção**: O projeto `spiritual_gangstar` usa **underscore** no nome da pasta
⚠️ Mas o slug na URL é **hífen**: `spiritual-gangstar`
✅ O sistema trata isso automaticamente

## 🚀 Como Configurar

### Passo 1: Criar Pastas
```bash
mkdir -p public/projects/arsed
mkdir -p public/projects/humanite
mkdir -p public/projects/spiritual_gangstar
```

### Passo 2: Adicionar Imagens
```bash
# Adicione main.jpg em cada pasta
cp /caminho/para/arsed/main.jpg public/projects/arsed/
cp /caminho/para/humanite/main.jpg public/projects/humanite/
cp /caminho/para/spiritual_gangstar/main.jpg public/projects/spiritual_gangstar/
```

### Passo 3: Pronto!
Execute `npm run dev` e acesse `/editoriais`

## 🎨 Grid 4x4

A página mostrará:
```
┌─────────┬─────────┬─────────┬─────────┐
│   01    │   02    │   03    │   (vazio)│
│  ARSED  │HUMANITÉ │ SPIRIT- │         │
│  2024   │  2024   │  GANGSTAR│        │
└─────────┴─────────┴─────────┴─────────┘
```

## 🖼️ Adicionar Mais Imagens aos Projetos

Se quiser adicionar mais imagens à galeria de um projeto:

### Opção 1: Manualmente

Edite `src/utils/editorials.ts` e adicione ao array `images`:

```typescript
{
  id: 'arsed',
  title: 'ARSED',
  slug: 'arsed',
  date: '2024',
  coverImage: {
    filename: 'main',
    extension: 'jpg',
    url: '/projects/arsed/main.jpg'
  },
  images: [
    {
      filename: 'main',
      extension: 'jpg',
      url: '/projects/arsed/main.jpg'
    },
    // Adicione mais imagens:
    {
      filename: '02',
      extension: 'jpg',
      url: '/projects/arsed/02.jpg'
    },
    {
      filename: '03',
      extension: 'jpg',
      url: '/projects/arsed/03.jpg'
    }
  ]
}
```

### Opção 2: Outras Extensões

Se as imagens são PNG:

```typescript
images: [
  {
    filename: 'main',
    extension: 'jpg',    // ← Capa é JPG
    url: '/projects/arsed/main.jpg'
  },
  {
    filename: '02',
    extension: 'png',    // ← Esta é PNG
    url: '/projects/arsed/02.png'
  },
  {
    filename: '03',
    extension: 'jpg',    // ← Esta é JPG
    url: '/projects/arsed/03.jpg'
  }
]
```

## 📊 Configuração Atual

### Arquivo: `src/utils/editorials.ts`

```typescript
export async function getEditorialProjects(): Promise<EditorialProject[]> {
  return [
    {
      id: 'arsed',
      title: 'ARSED',
      slug: 'arsed',
      date: '2024',
      coverImage: {
        filename: 'main',
        extension: 'jpg',  // ← Extensão respeitada
        url: '/projects/arsed/main.jpg'
      },
      images: [
        {
          filename: 'main',
          extension: 'jpg',
          url: '/projects/arsed/main.jpg'
        }
      ]
    },
    // ... humanite e spiritual_gangstar
  ]
}
```

## ✅ O Que Foi Removido

❌ Textura global (`texture.png`) - **Removida**
❌ Overlay de grain em todo o site - **Removido**
❌ Efeitos de textura nas views - **Removidos**

## ✨ O Que Foi Mantido

✅ Grid 4x4 responsiva
✅ Animações GSAP suaves
✅ Grayscale → color no hover
✅ Página de detalhe com galeria
✅ Header fixo
✅ Números e títulos
✅ Parallax no scroll
✅ Responsividade completa

---

**Sistema configurado! Basta adicionar as pastas `public/projects/*/main.jpg` e executar!** 🎬✨
