# 📁 Guia de Estrutura de Editoriais

## Estrutura de Pastas Esperada

Para que o sistema funcione automaticamente, organize seus projetos editoriais assim:

```
public/
└── assets/
    └── editoriais/
        ├── projeto-1/
        │   ├── cover.jpg         (ou cover.png)
        │   ├── 01.jpg            (ou 01.png)
        │   ├── 02.jpg            (ou 02.png)
        │   └── 03.jpg            (ou 03.png)
        │
        ├── projeto-2/
        │   ├── cover.png
        │   ├── 01.jpg
        │   └── 02.png
        │
        └── projeto-3/
            ├── cover.jpg
            ├── 01.jpg
            ├── 02.jpg
            └── 03.png
```

## ⚠️ IMPORTANTE: Extensões de Arquivo

**O sistema RESPEITA automaticamente a extensão de cada imagem (JPG ou PNG)**

Não há necessidade de converter todas as imagens para o mesmo formato. O sistema funciona com:
- `.jpg` / `.jpeg`
- `.png`
- Mix de ambos no mesmo projeto

## 🎯 Como Configurar Novos Projetos

### 1. Criar a Pasta do Projeto

Dentro de `public/assets/editoriais/`, crie uma pasta com o nome do projeto:
- Use `kebab-case` (minúsculas com hífens)
- Exemplo: `ethereal-dreams`, `urban-shadows`, `noir-mystique`

### 2. Adicionar Imagens

**OBRIGATÓRIO:**
- `cover.jpg` ou `cover.png` - Imagem de capa que aparece na grid

**OPCIONAL (quantas quiser):**
- `01.jpg`, `02.jpg`, `03.jpg`, etc.
- Ou: `01.png`, `02.png`, `03.png`, etc.
- Ou: Mix de JPG e PNG

### 3. Atualizar o Código

Abra `src/utils/editorials.ts` e adicione o novo projeto ao array:

```typescript
{
  id: 'ethereal-dreams',              // ID único (kebab-case)
  title: 'Ethereal Dreams',           // Título de exibição
  slug: 'ethereal-dreams',            // Slug para URL (igual ao id)
  date: '2024',                       // Ano do projeto
  coverImage: {
    filename: 'cover',                // Nome do arquivo sem extensão
    extension: 'jpg',                 // Extensão (jpg ou png)
    url: '/assets/editoriais/ethereal-dreams/cover.jpg'
  },
  images: [
    {
      filename: 'cover',
      extension: 'jpg',
      url: '/assets/editoriais/ethereal-dreams/cover.jpg'
    },
    {
      filename: '01',
      extension: 'jpg',
      url: '/assets/editoriais/ethereal-dreams/01.jpg'
    },
    {
      filename: '02',
      extension: 'png',               // Pode ser PNG!
      url: '/assets/editoriais/ethereal-dreams/02.png'
    }
  ]
}
```

## 📝 Exemplo Prático

### Estrutura Real:

```
public/assets/editoriais/
├── ethereal-dreams/
│   ├── cover.jpg      ← Capa do projeto
│   ├── 01.jpg
│   ├── 02.jpg
│   ├── 03.jpg
│   └── 04.png        ← Pode ser PNG!
│
├── urban-shadows/
│   ├── cover.png      ← Pode ser PNG!
│   ├── 01.jpg
│   └── 02.jpg
│
└── noir-mystique/
    ├── cover.jpg
    ├── 01.jpg
    ├── 02.png
    └── 03.jpg
```

## 🎨 Sistema de Grid 4x4

A página de Editoriais exibe os projetos em uma grid:
- **Desktop**: 4 colunas × 4 linhas
- **Tablet**: 3 colunas
- **Mobile**: 2 colunas
- **Mobile Small**: 1 coluna

Cada item da grid mostra:
1. Imagem de capa (grayscale → color no hover)
2. Número do projeto (01, 02, 03...)
3. Título do projeto
4. Ano do projeto

## 🖼️ Página de Detalhe

Ao clicar em um projeto:
1. Header fixo com título e ano
2. Galeria vertical com todas as imagens
3. Número de cada imagem no canto inferior direito
4. Efeito parallax no scroll
5. Animações suaves de entrada

## ✨ Como o Sistema Funciona

### 1. **Carregamento Automático**
```typescript
// O sistema lê os projetos do array
const projects = await getEditorialProjects()
```

### 2. **URLs Respeitam Extensões**
```typescript
// Se a imagem é PNG:
url: '/assets/editoriais/noir-mystique/cover.png'

// Se a imagem é JPG:
url: '/assets/editoriais/urban-shadows/cover.jpg'
```

### 3. **Lazy Loading**
Todas as imagens usam `loading="lazy"` para performance.

### 4. **Textura Global**
`texture.png` é aplicada automaticamente sobre tudo para efeito cinematográfico.

## 🚀 Adicionar Novo Projeto - Passo a Passo

### Passo 1: Criar Pasta
```bash
mkdir -p public/assets/editoriais/meu-novo-projeto
```

### Passo 2: Adicionar Imagens
```bash
# Adicione suas imagens (JPG ou PNG, o sistema aceita ambos)
cp cover.jpg public/assets/editoriais/meu-novo-projeto/
cp 01.jpg public/assets/editoriais/meu-novo-projeto/
cp 02.jpg public/assets/editoriais/meu-novo-projeto/
```

### Passo 3: Atualizar Código
Edite `src/utils/editorials.ts` e adicione:

```typescript
{
  id: 'meu-novo-projeto',
  title: 'Meu Novo Projeto',
  slug: 'meu-novo-projeto',
  date: '2024',
  coverImage: {
    filename: 'cover',
    extension: 'jpg',  // ou 'png' se for PNG
    url: '/assets/editoriais/meu-novo-projeto/cover.jpg'
  },
  images: [
    {
      filename: 'cover',
      extension: 'jpg',
      url: '/assets/editoriais/meu-novo-projeto/cover.jpg'
    },
    {
      filename: '01',
      extension: 'jpg',
      url: '/assets/editoriais/meu-novo-projeto/01.jpg'
    },
    {
      filename: '02',
      extension: 'jpg',
      url: '/assets/editoriais/meu-novo-projeto/02.jpg'
    }
  ]
}
```

### Passo 4: Pronto!
Execute `npm run dev` e veja seu novo projeto na grid!

## 🎯 Dicas Importantes

1. **Nomes de Arquivos**: Use apenas letras minúsculas, números e hífens
2. **Extensões**: O sistema respeita `.jpg` e `.png` automaticamente
3. **Capa**: Sempre tenha um arquivo `cover` (jpg ou png)
4. **Ordenação**: Nomeie as imagens como `01`, `02`, `03` para ordem correta
5. **Tamanho**: Imagens grandes (1920x1080px ou maior) para melhor qualidade

## 🔧 Troubleshooting

### Imagens não aparecem?
- Verifique se o caminho está correto em `src/utils/editorials.ts`
- Confirme que as imagens estão em `public/assets/editoriais/`

### Extensão errada?
- Verifique a propriedade `extension` no objeto
- Deve ser `'jpg'` ou `'png'` (minúsculas)

### Grid desalinhada?
- Certifique-se de ter exatamente a estrutura especificada
- Verifique se o projeto foi adicionado ao array em `editorials.ts`

---

**Sistema configurado e pronto! Basta adicionar suas pastas e imagens!** 🎬✨
