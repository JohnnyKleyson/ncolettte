import { ref } from 'vue'
import type { PortfolioImage } from '@/types'

export interface ImageLoadOptions {
  lazy?: boolean
  threshold?: number
}

/**
 * Composable for handling image loading with support for Cloudflare URLs
 */
export function useImageLoader(options: ImageLoadOptions = {}) {
  const { lazy = true, threshold = 0.01 } = options

  const isLoading = ref(false)
  const isLoaded = ref(false)
  const hasError = ref(false)
  const currentSrc = ref<string>('')

  /**
   * Get the optimal image URL (preferring Cloudflare CDN if available)
   */
  const getImageUrl = (image: PortfolioImage, width?: number, height?: number): string => {
    // If Cloudflare URL is available, use it
    if (image.cloudflareUrl) {
      const url = new URL(image.cloudflareUrl)

      // Add size parameters for Cloudflare Image Resizing
      if (width) url.searchParams.set('width', width.toString())
      if (height) url.searchParams.set('height', height.toString())
      url.searchParams.set('fit', 'cover')
      url.searchParams.set('quality', '85')

      return url.toString()
    }

    // Fallback to original URL
    return image.url
  }

  /**
   * Generate responsive image sources
   */
  const getResponsiveSources = (image: PortfolioImage): Array<{ src: string; width: number }> => {
    const widths = [400, 800, 1200, 1600]
    return widths.map((width) => ({
      src: getImageUrl(image, width),
      width
    }))
  }

  /**
   * Load an image
   */
  const loadImage = (image: PortfolioImage): void => {
    isLoading.value = true
    hasError.value = false

    const img = new Image()
    const src = getImageUrl(image)

    img.onload = () => {
      isLoading.value = false
      isLoaded.value = true
      currentSrc.value = src
    }

    img.onerror = () => {
      isLoading.value = false
      hasError.value = true
      console.error(`Failed to load image: ${src}`)
    }

    img.src = src
  }

  /**
   * Preload multiple images
   */
  const preloadImages = async (images: PortfolioImage[]): Promise<void> => {
    const loadPromises = images.map((image) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image()
        const src = getImageUrl(image)

        img.onload = () => resolve()
        img.onerror = () => reject(new Error(`Failed to load: ${src}`))

        img.src = src
      })
    })

    try {
      await Promise.all(loadPromises)
    } catch (error) {
      console.error('Some images failed to preload:', error)
    }
  }

  /**
   * Get srcset attribute value
   */
  const getSrcset = (image: PortfolioImage): string => {
    const sources = getResponsiveSources(image)
    return sources.map((s) => `${s.src} ${s.width}w`).join(', ')
  }

  /**
   * Get sizes attribute value
   */
  const getSizes = (image: PortfolioImage): string => {
    // Default responsive sizes
    return '(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw'
  }

  return {
    isLoading,
    isLoaded,
    hasError,
    currentSrc,
    getImageUrl,
    getResponsiveSources,
    loadImage,
    preloadImages,
    getSrcset,
    getSizes
  }
}
