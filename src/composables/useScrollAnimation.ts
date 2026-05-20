import { ref, onMounted, onUnmounted } from 'vue'

export interface ScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

/**
 * Composable for scroll-triggered animations using Intersection Observer
 */
export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    once = true
  } = options

  const isVisible = ref(false)
  const hasAnimated = ref(false)
  const targetRef = ref<HTMLElement>()

  let observer: IntersectionObserver | null = null

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        isVisible.value = true

        if (once && !hasAnimated.value) {
          hasAnimated.value = true
          observer?.unobserve(entry.target)
        }
      } else if (!once) {
        isVisible.value = false
      }
    })
  }

  const startObserving = () => {
    if (!targetRef.value) return

    observer = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    })

    observer.observe(targetRef.value)
  }

  const stopObserving = () => {
    if (observer && targetRef.value) {
      observer.unobserve(targetRef.value)
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    startObserving()
  })

  onUnmounted(() => {
    stopObserving()
  })

  return {
    targetRef,
    isVisible,
    hasAnimated,
    startObserving,
    stopObserving
  }
}
