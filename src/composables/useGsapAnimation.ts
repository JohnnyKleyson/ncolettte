import { ref, onMounted, onUnmounted, Ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export interface GsapAnimationOptions {
  trigger?: Ref<HTMLElement | undefined>
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  scrollTrigger?: ScrollTrigger.Vars
  duration?: number
  delay?: number
  ease?: gsap.EaseFunction | string
}

/**
 * Composable for GSAP animations with ScrollTrigger
 */
export function useGsapAnimation() {
  const animations: gsap.core.Tween[] = []
  const scrollTriggers: ScrollTrigger[] = []

  /**
   * Animate element from state A to state B
   */
  const animate = (options: GsapAnimationOptions): gsap.core.Tween | null => {
    const {
      trigger,
      from = {},
      to = {},
      scrollTrigger: scrollTriggerOptions,
      duration = 1,
      delay = 0,
      ease = 'power3.out'
    } = options

    if (!trigger?.value) {
      console.warn('useGsapAnimation: trigger element is required')
      return null
    }

    // Set initial state
    gsap.set(trigger.value, from)

    // Create timeline or tween
    const timeline = gsap.to(trigger.value, {
      ...to,
      duration,
      delay,
      ease,
      scrollTrigger: scrollTriggerOptions
    })

    animations.push(timeline)

    if (scrollTriggerOptions && timeline.scrollTrigger) {
      scrollTriggers.push(timeline.scrollTrigger)
    }

    return timeline
  }

  /**
   * Fade in animation
   */
  const fadeIn = (
    element: Ref<HTMLElement | undefined>,
    options: Partial<GsapAnimationOptions> = {}
  ): gsap.core.Tween | null => {
    return animate({
      trigger: element,
      from: { opacity: 0, y: 50 },
      to: { opacity: 1, y: 0 },
      duration: 1,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Fade in up animation with stagger for multiple elements
   */
  const fadeInUp = (
    elements: Ref<HTMLElement | undefined>,
    options: Partial<GsapAnimationOptions> = {}
  ): gsap.core.Tween | null => {
    return animate({
      trigger: elements,
      from: { opacity: 0, y: 60 },
      to: { opacity: 1, y: 0, stagger: 0.1 },
      duration: 0.8,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Scale animation
   */
  const scaleIn = (
    element: Ref<HTMLElement | undefined>,
    options: Partial<GsapAnimationOptions> = {}
  ): gsap.core.Tween | null => {
    return animate({
      trigger: element,
      from: { opacity: 0, scale: 0.8 },
      to: { opacity: 1, scale: 1 },
      duration: 0.8,
      ease: 'back.out(1.7)',
      ...options
    })
  }

  /**
   * Parallax scroll animation
   */
  const parallax = (
    element: Ref<HTMLElement | undefined>,
    speed: number = 0.5,
    options: Partial<GsapAnimationOptions> = {}
  ): gsap.core.Tween | null => {
    return animate({
      trigger: element,
      from: { y: 0 },
      to: { y: -100 * speed },
      scrollTrigger: {
        trigger: element.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      ...options
    })
  }

  /**
   * Text reveal animation
   */
  const textReveal = (
    element: Ref<HTMLElement | undefined>,
    options: Partial<GsapAnimationOptions> = {}
  ): gsap.core.Tween | null => {
    return animate({
      trigger: element,
      from: { opacity: 0, y: 30, skewY: 3 },
      to: { opacity: 1, y: 0, skewY: 0 },
      duration: 0.8,
      ease: 'power2.out',
      ...options
    })
  }

  /**
   * Create a timeline for complex animations
   */
  const createTimeline = (options?: gsap.TimelineVars): gsap.core.Timeline => {
    return gsap.timeline(options)
  }

  /**
   * Kill all animations
   */
  const killAll = () => {
    animations.forEach((anim) => anim.kill())
    scrollTriggers.forEach((st) => st.kill())
    animations.length = 0
    scrollTriggers.length = 0
  }

  /**
   * Refresh all ScrollTriggers
   */
  const refresh = () => {
    ScrollTrigger.refresh()
  }

  onUnmounted(() => {
    killAll()
  })

  return {
    animate,
    fadeIn,
    fadeInUp,
    scaleIn,
    parallax,
    textReveal,
    createTimeline,
    killAll,
    refresh
  }
}
