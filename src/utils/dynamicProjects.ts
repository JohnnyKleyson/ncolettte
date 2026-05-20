// src/data/dynamicProjects.ts
// NOTE: This file is deprecated and no longer used
// All projects are now hardcoded directly in their respective views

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

// ─── API Pública (Deprecated - Returns Empty) ───────────────────────

/**
 * @deprecated This function is no longer used. Projects are now hardcoded.
 */
export function getProjectsByCategory(_category: string): Project[] {
  return []
}

/**
 * @deprecated This function is no longer used. Projects are now hardcoded.
 */
export function getProject(
  _category: string,
  _slug: string
): Project | null {
  return null
}

/**
 * @deprecated This function is no longer used. Projects are now hardcoded.
 */
export function getAllProjects(): Project[] {
  return []
}

/**
 * @deprecated This function is no longer used.
 */
export function getCategories(): string[] {
  return []
}