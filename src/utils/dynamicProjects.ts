// src/data/dynamicProjects.ts
// Versão com Cloudflare Images
// Substitui completamente a versão anterior que usava URLs locais

import { cfImageUrl } from '@/utils/cloudflare'
import { CLOUDFLARE_IMAGE_MAP } from '@/data/cloudflareImages'
import type { CloudflareVariant } from '@/utils/cloudflare'

// ─── Interfaces ───────────────────────────────────────────────────────

export interface ProjectImage {
  filename: string
  cloudflareId: string
  /** URL para uso em galeria e detalhe (variante 'medium') */
  url: string
  /** URL menor para grids e capas (variante 'thumbnail') */
  thumbnailUrl: string
  /** URL para hero e fullscreen (variante 'large') */
  largeUrl: string
}

export interface Project {
  slug: string
  name: string
  category: string
  coverImage: ProjectImage
  images: ProjectImage[]
}

// ─── Helpers ─────────────────────────────────────────────────────────

function formatProjectName(name: string): string {
  return name
    .replace(/_/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase())
}

function buildProjectImage(
  entry: { filename: string; cloudflareId: string }
): ProjectImage {
  return {
    filename: entry.filename,
    cloudflareId: entry.cloudflareId,
    url: cfImageUrl(entry.cloudflareId, 'medium'),
    thumbnailUrl: cfImageUrl(entry.cloudflareId, 'thumbnail'),
    largeUrl: cfImageUrl(entry.cloudflareId, 'large'),
  }
}

function buildImages(
  files: Array<{ filename: string; cloudflareId: string }>
): ProjectImage[] {
  return [...files]
    .sort((a, b) =>
      a.filename.localeCompare(b.filename, undefined, { numeric: true })
    )
    .map(buildProjectImage)
}

function chooseCover(
  images: ProjectImage[],
  files: Array<{ filename: string }>
): ProjectImage {
  // Prioridade: main.* → cover.* → primeira imagem
  const priorityIdx = files.findIndex(f =>
    /^(main|cover)\./i.test(f.filename)
  )
  return images[priorityIdx >= 0 ? priorityIdx : 0]
}

// ─── API Pública ─────────────────────────────────────────────────────

/**
 * Retorna todos os projetos de uma categoria.
 * @example
 * const editoriais = getProjectsByCategory('editoriais')
 */
export function getProjectsByCategory(category: string): Project[] {
  const categoryData = CLOUDFLARE_IMAGE_MAP[category]
  if (!categoryData) return []

  return Object.entries(categoryData).map(([slug, files]) => {
    const images = buildImages(files)
    return {
      slug,
      name: formatProjectName(slug),
      category,
      coverImage: chooseCover(images, files),
      images,
    }
  })
}

/**
 * Retorna um projeto específico com todas as imagens.
 * @example
 * const project = getProject('editoriais', 'gangstar')
 */
export function getProject(
  category: string,
  slug: string
): Project | null {
  const categoryData = CLOUDFLARE_IMAGE_MAP[category]
  if (!categoryData?.[slug]) return null

  const files = categoryData[slug]
  const images = buildImages(files)

  return {
    slug,
    name: formatProjectName(slug),
    category,
    coverImage: chooseCover(images, files),
    images,
  }
}

/**
 * Retorna todos os projetos de todas as categorias.
 * Útil para páginas de busca ou overview.
 */
export function getAllProjects(): Project[] {
  return Object.keys(CLOUDFLARE_IMAGE_MAP).flatMap(getProjectsByCategory)
}

/**
 * Lista todas as categorias disponíveis.
 */
export function getCategories(): string[] {
  return Object.keys(CLOUDFLARE_IMAGE_MAP)
}