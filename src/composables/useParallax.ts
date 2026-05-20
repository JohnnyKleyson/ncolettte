import { ref, onMounted, onUnmounted } from 'vue'

export interface ParallaxOptions {
  speed?: number
  direction?: 'vertical' | 'horizontal'
  disabled?: boolean
}

/**
 * Composable for parallax scroll effects
 */
export function useParallax(options: ParallaxOptions = {}) {
  const {
    speed = 0.5,
    direction = 'vertical',
    disabled = false
  } = options

  const targetRef = ref<HTMLElement>()
  const transform = ref('translate3d(0, 0, 0)')

  let ticking = false

  const updateTransform = () => {
    if (!targetRef.value || disabled) return

    const rect = targetRef.value.getBoundingClientRect()
    const windowHeight = window.innerHeight

    // Calculate how far the element is from the center of the viewport
    const distanceFromCenter = rect.top + rect.height / 2 - windowHeight / 2
    const normalizedDistance = distanceFromCenter / windowHeight

    let translateValue = normalizedDistance * 100 * speed

    if (direction === 'horizontal') {
      transform.value = `translate3d(${translateValue}px, 0, 0)`
    } else {
      transform.value = `translate3d(0, ${translateValue}px, 0)`
    }

    ticking = false
  }

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateTransform)
      ticking = true
    }
  }

  onMounted(() => {
    if (!disabled) {
      window.addEventListener('scroll', handleScroll, { passive: true })
      updateTransform()
    }
  })

  onUnmounted(() => {
    if (!disabled) {
      window.removeEventListener('scroll', handleScroll)
    }
  })

  return {
    targetRef,
    transform
  }
}
