/**
 * Image configuration for Cloudflare CDN support
 */
export interface PortfolioImage {
  url: string
  cloudflareUrl?: string // Future Cloudflare CDN URL
  alt: string
  width?: number
  height?: number
  lazy?: boolean
}

/**
 * Project categories
 */
export type ProjectCategory = 'editorial' | 'creative' | 'branding'

/**
 * Base project interface
 */
export interface BaseProject {
  id: string
  title: string
  titleEn?: string
  category: ProjectCategory
  year: number
  description: string
  descriptionEn?: string
  images: PortfolioImage[]
  featured?: boolean
  tags?: string[]
}

/**
 * Editorial project specific fields
 */
export interface EditorialProject extends BaseProject {
  category: 'editorial'
  magazine?: string
  photographer?: string
  model?: string
  styling?: string
}

/**
 * Creative Direction project specific fields
 */
export interface CreativeProject extends BaseProject {
  category: 'creative'
  client: string
  role: string[]
  deliverables?: string[]
}

/**
 * Branding project specific fields
 */
export interface BrandingProject extends BaseProject {
  category: 'branding'
  client: string
  services: string[]
  brandElements?: string[]
}

/**
 * Union type for all project types
 */
export type Project = EditorialProject | CreativeProject | BrandingProject

/**
 * Gateway/Link card for navigation
 */
export interface Gateway {
  id: string
  title: string
  titleEn?: string
  subtitle: string
  subtitleEn?: string
  description: string
  descriptionEn?: string
  route: string
  image?: PortfolioImage
  order: number
}

/**
 * Personal/Skill tag
 */
export interface Skill {
  id: string
  name: string
  nameEn?: string
  category: string
}

/**
 * Social media link
 */
export interface SocialLink {
  platform: string
  url: string
  icon: string
}

/**
 * Portfolio owner information
 */
export interface PortfolioOwner {
  name: string
  role: string
  roleEn?: string
  location: string
  locationEn?: string
  bio: string[]
  bioEn?: string[]
  email: string
  phone?: string
  social: SocialLink[]
  skills: Skill[]
  profileImage?: PortfolioImage
}

/**
 * Portfolio metadata
 */
export interface PortfolioMetadata {
  title: string
  description: string
  keywords: string[]
  author: string
  ogImage?: PortfolioImage
}
